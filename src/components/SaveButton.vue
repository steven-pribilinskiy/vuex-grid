<template>

    <button
        v-show="hasModifiedCells"
        class="btn btn-primary"
        @click="save"
    >
        Save
    </button>

</template>

<script>

    export default {

        computed: {

            hasModifiedCells() {
                return this.$store.state.grid.hasModifiedCells;
            },
        },

        methods: {

            save() {
                this.$store.dispatch('saveGridData');
            },
        }
    };

</script>

<style scoped>

    button {
        transition: 0.2s;
    }

</style>
