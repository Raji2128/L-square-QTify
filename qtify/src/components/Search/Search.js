import React from "react";
import styles from "./Search.module.css";

export default function Search({ placeholder = "Search a album of your choice" }) {
  return (
    <div className={styles.search}>
      <input className={styles.input} type="text" placeholder={placeholder} />
      <button className={styles.searchButton} aria-label="Search">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
      </button>
    </div>
  );
}