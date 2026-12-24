// override generated code in this file
import TableListWidgetGenerated from './tableListWidget.gb';
import type { ArcgisTableList } from '@arcgis/map-components/dist/components/arcgis-table-list';

export default class TableListWidgetWrapper extends TableListWidgetGenerated {

    constructor(widget: ArcgisTableList) {
        super(widget);
    }

}

export async function buildDotNetTableListWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetTableListWidgetGenerated } = await import('./tableListWidget.gb');
    return await buildDotNetTableListWidgetGenerated(jsObject, layerId, viewId);
}

export async function buildJsTableListWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsTableListWidgetGenerated } = await import('./tableListWidget.gb');
    return await buildJsTableListWidgetGenerated(dotNetObject, layerId, viewId);
}
