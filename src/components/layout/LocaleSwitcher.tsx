import { Link } from 'react-router-dom'

import { LOCALES } from '../../i18n/dictionary'
import { useLocale } from '../../i18n/LocaleProvider'
import styles from './LocaleSwitcher.module.css'

/** UZ / RU. Выбор сохраняется в localStorage внутри LocaleProvider. */
export function LocaleSwitcher({ className }: { className?: string }) {
  const { locale, pathFor } = useLocale()

  return (
    <div className={[styles.switcher, className].filter(Boolean).join(' ')}>
      {LOCALES.map((item, index) => (
        <span key={item}>
          {index > 0 ? <span className={styles.divider}>/</span> : null}
          <Link
            to={pathFor(item)}
            className={[styles.option, item === locale ? styles.active : ''].filter(Boolean).join(' ')}
            aria-current={item === locale ? 'true' : undefined}
            preventScrollReset
          >
            {item.toUpperCase()}
          </Link>
        </span>
      ))}
    </div>
  )
}
