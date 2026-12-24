// override generated code in this file
import ShadowCastWidgetGenerated from './shadowCastWidget.gb';
import type { ArcgisShadowCast } from '@arcgis/map-components/dist/components/arcgis-shadow-cast';

export default class ShadowCastWidgetWrapper extends ShadowCastWidgetGenerated {

    constructor(widget: ArcgisShadowCast) {
        super(widget);
    }
    
}

export async function buildJsShadowCastWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsShadowCastWidgetGenerated } = await import('./shadowCastWidget.gb');
    return await buildJsShadowCastWidgetGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetShadowCastWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetShadowCastWidgetGenerated } = await import('./shadowCastWidget.gb');
    return await buildDotNetShadowCastWidgetGenerated(jsObject, layerId, viewId);
}
