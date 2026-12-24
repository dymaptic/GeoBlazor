import { buildDotNetIWMSSublayerParentGenerated } from './iWMSSublayerParent.gb';
export function buildDotNetIWMSSublayerParent(jsObject: any): any {
    return buildDotNetIWMSSublayerParentGenerated(jsObject);
}

export async function buildJsIWMSSublayerParent(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIWMSSublayerParentGenerated } = await import('./iWMSSublayerParent.gb');
    return await buildJsIWMSSublayerParentGenerated(dotNetObject, layerId, viewId);
}
