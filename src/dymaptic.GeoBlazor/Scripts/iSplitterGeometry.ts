import { buildJsISplitterGeometryGenerated } from './iSplitterGeometry.gb';

export async function buildDotNetISplitterGeometry(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetISplitterGeometryGenerated } = await import('./iSplitterGeometry.gb');
    return await buildDotNetISplitterGeometryGenerated(jsObject, layerId, viewId);
}

export function buildJsISplitterGeometry(dotNetObject: any): any {
    return buildJsISplitterGeometryGenerated(dotNetObject);
}
