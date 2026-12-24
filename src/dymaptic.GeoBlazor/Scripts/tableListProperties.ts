import { buildDotNetTableListPropertiesGenerated } from './tableListProperties.gb';

export function buildDotNetTableListProperties(jsObject: any): any {
    return buildDotNetTableListPropertiesGenerated(jsObject);
}

export async function buildJsTableListProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsTableListPropertiesGenerated } = await import('./tableListProperties.gb');
    return await buildJsTableListPropertiesGenerated(dotNetObject, layerId, viewId);
}
