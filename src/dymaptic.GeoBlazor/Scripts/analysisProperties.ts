import { buildDotNetAnalysisPropertiesGenerated } from './analysisProperties.gb';
import { buildJsAnalysisPropertiesGenerated } from './analysisProperties.gb';

export function buildDotNetAnalysisProperties(jsObject: any): any {
    return buildDotNetAnalysisPropertiesGenerated(jsObject);
}

export function buildJsAnalysisProperties(dotNetObject: any): any {
    return buildJsAnalysisPropertiesGenerated(dotNetObject);
}
