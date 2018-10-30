import { appState } from '@/app-state';
import { CellData } from '@/models/CellData.class';

/**
 * @typedef {Object} CellDataQueryParams Params needed to fetch cell data
 * @property {number} row
 * @property {number} col
 */

/**
 * Fetch data for specified grid cells from a mocked server
 *
 * @param {CellDataQueryParams[]} cellsQuery
 * @return {CellData[]}
 */
export default async function fetchGridData(cellsQuery) {

    // Delayed server response
    await new Promise(resolve => setTimeout(resolve, appState.responseDelay));

    const gridData = {};

    cellsQuery.forEach(cellQuery => {

        const cell = new CellData({
            row: cellQuery.row,
            col: cellQuery.col,

            // Assign some fake data
            isChecked: !!Math.round(Math.random()),
            quantity: Math.round(Math.random() * 10000),

            isLoaded: true,
        });

        gridData[cell.id] = cell;
    });

    return {
        data: gridData,
    };
}
