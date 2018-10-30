<template>
    <div id="app">

        <div class="d-flex">

            <h2 class="heading mb-1">
                Cloudbeds Grid
            </h2>

            <div class="ml-auto">
                <span>Throttling: </span>
                <input
                    type="number"
                    v-model="appState.responseDelay"
                    style="width: 5em;"
                    step="100"
                    min="0"
                >
                ms
            </div>

        </div>

        <Sheet/>

    </div>
</template>

<script>
    import { appState } from '@/app-state';

    import Sheet from './components/Sheet';

    export default {

        components: {
            Sheet,
        },

        data() {
            return {
                appState,
            };
        },
    };
</script>

<style lang="scss">
    * {
        box-sizing: border-box;
    }

    body {
        margin: 0;
    }

    #app {
        display: grid;
        height: 100vh;
        grid-template-rows: auto 1fr;
        padding: 20px;
        color: #2c3e50;
        font-family: Helvetica, Arial, sans-serif;
    }
</style>
