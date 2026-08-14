import { Navigate, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useQueryClient } from '@tanstack/react-query'
import { can, type Permission } from '@aigram/shared'
import { api } from '../../api/client.ts'
import { useConversations, useMe } from '../../api/hooks.ts'
import { useLiveEvents } from '../../api/useLiveEvents.ts'
import { useLocale, useT } from '../../i18n/LocaleProvider.tsx'
import styles from './Cabinet.module.css'

type NavItem = { to: string; label: string; permission?: Permission; badge?: number }

export function CabinetLayout() {
  const t = useT()
  const { locale } = useLocale()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const me = useMe()

  // Живые события подключаем только когда сессия подтверждена.
  useLiveEvents(Boolean(me.data))

  const unattended = useConversations({ mode: 'MANAGER' })

  if (me.isLoading) {
    return <div className={styles.empty}>…</div>
  }

  if (me.isError || !me.data) {
    // Редирект декларативно: navigate() в фазе рендера — side effect,
    // который React выполняет дважды в StrictMode и ругается в консоли.
    return <Navigate to={`/${locale}/kirish`} replace />
  }

  const role = me.data.role
  const base = `/${locale}/kabinet`
  const unattendedCount =
    unattended.data?.pages.reduce((sum, page) => sum + page.items.length, 0) ?? 0
  const items: NavItem[] = [
    { to: base, label: t.cabinet.nav.inbox, badge: unattendedCount },
    { to: `${base}/voronka`, label: t.cabinet.nav.funnel },
    { to: `${base}/mijozlar`, label: t.cabinet.nav.contacts },
    { to: `${base}/vazifalar`, label: t.cabinet.nav.tasks },
    { to: `${base}/katalog`, label: t.cabinet.nav.catalog, permission: 'catalog:write' },
    { to: `${base}/bilimlar`, label: t.cabinet.nav.knowledge, permission: 'knowledge:write' },
    { to: `${base}/analitika`, label: t.cabinet.nav.analytics, permission: 'analytics:read' },
    { to: `${base}/sozlamalar`, label: t.cabinet.nav.settings },
  ]

  const logout = async () => {
    await api('/api/auth/logout', { method: 'POST' })
    // Кэш react-query — данные разлогиненного пользователя: диалоги, контакты,
    // /me. Не очистить его — значит показать их следующему, кто откроет кабинет.
    queryClient.clear()
    navigate(`/${locale}/kirish`, { replace: true })
  }

  const initials = me.data.user.name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

  return (
    <div className={styles.shell}>
      <aside className={styles.sidebar}>
        <div className={styles.brand}>
          <img className={styles.brandLogo} src="/aigram-logo-light.svg" alt="AI Gram" />
        </div>
        <div className={styles.orgName}>{me.data.organization.name}</div>

        <nav className={styles.nav}>
          {items
            .filter((item) => !item.permission || can(role, item.permission))
            .map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === base}
                className={({ isActive }) =>
                  [styles.navLink, isActive ? styles.navLinkActive : ''].filter(Boolean).join(' ')
                }
              >
                {item.label}
                {item.badge ? <span className={styles.navBadge}>{item.badge}</span> : null}
              </NavLink>
            ))}
        </nav>

        <div className={styles.sidebarFooter}>
          <div className={styles.userRow}>
            <div className={styles.avatar}>{initials}</div>
            <div>
              <div className={styles.userName}>{me.data.user.name}</div>
              <div className={styles.userRole}>{t.cabinet.roles[role]}</div>
            </div>
          </div>
          <button type="button" className={styles.logout} onClick={() => void logout()}>
            {t.cabinet.logout}
          </button>
        </div>
      </aside>

      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  )
}
