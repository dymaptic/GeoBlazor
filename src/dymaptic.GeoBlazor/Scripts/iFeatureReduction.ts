import { buildJsIFeatureReductionGenerated } from './iFeatureReduction.gb';
import { buildDotNetIFeatureReductionGenerated } from './iFeatureReduction.gb';
export function buildJsIFeatureReduction(dotNetObject: any): any {
    return buildJsIFeatureReductionGenerated(dotNetObject);
}

export function buildDotNetIFeatureReduction(jsObject: any): any {
    return buildDotNetIFeatureReductionGenerated(jsObject);
}
