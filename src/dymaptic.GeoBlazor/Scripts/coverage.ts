import { buildDotNetCoverageGenerated } from './coverage.gb';
import { buildJsCoverageGenerated } from './coverage.gb';

export function buildDotNetCoverage(jsObject: any): any {
    return buildDotNetCoverageGenerated(jsObject);
}

export function buildJsCoverage(dotNetObject: any): any {
    return buildJsCoverageGenerated(dotNetObject);
}
