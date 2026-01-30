import { X, Upload, Image as ImageIcon, Layout, Type, Monitor } from 'lucide-react';
// 1. 修复导入语法，添加 type 关键字
import { useStore, type UIConfig } from '../store';
import { useRef } from 'react';

// 2. 定义 Props 接口，解决索引类型报错
interface SliderProps {
  label: string;
  code: keyof UIConfig; // 关键：指定 code 必须是 UIConfig 的键
  min: number;
  max: number;
  step?: number;
  unit?: string;
}

export const SettingsPanel = () => {
  const { isSettingsOpen, toggleSettings, uiConfig, setUIConfig, wallpapers, addWallpaper, currentWallpaperIndex, setWallpaperIndex } = useStore();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => addWallpaper(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  // 3. 使用定义好的接口
  const SliderControl = ({ label, code, min, max, step = 1, unit = '' }: SliderProps) => (
    <div className="flex flex-col gap-1 mb-4">
      <div className="flex justify-between text-xs text-gray-400">
        <span>{label}</span>
        {/* 现在 TypeScript 知道 uiConfig[code] 是安全的 */}
        <span>{(uiConfig[code] as number).toFixed(step === 1 ? 0 : 2)}{unit}</span>
      </div>
      <input 
        type="range" min={min} max={max} step={step}
        value={uiConfig[code] as number}
        onChange={(e) => setUIConfig(code, parseFloat(e.target.value))}
        className="w-full h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
      />
    </div>
  );

  const drawerClass = isSettingsOpen ? 'translate-x-0' : 'translate-x-full';

  return (
    <div className={`fixed top-0 right-0 h-full w-[420px] bg-[#151923] shadow-2xl z-[100] transition-transform duration-300 ease-out border-l border-white/10 flex flex-col ${drawerClass}`}>
        
      <div className="flex justify-between items-center p-6 border-b border-white/5">
        <h2 className="text-white font-bold text-lg">设置</h2>
        <button onClick={() => toggleSettings(false)} className="p-2 hover:bg-white/10 rounded-full transition-colors text-white/70">
          <X size={20} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar p-6 text-white">
          
          {/* 布局模式选择 */}
          <section className="mb-8">
             <h4 className="text-sm font-bold text-gray-400 mb-4 flex items-center gap-2"><Monitor size={16}/> 界面布局</h4>
             <div className="flex gap-4">
               <button 
                 onClick={() => setUIConfig('layoutMode', 'split')}
                 className={`flex-1 p-4 rounded-xl border transition-all flex flex-col items-center gap-2 ${uiConfig.layoutMode === 'split' ? 'bg-blue-600/20 border-blue-500 text-white' : 'border-white/10 hover:bg-white/5 text-gray-400'}`}
               >
                 <div className="flex w-12 h-8 border border-current rounded opacity-50 p-1 justify-between">
                    <div className="w-3 h-full bg-current rounded-sm"></div>
                    <div className="w-3 h-full bg-current rounded-sm"></div>
                 </div>
                 <span className="text-xs">两侧布局</span>
               </button>

               <button 
                 onClick={() => setUIConfig('layoutMode', 'center')}
                 className={`flex-1 p-4 rounded-xl border transition-all flex flex-col items-center gap-2 ${uiConfig.layoutMode === 'center' ? 'bg-blue-600/20 border-blue-500 text-white' : 'border-white/10 hover:bg-white/5 text-gray-400'}`}
               >
                 <div className="flex flex-col items-center justify-center w-12 h-8 border border-current rounded opacity-50 gap-1">
                    <div className="w-6 h-3 bg-current rounded-sm"></div>
                 </div>
                 <span className="text-xs">居中布局</span>
               </button>
             </div>
          </section>

          <hr className="border-white/5 my-6" />

          {/* 壁纸设置 */}
          <section className="mb-8">
            <h4 className="text-sm font-bold text-gray-400 mb-4 flex items-center gap-2"><ImageIcon size={16}/> 壁纸管理</h4>
            <div className="flex gap-3 mb-4 overflow-x-auto pb-2">
              {wallpapers.map((wp, idx) => (
                <div 
                  key={idx} 
                  onClick={() => setWallpaperIndex(idx)}
                  className={`relative w-20 h-14 shrink-0 rounded-lg overflow-hidden cursor-pointer border-2 transition-all ${currentWallpaperIndex === idx ? 'border-blue-500' : 'border-transparent opacity-60 hover:opacity-100'}`}
                >
                  <img src={wp} className="w-full h-full object-cover" />
                </div>
              ))}
              <div onClick={() => fileInputRef.current?.click()} className="w-20 h-14 shrink-0 border-2 border-dashed border-white/20 rounded-lg flex items-center justify-center cursor-pointer hover:bg-white/5 hover:border-white/40">
                <Upload size={18} className="text-gray-400" />
              </div>
              <input type="file" ref={fileInputRef} onChange={handleFileUpload} accept="image/*" className="hidden" />
            </div>
            <div className="space-y-4">
                <SliderControl label="背景模糊" code="bgBlur" min={0} max={20} unit="px" />
                <SliderControl label="背景亮度" code="bgBrightness" min={0.2} max={1.5} step={0.1} />
            </div>
          </section>

          <hr className="border-white/5 my-6" />

          {/* 图标样式 */}
          <section className="mb-8">
            <h4 className="text-sm font-bold text-gray-400 mb-4 flex items-center gap-2"><Layout size={16}/> 图标样式</h4>
            <div className="space-y-4">
              <SliderControl label="图标尺寸" code="iconSize" min={32} max={128} unit="px" />
              <SliderControl label="圆角大小" code="borderRadius" min={0} max={64} unit="px" />
              <SliderControl label="Logo 比例" code="innerLogoSize" min={0.2} max={1} step={0.05} />
              <SliderControl label="文字间距" code="gapText" min={0} max={30} unit="px" />
              <SliderControl label="背景透明度" code="iconBgOpacity" min={0} max={1} step={0.05} />
              <SliderControl label="背景模糊" code="iconBgBlur" min={0} max={40} unit="px" />
            </div>
          </section>

          <hr className="border-white/5 my-6" />

          {/* 交互与网格 */}
          <section>
            <h4 className="text-sm font-bold text-gray-400 mb-4 flex items-center gap-2"><Type size={16}/> 交互与网格</h4>
            <div className="space-y-4">
              <SliderControl label="每行数量" code="gridColumns" min={4} max={12} step={1} />
              <SliderControl label="网格间距" code="gridGap" min={8} max={64} unit="px" />
              <SliderControl label="描边宽度" code="outlineWidth" min={0} max={10} unit="px" />
              <SliderControl label="描边透明度" code="outlineOpacity" min={0} max={1} step={0.1} />
            </div>
          </section>
      </div>
    </div>
  );
};