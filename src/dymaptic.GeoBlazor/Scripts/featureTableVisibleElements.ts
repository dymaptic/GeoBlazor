import { buildJsFeatureTableVisibleElementsGenerated } from './featureTableVisibleElements.gb';
import { buildDotNetFeatureTableVisibleElementsGenerated } from './featureTableVisibleElements.gb';

export function buildJsFeatureTableVisibleElements(dotNetObject: any): any {
    return buildJsFeatureTableVisibleElementsGenerated(dotNetObject);
}     

export function buildDotNetFeatureTableVisibleElements(jsObject: any): any {
    return buildDotNetFeatureTableVisibleElementsGenerated(jsObject);
}
