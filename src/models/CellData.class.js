export class CellData {
    /**
     * @param {number} row
     * @param {number} col
     * @param {boolean} isChecked
     * @param {number} quantity
     * @param {boolean} isLoaded
     */
    constructor({
        row,
        col,
        isChecked = false,
        quantity = 0,
        isLoaded = false,
    }) {
        this.id = `row${row} col${col}`;
        this.col = col;
        this.row = row;
        this.isChecked = isChecked;
        this.quantity = quantity;
        this.isLoaded = isLoaded;
        this.isModified = false;
    }
}
