
import { Component, TypeDefs, VNode } from "intact";
import template from './item.vdt';
import { useConfigContext } from '../config';
import { context as DescriptionsContext } from './context';

export interface DescriptionItemProps {
    label?: string | number | VNode
    content?: string | number | VNode
    append?: string | number | VNode
    /**
     * 占列数（仅 grid 模式生效；flex 布局忽略）
     * - number：占 span 列（超过父级 columns 时按整行）
     * - 'full'：占满整行
     */
    span?: number | 'full'
    /** 不渲染 label */
    hideLabel?: boolean
    /**
     * 单项纵向排列：true 时强制 label 与内容纵向（覆盖父级 Descriptions 的默认横向）
     * 不传则继承父级 Descriptions 的 vertical
     */
    vertical?: boolean
    /**
     * 内容省略控制
     * - 不传 / true（默认）：单行省略，超长悬浮 tooltip
     * - false：不截断，允许换行
     * - number：多行省略，截断到指定行数
     */
    ellipsis?: boolean | number
    /**
     * ⚠️ 内部属性，仅供组件库开发者使用，业务代码勿用。
     * 仅支持 grid 布局的消费者置为 true；开发期若不在 <Descriptions grid> 下使用则直接抛错，强制 grid 语义。
     */
    requireGrid?: boolean
    /** ⚠️ 内部属性，配合 requireGrid 使用；自定义错误文案（如带上外层组件名做个性化提示）。业务代码勿用。 */
    requireGridMessage?: string
}

export interface DescriptionItemBlocks {
    append: null
    label: null
}

export interface DescriptionItemEvents {}

const typeDefs: Required<TypeDefs<DescriptionItemProps>> = {
    label: [String, Number, VNode],
    content: [String, Number, VNode],
    append: [String, Number, VNode],
    span: [Number, String],
    hideLabel: Boolean,
    vertical: Boolean,
    ellipsis: [Boolean, Number],
    requireGrid: Boolean,
    requireGridMessage: String,
};


export class DescriptionItem extends Component<DescriptionItemProps, DescriptionItemEvents, DescriptionItemBlocks> {
    static template = template;
    static typeDefs = typeDefs;

    private config = useConfigContext();
    private descriptionsContext = DescriptionsContext.useContext();

    init() {
        // 开发期强制 grid 语义：声明 requireGrid 的项（如 RichDescriptionItem）必须处于 <Descriptions grid> 下
        if (
            process.env.NODE_ENV !== 'production' &&
            this.get('requireGrid') &&
            !this.descriptionsContext.value?.grid
        ) {
            throw new Error(
                this.get('requireGridMessage') || '[kpc DescriptionItem] requireGrid 的项必须在 <Descriptions grid> 下使用。'
            );
        }
    }
}
