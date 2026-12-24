import { buildDotNetCascadeProvenanceDeleteResultsGenerated } from './cascadeProvenanceDeleteResults.gb';
import { buildJsCascadeProvenanceDeleteResultsGenerated } from './cascadeProvenanceDeleteResults.gb';

export function buildDotNetCascadeProvenanceDeleteResults(jsObject: any): any {
    return buildDotNetCascadeProvenanceDeleteResultsGenerated(jsObject);
}

export function buildJsCascadeProvenanceDeleteResults(dotNetObject: any): any {
    return buildJsCascadeProvenanceDeleteResultsGenerated(dotNetObject);
}
