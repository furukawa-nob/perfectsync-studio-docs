import DefaultTheme from 'vitepress/theme';
import type {Theme} from 'vitepress';
import {inBrowser} from 'vitepress';
import {setupLanguage} from './language';
import './custom.css';

export default {
  extends: DefaultTheme,
  enhanceApp({siteData, router}) {
    if (inBrowser) setupLanguage(siteData.value.base, router);
  }
} satisfies Theme;
