// override generated code in this file
import SwipeWidgetGenerated from './swipeWidget.gb';
import {hasValue} from './geoBlazor';
import type { ArcgisSwipe } from '@arcgis/map-components/dist/components/arcgis-swipe/customElement';

export default class SwipeWidgetWrapper extends SwipeWidgetGenerated {

    constructor(widget: ArcgisSwipe) {
        super(widget);
    }

    async updateComponent(dotNetObject: any): Promise<void> {
        await super.updateComponent(dotNetObject);

        if (hasValue(dotNetObject.swipePosition)) {
            // The generated updater still writes `swipePosition`, the alias ArcGIS deprecated in favor of
            // `position`. Repeat the value on the current property so no path in this file depends on the
            // alias surviving.
            this.widget.position = dotNetObject.swipePosition;
        }
    }

}

export async function buildJsSwipeWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSwipeWidgetGenerated } = await import('./swipeWidget.gb');
    const jsObject = await buildJsSwipeWidgetGenerated(dotNetObject, layerId, viewId);

    if (hasValue(dotNetObject.leadingLayers) && dotNetObject.leadingLayers.length > 0) {
        const { buildJsLayer } = await import('./layer');
        jsObject.leadingLayers =
            await Promise.all(dotNetObject.leadingLayers.map(async i => await buildJsLayer(i, i.id, viewId))) as any;
    }
    if (hasValue(dotNetObject.trailingLayers) && dotNetObject.trailingLayers.length > 0) {
        const { buildJsLayer } = await import('./layer');
        jsObject.trailingLayers =
            await Promise.all(dotNetObject.trailingLayers.map(async i => await buildJsLayer(i, i.id, viewId))) as any;
    }
    if (hasValue(dotNetObject.swipePosition)) {
        // The generated builder also writes `swipePosition`, the alias ArcGIS deprecated in favor of `position`.
        // Repeat the value on the current property.
        jsObject.position = dotNetObject.swipePosition;
    }

    return jsObject;
}     

export async function buildDotNetSwipeWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSwipeWidgetGenerated } = await import('./swipeWidget.gb');
    return await buildDotNetSwipeWidgetGenerated(jsObject, layerId, viewId);
}
