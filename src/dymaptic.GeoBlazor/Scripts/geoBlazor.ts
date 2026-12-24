import {
    actionHandlers,
    addArcGisLayer,
    buildArcGisMapView,
    esriConfig,
    graphicsRefs,
    isMapElementConnected,
    popupTemplateRefs,
    resetMapComponent,
    resolveArcGisComponentElement
} from './arcGisJsInterop';
import AuthenticationManager from './authenticationManager';
import BaseComponent from './baseComponent';
import { toReturnText } from './serializedReturn';
import { createIndexedObjectRegistry, geometryOrGraphicAnchor } from './indexedObjectRegistry';
import { buildJsCircle } from './circle';
import { buildJsExtent } from './extent';
import { buildJsGraphic } from './graphic';
import type MapViewWrapper from './mapView';
import { buildJsMesh } from './mesh';
import { buildJsMultipoint } from './multipoint';
import { buildJsPoint } from './point';
import { buildJsPolygon } from './polygon';
import { buildJsPolyline } from './polyline';
import type SceneViewWrapper from './sceneView';
import { buildJsSpatialReference } from './spatialReference';

// backwards-compatibility re-export, since everything used to be in this module
export * from './arcGisJsInterop';
// The event-argument envelope: .NET pushes the threshold once per map build, and the generated event wiring
// shapes each payload with it.
export {buildSerializedCallbackArgument, buildSerializedEventArgument, setEventTextThreshold} from './serializedReturn';
// Callbacks that start together over one array share the projection of each object (see projectionBatch.ts).
export {createProjectionBatches} from './projectionBatch';
// Indexed, so lookupGeoBlazorId answers from a map instead of scanning every entry, and holding geometries and
// graphics weakly, so the thousands a query readback registers are released once nothing uses them. See
// indexedObjectRegistry.ts.
const arcGisObjectRegistry = createIndexedObjectRegistry({ anchorOf: geometryOrGraphicAnchor });
export const arcGisObjectRefs: Record<string, any> = arcGisObjectRegistry.refs;
// this could be either the arcGIS object or a "wrapper" class; a geometry wrapper lives as long as its geometry
export const jsObjectRefs: Record<string, any> =
    createIndexedObjectRegistry({ anchorOf: geometryOrGraphicAnchor }).refs;
export const dotNetRefs: Record<string, any> = {};

// An observer installed for a map-component id, together with the build that installed it. A later
// build for the same id replaces the entry with its own, so the build is what lets the unwind tell
// its own entry from a newer build's. It is the id's abort signal, which the abort manager creates
// once per build and buildView passes through to buildArcGisMapView unchanged. See
// removeMapComponentObserverAndInterceptor.
interface MapComponentObserverEntry {
    observer: MutationObserver;
    build: AbortSignal;
}

const observers: Record<string, MapComponentObserverEntry> = {};

// Polyfill for crypto.randomUUID
if (typeof crypto !== 'undefined' && !crypto.randomUUID) {
    crypto.randomUUID = () => '10000000-1000-4000-8000-100000000000'.replace(/[018]/g, c =>
        (+c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> +c / 4).toString(16)
    ) as any;
}

export async function buildView(
    abortSignal: AbortSignal,
    gbView: any,
    viewId: string,
    mapType: string,
    buildId: number): Promise<MapViewWrapper | SceneViewWrapper | null> {
    try {
        setCursor('wait');

        clearError();

        if (gbView.allowDefaultEsriLogin !== true && !hasValue(gbView.apiKey) && !hasValue(gbView.appId)) {
            const errorMessage = 'Please add an ArcGISApiKey or ArcGISAppId to use the selected resources. See https://docs.geoblazor.com/pages/authentication.html#arcgis-authentication for more information.';
            globalThis.overflowStyle ??= document.documentElement.style.overflow;
            // listen for the esri-identity-modal popup and hide it
            const observer = new MutationObserver((mutations) => {
                mutations.forEach((mutation) => {
                    if (mutation.type === 'childList') {
                        mutation.addedNodes.forEach((node) => {
                            if (node instanceof HTMLElement) {
                                // Check the node itself
                                if (node.classList.contains('esri-identity-modal')) {
                                    overrideEsriLoginModal(node, viewId, errorMessage);
                                }
                                // Check descendants
                                node.querySelectorAll?.('.esri-identity-modal').forEach((modal) => {
                                    overrideEsriLoginModal(modal as HTMLElement, viewId, errorMessage);
                                });
                            }
                        });
                    } else if (mutation.type === 'attributes') {
                        const target = mutation.target as HTMLElement;
                        if (target.classList.contains('esri-identity-modal')) {
                            overrideEsriLoginModal(target, viewId, errorMessage);
                        } else if (target.tagName === 'html' && target.style.overflow === 'hidden') {
                            // reset overflow style
                            document.documentElement!.style.overflow = globalThis.overflowStyle ?? 'unset';
                        }
                    }
                });
            });

            observer.observe(document.body, {
                childList: true,
                subtree: true,
                attributes: true,
                attributeFilter: ['class', 'style']
            });

            observers[viewId] = { observer, build: abortSignal };
        }

        addHeadLink('_content/dymaptic.GeoBlazor/css/geoblazor.css');

        return await buildArcGisMapView(abortSignal, gbView, viewId, mapType, buildId);

    } catch (e) {
        // A build that was aborted, or whose element the page already removed, was abandoned rather than failed, and
        // there is no element left on the page to reset.
        if (abortSignal.aborted || !isMapElementConnected(viewId)) {
            return null;
        }
        resetMapComponent(viewId);
        showError(viewId);
        throw e;
    } finally {
        setCursor('unset');
    }
}

// hides the ArcGIS popup modal login screen, and shows the warning to add an ArcGIS API key instead.
function overrideEsriLoginModal(element: HTMLElement, viewId: string, errorMessageString: string): void {
    element.parentElement?.removeChild(element);
    // reset overflow style
    document.documentElement!.style.overflow = globalThis.overflowStyle ?? 'unset';
    resetMapComponent(viewId);
    showError(viewId);
    console.error(errorMessageString);
    setCursor('unset', viewId);
}

// read-only widget properties that ArcGIS web components assign in their own constructors
const mirroredReadOnlyProperties = ['activeWorkflow'];

// Only the feature tile source logs "Failed to load tile 3/0/3/0." and then keeps drawing every other tile, so a tile
// it could not load is not a fatal error: a view in a projected spatial reference asks for tiles outside that
// projection's valid range (USA Contiguous Albers, 102003, beyond about 10,000 km north), and an ArcGIS Server answers
// "Failed to execute query.". Esri's samples show this only in the console. Scoped to that module on purpose: a tile
// layer whose tiles all fail (bad URL, revoked key, a server rejecting the layer) is a real error and must surface.
const nonFatalTileLoadModule = 'FeatureSourceEventLog';

function isNonFatalTileLoadFailure(module: string | undefined, args: any[]): boolean {
    // ArcGIS does not always name the module: a log call without one leaves it undefined, and a string operation on
    // it would throw out of the interceptor instead of handing the message back.
    return typeof module === 'string'
        && module.includes(nonFatalTileLoadModule)
        && args.some(a => typeof a === 'string' && a.startsWith('Failed to load tile'));
}

// Leaving a page mid-load tears its ArcGIS view down while layer and widget initialization is still in flight.
// ArcGIS rejects those pending promises with AbortError, or with load:instance-destroyed when it calls load() on
// an object it already destroyed. Both are the expected result of leaving the page, not errors to report.
const teardownCancellationNames = ['AbortError', 'load:instance-destroyed'];

// How long after a GeoBlazor teardown a teardown rejection may still arrive. Matches teardownWindowMilliseconds
// in the browser teardown tests.
const teardownWindowMilliseconds = 6000;
let lastGeoBlazorTeardownTimestamp = -Infinity;

// Records that GeoBlazor tore down a view or widget, so a teardown cancellation arriving shortly after is expected.
export function markGeoBlazorTeardown(): void {
    lastGeoBlazorTeardownTimestamp = Date.now();
}

function isWithinTeardownWindow(): boolean {
    return Date.now() - lastGeoBlazorTeardownTimestamp <= teardownWindowMilliseconds;
}

export function isTeardownCancellation(value: any, depth: number = 0): boolean {
    if (value === null || value === undefined || depth > 2) {
        return false;
    }

    if (typeof value === 'string') {
        return teardownCancellationNames.includes(value);
    }

    if (typeof value !== 'object') {
        return false;
    }

    if (teardownCancellationNames.includes(value.name)) {
        return true;
    }

    // ArcGIS logs or rejects with the cause wrapped in an error or reason property.
    return isTeardownCancellation(value.error, depth + 1)
        || isTeardownCancellation(value.reason, depth + 1)
        || isTeardownCancellation(value.details?.error, depth + 1);
}

// Catches the unhandled rejections ArcGIS's own widgets leave behind when their view is destroyed mid-load, such as
// FeatureFormViewModel's contingent-values load. Our own code cannot attach a handler to those promises; a real
// rejection on a live view is left alone so the browser still reports it. Suppression is gated on a recent GeoBlazor
// teardown, so an unrelated host-app AbortError is never swallowed just because it shares the name.
export function handleTeardownRejection(event: any): boolean {
    if (!isWithinTeardownWindow() || !isTeardownCancellation(event?.reason)) {
        return false;
    }

    console.debug('Ignoring unhandled rejection from a torn-down ArcGIS object.', event.reason);
    event.preventDefault?.();

    return true;
}

if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
    window.addEventListener('unhandledrejection', handleTeardownRejection);
}

// One logged argument as readable text: ArcGIS passes error objects alongside its message, and joining them as they
// are prints "[object Object]".
function describeLogArgument(arg: any): string {
    if (typeof arg === 'string') {
        return arg;
    }

    const message = arg?.message ?? arg?.error?.message;

    if (typeof message === 'string') {
        return message;
    }

    try {
        return JSON.stringify(arg) ?? String(arg);
    } catch {
        return String(arg);
    }
}

export function logUncaughtError(level: string, module: string | undefined, viewId: string, ...args: any[]): boolean {
    console.debug(viewId && viewId !== 'global' ? `Logging for mapView ${viewId}` : 'Logging for authenticationManager');
    if (level !== 'error') {
        return false;
    }

    // Suppress only when every error argument is a teardown cancellation (or the message itself is one), so a real
    // error logged alongside an AbortError still surfaces.
    const errorArguments = args.filter(arg => typeof arg === 'object' && arg !== null);
    const isTeardownLog = errorArguments.length > 0
        ? errorArguments.every(arg => isTeardownCancellation(arg))
        : args.some(arg => isTeardownCancellation(arg));
    if (isTeardownLog) {
        console.debug(module, ...args);
        setCursor('unset', viewId);

        return true;
    }

    // ArcGIS's own web-component constructors mirror read-only widget properties onto the element
    // (arcgis-editor assigns this.activeWorkflow), which Accessor logs as an error. Nothing the app
    // or GeoBlazor can act on, so don't surface it to the user or the .NET error callback. Scoped to
    // the specific properties known to do this - a read-only assignment anywhere else is a real bug
    // (GeoBlazor writing a property it shouldn't) and must still surface. Extend the list only with
    // a property confirmed to be mirrored by an ArcGIS component's own constructor.
    if (args.some(a => typeof a === 'string'
        && a.toLowerCase().includes('cannot assign to read-only property')
        && mirroredReadOnlyProperties.some(p => a.includes(p)))) {
        console.debug(module, ...args);
        return true;
    }

    // A feature tile that failed to load is not a map error: leave it to ArcGIS's own console logging (returning
    // false) so it never shows over the map or reaches the .NET error callback. The cursor is still reset, because
    // returning early skips the reset at the end of this function.
    if (isNonFatalTileLoadFailure(module, args)) {
        console.debug(module, ...args);
        setCursor('unset', viewId);

        return false;
    }

    let error: any = {};

    if (args.length === 3) {
        const innerError = args[2];
        error = {
            message: `${innerError.message}: ${args[1]}`,
            stack: `${module ?? 'ArcGIS'} ${args[0]}`,
            name: innerError.name,
        };
    } else {
        error.message = args.map(describeLogArgument).join(', ');
    }

    if (args[1] && typeof args[1] === 'string' && args[1].toLowerCase().includes('failed to load basemap')) {
        let errorMessage;
        const aborted = args.some(a => a?.toString().toLowerCase().includes('abort'));
        if (aborted) {
            errorMessage = `${module ?? 'ArcGIS'} error: ${error.message}. The request was aborted. Please check other error messages in the browser or server.`;
        } else {
            errorMessage = `${module ?? 'ArcGIS'} error: ${error.message}. Please add an ArcGISApiKey or ArcGISAppId to use the selected resources. See https://docs.geoblazor.com/pages/authentication.html#arcgis-authentication for more information.`;
        }
        // An aborted basemap load is a cancellation, most often the build's own abort signal firing because the page
        // navigated away. Resetting the map element for it replaced and destroyed an element whose build was still
        // running, and that build then wrote `map` onto a destroyed element (Lumina's "setting 'A'").
        if (viewId && viewId !== 'global' && !aborted) {
            resetMapComponent(viewId);
            showError(viewId);
        }
        console.error(errorMessage);
    } else {
        console.error(module, ...args);
    }

    const dotNetRef = dotNetRefs[viewId] as any;
    if (dotNetRef) {
        try {
            const _ = dotNetRef.invokeMethodAsync('OnJavascriptError', error);
        } catch {
            console.debug('Could not invoke GeoBlazor dotnet callback for error message.');
        }
    }
    setCursor('unset', viewId);

    return true;
}

export function showError(viewId: string) {
    let errorDiv: HTMLDivElement | null;
    let errorContainer: HTMLDivElement | null;
    let parentElement: HTMLElement | null;
    if (viewId === 'global') {
        return;
    } else {
        parentElement = document.querySelector(`#map-container-${viewId}`);
        if (!parentElement) {
            return;
        }
    }
    errorContainer = parentElement!.querySelector('.geoblazor-message-overlay') as HTMLDivElement;
    if (!errorContainer) {
        errorContainer = document.createElement('div');
        errorContainer.classList.add('geoblazor-message-overlay');
        parentElement!.appendChild(errorContainer);
    } else {
        errorContainer.parentElement?.removeChild(errorContainer);
        parentElement!.appendChild(errorContainer);
    }
    errorContainer.style.visibility = 'visible';
    errorDiv = errorContainer?.querySelector('.geoblazor-validation-message') as HTMLDivElement;

    if (!errorDiv) {
        errorDiv = document.createElement('div');
        errorContainer?.appendChild(errorDiv);
    }

    if (!errorDiv.classList.contains('geoblazor-validation-message')) {
        errorDiv.classList.add('geoblazor-validation-message');
    }

    errorDiv.innerHTML = '<p>An error occurred while loading the map.</p>';
}

export function clearError() {
    const errorContainer: HTMLDivElement | null = document?.querySelector('.geoblazor-message-overlay') as HTMLDivElement;
    if (errorContainer) {
        const parent = errorContainer.parentElement as HTMLElement;
        parent?.removeChild(errorContainer);
    }
}

/**
 * The registrations a single build owns. Each field is compared by identity, so an unwind can prove
 * it is not taking an entry a later build for the same id has already installed. Omit the owner
 * entirely to unwind whatever the id currently holds, which is what disposal wants.
 */
export interface MapComponentRegistrationOwner {
    interceptor?: any;
    dotNetRef?: any;
    view?: any;
    map?: any;
    /**
     * The id's abort signal, which is created once per build and so identifies the one build this
     * owner speaks for. It is what lets the observer unwind prove an entry is its own. Required
     * rather than optional: an owner without one cannot be ownership checked at all, and the type
     * refuses such a caller instead of letting it unwind nothing in silence.
     */
    build: AbortSignal;
}

/**
 * Whether an unwind may take the observer entry a map-component id currently holds. The abort path
 * passes the build's own registration record, so the entry has to be the one that record installed;
 * disposal passes no owner at all, and a teardown takes whatever the id holds. An absent entry is
 * never owned, because there is nothing to disconnect.
 */
export function ownsRegisteredObserver(entry: MapComponentObserverEntry | undefined,
    owner?: MapComponentRegistrationOwner): entry is MapComponentObserverEntry {
    return entry !== undefined && (owner === undefined || entry.build === owner.build);
}

// The observer and log interceptor a map-component id owns. Kept separate from the registry half
// below because a graphic is unwound through disposeGraphic and must keep its arcGisObjectRefs entry.
function removeMapComponentObserverAndInterceptor(componentId: string, owner?: MapComponentRegistrationOwner): void {
    // An observer is installed by buildView under this same id, and a later build for the id replaces
    // the entry with its own. Only the build that installed the current entry may take it away, so an
    // older build aborting after a newer one registered its observer leaves that observer alone.
    const observerEntry = observers[componentId];
    if (ownsRegisteredObserver(observerEntry, owner)) {
        observerEntry.observer.disconnect();
        delete observers[componentId];
    }

    // A later build for this id splices this build's interceptor out and unshifts its own, so an
    // ownership-checked unwind removes only the interceptor it registered.
    const ownedInterceptor = owner?.interceptor;
    const existingInterceptor = ownedInterceptor === undefined
        ? esriConfig.log.interceptors
            .find(i => i.name === `mapViewInterceptor_${componentId.replace(/-/g, '_')}`)
        : ownedInterceptor;
    const index = esriConfig.log.interceptors.indexOf(existingInterceptor!);
    if (index >= 0) {
        esriConfig.log.interceptors.splice(index, 1);
    }
}

// Drops every registration a component id owns: its observer, its `mapViewInterceptor_<id>` log
// entry, and its entries in arcGisObjectRefs, dotNetRefs, jsObjectRefs, popupTemplateRefs, and
// actionHandlers. It destroys nothing, because the JS objects a build registers belong to ArcGIS or
// to the `<arcgis-map>`/`<arcgis-scene>` web component - which owns its own view and tears it down
// when Blazor removes the element - not to GeoBlazor.
//
// Split out from disposeMapComponent so an aborted map-view build can unwind what it registered
// without tearing anything down; see buildArcGisMapView's abortBuild. Pass the owner for that case,
// so the unwind cannot delete an entry a newer build put there.
export function unwindMapComponentRegistrations(componentId: string, owner?: MapComponentRegistrationOwner): void {
    // A readback-minted id stays registered while any component still holds it, even if the
    // component object itself is disposed directly. The last holder unwinds it through
    // unwindReadbackRegistrations.
    if (hasLiveReadbackHolders(componentId)) {
        return;
    }

    markGeoBlazorTeardown();
    removeMapComponentObserverAndInterceptor(componentId, owner);
    const ownsDotNetEntry: boolean = owner === undefined || dotNetRefs[componentId] === owner.dotNetRef;

    // arcGisObjectRefs and dotNetRefs are the two an id shares with a later build of the same view,
    // so they are the two the owner has to vouch for. The rest are keyed by component ids, never by
    // a view id: jsObjectRefs, popupTemplateRefs, and actionHandlers are written by the popup
    // template and generated wrappers, each under its own component's id.
    if (owner === undefined || arcGisObjectRefs[componentId] === owner.view) {
        if (arcGisObjectRefs.hasOwnProperty(componentId)) {
            delete arcGisObjectRefs[componentId];
        }
    }
    if (owner === undefined || dotNetRefs[componentId] === owner.dotNetRef) {
        if (dotNetRefs.hasOwnProperty(componentId)) {
            delete dotNetRefs[componentId];
        }
    }
    if (jsObjectRefs.hasOwnProperty(componentId)) {
        delete jsObjectRefs[componentId];
    }
    // @ts-ignore hasOwn error
    if (popupTemplateRefs.hasOwnProperty(componentId)) {
        delete popupTemplateRefs[componentId];
    }
    if (actionHandlers.hasOwnProperty(componentId)) {
        actionHandlers[componentId].remove();
        delete actionHandlers[componentId];
    }

    readbackMintedIds.delete(componentId);
    readbackHolders.delete(componentId);
    // an owner that lost the entries to a newer build must not drop that build's claims
    if (ownsDotNetEntry) {
        releaseClaimsFor(componentId);
    }
}

// Ids that resolveGeoBlazorId minted for an object it converted, as opposed to ids it found already registered.
// A minted id exists only because a readback created the entry, which is what lets
// unwindReadbackRegistrations take it back without touching an id another component owns.
const readbackMintedIds = new Set<string>();

// The C# components whose readbacks hold each minted readback id. A readback object can be shared by several live
// components: the first readback mints the id and the rest reuse it, so every component that receives the id holds
// it until it disposes. The id is unwound only when the last holder lets go.
const readbackHolders: Map<string, Set<string>> = new Map<string, Set<string>>();

// Whether a readback-minted id still has at least one live holder. Such an id's registration belongs to those
// holders, not to whichever component happens to dispose the object first.
function hasLiveReadbackHolders(componentId: string): boolean {
    const holders: Set<string> | undefined = readbackHolders.get(componentId);

    return readbackMintedIds.has(componentId) && holders !== undefined && holders.size > 0;
}

// Records that the component whose id is `componentId` holds these readback minted ids. Called after a component's
// readback is copied on the .NET side; ids that were not minted by a readback are ignored, since they belong to
// another component and are never unwound through this path.
export function retainReadbackRegistrations(componentId: string, childIds: string[]): void {
    for (const childId of childIds) {
        if (!readbackMintedIds.has(childId)) {
            continue;
        }
        let holders: Set<string> | undefined = readbackHolders.get(childId);
        if (holders === undefined) {
            holders = new Set<string>();
            readbackHolders.set(childId, holders);
        }
        holders.add(componentId);
    }
}

// Drops the registrations a readback created for the child objects of the component being torn down. Nothing is
// destroyed here for the same reason unwindMapComponentRegistrations destroys nothing: the objects belong to the
// widget or layer they were read from, which is going away on its own.
//
// A widget's `viewModel`, and the view models it holds in turn, arrive as lumina binder proxies rather than as SDK
// objects, and the C# object that receives such a component is a value on its parent rather than a rendered child.
// Nothing disposed it, so nothing removed its arcGisObjectRefs entry, and once the widget was gone the proxy threw
// on every read - which is what lookupGeoBlazorId reported when its registry sweep read `uid` from it.
//
// The owner id is required: the call releases only that component's hold and unwinds the id only when no other
// live component still holds it. An ownerless call used to wipe every holder's hold and unwind the registration
// outright, which is the #1192 bug.
export function unwindReadbackRegistrations(componentIds: string[], ownerId: string): void {
    for (const componentId of componentIds) {
        const holders: Set<string> | undefined = readbackHolders.get(componentId);
        if (holders !== undefined) {
            holders.delete(ownerId);
            if (holders.size === 0) {
                readbackHolders.delete(componentId);
            }
        }
        if (readbackHolders.has(componentId)) {
            continue;
        }
        if (!readbackMintedIds.delete(componentId)) {
            continue;
        }
        unwindMapComponentRegistrations(componentId);
    }
}

// Layer builds shared by a warm-up `Load` and an `AddLayer` (see `layer.ts buildJsLayer`).
// `disposeMapComponent` removes an id's in-flight promise and records it as canceled, so a build that
// resolves after the component is gone can remove the registration it made instead of resurrecting the
// dead id. A build promise always settles: it awaits only local dynamic imports and synchronous ArcGIS
// construction, never network or layer loading, and a rejection clears its entry in `finally`. If a build
// ever hung anyway, disposal still removes the entry so the id is not blocked.
export const layerBuildsInFlight: Map<string, Promise<any>> = new Map();
export const cancelledLayerBuilds: WeakSet<Promise<any>> = new WeakSet();

export async function disposeMapComponent(componentId: string, viewId: string): Promise<void> {
    // A widget build still waiting on its module must not register this id after it is gone.
    cancelWidgetBuild(componentId);
    markGeoBlazorTeardown();

    // A layer build still resolving its module must not re-register this id after it is gone.
    const inFlightLayerBuild = layerBuildsInFlight.get(componentId);
    if (inFlightLayerBuild !== undefined) {
        layerBuildsInFlight.delete(componentId);
        cancelledLayerBuilds.add(inFlightLayerBuild);
    }

    try {
        const component = arcGisObjectRefs[componentId];

        switch (component?.declaredClass) {
            case 'esri.Graphic':
                removeMapComponentObserverAndInterceptor(componentId);
                disposeGraphic(componentId);
                return;
        }

        // This runs before the hasValue check on purpose. An aborted build registers its observer,
        // log interceptor, and dotNetRefs entry before it registers any ArcGIS object, so an id with
        // nothing in arcGisObjectRefs can still own registrations that have to be freed.
        unwindMapComponentRegistrations(componentId);

        // A shared read-back object stays alive and registered while another live component holds it; the last
        // holder unwinds it through unwindReadbackRegistrations.
        if (hasLiveReadbackHolders(componentId)) {
            return;
        }

        if (!hasValue(component)) {
            return;
        }

        const view = arcGisObjectRefs[viewId];
        view?.ui?.remove(component as any);
        if (resolveArcGisComponentElement(component) === null && !isOwnedByLiveView(component, view)) {
            await component.destroy();
        }
        // else: Blazor owns this element, or the live view owns this object; the element's removal
        // triggers the disconnectedCallback teardown, which destroys the view and everything it owns.
    } catch {
        // ignore
    }
}

// Whether `component` is the map of a live view, or that map's basemap or ground. The view owns all three:
// View.destroy() destroys its map, Map.destroy() destroys its basemap and ground, and the <arcgis-map> or
// <arcgis-scene> element destroys its view after Blazor removes it. Destroying one of them first pulls it out
// from under a view that may still be initializing. Blazor often delivers a child <Map>'s dispose before the
// view's (every traced Blazor Server teardown did), and a SceneView whose map was destroyed then throws reading
// `map.ground.undergroundColor` and `map.loaded`. A destroyed basemap aborts the load the map is waiting on
// instead. A layer is not covered: ArcGIS removes a destroyed layer from its map, and removing one layer from a
// live view is an ordinary change. A basemap or ground the map later replaces is covered by replaceMapPart below,
// which destroys it if GeoBlazor no longer has it registered; one still registered belongs to its C# object and is
// destroyed when that object is disposed.
export function isOwnedByLiveView(component: any, view: any): boolean {
    if (!hasValue(view) || view.destroyed) {
        return false;
    }

    const map = view.map;

    if (!hasValue(map)) {
        return false;
    }

    return component === map || component === map.basemap || component === map.ground;
}

// Destroys a map part the map no longer holds. The view only destroys the map's current basemap and ground when it
// dies, so a replaced part has no other owner once its registrations are gone: it was either created by ArcGIS from a
// default or a string, or its dispose was skipped because the live view still held it. A part that is still
// registered belongs to its C# object, which destroys it on disposal, so replacing it must not pull it out from
// under that object.
export function destroySupersededMapPart(previous: any, replacement: any): void {
    if (!hasValue(previous) || previous === replacement || previous.destroyed
        || typeof previous.destroy !== 'function'
        || lookupGeoBlazorId(previous) !== null) {
        return;
    }

    previous.destroy();
}

// Replaces a map's basemap or ground and releases the part it displaced.
export function replaceMapPart(component: any, property: 'basemap' | 'ground', replacement: any): void {
    if (!hasValue(component)) {
        return;
    }

    const previous = component[property];
    component[property] = replacement;
    destroySupersededMapPart(previous, replacement);
}

// Updates a map wrapper's basemap from a C# payload and releases the part it displaced.
export async function replaceMapBasemap(wrapper: any, value: any): Promise<void> {
    const { buildJsBasemap } = await import('./basemap');
    const basemap = await buildJsBasemap(value, wrapper.layerId, wrapper.viewId);
    replaceMapPart(wrapper.widget ?? wrapper.component, 'basemap', basemap);
}

// Updates a map wrapper's ground from a C# payload and releases the part it displaced.
export async function replaceMapGround(wrapper: any, value: any): Promise<void> {
    if (!hasValue(value)) {
        return;
    }

    const { buildJsGround } = await import('./ground');
    const ground = await buildJsGround(value, wrapper.layerId, wrapper.viewId);
    replaceMapPart(wrapper.widget ?? wrapper.component, 'ground', ground);
}

export function disposeGraphic(graphicId: string) {
    for (const groupId in graphicsRefs) {
        const graphics = graphicsRefs[groupId];
        // @ts-ignore hasOwn error
        if (graphics.hasOwnProperty(graphicId)) {
            delete graphics[graphicId];
            return;
        }
    }
}

export async function addLayer(
    layerObject: any,
    mapId: string | null,
    viewId: string,
    isBasemapLayer?: boolean,
    isReferenceLayer?: boolean,
    isQueryLayer?: boolean,
    callback?: Function
) {
    return addArcGisLayer(layerObject, mapId, viewId, isBasemapLayer, isReferenceLayer, isQueryLayer, callback);
}

export function registerGeoBlazorObject(jsObjectRef: any, geoBlazorId: string) {
    if (arcGisObjectRefs.hasOwnProperty(geoBlazorId)) {
        return;
    }
    jsObjectRefs[geoBlazorId] = jsObjectRef;
    arcGisObjectRefs[geoBlazorId] = typeof jsObjectRef.unwrap === 'function'
        ? jsObjectRef.unwrap()
        : jsObjectRef;
    // the mint-to-registration gap the claim bridges ends here
    claimsById.get(geoBlazorId)?.release();
}

// The id an object is registered under in arcGisObjectRefs: the earliest entry that is the same object or has the
// same uid. It used to scan every entry, which made each readback cost as much as the whole registry, and a query
// result registers thousands of geometries. The index reads each entry's uid once, when it is registered, with the
// read guarded, because a stale map-components binder proxy throws on any property read.
export function lookupGeoBlazorId(jsObject: any): string | null {
    return arcGisObjectRegistry.findId(jsObject);
}

// Single source of truth for resolving a GeoBlazor Id during readback (JS -> C#).
// Reuses the Id an object is already registered under (reverse lookup); otherwise asks the
// owning C# View to mint a stable Id via its `GetId` JSInvokable. Returns null when neither is
// possible (e.g. no viewId available). The caller is responsible for registering the object in
// `arcGisObjectRefs`/`jsObjectRefs` under the returned Id. This centralizes the logic that was
// previously inlined into every generated `buildDotNet*Generated` readback function.
export async function resolveGeoBlazorId(jsObject: any, viewId: string | null): Promise<string | null> {
    // Callbacks that overlap on one object (a basemap gallery filter runs one per item, and each projects the
    // whole array) all reach this point before the first caller has registered the object, so each would mint its
    // own id for it. A mint that is already in flight answers every caller that asks while it is pending. The check
    // and the registration below run with no await between them.
    const inFlight: Promise<string | null> | undefined = findMintInFlight(jsObject, viewId);
    if (inFlight !== undefined) {
        return await inFlight;
    }

    // A registered object answers first, so a claim never overrides the id another component registered it under.
    const geoBlazorId = lookupGeoBlazorId(jsObject);
    if (hasValue(geoBlazorId)) {
        return geoBlazorId;
    }

    const claimedId: string | null = findClaimedId(jsObject, viewId);
    if (claimedId !== null) {
        return claimedId;
    }

    if (hasValue(viewId)) {
        const dotNetRef = dotNetRefs[viewId!];
        if (hasValue(dotNetRef)) {
            return await shareMint(jsObject, viewId!, dotNetRef);
        }
    }

    return null;
}

async function mintGeoBlazorId(dotNetRef: any): Promise<string | null> {
    try {
        const mintedId = await dotNetRef.invokeMethodAsync('GetId');
        if (hasValue(mintedId)) {
            readbackMintedIds.add(mintedId);
        }
        return mintedId;
    } catch (e) {
        console.error('Error invoking GetId', e);
    }

    return null;
}

// Mints that are awaiting the .NET view, by object and then by the view asked. The view is part of the key because
// only that view's reference can answer, and a caller that asks through another view must not inherit this answer.
// An entry lives only while its mint is pending; failures are never kept.
interface PendingMint {
    mint: Promise<string | null>;
    // the .NET reference the mint asked; a rebuild of the same view id replaces it, and an answer minted through the
    // old one must not be handed to callers of the new one
    dotNetRef: any;
}

const mintsInFlight: WeakMap<object, Map<string, PendingMint>> = new WeakMap<object, Map<string, PendingMint>>();

// A minted id is not in arcGisObjectRefs until its caller registers the object, and callers often await between the
// two (a dynamic import of the builder module). A second caller arriving in that gap would find neither a pending
// mint nor a registration and mint a duplicate id. The id stays claimed for the object until the first of: the object
// is registered under it, the id is unwound (the caller failed and took its registrations back, so a retry mints
// fresh), the view's .NET reference is disposed or replaced, or the cap below passes. The cap is a backstop for an
// object that is minted and never registered, not the normal end: the gap itself is an awaited import, far under it.
//
// The resolver cannot register the object itself: registerGeoBlazorObject returns early when arcGisObjectRefs
// already holds the id, so a pre-registration would make the caller's own registration a no-op and hide its
// jsObjectRefs wrapper.
const claimExpiryMilliseconds: number = 10000;

interface MintClaim {
    id: string;
    viewId: string;
    dotNetRef: any;
    release: () => void;
}

const claimsByObject: WeakMap<object, Map<string, MintClaim>> = new WeakMap<object, Map<string, MintClaim>>();
const claimsById: Map<string, MintClaim> = new Map<string, MintClaim>();

function findClaimedId(jsObject: any, viewId: string | null): string | null {
    if (typeof jsObject !== 'object' || jsObject === null || !hasValue(viewId)) {
        return null;
    }

    const claim: MintClaim | undefined = claimsByObject.get(jsObject)?.get(viewId!);
    if (claim === undefined) {
        return null;
    }

    if (claim.dotNetRef !== dotNetRefs[viewId!] || hasValue(arcGisObjectRefs[claim.id])) {
        // minted through a reference the view no longer holds, or registered (lookupGeoBlazorId answers from here on)
        claim.release();
        return null;
    }

    return claim.id;
}

function claimMintedId(jsObject: any, viewId: string, id: string, dotNetRef: any): void {
    let byView: Map<string, MintClaim> | undefined = claimsByObject.get(jsObject);
    if (byView === undefined) {
        byView = new Map<string, MintClaim>();
        claimsByObject.set(jsObject, byView);
    }

    byView.get(viewId)?.release();

    const timer: any = setTimeout((): void => claim.release(), claimExpiryMilliseconds);
    // Exists only so the node:test runner is not kept alive by the 10 s claim timers.
    timer?.unref?.();
    const claim: MintClaim = {
        id,
        viewId,
        dotNetRef,
        release: (): void => {
            clearTimeout(timer);
            if (byView!.get(viewId) === claim) {
                byView!.delete(viewId);
            }
            if (claimsById.get(id) === claim) {
                claimsById.delete(id);
            }
        }
    };
    byView.set(viewId, claim);
    claimsById.set(id, claim);
}

// Widget builds still waiting on a module, by widget id. Every widget element module is lazy, so a build
// can be suspended while the widget is removed or disposed; those paths cancel the entry, and the build checks it when
// it resumes so it unwinds instead of registering a widget nothing owns any more. The ticket is an object compared by
// identity, so a re-add of the same id during the wait starts a new build the stale one cannot mistake for its own.
const pendingWidgetBuilds: Record<string, object> = Object.create(null);
// The last build of each id that finished while still current, kept until the widget is removed or disposed.
const completedWidgetBuilds: Record<string, object> = Object.create(null);

export function beginWidgetBuild(widgetId: string): object {
    const ticket = {};
    pendingWidgetBuilds[widgetId] = ticket;

    return ticket;
}

export function isWidgetBuildCurrent(widgetId: string, ticket: object): boolean {
    return pendingWidgetBuilds[widgetId] === ticket;
}

export function endWidgetBuild(widgetId: string, ticket: object): void {
    if (isWidgetBuildCurrent(widgetId, ticket)) {
        delete pendingWidgetBuilds[widgetId];
        completedWidgetBuilds[widgetId] = ticket;
    }
}

export function cancelWidgetBuild(widgetId: string): void {
    delete pendingWidgetBuilds[widgetId];
    delete completedWidgetBuilds[widgetId];
}

// Whether another build of the same id started or finished after this one, so it owns whatever is registered under the
// id now. A builder can hand both builds the same element, so comparing the registered object cannot tell them apart.
export function isWidgetBuildSuperseded(widgetId: string, ticket: object): boolean {
    const newer = pendingWidgetBuilds[widgetId] ?? completedWidgetBuilds[widgetId];

    return newer !== undefined && newer !== ticket;
}

// Called when an id is unwound or removed, or a view's reference is disposed, so a claim never outlives what it
// was for. Builders that register with `arcGisObjectRefs[id] ??= jsObject` end their claim lazily in findClaimedId, so
// every site that deletes a registered id calls this.
export function releaseClaimsFor(componentId: string): void {
    claimsById.get(componentId)?.release();

    for (const claim of [...claimsById.values()]) {
        if (claim.viewId === componentId) {
            claim.release();
        }
    }
}

function findMintInFlight(jsObject: any, viewId: string | null): Promise<string | null> | undefined {
    if (typeof jsObject !== 'object' || jsObject === null || !hasValue(viewId)) {
        return undefined;
    }

    const pending: PendingMint | undefined = mintsInFlight.get(jsObject)?.get(viewId!);

    return pending !== undefined && pending.dotNetRef === dotNetRefs[viewId!] ? pending.mint : undefined;
}

async function shareMint(jsObject: any, viewId: string, dotNetRef: any): Promise<string | null> {
    const mint: Promise<string | null> = mintGeoBlazorId(dotNetRef);
    if (typeof jsObject !== 'object' || jsObject === null) {
        return await mint;
    }

    let byView: Map<string, PendingMint> | undefined = mintsInFlight.get(jsObject);
    if (byView === undefined) {
        byView = new Map<string, PendingMint>();
        mintsInFlight.set(jsObject, byView);
    }

    const pending: PendingMint = { mint, dotNetRef };
    byView.set(viewId, pending);

    try {
        const id: string | null = await mint;
        // Claimed before the pending entry is dropped, in the same synchronous run, so no caller sees neither. A view
        // disposed or rebuilt while the mint was out no longer holds this reference, so its answer is not claimed.
        if (hasValue(id) && dotNetRefs[viewId] === dotNetRef) {
            claimMintedId(jsObject, viewId, id, dotNetRef);
        }
        return id;
    } finally {
        if (byView.get(viewId) === pending) {
            byView.delete(viewId);
        }
    }
}

// region Utility Functions

export function checkHeadLink(source: string): boolean {
    if (!hasValue(source)) {
        return false;
    }

    const link = document.querySelector(`link[href="${source}"]`);
    return link !== null;
}

export function removeHeadLink(source: string) : boolean {
    if (!hasValue(source)) {
        return false;
    }

    // just match the end of the href to allow for versioning or different original sources
    const link = document.querySelector(`link[href$="${source}"]`);
    if (link !== null) {
        link.remove();
        return true;
    }

    return false;
}

export function addHeadLink(source: string) {
    if (!hasValue(source)) {
        return;
    }

    if (document.querySelector(`link[href="${source}"]`) !== null) {
        return;
    }

    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = source;

    const geoblazorLink = document.querySelector('link[href*="_content/dymaptic.GeoBlazor"]');
    document.head.insertBefore(link, geoblazorLink);
}

// The registries hold geometries, spatial references and graphics weakly (indexedObjectRegistry.ts), so a component
// .NET still holds can lose its JavaScript twin to the collector. A caller that passes the .NET object and the type
// name gets the object rebuilt and registered again; a caller that passes only the id cannot, and reads null. The
// switch below is the JavaScript half of the generator rule `TypesThatCanBeRebuiltInJavaScript`, so the two lists are
// meant to name the same types (GeoBlazor issue #1183).
export async function getJsComponent(
    id: string,
    dnObject: any | null = null,
    componentType: string | null = null): Promise<any> {
    const component = jsObjectRefs[id];

    if (hasValue(component)) {
        return asComponentTransport(component);
    }

    if (hasValue(dnObject) && hasValue(componentType)) {
        try {
            switch (componentType) {
                case 'Extent':
                    buildJsExtent(dnObject);
                    break;
                case 'Point':
                    buildJsPoint(dnObject);
                    break;
                case 'Polyline':
                    buildJsPolyline(dnObject);
                    break;
                case 'Polygon':
                    buildJsPolygon(dnObject);
                    break;
                case 'Mesh':
                    buildJsMesh(dnObject);
                    break;
                case 'Circle':
                    buildJsCircle(dnObject);
                    break;
                case 'Multipoint':
                    buildJsMultipoint(dnObject);
                    break;
                case 'SpatialReference':
                    // A reference that names no coordinate system has nothing to rebuild from, and the SDK would
                    // default one. Registering that default would then overwrite the .NET values with the SDK's, so a
                    // getter keeps its own value instead (GeoBlazor issue #1183).
                    if (!hasValue(dnObject.wkid) && !hasValue(dnObject.wkt) && !hasValue(dnObject.wkt2)) {
                        return null;
                    }
                    buildJsSpatialReference(dnObject);
                    break;
                case 'Graphic':
                    buildJsGraphic(dnObject);
                    break;
                default:
                    return null;
            }

            return getJsComponent(id);
        } catch (e) {
            console.error(`Error building JS component for type ${componentType}`, e);
        }
    }
    return null;
}

export function hasValue<T>(prop: T | null | undefined): prop is T {
    return prop !== undefined && prop !== null;
}

// A component whose TypeScript side has no wrapper class (a property-only type: no layer, no widget, no methods of
// its own) still receives the BaseComponent transport calls, because its generated C# getters route through
// InvokeJsMethod -> invokeSerializedMethodForText -> getProperty. The bare ArcGIS object cannot answer those, which
// surfaced as "The value 'invokeSerializedMethodForText' is not a function". Hand back a BaseComponent over the
// object instead of adding members to an ArcGIS Accessor, which rejects properties it does not declare.
const componentTransports = new WeakMap<object, BaseComponent>();

function asComponentTransport(component: any): any {
    if (!hasValue(component) || typeof component !== 'object'
        || typeof component.invokeSerializedMethodForText === 'function') {
        return component;
    }

    let transport = componentTransports.get(component);

    if (!transport) {
        transport = new BaseComponent(component);
        componentTransports.set(component, transport);
    }

    return transport;
}

// The module helpers below take a component from .NET. A property-only component arrives as the transport above,
// so unwrap it back to the ArcGIS object those helpers have always operated on.
function unwrappedComponent(component: any): any {
    return hasValue(component) && typeof component.unwrap === 'function'
        ? component.unwrap()
        : component;
}

// The generated builders that wire a callback-style parameter (a getResults / getSuggestions handler on a
// SearchSource, a list-item modifier, and so on) close over the serialized .NET DTO and call
// `dotNetObject.invokeMethodAsync(...)` on it. The DTO is a plain JS object, so the only .NET reference it
// carries is the `dotNetComponentReference` property every MapComponent serializes. Shim the method onto the
// DTO so those generated closures reach the real .NET reference. This lives here, rather than in a
// SearchSource-specific module, because more than one entry point builds the same DTO: the widget sends its
// `sources` through the union dispatch (`iSupportedSearchSource.gb.ts` -> locatorSearchSource /
// layerSearchSource), which never passed through `searchSource.ts` and so produced
// "dotNetObject.invokeMethodAsync is not a function" when a result handler ran.
export function ensureDotNetInvokeShim(dotNetObject: any): void {
    if (!hasValue(dotNetObject)
        || !hasValue(dotNetObject.dotNetComponentReference)
        || typeof dotNetObject.invokeMethodAsync === 'function') {
        return;
    }

    dotNetObject.invokeMethodAsync = (methodName: string, ...args: any[]) =>
        dotNetObject.dotNetComponentReference.invokeMethodAsync(methodName, ...args);
}

// Return the live JS instance already registered for this dotNet component, else build a new one. Rebuilding a
// registered component duplicates it, and a duplicate container adopts the live object's children, which ArcGIS
// then reparents off the rendered map.
export function getOrBuildJsComponent(dotNetObject: any, build: () => any): any {
    if (hasValue(dotNetObject?.id) && arcGisObjectRefs.hasOwnProperty(dotNetObject.id!)) {
        return arcGisObjectRefs[dotNetObject.id!];
    }

    return build();
}

// we have to wrap the JsObjectReference because a null will throw an error
// https://github.com/dotnet/aspnetcore/issues/52070
export async function getObjectRefForProperty(obj: any, prop: string): Promise<any> {
    const val = await getProperty(obj, prop);
    return {
        value: hasValue(val) ? DotNet.createJSObjectReference(val) : null
    };
}

export async function getProperty(obj: any, prop: string): Promise<any> {
    let val: any;
    if ('getProperty' in obj) {
        val = obj.getProperty(prop);
    } else {
        val = obj[prop];
    }

    // Blazor's interop serializer also writes a Set as an empty object.
    return val instanceof Set ? Array.from(val) : val;
}

// ArcGIS hands a list-valued member back in one of two shapes: a plain JavaScript array, or an ArcGIS Collection.
// A Collection is not an Array - Array.isArray is false for it - but it carries `map` like one, and the generated
// builders map the value item by item. The two shapes therefore share one test, which a single-valued member
// fails. Generated readers use it where ArcGIS declares the member as a value or a list, and it narrows to the
// list arm the way Array.isArray does.
export function isCollectionLike(value: any): value is any[] {
    return Array.isArray(value) || typeof value?.map === 'function';
}

// The mirror image of the Set handling above, for the .NET to ArcGIS direction. A few ArcGIS properties are
// typed as a JavaScript Set rather than as an array (WebLinkChart.rootEntityIds, CreatePopupTemplateOptions's
// visibleFieldNames), and a plain array assigned to one of them is silently useless: ArcGIS iterates the property
// as a Set, so it sees no members. JSON has no Set, so the array the .NET collection serializes to has to be
// rebuilt here. Generated builders route every Set-typed property through this helper.
export function toJsSet(value: any): Set<any> | null {
    if (!hasValue(value)) {
        return null;
    }

    return value instanceof Set ? value : new Set(value);
}

// A .NET string crosses the boundary as text, while ArcGIS declares some of the members it lands in as a raw `any`.
// Those members usually hold JSON, but ArcGIS also accepts plain text in several of them - `PopupTemplate.content`
// and the `content` of a popup's `open` options are HTML - so a bare JSON.parse threw on valid input. Keep what the
// caller structured as JSON (an object, an array, or a JSON-quoted string) and hand everything else over as the text
// it is. A bare number, boolean, or null stays text: "1234" is a parcel number in an attributes bag or a popup, not
// the number 1234, and no rule can tell that apart from a string a caller meant as JSON.
export function parseJsonOrText(value: any): any {
    if (typeof value !== 'string') {
        return value;
    }

    try {
        const parsed: any = JSON.parse(value);

        return typeof parsed === 'string' || (typeof parsed === 'object' && parsed !== null) ? parsed : value;
    } catch {
        return value;
    }
}

// nullable value types cannot be correctly deserialized directly with the current Blazor implementation, so we have
// to wrap them.
export async function getNullableValueTypedProperty(obj: any, prop: string): Promise<any> {
    const val = await getProperty(obj, prop);
    return {
        value: val
    };
}

export async function setProperty(obj: any, prop: string, value: any): Promise<void> {
    if ('setProperty' in obj) {
        obj.setProperty(prop, value);
    } else {
        obj[prop] = sanitize(value);
    }
}

export async function setLayer(obj: any, value: any): Promise<void> {
    if ('setLayer' in obj) {
        await obj.setLayer(value);
    } else {
        let jsLayer: any = null;
        if (hasValue(value)) {
            const { buildJsLayer } = await import('./layer');
            jsLayer = await buildJsLayer(value, null, null);
        }

        obj.layer = jsLayer;
    }
}

export function addToProperty(obj, prop, value) {
    obj = unwrappedComponent(obj);

    if ('addToProperty' in obj) {
        obj.addToProperty(prop, value);
    } else if (Array.isArray(value)) {
        obj[prop].addMany(value);
    } else {
        obj[prop].add(value);
    }
}

export function removeFromProperty(obj, prop, value) {
    obj = unwrappedComponent(obj);

    if ('removeFromProperty' in obj) {
        obj.removeFromProperty(prop, value);
    } else if (Array.isArray(value)) {
        obj[prop].removeMany(value);
    } else {
        obj[prop].remove(value);
    }
}

// this function should only be used for simple types that are guaranteed to succeed in serialization and conversion
export function copyValuesIfExists(originalObject: any, newObject: any, ...params: Array<string>) {
    if (hasValue(originalObject)) {
        params.forEach(p => {
            if (hasValue(originalObject[p]) && originalObject[p] !== newObject[p]) {
                newObject[p] = originalObject[p];
            }
        });
    }
}

export function toUpperFirstChar(str: string): string {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

export function toLowerFirstChar(str: string): string {
    return str.charAt(0).toLowerCase() + str.slice(1);
}

export function getBrowserLanguage(): string {
    return navigator.language;
}

export function createAbortControllerAndSignal() {
    const controller = new AbortController();
    const signal = controller.signal;
    return {
        abortControllerRef: DotNet.createJSObjectReference(controller),
        abortSignalRef: DotNet.createJSObjectReference(signal)
    };
}

export function getCursor(viewId: string): string {
    const view = document.getElementById(`map-container-${viewId}`) as HTMLDivElement;
    return view.parentElement!.style.cursor;
}

export function setCursor(cursorType: string, viewId: string | null = null) {
    requestAnimationFrame(() => {
        const view = document.getElementById(`map-container-${viewId}`) as HTMLDivElement;
        if (hasValue(view)) {
            view.parentElement!.style.cursor = cursorType;
        } else {
            document.body.style.cursor = cursorType;
        }
    });
}

function isArcGisComponentElement(component: any): boolean {
    return component instanceof HTMLElement && component.tagName.toLowerCase().startsWith('arcgis-');
}

// What an <arcgis-*> widget element actually renders. The widget draws its own UI inside the element, so the
// element either delegates to the widget it wraps or clears its own rendered box; it never reports the state
// through a `visible` of its own.
function elementVisibility(element: any): boolean {
    if (hasValue(element.widget) && 'visible' in element.widget) {
        return element.widget.visible;
    }

    return !hasValue(element.style) || element.style.display !== 'none';
}

// Elements whose `visible` getter GeoBlazor installed. The getter is the read path a waiter expression uses;
// the element itself still declares nothing, so this set is what tells the two apart afterwards.
const elementsWithVisibilityGetter = new WeakSet<object>();

// The waiters registered on an element-backed widget, re-evaluated whenever GeoBlazor changes its visibility.
const elementVisibilityWaiters = new WeakMap<object, Set<() => void>>();

// An <arcgis-*> widget element declares no reactive `visible`: the widget renders its own UI inside the
// element, so assigning `element.visible` leaves a plain expando the element never reads and the widget stays
// on screen. Hiding it means clearing its rendered box. The inline `display` does that against any host rule,
// and `hidden` would too here only because map-components' shared styles declare `:host([hidden]){display:none}`
// beside `:host{display:block}` -- a bare user-agent `[hidden]` rule loses to a `:host` display rule.
export function setComponentVisibility(component: any, visible: boolean): void {
    component = unwrappedComponent(component);

    if (!hasValue(component)) {
        return;
    }

    if (isArcGisComponentElement(component)) {
        const applyToWidget = () => {
            if (hasValue(component.widget) && 'visible' in component.widget) {
                component.widget.visible = visible;
            } else if (hasValue(component.style)) {
                component.style.display = visible ? '' : 'none';
            }
            notifyElementVisibilityWaiters(component);
        };
        if (typeof component.componentOnReady === 'function') {
            component.componentOnReady().then(applyToWidget).catch(applyToWidget);
        } else {
            applyToWidget();
        }
        return;
    }

    // Accessor objects (widgets, layers, layer views) define `visible` on the prototype
    if ('visible' in component) {
        component.visible = visible;
        return;
    }

    if (hasValue(component.style)) {
        component.style.display = visible ? '' : 'none';
    }
}

export function getComponentVisibility(component: any): boolean {
    component = unwrappedComponent(component);

    if (!hasValue(component)) {
        return false;
    }
    if (isArcGisComponentElement(component)) {
        return elementVisibility(component);
    }
    if ('visible' in component) {
        return component.visible;
    }
    if (hasValue(component.style)) {
        return component.style.display !== 'none';
    }
    return true;
}

// A waiter expression such as `widget?.visible` needs a reactive `visible` to re-run against. An Accessor has
// one, so reactiveUtils tracks it. A web component widget's element does not, so this answers for the case the
// waiter has to handle itself: an element-backed widget, and an expression that reads its visibility. The test
// is textual on purpose -- any expression that names `visible` on such an element cannot be tracked by
// reactiveUtils at all, so it belongs on the element path even when it reads other members too.
export function isElementVisibilityWatch(component: any, watchExpression: string): boolean {
    if (!isArcGisComponentElement(component) || !/\bvisible\b/.test(watchExpression)) {
        return false;
    }

    return !('visible' in component) || elementsWithVisibilityGetter.has(component);
}

// The handle .NET keeps for a waiter, in the shape reactiveUtils returns so RemoveReactiveWaiter works the same.
export interface ElementVisibilityWaiter {
    remove(): void;
}

function notifyElementVisibilityWaiters(element: any): void {
    const waiters = elementVisibilityWaiters.get(element);

    if (!waiters) {
        return;
    }

    for (const waiter of [...waiters]) {
        waiter();
    }
}

// A waiter on an element-backed widget. reactiveUtils.when re-runs its expression only when a tracked Accessor
// property changes, and the element has none, so the expression would be read once against `undefined` and
// never again. GeoBlazor owns that element's visibility, so it publishes the changes it makes instead: the
// element gains a plain `visible` that reports and forwards to that state, and every setComponentVisibility
// call re-evaluates it. The property is not an ArcGIS accessor and takes part in no reactiveUtils tracking, so
// Accessor objects keep the reactiveUtils path untouched.
export function addElementVisibilityWaiter(element: any, targetName: string, watchExpression: string, once: boolean,
    initial: boolean, dotNetRef: any): ElementVisibilityWaiter {
    if (!('visible' in element)) {
        Object.defineProperty(element, 'visible', {
            get: () => elementVisibility(element),
            // A read-only property would turn an assignment that used to be a harmless expando into a strict-mode
            // TypeError, so a write goes through the same path a SetVisibility call takes.
            set: (value: boolean) => setComponentVisibility(element, !!value),
            configurable: true
        });
        elementsWithVisibilityGetter.add(element);
    }

    let removed = false;

    // The expression is evaluated against the element itself, exactly as the reactiveUtils path evaluates it,
    // so `widget?.visible` reads the getter above and any other member of the element stays reachable.
    const evaluate = new Function(targetName, `return () => ${watchExpression};`)(element) as () => unknown;
    // reactiveUtils.when reports a value that is already true at registration only when `initial` is set, so a
    // waiter registered with `initial` starts from "not visible yet" and the check at the end reports it.
    let lastValue = initial ? false : !!evaluate();

    function check(): void {
        if (removed) {
            return;
        }
        const value = !!evaluate();
        const becameTrue = value && !lastValue;
        lastValue = value;
        if (becameTrue) {
            fire();
        }
    }

    const remove = () => {
        removed = true;
        elementVisibilityWaiters.get(element)?.delete(check);
    };

    const fire = () => {
        if (once) {
            remove();
        }
        requestAnimationFrame(async () => {
            await dotNetRef.invokeMethodAsync('OnReactiveWaiterTrue', watchExpression);
        });
    };

    let waiters = elementVisibilityWaiters.get(element);
    if (!waiters) {
        waiters = new Set<() => void>();
        elementVisibilityWaiters.set(element, waiters);
    }
    waiters.add(check);

    if (initial) {
        check();
    }

    return { remove };
}

// ArcGIS runs popup HTML through its sanitizer, which blanks every link or image URL that has no protocol, so a
// relative path such as `_content/...` arrives as `src=""`. Resolve those against the page before handing it over.
// Placeholders such as `{IMAGE_URL}` are left alone, because ArcGIS substitutes them with field values later.
export function resolveRelativeUrls(html: string): string {
    if (!html.includes('src') && !html.includes('href')) {
        return html;
    }

    const template = document.createElement('template');
    template.innerHTML = html;
    let changed = false;

    template.content.querySelectorAll('[src], [href]').forEach(element => {
        for (const name of ['src', 'href']) {
            const value = element.getAttribute(name)?.trim();

            if (!value || /^[a-z][a-z\d+.-]*:/i.test(value) || value.startsWith('#') || value.includes('{')) {
                continue;
            }

            element.setAttribute(name, new URL(value, document.baseURI).href);
            changed = true;
        }
    });

    return changed ? template.innerHTML : html;
}

export function sanitize(dotNetObject: any): any {
    if (!hasValue(dotNetObject) || typeof dotNetObject !== 'object') {
        return dotNetObject;
    }

    if (Array.isArray(dotNetObject)) {
        return dotNetObject.map(item => sanitize(item));
    }

    const { id, dotNetComponentReference, viewId, jsComponentReference, ...sanitizedDotNetObject } = dotNetObject;
    
    let addLayer = false;

    for (const key in sanitizedDotNetObject) {
        if (key === 'layerId') {
            addLayer = true;
        } else if (typeof sanitizedDotNetObject[key] === 'object' && sanitizedDotNetObject[key] !== null) {
            sanitizedDotNetObject[key] = sanitize(sanitizedDotNetObject[key]);
        }
    }

    if (addLayer) {
        sanitizedDotNetObject.layer = arcGisObjectRefs[sanitizedDotNetObject['layerId']];
        delete sanitizedDotNetObject.layerId;
    }

    return sanitizedDotNetObject;
}

export function generateSerializableJson(object: any): string | null {
    if (!hasValue(object)) {
        return null;
    }
    
    if (object instanceof HTMLElement) {
        const id = applyCaptureIdToElement(object);
        return `{
            "__internalId": "${id}",
            "gb_element_ref_id": "${id}"
        }`;
    }

    if (typeof object !== 'object') {
        return object.toString();
    }

    try {
        // Create a path-based tracking for circular references
        const ancestors: any[] = [];
        const json = JSON.stringify(object, function(key, value) {
            if (key.startsWith('_') || key === 'jsComponentReference') {
                return undefined;
            }
            
            if (value instanceof HTMLElement) {
                const id = applyCaptureIdToElement(value);
                return {
                    __internalId: id,
                    gb_element_ref_id: id
                };
            }

            // JSON.stringify writes a Set as an empty object, which no .NET collection accepts.
            if (value instanceof Set) {
                return Array.from(value);
            }

            // If value is an object (and not null or empty array), check for circularity
            if (typeof value === 'object' && value !== null &&
                !(Array.isArray(value) && value.length === 0)) {

                // `this` is the object that value is contained in,
                // i.e., its direct parent.
                while (ancestors.length > 0 && ancestors.at(-1) !== this) {
                    // this pops us back up one level in the tree to find the actual parent
                    ancestors.pop();
                }

                if (ancestors.includes(value)) {
                    return undefined;
                }
                ancestors.push(value);
                return value;
            }

            return value;
        });

        return json;
    } catch (e) {
        console.error(e);
        throw e;
    }
}

export function removeCircularReferences(jsObject: any) {
    if (typeof jsObject !== 'object') {
        return jsObject;
    }
    const json = generateSerializableJson(jsObject);
    if (!hasValue(json)) {
        return null;
    }
    return JSON.parse(json!);
}

export function buildJsStreamReference(dnObject: any) {
    const encodedArray = buildEncodedJson(dnObject);
    if (!hasValue(encodedArray)) {
        return null;
    }
    return DotNet.createJSStreamReference(encodedArray!);
}

export function buildEncodedJson(object: any, replaceEmptyStrings: boolean = false): Uint8Array {
    const encoder = new TextEncoder();
    return encoder.encode(toReturnText(generateSerializableJson(object), replaceEmptyStrings));
}

export function getDefaultClassInstanceFromModule(module: any) {
    if (module === null || module === undefined) {
        return null;
    }
    if (module.default !== undefined) {
        return new module.default();
    }
    // find the first class in the module
    for (const key in module) {
        if (typeof module[key] === 'function') {
            return new module[key]();
        }
    }
    return null;
}

// Converts a base64 string to an ArrayBuffer
export function base64ToArrayBuffer(base64): Uint8Array {
    const binaryString = atob(base64);
    const bytes = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i++) {
        bytes[i] = binaryString.charCodeAt(i);
    }
    return bytes;
}

export function applyCaptureIdToElement(element: Element): string {
    const referenceCaptureId = crypto.randomUUID();
    element.setAttribute(getCaptureIdAttributeName(referenceCaptureId), '');
    return referenceCaptureId;
}

export function getCaptureIdAttributeName(referenceCaptureId: string) {
    return `_bl_${referenceCaptureId}`;
}

// endregion

// region Load Modules

let _authenticationManager: AuthenticationManager | null = null;
export function getAuthenticationManager(
    dotNetRef: any,
    apiKey: string | null,
    appId: string | null,
    portalUrl: string | null,
    trustedServers: string[] | null,
    fontsUrl: string | null
): AuthenticationManager {
    if (_authenticationManager === null) {
        _authenticationManager = new AuthenticationManager(
            dotNetRef,
            apiKey,
            appId,
            portalUrl,
            trustedServers,
            fontsUrl
        );
    }
    return _authenticationManager;
}

export function throttle(fn, limit) {
    let inThrottle = false;
    return function (this: any, ...args) {
        if (!inThrottle) {
            fn.apply(this, args);
            inThrottle = true;
            setTimeout(() => (inThrottle = false), limit);
        }
    };
}

// endregion