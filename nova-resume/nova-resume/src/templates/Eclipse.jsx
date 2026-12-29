import React from "react";
import Block from "./shared/Block";
import { formatRange } from "../utils/dates";
import styles from "./Eclipse.module.css";

export default function Eclipse({ resume }) {
  const { personal, summary, experience, education, projects, skills } = resume;
  return (
    <article className={styles.page}>
      <header className={styles.header}>
        <h1>{personal?.[0]?.title}</h1>
        <p>{summary?.[0]?.details}</p>
      </header>
      {[["Experience", experience], ["Education", education], ["Projects", projects], ["Skills", skills]].map(
        ([heading, list]) => (
          <Block key={heading} heading={heading}>
            {list?.map((row, n) => (
              <div key={n} className={styles.row}>
                <strong>{row.title}</strong> <span>{row.organisation}</span>
                <em>{formatRange(row.from, row.to)}</em>
                <p>{row.details}</p>
              </div>
            ))}
          </Block>
        )
      )}
    </article>
  );
}
