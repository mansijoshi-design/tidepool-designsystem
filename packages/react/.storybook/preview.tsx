import type { Preview } from '@storybook/react-vite';
import '@fontsource-variable/figtree';
import '@fontsource-variable/fraunces';
import '../../../css/tokens.css';
import '../../../brands/northlight/tokens.css';
import '../../../css/components.css';
import { TidepoolProvider } from '../src';

const preview: Preview = {
  globalTypes: {
    theme: {
      description: 'Theme',
      toolbar: { title: 'Theme', icon: 'circlehollow', items: [{ value: 'light', title: 'Light' }, { value: 'dark', title: 'Dark' }], dynamicTitle: true },
    },
    brand: {
      description: 'Client brand',
      toolbar: { title: 'Brand', icon: 'paintbrush', items: [{ value: 'tidepool', title: 'Tidepool' }, { value: 'northlight', title: 'Northlight' }], dynamicTitle: true },
    },
  },
  initialGlobals: { theme: 'light', brand: 'tidepool' },
  decorators: [
    (Story, { globals }) => {
      const theme = globals.theme === 'dark' ? 'dark' : 'light';
      const brand = globals.brand === 'northlight' ? 'northlight' : undefined;
      // The story canvas takes the theme's own background so Dark is readable edge to edge.
      document.body.style.background = 'var(--background-default)';
      document.documentElement.setAttribute('data-theme', theme);
      if (brand) document.documentElement.setAttribute('data-brand', brand);
      else document.documentElement.removeAttribute('data-brand');
      return (
        <TidepoolProvider theme={theme} brand={brand} style={{ minHeight: 0 }}>
          <Story />
        </TidepoolProvider>
      );
    },
  ],
  parameters: {
    layout: 'padded',
    controls: { expanded: true },
    a11y: { test: 'todo' },
  },
};
export default preview;
