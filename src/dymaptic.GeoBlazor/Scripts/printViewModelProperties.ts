import { buildDotNetPrintViewModelPropertiesGenerated } from './printViewModelProperties.gb';

export function buildDotNetPrintViewModelProperties(jsObject: any): any {
    return buildDotNetPrintViewModelPropertiesGenerated(jsObject);
}

export async function buildJsPrintViewModelProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsPrintViewModelPropertiesGenerated } = await import('./printViewModelProperties.gb');
    return await buildJsPrintViewModelPropertiesGenerated(dotNetObject, layerId, viewId);
}
