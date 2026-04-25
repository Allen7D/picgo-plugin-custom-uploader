import type { IPicGo } from 'picgo'
import { config } from './config'
import { handle } from './handle'

export default (ctx: IPicGo) => {
  const register = () => {
    ctx.helper.uploader.register('custom-uploader', {
      handle,
      config,
      name: 'custom-uploader'
    })
  }

  return {
    uploader: 'custom-uploader',
    register
  }
}
