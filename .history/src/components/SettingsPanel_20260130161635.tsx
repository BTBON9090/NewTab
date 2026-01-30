import { X, Upload, Image as ImageIcon, Layout, Type } from 'lucide-react';
import { useStore, type UIConfig } from '../store';
import { useRef } from 'react';

export const SettingsPanel = () => {
  const { isSettingsOpen, toggleSettings, uiConfig, setUIConfig, wallpapers, addWallpaper, currentWallpaperIndex, setWallpaperIndex } = useStore();
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isSettingsOpen) return null;

  // 处理图片上传
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        addWallpaper(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // 通用滑块组件
  const SliderControl = ({ label, code, min, max, step = 1, unit = '' }: { label: string, code: keyof UIConfig, min: number, max: number, step?: number, unit?: string }) => (
    <div className="flex flex-col gap-1 mb-4">
      <div className="flex justify-between text-xs text-gray-400">
        <span>{label}</span>
        <span>{uiConfig[code].toFixed(step === 1 ? 0 : 2)}{unit}</span>
      </div>
      <input 
        type="range" min={min} max={max} step={step}
        value={uiConfig[code]}
        onChange={(e) => setUIConfig(code, parseFloat(e.target.value))}
        className="w-full h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
      />
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="w-[800px] h-[600px] bg-[#1a1f2e] rounded-2xl shadow-2xl border border-white/10 flex overflow-hidden">
        
        {/* 左侧导航 (简化版，实际可做Tab切换) */}
        <div className="w-48 bg-black/20 p-6 flex flex-col gap-2 border-r border-white/5">
          <h2 className="text-white font-bold text-lg mb-6">设置</h2>
          <div className="flex items-center gap-3 text-blue-400 bg-blue-500/10 p-2 rounded-lg cursor-pointer">
            <Layout size={18} /> 界面布局
          </div>
          {/* 这里可以加更多Tab */}
        </div>

        {/* 右侧内容 */}
        <div className="flex-1 p-8 overflow-y-auto custom-scrollbar text-white">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-medium">个性化定制</h3>
            <button onClick={() => toggleSettings(false)} className="p-2 hover:bg-white/10 rounded-full transition-colors">
              <X size={20} />
            </button>
          </div>

          {/* 1. 壁纸设置 */}
          <section className="mb-8">
            <h4 className="text-sm font-bold text-gray-400 mb-4 flex items-center gap-2"><ImageIcon size={16}/> 壁纸管理 (最多3张)</h4>
            <div className="flex gap-4 mb-4">
              {wallpapers.map((wp, idx) => (
                <div 
                  key={idx} 
                  onClick={() => setWallpaperIndex(idx)}
                  className={`relative w-24 h-16 rounded-lg overflow-hidden cursor-pointer border-2 transition-all ${currentWallpaperIndex === idx ? 'border-blue-500' : 'border-transparent opacity-60 hover:opacity-100'}`}
                >
                  <img src={wp} className="w-full h-full object-cover" />
                </div>
              ))}
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="w-24 h-16 border-2 border-dashed border-white/20 rounded-lg flex items-center justify-center cursor-pointer hover:bg-white/5 hover:border-white/40 transition-all"
              >
                <Upload size={20} className="text-gray-400" />
              </div>
              <input type="file" ref={fileInputRef} onChange={handleFileUpload} accept="image/*" className="hidden" />
            </div>
            <div className="grid grid-cols-2 gap-6">
               <SliderControl label="背景模糊" code="bgBlur" min={0} max={20} unit="px" />
               <SliderControl label="背景亮度" code="bgBrightness" min={0.2} max={1.5} step={0.1} />
            </div>
          </section>

          <hr className="border-white/10 my-6" />

          {/* 2. 图标样式 */}
          <section className="mb-8">
            <h4 className="text-sm font-bold text-gray-400 mb-4 flex items-center gap-2"><Layout size={16}/> 图标样式</h4>
            <div className="grid grid-cols-2 gap-6">
              <SliderControl label="图标尺寸" code="iconSize" min={32} max={128} unit="px" />
              <SliderControl label="圆角大小" code="borderRadius" min={0} max={64} unit="px" />
              <SliderControl label="图标内 Logo 大小" code="innerLogoSize" min={0.2} max={1} step={0.05} />
              <SliderControl label="文字间距" code="gapText" min={0} max={30} unit="px" />
              <SliderControl label="图标背景透明度" code="iconBgOpacity" min={0} max={1} step={0.05} />
              <SliderControl label="图标背景模糊" code="iconBgBlur" min={0} max={40} unit="px" />
            </div>
          </section>

          <hr className="border-white/10 my-6" />

          {/* 3. 交互与布局 */}
          <section>
            <h4 className="text-sm font-bold text-gray-400 mb-4 flex items-center gap-2"><Type size={16}/> 交互与网格</h4>
            <div className="grid grid-cols-2 gap-6">
              <SliderControl label="悬停描边宽度" code="outlineWidth" min={0} max={10} unit="px" />
              <SliderControl label="悬停描边透明度" code="outlineOpacity" min={0} max={1} step={0.1} />
              <SliderControl label="每行图标数量" code="gridColumns" min={4} max={12} step={1} />
              <SliderControl label="图标网格间距" code="gridGap" min={8} max={64} unit="px" />
            </div>
          </section>

        </div>
      </div>
    </div>
  );
};