import { 
  Calculator, Calendar, FileText, Slack, Trello, Github,
  MessageSquare, Send, Video, Users, MonitorPlay, 
  Gitlab, GitBranch, Hammer, Box, Anchor, Code, AlertTriangle, Activity, Cloud, Server, Terminal,
  LayoutGrid, HardDrive, BookOpen, CheckCircle, StickyNote, Feather, 
  PenTool, Crop, Diamond, Image, Layers, Palette, AppWindow,
  Briefcase, Sprout, FileCheck, Banknote, UserPlus, Plane, Clock, 
  Database, BarChart4, Receipt, CreditCard, QrCode, 
  CloudLightning, Target, Headphones, MessageCircle, Mail, LineChart, PieChart, 
  Lock, Key, Shield, Globe, Search, Library, Utensils, Car,
  Signal, Wifi, Cpu
 } from 'lucide-react';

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
  { id: 120, name: '企业微信', icon: Slack, category: '沟通' }, // 假设这是最后一条

  // --- [新增] 沟通协作 (Communication) ---
  { id: 121, name: '钉钉', icon: MessageSquare, category: '沟通' },
  { id: 122, name: '飞书', icon: Send, category: '沟通' },
  { id: 123, name: 'Zoom', icon: Video, category: '沟通' },
  { id: 124, name: 'Teams', icon: Users, category: '沟通' },
  { id: 125, name: '腾讯会议', icon: MonitorPlay, category: '沟通' },
  { id: 126, name: 'Workplace', icon: Globe, category: '沟通' },

  // --- [新增] 研发开发 (Development) ---
  { id: 127, name: 'GitHub', icon: Github, category: '研发' },
  { id: 128, name: 'GitLab', icon: Gitlab, category: '研发' },
  { id: 129, name: 'Bitbucket', icon: GitBranch, category: '研发' },
  { id: 130, name: 'Jenkins', icon: Hammer, category: '研发' },
  { id: 131, name: 'Docker', icon: Box, category: '研发' },
  { id: 132, name: 'Kubernetes', icon: Anchor, category: '研发' },
  { id: 133, name: 'Postman', icon: Send, category: '研发' },
  { id: 134, name: 'VS Code', icon: Code, category: '研发' },
  { id: 135, name: 'Sentry', icon: AlertTriangle, category: '研发' },
  { id: 136, name: 'Datadog', icon: Activity, category: '研发' },
  { id: 137, name: '阿里云', icon: Cloud, category: '研发' },
  { id: 138, name: 'AWS', icon: Server, category: '研发' },
  { id: 139, name: 'Terminal', icon: Terminal, category: '研发' },

  // --- [新增] 生产力工具 (Productivity) ---
  { id: 140, name: 'Notion', icon: FileText, category: '生产力' },
  { id: 141, name: 'Office 365', icon: LayoutGrid, category: '生产力' },
  { id: 142, name: 'Google Drive', icon: HardDrive, category: '生产力' },
  { id: 143, name: 'Confluence', icon: BookOpen, category: '生产力' },
  { id: 144, name: 'Trello', icon: Trello, category: '生产力' },
  { id: 145, name: 'Asana', icon: CheckCircle, category: '生产力' },
  { id: 146, name: 'Monday', icon: Calendar, category: '生产力' },
  { id: 147, name: '印象笔记', icon: StickyNote, category: '生产力' },
  { id: 148, name: '语雀', icon: Feather, category: '生产力' },
  { id: 149, name: '百度网盘', icon: Cloud, category: '生产力' },

  // --- [新增] 设计创意 (Design) ---
  { id: 150, name: 'Figma', icon: PenTool, category: '设计' }, // 如果 Lucide 版本较新可用 Figma 图标
  { id: 151, name: 'Adobe XD', icon: Crop, category: '设计' },
  { id: 152, name: 'Sketch', icon: Diamond, category: '设计' },
  { id: 153, name: 'Canva', icon: Image, category: '设计' },
  { id: 154, name: 'InVision', icon: Layers, category: '设计' },
  { id: 155, name: 'Dribbble', icon: Palette, category: '设计' },
  { id: 156, name: 'Behance', icon: AppWindow, category: '设计' },

  // --- [新增] 人力资源 (HR) ---
  { id: 157, name: 'Workday', icon: Briefcase, category: '人力资源' },
  { id: 158, name: 'BambooHR', icon: Sprout, category: '人力资源' },
  { id: 159, name: 'OA审批', icon: FileCheck, category: '人力资源' },
  { id: 160, name: '薪酬系统', icon: Banknote, category: '人力资源' },
  { id: 161, name: '招聘管理', icon: UserPlus, category: '人力资源' },
  { id: 162, name: '差旅报销', icon: Plane, category: '人力资源' },
  { id: 163, name: '考勤打卡', icon: Clock, category: '人力资源' },

  // --- [新增] 财务 (Finance) ---
  { id: 164, name: 'SAP', icon: Database, category: '财务' },
  { id: 165, name: 'Oracle', icon: Server, category: '财务' },
  { id: 166, name: '用友', icon: BarChart4, category: '财务' },
  { id: 167, name: '金蝶', icon: Calculator, category: '财务' },
  { id: 168, name: '报销平台', icon: Receipt, category: '财务' },
  { id: 169, name: 'Stripe', icon: CreditCard, category: '财务' },
  { id: 170, name: '企业支付', icon: QrCode, category: '财务' },

  // --- [新增] 销售/市场 (Sales) ---
  { id: 171, name: 'Salesforce', icon: CloudLightning, category: '生产力' },
  { id: 172, name: 'HubSpot', icon: Target, category: '生产力' },
  { id: 173, name: 'Zendesk', icon: Headphones, category: '沟通' },
  { id: 174, name: 'Intercom', icon: MessageCircle, category: '沟通' },
  { id: 175, name: 'Mailchimp', icon: Mail, category: '生产力' },
  { id: 176, name: 'Analytics', icon: LineChart, category: '研发' },
  { id: 177, name: '百度统计', icon: PieChart, category: '研发' },

  // --- [新增] 安全/运维 (Security/Ops) ---
  { id: 178, name: 'Okta', icon: Lock, category: '研发' },
  { id: 179, name: '1Password', icon: Key, category: '生产力' },
  { id: 180, name: 'VPN', icon: Shield, category: '研发' },
  { id: 181, name: 'Splunk', icon: Search, category: '研发' },
  { id: 182, name: 'Zabbix', icon: Activity, category: '研发' },
  { id: 183, name: 'Grafana', icon: BarChart4, category: '研发' },
  { id: 184, name: 'Prometheus', icon: Signal, category: '研发' },
  
  // --- [新增] 行政/其他 (Admin) ---
  { id: 185, name: '内部Wiki', icon: Library, category: '生产力' },
  { id: 186, name: '订餐系统', icon: Utensils, category: '人力资源' },
  { id: 187, name: '用车申请', icon: Car, category: '人力资源' },
  { id: 188, name: 'IT报修', icon: Wifi, category: '人力资源' },
  { id: 189, name: '资产管理', icon: Cpu, category: '财务' },
];