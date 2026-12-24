import { arcGisObjectRefs, hasValue } from './geoBlazor';

export async function buildJsViewLayerViewCreateEvent(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsViewLayerViewCreateEventGenerated } = await import('./viewLayerViewCreateEvent.gb');
    return await buildJsViewLayerViewCreateEventGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetViewLayerViewCreateEvent(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetViewLayerViewCreateEventGenerated } = await import('./viewLayerViewCreateEvent.gb');
    const dnEvent = await buildDotNetViewLayerViewCreateEventGenerated(jsObject, layerId, viewId);

    // The generated builder only emits layerView. View.OnJsViewLayerViewCreate needs the layer and
    // its basemap/reference flags to match the event to a GeoBlazor layer (or import a JS-only one).
    const jsLayer = jsObject.layerView.layer;
    const { buildDotNetLayer } = await import('./layer');
    dnEvent.layer = await buildDotNetLayer(jsLayer, layerId, viewId);
    const view = arcGisObjectRefs.hasOwnProperty(viewId ?? '') ? arcGisObjectRefs[viewId ?? ''] : null;

    if (hasValue(view?.map?.basemap)) {
        if (view!.map!.basemap!.baseLayers?.includes(jsLayer)) {
            dnEvent.isBasemapLayer = true;
        } else if (view!.map!.basemap!.referenceLayers?.includes(jsLayer)) {
            dnEvent.isReferenceLayer = true;
        }
    }

    return dnEvent;
}
