import { Attributes } from "../adt/Attribute.js";
export class Digit {
    constructor(value) {
        this.value = value;
        this.attributes = new Attributes();
    }
    get html() {
        let e = document.createElement('span');
        e.innerText = Math.abs(this.value).toString();
        if (this.value < 0) {
            e.classList.add("hat");
        }
        return this.attributes.apply(e);
    }
}
//# sourceMappingURL=Digit.js.map