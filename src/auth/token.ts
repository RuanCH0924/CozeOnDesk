/**
 * 认证类型枚举
 */
export type AuthType = 'unauth' | 'token'

/**
 * Token提供者接口
 */
export interface TokenProvider {
  /**
   * 获取Token
   * @returns Token字符串或undefined
   */
  getToken(): Promise<string | undefined>
  
  /**
   * 刷新Token
   * @param oldToken 旧Token
   * @returns 新Token字符串或undefined
   */
  refreshToken(oldToken?: string): Promise<string | undefined>
}

/**
 * 静态Token提供者
 * 用于提供固定的Token，不支持动态刷新
 */
export class StaticTokenProvider implements TokenProvider {
  private token?: string
  
  /**
   * 构造函数
   * @param token Token字符串
   */
  constructor(token?: string) {
    this.token = token
  }
  
  /**
   * 获取Token
   * @returns Token字符串或undefined
   */
  async getToken(): Promise<string | undefined> {
    return this.token
  }
  
  /**
   * 刷新Token
   * 静态提供者直接返回当前Token
   * @returns Token字符串或undefined
   */
  async refreshToken(): Promise<string | undefined> {
    return this.token
  }
}

/**
 * Token管理器
 * 用于管理Token的获取、缓存和刷新
 */
export class TokenManager {
  private provider: TokenProvider
  private cached?: string
  
  /**
   * 构造函数
   * @param provider Token提供者
   */
  constructor(provider: TokenProvider) {
    this.provider = provider
  }
  
  /**
   * 初始化Token管理器
   * @returns 初始Token字符串或undefined
   */
  async init(): Promise<string | undefined> {
    this.cached = await this.provider.getToken()
    return this.cached
  }
  
  /**
   * 获取当前Token
   * 优先返回缓存的Token，若缓存不存在则从提供者获取
   * @returns 当前Token字符串或undefined
   */
  async current(): Promise<string | undefined> {
    return this.cached ?? (this.cached = await this.provider.getToken())
  }
  
  /**
   * 刷新Token
   * @returns 刷新后的Token字符串或undefined
   */
  async refresh(): Promise<string | undefined> {
    const next = await this.provider.refreshToken(this.cached)
    if (next) this.cached = next
    return this.cached
  }
}