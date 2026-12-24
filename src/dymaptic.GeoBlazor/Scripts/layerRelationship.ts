import { buildDotNetLayerRelationshipGenerated } from './layerRelationship.gb';
import { buildJsLayerRelationshipGenerated } from './layerRelationship.gb';

export function buildDotNetLayerRelationship(jsObject: any): any {
    return buildDotNetLayerRelationshipGenerated(jsObject);
}

export function buildJsLayerRelationship(dotNetObject: any): any {
    return buildJsLayerRelationshipGenerated(dotNetObject);
}
