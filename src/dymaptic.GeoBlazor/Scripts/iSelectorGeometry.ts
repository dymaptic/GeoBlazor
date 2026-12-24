import { buildJsISelectorGeometryGenerated } from './iSelectorGeometry.gb';

export async function buildDotNetISelectorGeometry(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetISelectorGeometryGenerated } = await import('./iSelectorGeometry.gb');
    return await buildDotNetISelectorGeometryGenerated(jsObject, layerId, viewId);
}

export function buildJsISelectorGeometry(dotNetObject: any): any {
    return buildJsISelectorGeometryGenerated(dotNetObject);
}
