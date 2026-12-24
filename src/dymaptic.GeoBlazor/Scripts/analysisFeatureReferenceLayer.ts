import { buildDotNetAnalysisFeatureReferenceLayerGenerated } from './analysisFeatureReferenceLayer.gb';
import { buildJsAnalysisFeatureReferenceLayerGenerated } from './analysisFeatureReferenceLayer.gb';
// override generated code in this file

export function buildDotNetAnalysisFeatureReferenceLayer(jsObject: any): any {
    return buildDotNetAnalysisFeatureReferenceLayerGenerated(jsObject);
}

export function buildJsAnalysisFeatureReferenceLayer(dotNetObject: any): any {
    return buildJsAnalysisFeatureReferenceLayerGenerated(dotNetObject);
}
