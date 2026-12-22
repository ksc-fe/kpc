import { createContext } from '../context';

export interface DescriptionsContextValue {
    /** 列数（grid 模式下用于 clamp span；flex 模式不需要） */
    columns: number
    /** 是否使用 CSS Grid 布局（true 时 item 的 span 才生效） */
    grid: boolean
    /** 容器级纵向排列默认值（item 未显式设置 vertical 时继承它） */
    vertical: boolean
}

export const context = createContext<DescriptionsContextValue>({
    columns: 1,
    grid: false,
    vertical: false,
});