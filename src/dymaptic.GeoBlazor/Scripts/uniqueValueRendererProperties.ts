import { buildDotNetUniqueValueRendererPropertiesGenerated } from './uniqueValueRendererProperties.gb';
import { buildJsUniqueValueRendererPropertiesGenerated } from './uniqueValueRendererProperties.gb';

export function buildDotNetUniqueValueRendererProperties(jsObject: any): any {
    return buildDotNetUniqueValueRendererPropertiesGenerated(jsObject);
}

export function buildJsUniqueValueRendererProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): any {
    return buildJsUniqueValueRendererPropertiesGenerated(dotNetObject, layerId, viewId);
}
