import { buildDotNetFeatureTemplatePrototypeGenerated } from './featureTemplatePrototype.gb';
import { buildJsFeatureTemplatePrototypeGenerated } from './featureTemplatePrototype.gb';

export function buildDotNetFeatureTemplatePrototype(jsObject: any): any {
    return buildDotNetFeatureTemplatePrototypeGenerated(jsObject);
}

export function buildJsFeatureTemplatePrototype(dotNetObject: any): any {
    return buildJsFeatureTemplatePrototypeGenerated(dotNetObject);
}
