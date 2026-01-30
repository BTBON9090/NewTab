import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { COMMON_APPS, ENTERPRISE_APPS } from './data/mock';

// 定义外观配置的类型
export interface UIConfig {
  iconSize: number;       // 图标尺寸 (px)
  borderRadius: number;   // 圆角 (px)
  outlineWidth: number;   // 描边宽度 (px)
  outlineOpacity: number; // 描边透明度 (0-1)
  iconBgOpacity: number;  // 图标背景透明度 (0-1)
  iconBgBlur: number;     // 图标背景模糊 (px)
  gapText: number;        // 图标与文字间距 (px)
  innerLogoSize: number;  // Logo 占容器的百分比 (0-1)
  gridGap: number;        // 图标间距 (px)
  gridColumns: number;    // 每行显示数量
  bgBlur: number;         // 壁纸模糊
  bgBrightness: number;   // 壁纸亮度
}

// [新增] 布局模式: 'center' (原有居中) | 'split' (新增两侧)
  layoutMode: 'center' | 'split';
}

// 定义整个应用的状态
interface AppState {
  // 数据
  commonApps: any[];
  enterpriseApps: any[];
  wallpapers: string[]; // Base64 格式存储图片
  currentWallpaperIndex: number;
  
  // UI 配置
  uiConfig: UIConfig;
  isSettingsOpen: boolean;

  // 动作
  setUIConfig: (key: keyof UIConfig, value: any) => void;
  toggleSettings: (isOpen: boolean) => void;
  addWallpaper: (base64: string) => void;
  setWallpaperIndex: (index: number) => void;
  moveAppToFront: (id: number, isCommon: boolean) => void;
  deleteApp: (id: number, isCommon: boolean) => void;
}

// [新增] 添加应用 Action
  addCommonApp: (app: { name: string; url: string; icon: string }) => void;
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      // 初始数据
      commonApps: COMMON_APPS,
      enterpriseApps: ENTERPRISE_APPS,
      // 默认放一张 Unsplash 图片
      wallpapers: ['https://images.unsplash.com/photo-1497250681960-ef048c0ab947?q=80&w=3870&auto=format&fit=crop'],
      currentWallpaperIndex: 0,
      isSettingsOpen: false,

      // 默认 UI 配置
      uiConfig: {
        iconSize: 56,
        borderRadius: 16,
        outlineWidth: 3,
        outlineOpacity: 0.5,
        iconBgOpacity: 0.1,
        iconBgBlur: 8,
        gapText: 8,
        innerLogoSize: 0.6,
        gridGap: 24,
        gridColumns: 6,
        bgBlur: 0,
        bgBrightness: 1,
        layoutMode: 'split', // 默认改为两侧布局
      },

      // Actions
      setUIConfig: (key, value) => set((state) => ({ 
        uiConfig: { ...state.uiConfig, [key]: value } 
      })),

      toggleSettings: (isOpen) => set({ isSettingsOpen: isOpen }),

      addWallpaper: (base64) => set((state) => {
        const newWallpapers = [...state.wallpapers, base64].slice(-3); // 最多保留3张
        return { wallpapers: newWallpapers, currentWallpaperIndex: newWallpapers.length - 1 };
      }),

      setWallpaperIndex: (index) => set({ currentWallpaperIndex: index }),

      moveAppToFront: (id, isCommon) => set((state) => {
        const listKey = isCommon ? 'commonApps' : 'enterpriseApps';
        const list = [...state[listKey]];
        const index = list.findIndex(item => item.id === id);
        if (index > 0) {
          const [item] = list.splice(index, 1);
          list.unshift(item);
        }
        return { [listKey]: list };
      }),

      deleteApp: (id, isCommon) => set((state) => {
        const listKey = isCommon ? 'commonApps' : 'enterpriseApps';
        return { [listKey]: state[listKey].filter(item => item.id !== id) };
      }),

      // [新增] 添加应用实现
      addCommonApp: (app) => set((state) => ({
        commonApps: [...state.commonApps, { ...app, id: Date.now() }]
      })),
    }),
    {
      name: 'snow-workspace-storage', // LocalStorage Key
    }
  )
);