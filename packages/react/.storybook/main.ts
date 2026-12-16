import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  // Stories are generated from docs/examples.tsx by scripts/build-stories.mjs, so the docs and
  // Storybook never drift apart. Hand-written stories go in stories/.
  stories: ['./generated/**/*.stories.tsx', '../stories/**/*.stories.tsx'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  framework: '@storybook/react-vite',
  core: { disableTelemetry: true },
  viteFinal: (cfg) => ({ ...cfg, server: { ...cfg.server, fs: { allow: ['../../..'] } } }),
};
export default config;
