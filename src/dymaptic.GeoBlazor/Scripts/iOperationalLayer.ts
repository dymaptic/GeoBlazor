import { buildDotNetIOperationalLayerGenerated } from './iOperationalLayer.gb';

export function buildDotNetIOperationalLayer(jsObject: any): any {
    return buildDotNetIOperationalLayerGenerated(jsObject);
}

export async function buildJsIOperationalLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIOperationalLayerGenerated } = await import('./iOperationalLayer.gb');
    return await buildJsIOperationalLayerGenerated(dotNetObject, layerId, viewId);
}
