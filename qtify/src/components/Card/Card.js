import React from "react";
import Chip from "@mui/material/Chip";
import styles from "./Card.module.css";

export default function Card({ data, type = "album" }) {
  const isSong = type === "song";
  const count = isSong ? data.likes : data.follows;
  const label = isSong ? "Likes" : "Follows";

  return (
    <div className={styles.card}>
      <div className={styles.imageWrapper}>
        <img className={styles.image} src={data.image} alt={data.title} />
      </div>
      <div className={styles.bottom}>
        <Chip
          className={styles.chip}
          size="small"
          label={`${count ?? 0} ${label}`}
        />
        <p className={styles.title}>{data.title}</p>
      </div>
    </div>
  );
}