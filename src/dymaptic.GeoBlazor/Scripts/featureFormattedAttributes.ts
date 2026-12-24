import { buildDotNetFeatureFormattedAttributesGenerated } from './featureFormattedAttributes.gb';
import { buildJsFeatureFormattedAttributesGenerated } from './featureFormattedAttributes.gb';

export function buildDotNetFeatureFormattedAttributes(jsObject: any): any {
    return buildDotNetFeatureFormattedAttributesGenerated(jsObject);
}

export function buildJsFeatureFormattedAttributes(dotNetObject: any): any {
    return buildJsFeatureFormattedAttributesGenerated(dotNetObject);
}
