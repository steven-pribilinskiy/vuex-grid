<template>
    <div
        v-if="visible"
        class="modal-backdrop"
        @click.self="$emit('close')"
    >
        <div class="modal-content">
            <button class="modal-close btn" @click="$emit('close')">&#x2715;</button>
            <div class="modal-body" v-html="renderedMarkdown"></div>
        </div>
    </div>
</template>

<script>
    import { marked } from 'marked';
    import readme from '../../README.md?raw';

    export default {
        props: {
            visible: {
                type: Boolean,
                default: false,
            },
        },

        computed: {
            renderedMarkdown() {
                return marked(readme);
            },
        },
    };
</script>

<style scoped lang="scss">
    .modal-backdrop {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
    }

    .modal-content {
        background: white;
        border-radius: 8px;
        padding: 24px;
        max-width: 720px;
        width: 90%;
        max-height: 80vh;
        overflow-y: auto;
        position: relative;
    }

    .modal-close {
        position: absolute;
        top: 12px;
        right: 12px;
        font-size: 18px;
        cursor: pointer;
        border: none;
        padding: 4px 8px;
    }

    .modal-body {
        line-height: 1.6;

        ::v-deep h1 {
            font-size: 1.5em;
            margin-top: 0;
        }

        ::v-deep h2 {
            font-size: 1.2em;
            border-bottom: 1px solid #eee;
            padding-bottom: 4px;
        }

        ::v-deep ul {
            padding-left: 20px;
        }

        ::v-deep li {
            margin-bottom: 4px;
        }

        ::v-deep a {
            color: #3b82f6;
        }

        ::v-deep code {
            background: #f3f4f6;
            padding: 2px 4px;
            border-radius: 3px;
            font-size: 0.9em;
        }

        ::v-deep hr {
            border: none;
            border-top: 1px solid #eee;
            margin: 16px 0;
        }

        ::v-deep strong {
            font-weight: 600;
        }
    }
</style>
