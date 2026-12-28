import React from "react";
import logo from "../../assets/logo.svg";
import styles from "./Logo.module.css";

export default function Logo() {
  return <img className={styles.logo} src={logo} alt="QTify logo" />;
}