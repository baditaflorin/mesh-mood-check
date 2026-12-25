import { useEffect, useState } from "react";
import { MeshShell, initialMeshRoomId } from "@baditaflorin/mesh-common";
import { Mood } from "./features/mood/Mood";
import { SettingsExtras } from "./features/settings/SettingsExtras";
import { appConfig } from "./shared/config";

const STORAGE = {
  room: `${appConfig.storagePrefix}:room`,
};

export function App() {
  const [roomId, setRoomId] = useState(() => initialMeshRoomId(appConfig));

  useEffect(() => {
    localStorage.setItem(STORAGE.room, roomId);
  }, [roomId]);

  return (
    <MeshShell
      config={appConfig}
      roomId={roomId}
      onRoomChange={setRoomId}
      settingsExtras={<SettingsExtras />}
    >
      <Mood roomId={roomId} />
    </MeshShell>
  );
}
