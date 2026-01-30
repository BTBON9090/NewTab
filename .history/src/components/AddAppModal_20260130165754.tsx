import { useState, useEffect } from 'react';
import { X, Folder, Link, Globe } from 'lucide-react';
import { useStore } from '../store';

interface AddAppModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AddAppModal = ({ isOpen, onClose }: AddAppModalProps) => {
  const { addCommonApp } = useStore();
  const [bookmarks, setBookmarks] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  // 获取书签 (需要 manifest.json 权限)
  useEffect(() => {
    if (isOpen) {
      setLoading(true);
      if (chrome?.bookmarks) {
        chrome.bookmarks.getTree((tree) => {
           // 简单拍平书签树，只获取前50个书签用于演示
           // 实际生产需要做递归组件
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
           setBookmarks(flats.slice(0, 50)); // 限制数量防止卡顿
           setLoading(false);
        });
      } else {
        // 开发环境 Mock 数据
        setBookmarks([
          { title: 'GitHub', url: 'https://github.com' },
          { title: 'Vercel', url: 'https://vercel.com' },
          { title: 'Google Develope', url: 'https://dev.google.com' }
        ]);
        setLoading(false);
      }
    }
  }, [isOpen]);

  const handleAdd = (bm: any) => {
    // 获取 Favicon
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