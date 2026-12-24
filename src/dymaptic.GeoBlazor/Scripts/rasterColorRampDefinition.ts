import { buildDotNetRasterColorRampDefinitionGenerated } from './rasterColorRampDefinition.gb';
import { buildJsRasterColorRampDefinitionGenerated } from './rasterColorRampDefinition.gb';

export function buildDotNetRasterColorRampDefinition(jsObject: any): any {
    return buildDotNetRasterColorRampDefinitionGenerated(jsObject);
}

export function buildJsRasterColorRampDefinition(dotNetObject: any): any {
    return buildJsRasterColorRampDefinitionGenerated(dotNetObject);
}
