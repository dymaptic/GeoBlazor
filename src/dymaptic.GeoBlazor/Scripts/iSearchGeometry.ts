import { buildJsISearchGeometryGenerated } from './iSearchGeometry.gb';

export async function buildDotNetISearchGeometry(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetISearchGeometryGenerated } = await import('./iSearchGeometry.gb');
    return await buildDotNetISearchGeometryGenerated(jsObject, layerId, viewId);
}

export function buildJsISearchGeometry(dotNetObject: any): any {
    return buildJsISearchGeometryGenerated(dotNetObject);
}
