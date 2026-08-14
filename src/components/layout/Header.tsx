import { useState } from 'react'

import { useLocale } from '../../i18n/LocaleProvider'
import { Button } from '../ui/Button'
import { LocaleSwitcher } from './LocaleSwitcher'
import styles from './Header.module.css'

export function Header() {
  const { t, locale } = useLocale()
  const [open, setOpen] = useState(false)

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a href="#top" aria-label="AI Gram" className={styles.logoLink}>
          <img className={styles.logo} src="/aigram-logo-light.svg" alt="AI Gram" width={167} height={48} />
        </a>

        <nav className={styles.nav} aria-label={t.header.navLabel}>
          {t.header.nav.map((item) => (
            <a key={item.id} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className={styles.actions}>
          <LocaleSwitcher />
          <a className={styles.loginLink} href={`/${locale}/kirish`}>
            {t.header.login}
          </a>
          <Button size="md" className={styles.headerCta} href="#demo">
            {t.header.cta}
          </Button>
          <button
            type="button"
            className={[styles.burger, open ? styles.burgerOpen : ''].filter(Boolean).join(' ')}
            aria-expanded={open}
            aria-label={open ? t.header.menuClose : t.header.menuOpen}
            onClick={() => setOpen((value) => !value)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <div className={[styles.menu, open ? styles.menuOpen : ''].filter(Boolean).join(' ')}>
        {t.header.nav.map((item) => (
          <a key={item.id} href={item.href} onClick={() => setOpen(false)}>
            {item.label}
          </a>
        ))}
        <a href={`/${locale}/kirish`} onClick={() => setOpen(false)}>
          {t.header.login}
        </a>
        <Button className={styles.menuCta} href="#demo" onClick={() => setOpen(false)}>
          {t.header.cta}
        </Button>
      </div>
    </header>
  )
}
