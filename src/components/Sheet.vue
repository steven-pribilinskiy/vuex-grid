<template>
    <div
        class="grid-container"
        :style="gridContainerStyle"
    >
        <div class="ruler-cols-wrap">
            <div :style="{width: gridWidth}"></div>
            <GridData
                :style="rulerColsOffsetStyle"
                :cells="rulerColCells"
                :isRulerCell="true"
            />
        </div>

        <div class="ruler-rows-wrap">
            <div :style="{height: gridHeight}"></div>
            <GridData
                :style="rulerRowsOffsetStyle"
                :cells="rulerRowCells"
                :isRulerCell="true"
                :isVerticalRuler="true"
            />
        </div>

        <div
            class="grid-wrap"
            ref="grid"
        >
            <div :style="{width: gridWidth, height: gridHeight}"></div>
            <GridData
                :style="gridOffsetStyle"
                :cells="cells"
            />
        </div>

        <div
            class="grid-scroll-vertical"
            @scroll="onScroll"
            ref="gridScrollVertical"
        >
            <div :style="{height: gridHeight, width: '1px'}"></div>
        </div>
        <div
            class="grid-scroll-horizontal"
            @scroll="onScroll"
            ref="gridScrollHorizontal"
        >
            <div :style="{width: gridWidth, height: '1px'}"></div>
        </div>

        <div class="edge-cell edge-cell-tl"></div>
        <div class="edge-cell edge-cell-tr"></div>
        <div class="edge-cell edge-cell-br"></div>
        <div class="edge-cell edge-cell-bl"></div>

    </div>
</template>

<script>

    import { mapActions } from 'vuex';

    import {
        CELL_WIDTH,
        CELL_HEIGHT,
        GRID_MAX_COLUMNS,
        GRID_MAX_ROWS,
        OFFSCREEN_CELLS,
        RULER_ROWS_CELL_WIDTH,
        RULER_COLS_CELL_HEIGHT,
    } from '@/constants';

    import GridData from './GridData';

    export default {
        components: {
            GridData,
        },

        data() {
            return {
                cellHeight: CELL_HEIGHT,
                gridContainerStyle: {
                    gridTemplateColumns: `${RULER_ROWS_CELL_WIDTH}px 1fr 16px`,
                    gridTemplateRows: `${RULER_COLS_CELL_HEIGHT}px 1fr 16px`,
                },
                gridWidth: `${CELL_WIDTH * GRID_MAX_COLUMNS}px`,
                gridHeight: `${CELL_HEIGHT * GRID_MAX_ROWS}px`,

                scrollTop: 0,
                scrollLeft: 0,
                visibleWidth: 0,
                visibleHeight: 0,

                colFirst: 0,
                colLast: 0,
                rowFirst: 0,
                rowLast: 0,
            };
        },

        computed: {
            /**
             * Calculate offset in pixels for the main grid and the ruler grids
             */
            offsetCols() {
                return (this.colFirst - 1 - OFFSCREEN_CELLS) * CELL_WIDTH;
            },
            offsetRows() {
                return (this.rowFirst - 1 - OFFSCREEN_CELLS) * CELL_HEIGHT;
            },
            gridOffsetStyle() {
                return {
                    top: `-${this.scrollTop - this.offsetRows}px`,
                    left: `-${this.scrollLeft - this.offsetCols}px`,
                };
            },
            rulerColsOffsetStyle() {
                return {
                    left: `-${this.scrollLeft - this.offsetCols}px`,
                };
            },
            rulerRowsOffsetStyle() {
                return {
                    top: `-${this.scrollTop - this.offsetRows}px`,
                };
            },

            /**
             * Provide labels for rulers
             */
            rulerColCells() {
                const cells = [];

                for (let col = this.colFirst; col <= this.colLast; col++) {
                    cells.push({ col, row: 1 });
                }

                return cells;
            },

            rulerRowCells() {
                const cells = [];

                for (let row = this.rowFirst; row <= this.rowLast; row++) {
                    cells.push({ col: 1, row });
                }

                return cells;
            },

            /**
             * Provide grid data
             */
            cells() {
                const cellsList = [];

                for (let row = this.rowFirst; row <= this.rowLast; row++) {
                    for (let col = this.colFirst; col <= this.colLast; col++) {
                        cellsList.push({ row, col });
                    }
                }

                return cellsList;
            },
        },

        methods: {
            ...mapActions(['fetchGridData']),

            updateViewportData() {
                if (!this.visibleWidth) return;

                /**
                 * Calculate the number of completely and partially visible cells
                 */
                const visibleColsNum = Math.ceil(this.visibleWidth / CELL_WIDTH);
                const visibleRowsNum = Math.ceil(this.visibleHeight / CELL_HEIGHT);

                /**
                 * Calculate the area of cells that should be loaded
                 * This includes visible cells along with preloaded nearby offscreen cells
                 */
                this.colLast = Math.min(
                    GRID_MAX_COLUMNS,
                    Math.ceil(this.scrollLeft / CELL_WIDTH) + visibleColsNum + OFFSCREEN_CELLS
                );
                this.rowLast = Math.min(
                    GRID_MAX_ROWS,
                    Math.ceil(this.scrollTop / CELL_HEIGHT) + visibleRowsNum + OFFSCREEN_CELLS
                );

                this.colFirst = Math.max(
                    1,
                    Math.ceil(this.scrollLeft / CELL_WIDTH) - OFFSCREEN_CELLS
                );

                const trailingColCells = Math.max(
                    0,
                    this.colLast + OFFSCREEN_CELLS - GRID_MAX_COLUMNS
                );

                // Cutoff cells when scrolled to the end
                if (this.colFirst > OFFSCREEN_CELLS) {
                    this.colFirst += trailingColCells;
                }

                this.rowFirst = Math.max(
                    1,
                    Math.floor(this.scrollTop / CELL_HEIGHT) - OFFSCREEN_CELLS
                );

                const trailingRowCells = Math.max(
                    0,
                    this.rowLast + OFFSCREEN_CELLS - GRID_MAX_ROWS
                );

                if (this.rowFirst > OFFSCREEN_CELLS) {
                    this.rowFirst += trailingRowCells;
                }

                this.fetchGridData(this.cells);
            },

            onScroll() {
                // if (!this.$refs.gridScroll) return; // HMR issue
                this.scrollTop = this.$refs.gridScrollVertical.scrollTop;
                this.scrollLeft = this.$refs.gridScrollHorizontal.scrollLeft;
                this.updateViewportData();
            },

            onWindowResize() {
                // if (!this.$refs.gridScroll) return; // HMR issue
                this.visibleWidth = this.$refs.grid.clientWidth;
                this.visibleHeight = this.$refs.grid.clientHeight;
                this.updateViewportData();
            }
        },

        mounted() {
            this.onWindowResize();
            window.addEventListener('resize', () => this.onWindowResize());
        }
    };
</script>

<style lang="scss">
    * {
        box-sizing: border-box;
    }

    body {
        margin: 0;
    }

    .grid-container {
        display: grid;
        overflow: hidden;

        grid-template-areas: // @formatter:off
            'edge-tl     ruler-cols  edge-tr   '
            'ruler-rows  grid        scroller-y'
            'edge-bl     scroller-x  edge-br   '
        ; // @formatter:on
    }

    .edge-cell {
        background: #ddd;
    }

    .edge-cell-tl {
        grid-area: edge-tl;
    }

    .edge-cell-tr {
        grid-area: edge-tr;
    }

    .edge-cell-br {
        grid-area: edge-br;
    }

    .edge-cell-bl {
        grid-area: edge-bl;
    }

    .ruler-rows-wrap,
    .ruler-cols-wrap {
        position: relative;
        overflow: hidden;
    }

    .ruler-rows-wrap {
        grid-area: ruler-rows;
        border-left: 1px solid #ddd;
        border-right: 1px solid #ddd;
    }

    .ruler-cols-wrap {
        grid-area: ruler-cols;
        border-top: 1px solid #ddd;
        border-bottom: 1px solid #ddd;
    }

    .grid-wrap {
        position: relative;
        overflow: hidden;
    }

    .grid {
        grid-area: grid;
        position: absolute;
        left: 0;
        top: 0;

        > * {
            display: flex;
            align-items: center;
            justify-content: center;
        }
    }

    .grid-scroll-vertical {
        grid-area: scroller-y;
        overflow-y: auto;
    }

    .grid-scroll-horizontal {
        grid-area: scroller-x;
        overflow-x: auto;
    }
</style>
