import raw from '../data/metrics.json';
import { num, int, type Lang } from './i18n';

export type Row = {
  id: string;
  label: { en: string; fa: string };
  value: number;
  kind: 'score' | 'percent';
  n?: number;
  weak?: boolean;
  lowerIsBetter?: boolean;
};

export type Group = {
  id: string;
  title: { en: string; fa: string };
  model: string | { en: string; fa: string };
  data: { en: string; fa: string };
  metric?: string;
  rows: Row[];
};

export const measuredOn = raw.measuredOn;
export const groups = raw.groups as Group[];
export const highlights = raw.highlights as {
  group: string;
  row: string;
  label: { en: string; fa: string };
}[];

export const localized = (v: string | { en: string; fa: string }, lang: Lang) =>
  typeof v === 'string' ? v : v[lang];

export const metricName = (g: Group) => g.metric ?? 'Score';

export function fmt(lang: Lang, row: Row): string {
  if (row.kind === 'percent') return `${num(lang, row.value, 1)}%`;
  return num(lang, row.value, row.value >= 0.1 ? 3 : 3);
}

export const count = (lang: Lang, n: number) => int(lang, n);

export function highlightRows(lang: Lang) {
  return highlights.map((h) => {
    const group = groups.find((g) => g.id === h.group);
    const row = group?.rows.find((r) => r.id === h.row);
    return {
      label: h.label[lang],
      value: row ? fmt(lang, row) : '—',
      weak: row?.weak,
    };
  });
}
