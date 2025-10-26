#!/usr/bin/env node

import {spawn} from 'child_process';
import getPort from 'portfinder';

async function startDevServer() {
    try {
        const port = await getPort.getPortPromise({port: 3000});

        console.log(`\n🚀 Starting development server on port ${port}...\n`);

        process.env.PORT = port.toString();

        const child = spawn('npx', ['webpack', 'serve', '--mode', 'development'], {
            stdio: 'inherit',
            shell: true
        });

        child.on('close', (code) => {
            process.exit(code);
        });

        process.on('SIGINT', () => {
            child.kill('SIGINT');
        });

        process.on('SIGTERM', () => {
            child.kill('SIGTERM');
        });

    } catch (error) {
        console.error('❌ Error starting dev server:', error);
        process.exit(1);
    }
}

startDevServer();
