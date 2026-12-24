import { buildDotNetISelectableLayerSourceUnionGenerated } from './iSelectableLayerSourceUnion.gb';
export function buildDotNetISelectableLayerSourceUnion(jsObject: any): any {
    return buildDotNetISelectableLayerSourceUnionGenerated(jsObject);
}

export async function buildJsISelectableLayerSourceUnion(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsISelectableLayerSourceUnionGenerated } = await import('./iSelectableLayerSourceUnion.gb');
    return await buildJsISelectableLayerSourceUnionGenerated(dotNetObject, layerId, viewId);
}
