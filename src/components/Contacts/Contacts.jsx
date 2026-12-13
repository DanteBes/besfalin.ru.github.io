import styles from './Contacts.module.css'
import { FaYoutube } from 'react-icons/fa'
import { FaTelegram, FaVk, FaGithub } from 'react-icons/fa6'

function Contacts() {
  return (
    <main className={styles.contacts}>
      <div className={styles.content}>
        <h1 className={styles.title}>Контакты</h1>
        <ul className={styles.cards}>
          <li className={styles.cardsItem}>
            <a href="https://github.com/DanteBes" className={styles.card}>
              <FaGithub className={styles.icon} />
              <span>@DanteBes</span>
            </a>
          </li>
          <li className={styles.cardsItem}>
            <a href="https://github.com/DanteBes" className={styles.card}>
              <FaYoutube className={styles.icon} />
              <span>@DanteBes</span>
            </a>
          </li>
          <li className={styles.cardsItem}>
            <a href="https://github.com/DanteBes" className={styles.card}>
              <FaTelegram className={styles.icon} />
              <span>@DanteBes</span>
            </a>
          </li>
          <li className={styles.cardsItem}>
            <a href="https://github.com/DanteBes" className={styles.card}>
              <FaVk className={styles.icon} />
              <span>@DanteBes</span>
            </a>
          </li>
        </ul>
      </div>
    </main>
  )
}

export default Contacts
