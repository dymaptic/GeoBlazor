import { buildJsWFSFeatureTypeGenerated } from './wFSFeatureType.gb';
import { buildDotNetWFSFeatureTypeGenerated } from './wFSFeatureType.gb';

export function buildJsWFSFeatureType(dotNetObject: any): any {
    return buildJsWFSFeatureTypeGenerated(dotNetObject);
}

export function buildDotNetWFSFeatureType(jsObject: any): any {
    return buildDotNetWFSFeatureTypeGenerated(jsObject);
}
