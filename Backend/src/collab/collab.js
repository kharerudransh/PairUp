import { YSocketIO } from "y-socket.io/dist/server";
import * as Y from "yjs";
import * as cookie from "cookie";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";

import editorModel from "../model/editor.model.js";
import editorContentModel from "../model/code.model.js";

const SAVE_DELAY_MS = 2000;
const NAMESPACE_PREFIX = "/yjs|";

// ======================================================
// 1. AUTH + ROOM ACCESS CHECK
// ======================================================
const checkAccess = async (socket, next) => {
  try {
    const parseCookie = cookie.parseCookie || cookie.parse;
    const cookies = parseCookie(socket.handshake.headers.cookie || "");

    const token = cookies.token;
    if (!token) return next(new Error("Unauthorized"));

    // Throws if the token is invalid or expired
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const userId = decoded.id;
    if (!userId) return next(new Error("Unauthorized"));

    // Namespace looks like: /yjs|<editorId>
    const editorId = socket.nsp.name.slice(NAMESPACE_PREFIX.length);
    if (!mongoose.isValidObjectId(editorId)) {
      return next(new Error("Invalid editor ID"));
    }

    // Editor must exist AND the user must be one of its members
    const editor = await editorModel.findOne({ _id: editorId, members: userId });
    if (!editor) return next(new Error("Access denied"));

    socket.data.userId = userId;
    socket.data.editorId = editorId;
    next();
  } catch (error) {
    if (!(error instanceof jwt.JsonWebTokenError)) {
      console.error("checkAccess error:", error.message);
    }
    next(new Error("Unauthorized"));
  }
};

// ======================================================
// 2. LOAD / SAVE (MongoDB <-> Yjs document)
// ======================================================
const loadDocument = async (editorId, doc) => {
  const content = await editorContentModel.findOne({ editor: editorId });

  if (content && content.yjsState) {
    Y.applyUpdate(doc, new Uint8Array(content.yjsState));
  }
};

const saveDocument = async (editorId, doc) => {
  const state = Y.encodeStateAsUpdate(doc);

  await editorContentModel.findOneAndUpdate(
    { editor: editorId },
    { $set: { yjsState: Buffer.from(state) } },
    { upsert: true }
  );
};

// ======================================================
// 3. MAIN SETUP
// ======================================================
export const setupCollab = (io) => {
  // editorId -> Promise (document being loaded)
  const pendingDocuments = new Map();
  // editorId -> auto-save timer
  const saveTimers = new Map();
  // editorId -> latest save Promise (saves run one after another)
  const pendingSaves = new Map();

  const ysocketio = new YSocketIO(io);

  // Add our access check to every /yjs|<editorId> namespace
  io.on("new_namespace", (namespace) => {
    if (namespace.name.startsWith(NAMESPACE_PREFIX)) {
      namespace.use(checkAccess);
    }
  });

  // Saves for the same editor run sequentially, never overlapping
  const queueSave = (editorId, doc) => {
    const previousSave = pendingSaves.get(editorId) || Promise.resolve();

    const currentSave = previousSave
      .catch(() => {})
      .then(() => saveDocument(editorId, doc));

    pendingSaves.set(editorId, currentSave);

    const cleanup = () => {
      if (pendingSaves.get(editorId) === currentSave) {
        pendingSaves.delete(editorId);
      }
    };
    currentSave.then(cleanup, cleanup);

    return currentSave;
  };

  // Use MongoDB instead of the built-in LevelDB persistence
  ysocketio.persistence = {
    // Called when a document is created in memory.
    // No try/catch on purpose: if loading fails, we must NOT continue with an
    // empty document, or the next auto-save would overwrite the real code.
    bindState: async (editorId, doc) => {
      await loadDocument(editorId, doc);
      console.log("Document loaded:", editorId);
    },

    // Called when the last user leaves. The library destroys the doc afterwards.
    writeState: async (editorId, doc) => {
      if (saveTimers.has(editorId)) {
        clearTimeout(saveTimers.get(editorId));
        saveTimers.delete(editorId);
      }

      try {
        await queueSave(editorId, doc);
        console.log("Final save completed:", editorId);
      } catch (error) {
        console.error("Final save failed:", editorId, error);
      }
    },
  };

  // If two users open the same editor at the same moment,
  // make sure only one Yjs document gets created and loaded.
  const originalInitDocument = ysocketio.initDocument.bind(ysocketio);

  ysocketio.initDocument = async (editorId, namespace, gc) => {
    if (pendingDocuments.has(editorId)) {
      return pendingDocuments.get(editorId);
    }

    const promise = originalInitDocument(editorId, namespace, gc);
    pendingDocuments.set(editorId, promise);

    try {
      return await promise;
    } finally {
      pendingDocuments.delete(editorId);
    }
  };

  // Debounced auto-save: save after 2 seconds without edits
  ysocketio.on("document-update", (doc) => {
    const editorId = doc.name;

    if (saveTimers.has(editorId)) {
      clearTimeout(saveTimers.get(editorId));
    }

    const timer = setTimeout(async () => {
      saveTimers.delete(editorId);

      try {
        await queueSave(editorId, doc);
        console.log("Auto-saved:", editorId);
      } catch (error) {
        console.error("Auto-save failed:", editorId, error);
      }
    }, SAVE_DELAY_MS);

    saveTimers.set(editorId, timer);
  });

  // Cleanup when the library destroys a document
  ysocketio.on("document-destroy", (doc) => {
    const editorId = doc.name;

    if (saveTimers.has(editorId)) {
      clearTimeout(saveTimers.get(editorId));
      saveTimers.delete(editorId);
    }
    console.log("Document destroyed:", editorId);
  });

  ysocketio.initialize();
  return ysocketio;
};