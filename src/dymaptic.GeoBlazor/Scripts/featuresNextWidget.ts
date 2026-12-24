// override generated code in this file
import FeaturesNextWidgetGenerated from './featuresNextWidget.gb';
import type { ArcgisFeaturesNext } from '@arcgis/map-components/dist/components/arcgis-features-next';

export default class FeaturesNextWidgetWrapper extends FeaturesNextWidgetGenerated {

    constructor(widget: ArcgisFeaturesNext) {
        super(widget);
    }

}

export async function buildDotNetFeaturesNextWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetFeaturesNextWidgetGenerated } = await import('./featuresNextWidget.gb');
    return await buildDotNetFeaturesNextWidgetGenerated(jsObject, layerId, viewId);
}

export async function buildJsFeaturesNextWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsFeaturesNextWidgetGenerated } = await import('./featuresNextWidget.gb');
    return await buildJsFeaturesNextWidgetGenerated(dotNetObject, layerId, viewId);
}
