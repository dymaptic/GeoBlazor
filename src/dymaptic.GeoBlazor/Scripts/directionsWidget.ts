// override generated code in this file
import DirectionsWidgetGenerated from './directionsWidget.gb';
import type { ArcgisDirections } from '@arcgis/map-components/dist/components/arcgis-directions';

export default class DirectionsWidgetWrapper extends DirectionsWidgetGenerated {

    constructor(widget: ArcgisDirections) {
        super(widget);
    }
    
}

export async function buildJsDirectionsWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsDirectionsWidgetGenerated } = await import('./directionsWidget.gb');
    return await buildJsDirectionsWidgetGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetDirectionsWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetDirectionsWidgetGenerated } = await import('./directionsWidget.gb');
    return await buildDotNetDirectionsWidgetGenerated(jsObject, layerId, viewId);
}
