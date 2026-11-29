import { Attributes } from "../adt/Attribute.js";
const input = document.getElementById('exp');
export class Button {
    constructor(c, x, y, ...attributes) {
        this.c = c;
        this.x = x;
        this.y = y;
        this.attributes = new Attributes(attributes);
    }
    get html() {
        let e = document.createElement('button');
        e.innerText = this.c;
        e.onclick = function (event) {
            input.value += e.innerText;
        };
        e.style.gridRow = this.x;
        e.style.gridColumn = this.y;
        return this.attributes.apply(e);
    }
}
//# sourceMappingURL=Button.js.map