import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useQueryClient } from '@tanstack/react-query'
import { api, ApiError } from '../../api/client.ts'
import { useLocale, useT } from '../../i18n/LocaleProvider.tsx'
import styles from './Auth.module.css'

type Mode = 'login' | 'register'

/** Вход и регистрация — одна форма, чтобы поля и стили не расходились. */
export function AuthPage({ mode }: { mode: Mode }) {
  const t = useT().cabinet.auth
  const { locale } = useLocale()
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [organizationName, setOrganizationName] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [pending, setPending] = useState(false)

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    setError(null)
    setPending(true)
    try {
      if (mode === 'login') {
        await api('/api/auth/login', { method: 'POST', body: { email, password } })
      } else {
        await api('/api/auth/register', {
          method: 'POST',
          body: { email, password, name, organizationName, locale },
        })
      }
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
        <h1 className={styles.title}>{mode === 'login' ? t.loginTitle : t.registerTitle}</h1>
        <p className={styles.subtitle}>{mode === 'login' ? t.loginSubtitle : t.registerSubtitle}</p>

        {error ? <div className={styles.error}>{error}</div> : null}

        {mode === 'register' ? (
          <>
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
              <span className={styles.label}>{t.organizationName}</span>
              <input
                className={styles.input}
                value={organizationName}
                onChange={(event) => setOrganizationName(event.target.value)}
                required
              />
            </label>
          </>
        ) : null}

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

        <label className={styles.field}>
          <span className={styles.label}>{t.password}</span>
          <input
            className={styles.input}
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
            minLength={8}
            autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
          />
        </label>

        <button className={styles.submit} type="submit" disabled={pending}>
          {mode === 'login' ? t.signIn : t.signUp}
        </button>

        <Link
          className={styles.switch}
          to={mode === 'login' ? `/${locale}/royxatdan-otish` : `/${locale}/kirish`}
        >
          {mode === 'login' ? t.toRegister : t.toLogin}
        </Link>

        {mode === 'login' ? (
          <Link className={styles.switch} to={`/${locale}/parol-tiklash`}>
            {t.forgotLink}
          </Link>
        ) : null}

        {mode === 'login' ? <p className={styles.demo}>{t.demoHint}</p> : null}
      </form>
    </div>
  )
}
