// override generated code in this file
import FeaturesWidgetGenerated from './featuresWidget.gb';
import type { ArcgisFeatures } from '@arcgis/map-components/dist/components/arcgis-features';

export default class FeaturesWidgetWrapper extends FeaturesWidgetGenerated {

    constructor(widget: ArcgisFeatures) {
        super(widget);
    }
    
}

export async function buildJsFeaturesWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsFeaturesWidgetGenerated } = await import('./featuresWidget.gb');
    return await buildJsFeaturesWidgetGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetFeaturesWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetFeaturesWidgetGenerated } = await import('./featuresWidget.gb');
    return await buildDotNetFeaturesWidgetGenerated(jsObject, layerId, viewId);
}
