import { CellData } from '@/models/CellData.class';
import fetchData from '@/services/fetch-grid-data.service';

const gridDataCache = {};

export default {

    state: {
        /** @type {Object.<string, CellData>} */
        gridData: {},
    },

    getters: {
        getCellData: state => cellId => state.gridData[cellId],
    },

    mutations: {
        /**
         * @param {Object} state
         * @param {Object.<string, CellData>} gridData
         */
        setGridData: (state, gridData) => {

            state.gridData = gridData;
        },

        /**
         * @param {Object} state
         * @param {Object.<string, CellData>} gridData
         */
        applyGridData: (state, gridData) => {

            Object.assign(gridDataCache, gridData);

            state.gridData = {
                ...state.gridData,
                ...gridData,
            };
        },
    },


    actions: {
        /**
         * @param {Object} state
         * @param {CellDataQueryParams[]} query
         */
        async fetchGridData({ commit }, query) {

            const queryForFetch = [];
            const gridData = {};

            // Return data that is already fetched and fill the rest with placeholders
            query.forEach(({ row, col }) => {

                const cellId = `row${row} col${col}`;
                const existingData = gridDataCache[cellId];

                if (existingData) {
                    gridData[cellId] = existingData;
                } else {
                    gridData[cellId] = new CellData({ row, col });
                    queryForFetch.push({ row, col });
                }
            });

            commit('setGridData', gridData);

            const { data: fetchedData } = await fetchData(queryForFetch);

            commit('applyGridData', fetchedData);
        },
    },
};
