import type { IPicGo, IPluginConfig } from 'picgo'

export function config(ctx: IPicGo): IPluginConfig[] {
  let userConfig = ctx.getConfig<MyPluginConfig>('picBed.custom-uploader')
  if (!userConfig) {
    userConfig = {
      uploadUrl: '',
      tokenHeader: 'Authorization',
      token: '',
      fileField: 'file',
      responseUrlPath: 'data.url',
    }
  }

  return [
    {
      name: 'uploadUrl',
      type: 'input',
      default: userConfig.uploadUrl,
      required: true,
      message: '上传接口地址（如 https://your.domain/api/upload）',
      alias: '上传地址',
    },
    {
      name: 'tokenHeader',
      type: 'input',
      default: userConfig.tokenHeader || 'Authorization',
      required: false,
      message: 'Token 请求头名称（默认 Authorization）',
      alias: 'Token 请求头',
    },
    {
      name: 'token',
      type: 'input',
      default: userConfig.token,
      required: false,
      message: '认证 Token（可选）',
      alias: 'Token 值',
    },
    {
      name: 'fileField',
      type: 'input',
      default: userConfig.fileField || 'file',
      required: false,
      message: '文件字段名（默认 file）',
      alias: '文件字段名',
    },
    {
      name: 'responseUrlPath',
      type: 'input',
      default: userConfig.responseUrlPath || 'data.url',
      required: true,
      message: '响应中图片 URL 的路径，支持点号取值（如 data.url 或 url）',
      alias: '响应 URL 路径',
    },
  ]
}

export interface MyPluginConfig {
  uploadUrl: string
  tokenHeader: string
  token: string
  fileField: string
  responseUrlPath: string
}
