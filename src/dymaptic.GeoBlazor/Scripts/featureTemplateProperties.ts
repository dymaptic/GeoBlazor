import { buildDotNetFeatureTemplatePropertiesGenerated } from './featureTemplateProperties.gb';
import { buildJsFeatureTemplatePropertiesGenerated } from './featureTemplateProperties.gb';

export function buildDotNetFeatureTemplateProperties(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): any {
    return buildDotNetFeatureTemplatePropertiesGenerated(jsObject, layerId, viewId);
}

export function buildJsFeatureTemplateProperties(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): any {
    return buildJsFeatureTemplatePropertiesGenerated(dotNetObject, layerId, viewId);
}
