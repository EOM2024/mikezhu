import { langs, multilang } from "./Language.js";
import { data } from "./Reference.js";
const header = document.getElementById('facTab');
header.dataset[langs.EN] = 'Factorizing';
header.dataset[langs.ZH] = '因式分解';
header.classList.add(multilang);
let dropdown = document.getElementById('numbers');
let display = document.getElementById('facdispaly');
let superscripts = ['⁰', '¹', '²', '³', '⁴', '⁵', '⁶', '⁷', '⁸', '⁹'];
function superscript(n) {
    if (n == 0)
        return '';
    if (n == 1)
        return 'x';
    return 'x' + String(n).split('').map(d => superscripts[Number(d)]).join('');
}
function getFactor(key) {
    let e = document.createElement('span');
    let factor = data[dropdown.value];
    let n;
    // e.innerText = data[dropdown.value].;
    switch (key) {
        case 'a1':
            n = factor.a1;
            break;
        case 'b1':
            n = factor.b1;
            break;
        case 'a2':
            n = factor.a2;
            break;
        case 'b2':
            n = factor.b2;
            break;
        default: return '';
    }
    e.innerText = String(Math.abs(n));
    if (n < 0)
        e.classList.add('hat');
    e.style.gridArea = key;
    return e;
}
for (const key in data) {
    let e = document.createElement('option');
    e.value = key;
    e.innerHTML;
    e.innerText = key;
    dropdown.appendChild(e);
}
function update() {
    var _a;
    let n = dropdown.value;
    let factor = data[dropdown.value];
    let conversion = document.createElement('div');
    let negFormat = data[n].format.map(c => {
        let e = document.createElement('span');
        e.innerText = String(c);
        if (c < 0)
            e.classList.add('hat');
        return e;
    });
    let algFormat = negFormat.map((c, i) => {
        let e = document.createElement('span');
        if (i != 0)
            e.innerText = c.classList.contains('hat') ? '' : '+';
        e.innerText += c.innerText;
        e.innerText += superscript(negFormat.length - i - 1);
        return e;
    });
    conversion.append(n, ' → ', ...algFormat);
    let crossFactor = document.createElement('div');
    crossFactor.classList.add('cross');
    crossFactor.append(getFactor('a1'), getFactor('b1'), getFactor('a2'), getFactor('b2'), document.createElement('div'));
    let text = document.createElement('span');
    text.dataset[langs.EN] = 'let x = 10';
    text.dataset[langs.ZH] = '设 x = 10';
    text.classList.add(multilang);
    text.innerText = (_a = text.dataset[document.body.lang]) !== null && _a !== void 0 ? _a : '';
    display.replaceChildren(text, conversion, crossFactor);
    display.innerHTML += `<div>(${factor.a1 == 1 ? '' : factor.a1 == -1 ? '-' : factor.a1}x ${factor.b1 < 0 ? '-' : '+'} ${Math.abs(factor.b1)})(${factor.a2 == 1 ? '' : factor.a2 == -1 ? '-' : factor.a2}x ${factor.b2 < 0 ? '-' : '+'} ${Math.abs(factor.b2)})</div>`;
    display.innerHTML += `<div>(${factor.a1}0 ${factor.b1 < 0 ? '-' : '+'} ${Math.abs(factor.b1)})(${factor.a2}0 ${factor.b2 < 0 ? '-' : '+'} ${Math.abs(factor.b2)})</div>`;
    display.innerHTML += `<div>${factor.a1 * 10 + factor.b1} × ${factor.a2 * 10 + factor.b2} = ${(factor.a1 * 10 + factor.b1) * (factor.a2 * 10 + factor.b2)}</div>`;
    if ((factor.a1 * 10 + factor.b1) * (factor.a2 * 10 + factor.b2) != factor.value)
        console.error(dropdown.value);
}
dropdown.onchange = update;
update();
//# sourceMappingURL=Factoring.js.map