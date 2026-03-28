import { NextRequest, NextResponse } from 'next/server';
import { exec } from 'child_process';
import { promisify } from 'util';
import fs from 'fs/promises';
import path from 'path';
import os from 'os';
import crypto from 'crypto';

const execAsync = promisify(exec);

export async function POST(req: NextRequest) {
  try {
    const { code } = await req.json();

    if (!code || typeof code !== 'string') {
      return NextResponse.json({ error: 'No code provided.' }, { status: 400 });
    }

    // Safety check - we simply reject any code that tries to include system commands easily.
    if (code.includes('system(') || code.includes('exec(')) {
      return NextResponse.json({ error: 'System commands are not allowed.' }, { status: 403 });
    }

    // Create a temporary directory and file
    const tmpDir = os.tmpdir();
    const sessionId = crypto.randomUUID();
    const sourceFilePath = path.join(tmpDir, `script_${sessionId}.c`);
    const executablePath = path.join(tmpDir, `app_${sessionId}`);

    // Write the source C code
    await fs.writeFile(sourceFilePath, code);

    try {
      // Compile the code using GCC
      await execAsync(`gcc ${sourceFilePath} -o ${executablePath}`);

      // Execute with a small timeout (3 seconds) to prevent infinite loops
      const { stdout, stderr } = await execAsync(`${executablePath}`, { timeout: 3000 });

      // Clean up files immediately
      await fs.unlink(sourceFilePath).catch(() => {});
      await fs.unlink(executablePath).catch(() => {});

      return NextResponse.json({ output: stdout || stderr || 'Success: No output.' });

    } catch (compileOrRunError: any) {
      // Clean up even on failure
      await fs.unlink(sourceFilePath).catch(() => {});
      await fs.unlink(executablePath).catch(() => {});

      return NextResponse.json({ 
        error: compileOrRunError.stderr || compileOrRunError.message || 'Execution failed.' 
      }, { status: 500 });
    }

  } catch (error: any) {
    return NextResponse.json({ error: 'Server error processing request.' }, { status: 500 });
  }
}
