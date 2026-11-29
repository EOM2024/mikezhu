import { Attributes } from "../adt/Attribute.js";
export class Character {
    constructor(c, ...attributes) {
        this.value = c.charCodeAt(0);
        this.c = c;
        this.attributes = new Attributes(attributes);
    }
    get html() {
        let e = document.createElement('span');
        e.innerText = this.c;
        return this.attributes.apply(e);
    }
}
//# sourceMappingURL=Character.js.map