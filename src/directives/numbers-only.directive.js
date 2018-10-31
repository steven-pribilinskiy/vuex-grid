import Vue from 'vue';

export const NumbersOnly = () => {

    Vue.directive('numbersonly', (el, binding) => {
        if (!/[\d\.]+/i.test(el.value)) {
            let newValue = el.value.replace(/[a-zA-Z]+/gi, '');
            el.value = newValue;
            binding.value = el.value;
        }
    });
};
