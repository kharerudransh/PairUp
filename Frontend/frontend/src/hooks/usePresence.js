import { useEffect, useMemo, useState } from "react";
import { getUserColor } from "@/utils/getUserColor";

const STYLE_ELEMENT_ID = "pairup-remote-cursors";

const escapeCssContent = (value = "") => {
  return String(value)
    .replace(/\\/g, "\\\\")
    .replace(/"/g, '\\"')
    .replace(/[\r\n]/g, " ");
};

const readOnlineUsers = (awareness) => {
  if (!awareness) return [];

  const localClientId = awareness.doc?.clientID;
  const users = [];

  awareness.getStates().forEach((state, clientId) => {
    if (!state?.user) return;
    users.push({
      clientId,
      name: state.user.name || "Developer",
      email: state.user.email || "",
      color: getUserColor(state.user.email || state.user.name),
      isLocal: clientId === localClientId,
    });
  });

  return users;
};

export const usePresence = (awareness) => {
  const [onlineUsers, setOnlineUsers] = useState([]);

  useEffect(() => {
    if (!awareness) {
      return undefined;
    }

    const syncPresence = () => {
      setOnlineUsers(readOnlineUsers(awareness));
    };

    const timer = setTimeout(syncPresence, 0);
    awareness.on("change", syncPresence);

    return () => {
      clearTimeout(timer);
      awareness.off("change", syncPresence);
      setOnlineUsers([]);
    };
  }, [awareness]);

  // Inject dynamic CSS rules so y-monaco renders each remote cursor & label in their color
  useEffect(() => {
    const remoteUsers = onlineUsers.filter((item) => !item.isLocal);

    let styleEl = document.getElementById(STYLE_ELEMENT_ID);
    if (remoteUsers.length === 0) {
      if (styleEl) styleEl.remove();
      return undefined;
    }

    if (!styleEl) {
      styleEl = document.createElement("style");
      styleEl.id = STYLE_ELEMENT_ID;
      document.head.appendChild(styleEl);
    }

    styleEl.textContent = remoteUsers
      .map((remote) => {
        const safeId = Number(remote.clientId);
        if (!Number.isFinite(safeId)) return "";
        const safeColor = getUserColor(remote.email || remote.name);
        const safeName = escapeCssContent(remote.name);

        return `
          .yRemoteSelection-${safeId} {
            background-color: ${safeColor};
          }
          .yRemoteSelectionHead-${safeId} {
            border-left-color: ${safeColor};
          }
          .yRemoteSelectionHead-${safeId}::after {
            content: "${safeName}";
            background-color: ${safeColor};
          }
        `;
      })
      .join("\n");

    return () => {
      const existing = document.getElementById(STYLE_ELEMENT_ID);
      if (existing) existing.remove();
    };
  }, [onlineUsers]);

  const onlineEmailSet = useMemo(() => {
    return new Set(
      onlineUsers
        .map((item) => item.email?.toLowerCase())
        .filter(Boolean)
    );
  }, [onlineUsers]);

  return { onlineUsers, onlineEmailSet };
};
