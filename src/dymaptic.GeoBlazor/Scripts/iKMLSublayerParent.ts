import { buildDotNetIKMLSublayerParentGenerated } from './iKMLSublayerParent.gb';
export function buildDotNetIKMLSublayerParent(jsObject: any): any {
    return buildDotNetIKMLSublayerParentGenerated(jsObject);
}

export async function buildJsIKMLSublayerParent(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIKMLSublayerParentGenerated } = await import('./iKMLSublayerParent.gb');
    return await buildJsIKMLSublayerParentGenerated(dotNetObject, layerId, viewId);
}
