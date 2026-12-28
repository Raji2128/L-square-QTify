import React from "react";
import styles from "./NavigationButtons.module.css";

export default function RightNavigationButton({ onClick }) {
  return (
    <button
      type="button"
      aria-label="Next"
      className={`${styles.navButton} ${styles.right}`}
      onClick={onClick}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="9 18 15 12 9 6" />
      </svg>
    </button>
  );
}