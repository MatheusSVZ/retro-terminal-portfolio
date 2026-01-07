import React from 'react';

export enum Theme {
  CYBER = 'CYBER',
  MATRIX = 'MATRIX',
  AMBER = 'AMBER',
  DRACULA = 'DRACULA'
}

export type CommandType = 'help' | 'about' | 'projects' | 'contact' | 'clear' | 'theme' | 'sudo' | 'matrix' | 'skills' | 'experience' | 'all' | 'error' | 'unknown' | 'pirulito123' | 'cafe' | '42' | 'linux' | 'party' | 'pong';

export interface HistoryItem {
  id: string;
  type: 'input' | 'output';
  content: React.ReactNode;
  isHtml?: boolean; // If true, render as HTML/JSX, otherwise just text
}

export interface Project {
  name: string;
  description: string;
  url: string;
}