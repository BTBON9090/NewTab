import { useState, useRef, useEffect } from 'react';
import { Search, Grid, Plus, Settings, Cloud, FileText, X } from 'lucide-react';
import { useStore } from './store';
import { AppIcon } from './components/AppIcon';
import { SettingsPanel } from './components/SettingsPanel';
import { AddAppModal } from './components/AddAppModal';

function App() {
  const { 
    commonApps, 
    enterpriseApps, 
    wallpapers, 
    currentWallpaperIndex, 
    uiConfig,
    toggleSettings 
  } = useStore();

  const [activeTab, setActiveTab] = useState('全部');
  const [isDriveOpen, setDriveOpen] = useState(false);
  const [isAddModalOpen, setAddModalOpen] = useState(false);
  const driveDropdownRef = useRef<HTMLDivElement>(null);

  const filteredEnterpriseApps = activeTab === '全部' 
    ? enterpriseApps 
    : enterpriseApps.filter((app: any) => app.category === activeTab);

  const isSplit = uiConfig.layoutMode === 'split';
  const isCapsuleTab = uiConfig.tabStyle === 'capsule';

  // 点击外部关闭网盘
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (isSplit && driveDropdownRef.current && !driveDropdownRef.current.contains(event.target as Node)) {
        setDriveOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isSplit]);

  const DriveContent = () => (
    <div className="space-y-3">
        {[1,2,3].map(i => (
             <div key={i} className="p-3 bg-white/5 hover:bg-white/10 rounded-lg border border-white/5 cursor-pointer flex items-center gap-3 transition-colors">
                <div className="w-8 h-8 bg-blue-500/20 rounded flex items-center justify-center text-blue-300">
                    <FileText size={16} />
                </div>
                <div>
                    <div className="text-sm font-medium text-white/90">202{i}年度战略规划.pdf</div>
                    <div className="text-xs text-white/40">10:00 AM • 2.4MB</div>
                </div>
             </div>
        ))}
        <div className="pt-2 border-t border-white/10 text-center">
            <button className="text-xs text-blue-400 hover:text-blue-300">查看全部文件</button>
        </div>
    </div>
  );

  return (
    <>
      <div 
        className="h-screen w-screen bg-cover bg-center overflow-hidden relative text-white transition-all duration-500"
        style={{ 
          backgroundImage: `url("${wallpapers[currentWallpaperIndex]}")`,
          filter: `brightness(${uiConfig.bgBrightness})`
        }}
      >
        <div className="absolute inset-0 pointer-events-none" style={{ backdropFilter: `blur(${uiConfig.bgBlur}px)` }} />
        <div className="absolute inset-0 bg-black/20 pointer-events-none" />

        <div className={`relative z-10 w-full h-full flex ${isSplit ? 'flex-row justify-between p-[40px] items-start' : 'flex-col items-center pt-8'}`}>
          
          <div className={`flex flex-col gap-8 transition-all duration-500 ${isSplit ? 'items-start w-[65%] max-w-5xl' : 'items-center w-full max-w-5xl'}`}>
            
            <h1 className="text-xl font-medium tracking-wide opacity-90 pl-1">北京雪诺科技有限公司</h1>

            <div className={`w-full relative group shrink-0 ${isSplit ? 'max-w-xl' : 'max-w-2xl'}`}>
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-blue-600 transition-colors">
                <Search size={20} />
              </div>
              <input 
                type="text" 
                placeholder="在 Google 或 企业内部 搜索..."
                className="w-full bg-white/95 backdrop-blur-md h-14 pl-12 pr-6 rounded-full text-gray-900 font-medium placeholder:text-gray-500/70 shadow-lg outline-none focus:ring-4 focus:ring-blue-500/30 transition-all text-lg"
              />
            </div>

            {/* 
               常用应用 - 重构为 Grid 布局 
               直接使用 uiConfig.gridColumns，保证和下方对齐
            */}
            <div className={`w-full shrink-0 ${isSplit ? '' : 'px-8'}`}>
              <div className={`flex items-center gap-2 mb-4 opacity-80 text-sm font-medium ${isSplit ? 'pl-1' : ''}`}>
                <span className="w-1 h-4 bg-blue-400 rounded-full"></span>
                常用应用
              </div>
              
              <div 
                className="grid"
                style={{ 
                    gridTemplateColumns: `repeat(${uiConfig.gridColumns}, minmax(0, 1fr))`, 
                    gap: `${uiConfig.gridGap}px` 
                }}
              >
                {commonApps.map(app => (
                  <AppIcon key={app.id} app={app} isCommon={true} />
                ))}
                
                <button 
                  onClick={() => setAddModalOpen(true)} 
                  className="flex flex-col items-center group w-full"
                  style={{ gap: `${uiConfig.gapText}px` }}
                >
                   <div 
                     className="border-2 border-dashed border-white/30 rounded-2xl flex items-center justify-center hover:border-white/60 hover:bg-white/10 transition-all shrink-0"
                     style={{ width: `${uiConfig.iconSize}px`, height: `${uiConfig.iconSize}px`, borderRadius: `${uiConfig.borderRadius}px` }}
                   >
                     <Plus size={24} className="opacity-70" />
                   </div>
                   <span className="text-xs font-medium opacity-60">添加</span>
                </button>
              </div>
            </div>

            {/* 企业应用容器 */}
            <div className="w-full flex-1 bg-glass-white backdrop-blur-xl border border-glass-border rounded-3xl p-8 shadow-2xl transition-all">
                {/* Tab Bar */}
                <div className="flex justify-between items-center mb-6 border-b border-white/10 pb-4">
                   <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
                      {['全部', '生产力', '人力资源', '研发', '财务', '沟通'].map(tab => (
                        <button 
                          key={tab}
                          onClick={() => setActiveTab(tab)}
                          className={`
                            text-sm font-medium transition-all whitespace-nowrap relative
                            ${isCapsuleTab 
                                ? `px-4 py-1.5 rounded-full ${activeTab === tab ? 'bg-white text-blue-900 shadow-md' : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white'}`
                                : `pb-1 ${activeTab === tab ? 'text-white' : 'text-white/50 hover:text-white/80'}`
                            }
                          `}
                        >
                          {tab}
                          {/* 文字模式下的下划线 */}
                          {!isCapsuleTab && activeTab === tab && <div className="absolute bottom-[-13px] left-0 w-full h-[2px] bg-blue-400" />}
                        </button>
                      ))}
                   </div>
                   <button onClick={() => setActiveTab('全部')} className="text-xs flex items-center gap-1 opacity-60 hover:opacity-100 whitespace-nowrap"><Grid size={14} /> 全部应用</button>
                </div>

                <div 
                  className="grid"
                  style={{ gridTemplateColumns: `repeat(${uiConfig.gridColumns}, minmax(0, 1fr))`, gap: `${uiConfig.gridGap}px` }}
                >
                   {filteredEnterpriseApps.map((app: any) => <AppIcon key={app.id} app={app} isCommon={false} />)}
                </div>
            </div>

          </div>

          <div className={`flex flex-col items-end gap-6 ${isSplit ? '' : 'absolute top-8 right-8'}`}>
             <div className="text-right">
                <div className="text-4xl font-light tracking-tight">11:18</div>
                <div className="text-sm opacity-70 font-medium">12月6日 周五</div>
             </div>

             <div className="relative" ref={driveDropdownRef}>
                <button 
                  onClick={() => setDriveOpen(!isDriveOpen)}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-full transition-all border border-glass-border ${isDriveOpen ? 'bg-white text-blue-900 shadow-xl' : 'bg-glass-white hover:bg-white/20 backdrop-blur-md'}`}
                >
                  <Cloud size={18} />
                  <span className="text-sm font-medium">企业网盘</span>
                </button>

                {isSplit && isDriveOpen && (
                   // 移除 backdrop-blur
                   <div className="absolute top-full right-0 mt-3 w-80 bg-[#1e293b] border border-white/10 rounded-2xl shadow-2xl p-4 animate-in fade-in slide-in-from-top-2 origin-top-right z-50">
                      <DriveContent />
                   </div>
                )}
             </div>
          </div>

        </div>

        {!isSplit && (
             // 移除 backdrop-blur
             <div className={`fixed top-0 right-0 h-full w-80 bg-[#0f172a] border-l border-white/10 z-40 transition-transform duration-300 transform ${isDriveOpen ? 'translate-x-0' : 'translate-x-full'} p-6 pt-24 shadow-2xl`}>
                <button onClick={() => setDriveOpen(false)} className="absolute top-6 right-6 p-2 hover:bg-white/10 rounded-full"><X size={20}/></button>
                <h3 className="text-lg font-bold mb-6 flex items-center gap-2"><Cloud size={20}/> 企业网盘</h3>
                <DriveContent />
             </div>
        )}

        <div className="fixed bottom-8 right-8 z-50">
          <button 
            onClick={() => toggleSettings(true)} 
            className="w-12 h-12 bg-black/40 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-black/80 transition-all shadow-lg hover:rotate-90 text-white/80 hover:text-white"
          >
             <Settings size={22} />
          </button>
        </div>
      </div>

      <SettingsPanel />
      <AddAppModal isOpen={isAddModalOpen} onClose={() => setAddModalOpen(false)} />
    </>
  )
}

export default App