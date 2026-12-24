// override generated code in this file
import FeatureTemplatesLegacyWidgetGenerated from './featureTemplatesLegacyWidget.gb';
import type { ArcgisFeatureTemplatesLegacy } from '@arcgis/map-components/dist/components/arcgis-feature-templates-legacy';

export default class FeatureTemplatesLegacyWidgetWrapper extends FeatureTemplatesLegacyWidgetGenerated {

    constructor(widget: ArcgisFeatureTemplatesLegacy) {
        super(widget);
    }

}

export async function buildDotNetFeatureTemplatesLegacyWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetFeatureTemplatesLegacyWidgetGenerated } = await import('./featureTemplatesLegacyWidget.gb');
    return await buildDotNetFeatureTemplatesLegacyWidgetGenerated(jsObject, layerId, viewId);
}

export async function buildJsFeatureTemplatesLegacyWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsFeatureTemplatesLegacyWidgetGenerated } = await import('./featureTemplatesLegacyWidget.gb');
    return await buildJsFeatureTemplatesLegacyWidgetGenerated(dotNetObject, layerId, viewId);
}
