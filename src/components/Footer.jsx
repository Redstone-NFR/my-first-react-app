import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <p>this is a footer</p>
        <div className={styles.socials}>
          <a className={styles.link} href="#">
            1
          </a>
          <a className={styles.link} href="#">
            2
          </a>
        </div>
      </div>
    </footer>
  );
}
