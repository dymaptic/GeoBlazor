import { buildDotNetIElevationLayerUnionGenerated } from './iElevationLayerUnion.gb';

export function buildDotNetIElevationLayerUnion(jsObject: any): any {
    return buildDotNetIElevationLayerUnionGenerated(jsObject);
}

export async function buildJsIElevationLayerUnion(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIElevationLayerUnionGenerated } = await import('./iElevationLayerUnion.gb');
    return await buildJsIElevationLayerUnionGenerated(dotNetObject, layerId, viewId);
}
