import { useState, useRef } from 'react';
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
  
  const hoverTimerRef = useRef<number | null>(null);

  // 【关键修复】如果是组件，先赋值给大写变量
  // 只有当 icon 不是字符串时，才将其视为组件
  const IconComponent = typeof app.icon !== 'string' ? app.icon : null;

  const handleMouseEnter = () => {
    setIsHovered(true);
    hoverTimerRef.current = setTimeout(() => {
      setShowMenuButton(true);
    }, 200);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTimeout(() => {
        if (!menuOpen) setShowMenuButton(false);
    }, 100);
    
    if (!menuOpen) setMenuOpen(false);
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
      className="relative flex flex-col items-center group select-none"
      style={{ gap: `${uiConfig.gapText}px` }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div 
        onClick={handleIconClick}
        className="flex items-center justify-center transition-all duration-200 active:brightness-90 active:scale-95 cursor-pointer border border-white/10 relative"
        style={containerStyle}
      >
        {typeof app.icon === 'string' ? (
          <img src={app.icon} alt={app.name} style={iconStyle} className="object-contain" />
        ) : (
          <div style={iconStyle} className="text-white flex items-center justify-center">
             {/* 【关键修复】使用大写变量渲染，并加上安全检查 */}
             {IconComponent && <IconComponent className="w-full h-full" />}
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

      <span className="text-xs font-medium text-white/90 drop-shadow-md text-center line-clamp-1 max-w-[120%]">
        {app.name}
      </span>

      {menuOpen && (
        <div className="absolute top-8 left-8 z-50 w-32 bg-gray-900/95 backdrop-blur-md border border-white/10 rounded-lg shadow-2xl py-1 flex flex-col text-xs text-gray-200 overflow-hidden animate-in fade-in zoom-in-95 duration-100">
          <button onClick={() => moveAppToFront(app.id, isCommon)} className="flex items-center gap-2 px-3 py-2 hover:bg-blue-600/50 text-left">
            <ArrowUpToLine size={12} /> 移到最前
          </button>
          <button className="flex items-center gap-2 px-3 py-2 hover:bg-blue-600/50 text-left">
            <Edit3 size={12} /> 修改信息
          </button>
          <div className="h-[1px] bg-white/10 my-1 mx-2"></div>
          <button onClick={() => deleteApp(app.id, isCommon)} className="flex items-center gap-2 px-3 py-2 hover:bg-red-500/50 text-red-300 text-left">
            <Trash2 size={12} /> 删除应用
          </button>
        </div>
      )}
    </div>
  );
};