/**
 * Convert an integer or string to an array containing each digit where each digit is in the range [-9,9].
 * @param n the number to parse
 * @returns an array representing n
 */
export function numToArray(n) {
    let arr = Array.from(String(n), Number);
    if ((typeof (n) == 'string' && n.length > 0 && n.charAt(0) == '-') || (n < 0))
        return arr.map(v => -v);
    return arr;
}
/**
 * Parses a number
 * @param n the number to parse
 * @returns the representation of n where each digit is stored in an array
 */
export function parseNumber(n) {
    let matches = [...n.matchAll(/\d\^?/g)];
    return matches.map(v => parseDigit(v[0]));
}
/**
 * Parses a numerical digit with optional ^ to designate negatives.
 * @param n the digit to parse
 * @returns the numerical representation of n in the range [-9, 9]
 */
function parseDigit(n) {
    return Number(n[0]) * (n.length == 2 ? -1 : 1);
}
export function randDigit() {
    return Math.floor(Math.random() * 19 - 9);
}
export function randNumber(digits) {
    let n = [];
    for (let i = 0; i < digits; i++) {
        n.push(randDigit());
    }
    return n;
}
//# sourceMappingURL=Util.js.map