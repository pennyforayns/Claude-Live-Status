// What the bell needs of the computer: which system it is.
// Taken from filetree 0.15.2 by Kurt Buhler (MIT, see licenses/filetree.txt).
import type { EngineInterface } from 'claude-code'

let platform: Promise<'linux' | 'darwin' | 'win32'> | null = null

export function osName($: EngineInterface): Promise<'linux' | 'darwin' | 'win32'> {
  platform ??= (async () => {
    const info = await $.session.info().catch(() => undefined)
    if (info && !info.isHosted && !info.isWorkspaceRemote) {
      if (info.platform === 'windows') return 'win32'
      if (info.platform === 'macos') return 'darwin'
      if (info.platform === 'linux' || info.platform === 'wsl') return 'linux'
    }
    if ((await $.env.get('OS')) === 'Windows_NT') return 'win32'
    try {
      return (await $.process.run(['uname', '-s'], { timeoutMs: 3_000 })).stdout.trim() === 'Darwin' ? 'darwin' : 'linux'
    } catch {
      return 'linux'
    }
  })()
  return platform
}
