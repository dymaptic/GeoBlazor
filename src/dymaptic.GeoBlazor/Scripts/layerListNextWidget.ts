// override generated code in this file
import LayerListNextWidgetGenerated from './layerListNextWidget.gb';
import type { ArcgisLayerListNext } from '@arcgis/map-components/dist/components/arcgis-layer-list-next';

export default class LayerListNextWidgetWrapper extends LayerListNextWidgetGenerated {

    constructor(widget: ArcgisLayerListNext) {
        super(widget);
    }

}

export async function buildDotNetLayerListNextWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetLayerListNextWidgetGenerated } = await import('./layerListNextWidget.gb');
    return await buildDotNetLayerListNextWidgetGenerated(jsObject, layerId, viewId);
}

export async function buildJsLayerListNextWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsLayerListNextWidgetGenerated } = await import('./layerListNextWidget.gb');
    return await buildJsLayerListNextWidgetGenerated(dotNetObject, layerId, viewId);
}
