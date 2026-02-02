import { X, Upload, Image as ImageIcon, Layout, Type, Monitor, RotateCcw, Minus, Plus } from 'lucide-react';
import { useStore, type UIConfig, DEFAULT_UI_CONFIG } from '../store';
import { useRef } from 'react';

// Counter 组件
interface CounterProps {
  label: string;
  code: keyof UIConfig;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  value: number;
  onChange: (val: number) => void;
  onReset: () => void;
}

const CounterControl = ({ label, min, max, step = 1, unit = '', value, onChange, onReset }: CounterProps) => {
    
    const handleDecrease = () => {
        const newValue = Math.max(min, Number((value - step).toFixed(2)));
        onChange(newValue);
    };

    const handleIncrease = () => {
        const newValue = Math.min(max, Number((value + step).toFixed(2)));
        onChange(newValue);
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        let val = parseFloat(e.target.value);
        if (isNaN(val)) return;
        onChange(val);
    };

    return (
        <div className="flex items-center justify-between py-2">
            <span className="text-sm text-gray-300 w-24">{label}</span>
            
            <div className="flex items-center gap-2 flex-1 justify-end">
                <div className="flex items-center bg-black/20 rounded-lg border border-white/10 p-1">
                    <button onClick={handleDecrease} className="p-1 hover:bg-white/10 rounded text-gray-400 hover:text-white transition-colors">
                        <Minus size={14} />
                    </button>
                    <input 
                        type="number" 
                        value={value} 
                        onChange={handleInputChange}
                        className="w-12 bg-transparent text-center text-sm outline-none appearance-none m-0 font-mono"
                    />
                    <span className="text-xs text-gray-500 pr-1 select-none">{unit}</span>
                    <button onClick={handleIncrease} className="p-1 hover:bg-white/10 rounded text-gray-400 hover:text-white transition-colors">
                        <Plus size={14} />
                    </button>
                </div>
                
                <button 
                    onClick={onReset}
                    title="重置为默认"
                    className="p-2 text-gray-500 hover:text-blue-400 hover:bg-blue-500/10 rounded-lg transition-colors"
                >
                    <RotateCcw size={14} />
                </button>
            </div>
        </div>
    );
};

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

  const renderCounter = (label: string, code: keyof UIConfig, min: number, max: number, step: number = 1, unit: string = '') => (
      <CounterControl 
        label={label}
        code={code}
        min={min}
        max={max}
        step={step}
        unit={unit}
        value={uiConfig[code] as number}
        onChange={(val) => setUIConfig(code, val)}
        onReset={() => setUIConfig(code, DEFAULT_UI_CONFIG[code])}
      />
  );

  const drawerClass = isSettingsOpen ? 'translate-x-0' : 'translate-x-full';

  return (
    // 移除 backdrop-blur
    <div className={`fixed top-0 right-0 h-full w-[420px] bg-[#151923] shadow-2xl z-[100] transition-transform duration-300 ease-out border-l border-white/10 flex flex-col ${drawerClass}`}>
        
      <div className="flex justify-between items-center p-6 border-b border-white/5">
        <h2 className="text-white font-bold text-lg">设置</h2>
        <button onClick={() => toggleSettings(false)} className="p-2 hover:bg-white/10 rounded-full transition-colors text-white/70">
          <X size={20} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar p-6 text-white space-y-8">
          
          {/* 布局模式 */}
          <section>
             <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4 flex items-center gap-2"><Monitor size={14}/> 界面布局</h4>
             
             {/* 整体布局 */}
             <div className="flex gap-4 mb-4">
               <button 
                 onClick={() => setUIConfig('layoutMode', 'split')}
                 className={`flex-1 p-3 rounded-xl border transition-all flex flex-col items-center gap-2 ${uiConfig.layoutMode === 'split' ? 'bg-blue-600/20 border-blue-500 text-white' : 'border-white/10 hover:bg-white/5 text-gray-400'}`}
               >
                 <div className="flex w-10 h-6 border border-current rounded opacity-50 p-0.5 justify-between">
                    <div className="w-2.5 h-full bg-current rounded-[1px]"></div>
                    <div className="w-2.5 h-full bg-current rounded-[1px]"></div>
                 </div>
                 <span className="text-xs">两侧布局</span>
               </button>

               <button 
                 onClick={() => setUIConfig('layoutMode', 'center')}
                 className={`flex-1 p-3 rounded-xl border transition-all flex flex-col items-center gap-2 ${uiConfig.layoutMode === 'center' ? 'bg-blue-600/20 border-blue-500 text-white' : 'border-white/10 hover:bg-white/5 text-gray-400'}`}
               >
                 <div className="flex flex-col items-center justify-center w-10 h-6 border border-current rounded opacity-50 gap-0.5">
                    <div className="w-5 h-2 bg-current rounded-[1px]"></div>
                 </div>
                 <span className="text-xs">居中布局</span>
               </button>
             </div>

             {/* Tab 样式切换 */}
             <div className="flex gap-4">
               <button 
                 onClick={() => setUIConfig('tabStyle', 'text')}
                 className={`flex-1 p-3 rounded-xl border transition-all flex flex-col items-center gap-2 ${uiConfig.tabStyle === 'text' ? 'bg-blue-600/20 border-blue-500 text-white' : 'border-white/10 hover:bg-white/5 text-gray-400'}`}
               >
                 <span className="text-xs border-b-2 border-current pb-0.5">文字样式</span>
               </button>

               <button 
                 onClick={() => setUIConfig('tabStyle', 'capsule')}
                 className={`flex-1 p-3 rounded-xl border transition-all flex flex-col items-center gap-2 ${uiConfig.tabStyle === 'capsule' ? 'bg-blue-600/20 border-blue-500 text-white' : 'border-white/10 hover:bg-white/5 text-gray-400'}`}
               >
                 <span className="text-xs px-2 py-0.5 bg-current text-[#151923] rounded-full">胶囊样式</span>
               </button>
             </div>

             {/* 新增：容器宽度控制 */}
             {renderCounter("容器最大宽度", "maxContainerWidth", 800, 2400, 50, "px")}
          </section>

          <hr className="border-white/5" />

          {/* 壁纸 */}
          <section>
            <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4 flex items-center gap-2"><ImageIcon size={14}/> 壁纸管理</h4>
            <div className="flex gap-3 mb-4 overflow-x-auto pb-2 scrollbar-hide">
              {wallpapers.map((wp, idx) => (
                <div 
                  key={idx} 
                  onClick={() => setWallpaperIndex(idx)}
                  className={`relative w-16 h-10 shrink-0 rounded-md overflow-hidden cursor-pointer border-2 transition-all ${currentWallpaperIndex === idx ? 'border-blue-500' : 'border-transparent opacity-60 hover:opacity-100'}`}
                >
                  <img src={wp} className="w-full h-full object-cover" />
                </div>
              ))}
              <div onClick={() => fileInputRef.current?.click()} className="w-16 h-10 shrink-0 border-2 border-dashed border-white/20 rounded-md flex items-center justify-center cursor-pointer hover:bg-white/5 hover:border-white/40">
                <Upload size={16} className="text-gray-400" />
              </div>
              <input type="file" ref={fileInputRef} onChange={handleFileUpload} accept="image/*" className="hidden" />
            </div>
            <div className="space-y-1">
                {renderCounter("背景模糊", "bgBlur", 0, 20, 1, "px")}
                {renderCounter("背景亮度", "bgBrightness", 0.2, 1.5, 0.1)}
            </div>
          </section>

          <hr className="border-white/5" />

          {/* 图标样式 */}
          <section>
            <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4 flex items-center gap-2"><Layout size={14}/> 图标样式</h4>
            <div className="space-y-1">
              {renderCounter("图标尺寸", "iconSize", 32, 128, 4, "px")}
              {renderCounter("圆角大小", "borderRadius", 0, 64, 2, "px")}
              {renderCounter("Logo 比例", "innerLogoSize", 0.2, 1, 0.05)}
              {renderCounter("文字间距", "gapText", 0, 30, 1, "px")}
              {renderCounter("背景透明", "iconBgOpacity", 0, 1, 0.05)}
              {renderCounter("背景模糊", "iconBgBlur", 0, 40, 2, "px")}
            </div>
          </section>

          <hr className="border-white/5" />

          {/* 交互与网格 */}
          <section>
            <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4 flex items-center gap-2"><Type size={14}/> 交互与网格</h4>
            <div className="space-y-1">
              {renderCounter("每行数量", "gridColumns", 4, 12, 1)}
              {renderCounter("网格间距", "gridGap", 8, 64, 4, "px")}
              {renderCounter("描边宽度", "outlineWidth", 0, 10, 1, "px")}
              {renderCounter("描边透明", "outlineOpacity", 0, 1, 0.1)}
            </div>
          </section>
      </div>
    </div>
  );
};