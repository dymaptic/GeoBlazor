import { buildDotNetTrackPropertiesGenerated } from './trackProperties.gb';

export function buildDotNetTrackProperties(jsObject: any): any {
    return buildDotNetTrackPropertiesGenerated(jsObject);
}

export async function buildJsTrackProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsTrackPropertiesGenerated } = await import('./trackProperties.gb');
    return await buildJsTrackPropertiesGenerated(dotNetObject, layerId, viewId);
}
