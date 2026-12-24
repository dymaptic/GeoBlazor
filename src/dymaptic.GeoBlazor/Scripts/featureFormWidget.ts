// override generated code in this file
import FeatureFormWidgetGenerated from './featureFormWidget.gb';
import type { ArcgisFeatureForm } from '@arcgis/map-components/dist/components/arcgis-feature-form';

export default class FeatureFormWidgetWrapper extends FeatureFormWidgetGenerated {

    constructor(widget: ArcgisFeatureForm) {
        super(widget);
    }

}

export async function buildDotNetFeatureFormWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetFeatureFormWidgetGenerated } = await import('./featureFormWidget.gb');
    return await buildDotNetFeatureFormWidgetGenerated(jsObject, layerId, viewId);
}

export async function buildJsFeatureFormWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsFeatureFormWidgetGenerated } = await import('./featureFormWidget.gb');
    return await buildJsFeatureFormWidgetGenerated(dotNetObject, layerId, viewId);
}
