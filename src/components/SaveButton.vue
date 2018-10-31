<template>

    <button
        v-show="hasModifiedCells"
        class="btn btn-primary"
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
    };

</script>

<style scoped>

    button {
        transition: 0.2s;
    }

</style>
