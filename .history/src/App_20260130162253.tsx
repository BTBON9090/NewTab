import { useState } from 'react';
import { Search, Grid, Plus, Settings, Cloud } from 'lucide-react';
import { useStore } from './store'; // 引入 Store
import { AppIcon } from './components/AppIcon'; // 引入新组件
import { SettingsPanel } from './components/SettingsPanel'; // 引入设置面板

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
  const [isSidebarOpen, setSidebarOpen] = useState(false); // 右侧边栏状态

  // 核心修复：根据 Tab 筛选应用
  const filteredEnterpriseApps = activeTab === '全部' 
    ? enterpriseApps 
    : enterpriseApps.filter((app: any) => app.category === activeTab);

  return (
    <>
      <div 
        className="h-screen w-screen bg-cover bg-center flex flex-col items-center relative text-white transition-all duration-500 overflow-hidden"
        style={{ 
          backgroundImage: `url("${wallpapers[currentWallpaperIndex]}")`,
          filter: `brightness(${uiConfig.bgBrightness})`
        }}
      >
        {/* 单独的背景模糊层，防止影响到内容 */}
        <div 
          className="absolute inset-0 transition-all duration-500 pointer-events-none"
          style={{ backdropFilter: `blur(${uiConfig.bgBlur}px)` }} 
        />
        
        {/* 遮罩层 */}
        <div className="absolute inset-0 bg-black/20 pointer-events-none" />

        {/* 顶部 Header */}
        <header className="relative z-10 w-full max-w-7xl flex justify-between items-center p-8">
          <div className="text-xl font-medium tracking-wide">北京雪诺科技有限公司</div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-3xl font-light">11:18</div>
              <div className="text-sm opacity-80">12月6日 周五</div>
            </div>
            
            {/* 修复：网盘按钮点击 */}
            <button 
              onClick={() => setSidebarOpen(!isSidebarOpen)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all border border-glass-border ${isSidebarOpen ? 'bg-white text-blue-900' : 'bg-glass-white hover:bg-white/30 backdrop-blur-md'}`}
            >
              <Cloud size={18} />
              <span className="text-sm">企业网盘</span>
            </button>
          </div>
        </header>

        {/* 核心内容区 */}
        <main className="relative z-10 w-full max-w-5xl flex-1 flex flex-col items-center mt-6 gap-8 overflow-y-auto custom-scrollbar pb-20">
          
          {/* 1. 搜索框 */}
          <div className="w-full max-w-2xl relative group shrink-0">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-blue-500 transition-colors">
              <Search size={20} />
            </div>
            <input 
              type="text" 
              placeholder="在 Google 或 企业内部 搜索..."
              className="w-full bg-white/90 backdrop-blur-md h-14 pl-12 pr-6 rounded-full text-gray-800 shadow-lg outline-none focus:ring-4 focus:ring-blue-500/30 transition-all text-lg"
            />
          </div>

          {/* 2. 常用应用区 (使用 grid 控制间距) */}
          <div className="w-full px-8 shrink-0">
            <div className="flex items-center gap-2 mb-4 opacity-80 text-sm font-medium">
              <span className="w-1 h-4 bg-blue-400 rounded-full"></span>
              常用应用
            </div>
            <div className="flex flex-wrap" style={{ gap: `${uiConfig.gridGap}px` }}>
              {commonApps.map(app => (
                <AppIcon key={app.id} app={app} isCommon={true} />
              ))}
              
              {/* 添加按钮 */}
              <button 
                onClick={() => alert("添加应用功能后续迭代")} 
                className="flex flex-col items-center group"
                style={{ gap: `${uiConfig.gapText}px` }}
              >
                 <div 
                   className="border-2 border-dashed border-white/30 rounded-2xl flex items-center justify-center hover:border-white/60 hover:bg-white/5 transition-all"
                   style={{ width: `${uiConfig.iconSize}px`, height: `${uiConfig.iconSize}px`, borderRadius: `${uiConfig.borderRadius}px` }}
                 >
                   <Plus size={24} className="opacity-70" />
                 </div>
                 <span className="text-xs font-medium opacity-60">添加</span>
              </button>
            </div>
          </div>

          {/* 3. 企业应用区 */}
          <div className="w-full flex-1 min-h-[400px] bg-glass-white backdrop-blur-xl border border-glass-border rounded-t-3xl p-8 shadow-2xl transition-all">
            {/* Tab 导航 */}
            <div className="flex justify-between items-center mb-6 border-b border-white/10 pb-4">
               <div className="flex gap-6 overflow-x-auto pb-2 scrollbar-hide">
                  {['全部', '生产力', '人力资源', '研发', '财务', '沟通'].map(tab => (
                    <button 
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`text-sm font-medium transition-colors whitespace-nowrap pb-1 relative ${activeTab === tab ? 'text-white' : 'text-white/50 hover:text-white/80'}`}
                    >
                      {tab}
                      {activeTab === tab && <div className="absolute bottom-[-13px] left-0 w-full h-[2px] bg-blue-400" />}
                    </button>
                  ))}
               </div>
               {/* 修复：全部应用按钮点击 */}
               <button 
                  onClick={() => setActiveTab('全部')}
                  className="text-xs flex items-center gap-1 opacity-60 hover:opacity-100 transition-opacity whitespace-nowrap"
                >
                 <Grid size={14} /> 全部应用
               </button>
            </div>

            {/* 应用网格：使用 Store 中的配置 */}
            <div 
              className="grid"
              style={{ 
                gridTemplateColumns: `repeat(${uiConfig.gridColumns}, minmax(0, 1fr))`,
                gap: `${uiConfig.gridGap}px`
              }}
            >
               {filteredEnterpriseApps.map((app: any) => (
                 <AppIcon key={app.id} app={app} isCommon={false} />
               ))}
            </div>
            
            {filteredEnterpriseApps.length === 0 && (
              <div className="w-full h-40 flex items-center justify-center text-white/40">
                该分类下暂无应用
              </div>
            )}
          </div>
        </main>

        {/* 右下角设置按钮 - 修复点击 */}
        <div className="absolute bottom-6 right-6 z-20">
          <button 
            onClick={() => toggleSettings(true)} 
            className="w-12 h-12 bg-black/40 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-black/60 transition-colors shadow-lg hover:rotate-90 duration-500"
          >
             <Settings size={20} />
          </button>
        </div>

        {/* 右侧边栏 (Mock) */}
        <div className={`fixed top-0 right-0 h-full w-80 bg-[#0f172a]/95 backdrop-blur-xl border-l border-white/10 z-30 transition-transform duration-300 transform ${isSidebarOpen ? 'translate-x-0' : 'translate-x-full'} p-6`}>
           <div className="flex justify-between items-center mb-8">
             <h3 className="text-lg font-bold">企业网盘</h3>
             <button onClick={() => setSidebarOpen(false)}><X size={20} /></button>
           </div>
           <div className="space-y-4">
             <div className="p-4 bg-white/5 rounded-lg border border-white/5">
                <div className="text-sm font-medium mb-1">2024战略规划.pdf</div>
                <div className="text-xs text-gray-400">刚刚更新 • 2.4MB</div>
             </div>
             <div className="p-4 bg-white/5 rounded-lg border border-white/5">
                <div className="text-sm font-medium mb-1">设计资源规范_V2.fig</div>
                <div className="text-xs text-gray-400">1小时前 • 120MB</div>
             </div>
           </div>
        </div>
      </div>

      {/* 设置面板组件 */}
      <SettingsPanel />
    </>
  )
}

// 补一个 X 图标导入，因为上面 sidebar 用到了
import { X } from 'lucide-react';

export default App