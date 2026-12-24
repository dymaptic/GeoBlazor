import { buildJsShadowCastAnalysisGenerated } from './shadowCastAnalysis.gb';
import { buildDotNetShadowCastAnalysisGenerated } from './shadowCastAnalysis.gb';

export function buildDotNetShadowCastAnalysis(jsObject: any): any {
    return buildDotNetShadowCastAnalysisGenerated(jsObject);
}

export function buildJsShadowCastAnalysis(dotNetObject: any): any {
    return buildJsShadowCastAnalysisGenerated(dotNetObject);
}
