// override generated code in this file
import LineOfSightWidgetGenerated from './lineOfSightWidget.gb';
import type { ArcgisLineOfSight } from '@arcgis/map-components/dist/components/arcgis-line-of-sight';

export default class LineOfSightWidgetWrapper extends LineOfSightWidgetGenerated {

    constructor(widget: ArcgisLineOfSight) {
        super(widget);
    }
    
}

export async function buildJsLineOfSightWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsLineOfSightWidgetGenerated } = await import('./lineOfSightWidget.gb');
    return await buildJsLineOfSightWidgetGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetLineOfSightWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetLineOfSightWidgetGenerated } = await import('./lineOfSightWidget.gb');
    return await buildDotNetLineOfSightWidgetGenerated(jsObject, layerId, viewId);
}
