import {} from "../adt/Attribute.js";
import { Button } from "./Button.js";
export class Spacer extends Button {
    constructor(x, y, ...attributes) {
        super('', x, y, ...attributes);
    }
    get html() {
        return this.attributes.apply(document.createElement('div'));
    }
}
//# sourceMappingURL=Spacer.js.map