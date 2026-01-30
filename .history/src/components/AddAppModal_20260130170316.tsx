import { useState, useEffect } from 'react';
import { X, Link } from 'lucide-react'; // 1. 删除了未使用的 Folder, Globe
import { useStore } from '../store';

interface AddAppModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AddAppModal = ({ isOpen, onClose }: AddAppModalProps) => {
  const { addCommonApp } = useStore();
  const [bookmarks, setBookmarks] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setLoading(true);
      // 2. 检查 chrome 是否存在 (防止在非插件环境下报错)
      if (typeof chrome !== 'undefined' && chrome.bookmarks) {
        // 3. 给 tree 加上 explicit type (any[])
        chrome.bookmarks.getTree((tree: any[]) => {
           const flatten = (nodes: any[], result: any[] = []) => {
             nodes.forEach(node => {
               if (node.url) {
                 result.push(node);
               }
               if (node.children) {
                 flatten(node.children, result);
               }
             });
             return result;
           };
           const flats = flatten(tree);
           setBookmarks(flats.slice(0, 50));
           setLoading(false);
        });
      } else {
        // Mock 数据
        setBookmarks([
          { title: 'GitHub', url: 'https://github.com' },
          { title: 'Vercel', url: 'https://vercel.com' },
          { title: 'Google Developer', url: 'https://dev.google.com' }
        ]);
        setLoading(false);
      }
    }
  }, [isOpen]);

  const handleAdd = (bm: any) => {
    const iconUrl = `https://www.google.com/s2/favicons?sz=64&domain_url=${bm.url}`;
    addCommonApp({
      name: bm.title,
      url: bm.url,
      icon: iconUrl
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="w-[500px] h-[600px] bg-gray-900 border border-white/10 rounded-xl shadow-2xl flex flex-col overflow-hidden text-white">
        <div className="flex justify-between items-center p-4 border-b border-white/10 bg-gray-800">
          <h3 className="font-bold">添加书签到常用应用</h3>
          <button onClick={onClose}><X size={20}/></button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-2">
          {loading ? <div className="p-4 text-center text-gray-400">加载书签中...</div> : (
            <div className="flex flex-col gap-1">
              {bookmarks.map((bm, i) => (
                <button 
                  key={i} 
                  onClick={() => handleAdd(bm)}
                  className="flex items-center gap-3 p-3 hover:bg-white/10 rounded-lg text-left transition-colors group"
                >
                  <div className="w-8 h-8 rounded bg-white/5 flex items-center justify-center shrink-0">
                     <img 
                       src={`https://www.google.com/s2/favicons?sz=32&domain_url=${bm.url}`} 
                       className="w-5 h-5"
                       onError={(e) => (e.currentTarget.style.display = 'none')} 
                     />
                     <Link size={14} className="text-gray-500 absolute hidden" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium truncate">{bm.title}</div>
                    <div className="text-xs text-gray-500 truncate">{bm.url}</div>
                  </div>
                  <div className="px-3 py-1 bg-blue-600 rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity">添加</div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};