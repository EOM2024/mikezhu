import { Border } from "./attributes/Border.js";
import { Character } from "./components/Character.js";
import { Digit } from "./components/Digit.js";
import { Cell, Row, Table } from "./components/Table.js";
import { numToArray } from "./Util.js";
/**
 * Adds numbers at location (x, y) where (0,0) is the top left corner. The numbers are aligned such that the 1s place of the ith number is at position (x, y+i).
 * @param numbers the numbers to add
 * @param x the x coordinate to add to
 * @param y the y coordinate to add to
 * @param table the table to modify and return by reference
 * @param expand whether to show all work or just the result
 * @returns  table
 */
function add_multiple(numbers, x, y, table, expand) {
    if (!table)
        table = new Table();
    if (!numbers)
        return table;
    if (!x)
        x = 0;
    if (!y)
        y = 0;
    console.debug("add_multiple:");
    console.debug(numbers);
    let len = 0;
    let offsets = [];
    numbers.forEach((n, i) => {
        len = Math.max(len, n.length);
        if (!table[y + i])
            table[y + i] = new Row();
    });
    // x = Math.max(x, len);
    // TODO: negative indices
    let newNumbers = [];
    for (let i = 0; i < len; i++) {
        let sum = 0;
        // let color = colors[i % colors.length]!;
        numbers.forEach((n, j) => {
            if (!offsets[j])
                offsets[j] = x - n.length + 1;
            let ni = n.length - i - 1;
            if (i < n.length && !Number.isNaN(n[ni])) {
                table[y + j][offsets[j] + ni] = new Cell(new Digit(n[ni]));
                sum += n[ni];
            }
            else
                table[y + j][offsets[j] + ni] = new Cell(new Character(''));
        });
        let sumArr = numToArray(sum);
        sumArr.push(...Array(i).fill(NaN));
        newNumbers.push(sumArr);
        console.debug(sumArr);
    }
    if (numbers.length > 1) {
        table[y + numbers.length - 1][x - len] = new Cell(new Character('+'));
        for (let i = 0; i <= len; i++)
            table[y + numbers.length - 1][x - i].attributes.push(Border.BOTTOM);
        if (expand)
            // newNumbers.forEach((n, i) => {
            //   let color = colors[i % colors.length]
            // });
            add_multiple(newNumbers, x, y + numbers.length, table);
        else {
            let sum = [];
            console.debug("numbers:");
            console.debug(newNumbers);
            newNumbers.forEach(number => {
                for (let i = 0; i < number.length; i++) {
                    if (!sum[i])
                        sum[i] = 0;
                    if (number[number.length - i - 1]) {
                        sum[i] += number[number.length - i - 1];
                        console.debug(`sum[${i}]: ${sum[i]}`);
                        if (-10 <= sum[i] || sum[i] >= 10) {
                            if (!sum[i + 1])
                                sum[i + 1] = 0;
                            sum[i + 1] += Math.trunc(sum[i] / 10);
                            sum[i] = sum[i] % 10;
                        }
                    }
                    // console.debug(number, i, sum[i], number[number.length - i - 1])
                }
                // number.forEach((n, i) => sum[i])
                // sum += number.reduce((prev, n) => prev * 10 + (Number.isNaN(n) ? 0 : n), 0)
                console.debug(`sum: ${sum}`);
            });
            add_multiple([sum.reverse()], x, y + numbers.length, table);
        }
    }
    return table;
}
export function add(a, b, x, y, table, expand) {
    return add_multiple([a, b], x, y, table, expand);
}
/**
 * Subtracts two numbers at location (x, y) where (0,0) is the top left corner. The numbers are aligned such that the 1s place of the ith number is at position (x, y+i).
 * @param a the number to subtract from
 * @param b the number to subtract
 * @param x the x coordinate to add to
 * @param y the y coordinate to add to
 * @param table the table to modify and return by reference
 * @param expand whether to show all work or just the result
 * @returns table
 */
export function sub(a, b, x, y, table, expand) {
    if (!table)
        table = new Table();
    if (!a || !b)
        return table;
    if (!x)
        x = 0;
    if (!y)
        y = 0;
    console.debug(`sub: ${a} - ${b}`);
    let len = Math.max(a.length, b.length);
    let aoffset = x - a.length + 1;
    let boffset = x - b.length + 1;
    if (!table[y])
        table[y] = new Row();
    if (!table[y + 1])
        table[y + 1] = new Row();
    // x = Math.max(x, len);
    // TODO: negative indices
    let newNumbers = [];
    for (let i = 0; i < len; i++) {
        let dif = 0;
        // let color = colors[i % colors.length]!;
        let ai = a.length - i - 1;
        let bi = b.length - i - 1;
        if (i < a.length && !Number.isNaN(a[ai])) {
            table[y][aoffset + ai] = new Cell(new Digit(a[ai]));
            dif += a[ai];
        }
        else
            table[y][aoffset + ai] = new Cell(new Character(''));
        if (i < b.length && !Number.isNaN(b[bi])) {
            table[y + 1][boffset + bi] = new Cell(new Digit(b[bi]));
            dif -= b[bi];
        }
        else
            table[y + 1][boffset + bi] = new Cell(new Character(''));
        let difArr = numToArray(dif);
        difArr.push(...Array(i).fill(NaN));
        newNumbers.push(difArr);
        console.debug(difArr);
    }
    table[y + 1][x - len] = new Cell(new Character('-'));
    for (let i = 0; i <= len; i++)
        table[y + 1][x - i].attributes.push(Border.BOTTOM);
    if (expand)
        // newNumbers.forEach((n, i) => {
        //   let color = colors[i % colors.length]
        // });
        add_multiple(newNumbers, x, y + 2, table);
    else {
        let sum = [];
        console.debug("numbers:");
        console.debug(newNumbers);
        newNumbers.forEach(number => {
            for (let i = 0; i < number.length; i++) {
                if (!sum[i])
                    sum[i] = 0;
                if (number[number.length - i - 1]) {
                    sum[i] += number[number.length - i - 1];
                    console.debug(`sum[${i}]: ${sum[i]}`);
                    if (-10 <= sum[i] || sum[i] >= 10) {
                        if (!sum[i + 1])
                            sum[i + 1] = 0;
                        sum[i + 1] += Math.trunc(sum[i] / 10);
                        sum[i] = sum[i] % 10;
                    }
                }
                // console.debug(number, i, sum[i], number[number.length - i - 1])
            }
            // number.forEach((n, i) => sum[i])
            // sum += number.reduce((prev, n) => prev * 10 + (Number.isNaN(n) ? 0 : n), 0)
            console.debug(`sum: ${sum}`);
        });
        add_multiple([sum.reverse()], x, y + 2, table);
    }
    return table;
}
/**
 * Adds two numbers at location (x, y) where (0,0) is the top left corner. The numbers are aligned such that the 1s place of the ith number is at position (x, y+i).
 * @param a the first number to add
 * @param b the second number to add
 * @param x the x coordinate to add to
 * @param y the y coordinate to add to
 * @param table the table to modify and return by reference
 * @param expand whether to show all work or just the result
 * @returns table
 */
export function mul(a, b, x, y, table, expand) {
    if (!table)
        table = new Table();
    if (!x)
        x = 0;
    if (!y)
        y = 0;
    let len = Math.max(a.length, b.length);
    let aoffset = x - a.length + 1;
    let boffset = x - b.length + 1;
    if (!table[y])
        table[y] = new Row();
    if (!table[y + 1])
        table[y + 1] = new Row();
    console.debug(`multiplying ${a} and ${b}`);
    // x = Math.max(x, len);
    // TODO: negative indices
    let newNumbers = [];
    for (let i = 0; i < len; i++) {
        let ai = a.length - i - 1;
        let bi = b.length - i - 1;
        if (i < a.length && !Number.isNaN(a[ai])) {
            table[y][aoffset + ai] = new Cell(new Digit(a[ai]));
        }
        else
            table[y][aoffset + ai] = new Cell(new Character(''));
        if (i < b.length && !Number.isNaN(b[bi])) {
            for (let j = a.length - 1; j >= 0; j--) {
                let prod = numToArray(a[j] * b[bi]);
                prod.push(...Array(i - j + a.length - 1).fill(NaN));
                newNumbers.push(prod);
                console.debug(`a[${j}](${a[j]}) * b[${bi}](${b[bi]}) = ${prod}`);
            }
            table[y + 1][boffset + bi] = new Cell(new Digit(b[bi]));
        }
        else
            table[y + 1][boffset + bi] = new Cell(new Character(''));
    }
    table[y + 1][x - len] = new Cell(new Character('x'));
    // table.display(document.getElementById('display')!)
    for (let i = 0; i <= len; i++) {
        table[y + 1][x - i].attributes.push(Border.BOTTOM);
    }
    if (expand)
        add_multiple(newNumbers, x, y + 2, table);
    else {
        let prod = [];
        console.debug(newNumbers);
        newNumbers.forEach(number => {
            for (let i = 0; i < number.length; i++) {
                if (!prod[i])
                    prod[i] = 1;
                if (number[number.length - i - 1])
                    prod[i] += number[number.length - i - 1];
                console.debug(number, i, prod[i], number[number.length - i - 1]);
            }
            // number.forEach((n, i) => sum[i])
            // sum += number.reduce((prev, n) => prev * 10 + (Number.isNaN(n) ? 0 : n), 0)
        });
        add_multiple([prod.reverse()], x, y + 2, table);
    }
    return table;
}
//# sourceMappingURL=Math.js.map