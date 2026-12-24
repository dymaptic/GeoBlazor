import { buildJsWCSEOCoverageMetadataGenerated } from './wCSEOCoverageMetadata.gb';
import { buildDotNetWCSEOCoverageMetadataGenerated } from './wCSEOCoverageMetadata.gb';

export function buildDotNetWCSEOCoverageMetadata(jsObject: any): any {
    return buildDotNetWCSEOCoverageMetadataGenerated(jsObject);
}

export function buildJsWCSEOCoverageMetadata(dotNetObject: any): any {
    return buildJsWCSEOCoverageMetadataGenerated(dotNetObject);
}
