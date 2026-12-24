import { buildDotNetCoordinateConversionPropertiesGenerated } from './coordinateConversionProperties.gb';

export function buildDotNetCoordinateConversionProperties(jsObject: any): any {
    return buildDotNetCoordinateConversionPropertiesGenerated(jsObject);
}

export async function buildJsCoordinateConversionProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsCoordinateConversionPropertiesGenerated } = await import('./coordinateConversionProperties.gb');
    return await buildJsCoordinateConversionPropertiesGenerated(dotNetObject, layerId, viewId);
}
