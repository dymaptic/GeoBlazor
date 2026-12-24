import { buildDotNetFeatureIdentifierGenerated } from './featureIdentifier.gb';
import { buildJsFeatureIdentifierGenerated } from './featureIdentifier.gb';

export function buildDotNetFeatureIdentifier(jsObject: any): any {
    return buildDotNetFeatureIdentifierGenerated(jsObject);
}

export function buildJsFeatureIdentifier(dotNetObject: any): any {
    return buildJsFeatureIdentifierGenerated(dotNetObject);
}
