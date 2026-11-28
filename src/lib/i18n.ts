import en from '../../content/en/common.json';
import zh from '../../content/zh/common.json';
import type { Locale } from '@/types/expedition';
export const locales: Locale[] = ['en', 'zh'];
export const isLocale = (value: string): value is Locale => value === 'en' || value === 'zh';
export const dictionary = (locale: Locale) => locale === 'zh' ? zh : en;
export const pages = ['story', 'explore', 'science', 'archive', 'about'] as const;
export type Section = typeof pages[number];
