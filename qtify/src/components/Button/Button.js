import React from "react";
import styles from "./Button.module.css";

export default function Button({ text, onClick, ...rest }) {
  return (
    <button className={styles.button} onClick={onClick} {...rest}>
      {text}
    </button>
  );
}