import { buildJsFindResultsGenerated } from './findResults.gb';
import { buildDotNetFindResultsGenerated } from './findResults.gb';

export function buildDotNetFindResults(jsObject: any, layerId: string | null, viewId: string | null): any {
    return buildDotNetFindResultsGenerated(jsObject, layerId, viewId);
}

export function buildJsFindResults(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsFindResultsGenerated(dotNetObject, layerId, viewId);
}
