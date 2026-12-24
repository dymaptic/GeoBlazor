import { buildJsFeatureVisibleElementsGenerated } from './featureVisibleElements.gb';
import { buildDotNetFeatureVisibleElementsGenerated } from './featureVisibleElements.gb';

export function buildJsFeatureVisibleElements(dotNetObject: any): any {
    return buildJsFeatureVisibleElementsGenerated(dotNetObject);
}     

export function buildDotNetFeatureVisibleElements(jsObject: any): any {
    return buildDotNetFeatureVisibleElementsGenerated(jsObject);
}
