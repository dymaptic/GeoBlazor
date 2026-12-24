import { buildDotNetRelationshipLabelsGenerated } from './relationshipLabels.gb';
import { buildJsRelationshipLabelsGenerated } from './relationshipLabels.gb';

export function buildJsRelationshipLabels(dotNetObject: any): any {
    return buildJsRelationshipLabelsGenerated(dotNetObject);
}     

export function buildDotNetRelationshipLabels(jsObject: any): any {
    return buildDotNetRelationshipLabelsGenerated(jsObject);
}
