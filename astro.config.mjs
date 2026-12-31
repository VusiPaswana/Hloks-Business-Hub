import { defineConfig } from 'astro/config';
import { wix } from '@wix/astro';
import wixHostingAdapter from '@wix/astro-wix-hosting-adapter';

export default defineConfig({
  output: 'server',
  integrations: [wix()],
  adapter: wixHostingAdapter()
});
