import { buildDotNetFeatureEffectPropertiesGenerated } from './featureEffectProperties.gb';
import { buildJsFeatureEffectPropertiesGenerated } from './featureEffectProperties.gb';

export function buildDotNetFeatureEffectProperties(jsObject: any): any {
    return buildDotNetFeatureEffectPropertiesGenerated(jsObject);
}

export function buildJsFeatureEffectProperties(dotNetObject: any): any {
    return buildJsFeatureEffectPropertiesGenerated(dotNetObject);
}
