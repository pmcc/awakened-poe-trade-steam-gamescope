// @ts-check
// electron-overlay-window ships a prebuilt Linux binary (prebuilds/linux-x64)
// that is loaded by `node-gyp-build` and does not contain our patch of
// `src/lib/x11.c` (see `electron-overlay-window+*.patch`).
// Recompile it from the patched source and replace the prebuilt binary.
import child_process from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import {
  pkgDir, prebuiltPath, nodeGypPath, isLinuxX64, isSourcePatched, isPrebuiltPatched
} from './overlay-native-common.mjs'

if (isLinuxX64 && !isPrebuiltPatched()) {
  if (!isSourcePatched()) {
    throw new Error('electron-overlay-window: source is not patched, patch-package must run first.')
  }

  console.info('Compiling electron-overlay-window from patched source...')
  child_process.execFileSync(process.execPath, [nodeGypPath, 'rebuild'], {
    cwd: pkgDir,
    stdio: 'inherit'
  })

  const built = path.join(pkgDir, 'build', 'Release', 'overlay_window.node')
  fs.copyFileSync(built, prebuiltPath)
  fs.rmSync(path.join(pkgDir, 'build'), { recursive: true, force: true })

  if (!isPrebuiltPatched()) {
    throw new Error('electron-overlay-window: compiled binary does not contain the patch.')
  }
}
