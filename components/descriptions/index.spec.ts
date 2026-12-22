import { Component } from 'intact';
import { mount, unmount } from '../../test/utils';
import { Descriptions } from './descriptions';
import { DescriptionItem } from './item';

describe('Descriptions', () => {
    afterEach(() => unmount());

    it('should keep flex layout by default (backward compatible)', () => {
        class Demo extends Component {
            static template = `
                const { Descriptions, DescriptionItem } = this;
                <Descriptions columns={2}>
                    <DescriptionItem label="a">1</DescriptionItem>
                    <DescriptionItem label="b">2</DescriptionItem>
                </Descriptions>
            `;

            Descriptions = Descriptions;
            DescriptionItem = DescriptionItem;
        }

        const [, element] = mount(Demo);
        const content = element.querySelector<HTMLElement>('.k-descriptions-content')!;
        const items = element.querySelectorAll<HTMLElement>('.k-description-item');

        expect(getComputedStyle(content).display).eql('flex');
        // 未传 span 时宽度由样式决定：flex-basis = 100 / columns
        expect(getComputedStyle(items[0]).flexBasis).eql('50%');
        expect(items[0].style.width).eql('');
    });

    it('should support grid layout and span', () => {
        class Demo extends Component {
            static template = `
                const { Descriptions, DescriptionItem } = this;
                <Descriptions grid columns={3}>
                    <DescriptionItem label="a" span={2}>1</DescriptionItem>
                    <DescriptionItem label="b">2</DescriptionItem>
                    <DescriptionItem label="c" span="full">3</DescriptionItem>
                </Descriptions>
            `;

            Descriptions = Descriptions;
            DescriptionItem = DescriptionItem;
        }

        const [, element] = mount(Demo);
        const content = element.querySelector<HTMLElement>('.k-descriptions-content')!;
        const items = element.querySelectorAll<HTMLElement>('.k-description-item');

        expect(getComputedStyle(content).display).eql('grid');
        expect(items[0].style.gridColumn).eql('span 2');
        expect(items[2].style.gridColumn).eql('1 / -1');
    });

    it('should support hideLabel', () => {
        class Demo extends Component {
            static template = `
                const { Descriptions, DescriptionItem } = this;
                <Descriptions>
                    <DescriptionItem label="a" hideLabel>1</DescriptionItem>
                </Descriptions>
            `;

            Descriptions = Descriptions;
            DescriptionItem = DescriptionItem;
        }

        const [, element] = mount(Demo);
        expect(element.querySelector('.k-description-item-label')).to.be.null;
    });

    it('should force vertical item in horizontal container', () => {
        class Demo extends Component {
            static template = `
                const { Descriptions, DescriptionItem } = this;
                <Descriptions>
                    <DescriptionItem label="a" vertical>1</DescriptionItem>
                </Descriptions>
            `;

            Descriptions = Descriptions;
            DescriptionItem = DescriptionItem;
        }

        const [, element] = mount(Demo);
        const item = element.querySelector<HTMLElement>('.k-description-item')!;

        expect(item.classList.contains('k-description-item-vertical')).to.be.true;
        expect(getComputedStyle(item).flexDirection).eql('column');
    });

    it('should force horizontal item in vertical container', () => {
        class Demo extends Component {
            static template = `
                const { Descriptions, DescriptionItem } = this;
                <Descriptions vertical>
                    <DescriptionItem label="a" vertical={false}>1</DescriptionItem>
                </Descriptions>
            `;

            Descriptions = Descriptions;
            DescriptionItem = DescriptionItem;
        }

        const [, element] = mount(Demo);
        const item = element.querySelector<HTMLElement>('.k-description-item')!;

        expect(item.classList.contains('k-description-item-vertical')).to.be.false;
        expect(getComputedStyle(item).flexDirection).eql('row');
    });

    it('should inherit vertical from container when item vertical not set', () => {
        class Demo extends Component {
            static template = `
                const { Descriptions, DescriptionItem } = this;
                <Descriptions vertical>
                    <DescriptionItem label="a">1</DescriptionItem>
                </Descriptions>
            `;

            Descriptions = Descriptions;
            DescriptionItem = DescriptionItem;
        }

        const [, element] = mount(Demo);
        const item = element.querySelector<HTMLElement>('.k-description-item')!;

        expect(item.classList.contains('k-description-item-vertical')).to.be.true;
        expect(getComputedStyle(item).flexDirection).eql('column');
    });
});
