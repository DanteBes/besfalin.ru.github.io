import styles from './Contacts.module.css'
import { FaYoutube } from 'react-icons/fa'
import { FaTelegram, FaVk, FaGithub } from 'react-icons/fa6'
import { GenIcon } from 'react-icons/lib'

function Contacts() {
  return (
    <main className={styles.contacts}>
      <div className={styles.content}>
        <h1 className={styles.title}>Контакты</h1>
        <ul className={styles.cards}>
          <li className={styles.cardsItem}>
            <a
              href="https://band.link/X6F1Z"
              title="Вас перенаправит на страницу: https://band.link/X6F1Z"
              target="_blank"
              className={styles.card}
            >
              <BLicon className={styles.icon} />
              <span>BandLink</span>
            </a>
          </li>

          <li className={styles.cardsItem}>
            <a
              href="https://github.com/DanteBes"
              title="Вас перенаправит на страницу: "
              target="_blank"
              className={styles.card}
            >
              <FaGithub className={styles.icon} />
              <span>@DanteBes</span>
            </a>
          </li>
          <li className={styles.cardsItem}>
            <a
              href="https://youtube.com/@dantebesfalin"
              title="Вас перенаправит на страницу: https://youtube.com/@dantebesfalin"
              className={styles.card}
            >
              <FaYoutube className={styles.icon} />
              <span>@DanteBesfalin</span>
            </a>
          </li>
          <li className={styles.cardsItem}>
            <a
              href="https://t.me/dantebesfalin"
              title="Вас перенаправит на страницу: https://t.me/dantebesfalin"
              target="_blank"
              className={styles.card}
            >
              <FaTelegram className={styles.icon} />
              <span>@dantebesfalin</span>
            </a>
          </li>
          <li className={styles.cardsItem}>
            <a
              href="https://vk.ru/besfalin_yt"
              title="Вас перенаправит на страницу: "
              target="_blank"
              className={styles.card}
            >
              <FaVk className={styles.icon} />
              <span>@besfalin_yt</span>
            </a>
          </li>

          <li className={styles.cardsItem}>
            <a
              href="https://vk.ru/dantebesfalin"
              title="Вас перенаправит на страницу: "
              target="_blank"
              className={styles.card}
            >
              <FaVk className={styles.icon} />
              <span>@dantebesfalin</span>
            </a>
          </li>
        </ul>
      </div>
    </main>
  )
}

const BLicon = GenIcon({
  tag: 'svg',
  attr: { viewBox: '0 0 56 56', fill: 'currentColor' },
  child: [
    {
      tag: 'path',
      attr: {
        fillRule: 'evenodd',
        clipRule: 'evenodd',
        d: 'M8 33.6c0-8.963 0-13.437 1.75-16.862a16 16 0 0 1 6.988-6.988C20.163 8 24.638 8 33.6 8H48v14.4c0 8.963 0 13.438-1.75 16.863a16 16 0 0 1-6.987 6.987C35.838 48 31.363 48 22.4 48H8zM28 16l2.7 8.288h8.713l-7.05 5.125 2.7 8.287-7.05-5.125-7.05 5.125 2.7-8.288-7.05-5.124h8.712l2.7-8.288z',
      },
    },
  ],
})

export default Contacts
