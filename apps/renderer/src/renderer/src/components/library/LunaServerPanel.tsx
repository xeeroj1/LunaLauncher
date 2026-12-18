import { useState } from 'react'
import { useT } from '@/i18n'
import { api } from '@/lib/api'
import { LUNA_SERVER } from '@/lib/luna-server'
import { Button } from '@/components/ui/Button'

export function LunaServerPanel({ onCreate }: { onCreate: () => void }) {
  const t = useT()
  const [status, setStatus] = useState<string | null>(null)
  const [checking, setChecking] = useState(false)
  const [copied, setCopied] = useState(false)

  async function check() {
    setChecking(true)
    try {
      const result = await api.mc.pingServer(LUNA_SERVER.address)
      setStatus(
        result ? `${result.online}/${result.max} · ${result.latencyMs} ms` : t.home.lunaOffline
      )
    } catch {
      setStatus(t.home.lunaOffline)
    } finally {
      setChecking(false)
    }
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(LUNA_SERVER.address)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section
      style={{
        padding: 20,
        borderRadius: 'var(--radius)',
        background: 'linear-gradient(120deg, var(--surface), var(--accent-tint))',
        border: '1px solid var(--accent)',
        marginBottom: 20,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: 16,
      }}
    >
      <div>
        <h2 style={{ fontSize: 20, margin: '0 0 8px' }}>{t.home.lunaServer}</h2>
        <div style={{ fontFamily: 'monospace', userSelect: 'text' }}>{LUNA_SERVER.address}</div>
        {LUNA_SERVER.address.startsWith('localhost:') && (
          <div style={{ fontSize: 12, color: 'var(--ink-4)' }}>{t.home.lunaLocal}</div>
        )}
        <div style={{ fontSize: 12, marginTop: 8 }}>
          {t.home.lunaRecommended}: {LUNA_SERVER.recommendedVersions.join(', ')}
        </div>
        {status !== null && <div role="status">{status}</div>}
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        <Button variant="secondary" disabled={checking} onClick={() => void check()}>
          {checking ? t.home.lunaChecking : t.home.lunaCheck}
        </Button>
        <Button variant="secondary" onClick={() => void copy()}>
          {copied ? t.home.lunaCopied : t.home.lunaCopy}
        </Button>
        <Button onClick={onCreate}>{t.home.lunaCreate}</Button>
      </div>
    </section>
  )
}
