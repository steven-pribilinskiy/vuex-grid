<template>

    <div>
        <span>Throttling: </span>
        <input
            type="number"
            v-model.number="responseDelay"
            style="width: 5em;"
            step="100"
            min="0"
        >
        ms
    </div>


</template>

<script>

    export default {

        computed: {

            responseDelay: {
                get() {
                    return this.$store.state.responseDelay;
                },
                set(value) {
                    this.$store.commit('setResponseDelay', value);
                }
            }
        },
    };

</script>
