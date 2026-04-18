/**
 * 聊天客户端模块
 */
import { TokenManager } from '@/auth/token'
import { ConversationStore } from '@/conversation/store'

/**
 * 聊天配置接口
 */
export interface ChatConfig {
  /**
   * Bot ID
   */
  botId: string
  /**
   * 语言设置
   */
  language?: 'en' | 'zh-CN'
  /**
   * 聊天窗口标题
   */
  title?: string
  /**
   * 用户ID
   */
  userId?: string
  /**
   * 用户信息
   */
  userInfo?: { nickname?: string; [key: string]: any }
}

/**
 * 聊天客户端类
 */
export class ChatClient {
  private token: TokenManager
  private store = new ConversationStore()
  private uiClient: any
  private config: ChatConfig
  
  /**
   * 构造函数
   * @param token Token管理器
   * @param config 聊天配置
   */
  constructor(token: TokenManager, config: ChatConfig) {
    this.token = token
    this.config = config
  }
  
  /**
   * 初始化聊天客户端
   * @returns 聊天客户端实例
   */
  async init(): Promise<this> {
    const t = await this.token.current()
    const sdk = (globalThis as any).CozeWebSDK
    const container = document.getElementById('coze-chat-container')
    const root = document.documentElement
    const body = document.body
    
    // 设置根元素和body样式
    if (root) {
      root.style.margin = '0'
      root.style.height = '100%'
      root.style.overflow = 'hidden'
    }
    if (body) {
      body.style.margin = '0'
      body.style.height = '100%'
      body.style.overflow = 'hidden'
    }
    
    // 设置聊天容器样式
    if (container) {
      container.style.position = 'fixed'
      container.style.top = '0'
      container.style.left = '0'
      container.style.right = '0'
      container.style.bottom = '0'
      container.style.width = '100%'
      container.style.height = '100%'
      container.style.maxHeight = '100%'
      container.style.boxSizing = 'border-box'
    }
    
    // 构建用户信息对象
    const userInfo = this.config.userId ? { id: this.config.userId } : undefined;
    if (userInfo && this.config.userInfo) {
      Object.assign(userInfo, this.config.userInfo);
    }
    
    // 初始化WebChatClient
    this.uiClient = new sdk.WebChatClient({
      config: { 
        type: 'bot', 
        bot_id: this.config.botId, 
        isIframe: false, 
        parameters: this.config.userId ? { user_id: this.config.userId } : undefined 
      },
      auth: { 
        type: t ? 'token' : 'unauth', 
        token: t, 
        onRefreshToken: async (old: string) => (await this.token.refresh()) ?? old 
      },
      userInfo: userInfo,
      ui: { 
        base: { lang: this.config.language ?? 'en', layout: 'pc', zIndex: 1000 }, 
        asstBtn: { isNeed: true }, 
        chatBot: { 
          title: this.config.title ?? 'CozeOnDesk', 
          el: container ?? undefined, 
          isNeedStop: true, 
          abortable: true 
        } 
      } 
    })
    
    // 调整聊天窗口大小
    const adjust = () => {
      if (!container) return
      
      container.style.width = '100%'
      container.style.height = '100%'
      
      const child = container.firstElementChild as HTMLElement | null
      if (child) {
        child.style.position = 'absolute'
        ;(child.style as any).inset = '0'
        child.style.width = '100%'
        child.style.height = '100%'
      }
      
      const iframe = container.querySelector('iframe') as HTMLIFrameElement | null
      if (iframe) {
        iframe.style.width = '100%'
        iframe.style.height = '100%'
        iframe.style.border = '0'
      }
    }
    
    adjust()
    
    // 监听容器变化，自动调整大小
    const mo = new MutationObserver(() => adjust())
    if (container) {
      mo.observe(container, { childList: true, subtree: true })
    }
    
    // 监听窗口大小变化，自动调整
    window.addEventListener('resize', adjust)
    
    return this
  }
  
  /**
   * 结束聊天会话
   */
  async end(): Promise<void> {
    this.store.clear()
  }
}
