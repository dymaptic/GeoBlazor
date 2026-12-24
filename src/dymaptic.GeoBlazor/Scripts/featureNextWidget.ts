// override generated code in this file
import FeatureNextWidgetGenerated from './featureNextWidget.gb';
import type { ArcgisFeatureNext } from '@arcgis/map-components/dist/components/arcgis-feature-next';

export default class FeatureNextWidgetWrapper extends FeatureNextWidgetGenerated {

    constructor(widget: ArcgisFeatureNext) {
        super(widget);
    }

}

export async function buildDotNetFeatureNextWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetFeatureNextWidgetGenerated } = await import('./featureNextWidget.gb');
    return await buildDotNetFeatureNextWidgetGenerated(jsObject, layerId, viewId);
}

export async function buildJsFeatureNextWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsFeatureNextWidgetGenerated } = await import('./featureNextWidget.gb');
    return await buildJsFeatureNextWidgetGenerated(dotNetObject, layerId, viewId);
}
