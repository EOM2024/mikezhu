import {} from "../adt/Attribute.js";
import { langs, multilang } from "../Language.js";
import { Button } from "./Button.js";
const input = document.getElementById('exp');
export class Delete extends Button {
    constructor(x, y, ...attributes) {
        super('Del', x, y, ...attributes);
    }
    get html() {
        let e = document.createElement('button');
        e.dataset[langs.EN] = 'Del';
        e.dataset[langs.ZH] = '删除';
        e.classList.add(multilang);
        e.innerText = this.c;
        e.onclick = function (event) {
            input.value = input.value.substring(0, input.value.length - 1);
        };
        e.style.gridRow = this.x;
        e.style.gridColumn = this.y;
        return this.attributes.apply(e);
    }
}
//# sourceMappingURL=Delete.js.map