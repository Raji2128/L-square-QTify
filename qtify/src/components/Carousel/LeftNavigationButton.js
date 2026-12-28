import React from "react";
import styles from "./NavigationButtons.module.css";

export default function LeftNavigationButton({ onClick }) {
  return (
    <button
      type="button"
      aria-label="Previous"
      className={`${styles.navButton} ${styles.left}`}
      onClick={onClick}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="15 18 9 12 15 6" />
      </svg>
    </button>
  );
}