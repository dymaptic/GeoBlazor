import { buildDotNetIFeatureReferenceIdUnionGenerated } from './iFeatureReferenceIdUnion.gb';
import { buildJsIFeatureReferenceIdUnionGenerated } from './iFeatureReferenceIdUnion.gb';

export function buildDotNetIFeatureReferenceIdUnion(jsObject: any): any {
    return buildDotNetIFeatureReferenceIdUnionGenerated(jsObject);
}

export function buildJsIFeatureReferenceIdUnion(dotNetObject: any): any {
    return buildJsIFeatureReferenceIdUnionGenerated(dotNetObject);
}
