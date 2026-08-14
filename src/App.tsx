import { lazy, Suspense } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

import { isLocale } from './i18n/dictionary'
import { LocaleProvider, readStoredLocale } from './i18n/LocaleProvider'
import { AcceptInvitePage } from './pages/auth/AcceptInvitePage'
import { AuthPage } from './pages/auth/AuthPage'
import { PasswordPage } from './pages/auth/PasswordPage'
import { CabinetLayout } from './pages/cabinet/CabinetLayout'
import { AnalyticsPage } from './pages/cabinet/AnalyticsPage'
import { CatalogPage } from './pages/cabinet/CatalogPage'
import { ContactsPage } from './pages/cabinet/ContactsPage'
import { FunnelPage } from './pages/cabinet/FunnelPage'
import { InboxPage } from './pages/cabinet/InboxPage'
import { KnowledgePage } from './pages/cabinet/KnowledgePage'
import { SettingsPage } from './pages/cabinet/SettingsPage'
import { TasksPage } from './pages/cabinet/TasksPage'

// Лендинг — отдельный чанк: кабинет и другие разделы лягут рядом, не утяжеляя главную.
const HomePage = lazy(() =>
  import('./pages/home/HomePage').then((m) => ({ default: m.HomePage })),
)

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Живые обновления приходят по SSE, поэтому агрессивный поллинг не нужен.
      staleTime: 15_000,
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
})

/**
 * Редирект на сохранённую локаль, не теряя остальной путь и query:
 * `/kabinet/analitika` → `/uz/kabinet/analitika`, а `/en/taklif?token=…`
 * (кривая локаль в ссылке из письма) → `/uz/taklif?token=…` — токен выживает.
 */
function LocaleRedirect() {
  const location = useLocation()
  const [, first = ''] = location.pathname.split('/')
  // Двухбуквенный первый сегмент — попытка указать локаль: заменяем её.
  // Всё остальное («kabinet», «taklif»…) — обычный путь без локали: сохраняем целиком.
  const rest = /^[a-z]{2}$/i.test(first)
    ? location.pathname.slice(first.length + 1)
    : location.pathname
  return (
    <Navigate to={`/${readStoredLocale()}${rest}${location.search}${location.hash}`} replace />
  )
}

function LocaleRoute() {
  const { locale } = useParams<{ locale?: string }>()

  if (!isLocale(locale)) {
    return <LocaleRedirect />
  }

  return (
    <LocaleProvider>
      <Suspense fallback={null}>
        <Routes>
          <Route index element={<HomePage />} />
          <Route path="kirish" element={<AuthPage mode="login" />} />
          <Route path="royxatdan-otish" element={<AuthPage mode="register" />} />
          <Route path="taklif" element={<AcceptInvitePage />} />
          <Route path="parol-tiklash" element={<PasswordPage mode="request" />} />
          <Route path="parol-yangilash" element={<PasswordPage mode="reset" />} />
          <Route path="kabinet" element={<CabinetLayout />}>
            <Route index element={<InboxPage />} />
            <Route path="voronka" element={<FunnelPage />} />
            <Route path="mijozlar" element={<ContactsPage />} />
            <Route path="vazifalar" element={<TasksPage />} />
            <Route path="katalog" element={<CatalogPage />} />
            <Route path="bilimlar" element={<KnowledgePage />} />
            <Route path="analitika" element={<AnalyticsPage />} />
            <Route path="sozlamalar" element={<SettingsPage />} />
          </Route>
          <Route path="*" element={<Navigate to={`/${locale}`} replace />} />
        </Routes>
      </Suspense>
    </LocaleProvider>
  )
}

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/:locale/*" element={<LocaleRoute />} />
          <Route path="*" element={<LocaleRedirect />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  )
}
