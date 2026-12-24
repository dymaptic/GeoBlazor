// noinspection JSUnusedGlobalSymbols

// region imports
// region map-component-imports (auto-generated)
// Every widget's element module loads on demand instead of at startup. Importing all of them eagerly put
// 1,152 chunks and 14.7 MB of minified JavaScript into this module's static closure and froze the main
// thread for seconds on first load, whether or not the page used a widget. esbuild gives
// each loader body its own chunk, and a custom element upgrades as soon as its module lands.
// ArcgisMap and ArcgisScene stay static imports below: they are the entry elements, not widgets. So do
// arcgis-zoom and arcgis-navigation-toggle, the default root controls that render from markup alone.
export const mapComponentLoaders: Record<string, () => Promise<unknown>> = {
    'arcgis-area-measurement-2d': () => import('@arcgis/map-components/components/arcgis-area-measurement-2d'),
    'arcgis-area-measurement-3d': () => import('@arcgis/map-components/components/arcgis-area-measurement-3d'),
    'arcgis-attachments': () => import('@arcgis/map-components/components/arcgis-attachments'),
    'arcgis-basemap-gallery': () => import('@arcgis/map-components/components/arcgis-basemap-gallery'),
    'arcgis-basemap-gallery-item': () => import('@arcgis/map-components/components/arcgis-basemap-gallery-item'),
    'arcgis-basemap-layer-list': () => import('@arcgis/map-components/components/arcgis-basemap-layer-list'),
    'arcgis-basemap-toggle': () => import('@arcgis/map-components/components/arcgis-basemap-toggle'),
    'arcgis-bookmarks': () => import('@arcgis/map-components/components/arcgis-bookmarks'),
    'arcgis-building-explorer': () => import('@arcgis/map-components/components/arcgis-building-explorer'),
    'arcgis-catalog-layer-list': () => import('@arcgis/map-components/components/arcgis-catalog-layer-list'),
    'arcgis-compass': () => import('@arcgis/map-components/components/arcgis-compass'),
    'arcgis-coordinate-conversion': () => import('@arcgis/map-components/components/arcgis-coordinate-conversion'),
    'arcgis-coordinate-conversion-next': () => import('@arcgis/map-components/components/arcgis-coordinate-conversion-next'),
    'arcgis-daylight': () => import('@arcgis/map-components/components/arcgis-daylight'),
    'arcgis-direct-line-measurement-3d': () => import('@arcgis/map-components/components/arcgis-direct-line-measurement-3d'),
    'arcgis-directional-pad': () => import('@arcgis/map-components/components/arcgis-directional-pad'),
    'arcgis-directions': () => import('@arcgis/map-components/components/arcgis-directions'),
    'arcgis-distance-measurement-2d': () => import('@arcgis/map-components/components/arcgis-distance-measurement-2d'),
    'arcgis-editor': () => import('@arcgis/map-components/components/arcgis-editor'),
    'arcgis-elevation-profile': () => import('@arcgis/map-components/components/arcgis-elevation-profile'),
    'arcgis-expand': () => import('@arcgis/map-components/components/arcgis-expand'),
    'arcgis-feature': () => import('@arcgis/map-components/components/arcgis-feature'),
    'arcgis-feature-form': () => import('@arcgis/map-components/components/arcgis-feature-form'),
    'arcgis-feature-next': () => import('@arcgis/map-components/components/arcgis-feature-next'),
    'arcgis-feature-table': () => import('@arcgis/map-components/components/arcgis-feature-table'),
    'arcgis-feature-templates': () => import('@arcgis/map-components/components/arcgis-feature-templates'),
    'arcgis-feature-templates-legacy': () => import('@arcgis/map-components/components/arcgis-feature-templates-legacy'),
    'arcgis-features': () => import('@arcgis/map-components/components/arcgis-features'),
    'arcgis-features-next': () => import('@arcgis/map-components/components/arcgis-features-next'),
    'arcgis-floor-filter': () => import('@arcgis/map-components/components/arcgis-floor-filter'),
    'arcgis-fullscreen': () => import('@arcgis/map-components/components/arcgis-fullscreen'),
    'arcgis-grid-controls': () => import('@arcgis/map-components/components/arcgis-grid-controls'),
    'arcgis-histogram': () => import('@arcgis/common-components/components/arcgis-histogram'),
    'arcgis-histogram-range-slider': () => import('@arcgis/map-components/components/arcgis-histogram-range-slider'),
    'arcgis-home': () => import('@arcgis/map-components/components/arcgis-home'),
    'arcgis-layer-list': () => import('@arcgis/map-components/components/arcgis-layer-list'),
    'arcgis-layer-list-next': () => import('@arcgis/map-components/components/arcgis-layer-list-next'),
    'arcgis-legend': () => import('@arcgis/map-components/components/arcgis-legend'),
    'arcgis-line-of-sight': () => import('@arcgis/map-components/components/arcgis-line-of-sight'),
    'arcgis-link-chart': () => import('@arcgis/map-components/components/arcgis-link-chart'),
    'arcgis-link-chart-layout-switcher': () => import('@arcgis/map-components/components/arcgis-link-chart-layout-switcher'),
    'arcgis-link-chart-nonspatial-visibility-toggle': () => import('@arcgis/map-components/components/arcgis-link-chart-nonspatial-visibility-toggle'),
    'arcgis-locate': () => import('@arcgis/map-components/components/arcgis-locate'),
    'arcgis-measurement-content': () => import('@arcgis/map-components/components/arcgis-measurement-content'),
    'arcgis-oriented-imagery-viewer': () => import('@arcgis/map-components/components/arcgis-oriented-imagery-viewer'),
    'arcgis-popup': () => import('@arcgis/map-components/components/arcgis-popup'),
    'arcgis-print': () => import('@arcgis/map-components/components/arcgis-print'),
    'arcgis-scale-bar': () => import('@arcgis/map-components/components/arcgis-scale-bar'),
    'arcgis-scale-range-slider': () => import('@arcgis/map-components/components/arcgis-scale-range-slider'),
    'arcgis-search': () => import('@arcgis/map-components/components/arcgis-search'),
    'arcgis-search-result-renderer': () => import('@arcgis/map-components/components/arcgis-search-result-renderer'),
    'arcgis-shadow-cast': () => import('@arcgis/map-components/components/arcgis-shadow-cast'),
    'arcgis-sketch': () => import('@arcgis/map-components/components/arcgis-sketch'),
    'arcgis-slice': () => import('@arcgis/map-components/components/arcgis-slice'),
    'arcgis-slider': () => import('@arcgis/common-components/components/arcgis-slider'),
    'arcgis-slider-binary-color-size-legacy': () => import('@arcgis/map-components/components/arcgis-slider-binary-color-size-legacy'),
    'arcgis-slider-classed-color-legacy': () => import('@arcgis/map-components/components/arcgis-slider-classed-color-legacy'),
    'arcgis-slider-classed-size-legacy': () => import('@arcgis/map-components/components/arcgis-slider-classed-size-legacy'),
    'arcgis-slider-color-legacy': () => import('@arcgis/map-components/components/arcgis-slider-color-legacy'),
    'arcgis-slider-color-size-legacy': () => import('@arcgis/map-components/components/arcgis-slider-color-size-legacy'),
    'arcgis-slider-heatmap-legacy': () => import('@arcgis/map-components/components/arcgis-slider-heatmap-legacy'),
    'arcgis-slider-opacity-legacy': () => import('@arcgis/map-components/components/arcgis-slider-opacity-legacy'),
    'arcgis-slider-scale-range': () => import('@arcgis/map-components/components/arcgis-slider-scale-range'),
    'arcgis-slider-size-legacy': () => import('@arcgis/map-components/components/arcgis-slider-size-legacy'),
    'arcgis-snapping-controls': () => import('@arcgis/map-components/components/arcgis-snapping-controls'),
    'arcgis-swipe': () => import('@arcgis/map-components/components/arcgis-swipe'),
    'arcgis-table-list': () => import('@arcgis/map-components/components/arcgis-table-list'),
    'arcgis-time-slider': () => import('@arcgis/map-components/components/arcgis-time-slider'),
    'arcgis-time-zone-label': () => import('@arcgis/map-components/components/arcgis-time-zone-label'),
    'arcgis-track': () => import('@arcgis/map-components/components/arcgis-track'),
    'arcgis-utility-network-associations': () => import('@arcgis/map-components/components/arcgis-utility-network-associations'),
    'arcgis-utility-network-trace': () => import('@arcgis/map-components/components/arcgis-utility-network-trace'),
    'arcgis-utility-network-trace-analysis': () => import('@arcgis/map-components/components/arcgis-utility-network-trace-analysis'),
    'arcgis-utility-network-validate-network-topology': () => import('@arcgis/map-components/components/arcgis-utility-network-validate-network-topology'),
    'arcgis-utility-network-validate-topology': () => import('@arcgis/map-components/components/arcgis-utility-network-validate-topology'),
    'arcgis-value-picker': () => import('@arcgis/map-components/components/arcgis-value-picker'),
    'arcgis-value-picker-legacy': () => import('@arcgis/map-components/components/arcgis-value-picker-legacy'),
    'arcgis-version-management': () => import('@arcgis/map-components/components/arcgis-version-management'),
    'arcgis-version-management-service-item': () => import('@arcgis/map-components/components/arcgis-version-management-service-item'),
    'arcgis-version-management-version-list': () => import('@arcgis/map-components/components/arcgis-version-management-version-list'),
    'arcgis-version-management-version-properties': () => import('@arcgis/map-components/components/arcgis-version-management-version-properties'),
    'arcgis-video': () => import('@arcgis/map-components/components/arcgis-video'),
    'arcgis-video-player': () => import('@arcgis/map-components/components/arcgis-video-player'),
    'arcgis-volume-measurement': () => import('@arcgis/map-components/components/arcgis-volume-measurement'),
    'arcgis-weather': () => import('@arcgis/map-components/components/arcgis-weather'),
};

const mapComponentLoadPromises: Partial<Record<string, Promise<void>>> = {};

/**
 * Loads the module that defines `tag`'s custom element, once per tag, so a widget can await its element
 * before it reads or writes anything on it.
 */
export function loadMapComponent(tag: string): Promise<void> {
    const loaded = Object.hasOwn(mapComponentLoadPromises, tag) ? mapComponentLoadPromises[tag] : undefined;

    if (loaded !== undefined) {
        return loaded;
    }

    const loader = Object.hasOwn(mapComponentLoaders, tag) ? mapComponentLoaders[tag] : undefined;

    if (loader === undefined) {
        // A sub-element its parent's module registers - the print and video-player panels are the bulk of
        // them - so there is nothing to load and nothing to wait for.
        return Promise.resolve();
    }

    const pending = loader().then(() => undefined, (error: unknown) => {
        // A failed load is not remembered, so the next widget of this tag retries rather than inheriting
        // the failure.
        delete mapComponentLoadPromises[tag];

        throw error;
    });

    mapComponentLoadPromises[tag] = pending;

    return pending;
}
// endregion map-component-imports

import type {
    DotNetExtent,
    DotNetGeometry,
    DotNetGraphic,
    DotNetPoint,
    DotNetPolygon,
    DotNetPolyline,
    DotNetPopupTemplate,
    DotNetSpatialReference,
    MapCollection
} from './definitions';
import * as MapComponents from '@arcgis/map-components';
import * as Calcite from '@esri/calcite-components';
import * as esriNS from '@arcgis/core/kernel.js';
import * as locator from '@arcgis/core/rest/locator';
import * as reactiveUtils from '@arcgis/core/core/reactiveUtils';
import * as projectOperator from '@arcgis/core/geometry/operators/projectOperator';
import {
    createOneShotRelease,
    releaseExtentNotifications,
    suppressExtentNotifications,
    withAwaitedSuppression
} from './extentSuppression';
import {
    anyViewParameterChanged,
    rememberDeclaredViewParameters,
    takeDeclaredViewParameterChanges
} from './declaredViewParameters';
import * as route from '@arcgis/core/rest/route';
import * as serviceArea from '@arcgis/core/rest/serviceArea';
import type Accessor from '@arcgis/core/core/Accessor';
import type ArcGisSymbol from '@arcgis/core/symbols/Symbol';
import Camera from '@arcgis/core/Camera';
import Color from '@arcgis/core/Color';
import esriConfig from '@arcgis/core/config';
import type FeatureLayer from '@arcgis/core/layers/FeatureLayer';
import FeatureSet from '@arcgis/core/rest/support/FeatureSet';
import Graphic from '@arcgis/core/Graphic';
import type VectorTileGraphicOrigin from '@arcgis/core/graphic/VectorTileGraphicOrigin';
import type GraphicsLayer from '@arcgis/core/layers/GraphicsLayer';
import type Layer from '@arcgis/core/layers/Layer';
import Map from '@arcgis/core/Map';
import MapView from '@arcgis/core/views/MapView';
import {ArcgisMap} from '@arcgis/map-components/components/arcgis-map';
import {ArcgisScene} from '@arcgis/map-components/components/arcgis-scene';
// The default root controls stay eager: markup renders them, possibly after startup when a `Show*`
// parameter turns on, and no widget payload exists to load their module from. The generator leaves them out of the
// lazy loader region for the same reason.
import '@arcgis/map-components/components/arcgis-navigation-toggle';
import '@arcgis/map-components/components/arcgis-zoom';
// @ts-ignore
import normalizeUtils from '@arcgis/core/geometry/support/normalizeUtils';
import Point from '@arcgis/core/geometry/Point';
import Polygon from '@arcgis/core/geometry/Polygon';
import Polyline from '@arcgis/core/geometry/Polyline';
import Popup from '@arcgis/core/widgets/Popup';
import type PopupTemplate from '@arcgis/core/PopupTemplate';
import Portal from '@arcgis/core/portal/Portal';
import Query from '@arcgis/core/rest/support/Query';
import type RasterStretchRenderer from '@arcgis/core/renderers/RasterStretchRenderer';
import RouteParameters from '@arcgis/core/rest/support/RouteParameters';
import SceneView from '@arcgis/core/views/SceneView';
import ServiceAreaParameters from '@arcgis/core/rest/support/ServiceAreaParameters';
import SimpleRenderer from '@arcgis/core/renderers/SimpleRenderer';
import type SpatialReference from '@arcgis/core/geometry/SpatialReference';
import type TileLayer from '@arcgis/core/layers/TileLayer';
import type View from '@arcgis/core/views/View';
import WebMap from '@arcgis/core/WebMap';
import type Widget from '@arcgis/core/widgets/Widget';
import {parse} from 'protobufjs';
import {protoTypeDefinitions} from './geoblazorProto';
import {buildDotNetExtent, buildJsExtent} from './extent';
import {buildJsGraphic} from './graphic';
import {buildJsLayer} from './layer';
import {buildDotNetPoint, buildJsPoint} from './point';
import {buildDotNetSpatialReference} from './spatialReference';
import {buildDotNetGeometry, buildJsGeometry} from './geometry';
import {buildDotNetSymbol, buildJsSymbol, fetchSymbolFromWebStyleSymbol} from './symbol';
import {buildDotNetPopupTemplate} from './popupTemplate';
import MapViewWrapper from './mapView';
import {buildJsAttributes} from './attributes';
import {buildJsWidget} from './widget';
import ColorBackground from '@arcgis/core/webmap/background/ColorBackground';
import {buildJsColor} from './mapColor';
import {buildJsBasemap} from './basemap';
import type GeoJSONLayer from '@arcgis/core/layers/GeoJSONLayer';
import {
    addElementVisibilityWaiter,
    addHeadLink,
    arcGisObjectRefs,
    base64ToArrayBuffer,
    beginWidgetBuild,
    buildSerializedEventArgument,
    cancelWidgetBuild,
    checkHeadLink,
    dotNetRefs,
    endWidgetBuild,
    generateSerializableJson,
    getCaptureIdAttributeName,
    isElementVisibilityWatch,
    isTeardownCancellation,
    isWidgetBuildCurrent,
    isWidgetBuildSuperseded,
    jsObjectRefs,
    logUncaughtError,
    lookupGeoBlazorId,
    markGeoBlazorTeardown,
    releaseClaimsFor,
    removeHeadLink,
    replaceMapPart,
    sanitize,
    setComponentVisibility,
    setCursor,
    setProperty,
    unwindMapComponentRegistrations
} from './geoBlazor';
import type { MapComponentRegistrationOwner } from './geoBlazor';
import type {LogInterceptor, ScreenPoint} from '@arcgis/core/core/types';
import type {Screenshot} from '@arcgis/core/views/types';
import GeometryEngineWrapper from './geometryEngine';
import ProjectionWrapper from './projectionEngine';
import SceneViewWrapper from './sceneView';
import { setEventListeners, setViewEvents } from './view';
import {registerElementRefReviver} from './elementRefReviver';
import {createRegistryOfRegistries, geometryOrGraphicAnchor} from './indexedObjectRegistry';
// endregion

// Every Calcite tag, ArcGIS's own included, is registered by a lazy stub from here (see `calciteRegistration.ts`).
// Placed after the imports above only so that a module which registers a Calcite class earlier keeps it: the loader
// skips a tag that is defined. Nothing in this file does, because the build strips ArcGIS's side-effect Calcite
// imports, so the order is a courtesy rather than a dependency.
import './calciteRegistration';

// Support receiving ElementRef instances as args in interop calls. This reviver registers when the
// Core module loads, which is every application, instead of only when the Pro module loaded.
function getElementByCaptureId(referenceCaptureId: string): Element | null {
    const selector = `[${getCaptureIdAttributeName(referenceCaptureId)}]`;

    return document.querySelector(selector);
}

registerElementRefReviver(DotNet, getElementByCaptureId);

// region exports

// re-export imported types
export {
    esriConfig,
    Graphic,
    Color,
    Point,
    Polyline,
    Polygon,
    normalizeUtils,
    Portal,
    SimpleRenderer,
    buildJsLayer,
    buildJsGeometry,
    buildJsGraphic,
    buildJsSymbol,
    fetchSymbolFromWebStyleSymbol,
    reactiveUtils
};


// GeometryEngineWrapper lazy-imports each operator and the legacy geometryEngine module on demand, so no
// deprecated module loads at startup. It never reads `this.component`.
export const geometryEngine: GeometryEngineWrapper = new GeometryEngineWrapper({});
// ArcGIS 5.x removed the `geometry/projection` module; ProjectionWrapper now imports
// `geometry/operators/projectOperator` itself per call and never reads `this.component`.
export const projectionEngine: ProjectionWrapper = new ProjectionWrapper(null);

export const popupTemplateRefs: Record<string, Accessor> = {};
// Each group holds its graphics weakly: a graphic a view or layer displays stays registered, and one only a query
// readback registered is released once nothing uses it. See indexedObjectRegistry.ts.
export const graphicsRefs: Record<string, Record<string, Graphic>> =
    createRegistryOfRegistries({ anchorOf: geometryOrGraphicAnchor }) as Record<string, Record<string, Graphic>>;
export const actionHandlers: Record<string, any> = {};
export let queryLayer: FeatureLayer;
export let blazorServer: boolean = false;

// region module variables
export let eventRateLimitInMilliseconds: number | null = null;
export let pointerDown: boolean = false;

// endregion

// region functions
export function getArcGISVersion() {
    return esriNS.version;
}

export function setPointerDown(value: boolean): void {
    pointerDown = value;
}

export async function setSublayerProperty(layerObj: any, sublayerId: number, prop: string, value: any) {
    const sublayer = (layerObj as TileLayer)?.sublayers?.find(sl => sl.id === sublayerId);
    if (hasValue(sublayer)) {
        await setProperty(sublayer, prop, value);
    }
}

export async function setSublayerPopupTemplate(
    layerObj: any,
    sublayerId: number,
    popupTemplate: any,
    layerId: string | null,
    viewId: string
) {
    const sublayer = (layerObj as TileLayer)?.sublayers?.find(sl => sl.id === sublayerId);
    if (hasValue(sublayer) && hasValue(popupTemplate)) {
        const {buildJsPopupTemplate} = await import('./popupTemplate');
        sublayer!.popupTemplate = await buildJsPopupTemplate(popupTemplate, layerId, viewId) as PopupTemplate;
    }
}

export function setAssetsPath(path: string) {
    if (path !== undefined && path !== null && esriConfig.assetsPath !== path) {
        esriConfig.assetsPath = path;
        MapComponents.setAssetPath(path);
        Calcite.setAssetPath(path);
    }
}

export function setTheme(theme: string | null, _viewId): string | null {
    if (hasValue(theme)) {
        if (theme === 'dark') {
            removeHeadLink('/esri/themes/light/main.css');
            addHeadLink(`${esriConfig.assetsPath}/esri/themes/dark/main.css`);
        } else {
            removeHeadLink('/esri/themes/dark/main.css');
            addHeadLink(`${esriConfig.assetsPath}/esri/themes/light/main.css`);
        }
    } else if (checkHeadLink(`${esriConfig.assetsPath}/esri/themes/dark/main.css`)) {
        theme = 'dark';
    } else {
        theme = 'light';
        addHeadLink(`${esriConfig.assetsPath}/esri/themes/light/main.css`);
    }
    
    setAllComponentThemes(theme);
    
    return theme;
}

function setAllComponentThemes(theme: string | null): void {
    for (const key in arcGisObjectRefs) {
        try {
            if (arcGisObjectRefs[key].hasOwnProperty('container') || arcGisObjectRefs[key].hasOwnProperty('ui')) {
                setComponentTheme(theme, key);
            }
        } catch {
            // ignore errors for potentially disposed views or non-view objects in the arcGisObjectRefs
        }
    }
}

function setComponentTheme(theme, componentId: string): void {
    if (arcGisObjectRefs.hasOwnProperty(componentId)) {
        const component = arcGisObjectRefs[componentId] as MapView | SceneView | HTMLElement | null;
        if (hasValue(component)) {
            if ((component instanceof MapView || component instanceof SceneView)) {
                component!.container!.style.colorScheme = theme as string;
                if (theme === 'dark' && !component!.ui.container!.classList.contains('calcite-mode-dark')) {
                    // if the view was already rendered, this class is missed and needs adding
                    component!.ui.container!.classList.add('calcite-mode-dark');
                } else if (theme !== 'dark' && component!.ui.container!.classList.contains('calcite-mode-dark')) {
                    component!.ui.container!.classList.remove('calcite-mode-dark');
                }
            }

            if (component instanceof HTMLElement) {
                if (theme === 'dark' && !component.classList.contains('calcite-mode-dark')) {
                    component.classList.add('calcite-mode-dark');
                } else if (theme !== 'dark' && component.classList.contains('calcite-mode-dark')) {
                    component.classList.remove('calcite-mode-dark');
                }

                if (hasValue(component!.parentElement)) {
                    component!.parentElement!.style.colorScheme = theme as string;
                }
            }
        }
    }
}


// A widget build interrupted by teardown is an expected cancellation, not an error for the console.
function logWidgetBuildError(widget: any, error: unknown): void {
    if (isTeardownCancellation(error)) {
        console.debug(`Ignoring widget build error for ${widget.type} after teardown: ${error}`);
    } else {
        console.error(`Error adding widget ${widget.type}: ${error}`, (error as Error)?.stack);
    }
}

export async function buildArcGisMapView(abortSignal: AbortSignal, gbView: any, viewId: string, mapType: string,
    buildId: number = 0, retry: boolean = false)
    : Promise<MapViewWrapper | SceneViewWrapper | null> {
    // Order of operations in this function is very important
    // do not change without significant testing.

    blazorServer = gbView.isServer;
    eventRateLimitInMilliseconds = gbView.eventRateLimitInMilliseconds;
    const dotNetRef = gbView.dotNetComponentReference;

    // A legacy MapView serializes the map as `gbView.map` and its widgets as `gbView.widgets`. A top-level Map is
    // both the view and the map, so its own members are the map document and its widgets arrive as `rootWidgets`.
    const mapDocument = hasValue(gbView.map) ? gbView.map : gbView;
    const widgets: any[] = gbView.widgets ?? gbView.rootWidgets ?? [];
    
    const interceptorName = `mapViewInterceptor_${viewId.replace(/-/g, '_')}`;
    const existingInterceptor = esriConfig.log.interceptors
        .find(i => i.name === interceptorName);
    const index = esriConfig.log.interceptors.indexOf(existingInterceptor!);
    if (index >= 0) {
        esriConfig.log.interceptors.splice(index, 1);
    }

    const newInterceptor = new Function('logUncaughtError',
        `return function ${interceptorName}(level, module, ...args) {
            return logUncaughtError(level, module, '${viewId}', ...args);
        }`);
    // held so the abort unwind below can prove the registered interceptor is this build's own
    const interceptor = newInterceptor(logUncaughtError) as LogInterceptor;
    esriConfig.log.interceptors.unshift(interceptor);

    if (GraphicCollectionSerializationRecord === undefined) {
        loadProtobuf();
    }

    checkConnectivity(viewId);

    // What this build has registered so far, so the unwind below can compare each entry against it
    // and refuse to delete one a later build for the same id has already installed.
    const owned: MapComponentRegistrationOwner = {interceptor, build: abortSignal};

    // Every abort checkpoint below returns through this. An abort is a re-render or a disposal in
    // almost every real case, and both of those clean up or overwrite this id's registrations, which
    // is why leaving them behind went unnoticed. Neither covers the case where the abort is followed
    // by no disposal and no rebuild for this id, and then dotNetRefs[viewId] holds a
    // DotNetObjectReference for as long as the page lives.
    const abortBuild = (): null => {
        // The Map is registered under the map's own id. At the checkpoints before step 4 that
        // entry still belongs to the previous render, so only this build's own Map may be dropped.
        // At the checkpoint between steps 4 and 5 the build still owns the Map: nothing was assigned
        // to the element yet, so dropping the entry leaves it unreferenced and the build returns it
        // for collection. From step 5 the web component holds the Map and destroys it with the view,
        // so an abort must leave it alive.
        if (arcGisObjectRefs[mapDocument.id] === owned.map) {
            delete arcGisObjectRefs[mapDocument.id];
        }

        unwindMapComponentRegistrations(viewId, owned);

        return null;
    };

    if (abortSignal.aborted) {
        return abortBuild();
    }

    dotNetRefs[viewId] = dotNetRef;
    owned.dotNetRef = dotNetRef;

    // 1. Find the <arcgis-map> or <arcgis-scene> component in the DOM
    const mapComponent: ArcgisMap | ArcgisScene = document.querySelector(`#map-container-${viewId}`) as ArcgisMap | ArcgisScene;

    if (!hasValue(mapComponent)) {
        // if the map component is not found, we cannot create a view
        throw new Error(`Map component with id ${viewId} not found.`);
    }

    // Every widget element module is lazy, and the widgets the Razor markup renders inside this map
    // are already in the DOM before any widget payload exists. Sweeping this map's own subtree once, here, upgrades
    // them before the build reads or writes any of them. Another map's elements are its own build's concern, so one
    // failed module on the page cannot fail this map. A tag with no loader resolves immediately.
    await loadRenderedMapComponentElements(mapComponent);

    if (abortSignal.aborted) {
        return abortBuild();
    }

    // 2. Set the spatial reference
    let spatialRef: SpatialReference | null = null;
    if (hasValue(gbView.spatialReference)) {
        const {buildJsSpatialReference} = await import('./spatialReference');

        if (abortSignal.aborted) {
            return abortBuild();
        }

        spatialRef = buildJsSpatialReference(gbView.spatialReference) as SpatialReference;
        mapComponent.spatialReference = spatialRef;
    }

    if (abortSignal.aborted) {
        return abortBuild();
    }

    // 3. Create the basemap (Basemap/ArcGISDefaultBasemap live on the Map, not the View)
    const basemap = hasValue(mapDocument.basemap)
        ? await buildJsBasemap(mapDocument.basemap, null, viewId)
        : hasValue(mapDocument.arcGISDefaultBasemap)
            ? mapDocument.arcGISDefaultBasemap
            : undefined;

    // 4. Create the map object
    // Drop the previous render's map registration, so this is always a fresh build
    // (see the cache guard in buildJsWebMap).
    delete arcGisObjectRefs[mapDocument.id];
    let map: Map | WebMap | null = null;
    // A scene's latitude/longitude shorthand is built here but applied after the element is ready (step 10),
    // because the element's own camera lands on the view afterwards and overwrites anything set earlier.
    let declaredSceneCamera: Camera | null = null;

    if (mapComponent instanceof ArcgisMap) {
        if (mapType === 'webmap') {
            const {buildJsWebMap} = await import('./webMap');
            map = await buildJsWebMap(mapDocument, null, viewId);
        } else {
            map = await buildViewMapWithProperties(mapDocument, basemap,
                await buildJsMapGround(mapDocument.ground, viewId));
        }

        if (hasValue(gbView.rotation)) {
            mapComponent.rotation = gbView.rotation!;
        }
    } else // this check is required for ESBuild to not throw away the ArcgisScene import
        // noinspection SuspiciousTypeOfGuard
        if (mapComponent instanceof ArcgisScene) {
            if (mapType === 'webscene') {
                const {buildJsWebScene} = await import('./webScene');
                map = await buildJsWebScene(mapDocument, null, viewId);
            } else {
                // Plain Scenes and legacy SceneView maps require ground regardless of their map type.
                map = new Map({
                    basemap: basemap,
                    // a ground is required for a SceneView, so we set a default one if none is provided
                    // TODO: Make Ground an object in GeoBlazor, give it a default value for Scenes
                    // the document's own ground comes first, which is the Scene itself for a top-level <Scene>
                    ground: await buildJsMapGround(mapDocument.ground ?? gbView.ground, viewId) ?? 'world-elevation'
                });
            }

            // The 3D view settings a top-level <Scene> (or a SceneView) carries. viewingMode and
            // alphaCompositingEnabled only take effect before the element builds its view, so they
            // are set here rather than through the wrapper's runtime setters.
            if (hasValue(gbView.viewingMode)) {
                mapComponent.viewingMode = gbView.viewingMode;
            }
            if (hasValue(gbView.alphaCompositingEnabled)) {
                mapComponent.alphaCompositingEnabled = gbView.alphaCompositingEnabled;
            }
            if (hasValue(gbView.qualityProfile)) {
                mapComponent.qualityProfile = gbView.qualityProfile;
            }
            if (hasValue(gbView.clippingArea)) {
                mapComponent.clippingArea = buildJsExtent(gbView.clippingArea);
            }
            if (hasValue(gbView.environment)) {
                const {buildJsSceneViewEnvironment} = await import('./sceneViewEnvironment');
                mapComponent.environment = await buildJsSceneViewEnvironment(gbView.environment);
            }

            // An explicit Camera is the full observation point, so it wins over the latitude/longitude/tilt shorthand.
            if (hasValue(gbView.camera)) {
                const {buildJsCamera} = await import('./camera');
                mapComponent.camera = buildJsCamera(gbView.camera);
            } else if (hasValue(gbView.latitude) && hasValue(gbView.longitude)) {
                declaredSceneCamera = new Camera({
                    position: await buildPointInSpatialReference(
                        gbView.latitude as number,
                        gbView.longitude as number,
                        gbView.zIndex as number ?? 0,
                        spatialRef),
                    tilt: gbView.tilt as number ?? 0
                });
                mapComponent.camera = declaredSceneCamera;
            }
        }

    // store for lookup under the MAP's id (not the view's id, which is set to the view below).
    // Step 9 (addArcGisLayer) looks the map up by mapDocument.id, so it must be registered here.
    arcGisObjectRefs[mapDocument.id] = map;
    owned.map = map;

    // A removed element is the other way a build is abandoned: the page navigated away before .NET's abort reached this
    // build. Lumina destroys a disconnected element after a second, and assigning `map` to a destroyed element throws
    // ("setting 'A'") out of the build.
    if (abortSignal.aborted || !mapComponent.isConnected) {
        return abortBuild();
    }

    // 5. set the web component's map object. This destroys the map the component built for itself,
    // so preserve anything attached to it that nothing else will restore (see below for why the
    // destroy cannot be avoided). Guarded so a future path that reuses the component's map no-ops.
    if (mapComponent.map !== map) {
        preserveLayersAcrossMapSwap(mapComponent, map);
        mapComponent.map = map;
    }

    // the web component should now also have a view property that is constructed but not loaded
    // 6. Copy the web component's view locally and into the arcGisObjectRefs for lookups
    const view: MapView | SceneView = mapComponent.view;
    arcGisObjectRefs[viewId] = view;
    owned.view = view;
    // The build applies its own view properties and settles over a few frames. Suppression belongs to this view, so the
    // reports it makes while building are dropped for it alone and never for another map on the page. The release is
    // one-shot and also runs from a deadline: a view that never settles must not stay muted, and a late settle must not
    // release the count an overlapping navigation took.
    if (hasValue(view)) {
        const releaseBuild = createOneShotRelease(view);
        buildSuppressionReleases.set(view, releaseBuild);
        suppressExtentNotifications(view);
        setTimeout(releaseBuild, buildSuppressionLifetimeMilliseconds);
    }

    if (abortSignal.aborted) {
        return abortBuild();
    }

    // 6.5 Wire the ArcGIS view events onto the web-component view.
    // The generated buildJsMapView/buildJsSceneView builders only wire events onto a freshly
    // constructed `new MapView()/new SceneView()`; this render path uses the web component's own
    // view, so we wire the events directly here. This MUST happen before layers are added (step 9)
    // so that `layerview-create` is captured as each layer renders — the C# test harness's
    // WaitForLayerToRender awaits OnLayerViewCreate, and OnLayerViewCreate would otherwise never fire.
    await setEventListeners(view, dotNetRef, gbView.eventRateLimitInMilliseconds);
    await setViewEvents(view, gbView, dotNetRef, viewId, gbView.eventRateLimitInMilliseconds);

    if (abortSignal.aborted) {
        return abortBuild();
    }

    // 7. Set view properties
    await setupView(
        abortSignal,
        view,
        viewId,
        dotNetRef,
        gbView.longitude,
        gbView.latitude,
        gbView.zoom,
        gbView.scale,
        gbView.spatialReference,
        gbView.constraints,
        gbView.extent,
        buildId,
        gbView.highlights,
        gbView.theme
    );

    if (abortSignal.aborted) {
        return abortBuild();
    }

    const viewWrapper = view instanceof SceneView
        ? new SceneViewWrapper(view)
        : new MapViewWrapper(view);
    // geoBlazorId is required by the generated wrapper's `mapComponent` accessor to locate the
    // <arcgis-map>/<arcgis-scene> element (#map-container-${geoBlazorId}) for web-component-origin
    // property/method calls. The primary view path constructs the wrapper directly (bypassing the
    // buildJs*Generated path that would otherwise set it), so populate it here.
    viewWrapper.geoBlazorId = viewId;
    viewWrapper.viewId = viewId;

    // 7.5 Every remaining view-level property the payload carries. The generated updateComponent
    // knows every member the component's payload sends and how to build its value, so running it
    // here is what keeps the set of applied properties identical to the generated one instead of a
    // hand-maintained list that a new ArcGIS member silently misses. It also leaves
    // out the members ArcGIS declares getter-only, which a write to would throw on in strict mode.
    await viewWrapper.updateComponent(viewPayloadForUpdate(gbView));

    if (abortSignal.aborted) {
        return abortBuild();
    }

    // The build has now given the view every view-level value this page declares, so record them as the baseline
    // `updateView` compares against. Without this the first render after the build reads the whole payload as new,
    // and a `goTo` that ran in between — from `OnViewRendered`, or from anywhere that navigates before that render —
    // is undone by it.
    rememberDeclaredViewParameters(view, gbView);

    // 8. Register popup widget first before adding layers to not overwrite the popupTemplates
    const popupWidget = widgets.find(w => w.type === 'popup');
    if (hasValue(popupWidget)) {
        // The popup's element module is lazy now. A failed chunk leaves the view's default popup in
        // place rather than failing the whole map build; addWidget releases its own build state on the way out.
        try {
            await addWidget(popupWidget, viewId, gbView.theme);
        } catch (error) {
            console.warn('Could not build the custom popup; the view keeps its default popup.', error);
        }
    }

    if (abortSignal.aborted) {
        return abortBuild();
    }

    // 9. Add layers to the map
    if (hasValue(mapDocument.layers)) {
        // add layers in reverse order to match the expected order in the map
        for (let i = mapDocument.layers.length - 1; i >= 0; i--) {
            const layerObject = mapDocument.layers[i];
            await addArcGisLayer(layerObject, mapDocument.id, viewId);
            if (abortSignal.aborted) {
                return abortBuild();
            }
        }
    }

    // 10. Wait for the map to render
    if (!mapComponent.ready) {
        await mapComponent.viewOnReady();
    }

    // 10.25 Apply the SceneView camera built from the latitude/longitude shorthand only when the element did not
    // already apply it. Step 4 assigns it on the element so the view starts at the declared place; the element can
    // lose that camera while it becomes ready, so this fallback restores it without snapping a view that already
    // started there.
    if (declaredSceneCamera !== null && !sceneCameraApplied(view.camera, declaredSceneCamera)) {
        view.camera = declaredSceneCamera;
    }

    // 10.5 Apply a scene's scale or zoom, which nothing else does. A SceneView's zoom is derived from the camera's
    // altitude, and step 4 builds that camera from the latitude/longitude shorthand with an altitude of ZIndex,
    // which is 0 unless the markup names an elevation. So a scene declared Zoom="1" kept the element's own default
    // and opened hard against the camera, 24.7 instead of 1. Assigning zoom now moves the camera along its existing
    // position and tilt to the altitude the zoom implies, the same assignment setZoom() makes at runtime. It has to
    // come after viewOnReady: earlier, the element's own camera lands on the view afterwards and overwrites it. An
    // explicit Camera is the full observation point, so it still wins over the zoom.
    if (view instanceof SceneView && !hasValue(gbView.camera)) {
        if (hasValue(gbView.scale)) {
            view.scale = gbView.scale as number;
        } else if (hasValue(gbView.zoom)) {
            view.zoom = gbView.zoom as number;
        }
    }

    // Apply a WebMap's saved initial rotation. The arcgis-map web component does not proxy the
    // saved viewpoint's `rotation` to the live view (unlike center/zoom/scale/extent), so a rotated
    // WebMap loads at rotation 0. Only when no explicit C# Rotation was provided (that path sets
    // mapComponent.rotation earlier).
    // `rotation` is a MapView member; a SceneView has none, so the narrowing is what keeps the read and the
    // write below type-correct.
    if (map instanceof WebMap && view instanceof MapView && !hasValue(gbView.rotation)) {
        const savedViewpoint = (map as WebMap).initialViewProperties?.viewpoint;
        if (hasValue(savedViewpoint?.rotation) && savedViewpoint!.rotation !== view.rotation) {
            view.rotation = savedViewpoint!.rotation;
        }
    }

    // A view without a UI view is also what a navigation away leaves behind. That is an abandoned build, not the ArcGIS
    // error the reset below recovers from, and resetting would rebuild an element on a page that is going away.
    if (!mapComponent.isConnected) {
        return abortBuild();
    }

    if (!view.ui.view) {
        // this state happens after an internal ArcGIS error, we need to reload everything
        if (retry) {
            resetMapComponent(viewId);
            throw new Error('Map component view is in an invalid state. This often occurs after an error on navigation. We suggest catching this exception and re-rendering the MapView.');
        } else {
            if (abortSignal.aborted) {
                return abortBuild();
            }

            // The first view's report stopped the build clock. Ask .NET to confirm this build is
            // still current and live, and to arm a fresh deadline for the retry, before replacing
            // the element or starting the retry.
            const accepted = await dotNetRef.invokeMethodAsync('OnJsViewInitialized', buildId, true);

            if (!accepted || abortSignal.aborted) {
                return abortBuild();
            }

            resetMapComponent(viewId);

            const retryResult = await buildArcGisMapView(abortSignal, gbView, viewId, mapType, buildId, true);

            // An aborted retry unwinds only what the retry itself registered - its owner record
            // knows nothing of this frame's entries, and the early checkpoints abort before it
            // replaces any of them. Whatever this frame registered is therefore still here, so it
            // drops its own before returning.
            return retryResult === null ? abortBuild() : retryResult;
        }
    }

    if (!hasValue(view.container)) {
        // someone navigated away or rerendered the page, the view is no longer valid
        return abortBuild();
    }

    if (abortSignal.aborted) {
        return abortBuild();
    }

    // 11. Add graphics directly to the view
    if (hasValue(gbView.graphics)) {
        for (let i = 0; i < gbView.graphics.length; i++) {
            const graphicObject = gbView.graphics[i];
            await addGraphic(graphicObject, viewId, null);
        }
    }

    if (abortSignal.aborted) {
        return abortBuild();
    }

    // 12. Add widgets; each positions itself via the `slot` its Razor markup rendered
    for (const widget of widgets.filter(w => w.type !== 'popup')) {
        if (abortSignal.aborted) {
            return abortBuild();
        }
        try {
            await addWidget(widget, viewId, gbView.theme);
        } catch (e) {
            logWidgetBuildError(widget, e);
        }
    }

    // The last widget's module load is a wait too, so a refresh or disposal can land after the loop's
    // final check.
    if (abortSignal.aborted) {
        return abortBuild();
    }

    return viewWrapper;
}

// GeoBlazor always builds its own Map and assigns it, which destroys the one the component created.
// That is deliberate, not an oversight: <arcgis-map>/<arcgis-scene> derives the view's spatial
// reference and constraints/LODs at the moment its `map` is set, and assigning `map` is what makes
// it (re)create the view. Configuring the component's existing map in place instead - by either
// `map.basemap = x` or `mapComponent.basemap = x` - leaves the view that was already built against a
// basemap-less map, stuck at spatialReference 4326 with null LODs and an unresolved zoom of -1, so
// nothing renders. Both variants were tried and both failed that way.
//
// The destroy is therefore unavoidable, and this repairs after it. Everything still attached when
// the old map is destroyed dies with it, so detach first, then re-attach only what GeoBlazor will
// not re-add itself.
function preserveLayersAcrossMapSwap(mapComponent: ArcgisMap | ArcgisScene, newMap: Map | WebMap | null): void {
    const existing = mapComponent.map as Map | null;
    if (!hasValue(existing) || !hasValue(newMap) || existing === newMap || existing!.destroyed) {
        return;
    }

    const detached = existing!.layers.filter(l => !l.destroyed).toArray();
    existing!.layers.removeAll();

    // Every layer GeoBlazor created is registered in arcGisObjectRefs, and step 9 re-adds those from
    // the .NET model - carrying them over would duplicate them on a Refresh(), where the element is
    // reused and this map is the previous render's. Anything unregistered belongs to a widget web
    // component and has no other owner to restore it.
    const unmanaged = detached.filter(l => lookupGeoBlazorId(l) === null);
    if (unmanaged.length > 0) {
        newMap!.layers.addMany(unmanaged);
    }
}

// Whether the view's <arcgis-map> or <arcgis-scene> element is still on the page. A build whose element is gone was
// abandoned by a navigation, so there is nothing left to reset or report.
export function isMapElementConnected(id: string): boolean {
    return document.querySelector(`#map-container-${id}`)?.isConnected === true;
}

// rebuilds the <arcgis-map> or <arcgis-scene> web component from scratch to clear any errors
export function resetMapComponent(id: string): void {
    const mapComponent: ArcgisMap | ArcgisScene = document.querySelector(`#map-container-${id}`) as ArcgisMap | ArcgisScene;
    if (!hasValue(mapComponent)) {
        return;
    }
    const parentContainer = mapComponent.parentElement;
    const newComponent = document.createElement(mapComponent.tagName);
    newComponent.className = 'map-container';
    newComponent.id = `map-container-${id}`;
    const knownAttributes = ['id', 'class', 'style', 'hydrated'];
    const attrs = mapComponent.getAttributeNames()
        .filter(a => !knownAttributes.includes(a));
    
    for (const attr of attrs) {
        const value = mapComponent.getAttribute(attr);
        newComponent.setAttribute(attr, value ?? '');
    }
    
    parentContainer!.replaceChild(newComponent, mapComponent);
    mapComponent.destroy();
}

// Builds the Map the view will use, from the payload the component handed over, minus the parts this build path
// owns. buildView decides the basemap and the ground itself (a FeatureLayer-only basemap and a scene's default
// ground are its own choices) and adds the layers one at a time in step 9, so those four fields are removed before
// the map builder sees them. The map itself is constructed here rather than handed in by the component: buildView
// needs a core @arcgis/core/Map before the view exists, and the component's wrapper holds the <arcgis-map> element.
// Every other map property still has to travel with the map at construction, the way the wrapper's own builder
// applies it, so it goes through the one generated routine both callers share; otherwise it is dropped at initial
// build and only an explicit setter call ever applies it.
async function buildViewMapWithProperties(mapDocument: any, basemap: any, ground: any): Promise<Map> {
    const {applyCoreMapProperties} = await import('./map');
    const payload: any = {...mapDocument};

    delete payload.basemap;
    delete payload.ground;
    delete payload.layers;
    delete payload.analyses;

    // No layer and no view: the layers arrive one at a time below, and the view is not registered under its id yet.
    const map = new Map();
    await applyCoreMapProperties(map, payload, null, null);

    if (hasValue(basemap)) {
        replaceMapPart(map, 'basemap', basemap);
    }

    if (hasValue(ground)) {
        replaceMapPart(map, 'ground', ground);
    }

    return map;
}

// The part of the payload the generated view `updateComponent` may apply at initial build: everything except the
// members this build path owns. This is a deny-list on purpose. `updateComponent` is generated from the component's
// own property surface, so a view-level member ArcGIS adds later arrives in it without anyone editing this file;
// only a member the build sets somewhere else has to be named here, and that happens exactly when the build gains
// that step. Naming the members to apply instead is what let `magnifier`, `padding` and `navigation` reach only the
// payload.
function viewPayloadForUpdate(gbView: any): any {
    const payload: any = {...gbView};

    // The viewport. setupView applies these in a fixed order after the spatial reference is known (and projects
    // latitude/longitude into it), and the <arcgis-map>/<arcgis-scene> element applies rotation, viewingMode and the
    // rest of its own 3D settings before it builds the view, which is the only time it honours them.
    for (const owned of ['center', 'extent', 'zoom', 'scale', 'constraints', 'spatialReference', 'viewpoint',
        'rotation', 'camera', 'viewingMode', 'qualityProfile', 'alphaCompositingEnabled', 'clippingArea',
        'environment']) {
        delete payload[owned];
    }

    // Collections this build owns: the popup widget arrives in step 8, the graphics one at a time in step 11, and
    // setupView applies the highlights. Assigning the payload's copies here would add each of them twice.
    for (const owned of ['popup', 'graphics', 'highlights', 'analyses']) {
        delete payload[owned];
    }

    // `ui` belongs to the element's widget slots and ArcGIS 5 deprecates it; `theme` is GeoBlazor's own setting and
    // not a member of the view.
    delete payload.ui;
    delete payload.theme;

    return payload;
}

async function setupView(abortSignal: AbortSignal, view: MapView | SceneView, id: string, dotNetRef: any, 
    long: number | null, lat: number | null, zoom: number | null, scale: number | null,
    spatialRef: SpatialReference | null, constraints: any, extent: any, buildId: number,
    highlights?: any | null, theme?: string | null)
    : Promise<void> {
    if (abortSignal.aborted) {
        return;
    }

    if (hasValue(constraints)) {
        view.constraints = sanitize(constraints);
    }

    if (abortSignal.aborted) {
        return;
    }

    await dotNetRef.invokeMethodAsync('OnJsViewInitialized', buildId, false);

    if (abortSignal.aborted) {
        return;
    }

    waitForRender(id, theme!, dotNetRef, abortSignal);

    if (hasValue(highlights)) {
        await setHighlights(highlights, id);
    }

    if (abortSignal.aborted) {
        return;
    }

    if (abortSignal.aborted) {
        return;
    }

    if (view instanceof MapView) {
        // set the extent, center, zoom/scale after the spatial reference is set
        if (hasValue(extent) && (hasValue(extent.spatialReference) || hasValue(spatialRef))) {
            (view as MapView).extent = buildJsExtent(extent, spatialRef);
        } else {
            let center;

            if (hasValue(lat) && hasValue(long)) {
                if (hasValue(spatialRef)) {
                    // Latitude and longitude only place a point in WGS84 or Web Mercator. Given any other spatial
                    // reference, ArcGIS copies them into x and y unprojected, so build the point in WGS84 and project.
                    center = new Point({
                        latitude: lat as number,
                        longitude: long as number
                    });
                    center = await resetCenterToSpatialReference(center, spatialRef as SpatialReference);
                } else {
                    center = [long, lat];
                }
            }

            if (hasValue(center)) {
                (view as MapView).center = center;
            }

            if (hasValue(scale)) {
                (view as MapView).scale = scale!;
            } else if (hasValue(zoom)) {
                (view as MapView).zoom = zoom as number;
            }
        }

        if (abortSignal.aborted) {
            return;
        }
    }
}

export function registerGeoBlazorObject(jsObjectRef: any, geoBlazorId: string) {
    if (arcGisObjectRefs.hasOwnProperty(geoBlazorId)) {
        return;
    }
    jsObjectRefs[geoBlazorId] = jsObjectRef;
    arcGisObjectRefs[geoBlazorId] = typeof jsObjectRef.unwrap === 'function'
        ? jsObjectRef.unwrap()
        : jsObjectRef;
}

export function toMap(screenPoint: any, viewId: string): DotNetPoint | null {
    const view = arcGisObjectRefs[viewId] as MapView;
    const mapPoint = view.toMap(screenPoint);
    return buildDotNetPoint(mapPoint);
}

export function toScreen(mapPoint: any, viewId: string): ScreenPoint {
    const view = arcGisObjectRefs[viewId] as MapView;
    return view.toScreen(buildJsPoint(mapPoint) as Point) as ScreenPoint;
}

// Applies the view's declared center, zoom, rotation, and camera to the live view. A page re-renders after every event
// it handles and re-sends the same declared values each time, so this reads them as a request only when a value
// differs from the previous render (`declaredViewParameters.ts` keeps that per-view memory). Comparing against the
// live view instead cannot tell the two apart, and it undid every `goTo`: the view moved to the target, then the next
// render applied the unchanged markup values again and put it back.
//
// That comparison is the whole test. A declared value that changed is a deliberate request, so it applies even after
// the user panned the map or a `goTo` moved it: nothing latches a view here. An unchanged declaration never moves the
// view, which is what keeps a pan, a `goTo`, and a re-render from fighting the markup.
export async function updateView(viewObject: any): Promise<any> {
    const view = arcGisObjectRefs[viewObject.id] as View;

    if (!hasValue(view)) {
        return null;
    }

    const changes = takeDeclaredViewParameterChanges(view, viewObject);

    if (!anyViewParameterChanged(changes)) {
        // This render declares nothing new, so it must not move the view. Leaving `withProgrammaticNavigation` out
        // also matters: that marks the view as code-changing and mutes its extent reports for the settle window, and
        // a re-render is not a navigation.
        return buildViewExtentUpdate(view);
    }

    // A changed declaration is still only a request when the view can act on it. A zoom on a `SceneView`, a zoom the
    // page stopped declaring, or an elevation it stopped declaring changes the payload without assigning anything.
    // Running such a render inside `withProgrammaticNavigation` would mute the view's extent reports for the settle
    // window with nothing to report, so only a render that will assign a value counts as a navigation.
    const declaredCenter = hasValue(viewObject.latitude) && hasValue(viewObject.longitude);

    if (view instanceof MapView) {
        const applyCenter = changes.center && declaredCenter;
        // A commit can change the center and the zoom together, so the center branch below no longer implies that
        // the zoom the markup asked for is already in place. Each value is checked on its own.
        const applyZoom = changes.zoom && hasValue(viewObject.zoom) && viewObject.zoom !== view.zoom;
        const applyRotation = changes.rotation && hasValue(viewObject.rotation)
            && viewObject.rotation !== view.rotation;

        if (!applyCenter && !applyZoom && !applyRotation) {
            return buildViewExtentUpdate(view);
        }

        return withAwaitedProgrammaticNavigation(view, async () => {
            if (applyCenter) {
                view.center = new Point({
                    latitude: viewObject.latitude,
                    longitude: viewObject.longitude
                });
            }

            if (applyZoom) {
                view.zoom = viewObject.zoom;
            }

            if (applyRotation) {
                view.rotation = viewObject.rotation;
            }

            return buildViewExtentUpdate(view);
        });
    }

    // A scene has no rotation, no zoom the camera acts on, and no tilt until the camera exists, so every value it can
    // act on is decided on its own. A tilt the page omits or leaves unchanged is not a request: whatever tilt a
    // gesture or a `goTo` gave the camera stays.
    if (view instanceof SceneView) {
        const liveCamera = view.camera;
        const applyPosition = changes.center && declaredCenter;
        const applyTilt = liveCamera !== null && changes.tilt && hasValue(viewObject.tilt)
            && viewObject.tilt !== liveCamera.tilt;
        // A camera can carry a position without an elevation, so the assignment below needs one to write.
        const applyZIndex = liveCamera !== null && liveCamera.position !== null && changes.zIndex
            && hasValue(viewObject.zIndex) && viewObject.zIndex !== liveCamera.position.z;

        if (!applyPosition && !applyTilt && !applyZIndex) {
            return buildViewExtentUpdate(view);
        }

        return withAwaitedProgrammaticNavigation(view, async () => {
            let declaredPosition: Point | null = null;
            if (applyPosition) {
                // The live elevation is kept unless this render declared one: a page that stopped declaring the
                // elevation made no request about it. A point built with latitude and longitude only lands in the
                // right place when its spatial reference is geographic or Web Mercator; for a projected camera the
                // declared geographic point must be projected into that reference before it is assigned.
                declaredPosition = await buildPointInSpatialReference(
                    viewObject.latitude,
                    viewObject.longitude,
                    applyZIndex ? viewObject.zIndex : liveCamera?.position?.z,
                    liveCamera?.position?.spatialReference ?? view.spatialReference as SpatialReference);
            }

            // Clone after the projection so a camera change made while the projection loads is kept rather than
            // reverted to the camera captured before the await. A camera carries a heading and a field of view as
            // well as the position and tilt a page can declare, so the live camera is the base and only what this
            // render changed replaces it. That keeps the heading a `goTo` gave the scene, and it lets a scene in a
            // projected spatial reference - where a position has no latitude or longitude - still take a new tilt.
            const currentCamera = view.camera;
            const camera = currentCamera !== null
                ? currentCamera.clone()
                : new Camera({
                    tilt: viewObject.tilt
                });

            if (declaredPosition !== null) {
                camera.position = declaredPosition;
            } else if (applyZIndex && camera.position !== null) {
                // Cloning the position keeps its spatial reference, which a scene in a projected spatial reference
                // needs.
                camera.position = camera.position.clone();
                camera.position.z = viewObject.zIndex;
            }

            if (applyTilt) {
                camera.tilt = viewObject.tilt;
            }

            view.camera = camera;

            return buildViewExtentUpdate(view);
        });
    }
    return buildViewExtentUpdate(view);
}

// Builds a point from a geographic declaration in the target spatial reference. A Point only reads and writes
// latitude and longitude when its spatial reference is geographic or Web Mercator; for any projected reference,
// ArcGIS copies longitude into x and latitude into y without projecting, which loses the declared center. Build the
// point in WGS84 and project it for those references.
async function buildPointInSpatialReference(latitude: number, longitude: number, z: number | null | undefined,
    spatialReference: SpatialReference | null | undefined): Promise<Point> {
    if (!hasValue(spatialReference) || spatialReference!.isGeographic || spatialReference!.isWebMercator) {
        return new Point({
            latitude,
            longitude,
            z: z ?? undefined,
            spatialReference: spatialReference ?? undefined
        });
    }

    const geographicPoint = new Point({
        latitude,
        longitude,
        z: z ?? undefined
    });

    return await projectPointToSpatialReference(geographicPoint, spatialReference as SpatialReference);
}

async function projectPointToSpatialReference(point: Point,
    spatialReference: SpatialReference): Promise<Point> {
    if (!projectOperator.isLoaded()) {
        await projectOperator.load();
    }

    return projectOperator.execute(point, spatialReference) as Point;
}

function sceneCameraApplied(appliedCamera: Camera | null | undefined, declaredCamera: Camera): boolean {
    if (!hasValue(appliedCamera) || !hasValue(appliedCamera!.position)
        || !hasValue(declaredCamera.position)) {
        return false;
    }

    const appliedPosition = appliedCamera!.position;
    const declaredPosition = declaredCamera.position;
    const appliedTilt = appliedCamera!.tilt ?? 0;
    const declaredTilt = declaredCamera.tilt ?? 0;

    return Math.abs(appliedPosition.x - declaredPosition.x) < 1e-6
        && Math.abs(appliedPosition.y - declaredPosition.y) < 1e-6
        && Math.abs((appliedPosition.z ?? 0) - (declaredPosition.z ?? 0)) < 1e-3
        && Math.abs(appliedTilt - declaredTilt) < 1e-6;
}

function buildViewExtentUpdate(view: View): any {
    if (view instanceof MapView) {
        return {
            extent: buildDotNetExtent(view.extent),
            center: view.center !== null ? buildDotNetPoint(view.center) : null,
            scale: view.scale,
            zoom: view.zoom,
            rotation: view.rotation
        };
    } else if (view instanceof SceneView) {
        return {
            extent: buildDotNetExtent(view.extent),
            center: view.center !== null ? buildDotNetPoint(view.center) : null,
            scale: view.scale,
            zoom: view.zoom,
            tilt: view.camera?.tilt
        };
    }
}

export function setExtent(extentObject: any, viewId: string) {
    const view = arcGisObjectRefs[viewId] as MapView;
    if (!hasValue(view)) return;
    const extent = buildJsExtent(extentObject, view.spatialReference);

    return withProgrammaticNavigation(view, () => {
        if (extent !== null) {
            view.extent = extent;
        }

        return buildViewExtentUpdate(view);
    });
}

export function setConstraints(constraintsObject: any, viewId: string) {
    const view = arcGisObjectRefs[viewId] as MapView;
    view.constraints = constraintsObject;
}

export async function setHighlights(highlights: any, viewId: string) {
    const view = arcGisObjectRefs[viewId] as MapView;
    const {buildJsHighlightOptions} = await import('./highlightOptions');
    view.highlights = highlights.map(buildJsHighlightOptions);
}

export async function setSpatialReference(spatialReferenceObject: any, viewId: string) {
    const view = arcGisObjectRefs[viewId] as MapView;
    if (view !== undefined) {
        const {buildJsSpatialReference} = await import('./spatialReference');
        view.spatialReference = buildJsSpatialReference(spatialReferenceObject) as any;
    }
}

export async function queryFeatureLayer(queryObject: any, layerObject: any, symbol: any, popupTemplateObject: any,
    viewId: string): Promise<void> {
    const query = new Query({
        where: queryObject.where,
        outFields: queryObject.outFields,
        returnGeometry: queryObject.returnGeometry,
        spatialRelationship: queryObject.spatialRelationship,
    });
    const view = arcGisObjectRefs[viewId] as MapView;
    if (queryObject.useViewExtent) {
        query.geometry = view.extent;
    } else if (hasValue(queryObject.geometry)) {
        query.geometry = buildJsGeometry(queryObject.geometry)!;
    }
    const {buildJsPopupTemplate} = await import('./popupTemplate');
    const popupTemplate = await buildJsPopupTemplate(popupTemplateObject, layerObject.id, viewId) as PopupTemplate;
    await addArcGisLayer(layerObject, null, viewId, false, false, true, () => {
        displayQueryResults(query, symbol, popupTemplate, viewId);
    });
}

export async function removeGraphics(graphicWrapperIds: string[], viewId: string): Promise<void> {
    const view = arcGisObjectRefs[viewId] as MapView;
    
    if (!hasValue(view)) {
        return;
    }
    
    if (!graphicsRefs.hasOwnProperty(viewId)) {
        view.graphics.removeAll();
        return;
    }
    
    for (const id of graphicWrapperIds) {
        if (!graphicsRefs[viewId].hasOwnProperty(id)) {
            continue;
        }
        const graphic = graphicsRefs[viewId][id];
        if (hasValue(graphic)) {
            view.graphics.remove(graphic);
        }
        delete graphicsRefs[viewId][id];
    }
}

export async function removeGraphic(graphicId: string, viewId: string): Promise<void> {
    const view = arcGisObjectRefs[viewId] as MapView;
    if (!graphicsRefs.hasOwnProperty(viewId) || !hasValue(view)) {
        return;
    }
    
    if (!graphicsRefs[viewId].hasOwnProperty(graphicId)) {
        return;
    }
    
    const graphic = graphicsRefs[viewId][graphicId];
    if (hasValue(graphic)) {
        view.graphics.remove(graphic);
    }
    
    delete graphicsRefs[viewId][graphicId];
}

export function findPlaces(addressQueryParams: any, symbol: any, popupTemplateObject: any, viewId: string): void {
    const view = arcGisObjectRefs[viewId] as MapView;
    locator.addressToLocations(addressQueryParams.locatorUrl, {
        location: view.center,
        categories: addressQueryParams.categories,
        maxLocations: addressQueryParams.maxLocations,
        outFields: addressQueryParams.outFields,
        address: null
    })
        .then(async (results) => {
            view.popup?.close();
            view.graphics.removeAll();
            const {buildJsPopupTemplate} = await import('./popupTemplate');
            const popupTemplate = await buildJsPopupTemplate(popupTemplateObject, null, viewId) as PopupTemplate;
            results.forEach(function (result) {
                view.graphics.add(new Graphic({
                    attributes: result.attributes,
                    geometry: result.location,
                    symbol: symbol,
                    popupTemplate: popupTemplate
                }));
            });
        }).catch((error) => {
            throw error;
        });
}

export async function openPopup(viewId: string, options: any | null): Promise<void> {
    const view = arcGisObjectRefs[viewId] as MapView;
    if (options !== null) {
        const jsOptions = await buildJsPopupOptions(options);
        if (hasValue(options.widgetContent)) {
            const widgetContent = await buildJsWidget(options.widgetContent, options.widgetContent.layerId, viewId);
            if (hasValue(widgetContent)) {
                jsOptions.content = widgetContent as Widget;
            }
        }
        await view.openPopup(jsOptions);
    } else {
        await view.openPopup();
    }
}

export async function buildJsPopupOptions(dotNetPopupOptions: any): Promise<any> {
    const options: any = {};

    if (hasValue(dotNetPopupOptions.title)) {
        options.title = dotNetPopupOptions.title;
    }
    if (hasValue(dotNetPopupOptions.stringContent)) {
        options.content = dotNetPopupOptions.content;
    }
    if (hasValue(dotNetPopupOptions.fetchFeatures)) {
        options.fetchFeatures = dotNetPopupOptions.fetchFeatures;
    }

    if (hasValue(dotNetPopupOptions.featureMenuOpen)) {
        options.featureMenuOpen = dotNetPopupOptions.featureMenuOpen;
    }

    if (hasValue(dotNetPopupOptions.updateLocationEnabled)) {
        options.updateLocationEnabled = dotNetPopupOptions.updateLocationEnabled;
    }

    if (hasValue(dotNetPopupOptions.collapsed)) {
        options.collapsed = dotNetPopupOptions.collapsed;
    }

    if (hasValue(dotNetPopupOptions.shouldFocus)) {
        options.shouldFocus = dotNetPopupOptions.shouldFocus;
    }

    if (hasValue(dotNetPopupOptions.location)) {
        options.location = buildJsPoint(dotNetPopupOptions.location) as Point;
    }

    if (hasValue(dotNetPopupOptions.features)) {
        const features: Graphic[] = [];
        for (const f of dotNetPopupOptions.features) {
            const graphic = buildJsGraphic(f) as Graphic;
            graphic.layer = arcGisObjectRefs[f.layerId] as Layer;
            features.push(graphic);
        }
        options.features = features;
    }

    return options;
}

export async function showPopup(popupTemplateObject: any, location: DotNetPoint, viewId: string): Promise<void> {
    const {buildJsPopupTemplate} = await import('./popupTemplate');
    const popupTemplate = await buildJsPopupTemplate(popupTemplateObject, null, viewId) as PopupTemplate;
    const view = arcGisObjectRefs[viewId] as MapView;
    await view.openPopup({
        title: popupTemplate.title as string,
        content: popupTemplate.content as string,
        location: buildJsPoint(location)!
    });
}


export async function showPopupWithGraphic(graphicObject: any, options: any, viewId: string): Promise<void> {
    await addGraphic(graphicObject, viewId, null);
    const view = arcGisObjectRefs[viewId] as MapView;
    const graphic = arcGisObjectRefs[graphicObject.id] as Graphic;
    if (!hasValue(view.popup)) {
        return;
    }
    view.popup!.dockOptions = options.dockOptions;
    view.popup!.visibleElements = options.visibleElements;
    await view.openPopup({
        features: [graphic]
    });
}


export async function addGraphic(streamRefOrGraphicObject: any, viewId: string, layerId: string | null): Promise<void> {
    let graphic: Graphic;
    if (streamRefOrGraphicObject.hasOwnProperty('_streamPromise')) {
        const graphics = await getGraphicsFromProtobufStream(streamRefOrGraphicObject) as any[];
        graphic = buildJsGraphic(graphics[0]) as Graphic;
    } else {
        graphic = buildJsGraphic(streamRefOrGraphicObject) as Graphic;
    }
    const view = arcGisObjectRefs[viewId] as View;
    if (hasValue(layerId)) {
        const layer = arcGisObjectRefs[layerId as string] as GraphicsLayer;
        layer.add(graphic);
    } else {
        if (!hasValue(view?.graphics)) {
            return;
        }
        view.graphics?.add(graphic);
    }
}

export async function addGraphicsFromStream(
    streamRef: any,
    viewId: string,
    abortSignal: AbortSignal,
    layerId: string | null): Promise<void> {
    if (abortSignal.aborted) {
        return;
    }
    const graphics = await getGraphicsFromProtobufStream(streamRef) as any[];
    let jsGraphics: Graphic[] = [];
    const layer = hasValue(layerId) ? arcGisObjectRefs[layerId as string] as GraphicsLayer : null;
    const view = arcGisObjectRefs[viewId] as View;
    const existingGraphics = layer?.graphics || view.graphics;

    for (const g of graphics) {
        if (abortSignal.aborted) {
            return;
        }
        const jsGraphic = buildJsGraphic(g) as Graphic;
        jsGraphics.push(jsGraphic);
    }
    jsGraphics = jsGraphics.filter(g => !existingGraphics.includes(g));
    if (abortSignal.aborted) {
        return;
    }
    if (hasValue(layer)) {
        layer!.addMany(jsGraphics);
    } else {
        view.graphics?.addMany(jsGraphics);
    }
}

export function addGraphicsSynchronously(graphicsArray: Uint8Array, viewId: string, layerId: string | null): void {
    const graphics = decodeProtobufGraphics(graphicsArray);
    let jsGraphics: Graphic[] = [];
    const view = arcGisObjectRefs[viewId] as View;
    const layer = arcGisObjectRefs[layerId as string] as GraphicsLayer;
    const existingGraphics = layer?.graphics || view.graphics;

    for (const g of graphics) {
        const jsGraphic = buildJsGraphic(g) as Graphic;
        jsGraphics.push(jsGraphic);
    }
    jsGraphics = jsGraphics.filter(g => !existingGraphics.includes(g));
    if (hasValue(layerId)) {
        layer.graphics?.addMany(jsGraphics);
    } else {
        view.graphics?.addMany(jsGraphics);
    }
}

export function setGraphicGeometry(
    id: string,
    layerId: string | null,
    viewId: string | null,
    geometry: DotNetGeometry): void {
    const jsGeometry = buildJsGeometry(geometry);
    const graphic = lookupJsGraphicById(id, layerId, viewId);
    if (graphic !== null && jsGeometry !== null && graphic.geometry !== jsGeometry) {
        graphic.geometry = jsGeometry;
    }
}

export function getGraphicGeometry(id: string, layerId: string | null, viewId: string | null): DotNetGeometry | null {
    const graphic = lookupJsGraphicById(id, layerId, viewId);
    if (graphic !== null) {
        return buildDotNetGeometry(graphic.geometry);
    }

    return null;
}

export function setGraphicSymbol(id: string, symbol: any, layerId: string | null, viewId: string | null): void {
    const graphic = lookupJsGraphicById(id, layerId, viewId);
    const jsSymbol = buildJsSymbol(symbol, layerId, viewId);
    if (graphic !== null && hasValue(symbol) && graphic.symbol !== jsSymbol) {
        graphic.symbol = jsSymbol as any;
    }
}

export function getGraphicSymbol(id: string, layerId: string | null, viewId: string | null): any {
    const graphic = lookupJsGraphicById(id, layerId, viewId);
    if (hasValue(graphic?.symbol)) {
        return buildDotNetSymbol(graphic!.symbol!);
    }

    return null;
}

export async function setGraphicPopupTemplate(id: string, popupTemplate: DotNetPopupTemplate, dotNetRef: any,
    layerId: string | null, viewId: string): Promise<void> {
    const graphic = lookupJsGraphicById(id, layerId, viewId);
    popupTemplate.dotNetPopupTemplateReference = dotNetRef;
    dotNetRefs[popupTemplate.id] = dotNetRef;
    const {buildJsPopupTemplate} = await import('./popupTemplate');
    const jsPopupTemplate = await buildJsPopupTemplate(popupTemplate, layerId, viewId) as PopupTemplate;
    if (graphic !== null && hasValue(popupTemplate) && graphic.popupTemplate !== jsPopupTemplate) {
        
        graphic.popupTemplate = jsPopupTemplate;
    }
}

export async function getGraphicPopupTemplate(
    id: string,
    layerId: string | null,
    viewId: string): Promise<DotNetPopupTemplate | null> {
    const graphic = lookupJsGraphicById(id, layerId, viewId);
    if (graphic === null) return null;
    return await buildDotNetPopupTemplate(graphic.popupTemplate);
}

export function setGraphicAttributes(id: string, attributes: any, layerId: string | null, viewId: string | null): void {
    const graphic = lookupJsGraphicById(id, layerId, viewId);
    if (graphic !== null) {
        graphic.attributes = buildJsAttributes(attributes);
    }
}

export function getGraphicAttributes(id: string, layerId: string | null, viewId: string | null): any {
    const graphic = lookupJsGraphicById(id, layerId, viewId);
    if (graphic !== null) {
        return graphic.attributes;
    }

    return null;
}

export function getObjectIdForGraphic(
    id: string,
    layerId: string | null,
    viewId: string | null,
    dotNetGraphic: any = null): string | number | null {
    // A readback graphic is held weakly, so the DTO rebuilds it once nothing displays it.
    const graphic = lookupJsGraphicById(id, layerId, viewId)
        ?? (hasValue(dotNetGraphic) ? buildJsGraphic(dotNetGraphic) : null);
    if (hasValue(graphic)) {
        return graphic.getObjectId() ?? null;
    }

    return null;
}

export async function getEffectivePopupTemplate(graphic: any, defaultPopupTemplateEnabled: any): Promise<any> {
    const jsGraphic = buildJsGraphic(graphic);
    const result = jsGraphic?.getEffectivePopupTemplate(defaultPopupTemplateEnabled);
    return await buildDotNetPopupTemplate(result);
}

export function lookupJsGraphicById(graphicId: string, layerId: string | null, viewId: string | null): Graphic | null {
    const graphicsCollectionId = layerId ?? viewId;
    if (graphicsCollectionId !== null && graphicsRefs.hasOwnProperty(graphicsCollectionId)
        && graphicsRefs[graphicsCollectionId].hasOwnProperty(graphicId)) {
        return graphicsRefs[graphicsCollectionId][graphicId] ?? null;
    }

    for (const graphicsCollection of Object.values(graphicsRefs)) {
        if (graphicsCollection.hasOwnProperty(graphicId)) {
            return graphicsCollection[graphicId];
        }
    }

    return null;
}

export function setGraphicOrigin(id: string, origin: any, layerId: string | null, viewId: string | null): void {
    const graphic = lookupJsGraphicById(id, layerId, viewId);
    if (hasValue(origin) && hasValue(graphic)) {
        let layer: any | undefined = undefined;
        if (arcGisObjectRefs.hasOwnProperty(origin.layerId)) {
            layer = arcGisObjectRefs[origin.layerId] as any;
        }
        graphic!.origin = {
            type: 'vector-tile',
            layer: layer,
            layerId: origin.arcGISLayerId,
            layerIndex: origin.layerIndex
        };
    }
}

export function getGraphicOrigin(id: string, layerId: string | null, viewId: string | null): any {
    const graphic = lookupJsGraphicById(id, layerId, viewId);
    if (hasValue(graphic?.origin)) {
        // ArcGIS 5 declares `Graphic.origin` as an abstract base with no members; the contextual fields live on
        // the concrete origin classes. GeoBlazor's GraphicOrigin record mirrors the vector-tile origin, which is
        // also the only origin that carries a style-layer id and index (VectorTileGraphicOrigin).
        const origin = graphic!.origin! as VectorTileGraphicOrigin;
        const geoBlazorLayerId: any = lookupGeoBlazorId(origin.layer);

        return {
            layerId: geoBlazorLayerId,
            arcGISLayerId: origin.layerId,
            layerIndex: origin.layerIndex
        };
    }

    return null;
}

export function clearGraphics(viewId: string, layerId?: string | null): void {
    const view = arcGisObjectRefs[viewId] as View;
    if (hasValue(layerId)) {
        const layer = arcGisObjectRefs[layerId as string] as GraphicsLayer;
        layer.graphics.removeAll();
        graphicsRefs[layerId as string] = {};
    } else {
        view.graphics.removeAll();
        graphicsRefs[viewId] = {};
    }
}

export async function drawRouteAndGetDirections(routeUrl: string, routeSymbol: any, viewId: string): Promise<any[]> {
    const view = arcGisObjectRefs[viewId] as View;
    const routeParams = new RouteParameters({
        stops: new FeatureSet({
            features: view.graphics.toArray()
        }),
        returnDirections: true
    });

    const data = await route.solve(routeUrl, routeParams);
    data.routeResults.forEach(function (result) {
        result.route!.symbol = routeSymbol;
        view.graphics.add(result.route!);
    });
    const directions: any[] = [];
    if (data.routeResults.length > 0) {
        data.routeResults[0].directions?.features.forEach(function (result) {
            const direction = {
                text: result.attributes.text,
                length: result.attributes.length,
                time: result.attributes.time,
                ETA: result.attributes.ETA,
                maneuverType: result.attributes.maneuverType
            };
            directions.push(direction);
        });
    }

    return [];
}

export function solveServiceArea(
    url: string,
    driveTimeCutoffs: number[],
    serviceAreaSymbol: any,
    viewId: string): void {
    const jsServiceAreaSymbol = buildJsSymbol(serviceAreaSymbol, null, viewId);
    const view = arcGisObjectRefs[viewId] as View;
    const featureSet = new FeatureSet({
        features: [(view.graphics as MapCollection).items[0]]
    });
    const taskParameters = new ServiceAreaParameters({
        facilities: featureSet,
        defaultBreaks: driveTimeCutoffs,
        trimOuterPolygon: true,
        outSpatialReference: view.spatialReference
    });

    serviceArea.solve(url, taskParameters, null)
        .then(function (result) {
            if (result.serviceAreaPolygons!.features.length) {
                result.serviceAreaPolygons!.features.forEach(function (graphic) {
                    graphic.symbol = jsServiceAreaSymbol;
                    view.graphics.add(graphic, 0);
                });
            }
        }, function (error) {
            throw error;
        });
}

export function getCenter(viewId: string): DotNetPoint | null {
    return buildDotNetPoint((arcGisObjectRefs[viewId] as MapView).center);
}

// A programmatic change is applied with extent notifications suppressed and with the view marked as changing. The
// watcher reports a change the code made on a later frame, after the suppression is lifted, and it can report a frame
// or two while the view settles. Comparing those reports with the extent the code left behind read them as the user
// moving the map whenever a settling frame sat between the two, and the user-change latch that comparison fed then
// stopped every later markup change from being applied.
// A marked report is instead dropped, and the mark ends once the change has settled, so a page can hold more than one
// view and each one carries its own state.
//
// Suppression is counted per view rather than kept in one module-wide flag: two overlapping programmatic changes would
// otherwise restore each other's value in completion order, and a navigation on one map would mute every other map's
// reports. `extentSuppression.ts` owns that state.

// Present while the code is applying a change to a view, with a token so that an earlier change's end cannot clear a
// later change. Everything the view reports in that window is the change being applied.
const codeChangeTokens = new WeakMap<View, number>();
const codeChangeSettleHandles = new WeakMap<View, { remove: () => void }>();
const codeChangeEndTimers = new WeakMap<View, ReturnType<typeof setTimeout>>();
const codeChangeMarkLifetimeMilliseconds = 5_000;
const viewSettleStartWindowMilliseconds = 100;
const extentReportGraceMilliseconds = 50;
const awaitedNavigationSuppressionLifetimeMilliseconds = 10_000;
const buildSuppressionLifetimeMilliseconds = 10_000;
let nextCodeChangeToken = 0;

// Ends a change only while it is still the one the view is applying, so a call finishing after a newer one has taken
// the view over cannot clear the newer change's mark.
function endCodeChange(view: View | null | undefined, token: number): void {
    if (!hasValue(view)) return;

    if (codeChangeTokens.get(view!) !== token) return;

    codeChangeTokens.delete(view!);
    codeChangeSettleHandles.get(view!)?.remove();
    codeChangeSettleHandles.delete(view!);
    clearTimeout(codeChangeEndTimers.get(view!));
    codeChangeEndTimers.delete(view!);
}

// Starts a mark and arranges for it to end when the view finishes applying the change, plus a grace for the report
// the change itself queues. Nothing here awaits: the mark ends on the view's own settle signal and on timers, so a
// navigation never leaves an interop call pending, which would hold the page's teardown open.
function beginCodeChange(view: View | null | undefined): number {
    const token = ++nextCodeChangeToken;
    if (!hasValue(view)) return token;

    // The previous change can no longer end anything, so its watcher and timers are retired rather than left to
    // accumulate on a live view.
    codeChangeSettleHandles.get(view!)?.remove();
    clearTimeout(codeChangeEndTimers.get(view!));

    codeChangeTokens.set(view!, token);
    // A candidate armed by a gesture that moved nothing must not confirm this change's own report.
    userInputPending.delete(view!);

    const endAfterGrace = (): void => {
        if (codeChangeTokens.get(view!) !== token) return;

        clearTimeout(codeChangeEndTimers.get(view!));
        codeChangeEndTimers.set(view!, setTimeout(() => endCodeChange(view, token),
            extentReportGraceMilliseconds));
    };

    codeChangeSettleHandles.set(view!, reactiveUtils.watch(() => view!.updating, (updating) => {
        if (!updating) endAfterGrace();
    }));

    // A setter can schedule its work for the next frame, so an idle view only counts as settled after a short start
    // window. A view that never settles is released by the deadline, which also covers a change that produced no
    // report at all.
    setTimeout(() => {
        if (!view!.updating) endAfterGrace();
    }, viewSettleStartWindowMilliseconds);
    setTimeout(() => endCodeChange(view, token), codeChangeMarkLifetimeMilliseconds);

    return token;
}

// True while the view is still applying a change the code made.
export function isCodeChangeInFlight(view: View): boolean {
    return codeChangeTokens.has(view);
}

// Ends the mark early: a gesture that arrives while the change is still being applied means the user has taken the
// view over, and their report must not be swallowed.
export function endCodeChangeInFlight(view: View): void {
    const token = codeChangeTokens.get(view);
    if (token !== undefined) {
        endCodeChange(view, token);
    }
}

// Runs a navigation the code asked for - a view mutator, or a public goTo - as one programmatic change. The reports
// the view makes while the change is applied are dropped rather than compared, so the code's own change can never be
// read as the user panning the map.
export function withProgrammaticNavigation<T>(view: View | null | undefined, operation: () => T): T {
    suppressExtentNotifications(view);

    try {
        beginCodeChange(view);

        return operation();
    } finally {
        releaseExtentNotifications(view);
    }
}

// The awaited form, for a navigation that returns a promise of its own (a goTo). Suppression has to hold across the
// await, and the mark has to be in place before the animation starts, so that every frame the animation reports is
// dropped rather than delivered as the user panning the map.
export async function withAwaitedProgrammaticNavigation<T>(view: View | null | undefined,
    operation: () => Promise<T>): Promise<T> {
    beginCodeChange(view);

    // Only this view is muted, so another map's pan during the animation still reaches .NET. The awaited form keeps its
    // idempotent release and watchdog: a navigation whose promise never settles must not leave the view muted.
    return withAwaitedSuppression(view, operation, awaitedNavigationSuppressionLifetimeMilliseconds);
}

// An input event that can move the view makes the user a candidate; the view's own extent report confirms it. A wheel
// over a view that does not zoom, or a keypress that moves nothing, must not count as a change the code did not make.
const userInputPending = new WeakSet<View>();

export function setUserInputPending(view: View): void {
    userInputPending.add(view);
}

export function isUserInputPending(view: View): boolean {
    return userInputPending.has(view);
}

export function endUserInput(view: View): void {
    userInputPending.delete(view);
}

// A change in the view's own layout — its container resized — reports a new extent that no one asked for and that is
// not the user moving the map. It is dropped rather than latched and rather than compared, so a resize does not end
// the bindings.
const layoutChanges = new WeakSet<View>();
const layoutChangeTokens = new WeakMap<View, number>();
const layoutChangeLifetimeMilliseconds = 2_000;
let nextLayoutChangeToken = 0;

export function beginLayoutChange(view: View): void {
    const token = ++nextLayoutChangeToken;
    layoutChanges.add(view);
    layoutChangeTokens.set(view, token);
    setTimeout(() => {
        // A continuous resize renews the mark; only the resize that set it may expire it.
        if (layoutChangeTokens.get(view) === token) {
            endLayoutChange(view);
        }
    }, layoutChangeLifetimeMilliseconds);
}

export function isLayoutChange(view: View): boolean {
    return layoutChanges.has(view);
}

// Ends the layout mark after a short grace: a resize reports its extent more than once, and the reports that follow
// the first settled one are still the layout's, not the user's.
export function endLayoutChangeAfterGrace(view: View): void {
    const token = layoutChangeTokens.get(view);
    if (token === undefined) return;

    setTimeout(() => {
        if (layoutChangeTokens.get(view) === token) {
            layoutChanges.delete(view);
            layoutChangeTokens.delete(view);
        }
    }, extentReportGraceMilliseconds);
}

function endLayoutChange(view: View): void {
    layoutChanges.delete(view);
    layoutChangeTokens.delete(view);
}

export function setZoom(zoom: number, viewId: string) {
    const view = arcGisObjectRefs[viewId] as MapView;

    return withProgrammaticNavigation(view, () => {
        view.zoom = zoom;

        return buildViewExtentUpdate(view);
    });
}

export function getZoom(viewId: string): number {
    return (arcGisObjectRefs[viewId] as MapView).zoom;
}

export function setScale(scale: number, viewId: string) {
    const view = arcGisObjectRefs[viewId] as MapView;

    return withProgrammaticNavigation(view, () => {
        view.scale = scale;

        return buildViewExtentUpdate(view);
    });
}

export function getScale(viewId: string): number {
    return (arcGisObjectRefs[viewId] as MapView).scale;
}

export function setRotation(rotation: number, viewId: string) {
    const view = arcGisObjectRefs[viewId] as MapView;

    return withProgrammaticNavigation(view, () => {
        view.rotation = rotation;

        return buildViewExtentUpdate(view);
    });
}

export function getRotation(viewId: string): number {
    return (arcGisObjectRefs[viewId] as MapView).rotation;
}

export function setCenter(center: any, viewId: string): any {
    const view = arcGisObjectRefs[viewId] as MapView;

    return withProgrammaticNavigation(view, () => {
        view.center = buildJsPoint(center) as Point;

        return buildViewExtentUpdate(view);
    });
}

export async function setBackgroundColor(viewId: string, color: string) {
    const view = arcGisObjectRefs[viewId] as MapView;
    if (view === undefined || view === null) return;
    view.background = new ColorBackground({
        color: await buildJsColor(color)
    });
}

export function getExtent(viewId: string): DotNetExtent | null {
    return buildDotNetExtent((arcGisObjectRefs[viewId] as MapView).extent);
}

export async function goToExtent(extentObject: any, viewId: string) {
    const view = arcGisObjectRefs[viewId] as MapView;
    if (!hasValue(view)) return;

    await withAwaitedProgrammaticNavigation(view, async () => {
        const extent = buildJsExtent(extentObject, view.spatialReference);
        if (extent !== null) {
            await view.goTo(extent);
        }
    });

    return buildViewExtentUpdate(view);
}

export async function goToGraphics(graphics, viewId: string): Promise<any> {
    const view = arcGisObjectRefs[viewId] as MapView;
    if (!hasValue(view)) return;

    await withAwaitedProgrammaticNavigation(view, async () => {
        const jsGraphics: Graphic[] = [];
        for (const graphic of graphics) {
            const jsGraphic = buildJsGraphic(graphic);
            if (jsGraphic !== null) {
                jsGraphics.push(jsGraphic);
            }
        }

        await view.goTo(jsGraphics);
    });

    return buildViewExtentUpdate(view);
}

export function getSpatialReference(viewId: string): DotNetSpatialReference | null {
    const view = arcGisObjectRefs[viewId] as MapView;
    return buildDotNetSpatialReference(view?.spatialReference);
}

export function getGeometry(graphicId: string): DotNetGeometry | null {
    const graphic = arcGisObjectRefs[graphicId] as Graphic;
    return buildDotNetGeometry(graphic.geometry);
}

export function getGraphicGlobalId(graphicId: string, dotNetGraphic: any = null): string | null | undefined {
    // Same rule as getObjectIdForGraphic: the DTO rebuilds a graphic the collector has taken.
    const graphic = hasValue(arcGisObjectRefs[graphicId])
        ? arcGisObjectRefs[graphicId] as Graphic
        : (hasValue(dotNetGraphic) ? buildJsGraphic(dotNetGraphic) : null);
    if (hasValue(graphic)) {
        return graphic.getGlobalId();
    }
    
    return null;
}

export function displayQueryResults(query: Query, symbol: ArcGisSymbol, popupTemplate: PopupTemplate, viewId: string):
void {
    queryLayer.queryFeatures(query)
        .then((results) => {
            results.features.map((feature) => {
                feature.symbol = symbol as any;
                feature.popupTemplate = popupTemplate;
                return feature;
            });
            const view = arcGisObjectRefs[viewId] as MapView | SceneView;

            view.popup?.close();
            view.graphics.removeAll();
            view.graphics.addMany(results.features);
        }).catch((error) => {
            throw error;
        });
}

export async function addWidget(widget: any, viewId: string, theme: string | null)
    : Promise<void> {
    let buildTicket: object | null = null;

    try {
        setCursor('wait', viewId);
        const mapComponent: ArcgisMap | ArcgisScene = document.querySelector(`#map-container-${viewId}`) as ArcgisMap | ArcgisScene;
        const view = arcGisObjectRefs[viewId] as MapView | SceneView;
        if (!hasValue(view)) {
            return;
        }

        // A GeoBlazor-only widget draws its own content in Blazor markup, inside the very element the
        // container step below treats as an empty placeholder. It has no ArcGIS widget to build, so there is
        // nothing to add here, and emptying the container would delete the rendered content (a
        // GraphicsLegendWidget declared directly in the view rendered an empty 658x540 box that way).
        if (widget.geoBlazorWidget === true) {
            return;
        }

        // Every widget's element module is lazy now, so load this widget's before anything below
        // reads or writes its element: relocating it, setting `position`, or letting its builder assign properties.
        // A custom element upgrades as soon as the module that defines it lands, and a property assigned before
        // that is a plain own property that the component's own class initialization can overwrite. The widget can be
        // removed or disposed while the module loads, so the ticket is checked again on the other side of each wait.
        buildTicket = beginWidgetBuild(widget.id);
        await loadMapComponent(widgetTagName(widget));

        if (!isWidgetBuildCurrent(widget.id, buildTicket)) {
            return;
        }

        // For ArcGIS web-component widgets with a containerId, relocate the rendered
        // <arcgis-*> element out of <arcgis-map> and into the external container BEFORE
        // building, so property setters (referenceElement, layer, layers, ...) act on the
        // element in its final DOM location. Moving after init causes the web component's
        // disconnectedCallback/connectedCallback to fire mid-setup and drop state — which
        // shows up as an empty "No layer" dropdown despite layers having been assigned.
        // The documented ArcGIS pattern for arcgis-feature-table is sibling-of-arcgis-map
        // connected via referenceElement (already set in the per-widget gb.ts).
        if (widget.arcGISComponent && hasValue(widget.containerId)) {
            const targetContainer = document.getElementById(widget.containerId);
            const widgetElement = document.getElementById(`widget-component-${widget.id}`);
            if (hasValue(targetContainer) && hasValue(widgetElement)
                && widgetElement!.parentElement !== targetContainer) {
                targetContainer!.appendChild(widgetElement!);
            }

            // Also force `position` as a JS property (not just the rendered `slot` attribute):
            // the web component defaults `position` to a view-UI corner when nothing sets it, then
            // reflects that default back onto `slot`, overwriting the "manual" slot Razor rendered
            // and pulling the widget back into the view UI. Must run before buildJsWidget() below.
            if (hasValue(widgetElement) && !hasValue(widget.position)) {
                (widgetElement as any).position = 'manual';
            }
        }

        const newWidget = await buildJsWidget(widget, widget?.layerId, viewId);

        if (!isWidgetBuildCurrent(widget.id, buildTicket)) {
            unwindStaleWidgetBuild(widget.id, newWidget, buildTicket);

            return;
        }

        if (!hasValue(newWidget)) {
            return;
        }
        if (newWidget instanceof Popup) {
            mapComponent.popup = newWidget;
            return;
        }

        if (widget.arcGISComponent) {
            setComponentTheme(theme, widget.id);
            // the generated buildJs* can't set `visible` — it lives on the widget behind the element
            if (hasValue(widget.visible)) {
                setComponentVisibility(document.getElementById(`widget-component-${widget.id}`), widget.visible);
            }
        } else {
            // set widget position
            if (hasValue(widget.containerId) && !hasValue(newWidget.container)) {
                setWidgetContainer(newWidget, widget.type, widget.containerId, viewId);
            } else {
                // use the pre-defined widget container; there is no view.ui fallback
                const widgetContainer = document.getElementById(`widget-container-${widget.id}`);
                if (hasValue(widgetContainer)) {
                    widgetContainer!.innerHTML = '';
                    newWidget.container = widgetContainer;
                } else if (!hasValue(newWidget.container)) {
                    // no ContainerId, no pre-rendered container, and no view.ui fallback left: nowhere to render
                    console.warn(`Widget ${widget.type} (${widget.id}) has no ContainerId and no #widget-container-${widget.id} element, so it will not render. Non-web-component widgets must render a container or set ContainerId.`);
                }
            }
        }
    } finally {
        if (buildTicket !== null) {
            endWidgetBuild(widget.id, buildTicket);
        }

        setCursor('unset', viewId);
    }
}

export function removeWidget(widgetId: string, viewId: string): void {
    // A build still waiting on this widget's module must not register it after this removal.
    cancelWidgetBuild(widgetId);
    markGeoBlazorTeardown();
    const widget = arcGisObjectRefs[widgetId];
    const element = resolveArcGisComponentElement(widget);
    if (element !== null) {
        // Blazor owns this element; removing it here would race Blazor's own removal.
        // Blazor's eventual DOM removal triggers the web component's disconnectedCallback teardown.
    } else if (hasValue(widget)) {
        // Legacy esri widget: still managed as a view.ui component.
        const view = arcGisObjectRefs[viewId] as MapView;
        try {
            view?.ui?.remove(widget as Widget);
            // clearing the registry below makes disposeMapComponent early-return, so destroy here instead
            widget.destroy?.();
        } catch (error) {
            console.debug(`Could not remove widget ${widgetId} from the ui of view ${viewId}`, error);
        }
    }

    // clear both registries, or buildJsWidget's cache keeps resolving this Id to the removed widget
    delete arcGisObjectRefs[widgetId];
    delete jsObjectRefs[widgetId];
    releaseClaimsFor(widgetId);
}

// The `arcgis-*` tag a widget's payload names. A web-component widget carries its element's tag, which is the
// only reliable source: the GeoBlazor type string is not always the tag (a legacy imperative widget has none at
// all). The type-derived fallback resolves immediately for a tag no package ships, so it costs nothing when it is
// wrong.
export function widgetTagName(widget: any): string {
    return widget?.mapComponentTagName ?? `arcgis-${widget?.type}`;
}

// Loads the element module of every arcgis-* element already rendered under `root`, so markup-rendered widgets upgrade
// before anything uses them. One await per distinct tag, all in parallel. A failed module only warns: the widget that
// uses it awaits its own module again when it builds (a failed load is not memoized), and that is where it fails.
async function loadRenderedMapComponentElements(root: Element): Promise<void> {
    const tags: string[] = [];

    for (const element of [root, ...root.querySelectorAll('*')]) {
        const tag = element.tagName.toLowerCase();

        if (tag.startsWith('arcgis-') && !tags.includes(tag)) {
            tags.push(tag);
        }
    }

    const results = await Promise.allSettled(tags.map(tag => loadMapComponent(tag)));

    results.forEach((result, index) => {
        if (result.status === 'rejected') {
            console.warn(`Could not load the module for <${tags[index]}>; its widget retries when it builds.`,
                result.reason);
        }
    });
}

// Unwinds what a widget build registered after the widget was removed or disposed while the build waited on a
// module. Only this build's own registration is touched: a re-add of the same id may already own the entry.
function unwindStaleWidgetBuild(widgetId: string, builtWidget: any, ticket: object): void {
    if (!hasValue(builtWidget) || isWidgetBuildSuperseded(widgetId, ticket)
        || arcGisObjectRefs[widgetId] !== builtWidget) {
        return;
    }

    delete arcGisObjectRefs[widgetId];
    delete jsObjectRefs[widgetId];
    releaseClaimsFor(widgetId);
    unwindMapComponentRegistrations(widgetId);

    if (resolveArcGisComponentElement(builtWidget) === null) {
        builtWidget.destroy?.();
    }
}

// Resolves the underlying <arcgis-*> web-component element for a widget that is an
// ArcGIS map-component (its position is a `slot` on the arcgis-map/arcgis-scene, not a
// view.ui component). Returns null for legacy esri widgets; only removeWidget still has a view.ui fallback.
export function resolveArcGisComponentElement(widget: any): HTMLElement | null {
    for (const candidate of [widget, widget?.component, widget?.widget]) {
        if (candidate instanceof HTMLElement && candidate.tagName.toLowerCase().startsWith('arcgis-')) {
            return candidate;
        }
    }
    return null;
}

export function setWidgetPosition(widget: any, position: string, viewId: string) {
    const element = resolveArcGisComponentElement(widget);
    if (element === null) {
        // slot positioning needs an <arcgis-*> element; there is no view.ui fallback to move instead
        console.warn(`setWidgetPosition: no <arcgis-*> element resolved for this widget on view ${viewId}, so position '${position}' was not applied.`);
        return;
    }

    // ArcGIS web-component widget: position is a `slot` on the arcgis-map/arcgis-scene.
    // Re-parent under the map component (a prior SetContainerId may have moved it out) and
    // set the slot. referenceElement keeps it connected to the view regardless of parent.
    const mapComponent = document.querySelector(`#map-container-${viewId}`);
    if (hasValue(mapComponent) && element.parentElement !== mapComponent) {
        mapComponent!.appendChild(element);
    }
    element.setAttribute('slot', position);
}

// Move a CustomOverlay's root element out of <arcgis-map>/<arcgis-scene> and up to its sibling
// level. Any <arcgis-*> element inside the map's subtree is auto-managed into view.ui regardless
// of its position/slot/referenceElement, so a CustomOverlay rendered inside the map cannot host
// ContainerId-relocated widgets. Note the overlay's absolutely-positioned children now resolve
// against .map-wrapper's padding box rather than the arcgis-map element, so Manual-position
// overlays offset from the map's edge must account for any padding/border on the MapView.
export function relocateCustomOverlay(overlayElement: HTMLElement | null): void {
    // Blazor resolves an element reference to null when the element was removed before the call arrived, which a
    // navigation away right after the overlay's first render does. A removed overlay has nothing to relocate.
    if (overlayElement === null) {
        return;
    }

    const mapEl = overlayElement.closest('arcgis-map, arcgis-scene');
    if (hasValue(mapEl) && hasValue(mapEl!.parentElement) && overlayElement.parentElement !== mapEl!.parentElement) {
        mapEl!.parentElement!.appendChild(overlayElement);
    }
}

export function setWidgetContainer(widget: any, widgetType: string, containerId: string, viewId: string): void {
    const element = resolveArcGisComponentElement(widget);
    if (element !== null) {
        // ArcGIS web-component widget: move the element itself into the external container.
        // referenceElement (set at build) keeps it connected to the view as a sibling.
        const targetContainer = document.getElementById(containerId);
        if (hasValue(targetContainer) && element.parentElement !== targetContainer) {
            targetContainer!.appendChild(element);
        }
        return;
    }

    if (typeof widget.unwrap === 'function') {
        widget = widget.unwrap();
    }

    // remove from UI components inside view
    const view = arcGisObjectRefs[viewId] as MapView;
    const viewComponents = view.ui.getComponents();
    if (viewComponents.includes(widget)) {
        view.ui.remove(widget);
    }
    
    // find container
    const container = document.getElementById(containerId);
    
    // check and remove if the widget was already added
    const existingWidget = container?.getElementsByClassName(`widget-${widgetType}`);
    if (hasValue(existingWidget) && existingWidget!.length > 0) {
        container?.removeChild((existingWidget as HTMLCollectionOf<Element>)[0]);
    }

    if (!hasValue(widget.container)) {
        // create inner container
        const innerContainer = document.createElement('div');
        innerContainer.className = `widget-${widgetType}`;
        widget.container = innerContainer;
    }

    // add to container
    container?.appendChild(widget.container);
}

export async function addArcGisLayer(
    layerObject: any,
    mapId: string | null,
    viewId: string,
    isBasemapLayer?: boolean,
    isReferenceLayer?: boolean,
    isQueryLayer?: boolean,
    callback?: Function
): Promise<void> {
    try {
        setCursor('wait', viewId);
        const view = arcGisObjectRefs[viewId] as View;
        const map = hasValue(mapId) ? arcGisObjectRefs[mapId!] as Map : view?.map as Map;
        if (!hasValue(map)) {
            throw new Error(`View with id ${viewId} does not have a map.`);
        }

        const newLayer = await buildJsLayer(layerObject, layerObject.id, viewId);

        if (!hasValue(newLayer)) return;

        if (isBasemapLayer) {
            if (layerObject.isBasemapReferenceLayer) {
                map?.basemap?.referenceLayers.push(newLayer);
            } else {
                map?.basemap?.baseLayers.push(newLayer);
            }
        } else if (isReferenceLayer) {
            map?.basemap?.referenceLayers.push(newLayer);
        } else if (isQueryLayer) {
            queryLayer = newLayer as FeatureLayer;
            if (callback !== undefined) {
                callback();
            }
        } else {
            map?.add(newLayer);
        }
    } finally {
        setCursor('unset', viewId);
    }
}

export function removeLayer(layerId: string, viewId: string, isBasemapLayer: boolean, isReferenceLayer): void {
    const layer = arcGisObjectRefs[layerId] as Layer;
    const view = arcGisObjectRefs[viewId] as MapView;
    if (isBasemapLayer) {
        view.map?.basemap?.baseLayers.remove(layer);
    } else if (isReferenceLayer) {
        view.map?.basemap?.referenceLayers.remove(layer);
    } else {
        view.map?.remove(layer);
    }
    
    delete arcGisObjectRefs[layerId];
    releaseClaimsFor(layerId);
}

async function resetCenterToSpatialReference(center: Point, spatialReference: SpatialReference): Promise<Point> {
    // setupView receives the spatial reference as plain .NET JSON, which the operator does not autocast
    const {buildJsSpatialReference} = await import('./spatialReference');
    return await projectPointToSpatialReference(center, buildJsSpatialReference(spatialReference) as SpatialReference);
}

function waitForRender(viewId: string, theme: string | null, dotNetRef: any, abortSignal: AbortSignal): void {
    const view = arcGisObjectRefs[viewId] as View;

    view.when().then(_ => {
        if (hasValue(theme)) {
            setAllComponentThemes(theme!);
        }
        let isRendered = false;
        let rendering = false;
        const interval = setInterval(async () => {
            if (view === undefined || view === null || abortSignal.aborted) {
                clearInterval(interval);
                return;
            }
            if (!view.updating && !isRendered && !rendering) {
                releaseBuildSuppression(view);

                try {
                    rendering = true;
                    requestAnimationFrame(async () => {
                        await dotNetRef.invokeMethodAsync('OnJsViewRendered');
                    });
                } catch {
                    // we must be disconnected
                }
                rendering = false;
                isRendered = true;
            } else if (isRendered && view.updating) {
                isRendered = false;
            }
        }, 100);
    }, error => {
        // A view destroyed before it finishes initializing rejects when() with a cancellation. Re-throw anything else
        // so a real initialization failure still reaches the browser.
        if (!isTeardownCancellation(error)) {
            throw error;
        }

        console.debug('Ignoring view.when() rejection after view teardown.', error);
    });
}

const buildSuppressionReleases = new WeakMap<View, () => void>();

// Releases the count the build took for `view`. The release itself is one-shot, so the first settle and the build's
// deadline cannot both release it and cannot touch a navigation's count.
function releaseBuildSuppression(view: View): void {
    buildSuppressionReleases.get(view)?.();
}

function checkConnectivity(viewId) {
    const connectError = new Error('Cannot load ArcGIS Assets!');
    const message = '<div class="geoblazor-asset-error"><h1>Cannot retrieve ArcGIS asset files.</h1>'
        + '<p><a target="_blank" href="https://docs.geoblazor.com/assetFiles">See the asset file documentation.</a></p></div>';
    const mapContainer = document.getElementById(`map-container-${viewId}`)!;
    let assetsUrl = esriConfig.assetsPath;

    // A CDN asset path needs no check: when the SDK itself loaded from the CDN the assets are reachable, and
    // the fetch below reports a false failure for a path the CDN serves under a different layout. That false
    // failure is destructive, because the notice below used to overwrite the map element's children.
    if (assetsUrl.includes('js.arcgis.com')) {
        return;
    }

    if (!assetsUrl.endsWith('/')) {
        assetsUrl += '/';
    }
    assetsUrl += 'esri/core/libs/libtess/libtess.wasm';
    fetch(assetsUrl)
        .then(response => {
            // Check if the response is successful
            if (!response.ok) {
                showAssetError(mapContainer, message);
                throw connectError;
            }
        })
        .catch(() => {
            // The resource could not be reached
            showAssetError(mapContainer, message);
            throw connectError;
        });
}

// Report an unreachable asset path without destroying anything Blazor rendered. The previous
// `mapContainer.innerHTML = message` removed every `<arcgis-*>` widget element MapView.razor had rendered
// inside the map element, and the next Blazor render then threw `Cannot read properties of null (reading
// 'insertBefore')` against the removed reference nodes, which killed the whole circuit. Appending the notice
// keeps the message and leaves Blazor's children in place.
function showAssetError(mapContainer: HTMLElement, message: string): void {
    if (!hasValue(mapContainer) || mapContainer.querySelector('.geoblazor-asset-error') !== null) {
        return;
    }

    const errorElement = document.createElement('div');
    errorElement.className = 'geoblazor-message-overlay';
    errorElement.innerHTML = message;
    mapContainer.appendChild(errorElement);
}


export function addReactiveWatcher(targetId: string, targetName: string, watchExpression: string, once: boolean,
    initial: boolean, dotNetRef: any): any {
    const target = arcGisObjectRefs[targetId];
    console.debug(`Adding watch: "${watchExpression}"`);
    const watcherFunc = new Function(targetName, 'reactiveUtils', 'dotNetRef', 'generateSerializableJson', 'buildSerializedEventArgument',
        `return reactiveUtils.watch(() => ${watchExpression},
        (value) => { 
            requestAnimationFrame(async () => {
                let jsonValue = generateSerializableJson(value);
                let jsEventArgument = buildSerializedEventArgument(jsonValue);
                await dotNetRef.invokeMethodAsync('OnReactiveWatcherUpdate', '${watchExpression}', jsEventArgument);
            });
        },
        {once: ${once}, initial: ${initial}});`);
    return watcherFunc(target, reactiveUtils, dotNetRef, generateSerializableJson, buildSerializedEventArgument);
}

export function addReactiveListener(targetId: string, eventName: string, once: boolean, dotNetRef: any): any {
    const target = arcGisObjectRefs[targetId];
    let targetName = 'target';
    const fullEventName = eventName;
    if (eventName.includes('.')) {
        const lastIndexOfDot = eventName.lastIndexOf('.');
        // split the event name into the target and the event name
        targetName = 'target.' + eventName.substring(0, lastIndexOfDot);
        eventName = eventName.substring(lastIndexOfDot + 1);
    }
    
    console.debug(`Adding listener: "${eventName}" to target: "${targetName}"`);
    const listenerFunc = new Function('target', 'reactiveUtils', 'dotNetRef', 'generateSerializableJson', 'buildSerializedEventArgument',
        `return reactiveUtils.on(() => ${targetName}, '${eventName}',
        (value) => {
            let jsonValue = generateSerializableJson(value);
            let jsEventArgument = buildSerializedEventArgument(jsonValue);
            requestAnimationFrame(async () => {
                await dotNetRef.invokeMethodAsync('OnReactiveListenerTriggered', '${fullEventName}', jsEventArgument);
            });
        },
        {once: ${once}, onListenerRemove: () => console.debug('Removing listener: ${eventName}')});`);
    return listenerFunc(target, reactiveUtils, dotNetRef, generateSerializableJson, buildSerializedEventArgument);
}

export async function awaitReactiveSingleWatchUpdate(
    targetId: string,
    targetName: string,
    watchExpression: string): Promise<any> {
    const target = arcGisObjectRefs[targetId];
    console.debug(`Adding once watcher: "${watchExpression}"`);
    const AsyncFunction = async function () {
    }.constructor;
    // @ts-ignore
    const onceFunc = new AsyncFunction(targetName, 'reactiveUtils',
        `return reactiveUtils.once(() => ${watchExpression});`);
    return await onceFunc(target, reactiveUtils);
}

export function addReactiveWaiter(targetId: string, targetName: string, watchExpression: string, once: boolean,
    initial: boolean, dotNetRef: any): any {
    const target = arcGisObjectRefs[targetId];
    console.debug(`Adding when waiter: "${watchExpression}"`);
    // A web component widget's element declares no reactive `visible`, so reactiveUtils has no dependency to
    // re-run `widget?.visible` against and the waiter would never resolve. GeoBlazor owns the visibility of that
    // element, so it evaluates the expression and reports its own changes for this one case.
    if (isElementVisibilityWatch(target, watchExpression)) {
        return addElementVisibilityWaiter(target, targetName, watchExpression, once, initial, dotNetRef);
    }
    const whenFunc = new Function(targetName, 'reactiveUtils', 'dotNetRef',
        `return reactiveUtils.when(() => ${watchExpression},
        () => { 
            requestAnimationFrame(async () => {
                await dotNetRef.invokeMethodAsync('OnReactiveWaiterTrue', '${watchExpression}')
            });
        },
        {once: ${once}, initial: ${initial}});`);
    return whenFunc(target, reactiveUtils, dotNetRef);
}


export function setVisibility(componentId: string, visible: boolean): void {
    const component: any | undefined = arcGisObjectRefs[componentId];
    if (component !== undefined) {
        // A web component widget registers its <arcgis-*> element here, and that element declares no
        // reactive `visible` -- writing one leaves a plain expando the element never reads, so the widget
        // stays on screen. setComponentVisibility owns the element mapping, so let it decide.
        setComponentVisibility(component, visible);
        return;
    }
    // check graphics too
    const graphic = lookupJsGraphicById(componentId, null, null);
    if (graphic !== null) {
        graphic.visible = visible;
        return;
    }
}

export let GraphicCollectionSerializationRecord;

export const ProtoTypes: {[key: string]: any} = {};
export let protobufRoot: any = null;

export function loadProtobuf(): void {
    if (GraphicCollectionSerializationRecord !== undefined) {
        return;
    }

    const parseResults = parse(protoTypeDefinitions);
    protobufRoot = parseResults.root;
    
    if (!hasValue(protobufRoot)) {
        throw new Error('Could not load graphic protobuf definition');
    }

    // Load all types from root into ProtoTypes
    // @ts-ignore unknown types
    protobufRoot.nested.dymaptic.GeoBlazor.Serialization.nestedArray.forEach((type: any) => {
        if (type && type.name) {
            ProtoTypes[type.name] = type;
        }
    });

    GraphicCollectionSerializationRecord = ProtoTypes['GraphicCollection'];
}

export function getArcGisObjectById(id: string | null) : any {
    if (!id) {
        return null;
    }
    
    if (arcGisObjectRefs.hasOwnProperty(id)) {
        return arcGisObjectRefs[id];
    }
    
    return null;
}

export async function getGraphicsFromProtobufStream(streamRef): Promise<any[] | null> {
    const buffer = await streamRef.arrayBuffer();
    return decodeProtobufGraphics(new Uint8Array(buffer));
}

export function decodeProtobufGraphics(uintArray: Uint8Array): any[] {
    const decoded = GraphicCollectionSerializationRecord.decode(uintArray);
    const array = GraphicCollectionSerializationRecord.toObject(decoded, {
        defaults: false,
        enums: String,
        longs: String,
        arrays: false,
        objects: false
    });
    return array.items;
}

export function getProtobufGraphicStream(graphics: DotNetGraphic[], layer: FeatureLayer | GeoJSONLayer | null): any {
    for (let i = 0; i < graphics.length; i++) {
        updateGraphicForProtobuf(graphics[i], layer);
    }
    const obj = {
        items: graphics
    };
    const collection = GraphicCollectionSerializationRecord.fromObject(obj);
    const encoded = GraphicCollectionSerializationRecord.encode(collection).finish();
    return DotNet.createJSStreamReference(encoded);
}

export function updateGraphicForProtobuf(graphic: DotNetGraphic, _layer: FeatureLayer | GeoJSONLayer | null) {
    if (hasValue(graphic.geometry)) {
        updateGeometryForProtobuf(graphic.geometry);
    }

    if (hasValue(graphic.symbol)) {
        updateSymbolForProtobuf(graphic.symbol);
    }
}

export function updateGeometryForProtobuf(geometry) {
    if (hasValue(geometry.paths) && geometry.paths.length > 0) {
        if (hasValue(geometry.paths[0].points)) {
            // already transformed
        } else {
            geometry.paths = (geometry as DotNetPolyline).paths.map(p => {
                return {
                    points: p.map(pt => {
                        return {
                            coordinates: pt
                        };
                    })
                };
            });
        }
    } else {
        geometry.paths = [];
    }
    if (hasValue(geometry.rings) && geometry.rings.length > 0) {
        if (hasValue(geometry.rings[0].points)) {
            // already transformed
        } else {
            geometry.rings = (geometry as DotNetPolygon).rings.map(r => {
                return {
                    points: r.map(pt => {
                        return {
                            coordinates: pt
                        };
                    })
                };
            });
        }
    } else {
        geometry.rings = [];
    }
    if (hasValue(geometry.points) && geometry.points.length > 0) {
        if (hasValue(geometry.points[0].coordinates)) {
            // already transformed
        } else {
            geometry.points = geometry.points.map(pt => {
                return {
                    coordinates: pt
                };
            });
        }
    } else {
        geometry.points = [];
    }
}

export function updateSymbolForProtobuf(symbol) {
    if (hasValue(symbol.color) && !hasValue(symbol.color.hexOrNameValue)) {
        symbol.color = {
            hexOrNameValue: symbol.color
        };
    }
    if (hasValue(symbol.haloColor) && !hasValue(symbol.haloColor.hexOrNameValue)) {
        symbol.haloColor = {
            hexOrNameValue: symbol.haloColor
        };
    }
    if (hasValue(symbol.backgroundColor) && !hasValue(symbol.backgroundColor.hexOrNameValue)) {
        symbol.backgroundColor = {
            hexOrNameValue: symbol.backgroundColor
        };
    }
    if (hasValue(symbol.borderLineColor) && !hasValue(symbol.borderLineColor.hexOrNameValue)) {
        symbol.borderLineColor = {
            hexOrNameValue: symbol.borderLineColor
        };
    }
    if (hasValue(symbol.outline?.color) && !hasValue(symbol.outline.color.hexOrNameValue)) {
        symbol.outline.color = {
            hexOrNameValue: symbol.outline.color
        };
    }
    if (hasValue(symbol.portal) && !hasValue(symbol.portalUrl)) {
        symbol.portalUrl = symbol.portal.url;
    }
}

export async function getWebMapBookmarks(viewId: string) {
    const view = arcGisObjectRefs[viewId] as MapView;
    if (view != null) {
        const webMap = view.map as WebMap;
        if (webMap != null) {
            const arr = webMap.bookmarks.toArray();
            const {buildDotNetBookmark} = await import('./bookmark');
            return arr.map(buildDotNetBookmark);
        }
    }
    return null;
}

export function setStretchTypeForRenderer(rendererId, stretchType) {
    const renderer = arcGisObjectRefs[rendererId] as RasterStretchRenderer;
    renderer.stretchType = stretchType;
}

export async function takeScreenshot(viewId, options): Promise<any> {
    const view = arcGisObjectRefs[viewId] as MapView;
    let screenshot: Screenshot;
    if (hasValue(options)) {
        if (hasValue(options.layerIds) && options.layerIds.length > 0) {
            options.layers = options.layerIds.map(id => arcGisObjectRefs[id]);
            delete options.layerIds;
        }
        screenshot = await view.takeScreenshot(options);
    } else {
        screenshot = await view.takeScreenshot();
    }

    const buffer = base64ToArrayBuffer(screenshot.dataUrl.split(',')[1]);

    const jsStreamRef = DotNet.createJSStreamReference(buffer);

    return {
        width: screenshot.data.width,
        height: screenshot.data.height,
        colorSpace: screenshot.data.colorSpace,
        stream: jsStreamRef
    };
}

export function hasValue(prop: any): boolean {
    return prop !== undefined && prop !== null;
}

// endregion

/**
 * A ground arrives from .NET as a plain object, and ArcGIS does not autocast the layers inside it, so a bare
 * `new Map({ ground })` hands Ground.layers objects with no `load` method ("load is not a function"). The named
 * grounds ('world-elevation', 'world-topobathymetry') pass through as strings.
 */
async function buildJsMapGround(ground: any, viewId: string): Promise<any> {
    if (!hasValue(ground) || typeof ground === 'string') {
        return ground;
    }

    const { buildJsGround } = await import('./ground');
    return await buildJsGround(ground, null, viewId);
}
