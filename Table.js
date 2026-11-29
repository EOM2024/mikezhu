import { Attributes } from "../adt/Attribute.js";
import { langs, multilang, update } from "../Language.js";
import { Character } from "./Character.js";
export class Table extends Array {
    get html() {
        var _a, _b, _c, _d;
        let e = document.createElement("table");
        let start = 100;
        for (let i = 0; i < this.length; i++) {
            start = Math.min(start, (_b = (_a = this[i]) === null || _a === void 0 ? void 0 : _a.start) !== null && _b !== void 0 ? _b : 100);
        }
        for (let i = 0; i < this.length; i++) {
            e.appendChild((_d = (_c = this[i]) === null || _c === void 0 ? void 0 : _c.html(start)) !== null && _d !== void 0 ? _d : document.createElement('tr'));
        }
        return e;
    }
    display(e, togglable) {
        var _a;
        let table = this.html;
        if (togglable) {
            table.classList.add('togglable');
            let lastRowCoef = table.lastChild;
            let lastRowReg = document.createElement('tr');
            let row = lastRowCoef.children;
            let n = 0;
            for (let i = 0; i < row.length; i++) {
                let node = (_a = row[i]) === null || _a === void 0 ? void 0 : _a.children[0];
                if (node === null || node === void 0 ? void 0 : node.innerHTML)
                    n = n * 10 + Number(node.classList.contains('hat') ? -node.innerHTML : node.innerHTML);
            }
            let nStr = String(n);
            for (let i = 0; i < row.length; i++) {
                let cell = lastRowReg.insertCell(0);
                if (i < nStr.length)
                    cell.innerText = nStr.charAt(nStr.length - i - 1);
            }
            let toggle = document.createElement('button');
            toggle.style.marginLeft = '1em';
            toggle.textContent = 'Regular Notation';
            toggle.dataset[langs.EN] = 'Regular Notation';
            toggle.dataset[langs.ZH] = '常规记号';
            toggle.dataset['mode'] = 'coef';
            toggle.classList.add(multilang);
            toggle.onclick = function (event) {
                const coef = lastRowCoef;
                const reg = lastRowReg;
                switch (toggle.dataset['mode']) {
                    case 'coef':
                        toggle.dataset[langs.EN] = 'Regular Notation';
                        toggle.dataset[langs.ZH] = '常规记号';
                        toggle.dataset['mode'] = 'reg';
                        table.lastChild.replaceWith(reg);
                        break;
                    case 'reg':
                        toggle.dataset[langs.EN] = 'Negative Coefficient Notation';
                        toggle.dataset[langs.ZH] = '负系数记号';
                        toggle.dataset['mode'] = 'coef';
                        table.lastChild.replaceWith(coef);
                        break;
                }
                update(toggle);
            };
            e.replaceChildren(table, toggle);
        }
        else
            e.replaceChildren(table);
    }
}
export class Row extends Array {
    html(start = 0) {
        var _a, _b;
        let e = document.createElement('tr');
        for (let i = start; i < this.length; i++) {
            e.appendChild((_b = (_a = this[i]) === null || _a === void 0 ? void 0 : _a.html) !== null && _b !== void 0 ? _b : document.createElement('td'));
        }
        console.debug(e);
        return e;
    }
    get start() {
        for (let i = 0; i < this.length; i++)
            if (this[i])
                return i;
    }
}
export class Cell {
    constructor(content, ...attributes) {
        this.attributes = new Attributes(attributes);
        this.inner = content;
    }
    get html() {
        let e = document.createElement("td");
        e.replaceChildren(this.inner.html);
        return this.attributes.apply(e);
    }
    get value() { return this.inner.value; }
    set value(v) { this.inner.value = v; }
    toString() {
        return this.value;
    }
}
//# sourceMappingURL=Table.js.map