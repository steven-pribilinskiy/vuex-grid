<template>
    <div class="d-flex cell">
        <div
            v-show="cell.isLoaded"
            class="form-group d-flex align-items-center w-100"
            :class="{
                disabled: cell.isChecked,
                loading: !cell.isLoaded,
                modified: cell.isModified
            }"
        >
            <input
                type="checkbox"
                :checked="cell.isChecked"
                @change="updateChecked"
            >
            <input
                class="border-0 flex-grow-1 w-0 quantity"
                type="number"
                :disabled="cell.isChecked"
                :value="cell.quantity"
                step="1"
                @input="updateQuantity"
            >
        </div>
    </div>
</template>

<script>
    import { mapGetters, mapMutations } from 'vuex';

    import { transformCellToId } from '@/services/cell-id.transformer';

    export default {

        props: {
            col: {
                type: Number,
            },
            row: {
                type: Number,
            }
        },

        computed: {

            ...mapGetters([
                'getCellData',
            ]),

            cellId() {
                return transformCellToId(this.row, this.col);
            },

            /** @returns {CellData} */
            cell() {
                return this.getCellData(this.cellId) || {};
            },
        },

        methods: {

            ...mapMutations([
                'applyCellData',
            ]),

            updateChecked(event) {
                this.applyCellData({
                    cellId: this.cellId,
                    cellData: { isChecked: event.target.checked },
                });
            },

            updateQuantity(event) {
                this.applyCellData({
                    cellId: this.cellId,
                    cellData: { quantity: event.target.value },
                });
            },
        },
    };
</script>

<style scoped lang="scss">
    .form-group {
        transition: 0.1s;

        &.disabled {
            background: #eaeae3;
        }

        &.loading {
            opacity: 0;
            transition: 0s;
        }
    }

    .quantity {
        padding: 12px;
    }

    input:disabled {
        background-color: transparent;
    }
</style>
