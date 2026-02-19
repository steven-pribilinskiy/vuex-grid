<template>
    <div id="app">

        <div class="d-flex">

            <h2 class="heading mb-1">
                Cloudbeds Grid
                <button class="btn requirements-btn" @click="showRequirements = true">Requirements</button>
                <span class="datestamp">October 2018 <i>({{ timeAgo }})</i></span>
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
            timeAgo() {
                const now = new Date();
                const created = new Date(2018, 9); // October 2018
                let years = now.getFullYear() - created.getFullYear();
                let months = now.getMonth() - created.getMonth();
                if (months < 0) {
                    years--;
                    months += 12;
                }
                const parts = [];
                if (years) parts.push(`${years} year${years !== 1 ? 's' : ''}`);
                if (months) parts.push(`${months} month${months !== 1 ? 's' : ''}`);
                return parts.join(', ') + ' ago';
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
        font-size: 0.55em;
        font-weight: normal;
        color: #999;
        vertical-align: middle;
        margin-left: 8px;
    }

    .requirements-btn {
        font-size: 0.6em;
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
