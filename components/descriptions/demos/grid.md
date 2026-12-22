---
title: 栅格布局
order: 3
---

通过 `grid` 开启栅格布局：`columns` 控制列数，`DescriptionItem` 的 `span` 控制单项所占列数（`'full'` 占满整行）；标题栏支持 `extra`（靠近标题）与 `extraRight`（远离标题，靠右）插槽。不传 `grid` 时保持原 flex 布局。

```vdt
import {Descriptions, DescriptionItem, Icon} from 'kpc';

<Descriptions title="云服务器 KEC" grid columns={3}>
    <b:extra>
        <div class="demo-actions">
            <a class="demo-action"><Icon class="k-icon-edit" /></a>
            <a class="demo-action"><Icon class="k-icon-refresh" /></a>
        </div>
    </b:extra>
     <b:extraRight>
        <span>运行中</span>
    </b:extraRight>
    <DescriptionItem label="名称">云服务器 KEC</DescriptionItem>
    <DescriptionItem label="实例 ID">i-abc123</DescriptionItem>
    <DescriptionItem label="状态">运行中</DescriptionItem>
    <DescriptionItem label="备注" span={2}>跨两列，超长会自动省略展示</DescriptionItem>
    <DescriptionItem label="描述" span="full">占满整行</DescriptionItem>
</Descriptions>
```

```styl
.k-descriptions
    padding 10px

.demo-actions
    display flex
    align-items center
    gap 8px
    line-height 0
```

```ts
export default class extends Component {
    static template = template;
}
```
