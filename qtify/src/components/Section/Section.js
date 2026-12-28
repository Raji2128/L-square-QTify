import React, { useState } from "react";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Card from "../Card/Card";
import Carousel from "../Carousel/Carousel";
import styles from "./Section.module.css";

export default function Section({
  title,
  data = [],
  type = "album",
  showAll = true,
  tabs,
  selectedTab,
  onTabChange,
}) {
  const [expanded, setExpanded] = useState(false);
  const showGrid = showAll && expanded;

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <h2 className={styles.title}>{title}</h2>
        {showAll && (
          <button
            type="button"
            className={styles.toggle}
            onClick={() => setExpanded((prev) => !prev)}
          >
            {expanded ? "Collapse" : "Show All"}
          </button>
        )}
      </div>

      {tabs && (
        <Tabs
          value={selectedTab}
          onChange={(_, value) => onTabChange(value)}
          variant="scrollable"
          scrollButtons={false}
          className={styles.tabs}
          TabIndicatorProps={{ style: { backgroundColor: "var(--color-green)" } }}
        >
          {tabs.map((tab) => (
            <Tab
              key={tab.key}
              value={tab.key}
              label={tab.label}
              className={styles.tab}
            />
          ))}
        </Tabs>
      )}

      {showGrid ? (
        <div className={styles.grid}>
          {data.map((item) => (
            <Card key={item.id} data={item} type={type} />
          ))}
        </div>
      ) : (
        <Carousel
          data={data}
          renderItem={(item) => <Card data={item} type={type} />}
        />
      )}
    </section>
  );
}