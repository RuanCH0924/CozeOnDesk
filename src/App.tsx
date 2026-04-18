import React, { useEffect, useState } from 'react';
import { Tiles } from './components/ui/tiles';

// 配置数据结构
interface Config {
  id: string;
  name: string;
  botId: string;
  token: string;
  userId?: string;
  nickname?: string;
}

// 从localStorage获取所有配置
const getConfigs = (): Config[] => {
  const configsStr = localStorage.getItem('coze.configs') || '[]';
  return JSON.parse(configsStr);
};

const App: React.FC = () => {
  const [configs, setConfigs] = useState<Config[]>([]);

  // 初始化时获取配置
  useEffect(() => {
    const savedConfigs = getConfigs();
    setConfigs(savedConfigs);

    // 监听配置变化
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'coze.configs') {
        const updatedConfigs = getConfigs();
        setConfigs(updatedConfigs);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  // 处理智能体按钮点击事件
  const handleAgentClick = (config: Config) => {
    console.log(`点击了智能体: ${config.name} (${config.id})`);
    // 设置为活跃配置并刷新页面
    localStorage.setItem('coze.active_bot_id', config.botId);
    localStorage.setItem('coze.active_token', config.token);
    if (config.userId) {
      localStorage.setItem('coze.active_user_id', config.userId);
    } else {
      localStorage.removeItem('coze.active_user_id');
    }
    if (config.nickname) {
      localStorage.setItem('coze.active_nickname', config.nickname);
    } else {
      localStorage.removeItem('coze.active_nickname');
    }
    location.reload();
  };

  return (
    <div className="fixed inset-0 z-0 w-full h-full overflow-hidden">
      {/* 背景 Tiles 组件 - 始终可见 */}
      <Tiles 
        rows={50} 
        cols={80} 
        tileSize="md" 
        className="opacity-30 w-full h-full" 
      />
      
      {/* 品牌标识 */}
      <div className="brand-container">
        <h1 className="brand-text">CozeOnDesk</h1>
        
        {/* 智能体配置展示区域 */}
        <div className="agents-container">
          {configs.map((config) => (
            <button
              key={config.id}
              className="agent-button"
              onClick={() => handleAgentClick(config)}
            >
              {config.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;