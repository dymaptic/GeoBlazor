import { buildDotNetLayerInclusionDefinitionGenerated } from './layerInclusionDefinition.gb';
import { buildJsLayerInclusionDefinitionGenerated } from './layerInclusionDefinition.gb';

export function buildDotNetLayerInclusionDefinition(jsObject: any): any {
    return buildDotNetLayerInclusionDefinitionGenerated(jsObject);
}

export function buildJsLayerInclusionDefinition(dotNetObject: any): any {
    return buildJsLayerInclusionDefinitionGenerated(dotNetObject);
}
