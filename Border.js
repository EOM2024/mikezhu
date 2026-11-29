export class Border {
    constructor(n) {
        if (!n)
            n = 0;
        this.top = !!(n & 1);
        this.right = !!(n & 2);
        this.bottom = !!(n & 4);
        this.left = !!(n & 8);
    }
    apply(e) {
        if (this.top)
            e.style.borderTop = Border.style;
        if (this.right)
            e.style.borderRight = Border.style;
        if (this.bottom)
            e.style.borderBottom = Border.style;
        if (this.left)
            e.style.borderLeft = Border.style;
    }
}
Border.NONE = new Border(0);
Border.TOP = new Border(1);
Border.RIGHT = new Border(2);
Border.BOTTOM = new Border(4);
Border.LEFT = new Border(8);
Border.ALL = new Border(15);
Border.HORIZONTAL = new Border(10);
Border.VERTICAL = new Border(5);
Border.style = "2px solid black";
//# sourceMappingURL=Border.js.map