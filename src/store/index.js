import Vue from 'vue';
import Vuex from 'vuex';

import gridModule from './modules/grid.module';

Vue.use(Vuex);

export default new Vuex.Store({
    strict: process ? process.env.NODE_ENV !== 'production' : true,

    modules: {
        grid: gridModule,
    },
});
