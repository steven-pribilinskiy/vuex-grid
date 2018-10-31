import _ from 'lodash';

import { CellData } from '@/models/CellData.class';
import fetchData from '@/services/fetch-grid-data.service';

const gridDataCache = {};
const gridDataCacheSaved = {};
const modifiedCellIds = new Set();

export default {

    getters: {
        getCellData: state => cellId => state.gridData[cellId],
    },

    state: {
        /** @type {Object.<string, CellData>} */
        gridData: {},

        hasModifiedCells: false,
    },

    mutations: {
        /**
         * @param {Object} state
         * @param {Object.<string, CellData>} gridData
         */
        setGridData: (state, gridData) => {

            state.gridData = gridData;
        },

        setResponseDelay: (state, value) => state.responseDelay = value,

        /**
         * @param {Object} state
         * @param {Object} cellId
         * @param {Object} cellData
         */
        applyCellData: (state, { cellId, cellData }) => {

            gridDataCache[cellId] = { ...gridDataCache[cellId], ...cellData };
            state.gridData[cellId] = { ...state.gridData[cellId], ...cellData };

            // Detect whether cell's data is modified
            const isModified = !_.isEqual(gridDataCache[cellId], gridDataCacheSaved[cellId]);

            state.gridData[cellId].isModified = isModified;

            modifiedCellIds[isModified ? 'add' : 'delete'](cellId);

            state.hasModifiedCells = !!modifiedCellIds.size;
        },

        /**
         * @param {Object} state
         * @param {Object.<string, CellData>} gridData
         */
        applyGridData: (state, gridData) => {

            const gridDataForCache = JSON.parse(JSON.stringify(gridData));

            Object.assign(gridDataCache, gridDataForCache);
            Object.assign(gridDataCacheSaved, gridDataForCache);

            state.gridData = {
                ...state.gridData,
                ...gridData,
            };
        },

        /**
         * Reset modified data state
         *
         * @param {Object} state
         */
        resetModifiedState: state => {

            modifiedCellIds.forEach(cellId => {

                gridDataCache[cellId].isModified = false;

                if (state.gridData[cellId]) {
                    state.gridData[cellId].isModified = false;
                }
            });

            Object.assign(gridDataCacheSaved, gridDataCache);
            state.hasModifiedCells = false;
        }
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

        async saveGridData({ commit }) {

            console.log('Modified cells:');

            modifiedCellIds.forEach(cellId => {
                console.log(gridDataCache[cellId]);
            });

            commit('resetModifiedState');
        },
    },
};
