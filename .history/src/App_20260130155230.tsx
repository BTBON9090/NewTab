import { useState } from 'react';
import { Search, Grid, Plus, Settings, Cloud } from 'lucide-react';
import { COMMON_APPS, ENTERPRISE_APPS } from './data/mock';

function App() {
  const [activeTab, setActiveTab] = useState('全部');

  return (
    // 背景层：可以使用任意 Unsplash 图片
    <div 
      className="h-screen w-screen bg-cover bg-center flex flex-col items-center relative text-white transition-all duration-500"
      style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1497250681960-ef048c0ab947?q=80&w=3870&auto=format&fit=crop")' }}
    >
      {/* 遮罩层：让文字更清晰 */}
      <div className="absolute inset-0 bg-black/20 backdrop-blur-[1px]" />

      {/* 顶部 Header：时间与问候 */}
      <header className="relative z-10 w-full max-w-7xl flex justify-between items-center p-8">
        <div className="text-xl font-medium tracking-wide">北京雪诺科技有限公司</div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="text-3xl font-light">11:18</div>
            <div className="text-sm opacity-80">12月6日 周五</div>
          </div>
          {/* 右侧网盘入口 - 方案B建议 */}
          <button className="flex items-center gap-2 bg-glass-white hover:bg-white/30 backdrop-blur-md px-4 py-2 rounded-full transition-all border border-glass-border">
            <Cloud size={18} />
            <span className="text-sm">企业网盘</span>
          </button>
        </div>
      </header>

      {/* 核心内容区 */}
      <main className="relative z-10 w-full max-w-5xl flex-1 flex flex-col items-center mt-10 gap-12">
        
        {/* 1. 搜索框 */}
        <div className="w-full max-w-2xl relative group">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-blue-500 transition-colors">
            <Search size={20} />
          </div>
          <input 
            type="text" 
            placeholder="在 Google 或 企业内部 搜索..."
            className="w-full bg-white h-14 pl-12 pr-6 rounded-full text-gray-800 shadow-lg outline-none focus:ring-4 focus:ring-blue-500/30 transition-all text-lg"
          />
        </div>

        {/* 2. 常用应用区 (User Apps) - 悬浮设计 */}
        <div className="w-full px-8">
          <div className="flex items-center gap-2 mb-4 opacity-80 text-sm font-medium">
            <span className="w-1 h-4 bg-blue-400 rounded-full"></span>
            常用应用
          </div>
          <div className="flex flex-wrap gap-8 justify-start">
            {COMMON_APPS.map(app => (
              <a key={app.id} href="#" className="group flex flex-col items-center gap-2 hover:-translate-y-1 transition-transform">
                <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center shadow-lg group-hover:bg-white/20 border border-white/10">
                  <img src={app.icon as string} className="w-8 h-8" alt={app.name} />
                </div>
                <span className="text-xs font-medium drop-shadow-md">{app.name}</span>
              </a>
            ))}
            {/* 添加按钮 */}
            <button className="flex flex-col items-center gap-2 group">
               <div className="w-14 h-14 border-2 border-dashed border-white/30 rounded-2xl flex items-center justify-center hover:border-white/60 hover:bg-white/5 transition-all">
                 <Plus size={20} className="opacity-70" />
               </div>
               <span className="text-xs font-medium opacity-60">添加</span>
            </button>
          </div>
        </div>

        {/* 3. 企业应用区 (Enterprise Apps) - 容器化设计 */}
        <div className="w-full flex-1 min-h-[300px] bg-glass-white backdrop-blur-xl border border-glass-border rounded-t-3xl p-8 shadow-2xl">
          {/* Tab 导航 */}
          <div className="flex justify-between items-center mb-6 border-b border-white/10 pb-4">
             <div className="flex gap-6">
                {['全部', '生产力', '人力资源', '研发', '财务'].map(tab => (
                  <button 
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`text-sm font-medium transition-colors pb-1 relative ${activeTab === tab ? 'text-white' : 'text-white/50 hover:text-white/80'}`}
                  >
                    {tab}
                    {activeTab === tab && <div className="absolute bottom-[-17px] left-0 w-full h-[2px] bg-blue-400" />}
                  </button>
                ))}
             </div>
             <button className="text-xs flex items-center gap-1 opacity-60 hover:opacity-100 transition-opacity">
               <Grid size={14} /> 全部应用
             </button>
          </div>

          {/* 应用网格 */}
          <div className="grid grid-cols-6 gap-6">
             {ENTERPRISE_APPS.map(app => (
               <div key={app.id} className="flex flex-col items-center gap-3 p-3 rounded-xl hover:bg-white/10 transition-colors cursor-pointer group">
                  <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center text-blue-200 group-hover:scale-110 transition-transform">
                     {/* 动态渲染图标组件 */}
                     <app.icon size={24} />
                  </div>
                  <span className="text-xs text-white/90">{app.name}</span>
               </div>
             ))}
          </div>
        </div>
      </main>

      {/* 右下角设置 */}
      <div className="absolute bottom-6 right-6">
        <button className="w-10 h-10 bg-black/40 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-black/60 transition-colors">
           <Settings size={18} />
        </button>
      </div>
    </div>
  )
}

export default App