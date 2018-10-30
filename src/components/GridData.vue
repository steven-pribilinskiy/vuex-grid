<template>
    <div
        class="grid"
        ref="grid"
        :style="gridStyle"
    >
        <template v-if="isRulerCell">
            <div
                v-for="(cell, index) in cells"
                :key="index"
            >
                {{ isVerticalRuler ? cell.row : cell.col }}
            </div>
        </template>
        <template v-else>
            <GridDataCell
                v-for="(cell, index) in cells"
                :key="index"
                :col="cell.col"
                :row="cell.row"
                :data-id="`row${cell.row} col${cell.col}`"
            />
        </template>
    </div>
</template>

<script>
    import { CELL_WIDTH, CELL_HEIGHT, RULER_ROWS_CELL_WIDTH, RULER_COLS_CELL_HEIGHT } from '@/constants';

    import GridDataCell from './GridDataCell';

    export default {
        components: {
            GridDataCell,
        },

        props: {
            /** @type {Array} */
            cells: {
                type: Array,
            },

            isRulerCell: {
                type: Boolean,
                default: false,
            },

            isVerticalRuler: {
                type: Boolean,
                default: false,
            },
        },

        computed: {
            colsNum() {
                return this.cells.length
                    ? this.cells[this.cells.length - 1].col - this.cells[0].col + 1
                    : 0
                    ;
            },

            rowsNum() {
                return this.cells.length
                    ? this.cells[this.cells.length - 1].row - this.cells[0].row + 1
                    : 0;
            },

            gridStyle() {
                const cellWidth = this.isVerticalRuler ? RULER_ROWS_CELL_WIDTH : CELL_WIDTH;
                const cellHeight = this.isHorizontalRuler ? RULER_COLS_CELL_HEIGHT : CELL_HEIGHT;

                return {
                    gridTemplateColumns: `repeat(${this.colsNum}, ${cellWidth}px)`,
                    gridTemplateRows: `repeat(${this.rowsNum}, ${cellHeight}px)`,
                };
            },
        },

        data() {
            return {
                isHorizontalRuler: this.isRulerCell && !this.isVerticalRuler,
            };
        },
    };
</script>

<style lang="scss" scoped>
    .grid {
        display: grid;
        grid-gap: 1px;
        text-align: center;

        > * {
            box-shadow: 0 0 0 1px #ddd;
        }
    }
</style>
