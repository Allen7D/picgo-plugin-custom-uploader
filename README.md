# picgo-plugin-custom-uploader

将 PicGo 的图片上传到你自己的后端接口。
以 `multipart/form-data` 方式 POST 图片，从响应 JSON 中提取图片 URL 回填到 PicGo。

## 安装

在 PicGo 插件设置中搜索 `custom-uploader` 安装，或本地构建后手动加载：

```bash
pnpm install
pnpm build
```

## 配置项

在 PicGo 图床设置 → 自定义上传 中填写：

| 字段 | 必填 | 默认值 | 说明 |
|---|---|---|---|
| 上传地址 `uploadUrl` | ✅ | — | 接口完整地址，如 `https://your-domain.com/api/upload` |
| Token 请求头 `tokenHeader` | — | `Authorization` | 认证请求头的名字 |
| Token 值 `token` | — | — | 认证令牌，为空则不发送认证头 |
| 文件字段名 `fileField` | — | `file` | multipart 中文件的字段名 |
| 响应 URL 路径 `responseUrlPath` | ✅ | `data.url` | 从响应 JSON 中取 URL 的路径，支持点号 |

![image.png](https://raw.githubusercontent.com/Allen7D/ImageHosting/main/images/20260427103925.png)

## 请求说明

插件发出的请求格式：

```
POST <uploadUrl>
Content-Type: multipart/form-data

<fileField>: <图片二进制>
```

当 `token` 非空时，额外附加：

```
<tokenHeader>: <token>
```

### 认证示例

| 场景 | tokenHeader | token |
|---|---|---|
| JWT Bearer | `Authorization` | `Bearer your_jwt` |
| API Key 放请求头 | `X-Api-Key` | `your_api_key` |
| 自定义头 | `token` | `abcdefg` |

## 响应格式

后端必须返回 JSON，`responseUrlPath` 指向图片 URL 字段，支持多级点号路径。

**示例 1**（`responseUrlPath = data.url`）：

```json
{
  "code": 0,
  "data": {
    "url": "https://cdn.example.com/a.png"
  }
}
```

**示例 2**（`responseUrlPath = result.link`）：

```json
{
  "success": true,
  "result": {
    "link": "https://cdn.example.com/b.png"
  }
}
```

**示例 3**（`responseUrlPath = url`）：

```json
{
  "url": "https://cdn.example.com/c.png"
}
```

## 后端最小示例（Node.js + Express）

```ts
import express from 'express'
import multer from 'multer'

const app = express()
const upload = multer({ storage: multer.memoryStorage() })

// fileField 默认是 'file'，如改为其他名称需同步修改 PicGo 配置
app.post('/api/upload', upload.single('file'), (req, res) => {
  const url = 'https://cdn.example.com/path/to/image.png' // 实际存储后返回真实 URL
  res.json({ code: 0, data: { url } })
})

app.listen(3000)
```

## 常见问题

**提示"图片 buffer 为空"**
PicGo 输入链路异常，检查图片来源是否正常触发上传流程。

**提示"响应中未找到 URL"**
`responseUrlPath` 与实际响应结构不匹配，用浏览器或 curl 查看接口返回的 JSON 结构后重新填写。

**鉴权失败（4xx）**
检查 `tokenHeader` 与 `token` 是否符合后端要求；JWT 通常需要 `Bearer ` 前缀。

**接口地址无法连通**
检查 `uploadUrl` 协议（http/https）、端口、路径是否正确，以及服务器是否允许来自客户端的请求。

## License

MIT
