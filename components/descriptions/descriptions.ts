import {Component, TypeDefs} from 'intact';
import {DescriptionItemProps} from './item';
import template from './descriptions.vdt';
import { useConfigContext } from '../config';
import { VNode } from "intact";

export interface DescriptionsProps {
    vertical?: boolean
    columns?: number
    items?: DescriptionItemProps[]
    title?: string | number | VNode
    /**
     * 是否启用栅格布局
     * - false（默认）：老式 flex 布局，保持向后兼容
     * - true：CSS Grid 布局，支持 item 的 span
     */
    grid?: boolean
    /** label 固定宽度（px）；0 表示自适应（默认）。两种模式都生效 */
    labelWidth?: number
    /** label 固定宽度时的对齐方式，默认 'left'。两种模式都生效 */
    labelAlign?: 'left' | 'right'
}

export interface DescriptionsBlocks {
    title: null
    /** 标题栏区域（靠近标题，flex: 0 1 auto，可收缩） */
    extra: null
    /** 标题栏区域（远离标题，flex: none，靠右固定） */
    extraRight: null
}


export interface DescriptionsEvents {}


const typeDefs: Required<TypeDefs<DescriptionsProps>> = {
    vertical: Boolean,
    columns: Number,
    items: Array,
    title: [String, Number, VNode],
    grid: Boolean,
    labelWidth: Number,
    labelAlign: String,
};




const defaults = (): Partial<DescriptionsProps> => ({
    columns: 3,
    grid: false,
    labelWidth: 0,
    labelAlign: 'left',
});

export class Descriptions extends Component<DescriptionsProps, DescriptionsEvents, DescriptionsBlocks> {
    static template = template;
    static typeDefs = typeDefs;
    static defaults = defaults;

    private config = useConfigContext();
}
