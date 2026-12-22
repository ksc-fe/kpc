import {css} from '@emotion/css';
import {theme, setDefault} from '../../styles/theme';
import {deepDefaults} from '../../styles/utils';
import '../../styles/global';
import { cache } from '../utils';


const defaults = {
    title: {
        get color() { return theme.color.title },
        weight: 500,
        size: '14px',
    },
    label: {
        get color() { return theme.color.lightBlack },
        padding: '0 16px 0 0',
    },

};

let descriptions: typeof defaults;
setDefault(() => {
    descriptions = deepDefaults(theme, {descriptions: defaults}).descriptions;
    makeStyles?.clearCache();
});

export const makeStyles = cache(function makeStyles(
    k: string,
    grid: boolean,
    columns: number,
    labelWidth: number,
    labelAlign: string
) {
    const labelSize = labelWidth > 0
        ? `width: ${labelWidth}px; flex-shrink: 0; text-align: ${labelAlign};`
        : '';

    // 标题栏整体用 center 对齐，图标/Tag/Button 与标题垂直居中
    // 字号不由标题栏统一控制，extra/extraRight 里内容的字号交给使用者按需设定
    // 颜色/字重/字号只给标题文字（-title-text），避免 extra/extraRight 继承到标题的样式
    const title = (marginBottom: string) => `
        .${k}-descriptions-title {
            display: flex;
            align-items: center;
            gap: 16px;
            ${marginBottom}
        }
        .${k}-descriptions-title-text {
            color: ${descriptions.title.color};
            font-weight: ${descriptions.title.weight};
            font-size: ${descriptions.title.size};
            flex: none;
        }

        .${k}-descriptions-extra {
            display: flex;
            align-items: center;
            flex: 0 1 auto;
            min-width: 0;
        }
        .${k}-descriptions-extra-right {
            display: flex;
            align-items: center;
            flex: none;
            margin-left: auto;
        }
    `;

    if (grid) {
        // 全新 grid 布局：gap 管行/列间距，append 在 content 内
        return css`
            .${k}-descriptions-content {
                display: grid;
                grid-template-columns: repeat(${columns}, minmax(0, 1fr));
                gap: 16px 24px;
                align-items: start;
            }

            .${k}-description-item {
                display: flex;
                min-width: 0;
            }

            .${k}-description-content {
                display: flex;
                align-items: center;
                flex: 1;
                min-width: 0;
                gap: 8px;
            }

            // 值区不 grow（短内容时 append 紧跟内容，与原 CardCols 一致），超长才收缩省略
            .${k}-description-content-main {
                flex: 0 1 auto;
                min-width: 0;
            }

            .${k}-description-option {
                flex: none;
                line-height: 0px;
            }

            ${title('margin-bottom: 16px;')}

            // grid：label 顶部对齐（配合多行内容）
            .${k}-description-item-label {
                color: ${descriptions.label.color};
                padding: ${descriptions.label.padding};
                display: flex;
                align-items: flex-start;
                ${labelSize}
            }

            .${k}-description-item.${k}-description-item-vertical {
                flex-direction: column;
                align-items: baseline;

                .${k}-description-content {
                    width: auto;
                    flex: none;
                }
            }
        `;
    }

    // 老式 flex 布局：与原实现逐像素一致（padding 行距、content max-width:60%）
    const itemWidth = `${100 / columns}%`;
    return css`
        .${k}-descriptions-content {
            display: flex;
            flex-wrap: wrap;
            padding-top: 16px;
        }

        .${k}-description-item {
            display: flex;
            align-items: center;
            padding-bottom: 16px;
            flex: 0 0 ${itemWidth};
            width: ${itemWidth};
        }

        .${k}-description-content {
            display: flex;
            align-items: center;
            max-width: 60%;
        }

        .${k}-description-option {
            display: inline-block;
            margin-left: 8px;
            line-height: 0px;
        }

        ${title('')}

        .${k}-description-item-label {
            color: ${descriptions.label.color};
            padding: ${descriptions.label.padding};
            display: flex;
            align-items: center;
            ${labelSize}
        }

        .${k}-description-item.${k}-description-item-vertical {
            flex-direction: column;
            align-items: baseline;

            .${k}-description-content {
                width: auto;
            }
        }
    `;
});