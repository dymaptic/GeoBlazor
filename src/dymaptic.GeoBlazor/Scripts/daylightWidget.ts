// override generated code in this file
import DaylightWidgetGenerated from './daylightWidget.gb';
import type { ArcgisDaylight } from '@arcgis/map-components/dist/components/arcgis-daylight';

export default class DaylightWidgetWrapper extends DaylightWidgetGenerated {

    constructor(widget: ArcgisDaylight) {
        super(widget);
    }
    
}

export async function buildJsDaylightWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsDaylightWidgetGenerated } = await import('./daylightWidget.gb');
    return await buildJsDaylightWidgetGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetDaylightWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetDaylightWidgetGenerated } = await import('./daylightWidget.gb');
    return await buildDotNetDaylightWidgetGenerated(jsObject, layerId, viewId);
}
