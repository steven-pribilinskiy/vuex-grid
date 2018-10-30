import { CellData } from '@/models/CellData.class';
import fetchData from '@/services/fetch-grid-data.service';

export default {
  state: {
    /** @type {Cell[]} */
    gridData: {},
  },

  getters: {
    getCellData: state => cellId => {
      return state.gridData[cellId];
    },
  },

  mutations: {
    /**
     * @param {Cell[]} cell
     */
    setGridData: (state, cells) => {
      const gridDataToApply = {};

      // Convert array to object
      cells.forEach(cell => (gridDataToApply[cell.id] = cell));

      state.gridData = {
        ...state.gridData,
        ...gridDataToApply,
      };
    },
  },

  actions: {
    /**
     * @param {Object} state
     * @param {CellDataQueryParams[]} query
     */
    async fetchGridData({ state, getters, commit }, query) {
      const queryFetch = [];
      const emptyData = [];

      // Return data that is already fetched and fill the rest with placeholders
      query.forEach(({ row, col }) => {
        const existingData = state.gridData[`row${row} col${col}`];

        if (!existingData) {
          emptyData.push(new CellData({ row, col }));
          queryFetch.push({ row, col });
        }
      });

      commit('setGridData', emptyData);

      const { data: fetchedData } = await fetchData(queryFetch);

      commit('setGridData', fetchedData);
    },
  },
};
