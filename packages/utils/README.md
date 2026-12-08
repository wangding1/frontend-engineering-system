# @fes-test/utils

fes-test monorepo 下的通用工具函数（ESM + TypeScript 类型）。

## 安装

```bash
pnpm add @fes-test/utils
# 或
npm install @fes-test/utils
```

## 使用

```ts
import { readBoolean, sleep, clamp, capitalize, isDefined } from "@fes-test/utils"
```

### API

| 函数                     | 说明                                |
| ------------------------ | ----------------------------------- |
| `readBoolean(value)`     | `"true"` / `"false"` 字符串转布尔值 |
| `sleep(ms)`              | 延迟 `ms` 毫秒（Promise）           |
| `clamp(value, min, max)` | 将数值限制在 `[min, max]`           |
| `capitalize(value)`      | 首字母大写                          |
| `isDefined(value)`       | 类型守卫：排除 `null` / `undefined` |

```ts
readBoolean("true") // true
await sleep(100)
clamp(10, 0, 5) // 5
capitalize("hello") // "Hello"
isDefined(maybe) // maybe 被收窄为已定义类型
```

## 开发（本仓库内）

```bash
pnpm --filter @fes-test/utils build
pnpm --filter @fes-test/utils lint
```
