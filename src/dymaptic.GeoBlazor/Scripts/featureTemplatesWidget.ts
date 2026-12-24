// override generated code in this file
import FeatureTemplatesWidgetGenerated from './featureTemplatesWidget.gb';
import type { ArcgisFeatureTemplates } from '@arcgis/map-components/dist/components/arcgis-feature-templates';

export default class FeatureTemplatesWidgetWrapper extends FeatureTemplatesWidgetGenerated {

    constructor(widget: ArcgisFeatureTemplates) {
        super(widget);
    }

}

export async function buildDotNetFeatureTemplatesWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetFeatureTemplatesWidgetGenerated } = await import('./featureTemplatesWidget.gb');
    return await buildDotNetFeatureTemplatesWidgetGenerated(jsObject, layerId, viewId);
}

export async function buildJsFeatureTemplatesWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsFeatureTemplatesWidgetGenerated } = await import('./featureTemplatesWidget.gb');
    return await buildJsFeatureTemplatesWidgetGenerated(dotNetObject, layerId, viewId);
}
