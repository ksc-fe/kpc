---
title: 选中角标
order: 9
---

给 `ButtonGroup` 添加 `checkCorner` 属性，配合 `checkType`（`radio` / `checkbox`），选中的按钮会在右下角展示对勾角标。常配合 `vertical` 用作侧边筛选。

```vdt
import {Button, ButtonGroup} from 'kpc';

<div>
    <p>多选</p>
    <ButtonGroup checkType="checkbox" checkCorner separate v-model="selected">
        <Button value="auth">认证鉴权</Button>
        <Button value="flow">流量管控</Button>
        <Button value="secure">安全防护</Button>
    </ButtonGroup>
    <br /><br />
    <p>纵向单选</p>
    <ButtonGroup checkType="radio" checkCorner separate vertical fluid v-model="single">
        <Button value="higress">Higress 官方</Button>
        <Button value="custom">自定义</Button>
    </ButtonGroup>
</div>
```

```ts
export default class extends Component {
    static template = template;

    static defaults() {
        return {
            selected: ['flow'],
            single: 'custom',
        };
    }
}
```
