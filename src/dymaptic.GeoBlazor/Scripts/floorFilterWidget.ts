// override generated code in this file
import FloorFilterWidgetGenerated from './floorFilterWidget.gb';
import type { ArcgisFloorFilter } from '@arcgis/map-components/dist/components/arcgis-floor-filter';

export default class FloorFilterWidgetWrapper extends FloorFilterWidgetGenerated {

    constructor(widget: ArcgisFloorFilter) {
        super(widget);
    }
    
}

export async function buildJsFloorFilterWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsFloorFilterWidgetGenerated } = await import('./floorFilterWidget.gb');
    return await buildJsFloorFilterWidgetGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetFloorFilterWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetFloorFilterWidgetGenerated } = await import('./floorFilterWidget.gb');
    return await buildDotNetFloorFilterWidgetGenerated(jsObject, layerId, viewId);
}
