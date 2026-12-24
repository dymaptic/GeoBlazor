import { buildDotNetLocatePropertiesGenerated } from './locateProperties.gb';

export function buildDotNetLocateProperties(jsObject: any): any {
    return buildDotNetLocatePropertiesGenerated(jsObject);
}

export async function buildJsLocateProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsLocatePropertiesGenerated } = await import('./locateProperties.gb');
    return await buildJsLocatePropertiesGenerated(dotNetObject, layerId, viewId);
}
