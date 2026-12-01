export const CHAT_LAUNCHER_SIZE = 48
const EDGE_GAP = 16

export type ChatLauncherPosition = { x: number; y: number }

export function constrainChatLauncher(
  position: ChatLauncherPosition,
  viewport: { width: number; height: number },
  snap = false
): ChatLauncherPosition {
  const maxX = Math.max(0, viewport.width - CHAT_LAUNCHER_SIZE - EDGE_GAP)
  const maxY = Math.max(0, viewport.height - CHAT_LAUNCHER_SIZE - EDGE_GAP)
  const minX = Math.min(EDGE_GAP, maxX)
  const minY = Math.min(EDGE_GAP, maxY)
  return {
    x: snap
      ? position.x + CHAT_LAUNCHER_SIZE / 2 < viewport.width / 2
        ? minX
        : maxX
      : Math.max(minX, Math.min(position.x, maxX)),
    y: Math.max(minY, Math.min(position.y, maxY)),
  }
}
