import { buildDotNetSearchViewModelPropertiesGenerated } from './searchViewModelProperties.gb';

export function buildDotNetSearchViewModelProperties(jsObject: any): any {
    return buildDotNetSearchViewModelPropertiesGenerated(jsObject);
}

export async function buildJsSearchViewModelProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSearchViewModelPropertiesGenerated } = await import('./searchViewModelProperties.gb');
    return await buildJsSearchViewModelPropertiesGenerated(dotNetObject, layerId, viewId);
}
