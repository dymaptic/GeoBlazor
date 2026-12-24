import { buildDotNetFetchFeaturesOptionsGenerated } from './fetchFeaturesOptions.gb';
import { buildJsFetchFeaturesOptionsGenerated } from './fetchFeaturesOptions.gb';

export function buildDotNetFetchFeaturesOptions(jsObject: any): any {
    return buildDotNetFetchFeaturesOptionsGenerated(jsObject);
}

export function buildJsFetchFeaturesOptions(dotNetObject: any): any {
    return buildJsFetchFeaturesOptionsGenerated(dotNetObject);
}
