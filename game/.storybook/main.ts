import type {StorybookConfig} from '@storybook/svelte-vite'
const config:StorybookConfig={stories:['../src/**/*.stories.ts'],framework:'@storybook/svelte-vite',addons:['@storybook/addon-a11y'],core:{disableTelemetry:true}}
export default config
