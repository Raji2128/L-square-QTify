import React from "react";
import styles from "./Hero.module.css";

const headphonesSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#34c94b" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>`;

const headphones = `data:image/svg+xml;utf8,${encodeURIComponent(headphonesSvg)}`;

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