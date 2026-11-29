export const multilang = 'multilang';
export var langs;
(function (langs) {
    langs.EN = 'en';
    langs.ZH = 'zh';
})(langs || (langs = {}));
export function swap(lang) {
    var _a;
    document.body.lang = lang;
    let elements = document.getElementsByClassName(multilang);
    for (let i = 0; i < elements.length; i++) {
        let e = elements[i];
        e.innerText = (_a = e.dataset[lang]) !== null && _a !== void 0 ? _a : '';
    }
}
export function update(...elements) {
    let lang = document.body.lang;
    elements.forEach(e => {
        var _a;
        e.innerText = (_a = e.dataset[lang]) !== null && _a !== void 0 ? _a : '';
    });
}
const switcher = document.getElementById('lang');
switcher.dataset[langs.EN] = '中文';
switcher.dataset[langs.ZH] = 'EN';
switcher.classList.add(multilang);
switcher.onclick = function (event) {
    if (document.body.lang == langs.EN) {
        swap(langs.ZH);
    }
    else {
        swap(langs.EN);
    }
};
swap(langs.EN);
//# sourceMappingURL=Language.js.map