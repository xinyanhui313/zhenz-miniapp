# 本地图标资源

图标由 `scripts/gen-icons.mjs` 从 SVG 生成，修改样式后执行：

```bash
npm run icons
```

## 目录说明

| 目录 | 用途 |
|------|------|
| `icons/` | 页面内图标（订单、购物车、箭头等） |
| `tab/` | 底部 TabBar 图标（普通/选中） |
| `category/` | 首页分类入口图标 |

## 页面引用

```vue
<AppIcon name="cart" :size="40" />
```

或直接使用：

```html
<image src="/static/icons/order.png" />
```
