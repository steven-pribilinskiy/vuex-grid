<template>
    <div id="app">

        <div class="d-flex">

            <h2 class="heading mb-1">
                Cloudbeds Grid
                <button class="btn requirements-btn" @click="showRequirements = true">Requirements</button>
                <span class="datestamp">October 2018 ({{ yearsAgo }} years ago)</span>
            </h2>

            <div class="d-flex flex-column ml-auto">
                <ThrottlingInput />
                <div class="ml-auto mt-auto mb-1">
                    <SaveButton />
                </div>
            </div>

        </div>

        <RequirementsModal :visible="showRequirements" @close="showRequirements = false" />

        <Sheet/>

    </div>
</template>

<script>
    import RequirementsModal from './components/RequirementsModal';
    import SaveButton from './components/SaveButton';
    import Sheet from './components/Sheet';
    import ThrottlingInput from './components/ThrottlingInput';

    export default {

        components: {
            RequirementsModal,
            SaveButton,
            Sheet,
            ThrottlingInput,
        },

        data() {
            return {
                showRequirements: false,
            };
        },

        computed: {
            yearsAgo() {
                return new Date().getFullYear() - 2018;
            },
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

    .datestamp {
        font-size: 0.4em;
        font-weight: normal;
        color: #999;
        vertical-align: middle;
        margin-left: 8px;
    }

    .requirements-btn {
        font-size: 0.5em;
        vertical-align: middle;
        margin-left: 12px;
        cursor: pointer;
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
