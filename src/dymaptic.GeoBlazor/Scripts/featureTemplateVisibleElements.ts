import { buildDotNetFeatureTemplateVisibleElementsGenerated } from './featureTemplateVisibleElements.gb';
import { buildJsFeatureTemplateVisibleElementsGenerated } from './featureTemplateVisibleElements.gb';

export function buildDotNetFeatureTemplateVisibleElements(jsObject: any): any {
    return buildDotNetFeatureTemplateVisibleElementsGenerated(jsObject);
}

export function buildJsFeatureTemplateVisibleElements(dotNetObject: any): any {
    return buildJsFeatureTemplateVisibleElementsGenerated(dotNetObject);
}
