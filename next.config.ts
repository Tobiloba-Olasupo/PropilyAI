import type { NextConfig } from 'next';
import { PHASE_DEVELOPMENT_SERVER } from 'next/constants';

export default function nextConfig(phase: string): NextConfig {
  return {
    distDir: phase === PHASE_DEVELOPMENT_SERVER ? '.next-dev' : '.next',
    allowedDevOrigins: [
      'ais-dev-ntlyrwacdn6pvsxhvshosk-319243715556.europe-west2.run.app',
      'ais-pre-ntlyrwacdn6pvsxhvshosk-319243715556.europe-west2.run.app',
      '*.europe-west2.run.app',
      '*.run.app',
      'localhost',
      '127.0.0.1',
    ],
    images: {
      unoptimized: true,
    },
  };
}
