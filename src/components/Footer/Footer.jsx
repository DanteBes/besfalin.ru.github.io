import styles from './Footer.module.css'
import { FaGithub } from 'react-icons/fa'

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        <div className={styles.footerTextContainer}>
          <span className={styles.footerText}>© 2026 Dante Besfalin</span>
          <a href="/dev" className={styles.devButton}>
            Для разрабов
          </a>
        </div>

        <div className={styles.footerDevList}>
          <h2 className={styles.footerDevListTitle}>Разработчики</h2>
          <ul className={styles.footerList}>
            <li className={styles.footerObject}>
              <a
                href="https://github.com/DanteBes"
                target="_blank"
                title="Вас перенаправит на страницу: https://github.com/DanteBes"
                className={styles.footerLink}
              >
                <FaGithub />
                @DanteBes
              </a>
            </li>
            <li className={styles.footerObject}>
              <a
                href="https://github.com/art0tod"
                target="_blank"
                title="https://github.com/art0tod"
                className={styles.footerLink}
              >
                <FaGithub />
                @art0tod
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}

export default Footer
