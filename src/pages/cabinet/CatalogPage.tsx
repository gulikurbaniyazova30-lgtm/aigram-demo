import { useState, type FormEvent } from 'react'
import { api } from '../../api/client.ts'
import { qk, useInvalidate, useProducts } from '../../api/hooks.ts'
import { useT } from '../../i18n/LocaleProvider.tsx'
import styles from './Cabinet.module.css'

type SearchHit = { id: string; name: string; score: number; inStock: boolean }

/** Атрибуты вводятся строкой «rang=oq, razmer=42» — так быстрее, чем формой на каждое поле. */
function parseAttrs(input: string): Record<string, string> {
  return Object.fromEntries(
    input
      .split(',')
      .map((pair) => pair.split('='))
      .filter((pair) => pair.length === 2 && pair[0].trim() && pair[1].trim())
      .map(([key, value]) => [key.trim(), value.trim()]),
  )
}

const formatAttrs = (attrs: Record<string, string>) =>
  Object.entries(attrs)
    .map(([key, value]) => `${key}=${value}`)
    .join(', ')

export function CatalogPage() {
  const t = useT().cabinet
  const invalidate = useInvalidate()
  const products = useProducts()

  const [name, setName] = useState('')
  const [sku, setSku] = useState('')
  const [price, setPrice] = useState('')
  const [attrs, setAttrs] = useState('')
  const [description, setDescription] = useState('')
  const [error, setError] = useState<string | null>(null)

  const [probe, setProbe] = useState('krasofka')
  const [hits, setHits] = useState<SearchHit[] | null>(null)

  const add = async (event: FormEvent) => {
    event.preventDefault()
    setError(null)
    try {
      await api('/api/catalog', {
        method: 'POST',
        body: {
          name,
          sku: sku || undefined,
          description,
          attrs: parseAttrs(attrs),
          price: price ? Number(price) : null,
          inStock: true,
        },
      })
      setName('')
      setSku('')
      setPrice('')
      setAttrs('')
      setDescription('')
      void invalidate(qk.products())
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : String(caught))
    }
  }

  const remove = async (id: string) => {
    await api(`/api/catalog/${id}`, { method: 'DELETE' })
    void invalidate(qk.products())
  }

  const runProbe = async () => {
    setHits(await api<SearchHit[]>('/api/catalog/search', { query: { q: probe } }))
  }

  return (
    <>
      <header className={styles.header}>
        <div>
          <div className={styles.title}>{t.catalog.title}</div>
          <div className={styles.subtitle}>{t.catalog.subtitle}</div>
        </div>
      </header>

      <div className={styles.content}>
        <div className={styles.grid2}>
          <form className={styles.card} onSubmit={add}>
            <div className={styles.cardTitle}>{t.catalog.addProduct}</div>
            {error ? <div className={styles.error}>{error}</div> : null}

            <div className={styles.field}>
              <span className={styles.label}>{t.catalog.name}</span>
              <input className={styles.input} value={name} onChange={(e) => setName(e.target.value)} required />
            </div>
            <div className={styles.row}>
              <div className={styles.field} style={{ flex: 1 }}>
                <span className={styles.label}>{t.catalog.sku}</span>
                <input className={styles.input} value={sku} onChange={(e) => setSku(e.target.value)} />
              </div>
              <div className={styles.field} style={{ flex: 1 }}>
                <span className={styles.label}>{t.catalog.price}</span>
                <input
                  className={styles.input}
                  type="number"
                  min="0"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                />
              </div>
            </div>
            <div className={styles.field}>
              <span className={styles.label}>{t.catalog.attrs}</span>
              <input
                className={styles.input}
                value={attrs}
                onChange={(e) => setAttrs(e.target.value)}
                placeholder={t.catalog.attrsHint}
              />
            </div>
            <div className={styles.field}>
              <span className={styles.label}>{t.catalog.description}</span>
              <textarea
                className={styles.textarea}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
            <button className={styles.button} type="submit">
              {t.add}
            </button>
          </form>

          <div className={styles.card}>
            <div className={styles.cardTitle}>{t.catalog.testSearch}</div>
            <p className={styles.cardHint}>{t.catalog.testHint}</p>
            <div className={styles.row} style={{ margin: '14px 0' }}>
              <input
                className={styles.input}
                style={{ flex: 1 }}
                value={probe}
                onChange={(e) => setProbe(e.target.value)}
              />
              <button
                type="button"
                className={[styles.button, styles.buttonGhost].join(' ')}
                onClick={() => void runProbe()}
              >
                {t.search}
              </button>
            </div>
            {hits === null ? null : hits.length === 0 ? (
              <div className={styles.notice}>{t.catalog.testEmpty}</div>
            ) : (
              <table className={styles.table}>
                <tbody>
                  {hits.map((hit) => (
                    <tr key={hit.id}>
                      <td>{hit.name}</td>
                      <td style={{ textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 11 }}>
                        {hit.score}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

        <div className={styles.card} style={{ marginTop: 16 }}>
          {(products.data ?? []).length === 0 ? (
            <div className={styles.empty}>{t.catalog.empty}</div>
          ) : (
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>{t.catalog.name}</th>
                  <th>{t.catalog.attrs}</th>
                  <th>{t.catalog.price}</th>
                  <th>{t.catalog.inStock}</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {products.data!.map((product) => (
                  <tr key={product.id}>
                    <td>
                      <strong>{product.name}</strong>
                      {product.sku ? (
                        <span style={{ color: 'var(--muted-soft)' }}> · {product.sku}</span>
                      ) : null}
                    </td>
                    <td style={{ fontFamily: 'var(--font-mono)', fontSize: 11 }}>
                      {formatAttrs(product.attrs) || '—'}
                    </td>
                    <td>
                      {product.price !== null
                        ? `${product.price.toLocaleString('ru-RU')} ${product.currency}`
                        : '—'}
                    </td>
                    <td>{product.inStock ? '✓' : '—'}</td>
                    <td style={{ textAlign: 'right' }}>
                      <button
                        type="button"
                        className={[styles.button, styles.buttonDanger].join(' ')}
                        onClick={() => void remove(product.id)}
                      >
                        {t.delete}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </>
  )
}
