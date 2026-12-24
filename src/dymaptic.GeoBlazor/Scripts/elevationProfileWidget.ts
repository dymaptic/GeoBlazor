// override generated code in this file
import ElevationProfileWidgetGenerated from './elevationProfileWidget.gb';
import type { ArcgisElevationProfile } from '@arcgis/map-components/dist/components/arcgis-elevation-profile';

export default class ElevationProfileWidgetWrapper extends ElevationProfileWidgetGenerated {

    constructor(widget: ArcgisElevationProfile) {
        super(widget);
    }
    
}

export async function buildJsElevationProfileWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsElevationProfileWidgetGenerated } = await import('./elevationProfileWidget.gb');
    return await buildJsElevationProfileWidgetGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetElevationProfileWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetElevationProfileWidgetGenerated } = await import('./elevationProfileWidget.gb');
    return await buildDotNetElevationProfileWidgetGenerated(jsObject, layerId, viewId);
}
