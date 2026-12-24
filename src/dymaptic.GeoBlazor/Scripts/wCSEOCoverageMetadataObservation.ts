import { buildJsWCSEOCoverageMetadataObservationGenerated } from './wCSEOCoverageMetadataObservation.gb';
import { buildDotNetWCSEOCoverageMetadataObservationGenerated } from './wCSEOCoverageMetadataObservation.gb';

export function buildDotNetWCSEOCoverageMetadataObservation(jsObject: any): any {
    return buildDotNetWCSEOCoverageMetadataObservationGenerated(jsObject);
}

export function buildJsWCSEOCoverageMetadataObservation(dotNetObject: any): any {
    return buildJsWCSEOCoverageMetadataObservationGenerated(dotNetObject);
}
