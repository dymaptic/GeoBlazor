import { buildDotNetHitTestOptions3DGenerated } from './hitTestOptions3D.gb';
export function buildDotNetHitTestOptions3D(jsObject: any): any {
    return buildDotNetHitTestOptions3DGenerated(jsObject);
}

export async function buildJsHitTestOptions3D(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsHitTestOptions3DGenerated } = await import('./hitTestOptions3D.gb');
    return await buildJsHitTestOptions3DGenerated(dotNetObject, layerId, viewId);
}
