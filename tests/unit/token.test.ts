import { describe, it, expect } from 'vitest'
import { StaticTokenProvider, TokenManager } from '../../src/auth/token'

describe('TokenManager', () => {
  it('returns initial token', async () => {
    const tm = new TokenManager(new StaticTokenProvider('a'))
    await tm.init()
    expect(await tm.current()).toBe('a')
  })
  it('refresh keeps token', async () => {
    const tm = new TokenManager(new StaticTokenProvider('a'))
    await tm.init()
    expect(await tm.refresh()).toBe('a')
  })
})