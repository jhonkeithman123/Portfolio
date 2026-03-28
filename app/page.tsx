import React from 'react';
import styles from './page.module.css';
import ProgressBar from '../components/ProgressBar';
import ProjectCard from '../components/ProjectCard';

export default function Home() {
  return (
    <div className={`animate-fade-in ${styles.dashboard}`}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <h1 className={styles.title}>
          Hi, I&apos;m <span className="neon-text">Keith Justine Virgines</span>
        </h1>
        <p className={styles.subtitle}>
          IT Student at PUP specializing in backend troubleshooting, Git workflows, 
          and cryptography. Exploring the art of scalable, resilient solutions.
        </p>
        <div className={styles.contactLinks}>
          <a href="#" className={styles.contactLink}>GitHub</a>
          <a href="#" className={styles.contactLink}>LinkedIn</a>
          <a href="mailto:your.email@example.com" className={styles.contactLink}>Email</a>
        </div>
      </section>

      {/* Skills Section */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Skills Progress</h2>
        <div className={`glass-panel`} style={{ padding: '2rem' }}>
          <ProgressBar label="Backend Development (Supabase, PostgreSQL, TS)" percentage={80} />
          <ProgressBar label="Git & Workflow Management (Monorepos, filtering)" percentage={95} />
          <ProgressBar label="Scripting & Automation (Bash, FFmpeg)" percentage={70} />
          <ProgressBar label="Cryptography (Modular arithmetic, ciphers)" percentage={75} />
          <ProgressBar label="Mobile Development (React Native)" percentage={60} />
        </div>
      </section>

      {/* Projects Grid */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Projects Showcase</h2>
        <div className={styles.grid}>
          <ProjectCard 
            title="React Native Crypto Calc"
            problem="Needed a tool to dynamically test modular arithmetic and cipher operations."
            solution="Built a calculator with dynamic input, encryption/decryption, and process logging."
            techStack="React Native, TypeScript"
            outcome="Educational tool for peers, with clear logs for learning."
          />
          <ProjectCard 
            title="Batch Video Conversion"
            problem="Manual video conversion was repetitive and error-prone."
            solution="Automated with Bash + FFmpeg, including alias setup and error handling."
            techStack="Bash, FFmpeg"
            outcome="Faster, reproducible video conversion across platforms."
          />
          <ProjectCard 
            title="Monorepo Architecture"
            problem="Managing shared logic across multiple apps was messy."
            solution="Designed contract-based packages for modularity and reproducibility."
            techStack="Turborepo, TypeScript"
            outcome="Cleaner workflows, easier scaling for future apps."
          />
          <ProjectCard 
            title="AI Prompt System"
            problem="Needed structured, auto-updating documentation."
            solution="Markdown-based portfolio with auto-generated TOCs."
            techStack="Markdown, Next.js, AI"
            outcome="Transparent, reproducible portfolio showcasing progress."
          />
        </div>
      </section>

      {/* Timeline Section */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Timeline</h2>
        <div className={styles.timeline}>
          <div className={styles.timelineItem}>
            <div className={styles.timelineYear}>Current Focus</div>
            <div className={styles.timelineDesc}>Backend resilience, cryptography exploration, workflow automation.</div>
          </div>
          <div className={styles.timelineItem}>
            <div className={styles.timelineYear}>Year 2</div>
            <div className={styles.timelineDesc}>Advanced programming, DSA, mobile dev, technopreneurship.</div>
          </div>
          <div className={styles.timelineItem}>
            <div className={styles.timelineYear}>Year 1</div>
            <div className={styles.timelineDesc}>OS, statistics, programming foundations.</div>
          </div>
        </div>
      </section>
    </div>
  );
}
