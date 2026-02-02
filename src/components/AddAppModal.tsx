import { useState, useEffect } from 'react';
import { X, Globe, Briefcase, Plus, Search, Check } from 'lucide-react';
import { useStore } from '../store';

interface AddAppModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AddAppModal = ({ isOpen, onClose }: AddAppModalProps) => {
  // 引入 commonApps 用于查重
  const { addCommonApp, enterpriseApps, commonApps } = useStore();
  const [activeTab, setActiveTab] = useState<'manual' | 'enterprise' | 'bookmarks'>('manual');
  
  const [manualName, setManualName] = useState('');
  const [manualUrl, setManualUrl] = useState('');

  const [bookmarks, setBookmarks] = useState<any[]>([]);
  const [loadingBookmarks, setLoadingBookmarks] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // 查重辅助函数：检查 URL 是否已存在于常用应用中
  const isAdded = (url?: string) => {
      if (!url) return false;
      // 简单的 URL 匹配，实际情况可能需要更复杂的正则，但足够应付大多数情况
      return commonApps.some(app => app.url === url);
  };

  useEffect(() => {
    if (isOpen && activeTab === 'bookmarks') {
      setLoadingBookmarks(true);
      if (typeof chrome !== 'undefined' && chrome.bookmarks) {
        chrome.bookmarks.getTree((tree: any[]) => {
           const flatten = (nodes: any[], result: any[] = []) => {
             nodes.forEach(node => {
               if (node.url) result.push(node);
               if (node.children) flatten(node.children, result);
             });
             return result;
           };
           const flats = flatten(tree);
           setBookmarks(flats.slice(0, 100));
           setLoadingBookmarks(false);
        });
      } else {
        setBookmarks([
          { title: 'GitHub', url: 'https://github.com' },
          { title: 'Vercel', url: 'https://vercel.com' },
          { title: 'Figma', url: 'https://figma.com' },
          { title: 'Notion', url: 'https://notion.so' },
        ]);
        setLoadingBookmarks(false);
      }
    }
  }, [isOpen, activeTab]);

  const handleManualAdd = () => {
    if (!manualName || !manualUrl) return;
    const iconUrl = `https://www.google.com/s2/favicons?sz=64&domain_url=${manualUrl}`;
    addCommonApp({
      name: manualName,
      url: manualUrl,
      icon: iconUrl
    });
    setManualName('');
    setManualUrl('');
  };

  const handleAddExisting = (app: any) => {
      // 如果 app.icon 不是字符串(说明是组件)，就强制使用 url 生成图片链接
      let icon = app.icon;
      if (typeof icon !== 'string') {
          icon = `https://www.google.com/s2/favicons?sz=64&domain_url=${app.url}`;
      }

      addCommonApp({
          name: app.name || app.title,
          url: app.url,
          icon: icon, // 现在这里永远是字符串了
          category: app.category 
      });
  };

  if (!isOpen) return null;

  const filteredEnterprise = enterpriseApps.filter(app => 
      app.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60">
      <div className="w-[600px] h-[700px] bg-[#1a1f2e] border border-white/10 rounded-xl shadow-2xl flex flex-col overflow-hidden text-white">
        
        <div className="flex justify-between items-center p-5 border-b border-white/10 bg-[#151923]">
          <h3 className="font-bold text-lg">添加常用应用</h3>
          <button onClick={onClose} className="hover:bg-white/10 p-1 rounded transition-colors"><X size={20}/></button>
        </div>

        <div className="flex border-b border-white/10">
            {[
                { id: 'manual', label: '手动添加', icon: Plus },
                { id: 'enterprise', label: '企业应用库', icon: Briefcase },
                { id: 'bookmarks', label: '浏览器书签', icon: Globe },
            ].map(tab => (
                <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex-1 py-4 flex items-center justify-center gap-2 text-sm font-medium transition-colors border-b-2 ${activeTab === tab.id ? 'border-blue-500 text-blue-400 bg-white/5' : 'border-transparent text-gray-400 hover:text-white hover:bg-white/5'}`}
                >
                    <tab.icon size={16} /> {tab.label}
                </button>
            ))}
        </div>
        
        <div className="flex-1 overflow-y-auto p-6 custom-scrollbar bg-[#0f1115]">
            
            {activeTab === 'manual' && (
                <div className="space-y-6">
                    <div>
                        <label className="block text-sm text-gray-400 mb-2">应用名称</label>
                        <input 
                            type="text" 
                            className="w-full bg-[#1a1f2e] border border-white/10 rounded-lg p-3 text-white focus:border-blue-500 outline-none transition-colors"
                            placeholder="例如：Google"
                            value={manualName}
                            onChange={e => setManualName(e.target.value)}
                        />
                    </div>
                    <div>
                        <label className="block text-sm text-gray-400 mb-2">网址 (URL)</label>
                        <input 
                            type="text" 
                            className="w-full bg-[#1a1f2e] border border-white/10 rounded-lg p-3 text-white focus:border-blue-500 outline-none transition-colors"
                            placeholder="https://google.com"
                            value={manualUrl}
                            onChange={e => setManualUrl(e.target.value)}
                        />
                    </div>
                    <button 
                        onClick={handleManualAdd}
                        disabled={!manualName || !manualUrl}
                        className="w-full py-3 bg-blue-600 hover:bg-blue-500 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        确认添加
                    </button>
                </div>
            )}

            {activeTab === 'enterprise' && (
                <div className="flex flex-col h-full">
                     <div className="relative mb-4">
                        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                        <input 
                            type="text" 
                            placeholder="搜索企业应用..." 
                            className="w-full bg-[#1a1f2e] border border-white/10 rounded-lg py-2 pl-9 pr-4 text-sm focus:border-blue-500 outline-none"
                            value={searchQuery}
                            onChange={e => setSearchQuery(e.target.value)}
                        />
                     </div>
                     <div className="grid grid-cols-4 gap-4">
                        {filteredEnterprise.map(app => {
                            const added = isAdded(app.url); // 假设企业应用也有 url 字段，如果没有可以用 id 判断
                            return (
                                <button 
                                    key={app.id}
                                    onClick={() => !added && handleAddExisting(app)}
                                    disabled={added}
                                    className={`flex flex-col items-center gap-2 p-3 rounded-xl border transition-all group relative
                                        ${added ? 'bg-white/5 border-transparent opacity-50 cursor-default' : 'bg-[#1a1f2e] border-white/5 hover:border-blue-500/50 hover:bg-blue-500/10 cursor-pointer'}
                                    `}
                                >
                                    {added && (
                                        <div className="absolute top-2 right-2 text-green-500">
                                            <Check size={14} />
                                        </div>
                                    )}
                                    <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center text-blue-200">
                                        {typeof app.icon === 'string' ? <img src={app.icon} className="w-6 h-6"/> : <app.icon size={20}/>}
                                    </div>
                                    <span className="text-xs text-gray-300 group-hover:text-white truncate w-full text-center">
                                        {added ? '已添加' : app.name}
                                    </span>
                                </button>
                            );
                        })}
                     </div>
                </div>
            )}

            {activeTab === 'bookmarks' && (
                <div className="space-y-2">
                    {loadingBookmarks ? <div className="text-center text-gray-500 mt-10">加载书签中...</div> : (
                        bookmarks.map((bm, i) => {
                            const added = isAdded(bm.url);
                            return (
                                <div key={i} className="flex items-center justify-between p-3 bg-[#1a1f2e] rounded-lg border border-white/5 hover:border-white/20 group">
                                    <div className="flex items-center gap-3 overflow-hidden">
                                        <img 
                                        src={`https://www.google.com/s2/favicons?sz=32&domain_url=${bm.url}`} 
                                        className="w-5 h-5 opacity-70"
                                        onError={(e) => (e.currentTarget.style.display = 'none')}
                                        />
                                        <div className="flex flex-col min-w-0">
                                            <span className={`text-sm font-medium truncate ${added ? 'text-gray-500' : ''}`}>{bm.title}</span>
                                            <span className="text-xs text-gray-500 truncate">{bm.url}</span>
                                        </div>
                                    </div>
                                    <button 
                                        onClick={() => !added && handleAddExisting(bm)}
                                        disabled={added}
                                        className={`px-3 py-1.5 rounded text-xs transition-colors shrink-0
                                            ${added ? 'bg-transparent text-green-500 font-medium' : 'bg-white/5 hover:bg-blue-600 text-gray-300 hover:text-white'}
                                        `}
                                    >
                                        {added ? '已添加' : '添加'}
                                    </button>
                                </div>
                            );
                        })
                    )}
                </div>
            )}

        </div>
      </div>
    </div>
  );
};