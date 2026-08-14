import { useT } from '../../i18n/LocaleProvider'
import { Mono } from '../ui/Mono'
import { LocaleSwitcher } from './LocaleSwitcher'
import styles from './Footer.module.css'

export function Footer() {
  const t = useT()

  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div className={styles.brand}>
          <img className={styles.logo} src="/aigram-logo-light.svg" alt="AI Gram" width={167} height={48} />
          <p className={styles.tagline}>{t.footer.tagline}</p>
          <LocaleSwitcher />
        </div>

        {t.footer.columns.map((column) => (
          <nav key={column.label} className={styles.column} aria-label={column.label}>
            <Mono className={styles.columnLabel}>{column.label}</Mono>
            {column.links.map((link) => (
              <a key={link.label} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
        ))}

        <div className={styles.column}>
          <Mono className={styles.columnLabel}>{t.footer.contactLabel}</Mono>
          <span className={styles.placeholder}>{t.footer.phone}</span>
          <span className={styles.placeholder}>{t.footer.email}</span>
          <span>{t.footer.city}</span>
        </div>
      </div>

      <div className={styles.bottom}>
        <span>{t.footer.copyright}</span>
        <a href="#top">{t.footer.privacy}</a>
      </div>

      <div className={styles.mobile}>
        <div className={styles.mobileHead}>
          <img className={styles.logo} src="/aigram-logo-light.svg" alt="AI Gram" width={167} height={48} />
          <LocaleSwitcher />
        </div>
        <div className={styles.mobileLinks}>
          {t.footer.columns[0].links.map((link) => (
            <a key={link.label} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>
        <div className={styles.mobileContacts}>{t.footer.contactsMobile}</div>
        <div className={styles.mobileCopyright}>{t.footer.copyrightMobile}</div>
      </div>
    </footer>
  )
}
