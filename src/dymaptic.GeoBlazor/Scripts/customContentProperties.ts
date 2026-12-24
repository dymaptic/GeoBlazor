import { buildDotNetCustomContentPropertiesGenerated } from './customContentProperties.gb';

export function buildDotNetCustomContentProperties(jsObject: any): any {
    return buildDotNetCustomContentPropertiesGenerated(jsObject);
}

export async function buildJsCustomContentProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsCustomContentPropertiesGenerated } = await import('./customContentProperties.gb');
    return await buildJsCustomContentPropertiesGenerated(dotNetObject, layerId, viewId);
}
