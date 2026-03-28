import React from 'react';
import styles from './ProjectCard.module.css';

interface ProjectCardProps {
  title: string;
  problem: string;
  solution: string;
  techStack: string;
  outcome: string;
}

export default function ProjectCard({
  title,
  problem,
  solution,
  techStack,
  outcome
}: ProjectCardProps) {
  return (
    <div className={`glass-panel ${styles.card}`}>
      <h3 className={`neon-text ${styles.title}`}>{title}</h3>
      
      <div className={styles.section}>
        <span className={styles.label}>Problem:</span>
        <p className={styles.text}>{problem}</p>
      </div>

      <div className={styles.section}>
        <span className={styles.label}>Solution:</span>
        <p className={styles.text}>{solution}</p>
      </div>

      <div className={styles.section}>
        <span className={styles.label}>Tech Stack:</span>
        <div className={styles.techStack}>
          {techStack.split(',').map((tech) => (
            <span key={tech.trim()} className={styles.techBadge}>
              {tech.trim()}
            </span>
          ))}
        </div>
      </div>

      <div className={styles.section}>
        <span className={styles.label}>Outcome:</span>
        <p className={styles.text}>{outcome}</p>
      </div>
    </div>
  );
}
