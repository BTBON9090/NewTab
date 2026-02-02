import { useState, useRef, useEffect } from 'react';
import { Search, Grid, Plus, Settings, Cloud, FileText, X, ChevronDown, ChevronUp,Command } from 'lucide-react';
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
  // [新增] 常用应用折叠状态
  const [isCommonAppsExpanded, setIsCommonAppsExpanded] = useState(false);

  // [修改] 智能计算显示数量
  // 假设 gridColumns 是 6，默认显示 2 行 = 12 个
  const defaultCount = uiConfig.gridColumns * 2; 
  // 计算实际应用总数
  const totalCommonApps = commonApps.length;
  // 是否需要折叠功能 (如果总数 <= 默认显示数，就不需要折叠按钮)
  const showCollapseBtn = totalCommonApps > defaultCount;
  
  const driveDropdownRef = useRef<HTMLDivElement>(null);

  const filteredEnterpriseApps = activeTab === '全部' 
    ? enterpriseApps 
    : enterpriseApps.filter((app: any) => app.category === activeTab);

  const isSplit = uiConfig.layoutMode === 'split';
  const isCapsuleTab = uiConfig.tabStyle === 'capsule';

  // [新增] 搜索框 Ref
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (isSplit && driveDropdownRef.current && !driveDropdownRef.current.contains(event.target as Node)) {
        setDriveOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isSplit]);
  // [新增] 快捷键监听 Cmd/Ctrl + K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);


  const DriveContent = () => (
    <div className="space-y-3">
        {[1,2,3].map(i => (
             <div key={i} className="p-3 bg-white/5 hover:bg-white/10 rounded-lg border border-white/5 cursor-pointer flex items-center gap-3 transition-colors">
                <div className="w-8 h-8 bg-blue-500/20 rounded flex items-center justify-center text-blue-300"><FileText size={16} /></div>
                <div><div className="text-sm font-medium text-white/90">202{i}年度战略规划.pdf</div><div className="text-xs text-white/40">10:00 AM • 2.4MB</div></div>
             </div>
        ))}
        <div className="pt-2 border-t border-white/10 text-center"><button className="text-xs text-blue-400 hover:text-blue-300">查看全部文件</button></div>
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
          
          {/* 左侧主要内容区：应用了 maxWidth 控制 */}
          <div 
            className={`flex flex-col gap-8 transition-all duration-500 ${isSplit ? 'items-start w-full' : 'items-center w-full'}`}
            style={{ 
              maxWidth: `${uiConfig.maxContainerWidth}px`,
              // [新增] 关键修改：限制最大高度为屏幕高度减去 padding，强迫内部出现 flex 伸缩
              height: isSplit ? 'calc(100vh - 100px)' : 'calc(100vh - 60px)' 
            }} // [新增] 宽度控制
          >
            
            <h1 className="text-xl font-medium tracking-wide opacity-90 pl-1">北京雪诺科技有限公司</h1>

            {/* 搜索框重构：支持快捷键、聚焦动效 */}
            <div className={`w-full relative group shrink-0 z-20 transition-all duration-300 ${isSplit ? 'max-w-xl' : 'max-w-2xl hover:scale-[1.02] focus-within:scale-[1.02]'}`}>
              {/* 背景光晕效果 */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full blur opacity-0 group-focus-within:opacity-100 transition duration-500"></div>
              
              <div className="relative flex items-center w-full">
                <div className="absolute left-5 text-white/50 group-focus-within:text-blue-400 transition-colors duration-300">
                  <Search size={22} className="group-focus-within:rotate-90 transition-transform duration-500" />
                </div>
                
                <input 
                  ref={searchInputRef}
                  type="text" 
                  placeholder="在Google或企业内部搜索..." 
                  className="w-full h-16 pl-14 pr-16 rounded-full bg-white/10 border border-white/10 backdrop-blur-xl text-white placeholder:text-white/40 shadow-2xl outline-none focus:bg-white/15 focus:border-white/20 transition-all text-lg font-light tracking-wide"
                />

                {/* 右侧快捷键提示 */}
                <div className="absolute right-5 flex items-center gap-1 px-2 py-1 rounded-md bg-white/5 border border-white/5 text-xs text-white/40 pointer-events-none group-focus-within:opacity-0 transition-opacity">
                  <Command size={10} />
                  <span>K</span>
                </div>
              </div>
            </div>

            {/* 常用应用区域 */}
            <div className={`w-full shrink-0 flex flex-col ${isSplit ? '' : 'px-8'}`}>
              
              {/* 标题栏 + 固定操作入口 */}
              <div className={`flex items-center justify-between mb-4 opacity-80 text-sm font-medium ${isSplit ? 'pl-1' : ''}`}>
                <div className="flex items-center gap-2">
                  <span className="w-1 h-4 bg-blue-400 rounded-full shadow-[0_0_10px_rgba(96,165,250,0.6)]"></span>
                  <span className="text-white/90">常用应用</span>
                  {/* 计数徽标 */}
                  <span className="px-1.5 py-0.5 bg-white/10 rounded-md text-[10px] text-white/60">{totalCommonApps}</span>
                </div>

                {/* 常驻添加按钮：解决折叠后找不到添加入口的问题 */}
                <button 
                    onClick={() => setAddModalOpen(true)}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-white/5 hover:bg-blue-600/80 rounded-full transition-all text-xs text-white/70 hover:text-white border border-white/5 hover:border-transparent group"
                >
                    <Plus size={14} className="group-hover:rotate-90 transition-transform"/>
                    <span>添加</span>
                </button>
              </div>
              
              {/* 应用网格 */}
              <div 
                className={`
                    grid transition-all duration-500 ease-in-out
                    ${/* 关键修改 1: 增加滚动条样式 (隐藏滚动条但允许滚动) */ ''}
                    overflow-y-auto scrollbar-hide
                `}
                style={{ 
                    gridTemplateColumns: `repeat(${uiConfig.gridColumns}, minmax(0, 1fr))`, 
                    gap: `${uiConfig.gridGap}px`,
                    /* 
                       关键修改 2: 动态高度控制 
                       - collapsed: 限制高度 (比如 200px 或者 2行的高度)
                       - expanded: 限制最大高度 (比如 60vh)，防止无限撑开
                    */
                    maxHeight: isCommonAppsExpanded ? '60vh' : '256px', // 190px 大约是 2 行的高度
                    overflowY: isCommonAppsExpanded ? 'auto' : 'hidden', // 展开时允许内部滚动，折叠时隐藏
                    paddingBottom: '4px' // 防止阴影被切掉
                }}
              >
                {/* 注意：这里我们不再切片 visibleCommonApps，而是渲染所有 commonApps，通过 CSS maxHeight 来控制显示区域 */}
                {commonApps.map(app => (
                  <AppIcon key={app.id} app={app} isCommon={true} />
                ))}
              </div>

              {/* 
                 -------------------------------------------------------
                 [修改] 折叠/展开 触发器 
                 -------------------------------------------------------
                 按钮现在位于 Grid 容器外部，不会被 Grid 内部的滚动遮挡
              */}
              {showCollapseBtn && (
                <div className="relative flex justify-center mt-4 z-20"> {/* z-20 确保在遮罩之上 */}
                    <div className="absolute inset-0 flex items-center" aria-hidden="true">
                        <div className="w-full border-t border-white/10"></div>
                    </div>
                    <button 
                      onClick={() => setIsCommonAppsExpanded(!isCommonAppsExpanded)}
                      className="relative flex items-center gap-2 px-4 py-1.5 bg-[#1a1f2e] border border-white/10 rounded-full text-xs text-white/50 hover:text-blue-400 hover:border-blue-500/30 transition-all group shadow-lg"
                    >
                        <span>{isCommonAppsExpanded ? '收起列表' : `查看更多 (${commonApps.length})`}</span>
                        {isCommonAppsExpanded ? (
                             <ChevronUp size={12} className="group-hover:-translate-y-0.5 transition-transform"/> 
                        ) : (
                             <ChevronDown size={12} className="group-hover:translate-y-0.5 transition-transform"/>
                        )}
                    </button>
                </div>
              )}
            </div>

            {/* 
               [重构] 企业应用容器 
               设计思路：
               1. flex-1: 自动占据剩余垂直空间
               2. min-h-0: 关键属性，允许 flex 子元素内部滚动
               3. flex-col: 垂直布局，头部放 Tab，底部放 Grid
            */}
            <div className="w-full flex-1 min-h-[360px] flex flex-col bg-glass-white backdrop-blur-xl border border-glass-border rounded-3xl shadow-2xl transition-all overflow-hidden relative">
                
                {/* Header (Tabs) - 固定在顶部 */}
                <div className="shrink-0 flex justify-between items-center p-6 pb-4 border-b border-white/10 bg-white/5 backdrop-blur-md z-10">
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
                          {!isCapsuleTab && activeTab === tab && <div className="absolute bottom-[-5px] left-0 w-full h-[2px] bg-blue-400" />}
                        </button>
                      ))}
                   </div>
                   <button onClick={() => setActiveTab('全部')} className="text-xs flex items-center gap-1 opacity-60 hover:opacity-100 whitespace-nowrap px-2 py-1 hover:bg-white/10 rounded transition-colors">
                     <Grid size={14} /> 全部应用
                   </button>
                </div>

                {/* 
                   Grid 内容区 - 独立滚动
                   1. flex-1: 占满剩余高度
                   2. overflow-y-auto: 内容过多时出现滚动条
                */}
                <div 
                  className="flex-1 overflow-y-auto custom-scrollbar p-6 pt-6"
                  style={{ 
                      // 使用 grid 布局
                      display: 'grid',
                      gridTemplateColumns: `repeat(${uiConfig.gridColumns}, minmax(0, 1fr))`, 
                      gridAutoRows: 'min-content', // 确保行高自然
                      gap: `${uiConfig.gridGap}px`,
                      alignContent: 'start' // 内容不足时靠上对齐
                  }}
                >
                   {filteredEnterpriseApps.map((app: any) => <AppIcon key={app.id} app={app} isCommon={false} />)}
                   
                   {/* 空状态处理 */}
                   {filteredEnterpriseApps.length === 0 && (
                       <div className="col-span-full h-40 flex flex-col items-center justify-center text-white/30 gap-2">
                           <Grid size={32} className="opacity-50"/>
                           <span className="text-sm">该分类下暂无应用</span>
                       </div>
                   )}
                </div>

                {/* 底部装饰遮罩 (可选，让滚动看起来更柔和) */}
                <div className="absolute bottom-0 left-0 w-full h-8 bg-gradient-to-t from-black/10 to-transparent pointer-events-none"></div>
            </div>

          </div>

          <div className={`flex flex-col items-end gap-6 ${isSplit ? '' : 'absolute top-8 right-8'}`}>
             <div className="text-right">
                <div className="text-4xl font-light tracking-tight">11:18</div>
                <div className="text-sm opacity-70 font-medium">12月6日 周五</div>
             </div>

             <div className="relative" ref={driveDropdownRef}>
                <button onClick={() => setDriveOpen(!isDriveOpen)} className={`flex items-center gap-2 px-5 py-2.5 rounded-full transition-all border border-glass-border ${isDriveOpen ? 'bg-white text-blue-900 shadow-xl' : 'bg-glass-white hover:bg-white/20 backdrop-blur-md'}`}>
                  <Cloud size={18} /><span className="text-sm font-medium">企业网盘</span>
                </button>
                {isSplit && isDriveOpen && (
                   <div className="absolute top-full right-0 mt-3 w-80 bg-[#1e293b] border border-white/10 rounded-2xl shadow-2xl p-4 animate-in fade-in slide-in-from-top-2 origin-top-right z-50">
                      <DriveContent />
                   </div>
                )}
             </div>
          </div>

        </div>

        {!isSplit && (
             <div className={`fixed top-0 right-0 h-full w-80 bg-[#0f172a] border-l border-white/10 z-40 transition-transform duration-300 transform ${isDriveOpen ? 'translate-x-0' : 'translate-x-full'} p-6 pt-24 shadow-2xl`}>
                <button onClick={() => setDriveOpen(false)} className="absolute top-6 right-6 p-2 hover:bg-white/10 rounded-full"><X size={20}/></button>
                <h3 className="text-lg font-bold mb-6 flex items-center gap-2"><Cloud size={20}/> 企业网盘</h3>
                <DriveContent />
             </div>
        )}

        <div className="fixed bottom-8 right-8 z-50">
          <button onClick={() => toggleSettings(true)} className="w-12 h-12 bg-black/40 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-black/80 transition-all shadow-lg hover:rotate-90 text-white/80 hover:text-white">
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