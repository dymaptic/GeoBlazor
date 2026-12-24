import { buildDotNetDynamicDataLayerGenerated } from './dynamicDataLayer.gb';
export function buildDotNetDynamicDataLayer(jsObject: any): any {
    return buildDotNetDynamicDataLayerGenerated(jsObject);
}

export async function buildJsDynamicDataLayer(dotNetObject: any, viewId: string | null): Promise<any> {
    const { buildJsDynamicDataLayerGenerated } = await import('./dynamicDataLayer.gb');
    return await buildJsDynamicDataLayerGenerated(dotNetObject, viewId);
}
