import { LightningElement, track } from 'lwc';

export default class MyComponent extends LightningElement {
     @track name = 'World'; 
 
    handleChange(event) { 
        this.name = event.target.value; 
    } 
}