import { buildJsISupportedEditGeometryGenerated } from './iSupportedEditGeometry.gb';

export async function buildDotNetISupportedEditGeometry(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetISupportedEditGeometryGenerated } = await import('./iSupportedEditGeometry.gb');
    return await buildDotNetISupportedEditGeometryGenerated(jsObject, layerId, viewId);
}

export function buildJsISupportedEditGeometry(dotNetObject: any): any {
    return buildJsISupportedEditGeometryGenerated(dotNetObject);
}
