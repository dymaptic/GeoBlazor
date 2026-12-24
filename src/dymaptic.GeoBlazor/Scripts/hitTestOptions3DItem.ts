import { buildDotNetHitTestOptions3DItemGenerated } from './hitTestOptions3DItem.gb';
export function buildDotNetHitTestOptions3DItem(jsObject: any): any {
    return buildDotNetHitTestOptions3DItemGenerated(jsObject);
}

export async function buildJsHitTestOptions3DItem(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsHitTestOptions3DItemGenerated } = await import('./hitTestOptions3DItem.gb');
    return await buildJsHitTestOptions3DItemGenerated(dotNetObject, layerId, viewId);
}
