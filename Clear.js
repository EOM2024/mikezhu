import {} from "../adt/Attribute.js";
import { langs, multilang } from "../Language.js";
import { Button } from "./Button.js";
const input = document.getElementById('exp');
export class Clear extends Button {
    constructor(x, y, ...attributes) {
        super('Clear', x, y, ...attributes);
    }
    get html() {
        let e = document.createElement('button');
        e.dataset[langs.EN] = 'Clear';
        e.dataset[langs.ZH] = '清除';
        e.classList.add(multilang);
        e.innerText = this.c;
        e.onclick = function (event) {
            input.value = '';
        };
        e.style.gridRow = this.x;
        e.style.gridColumn = this.y;
        return this.attributes.apply(e);
    }
}
//# sourceMappingURL=Clear.js.map