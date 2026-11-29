export class Attributes extends Array {
    constructor(attributes = []) {
        super(...attributes);
    }
    apply(e) {
        this.forEach(a => a.apply(e));
        return e;
    }
}
//# sourceMappingURL=Attribute.js.map