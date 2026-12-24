import { hasValue, lookupGeoBlazorId } from './geoBlazor';

export async function buildDotNetGraphicHit(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetGraphicHitGenerated } = await import('./graphicHit.gb');
    const result = await buildDotNetGraphicHitGenerated(jsObject, layerId, viewId);
    // The ArcGIS hit result carries a `layer` object, not the GeoBlazor layer id. Resolve the GeoBlazor id
    // (mirroring buildDotNetGraphic) so the deserialized GraphicHit.LayerId is populated.
    if (result !== null && !hasValue(result.layerId)) {
        result.layerId = hasValue(jsObject.layer) ? lookupGeoBlazorId(jsObject.layer) : layerId;
    }
    return result;
}

export async function buildJsGraphicHit(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsGraphicHitGenerated } = await import('./graphicHit.gb');
    return await buildJsGraphicHitGenerated(dotNetObject, layerId, viewId);
}
