import styles from './Projects.module.css'

function Projects() {
  return (
    <main className={styles.root}>
      <div className={styles.content}>
        <h2 className={styles.title}>Проекты Ярослава</h2>
        <div className={styles.showBlock}>
          <img
            className={styles.showImage}
            src="https://picsum.photos/id/237/640/480"
            alt="test"
            width={640}
          ></img>
          <div className={styles.infoBlock}>
            <h3 className={styles.showTitle}>Проект 1</h3>
            <p className={styles.showText}>Описание проекта номер один</p>
            <a href="#">Ссылка на проект</a>
          </div>
        </div>
        <div className={styles.projectsRow}>
          <ul className={styles.projectsList}>
            <li className={styles.project}>
              <button className={styles.projectButton}>
                <h4 className={styles.projectTitle}>Проект 2</h4>
                <img
                  className={styles.projectImage}
                  src="https://picsum.photos/id/237/640/480"
                  alt="test"
                ></img>
              </button>
            </li>
            <li className={styles.project}>
              <button className={styles.projectButton}>
                <h4 className={styles.projectTitle}>Проект 2</h4>
                <img
                  className={styles.projectImage}
                  src="https://picsum.photos/id/237/640/480"
                  alt="test"
                ></img>
              </button>
            </li>
            <li className={styles.project}>
              <button className={styles.projectButton}>
                <h4 className={styles.projectTitle}>Проект 1</h4>
                <img
                  className={styles.projectImage}
                  src="https://picsum.photos/id/237/640/480"
                  alt="test"
                ></img>
              </button>
            </li>
            <li className={styles.project}>
              <button className={styles.projectButton}>
                <h4 className={styles.projectTitle}>Проект 2</h4>
                <img
                  className={styles.projectImage}
                  src="https://picsum.photos/id/237/640/480"
                  alt="test"
                ></img>
              </button>
            </li>
            <li className={styles.project}>
              <button className={styles.projectButton}>
                <h4 className={styles.projectTitle}>Проект 2</h4>
                <img
                  className={styles.projectImage}
                  src="https://picsum.photos/id/237/640/480"
                  alt="test"
                ></img>
              </button>
            </li>
            <li className={styles.project}>
              <button className={styles.projectButton}>
                <h4 className={styles.projectTitle}>Проект 2</h4>
                <img
                  className={styles.projectImage}
                  src="https://picsum.photos/id/237/640/480"
                  alt="test"
                ></img>
              </button>
            </li>
            <li className={styles.project}>
              <button className={styles.projectButton}>
                <h4 className={styles.projectTitle}>Проект 2</h4>
                <img
                  className={styles.projectImage}
                  src="https://picsum.photos/id/237/640/480"
                  alt="test"
                ></img>
              </button>
            </li>
            <li className={styles.project}>
              <button className={styles.projectButton}>
                <h4 className={styles.projectTitle}>Проект 2</h4>
                <img
                  className={styles.projectImage}
                  src="https://picsum.photos/id/237/640/480"
                  alt="test"
                ></img>
              </button>
            </li>
            <li className={styles.project}>
              <button className={styles.projectButton}>
                <h4 className={styles.projectTitle}>Проект 2</h4>
                <img
                  className={styles.projectImage}
                  src="https://picsum.photos/id/237/640/480"
                  alt="test"
                ></img>
              </button>
            </li>
            <li className={styles.project}>
              <button className={styles.projectButton}>
                <h4 className={styles.projectTitle}>Проект 2</h4>
                <img
                  className={styles.projectImage}
                  src="https://picsum.photos/id/237/640/480"
                  alt="test"
                ></img>
              </button>
            </li>
          </ul>
        </div>
      </div>
    </main>
  )
}

export default Projects
