// override generated code in this file
import CoordinateConversionNextWidgetGenerated from './coordinateConversionNextWidget.gb';
import type { ArcgisCoordinateConversionNext } from '@arcgis/map-components/dist/components/arcgis-coordinate-conversion-next';

export default class CoordinateConversionNextWidgetWrapper extends CoordinateConversionNextWidgetGenerated {

    constructor(widget: ArcgisCoordinateConversionNext) {
        super(widget);
    }

}

export async function buildDotNetCoordinateConversionNextWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetCoordinateConversionNextWidgetGenerated } = await import('./coordinateConversionNextWidget.gb');
    return await buildDotNetCoordinateConversionNextWidgetGenerated(jsObject, layerId, viewId);
}

export async function buildJsCoordinateConversionNextWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsCoordinateConversionNextWidgetGenerated } = await import('./coordinateConversionNextWidget.gb');
    return await buildJsCoordinateConversionNextWidgetGenerated(dotNetObject, layerId, viewId);
}
