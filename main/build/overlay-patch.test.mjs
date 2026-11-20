// Run: node build/overlay-patch.test.mjs
// Verifies that the electron-overlay-window patch is applied and, on Linux,
// that the shipped native binary was compiled from the patched source.
import * as assert from 'node:assert/strict'
import { isLinuxX64, isSourcePatched, isPrebuiltPatched } from './overlay-native-common.mjs'

assert.ok(isSourcePatched(),
  'electron-overlay-window src/lib/x11.c is not patched (run patch-package).')

if (isLinuxX64) {
  assert.ok(isPrebuiltPatched(),
    'electron-overlay-window prebuilds/linux-x64 binary is not compiled from patched source ' +
    '(run `node build/build-overlay-native.mjs`).')
}
console.info('electron-overlay-window patch: OK')
