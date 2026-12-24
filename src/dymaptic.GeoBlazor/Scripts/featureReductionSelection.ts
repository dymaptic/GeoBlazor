import { buildDotNetFeatureReductionSelectionGenerated } from './featureReductionSelection.gb';
import { buildJsFeatureReductionSelectionGenerated } from './featureReductionSelection.gb';

export function buildDotNetFeatureReductionSelection(jsObject: any): any {
    return buildDotNetFeatureReductionSelectionGenerated(jsObject);
}

export function buildJsFeatureReductionSelection(dotNetObject: any): any {
    return buildJsFeatureReductionSelectionGenerated(dotNetObject);
}
