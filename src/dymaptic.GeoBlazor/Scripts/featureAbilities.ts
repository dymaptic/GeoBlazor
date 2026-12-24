import { buildDotNetFeatureAbilitiesGenerated } from './featureAbilities.gb';
import { buildJsFeatureAbilitiesGenerated } from './featureAbilities.gb';

export function buildDotNetFeatureAbilities(jsObject: any): any {
    return buildDotNetFeatureAbilitiesGenerated(jsObject);
}

export function buildJsFeatureAbilities(dotNetObject: any): any {
    return buildJsFeatureAbilitiesGenerated(dotNetObject);
}
