import MapViewGenerated from './mapView.gb';
import type MapView from '@arcgis/core/views/MapView';
import { setEventListeners } from './view';
import { arcGisObjectRefs, hasValue } from './geoBlazor';
import { withAwaitedProgrammaticNavigation } from './arcGisJsInterop';
import { buildJsGoToTargetArm } from './goToTarget';
import { declaredPopupElementFor, syncDeclaredPopupDefaults } from './popupDefaults';

export default class MapViewWrapper extends MapViewGenerated {
    public view: MapView;

    constructor (public arcGisView: MapView) {
        super(arcGisView);
        this.view = arcGisView;
    }

    // MapView.GetCenter reads the live view through this accessor, but the generator stopped emitting it
    // when the duplicate GetCenterGenerated helper left the C# surface. Without it the call reaches an
    // undefined method and the whole render faults.
    async getCenter(): Promise<any> {
        if (hasValue(this.component.center)) {
            return (await import('./point')).buildDotNetPoint(this.component.center);
        }

        return null;
    }

    // The generated goTo routes the target through buildJsGoToTarget, which hands view.goTo()
    // the GoToTarget record's property bag instead of the arm it needs, so nothing moved.
    // C# GoTo passes the arm itself (see buildJsGoToTargetArm).
    //
    // A goTo is the code moving the view, so it runs as a tracked programmatic navigation: its own extent reports are
    // dropped instead of being read as the user panning the map, which would end the markup bindings after every
    // programmatic navigation.
    async goTo(target: any, options?: any | null): Promise<void> {
        const paramList: any[] = [];

        if (hasValue(target)) {
            paramList.push(await buildJsGoToTargetArm(target));
        }

        const { buildJsGoToOptions2D } = await import('./goToOptions2D');

        const jsOptions: any = buildJsGoToOptions2D(options);

        if (jsOptions !== null) {
            paramList.push(jsOptions);
        }

        await withAwaitedProgrammaticNavigation(this.view, () => this.view.goTo(...paramList as [any, any]));
    }

    // A page's declared <arcgis-popup> element carries the popup options, but View.openPopup does not use it: PopupView
    // builds its own Popup from the view's `popup` property and resolves a selected feature's template there, so a
    // graphic opened from C# with no template of its own rendered a blank popup while a click on the same feature
    // rendered its content. Read the declaration at open time. See popupDefaults.ts.
    async openPopup(options?: any | null): Promise<void> {
        syncDeclaredPopupDefaults(this.view, declaredPopupElementFor(this.viewId));
        await super.openPopup(options);
    }

    // Hand-written override of the generated `takeScreenshot` passthrough (mapView.gb.ts).
    // The generated version returned the raw ArcGIS Screenshot object, whose
    // `data.data` is a Uint8ClampedArray. JSON.stringify turns that into an object with
    // numeric keys, which System.Text.Json cannot read into the C# `byte[] Data` on the
    // ImageData record (it only reads byte[] from a base64 string), producing:
    // "could not be converted to ImageData, Path $.data.data".
    // This override reshapes the result so `data.data` is a base64 string, matching the
    // camelCase property names the C# Screenshot/ImageData records deserialize from.
    async takeScreenshot(options?: any | null): Promise<any> {
        let screenshot: any;
        if (hasValue(options)) {
            // Map GeoBlazor layer Ids to their ArcGIS layer objects, as ArcGIS
            // `takeScreenshot` expects `layers`, not the GeoBlazor `layerIds`.
            if (hasValue(options.layerIds) && options.layerIds.length > 0) {
                options.layers = options.layerIds.map(id => arcGisObjectRefs[id]);
                delete options.layerIds;
            }
            screenshot = await this.component.takeScreenshot(options);
        } else {
            screenshot = await this.component.takeScreenshot();
        }

        if (!hasValue(screenshot)) {
            return null;
        }

        // Convert the raw RGBA pixel buffer (Uint8ClampedArray) to a base64 string so
        // System.Text.Json can deserialize it into the C# `byte[] Data`. Encode in chunks
        // to avoid a call-stack overflow from spreading a large buffer into fromCharCode.
        let base64Data: string | null = null;
        if (hasValue(screenshot.data) && hasValue(screenshot.data.data)) {
            const bytes: Uint8ClampedArray = screenshot.data.data;
            let binary = '';
            const chunkSize = 0x8000;
            for (let i = 0; i < bytes.length; i += chunkSize) {
                binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunkSize) as unknown as number[]);
            }
            base64Data = btoa(binary);
        }

        return {
            dataUrl: screenshot.dataUrl,
            data: {
                data: base64Data,
                colorSpace: screenshot.data?.colorSpace,
                height: screenshot.data?.height,
                width: screenshot.data?.width
            }
        };
    }

}

export async function buildJsMapView(dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildJsMapViewGenerated } = await import('./mapView.gb');
    const jsView = await buildJsMapViewGenerated(dotNetObject, layerId, viewId);
    await setEventListeners(jsView, dotNetObject.dotNetComponentReference, dotNetObject.eventRateLimitInMilliseconds);
    return jsView;
}

export async function buildDotNetMapView(jsObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildDotNetMapViewGenerated } = await import('./mapView.gb');
    return await buildDotNetMapViewGenerated(jsObject, layerId, viewId);
}
