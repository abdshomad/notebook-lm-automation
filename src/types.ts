/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Slide {
  id: string;
  title: string;
  subtitle: string;
  bullets: string[];
  layout: 'split' | 'hero' | 'grid' | 'metric';
  metric?: {
    value: string;
    label: string;
    trend?: 'up' | 'down' | 'neutral';
  };
  speakerNotes: string;
}

export interface InfographicItem {
  id: string;
  title: string;
  value?: string;
  metricLabel?: string;
  percentage?: number;
  description: string;
  status?: 'success' | 'warning' | 'info' | 'neutral';
  iconName?: string;
}

export interface ComparisonRow {
  label: string;
  values: string[];
}

export interface ComparisonData {
  headers: string[];
  rows: ComparisonRow[];
}

export interface InfographicData {
  title: string;
  type: 'timeline' | 'metrics' | 'process' | 'comparison';
  description: string;
  items: InfographicItem[];
  comparison?: ComparisonData;
}

export interface ResearchReport {
  rawText: string;
  summary: string;
  slides: Slide[];
  infographic: InfographicData;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  text: string;
  timestamp: string;
}
