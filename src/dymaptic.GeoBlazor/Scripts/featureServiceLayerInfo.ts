import { buildDotNetFeatureServiceLayerInfoGenerated } from './featureServiceLayerInfo.gb';
import { buildJsFeatureServiceLayerInfoGenerated } from './featureServiceLayerInfo.gb';


export function buildJsFeatureServiceLayerInfo(dotNetObject: any): any {
    return buildJsFeatureServiceLayerInfoGenerated(dotNetObject);
}     

export function buildDotNetFeatureServiceLayerInfo(jsObject: any): any {
    return buildDotNetFeatureServiceLayerInfoGenerated(jsObject);
}
