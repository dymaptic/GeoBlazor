// override generated code in this file
import DirectionalPadWidgetGenerated from './directionalPadWidget.gb';
import type { ArcgisDirectionalPad } from '@arcgis/map-components/dist/components/arcgis-directional-pad';

export default class DirectionalPadWidgetWrapper extends DirectionalPadWidgetGenerated {

    constructor(widget: ArcgisDirectionalPad) {
        super(widget);
    }
    
}

export async function buildJsDirectionalPadWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsDirectionalPadWidgetGenerated } = await import('./directionalPadWidget.gb');
    return await buildJsDirectionalPadWidgetGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetDirectionalPadWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetDirectionalPadWidgetGenerated } = await import('./directionalPadWidget.gb');
    return await buildDotNetDirectionalPadWidgetGenerated(jsObject, layerId, viewId);
}
