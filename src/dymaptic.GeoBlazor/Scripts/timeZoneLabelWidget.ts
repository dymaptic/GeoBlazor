// override generated code in this file
import TimeZoneLabelWidgetGenerated from './timeZoneLabelWidget.gb';
import type { ArcgisTimeZoneLabel } from '@arcgis/map-components/dist/components/arcgis-time-zone-label';

export default class TimeZoneLabelWidgetWrapper extends TimeZoneLabelWidgetGenerated {

    constructor(widget: ArcgisTimeZoneLabel) {
        super(widget);
    }
    
}

export async function buildJsTimeZoneLabelWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsTimeZoneLabelWidgetGenerated } = await import('./timeZoneLabelWidget.gb');
    return await buildJsTimeZoneLabelWidgetGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetTimeZoneLabelWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetTimeZoneLabelWidgetGenerated } = await import('./timeZoneLabelWidget.gb');
    return await buildDotNetTimeZoneLabelWidgetGenerated(jsObject, layerId, viewId);
}
