import type { IImgInfo, IPicGo } from 'picgo'
import type { MyPluginConfig } from './config'
import axios from 'axios'
import FormData from 'form-data'

export function useUploader(ctx: IPicGo) {
  const upload = async (imgInfo: IImgInfo): Promise<string> => {
    const userConfig: MyPluginConfig = ctx.getConfig('picBed.custom-uploader')
    const { uploadUrl, token, tokenHeader, fileField, responseUrlPath } = userConfig

    if (!imgInfo.buffer) {
      throw new Error('图片 buffer 为空，无法上传')
    }

    const form = new FormData()
    form.append(fileField || 'file', imgInfo.buffer, {
      filename: imgInfo.fileName,
      contentType: `image/${(imgInfo.extname || '.png').replace('.', '')}`,
    })

    const headers: Record<string, string> = { ...form.getHeaders() }
    if (token) {
      headers[tokenHeader || 'Authorization'] = token
    }

    ctx.log.info(`[custom-uploader] POST ${uploadUrl}`)
    const response = await axios.post(uploadUrl, form, { headers })

    const url = resolveResponseUrl(response.data, responseUrlPath || 'data.url')
    if (!url) {
      throw new Error(`响应中未找到 URL，路径: "${responseUrlPath}"，响应: ${JSON.stringify(response.data)}`)
    }

    return url
  }

  return { upload }
}

function resolveResponseUrl(data: unknown, path: string): string | undefined {
  return path.split('.').reduce((obj: unknown, key: string) => {
    if (obj && typeof obj === 'object') {
      return (obj as Record<string, unknown>)[key]
    }
    return undefined
  }, data) as string | undefined
}
