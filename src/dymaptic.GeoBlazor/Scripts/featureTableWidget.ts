// override generated code in this file
import FeatureTableWidgetGenerated from './featureTableWidget.gb';
import type { ArcgisFeatureTable } from '@arcgis/map-components/dist/components/arcgis-feature-table';

export default class FeatureTableWidgetWrapper extends FeatureTableWidgetGenerated {

    constructor(widget: ArcgisFeatureTable) {
        super(widget);
    }

}

export async function buildDotNetFeatureTableWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetFeatureTableWidgetGenerated } = await import('./featureTableWidget.gb');
    return await buildDotNetFeatureTableWidgetGenerated(jsObject, layerId, viewId);
}

export async function buildJsFeatureTableWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsFeatureTableWidgetGenerated } = await import('./featureTableWidget.gb');
    return await buildJsFeatureTableWidgetGenerated(dotNetObject, layerId, viewId);
}
