import { mkdtempSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

export const isWindows = process.platform === 'win32'

// Windows 未開啟開發人員模式時不能建立 symlink；其他平台一律視為支援，避免 CI 默默略過安全測試。
export const canCreateSymlinks = !isWindows || probeSymlinks()

function probeSymlinks() {
  const root = mkdtempSync(join(tmpdir(), 'symlink-probe-'))
  try {
    writeFileSync(join(root, 'target'), '')
    symlinkSync(join(root, 'target'), join(root, 'link'))
    return true
  } catch {
    return false
  } finally {
    rmSync(root, { recursive: true, force: true })
  }
}
