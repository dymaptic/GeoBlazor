import { buildDotNetFeatureTemplateGenerated } from './featureTemplate.gb';
import { buildJsFeatureTemplateGenerated } from './featureTemplate.gb';

export function buildDotNetFeatureTemplate(jsObject: any, layerId: string | null, viewId: string | null): any {
    return buildDotNetFeatureTemplateGenerated(jsObject, layerId, viewId);
}

export function buildJsFeatureTemplate(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsFeatureTemplateGenerated(dotNetObject, layerId, viewId);
}
