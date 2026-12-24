import { buildJsFeatureMessageGenerated } from './featureMessage.gb';
import { buildDotNetFeatureMessageGenerated } from './featureMessage.gb';

export function buildDotNetFeatureMessage(jsObject: any): any {
    return buildDotNetFeatureMessageGenerated(jsObject);
}

export function buildJsFeatureMessage(dotNetObject: any): any {
    return buildJsFeatureMessageGenerated(dotNetObject);
}
