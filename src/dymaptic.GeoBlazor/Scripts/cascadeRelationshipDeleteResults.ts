import { buildDotNetCascadeRelationshipDeleteResultsGenerated } from './cascadeRelationshipDeleteResults.gb';
import { buildJsCascadeRelationshipDeleteResultsGenerated } from './cascadeRelationshipDeleteResults.gb';

export function buildDotNetCascadeRelationshipDeleteResults(jsObject: any): any {
    return buildDotNetCascadeRelationshipDeleteResultsGenerated(jsObject);
}

export function buildJsCascadeRelationshipDeleteResults(dotNetObject: any): any {
    return buildJsCascadeRelationshipDeleteResultsGenerated(dotNetObject);
}
