import Vue from 'vue';
import App from './App';
import store from './store';

import '@/styles/main.scss';

Vue.config.productionTip = false;

new Vue({
  el: '#app',
  components: {
    App,
  },
  template: '<App/>',
  store,
});
