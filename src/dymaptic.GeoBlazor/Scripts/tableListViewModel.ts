// override generated code in this file
import TableListViewModelGenerated from './tableListViewModel.gb';
import type TableListViewModel from '@arcgis/core/widgets/TableList/TableListViewModel';

export default class TableListViewModelWrapper extends TableListViewModelGenerated {

    constructor(component: TableListViewModel) {
        super(component);
    }

}

export async function buildDotNetTableListViewModel(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetTableListViewModelGenerated } = await import('./tableListViewModel.gb');
    return await buildDotNetTableListViewModelGenerated(jsObject, layerId, viewId);
}

export async function buildJsTableListViewModel(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsTableListViewModelGenerated } = await import('./tableListViewModel.gb');
    return await buildJsTableListViewModelGenerated(dotNetObject, layerId, viewId);
}
