// override generated code in this file
import LayerListWidgetGenerated from './layerListWidget.gb';
import type { ArcgisLayerList } from '@arcgis/map-components/dist/components/arcgis-layer-list';
import { buildSerializedCallbackArgument, hasValue } from './geoBlazor';
import * as reactiveUtils from '@arcgis/core/core/reactiveUtils';

export default class LayerListWidgetWrapper extends LayerListWidgetGenerated {

    constructor(widget: ArcgisLayerList) {
        super(widget);
    }

}

export async function buildJsLayerListWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsLayerListWidgetGenerated } = await import('./layerListWidget.gb');
    const jsArcgisLayerList = await buildJsLayerListWidgetGenerated(dotNetObject, layerId, viewId);

    // The generated build assigns `listItemCreatedFunction` to the <arcgis-layer-list>
    // web-component element. ArcGIS only invokes that callback for ListItems that are
    // created AFTER the assignment (the legacy widget-based code set it at LayerList
    // construction time, so it always fired). When the LayerList is slotted inside a map
    // whose operational layers have already loaded - e.g. a WebMap/WebScene that finished
    // loading before this widget's buildJs ran - the ListItems already exist, so the .NET
    // OnListItemCreatedFunction handler would never be called for them. (BasemapLayerList
    // avoids this because its base/reference basemap layers typically load AFTER buildJs,
    // so its assigned callback still catches them.) Retroactively invoke the handler for
    // any ListItems that already exist so .NET sees every item exactly once. Items created
    // later are still delivered by the assigned callback; the two sets are disjoint, so no
    // item is delivered twice.
    if (hasValue(jsArcgisLayerList)
        && hasValue(dotNetObject.hasListItemCreatedFunction)
        && dotNetObject.hasListItemCreatedFunction) {
        await invokeCreatedHandlerForExistingItems(jsArcgisLayerList, dotNetObject, layerId, viewId);
    }

    return jsArcgisLayerList;
}

async function invokeCreatedHandlerForExistingItems(jsArcgisLayerList: any,
    dotNetObject: any, layerId: string | null, viewId: string | null): Promise<void> {
    // For PortalItem-backed maps (WebMap/WebScene) the operational layers load
    // asynchronously, so a synchronous read immediately after build finds nothing.
    // Wait for the web component to associate with its view and for its operational
    // items to populate before enumerating; bounded so a legitimately empty list
    // does not hang the build.
    await waitForOperationalItems(jsArcgisLayerList);

    let operationalItems: any;
    try {
        operationalItems = jsArcgisLayerList.operationalItems;
    } catch {
        // The underlying widget is not ready yet; the assigned listItemCreatedFunction
        // will deliver the items as they are enumerated.
        return;
    }

    const rootItems = toItemArray(operationalItems);
    if (rootItems.length === 0) {
        return;
    }

    const { buildDotNetLayerListListItemCreatedHandlerEvent } =
        await import('./layerListListItemCreatedHandlerEvent');

    const visit = async (item: any): Promise<void> => {
        if (!hasValue(item)) {
            return;
        }

        // Mirror the shape passed to the generated element callback: { item }.
        const dnEvent = await buildDotNetLayerListListItemCreatedHandlerEvent({ item }, layerId, viewId);
        // the same envelope the generated callbacks use; the hand-written part is only the per-item projection
        await dotNetObject.dotNetComponentReference.invokeMethodAsync('OnJsListItemCreatedFunction',
            buildSerializedCallbackArgument(dnEvent));

        for (const child of toItemArray(item.children)) {
            await visit(child);
        }
    };

    for (const item of rootItems) {
        await visit(item);
    }
}

async function waitForOperationalItems(jsArcgisLayerList: any): Promise<void> {
    // Wait for the web component itself to be ready (view associated).
    if (typeof jsArcgisLayerList.componentOnReady === 'function') {
        try {
            await jsArcgisLayerList.componentOnReady();
        } catch {
            // Ignore; the bounded wait below still gives layers a chance to load.
        }
    }

    if (toItemArray(jsArcgisLayerList.operationalItems).length > 0) {
        return;
    }

    // Portal layers may still be loading. Wait until operationalItems populate,
    // bounded by a timeout so a genuinely empty list does not hang forever.
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000);
    try {
        await reactiveUtils.whenOnce(
            () => toItemArray(jsArcgisLayerList.operationalItems).length > 0,
            { signal: controller.signal });
    } catch {
        // Timed out or aborted; proceed with whatever items exist (possibly none).
    } finally {
        clearTimeout(timeout);
    }
}

function toItemArray(collection: any): any[] {
    if (!hasValue(collection)) {
        return [];
    }
    if (typeof collection.toArray === 'function') {
        return collection.toArray();
    }
    if (Array.isArray(collection)) {
        return collection;
    }
    return [];
}

export async function buildDotNetLayerListWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildDotNetLayerListWidgetGenerated} = await import('./layerListWidget.gb');
    return await buildDotNetLayerListWidgetGenerated(jsObject, layerId, viewId);
}
