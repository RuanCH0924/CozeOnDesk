/**
 * 应用入口文件
 */
import './index.css'
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import { StaticTokenProvider, TokenManager } from '@/auth/token'
import { ChatClient } from '@/chat/client'

/**
 * 配置数据结构
 */
interface Config {
  id: string;
  name: string;
  botId: string;
  token: string;
  userId?: string;
  nickname?: string;
}

/**
 * 获取所有配置
 * @returns 配置数组
 */
const getConfigs = (): Config[] => {
  const configsStr = localStorage.getItem('coze.configs') || '[]';
  return JSON.parse(configsStr);
};

/**
 * 保存所有配置
 * @param configs 配置数组
 */
const saveConfigs = (configs: Config[]): void => {
  localStorage.setItem('coze.configs', JSON.stringify(configs));
};

/**
 * 添加或更新配置
 * @param config 配置对象
 */
const saveConfig = (config: Omit<Config, 'id'> & { id?: string }): void => {
  const configs = getConfigs();
  const existingIndex = configs.findIndex(c => c.id === config.id);
  
  if (existingIndex >= 0) {
    // 更新现有配置
    configs[existingIndex] = { ...configs[existingIndex], ...config };
  } else {
    // 添加新配置
    configs.push({
      ...config,
      id: crypto.randomUUID()
    });
  }
  
  saveConfigs(configs);
};

/**
 * 删除配置
 * @param id 配置ID
 */
const deleteConfig = (id: string): void => {
  const configs = getConfigs();
  const filteredConfigs = configs.filter(c => c.id !== id);
  saveConfigs(filteredConfigs);
};

/**
 * 加载默认配置
 * @returns 默认配置对象
 */
const loadDefaultConfig = (): { botId: string; token: string | undefined; userId?: string; nickname?: string } => {
  const params = new URLSearchParams(window.location.search);
  const botId = params.get('bot_id') || (import.meta as any).env.VITE_COZE_BOT_ID || '';
  const tokenParam = params.get('token') || (import.meta as any).env.VITE_COZE_TOKEN || undefined;
  
  // 首先检查是否有通过"使用"按钮设置的配置（优先级最高）
  const activeBotId = localStorage.getItem('coze.active_bot_id');
  const activeToken = localStorage.getItem('coze.active_token');
  const activeUserId = localStorage.getItem('coze.active_user_id');
  const activeNickname = localStorage.getItem('coze.active_nickname');
  
  if (activeBotId) {
    // 如果有通过"使用"按钮设置的配置，直接使用
    return {
      botId: activeBotId,
      token: activeToken || undefined,
      userId: activeUserId || undefined,
      nickname: activeNickname || undefined
    };
  }
  
  // 尝试从localStorage获取旧的配置（为了向后兼容）
  const oldBotId = localStorage.getItem('coze.bot_id');
  const oldToken = localStorage.getItem('coze.token');
  const oldUserId = localStorage.getItem('coze.user_id');
  const oldNickname = localStorage.getItem('coze.nickname');
  
  // 如果有旧配置，保存为默认配置
  if (oldBotId || oldToken || oldUserId || oldNickname) {
    saveConfig({
      name: '默认配置',
      botId: oldBotId || botId,
      token: oldToken || tokenParam || '',
      userId: oldUserId || undefined,
      nickname: oldNickname || undefined
    });
    
    // 清除旧的配置项
    localStorage.removeItem('coze.bot_id');
    localStorage.removeItem('coze.token');
    localStorage.removeItem('coze.user_id');
    localStorage.removeItem('coze.nickname');
  }
  
  // 从配置列表中获取第一个配置，如果没有则使用默认值
  const configs = getConfigs();
  if (configs.length > 0) {
    const firstConfig = configs[0];
    return {
      botId: firstConfig.botId,
      token: firstConfig.token || undefined,
      userId: firstConfig.userId,
      nickname: firstConfig.nickname
    };
  }
  
  return {
    botId,
    token: tokenParam,
    userId: undefined,
    nickname: undefined
  };
};

/**
 * 初始化应用
 */
const defaultConfig = loadDefaultConfig();
const token = new TokenManager(new StaticTokenProvider(defaultConfig.token));
const clientConfig = {
  botId: defaultConfig.botId,
  language: 'zh-CN' as 'en' | 'zh-CN',
  title: 'CozeOnDesk',
  userId: defaultConfig.userId || undefined,
  userInfo: defaultConfig.nickname ? { nickname: defaultConfig.nickname } : undefined
};

const client = new ChatClient(token, clientConfig);
client.init();

/**
 * 居中按钮
 */
const center = () => {
  const target = document.getElementById('ab1ac9d9bab12da47298')
    || document.querySelector('.asst-btn-container')
    || document.querySelector('[class*="asst-btn-container"]')
    || document.querySelector('[class*="asst-btn"]');
  const el = target as HTMLElement | null;
  if (el) {
    el.style.position = 'fixed';
    el.style.top = '50%';
    el.style.left = '50%';
    el.style.transform = 'translate(-50%, -50%)';
    el.style.zIndex = '9999';
  }
};
center();
new MutationObserver(center).observe(document.body, { childList: true, subtree: true });

/**
 * 修复图标
 */
const fixIcons = () => {
  const imgs = Array.from(document.querySelectorAll('img')) as HTMLImageElement[];
  for (const img of imgs) {
    const raw = img.getAttribute('src') || '';
    if (raw && /`/.test(raw)) {
      img.setAttribute('src', raw.replace(/`/g, '').trim());
    }
    img.referrerPolicy = 'no-referrer';
    img.onerror = () => {
      img.src = 'https://lf-coze-web-cdn.coze.cn/obj/eden-cn/lm-lgvj/ljhwZthlaukjlkulzlp/coze/coze-logo.png';
    };
  }
};
fixIcons();
new MutationObserver(fixIcons).observe(document.body, { childList: true, subtree: true });

/**
 * 重命名停止按钮
 */
const renameStopButton = () => {
  const root = document.getElementById('coze-chat-container') || document.body;
  const candidates = Array.from(root.querySelectorAll('button, [role="button"], [data-i18n], [data-key], .coze_home_stop_btn')) as HTMLElement[];
  for (const b of candidates) {
    const label = (b.getAttribute('aria-label') || b.getAttribute('title') || b.textContent || '').trim();
    const i18n = (b.getAttribute('data-i18n') || b.getAttribute('data-key') || '').trim();
    if (/停止生成|Stop generating/i.test(label) || i18n === 'coze_home_stop_btn' || /\bcoze_home_stop_btn\b/.test(label)) {
      let replaced = false;
      const walker = document.createTreeWalker(b, NodeFilter.SHOW_TEXT);
      let node = walker.nextNode();
      while (node) {
        const t = (node.nodeValue || '').trim();
        if (/停止生成|Stop generating|coze_home_stop_btn/i.test(t)) {
          node.nodeValue = '停止响应';
          replaced = true;
          break;
        }
        node = walker.nextNode();
      }
      if (!replaced) {
        const spans = Array.from(b.querySelectorAll('span, .text, .label')) as HTMLElement[];
        for (const s of spans) {
          const tv = (s.textContent || '').trim();
          if (/停止生成|Stop generating|coze_home_stop_btn/i.test(tv)) {
            s.textContent = '停止响应';
            replaced = true;
            break;
          }
        }
      }
      b.setAttribute('aria-label', '停止响应');
      b.setAttribute('title', '停止响应');
      b.setAttribute('data-i18n', '停止响应');
      b.setAttribute('data-key', '停止响应');
    }
  }
};
renameStopButton();
new MutationObserver(renameStopButton).observe(document.body, { childList: true, subtree: true });

/**
 * 绑定设置面板事件
 */
const bindSettings = () => {
  const openBtn = document.getElementById('open-settings') as HTMLButtonElement | null;
  const overlay = document.getElementById('settings-overlay') as HTMLDivElement | null;
  const panel = document.getElementById('settings-panel') as HTMLDivElement | null;
  const inConfigName = document.getElementById('inp-config-name') as HTMLInputElement | null;
  const inBot = document.getElementById('inp-bot-id') as HTMLInputElement | null;
  const inToken = document.getElementById('inp-token') as HTMLInputElement | null;
  const inUser = document.getElementById('inp-user-id') as HTMLInputElement | null;
  const inNickname = document.getElementById('inp-nickname') as HTMLInputElement | null;
  const saveBtn = document.getElementById('save-settings') as HTMLButtonElement | null;
  const closeBtn = document.getElementById('close-settings') as HTMLButtonElement | null;
  const toggleConfigListBtn = document.getElementById('toggle-config-list') as HTMLButtonElement | null;
  const configList = document.getElementById('config-list') as HTMLDivElement | null;
  
  // 确认对话框元素
  const confirmDialog = document.getElementById('confirm-dialog') as HTMLDivElement | null;
  const confirmMessage = document.getElementById('confirm-message') as HTMLDivElement | null;
  const confirmOkBtn = document.getElementById('confirm-ok') as HTMLButtonElement | null;
  const confirmCancelBtn = document.getElementById('confirm-cancel') as HTMLButtonElement | null;
  
  // 当前编辑的配置ID
  let currentConfigId: string | undefined;
  
  /**
   * 初始化配置列表
   */
  const renderConfigList = () => {
    if (!configList) return;
    
    const configs = getConfigs();
    
    if (configs.length === 0) {
      configList.innerHTML = '<div style="text-align: center; color: var(--muted); padding: 16px;">暂无保存的配置</div>';
      return;
    }
    
    configList.innerHTML = configs.map(config => `
      <div style="display: flex; justify-content: space-between; align-items: center; padding: 8px; border-bottom: 1px solid var(--border);">
        <div style="flex: 1;">
          <div style="font-weight: 500;">${config.name}</div>
          <div style="font-size: 12px; color: var(--muted);">Bot ID: ${config.botId.slice(0, 8)}...</div>
        </div>
        <div style="display: flex; gap: 4px;">
          <button class="load-config" data-id="${config.id}" style="padding: 4px 8px; font-size: 12px; border-radius: 6px; border: 1px solid var(--border); background: var(--bg); color: var(--fg); cursor: pointer;">使用</button>
          <button class="edit-config" data-id="${config.id}" style="padding: 4px 8px; font-size: 12px; border-radius: 6px; border: 1px solid var(--border); background: var(--bg); color: var(--fg); cursor: pointer;">编辑</button>
          <button class="delete-config" data-id="${config.id}" style="padding: 4px 8px; font-size: 12px; border-radius: 6px; border: 1px solid var(--border); background: var(--bg); color: var(--fg); cursor: pointer;">删除</button>
        </div>
      </div>
    `).join('');
    
    // 绑定配置列表按钮事件
    configList.querySelectorAll('.load-config').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = (btn as HTMLButtonElement).dataset.id;
        if (id) {
          const config = configs.find(c => c.id === id);
          if (config) {
            // 将选中的配置参数作为当前使用的配置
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
          }
        }
      });
    });
    
    configList.querySelectorAll('.edit-config').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = (btn as HTMLButtonElement).dataset.id;
        if (id) {
          const config = configs.find(c => c.id === id);
          if (config) {
            // 填充表单
            if (inConfigName) inConfigName.value = config.name;
            if (inBot) inBot.value = config.botId;
            if (inToken) inToken.value = config.token;
            if (inUser) inUser.value = config.userId || '';
            if (inNickname) inNickname.value = config.nickname || '';
            currentConfigId = config.id;
          }
        }
      });
    });
    
    configList.querySelectorAll('.delete-config').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = (btn as HTMLButtonElement).dataset.id;
        if (id) {
          showConfirmDialog(
            '确定要删除这个配置吗？此操作不可恢复。',
            () => {
              deleteConfig(id);
              renderConfigList();
            }
          );
        }
      });
    });
  };
  
  /**
   * 显示确认对话框
   * @param message 确认消息
   * @param onConfirm 确认回调
   */
  const showConfirmDialog = (message: string, onConfirm: () => void) => {
    if (!confirmDialog || !confirmMessage) return;
    
    if (confirmMessage) {
      confirmMessage.textContent = message;
    }
    
    if (confirmDialog) {
      confirmDialog.style.display = 'block';
    }
    
    // 绑定确认按钮事件
    if (confirmOkBtn) {
      const handleOk = () => {
        onConfirm();
        if (confirmDialog) {
          confirmDialog.style.display = 'none';
        }
        confirmOkBtn.removeEventListener('click', handleOk);
      };
      confirmOkBtn.addEventListener('click', handleOk);
    }
    
    // 绑定取消按钮事件
    if (confirmCancelBtn) {
      const handleCancel = () => {
        if (confirmDialog) {
          confirmDialog.style.display = 'none';
        }
        confirmCancelBtn.removeEventListener('click', handleCancel);
      };
      confirmCancelBtn.addEventListener('click', handleCancel);
    }
  };
  
  // 切换配置列表显示
  if (toggleConfigListBtn && configList) {
    toggleConfigListBtn.addEventListener('click', () => {
      const isVisible = configList.style.display !== 'none';
      configList.style.display = isVisible ? 'none' : 'block';
      toggleConfigListBtn.textContent = isVisible ? '显示列表' : '隐藏列表';
      
      if (!isVisible) {
        renderConfigList();
      }
    });
  }
  
  const focusables = () => Array.from(panel?.querySelectorAll<HTMLElement>('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])') || []).filter(el => !el.hasAttribute('disabled'));
  
  /**
   * 打开设置面板
   */
  const open = () => {
    if (!overlay || !panel || !openBtn) return;
    overlay.hidden = false;
    document.body.classList.add('panel-open');
    openBtn.setAttribute('aria-expanded', 'true');
    
    // 重置表单
    if (inConfigName) inConfigName.value = '';
    if (inBot) inBot.value = defaultConfig.botId;
    if (inToken) inToken.value = defaultConfig.token || '';
    if (inUser) inUser.value = defaultConfig.userId || '';
    if (inNickname) inNickname.value = defaultConfig.nickname || '';
    currentConfigId = undefined;
    
    // 确保配置列表已渲染
    renderConfigList();
    
    ;(inConfigName || inBot || inToken || inUser)?.focus();
  };
  
  /**
   * 关闭设置面板
   */
  const close = () => {
    if (!overlay || !panel || !openBtn) return;
    document.body.classList.remove('panel-open');
    openBtn.setAttribute('aria-expanded', 'false');
    openBtn.focus();
    overlay.hidden = true;
  };
  
  // 切换密码可见性
  const toggleBtn = document.getElementById('toggle-token') as HTMLButtonElement | null;
  if (toggleBtn && inToken) {
    toggleBtn.onclick = () => {
      const isPassword = inToken.type === 'password';
      inToken.type = isPassword ? 'text' : 'password';
      // 更新按钮图标和aria-label
      toggleBtn.setAttribute('aria-label', isPassword ? '隐藏密码' : '显示密码');
      const svg = toggleBtn.querySelector('svg');
      if (svg) {
        svg.innerHTML = isPassword 
          ? '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24m0 0L9 10m0-4h.01"/><line x1="12" y1="12" x2="12.01" y2="12"/>' 
          : '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>';
      }
    };
  }
  
  if (openBtn) openBtn.onclick = () => open();
  
  if (closeBtn) closeBtn.onclick = () => close();
  
  // 移除点击overlay关闭面板的逻辑，确保点击面板外部时不会自动关闭
  // if (overlay) overlay.addEventListener('click', (e) => { if (e.target === overlay) close() });
  
  if (panel) panel.addEventListener('keydown', (e: KeyboardEvent) => {
    if (e.key === 'Escape') { e.preventDefault(); close(); }
    if (e.key === 'Tab') {
      const els = focusables();
      if (els.length) {
        const first = els[0];
        const last = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    }
  });
  
  if (saveBtn) saveBtn.onclick = () => {
    const configName = inConfigName?.value?.trim() || '未命名配置';
    const botId = inBot?.value?.trim() || '';
    const token = inToken?.value?.trim() || '';
    const userId = inUser?.value?.trim() || undefined;
    const nickname = inNickname?.value?.trim() || undefined;
    
    // 保存配置
    saveConfig({
      id: currentConfigId,
      name: configName,
      botId,
      token,
      userId,
      nickname
    });
    
    close();
    location.reload();
  };
  
  // 初始化渲染配置列表
  renderConfigList();
};

bindSettings();

/**
 * 观察聊天窗口打开状态
 */
const observeChatOpen = () => {
  const container = document.getElementById('coze-chat-container');
  const openBtn = document.getElementById('open-settings') as HTMLButtonElement | null;
  
  /**
   * 确保聊天窗口边界正确
   */
  const ensureBounds = () => {
    if (!container) return;
    const r = container.getBoundingClientRect();
    const vw = document.documentElement.clientWidth;
    const vh = document.documentElement.clientHeight;
    if (Math.round(r.width) !== vw || Math.round(r.height) !== vh) {
      container.style.position = 'fixed';
      ;(container.style as any).inset = '0';
      container.style.width = '100%';
      container.style.height = '100%';
    }
  };
  
  /**
   * 检查元素是否可见
   * @param el 元素
   * @returns 是否可见
   */
  const isChildVisible = (el: Element) => {
    const s = window.getComputedStyle(el as HTMLElement);
    return s.display !== 'none' && s.visibility !== 'hidden' && (el as HTMLElement).offsetWidth > 0 && (el as HTMLElement).offsetHeight > 0;
  };
  
  /**
   * 同步聊天窗口状态
   */
  const sync = () => {
    const isOpen = !!(container && Array.from(container.children).some(isChildVisible));
    if (container) container.classList.toggle('chat-open', isOpen);
    if (openBtn) {
      // 当对话框展开时隐藏设置按钮
      openBtn.style.display = isOpen ? 'none' : 'inline-flex';
      openBtn.disabled = isOpen;
      openBtn.style.pointerEvents = isOpen ? 'none' : 'auto';
      openBtn.setAttribute('aria-disabled', isOpen ? 'true' : 'false');
    }
    ensureBounds();
  };
  
  sync();
  if (container) new MutationObserver(sync).observe(container, { childList: true, subtree: true, attributes: true, attributeFilter: ['style', 'class'] });
  window.addEventListener('resize', ensureBounds);
};

observeChatOpen();

// 渲染 React 应用
const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);