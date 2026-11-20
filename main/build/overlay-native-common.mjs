// @ts-check
import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)

/**
 * Revision marker embedded in `src/lib/x11.c` by `electron-overlay-window+*.patch`.
 * Bump it together with the patch so that already built binaries are rebuilt.
 */
export const PATCH_MARKER = 'apt-gamescope-patch-v2'

export const pkgDir = path.dirname(require.resolve('electron-overlay-window/package.json'))
export const sourcePath = path.join(pkgDir, 'src', 'lib', 'x11.c')
export const prebuiltPath = path.join(pkgDir, 'prebuilds', 'linux-x64', 'electron-overlay-window.node')
export const nodeGypPath = require.resolve('node-gyp/bin/node-gyp.js')

export const isLinuxX64 = process.platform === 'linux' && process.arch === 'x64'

export function isSourcePatched () {
  return fs.readFileSync(sourcePath, 'utf-8').includes(PATCH_MARKER)
}

export function isPrebuiltPatched () {
  return fs.readFileSync(prebuiltPath).includes(PATCH_MARKER)
}
