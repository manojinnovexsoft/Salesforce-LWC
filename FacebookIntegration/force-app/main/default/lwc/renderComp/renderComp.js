import { LightningElement } from 'lwc';

export default class RenderComp extends LightningElement {
    isRender = false;
    handleChange(event) {
        this.isRender = event.target.checked;
    }
}
