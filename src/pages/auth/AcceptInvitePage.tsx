import { useState, type FormEvent } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useQueryClient } from '@tanstack/react-query'
import { api, ApiError } from '../../api/client.ts'
import { useLocale, useT } from '../../i18n/LocaleProvider.tsx'
import styles from './Auth.module.css'

/**
 * Сюда ведёт ссылка из письма-приглашения. Токен одноразовый и живёт 7 дней;
 * принятие приглашения сразу создаёт сессию, поэтому дальше идём в кабинет.
 */
export function AcceptInvitePage() {
  const t = useT().cabinet.auth
  const { locale } = useLocale()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [params] = useSearchParams()
  const token = params.get('token')

  const [name, setName] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [pending, setPending] = useState(false)

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    if (!token) return
    setError(null)
    setPending(true)
    try {
      await api('/api/auth/accept-invite', { method: 'POST', body: { token, name, password } })
      // В кэше react-query лежит 401-ответ /me с прошлой попытки (retry: false).
      // Не сбросить его — CabinetLayout увидит isError и мгновенно вернёт на логин.
      queryClient.clear()
      navigate(`/${locale}/kabinet`, { replace: true })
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
        <h1 className={styles.title}>{t.inviteTitle}</h1>
        <p className={styles.subtitle}>{t.inviteSubtitle}</p>

        {!token ? <div className={styles.error}>{t.tokenMissing}</div> : null}
        {error ? <div className={styles.error}>{error}</div> : null}

        <label className={styles.field}>
          <span className={styles.label}>{t.name}</span>
          <input
            className={styles.input}
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
            autoComplete="name"
          />
        </label>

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

        <button className={styles.submit} type="submit" disabled={pending || !token}>
          {t.inviteSubmit}
        </button>

        <Link className={styles.switch} to={`/${locale}/kirish`}>
          {t.backToLogin}
        </Link>
      </form>
    </div>
  )
}
