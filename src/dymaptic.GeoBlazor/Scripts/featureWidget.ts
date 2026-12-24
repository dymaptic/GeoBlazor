// override generated code in this file
import type { ArcgisFeature } from '@arcgis/map-components/dist/components/arcgis-feature';
import FeatureWidgetGenerated from './featureWidget.gb';

export default class FeatureWidgetWrapper extends FeatureWidgetGenerated {

    constructor(widget: ArcgisFeature) {
        super(widget);
    }

    async setSpatialReference(spatialReference: any): Promise<void> {
        const {buildJsSpatialReference} = await import('./spatialReference');
        this.widget.spatialReference = buildJsSpatialReference(spatialReference) as any;
    }
}

export async function buildJsFeatureWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsFeatureWidgetGenerated } = await import('./featureWidget.gb');
    return await buildJsFeatureWidgetGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetFeatureWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetFeatureWidgetGenerated } = await import('./featureWidget.gb');
    return await buildDotNetFeatureWidgetGenerated(jsObject, layerId, viewId);
}
