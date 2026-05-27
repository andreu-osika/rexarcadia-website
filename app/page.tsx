import styles from './page.module.css'

export default function Home() {
  return (
    <main className={styles.main}>
      <img
        src="/rex-arcadia-mark.png"
        alt=""
        aria-hidden="true"
        className={styles.mark}
      />
      <h1 className={styles.wordmark}>Rex Arcadia</h1>
    </main>
  )
}