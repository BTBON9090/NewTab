import { useState, useRef, useEffect } from 'react';
import { MoreHorizontal, ArrowUpToLine, Trash2, Edit3 } from 'lucide-react';
import { useStore } from '../store';

interface AppIconProps {
  app: any;
  isCommon?: boolean;
}

export const AppIcon = ({ app, isCommon = false }: AppIconProps) => {
  const { uiConfig, moveAppToFront, deleteApp } = useStore();
  const [isHovered, setIsHovered] = useState(false);
  const [showMenuButton, setShowMenuButton] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null); // 用于检测点击外部
  
  const hoverTimerRef = useRef<number | null>(null);
  const IconComponent = typeof app.icon === 'function' ? app.icon : null;

  // 点击外部关闭菜单逻辑
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
        setShowMenuButton(false);
      }
    };
    if (menuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [menuOpen]);

  const handleMouseEnter = () => {
    setIsHovered(true);
    hoverTimerRef.current = setTimeout(() => {
      setShowMenuButton(true);
    }, 200);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    // 如果菜单打开着，不要隐藏按钮，也不要重置状态，交给点击外部逻辑处理
    if (!menuOpen) {
       setTimeout(() => {
           if (!menuOpen) setShowMenuButton(false);
       }, 100);
    }
    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
  };

  const handleIconClick = () => {
      if (app.url) {
          window.location.href = app.url;
      }
  };

  const containerStyle = {
    width: `${uiConfig.iconSize}px`,
    height: `${uiConfig.iconSize}px`,
    borderRadius: `${uiConfig.borderRadius}px`,
    backgroundColor: `rgba(255, 255, 255, ${uiConfig.iconBgOpacity})`,
    backdropFilter: `blur(${uiConfig.iconBgBlur}px)`,
    boxShadow: isHovered 
      ? `0 0 0 ${uiConfig.outlineWidth}px rgba(255, 255, 255, ${uiConfig.outlineOpacity})` 
      : 'none',
  };

  const iconStyle = {
    width: `${uiConfig.innerLogoSize * 100}%`,
    height: `${uiConfig.innerLogoSize * 100}%`,
  };

  return (
    <div 
      className="relative flex flex-col items-center group select-none w-full" 
      style={{ gap: `${uiConfig.gapText}px` }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div 
        onClick={handleIconClick}
        className="flex items-center justify-center transition-all duration-200 active:brightness-90 active:scale-95 cursor-pointer border border-white/10 relative shrink-0"
        style={containerStyle}
      >
        {typeof app.icon === 'string' ? (
          <img src={app.icon} alt={app.name} style={iconStyle} className="object-contain" />
        ) : (
          <div style={iconStyle} className="text-white flex items-center justify-center">
            {IconComponent ? (
              <IconComponent className="w-full h-full" />
            ) : (
              // If app.icon is not a string and not a function, display the first letter as a fallback.
              <span className="text-lg font-bold opacity-50">{app.name.substring(0, 1)}</span>
            )}
          </div>
        )}

        {(showMenuButton || menuOpen) && (
          <div 
            className="absolute -top-1 -right-1 bg-gray-800 text-white rounded-full p-1.5 shadow-xl cursor-pointer hover:bg-blue-600 z-30 ring-2 ring-black/20"
            onClick={(e) => {
              e.stopPropagation();
              setMenuOpen(!menuOpen);
            }}
          >
            <MoreHorizontal size={12} />
          </div>
        )}
      </div>

      {/* 
          修复：文字布局控制 
          1. w-full + px-1: 确保文字容器占满网格宽度
          2. line-clamp-2: 最多显示两行
          3. break-words: 强制换行
      */}
      <span 
        className="text-xs font-medium text-white/90 drop-shadow-md text-center w-full px-1 break-words line-clamp-2 overflow-hidden"
        title={app.name} // 鼠标悬停显示完整名称
      >
        {app.name}
      </span>

      {menuOpen && (
        <div ref={menuRef} className="absolute top-8 left-8 z-50 w-32 bg-gray-900/95 backdrop-blur-md border border-white/10 rounded-lg shadow-2xl py-1 flex flex-col text-xs text-gray-200 overflow-hidden animate-in fade-in zoom-in-95 duration-100">
          <button onClick={() => { moveAppToFront(app.id, isCommon); setMenuOpen(false); }} className="flex items-center gap-2 px-3 py-2 hover:bg-blue-600/50 text-left">
            <ArrowUpToLine size={12} /> 移到最前
          </button>
          <button className="flex items-center gap-2 px-3 py-2 hover:bg-blue-600/50 text-left">
            <Edit3 size={12} /> 修改信息
          </button>
          <div className="h-[1px] bg-white/10 my-1 mx-2"></div>
          <button onClick={() => { deleteApp(app.id, isCommon); setMenuOpen(false); }} className="flex items-center gap-2 px-3 py-2 hover:bg-red-500/50 text-red-300 text-left">
            <Trash2 size={12} /> 删除应用
          </button>
        </div>
      )}
    </div>
  );
};