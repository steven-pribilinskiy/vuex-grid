<template>
    <div id="app">

        <div class="d-flex">

            <h2 class="heading mb-1">
                Cloudbeds Grid
            </h2>

            <div class="d-flex flex-column">
                <div class="ml-auto">
                    <ThrottlingInput />
                </div>
                <div class="mt-auto">
                    <SaveButton />
                </div>
            </div>

        </div>

        <Sheet/>

    </div>
</template>

<script>
    import SaveButton from './components/SaveButton';
    import Sheet from './components/Sheet';
    import ThrottlingInput from './components/ThrottlingInput';

    export default {

        components: {
            SaveButton,
            Sheet,
            ThrottlingInput,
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
