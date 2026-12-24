// override generated code in this file
import DirectLineMeasurement3DWidgetGenerated from './directLineMeasurement3DWidget.gb';
import type { ArcgisDirectLineMeasurement3d } from '@arcgis/map-components/dist/components/arcgis-direct-line-measurement-3d';

export default class DirectLineMeasurement3DWidgetWrapper extends DirectLineMeasurement3DWidgetGenerated {

    constructor(widget: ArcgisDirectLineMeasurement3d) {
        super(widget);
    }
    
}

export async function buildJsDirectLineMeasurement3DWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsDirectLineMeasurement3DWidgetGenerated } = await import('./directLineMeasurement3DWidget.gb');
    return await buildJsDirectLineMeasurement3DWidgetGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetDirectLineMeasurement3DWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetDirectLineMeasurement3DWidgetGenerated } = await import('./directLineMeasurement3DWidget.gb');
    return await buildDotNetDirectLineMeasurement3DWidgetGenerated(jsObject, layerId, viewId);
}
