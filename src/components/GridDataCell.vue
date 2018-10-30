<template>
    <div class="d-flex cell">
        <div
            v-if="cell.isLoaded"
            class="form-group d-flex align-items-center w-100"
            :class="{
        disabled: cell.isChecked,
        loading: !cell.isLoaded,
      }"
        >
            <input
                type="checkbox"
                :checked="cell.isChecked"
            >
            <input
                class="border-0 flex-grow-1 w-0 quantity"
                type="number"
                :disabled="cell.isChecked"
                :value="cell.quantity"
                step="1"
            >
        </div>
    </div>
</template>

<script>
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
            /**
             * @returns {CellData}
             */
            cell() {
                return this.$store.getters.getCellData(`row${this.row} col${this.col}`) || {};
            }
        }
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
        }
    }

    .quantity {
        padding: 12px;
    }

    input:disabled {
        background-color: transparent;
    }
</style>
