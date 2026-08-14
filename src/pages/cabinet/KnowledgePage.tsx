import { useState, type FormEvent } from 'react'
import { api } from '../../api/client.ts'
import { qk, useInvalidate, useKnowledge } from '../../api/hooks.ts'
import { useT } from '../../i18n/LocaleProvider.tsx'
import styles from './Cabinet.module.css'

export function KnowledgePage() {
  const t = useT().cabinet
  const invalidate = useInvalidate()
  const docs = useKnowledge()

  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [tags, setTags] = useState('')
  const [error, setError] = useState<string | null>(null)

  const add = async (event: FormEvent) => {
    event.preventDefault()
    setError(null)
    try {
      await api('/api/knowledge', {
        method: 'POST',
        body: {
          title,
          body,
          tags: tags
            .split(',')
            .map((tag) => tag.trim())
            .filter(Boolean),
        },
      })
      setTitle('')
      setBody('')
      setTags('')
      void invalidate(qk.knowledge)
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : String(caught))
    }
  }

  const remove = async (id: string) => {
    await api(`/api/knowledge/${id}`, { method: 'DELETE' })
    void invalidate(qk.knowledge)
  }

  return (
    <>
      <header className={styles.header}>
        <div>
          <div className={styles.title}>{t.knowledge.title}</div>
          <div className={styles.subtitle}>{t.knowledge.subtitle}</div>
        </div>
      </header>

      <div className={styles.content}>
        <form className={styles.card} onSubmit={add}>
          <div className={styles.cardTitle}>{t.knowledge.addDoc}</div>
          {error ? <div className={styles.error}>{error}</div> : null}
          <div className={styles.field}>
            <span className={styles.label}>{t.knowledge.docTitle}</span>
            <input className={styles.input} value={title} onChange={(e) => setTitle(e.target.value)} required />
          </div>
          <div className={styles.field}>
            <span className={styles.label}>{t.knowledge.body}</span>
            <textarea
              className={styles.textarea}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              required
            />
          </div>
          <div className={styles.field}>
            <span className={styles.label}>{t.knowledge.tags}</span>
            <input
              className={styles.input}
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              placeholder={t.knowledge.tagsHint}
            />
          </div>
          <button className={styles.button} type="submit">
            {t.add}
          </button>
        </form>

        <div className={styles.card} style={{ marginTop: 16 }}>
          {(docs.data ?? []).length === 0 ? (
            <div className={styles.empty}>{t.knowledge.empty}</div>
          ) : (
            <table className={styles.table}>
              <tbody>
                {docs.data!.map((doc) => (
                  <tr key={doc.id}>
                    <td style={{ width: '30%' }}>
                      <strong>{doc.title}</strong>
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--muted-soft)' }}>
                        {doc.tags.join(' · ')}
                      </div>
                    </td>
                    <td style={{ color: 'var(--muted)', fontSize: 12.5 }}>
                      {doc.body.slice(0, 220)}
                      {doc.body.length > 220 ? '…' : ''}
                    </td>
                    <td style={{ textAlign: 'right', width: 120 }}>
                      <button
                        type="button"
                        className={[styles.button, styles.buttonDanger].join(' ')}
                        onClick={() => void remove(doc.id)}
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
