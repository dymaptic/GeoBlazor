import { buildDotNetFeatureFormVisibleElementsGenerated } from './featureFormVisibleElements.gb';
import { buildJsFeatureFormVisibleElementsGenerated } from './featureFormVisibleElements.gb';

export function buildJsFeatureFormVisibleElements(dotNetObject: any): any {
    return buildJsFeatureFormVisibleElementsGenerated(dotNetObject);
}     

export function buildDotNetFeatureFormVisibleElements(jsObject: any): any {
    return buildDotNetFeatureFormVisibleElementsGenerated(jsObject);
}
