import React from "react";
import headphones from "../../assets/headphones.svg";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.content}>
        <h1 className={styles.title}>100 Thousand Songs, ad-free</h1>
        <p className={styles.subtitle}>Over thousands podcast episodes</p>
      </div>
      <img className={styles.image} src={headphones} alt="Headphones" />
    </section>
  );
}