import { useState, type FormEvent } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useQueryClient } from '@tanstack/react-query'
import { api, ApiError } from '../../api/client.ts'
import { useLocale, useT } from '../../i18n/LocaleProvider.tsx'
import styles from './Auth.module.css'

/**
 * Две половины одного сценария: запросить ссылку и задать новый пароль.
 * Ответ на запрос всегда одинаковый — по нему нельзя узнать, есть ли такой ящик.
 */
export function PasswordPage({ mode }: { mode: 'request' | 'reset' }) {
  const t = useT().cabinet.auth
  const { locale } = useLocale()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [params] = useSearchParams()
  const token = params.get('token')

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [sent, setSent] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [pending, setPending] = useState(false)

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    setError(null)
    setPending(true)
    try {
      if (mode === 'request') {
        await api('/api/auth/forgot-password', { method: 'POST', body: { email } })
        setSent(true)
      } else {
        if (!token) return
        await api('/api/auth/reset-password', { method: 'POST', body: { token, password } })
        // См. AuthPage: без сброса кэша /me кабинет вернёт на логин.
        queryClient.clear()
        navigate(`/${locale}/kabinet`, { replace: true })
      }
    } catch (caught) {
      setError(caught instanceof ApiError ? caught.message : String(caught))
    } finally {
      setPending(false)
    }
  }

  return (
    <div className={styles.page}>
      <form className={styles.card} onSubmit={submit}>
        <img className={styles.logo} src="/aigram-logo.svg" alt="AI Gram" />
        <h1 className={styles.title}>{mode === 'request' ? t.forgotTitle : t.resetTitle}</h1>
        <p className={styles.subtitle}>
          {mode === 'request' ? t.forgotSubtitle : t.resetSubtitle}
        </p>

        {mode === 'reset' && !token ? <div className={styles.error}>{t.tokenMissing}</div> : null}
        {error ? <div className={styles.error}>{error}</div> : null}
        {sent ? <p className={styles.demo}>{t.forgotSent}</p> : null}

        {mode === 'request' ? (
          <label className={styles.field}>
            <span className={styles.label}>{t.email}</span>
            <input
              className={styles.input}
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              autoComplete="email"
            />
          </label>
        ) : (
          <label className={styles.field}>
            <span className={styles.label}>{t.password}</span>
            <input
              className={styles.input}
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              minLength={8}
              autoComplete="new-password"
            />
          </label>
        )}

        <button
          className={styles.submit}
          type="submit"
          disabled={pending || (mode === 'reset' && !token)}
        >
          {mode === 'request' ? t.forgotSubmit : t.resetSubmit}
        </button>

        <Link className={styles.switch} to={`/${locale}/kirish`}>
          {t.backToLogin}
        </Link>
      </form>
    </div>
  )
}
