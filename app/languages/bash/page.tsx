import React from 'react';
import Link from 'next/link';

export default function BashDemo() {
  return (
    <div className="glass-panel animate-fade-in" style={{ padding: '3rem', marginTop: '3rem', textAlign: 'center' }}>
      <h1 className="neon-text" style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>Bash Scripting Showcase</h1>
      <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', marginBottom: '2rem' }}>
        coming soon: A walkthrough of my FFmpeg automation scripts and system utilities.
      </p>
      <Link href="/" style={{ color: 'var(--accent-blue)', textDecoration: 'underline' }}>
        Return to Dashboard
      </Link>
    </div>
  );
}
