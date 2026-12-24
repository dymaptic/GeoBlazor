// override generated code in this file
import type { ArcgisCompass } from '@arcgis/map-components/dist/components/arcgis-compass';
import CompassWidgetGenerated from './compassWidget.gb';

export default class CompassWidgetWrapper extends CompassWidgetGenerated {

    constructor(widget: ArcgisCompass) {
        super(widget);
    }

}

export async function buildJsCompassWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildJsCompassWidgetGenerated} = await import('./compassWidget.gb');
    return await buildJsCompassWidgetGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetCompassWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildDotNetCompassWidgetGenerated} = await import('./compassWidget.gb');
    return await buildDotNetCompassWidgetGenerated(jsObject, layerId, viewId);
}
