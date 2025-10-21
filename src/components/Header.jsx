import React from "react";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <h1 className={styles.title}>My First React App</h1>
        <nav className={styles.nav}>
          <a className={styles.link} href="#">
            Home
          </a>
          <a className={styles.link} href="#">
            About
          </a>
          <a className={styles.link} href="#">
            Gallery
          </a>
        </nav>
      </div>
    </header>
  );
}
