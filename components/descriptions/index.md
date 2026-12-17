---
title: 描述列表
category: 组件
order: 30
sidebar: doc
---

> **v3.4.2 新增**

# 属性

## Descriptions

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| vertical | 垂直排列 | `boolean` | `false` | |
| title | 描述列表的标题，显示在最顶部 | `string` &#124; `number` &#124; `VNode` | `undefined` | |
| items | 描述列表项内容 | `DescriptionItemProps[]` | `[]` | |
| columns | 一行的 DescriptionItem 数量 | `number` | `3` | |
| grid | `false`（默认）保持原 flex 布局（不传下方新属性时逐像素不变）；`true` 使用全新 CSS Grid 布局（固定间距 16px/24px + 内容 `flex:1` + 去掉 60% 上限） | `boolean` | `false` | 3.8.1 |
| labelWidth | label 固定宽度（px），`0` 表示自适应 | `number` | `0` | 3.8.1 |
| labelAlign | label 固定宽度时的对齐方式 | `'left'` &#124; `'right'` | `'left'` | 3.8.1 |

```ts
import {VNode} from 'intact';

export interface DescriptionItemProps {
    label?: string | number | VNode
    content?: string | number | VNode
    append?: string | number | VNode
    span?: number | 'full'
    hideLabel?: boolean
    vertical?: boolean
    ellipsis?: boolean | number
}
```

## DescriptionItem

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| label | 内容的标题 | `string` &#124; `number` &#124; `VNode` | `undefined` | |
| content | 包含内容 | `string` &#124; `number` &#124; `VNode` | `undefined` | |
| append | 自定义内容 | `string` &#124; `number` &#124; `VNode` | `undefined` | |
| span | 占列数，`'full'` 占满整行（仅 grid 模式生效，flex 布局忽略） | `number` &#124; `'full'` | `undefined` | 3.8.1 |
| hideLabel | 不渲染 label | `boolean` | `false` | 3.8.1 |
| vertical | 单项纵向排列：`true` 强制纵向、覆盖父级；不传继承父级 `Descriptions` | `boolean` | 继承父级 | 3.8.1 |
| ellipsis | 内容省略：默认单行；`false` 不截断；数字为多行行数 | `boolean` &#124; `number` | `true` | 3.8.1 |

# 扩展点

## Descriptions

| 名称 | 说明 | 版本 |
| --- | --- | --- |
| title | 自定义title | |
| extra | 标题栏中**靠近标题**的区域（`flex: 0 1 auto`，可收缩，如说明、标签等） | 3.8.1 |
| extraRight | 标题栏中**远离标题**的区域（`flex: none` 固定、靠右，如操作按钮） | 3.8.1 |

## DescriptionItem

| 名称 | 说明 | 版本 |
| --- | --- | --- |
| append | 用于超长省略后的操作区自定义内容 | |
| label | 自定义label | |
