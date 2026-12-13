import { useCallback, useEffect, useRef, useState } from "react";
import * as Y from "yjs";
import { MonacoBinding } from "y-monaco";
import { SocketIOProvider } from "y-socket.io";
import { getUserColor } from "@/utils/getUserColor";

const SHARED_TEXT_KEY = "monaco";

export const useCollabEditor = ({ editorId, user, enabled = true }) => {
  const editorRef = useRef(null);
  const sessionRef = useRef(null);
  const bindingRef = useRef(null);

  const [status, setStatus] = useState("connecting");
  const [isSynced, setIsSynced] = useState(false);
  const [connectionError, setConnectionError] = useState("");
  const [awareness, setAwareness] = useState(null);

  const attachBinding = useCallback((editor, session) => {
    if (!editor || !session) return;
    const model = editor.getModel();
    if (!model || model.isDisposed()) return;

    if (bindingRef.current) {
      bindingRef.current.destroy();
      bindingRef.current = null;
    }

    const yText = session.doc.getText(SHARED_TEXT_KEY);
    bindingRef.current = new MonacoBinding(
      yText,
      model,
      new Set([editor]),
      session.provider.awareness
    );
  }, []);

  const handleEditorMount = useCallback(
    (editor) => {
      editorRef.current = editor;
      if (!editor) {
        if (bindingRef.current) {
          bindingRef.current.destroy();
          bindingRef.current = null;
        }
        return;
      }

      if (sessionRef.current) {
        attachBinding(editor, sessionRef.current);
      }
    },
    [attachBinding]
  );

  useEffect(() => {
    if (!enabled || !editorId || !user?.email) {
      return undefined;
    }

    const serverUrl = import.meta.env.VITE_API_URL;
    const doc = new Y.Doc();

    const provider = new SocketIOProvider(
      serverUrl,
      editorId,
      doc,
      {
        autoConnect: false,
      },
      {
        // Send the httpOnly JWT cookie cross-origin on the Socket.io handshake
        withCredentials: true,
        transports: ["websocket"],
      }
    );

    provider.awareness.setLocalStateField("user", {
      name: user.name,
      email: user.email,
      color: getUserColor(user.email),
    });

    const handleStatus = ({ status: nextStatus }) => {
      setStatus(nextStatus);
      setAwareness(provider.awareness);
      if (nextStatus === "connected") {
        setConnectionError("");
      }
    };

    const handleSync = (synced) => {
      setIsSynced(Boolean(synced));
    };

    const handleConnectionError = (error) => {
      setStatus("disconnected");
      setConnectionError(error?.message || "Connection failed");
    };

    provider.on("status", handleStatus);
    provider.on("sync", handleSync);
    provider.on("connection-error", handleConnectionError);

    const nextSession = { doc, provider };
    sessionRef.current = nextSession;

    if (editorRef.current) {
      attachBinding(editorRef.current, nextSession);
    }

    provider.connect();

    return () => {
      provider.off("status", handleStatus);
      provider.off("sync", handleSync);
      provider.off("connection-error", handleConnectionError);

      if (bindingRef.current) {
        bindingRef.current.destroy();
        bindingRef.current = null;
      }

      // Force-close pending handshakes as well (StrictMode mounts twice in dev)
      if (provider.socket) {
        provider.socket.disconnect();
      }
      provider.destroy();
      doc.destroy();

      sessionRef.current = null;
      setAwareness(null);
      setIsSynced(false);
    };
  }, [enabled, editorId, user?.email, user?.name, attachBinding]);

  return {
    status,
    isSynced,
    connectionError,
    awareness,
    handleEditorMount,
  };
};
