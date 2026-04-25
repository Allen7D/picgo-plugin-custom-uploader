import type { IPicGo } from 'picgo'
import type { MyPluginConfig } from './config'
import { useUploader } from './upload'

export async function handle(ctx: IPicGo) {
  const userConfig: MyPluginConfig = ctx.getConfig('picBed.custom-uploader')
  if (!userConfig) {
    throw new Error('未找到上传配置，请先配置自定义上传插件')
  }

  const output = ctx.output
  const { upload } = useUploader(ctx)

  for (const imgInfo of output) {
    await upload(imgInfo)
      .then((url) => {
        imgInfo.url = url
        imgInfo.imgUrl = url
      })
      .catch((err: Error) => {
        ctx.log.error(`[custom-uploader] ERROR: ${err.message}`)
        ctx.emit('notification', {
          title: '上传失败',
          body: err.message,
          text: '',
        })
      })
  }

  return ctx
}
