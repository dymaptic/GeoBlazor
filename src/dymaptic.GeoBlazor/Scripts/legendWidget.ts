// override generated code in this file
import type { ArcgisLegend } from '@arcgis/map-components/dist/components/arcgis-legend';
import LegendWidgetGenerated from './legendWidget.gb';

export default class LegendWidgetWrapper extends LegendWidgetGenerated {

    constructor(widget: ArcgisLegend) {
        super(widget);
    }

}

export async function buildJsLegendWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildJsLegendWidgetGenerated} = await import('./legendWidget.gb');
    return await buildJsLegendWidgetGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetLegendWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildDotNetLegendWidgetGenerated} = await import('./legendWidget.gb');
    return await buildDotNetLegendWidgetGenerated(jsObject, layerId, viewId);
}
