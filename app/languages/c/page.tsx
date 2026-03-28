'use client';

import React, { useState } from 'react';
import styles from './page.module.css';

const DEFAULT_CODE = `#include <stdio.h>

int factorial(int n) {
    if (n == 0) return 1;
    return n * factorial(n - 1);
}

int main() {
    int num = 5;
    printf("Factorial of %d is %d\\n", num, factorial(num));
    return 0;
}`;

export default function CDemo() {
  const [code, setCode] = useState(DEFAULT_CODE);
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  const handleRun = async () => {
    setLoading(true);
    setOutput('Compiling and running...');
    setIsError(false);
    
    try {
      const response = await fetch('/api/run-c', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code })
      });
      
      const data = await response.json();
      
      if (!response.ok || data.error) {
        setIsError(true);
        setOutput(data.error || 'Server error occurred.');
      } else {
        setOutput(data.output);
      }
    } catch (err) {
      setIsError(true);
      setOutput('Failed to execute code. Cannot connect to the compiler endpoint.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`animate-fade-in ${styles.container}`}>
      <div className={styles.header}>
        <h1 className={styles.title}>C Language Showcase</h1>
        <p className={styles.subtitle}>
          Interactive demonstration of C compiling on a backend container, simulating the classic 
          low-level, robust problem-solving logic from my foundations.
        </p>
      </div>

      <div className={styles.editorSection}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <h2 className="neon-text" style={{ fontSize: '1.25rem' }}>Source Code (Editable)</h2>
          <textarea
            className={styles.codeBlock}
            value={code}
            onChange={(e) => setCode(e.target.value)}
            disabled={loading}
            spellCheck="false"
          />
          <div className={styles.actions}>
            <button 
              className={styles.runBtn} 
              onClick={handleRun} 
              disabled={loading}
            >
              {loading ? 'Executing...' : 'Run Code'}
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', height: '100%' }}>
          <h2 className="neon-text" style={{ fontSize: '1.25rem' }}>Standard Output</h2>
          <div className={`${styles.outputBlock} ${isError ? styles.outputError : ''}`}>
            {output || 'Output will appear here...'}
          </div>
        </div>
      </div>
    </div>
  );
}
