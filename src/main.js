import Vue from 'vue';

import '@/styles/main.scss';

import App from './App';
import store from './store';

Vue.config.productionTip = false;

new Vue({
    el: '#app',
    components: {
        App,
    },
    template: '<App/>',
    store,
});
