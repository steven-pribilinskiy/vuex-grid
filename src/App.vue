<template>
    <div id="app">

        <h2 class="heading mb-1">
            Cloudbeds Grid
        </h2>

        <Sheet/>

    </div>
</template>

<script>
    import Sheet from './components/Sheet';

    export default {

        components: {
            Sheet,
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
