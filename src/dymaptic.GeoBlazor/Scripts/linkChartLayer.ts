// override generated code in this file
import LinkChartLayerGenerated from './linkChartLayer.gb';
import type LinkChartLayer from '@arcgis/core/layers/LinkChartLayer';

export default class LinkChartLayerWrapper extends LinkChartLayerGenerated {

    constructor(layer: LinkChartLayer) {
        super(layer);
    }

}

export async function buildDotNetLinkChartLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetLinkChartLayerGenerated } = await import('./linkChartLayer.gb');
    return await buildDotNetLinkChartLayerGenerated(jsObject, layerId, viewId);
}

export async function buildJsLinkChartLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsLinkChartLayerGenerated } = await import('./linkChartLayer.gb');
    return await buildJsLinkChartLayerGenerated(dotNetObject, layerId, viewId);
}
