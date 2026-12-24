import { buildDotNetCompassPropertiesGenerated } from './compassProperties.gb';

export function buildDotNetCompassProperties(jsObject: any): any {
    return buildDotNetCompassPropertiesGenerated(jsObject);
}

export async function buildJsCompassProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsCompassPropertiesGenerated } = await import('./compassProperties.gb');
    return await buildJsCompassPropertiesGenerated(dotNetObject, layerId, viewId);
}
