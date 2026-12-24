import { buildDotNetRecommendedScalesGenerated } from './recommendedScales.gb';
import { buildJsRecommendedScalesGenerated } from './recommendedScales.gb';

export function buildDotNetRecommendedScales(jsObject: any): any {
    return buildDotNetRecommendedScalesGenerated(jsObject);
}

export function buildJsRecommendedScales(dotNetObject: any): any {
    return buildJsRecommendedScalesGenerated(dotNetObject);
}
