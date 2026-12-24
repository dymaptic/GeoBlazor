import { buildDotNetIHitTestItem3DGenerated } from './iHitTestItem3D.gb';
export function buildDotNetIHitTestItem3D(jsObject: any): any {
    return buildDotNetIHitTestItem3DGenerated(jsObject);
}

export async function buildJsIHitTestItem3D(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsIHitTestItem3DGenerated } = await import('./iHitTestItem3D.gb');
    return await buildJsIHitTestItem3DGenerated(dotNetObject, layerId, viewId);
}
