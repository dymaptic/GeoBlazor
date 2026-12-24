// override generated code in this file
import TableListItemPanelWidgetGenerated from './tableListItemPanelWidget.gb';
import type TableListListItemPanel from '@arcgis/core/widgets/TableList/ListItemPanel';
export default class TableListItemPanelWidgetWrapper extends TableListItemPanelWidgetGenerated {

    constructor(widget: TableListListItemPanel) {
        super(widget);
    }
    
}

export async function buildJsTableListItemPanelWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsTableListItemPanelWidgetGenerated } = await import('./tableListItemPanelWidget.gb');
    return await buildJsTableListItemPanelWidgetGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetTableListItemPanelWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetTableListItemPanelWidgetGenerated } = await import('./tableListItemPanelWidget.gb');
    return await buildDotNetTableListItemPanelWidgetGenerated(jsObject, layerId, viewId);
}
