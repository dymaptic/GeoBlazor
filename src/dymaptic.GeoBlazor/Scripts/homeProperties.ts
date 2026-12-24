import { buildDotNetHomePropertiesGenerated } from './homeProperties.gb';

export function buildDotNetHomeProperties(jsObject: any): any {
    return buildDotNetHomePropertiesGenerated(jsObject);
}

export async function buildJsHomeProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsHomePropertiesGenerated } = await import('./homeProperties.gb');
    return await buildJsHomePropertiesGenerated(dotNetObject, layerId, viewId);
}
