import { buildDotNetFeaturesNextContentGenerated } from './featuresNextContent.gb';
import { buildJsFeaturesNextContentGenerated } from './featuresNextContent.gb';

export function buildDotNetFeaturesNextContent(jsObject: any): any {
    return buildDotNetFeaturesNextContentGenerated(jsObject);
}

export function buildJsFeaturesNextContent(dotNetObject: any): any {
    return buildJsFeaturesNextContentGenerated(dotNetObject);
}
