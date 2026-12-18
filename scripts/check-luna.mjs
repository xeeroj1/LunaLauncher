import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { LUNA_SERVER } from '../apps/renderer/src/renderer/src/lib/luna-server.ts'
import { authErrorMessage, authRecoveryAction } from '../apps/renderer/src/renderer/src/lib/auth-errors.ts'

const config = JSON.parse(readFileSync('apps/tauri/src-tauri/tauri.conf.json', 'utf8'))
assert.equal(config.productName, 'Luna Launcher')
assert.equal(config.identifier, 'com.lunalauncher.desktop')
assert.deepEqual(config.plugins.updater.endpoints, [])
assert.equal(config.bundle.createUpdaterArtifacts, false)
assert.deepEqual(config.plugins['deep-link'].desktop.schemes, ['luna'])
assert.ok(LUNA_SERVER.address.length > 0)
assert.ok(LUNA_SERVER.recommendedVersions.length > 0)
for (const name of readdirSync('locales').filter((name) => name.endsWith('.json'))) {
  const locale = JSON.parse(readFileSync('locales/' + name, 'utf8'))
  assert.ok(locale.home.lunaServer, name)
  assert.ok(locale.mcVersionSelect.recommendedVersions, name)
  assert.ok(locale.authErrors.clientNotConfigured, name)
  assert.equal(
    authErrorMessage(
      { code: 'AUTH_CLIENT_NOT_CONFIGURED', message: 'not for display' },
      locale.authErrors,
      'fallback'
    ),
    locale.authErrors.clientNotConfigured,
    name
  )
}
assert.equal(authRecoveryAction({ code: 'AUTH_CLIENT_NOT_CONFIGURED' }), 'none')
assert.ok(readFileSync('apps/tauri/src-tauri/src/auth.rs', 'utf8').includes('option_env!("LUNA_MICROSOFT_CLIENT_ID")'))
assert.ok(!readFileSync('apps/tauri/src-tauri/src/auth.rs', 'utf8').includes('2ca3a07c-2fa0-433d-820a-e2f752f44415'))
assert.ok(readFileSync('apps/tauri/src-tauri/src/secrets.rs','utf8').includes('com.lunalauncher.desktop'))
console.log('Luna configuration and auth smoke checks passed.')
