import { buildDotNetDimensionAnalysisView3DPropertiesGenerated } from './dimensionAnalysisView3DProperties.gb';
import { buildJsDimensionAnalysisView3DPropertiesGenerated } from './dimensionAnalysisView3DProperties.gb';

export function buildDotNetDimensionAnalysisView3DProperties(jsObject: any): any {
    return buildDotNetDimensionAnalysisView3DPropertiesGenerated(jsObject);
}

export function buildJsDimensionAnalysisView3DProperties(dotNetObject: any): any {
    return buildJsDimensionAnalysisView3DPropertiesGenerated(dotNetObject);
}
