import {Button, ButtonGroup} from './';
import {dispatchEvent, mount, unmount, wait} from '../../test/utils';
import GroupDemo from '~/components/button/demos/group';
import CheckCornerDemo from '~/components/button/demos/check-corner';
import {Component, createVNode as h, findDomFromVNode} from 'intact';
import {button as buttonStyles} from './styles';
import tinycolor from 'tinycolor2';

class CornerTypeDemo extends Component {
    static template = function (this: any) {
        return h(
            ButtonGroup,
            {checkType: 'radio', checkCorner: true, value: this.get('value')},
            [
                h(Button, {value: 'primary', type: 'primary'}, '彩色按钮'),
                h(Button, {value: 'default'}, '白底按钮'),
            ],
        );
    };
}

describe('Button', () => {
    afterEach(() => unmount());

    it('should change value when click radio buttons', async () => {
        const [instance] = mount(GroupDemo);

        const radioShanggaiElement = findDomFromVNode(instance.refs.__radioShanghai.$lastInput, true) as HTMLElement;
        dispatchEvent(radioShanggaiElement, 'click');
        await wait();
        expect(instance.get('city')).to.eql('shanghai');

        const checkboxShanghaiElement = findDomFromVNode(instance.refs.__checkboxShanghai.$lastInput, true) as HTMLElement;
        dispatchEvent(checkboxShanghaiElement, 'click');
        await wait();
        expect(instance.get('cities')).to.eql(['shanghai']);

        dispatchEvent(checkboxShanghaiElement, 'click');
        await wait();
        expect(instance.get('cities')).to.eql([]);

        // should set value correctly, even if the type of value is not an array
        instance.set<string>('cities', '');
        dispatchEvent(checkboxShanghaiElement, 'click');
        await wait();
        expect(instance.get('cities')).to.eql(['shanghai']);
    });

    it('should show corner mark for checked buttons when checkCorner is enabled', async () => {
        const [, element] = mount(CheckCornerDemo);
        const inputs = element.querySelectorAll<HTMLInputElement>('.k-button-input');
        const marks = () => element.querySelectorAll('.k-btn-corner-mark');
        const cornerTexts = () =>
            Array.from(element.querySelectorAll('.k-btn-corner-mark')).map((el) =>
                (el.closest('.k-btn') as HTMLElement).textContent!.trim(),
            );

        // 默认选中：checkbox 的「流量管控」+ radio 的「自定义」
        expect(marks().length).to.eql(2);
        expect(cornerTexts()).to.eql(['流量管控', '自定义']);

        // 勾选「认证鉴权」后新增一个角标
        dispatchEvent(inputs[0], 'click');
        await wait();
        expect(marks().length).to.eql(3);

        // 取消「流量管控」后角标移除
        dispatchEvent(inputs[1], 'click');
        await wait();
        expect(marks().length).to.eql(2);
        expect(cornerTexts()).to.eql(['认证鉴权', '自定义']);
    });

    it('should only render corner mark on type="default" buttons', async () => {
        const [, element] = mount(CornerTypeDemo);
        const inputs = element.querySelectorAll<HTMLInputElement>('.k-button-input');
        const marks = () => element.querySelectorAll('.k-btn-corner-mark').length;

        dispatchEvent(inputs[0], 'click');
        await wait();
        expect(marks()).to.eql(0);

        dispatchEvent(inputs[1], 'click');
        await wait();
        expect(marks()).to.eql(1);
    });

    it('should not render corner mark when checkCorner is not enabled', async () => {
        const [, element] = mount(GroupDemo);
        expect(element.querySelectorAll('.k-btn-corner-mark').length).to.eql(0);
        expect(element.querySelectorAll('.k-btn-corner').length).to.eql(0);
    });

    it('method test', async () => {
        const [instance, element] = mount(Button);

        instance.showLoading();
        await wait();
        expect(element.classList.contains('k-loading')).to.be.true;
        instance.hideLoading();
        await wait();
        expect(element.classList.contains('k-loading')).to.be.false;
        instance.disable();
        await wait();
        expect(element.classList.contains('k-disabled')).to.be.true;
        instance.enable();
        await wait();
        expect(element.classList.contains('k-disabled')).to.be.false;
    });

    it('should blur on mouse up', async () => {
        const [, element] = mount(Button);

        element.focus();
        // test color of focus style 
        await wait(500); // has transition
        expect(tinycolor(getComputedStyle(element).color).toHexString()).to.eql(buttonStyles.hoverColor);
        
        dispatchEvent(element, 'mouseup');
        await wait(500);
        expect(tinycolor(getComputedStyle(element).color).toHexString()).to.eql(buttonStyles.color);
    });
});
