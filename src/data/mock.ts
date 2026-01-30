import { Calculator, Calendar, FileText, Slack, Trello, Github } from 'lucide-react';

// 常用应用
export const COMMON_APPS = [
  { id: 1, name: 'Spotify', icon: 'https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg' },
  { id: 2, name: 'Figma', icon: 'https://upload.wikimedia.org/wikipedia/commons/3/33/Figma-logo.svg' },
  { id: 3, name: 'Gmail', icon: 'https://upload.wikimedia.org/wikipedia/commons/7/7e/Gmail_icon_%282020%29.svg' },
];

// 企业应用
export const ENTERPRISE_APPS = [
  { id: 101, name: '明道云', icon: FileText, category: '生产力' },
  { id: 102, name: 'Jira', icon: Trello, category: '生产力' },
  { id: 103, name: 'GitLab', icon: Github, category: '开发' },
  { id: 104, name: 'HR系统', icon: Calendar, category: '行政' },
  { id: 105, name: '财务通', icon: Calculator, category: '财务' },
  { id: 106, name: 'Slack', icon: Slack, category: '沟通' },
];