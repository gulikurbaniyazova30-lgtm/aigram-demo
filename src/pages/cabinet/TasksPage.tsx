import { useState } from 'react'
import { can } from '@aigram/shared'
import { api } from '../../api/client.ts'
import { qk, useInvalidate, useMe, useTasks } from '../../api/hooks.ts'
import { useT } from '../../i18n/LocaleProvider.tsx'
import styles from './Cabinet.module.css'

export function TasksPage() {
  const t = useT().cabinet
  const me = useMe()
  const invalidate = useInvalidate()
  const [mine, setMine] = useState(false)
  const [open, setOpen] = useState(true)

  const params = { mine, open }
  const tasks = useTasks(params)
  const canWrite = can(me.data?.role, 'task:write')

  const toggle = async (id: string, done: boolean) => {
    await api(`/api/crm/tasks/${id}`, { method: 'PATCH', body: { done } })
    void invalidate(qk.tasks(params))
  }

  return (
    <>
      <header className={styles.header}>
        <div>
          <div className={styles.title}>{t.tasks.title}</div>
          <div className={styles.subtitle}>{t.tasks.subtitle}</div>
        </div>
        <div className={styles.row}>
          <label className={styles.row}>
            <input type="checkbox" checked={mine} onChange={(e) => setMine(e.target.checked)} />
            <span>{t.tasks.onlyMine}</span>
          </label>
          <label className={styles.row}>
            <input type="checkbox" checked={open} onChange={(e) => setOpen(e.target.checked)} />
            <span>{t.tasks.onlyOpen}</span>
          </label>
        </div>
      </header>

      <div className={styles.content}>
        <div className={styles.card}>
          {(tasks.data ?? []).length === 0 ? (
            <div className={styles.empty}>{t.tasks.empty}</div>
          ) : (
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>{t.tasks.task}</th>
                  <th>{t.tasks.contact}</th>
                  <th>{t.tasks.assignee}</th>
                  <th>{t.tasks.due}</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {tasks.data!.map((task) => (
                  <tr key={task.id}>
                    <td style={{ textDecoration: task.doneAt ? 'line-through' : undefined }}>
                      {task.title}
                    </td>
                    <td>{task.contactName ?? '—'}</td>
                    <td>{task.assigneeName ?? '—'}</td>
                    <td>{task.dueAt ? new Date(task.dueAt).toLocaleDateString('ru-RU') : '—'}</td>
                    <td style={{ textAlign: 'right' }}>
                      {canWrite ? (
                        <button
                          type="button"
                          className={[styles.button, styles.buttonGhost].join(' ')}
                          onClick={() => void toggle(task.id, !task.doneAt)}
                        >
                          {task.doneAt ? t.tasks.reopen : t.tasks.markDone}
                        </button>
                      ) : null}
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
