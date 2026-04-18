declare global {
  interface CozeWebSDKType {
    WebChatClient: new (options: any) => any
  }
  const CozeWebSDK: CozeWebSDKType
}
export {}