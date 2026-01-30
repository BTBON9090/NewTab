import { useState, useRef, useEffect } from 'react';
import { MoreHorizontal, ArrowUpToLine, Trash2, Edit3 } from 'lucide-react';
import { useStore } from '../store';

interface AppIconProps {
  app: any;
  isCommon?: boolean; // 区分是常用应用还是企业应用
}

export const AppIcon = ({ app, isCommon = false }: AppIconProps) => {
  const { uiConfig, moveAppToFront, deleteApp } = useStore();
  const [isHovered, setIsHovered] = useState(false);
  const [showMenuButton, setShowMenuButton] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  
  const hoverTimerRef = useRef<number | null>(null);

  // 处理鼠标进入
  const handleMouseEnter = () => {
    setIsHovered(true);
    // 200ms 后显示菜单按钮
    hoverTimerRef.current = setTimeout(() => {
      setShowMenuButton(true);
    }, 200);
  };

  // 处理鼠标离开
  const handleMouseLeave = () => {
    setIsHovered(false);
    setShowMenuButton(false);
    setMenuOpen(false); // 鼠标移开自动关闭菜单
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
    }
  };

  // 动态样式构建
  const containerStyle = {
    width: `${uiConfig.iconSize}px`,
    height: `${uiConfig.iconSize}px`,
    borderRadius: `${uiConfig.borderRadius}px`,
    backgroundColor: `rgba(255, 255, 255, ${uiConfig.iconBgOpacity})`,
    backdropFilter: `blur(${uiConfig.iconBgBlur}px)`,
    // 悬停时的外描边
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
      {/* 图标容器 */}
      <div 
        className="flex items-center justify-center transition-all duration-200 active:brightness-125 active:scale-95 cursor-pointer border border-white/10"
        style={containerStyle}
      >
        {/* 动态渲染图标 */}
        {typeof app.icon === 'string' ? (
          <img src={app.icon} alt={app.name} style={iconStyle} className="object-contain" />
        ) : (
          <div style={iconStyle} className="text-white flex items-center justify-center">
             <app.icon className="w-full h-full" />
          </div>
        )}

        {/* 右上角更多按钮 (悬停200ms出现) */}
        {showMenuButton && (
          <div 
            className="absolute -top-2 -right-2 bg-gray-800/90 text-white rounded-full p-1 shadow-lg cursor-pointer hover:bg-blue-600 z-20 animate-in fade-in zoom-in duration-200"
            onClick={(e) => {
              e.stopPropagation();
              setMenuOpen(!menuOpen);
            }}
          >
            <MoreHorizontal size={14} />
          </div>
        )}
      </div>

      {/* App 名称 */}
      <span className="text-xs font-medium text-white/90 drop-shadow-md text-center line-clamp-1 max-w-[120%]">
        {app.name}
      </span>

      {/* 弹出菜单 (Poplist) */}
      {menuOpen && (
        <div className="absolute top-10 left-10 z-50 w-32 bg-gray-900/95 backdrop-blur-md border border-white/10 rounded-lg shadow-2xl py-1 flex flex-col text-xs text-gray-200 overflow-hidden">
          <button 
            onClick={() => moveAppToFront(app.id, isCommon)}
            className="flex items-center gap-2 px-3 py-2 hover:bg-blue-600/50 hover:text-white text-left"
          >
            <ArrowUpToLine size={12} /> 移到最前
          </button>
          <button className="flex items-center gap-2 px-3 py-2 hover:bg-blue-600/50 hover:text-white text-left">
            <Edit3 size={12} /> 修改信息
          </button>
          <div className="h-[1px] bg-white/10 my-1 mx-2"></div>
          <button 
             onClick={() => deleteApp(app.id, isCommon)}
             className="flex items-center gap-2 px-3 py-2 hover:bg-red-500/50 hover:text-white text-left text-red-300"
          >
            <Trash2 size={12} /> 删除应用
          </button>
        </div>
      )}
    </div>
  );
};