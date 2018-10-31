<template>

    <button v-if="hasModifiedCells">
        Save
    </button>

</template>

<script>

    export default {

        computed: {

            hasModifiedCells() {
                return this.$store.state.hasModifiedCells;
            },
        },
    };

</script>
