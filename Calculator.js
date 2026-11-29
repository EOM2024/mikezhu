import { parseNumber } from "./Util.js";
import { add, sub, mul } from "./Math.js";
import { Button } from "./components/Button.js";
import { Spacer } from "./components/Spacer.js";
import { Clear } from "./components/Clear.js";
import { Delete } from "./components/Delete.js";
import { langs, multilang } from "./Language.js";
const togglable = true;
const header = document.getElementById('calcTab');
header.dataset[langs.EN] = 'AlgeCal Calculator';
header.dataset[langs.ZH] = '代数计算器';
header.classList.add(multilang);
const form = document.getElementById("input");
const keypad = document.getElementById("keypad");
const display = document.getElementById("calcdisplay");
const calculate = document.getElementById('calculate');
calculate.dataset[langs.EN] = 'Calculate';
calculate.dataset[langs.ZH] = '计算';
calculate.classList.add(multilang);
const validator = /^\s*(-?(\d\^?)+)\s*([+-\\*×])\s*((\d\^?)+)\s*$/;
const keypadButtons = [
    new Clear('1', '1/3'), new Delete('1', '3/5'),
    new Button('7', '2', '1'), new Button('8', '2', '2'), new Button('9', '2', '3'), new Button('+', '2', '4'),
    new Button('4', '3', '1'), new Button('5', '3', '2'), new Button('6', '3', '3'), new Button('-', '3', '4'),
    new Button('1', '4', '1'), new Button('2', '4', '2'), new Button('3', '4', '3'), new Button('×', '4', '4'),
    new Button('0', '5', '1/3'), new Button('^', '5', '3')
];
const keypadWidth = 4;
const keypadHeight = 5;
form.onsubmit = function (event) {
    event.preventDefault();
    let exp = document.getElementById("exp").value;
    if (exp.length == 0)
        display.replaceChildren();
    if (!validator.test(exp))
        return;
    // Parse 
    let matches = exp.match(validator);
    let lhs = parseNumber(matches[1]);
    let rhs = parseNumber(matches[4]);
    let op = matches[3];
    // Display
    switch (op) {
        case '-':
            sub(lhs, rhs, 100, 0, undefined, true).display(display, togglable);
            break;
        case '+':
            add(lhs, rhs, 100, 0, undefined, true).display(display, togglable);
            break;
        case '*':
        case '×':
            mul(lhs, rhs, 100, 0, undefined, true).display(display, togglable);
            break;
    }
};
keypad.style.gridTemplateRows = `repeat(${keypadHeight}, 1fr)`;
keypad.style.gridTemplateColumns = `repeat(${keypadWidth}, 1fr)`;
keypadButtons.forEach(b => {
    if (b.html)
        keypad.appendChild(b.html);
});
// keypad.appendChild()
//# sourceMappingURL=Calculator.js.map