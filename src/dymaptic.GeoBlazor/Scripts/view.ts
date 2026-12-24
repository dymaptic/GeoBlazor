// override generated code in this file
import {
    beginLayoutChange,
    endCodeChangeInFlight,
    endLayoutChangeAfterGrace,
    endUserInput,
    hasValue,
    isCodeChangeInFlight,
    isLayoutChange,
    isUserInputPending,
    pointerDown,
    reactiveUtils,
    setPointerDown,
    setUserInputPending
} from './arcGisJsInterop';
import { isExtentNotificationSuppressed } from './extentSuppression';
import { buildSerializedEventArgument, generateSerializableJson } from './geoBlazor';
import SceneView from '@arcgis/core/views/SceneView';
import type MapView from '@arcgis/core/views/MapView';
import { buildDotNetExtent } from './extent';
import { buildDotNetPoint } from './point';
import { buildDotNetSpatialReference } from './spatialReference';

export async function buildDotNetView(jsObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildDotNetViewGenerated } = await import('./view.gb');
    return await buildDotNetViewGenerated(jsObject, layerId, viewId);

}

export async function buildJsView(dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildJsViewGenerated } = await import('./view.gb');
    return await buildJsViewGenerated(dotNetObject, layerId, viewId);

}

export async function setEventListeners(
    view: MapView | SceneView,
    dotNetRef: any,
    eventRateLimit: number | null): Promise<void> {
    
    reactiveUtils.watch(() => view.spatialReference, () => {
        requestAnimationFrame(async () => {
            await dotNetRef.invokeMethodAsync('OnJsSpatialReferenceChanged', 
                buildDotNetSpatialReference(view.spatialReference));
        });
    });

    let watchExtentTimeoutId: number | undefined;
    reactiveUtils.watch(() => view.extent, () => {
        // Per view: a navigation on another map never mutes this view's reports.
        if (isExtentNotificationSuppressed(view)) return;
        clearTimeout(watchExtentTimeoutId);
        if (!hasValue((view as MapView)?.extent)) {
            return;
        }
        // An input event only makes the user a candidate: a wheel event on a view that does not zoom, a keypress that
        // moves nothing, or a drag that starts and ends on the same pixel must not count as a change the code did not
        // make. The view reporting a new extent is the confirmation, and a gesture that arrives while the code is still
        // applying a change takes the view over rather than being swallowed by that change's mark.
        if (isUserInputPending(view)) {
            endUserInput(view);
            endCodeChangeInFlight(view);
            endLayoutChangeAfterGrace(view);
        } else if (isCodeChangeInFlight(view)) {
            // The view reports a change the code made after the suppression that guarded it is lifted, and it can
            // report a frame or two while it settles. Those reports are the change being applied, not the user moving
            // the map, so they are dropped rather than delivered.
            return;
        } else if (isLayoutChange(view)) {
            // The container resized. Its extent is nobody's gesture, so it is dropped rather than latched, and the
            // bindings keep working. The mark outlives the first settled report because a resize reports more than
            // once.
            if (!(view as MapView).updating) {
                endLayoutChangeAfterGrace(view);
            }

            return;
        }

        // @ts-ignore incorrect Node warning
        watchExtentTimeoutId = setTimeout(() => {
            requestAnimationFrame(async () => {
                // A programmatic change or a layout change can start between scheduling this report and the frame
                // that sends it. Its extent is the code's, not the user's, and .NET already has what it needs.
                if (isCodeChangeInFlight(view) || isLayoutChange(view)) return;

                if (view instanceof SceneView) {
                    await dotNetRef.invokeMethodAsync('OnJavascriptExtentChanged', buildDotNetExtent(view.extent),
                        buildDotNetPoint(view.camera?.position), view.zoom, view.scale, null, view.camera.tilt);
                    return;
                }
                
                await dotNetRef.invokeMethodAsync('OnJavascriptExtentChanged', buildDotNetExtent((view as MapView).extent),
                    buildDotNetPoint((view as MapView).center), (view as MapView).zoom, (view as MapView).scale,
                    (view as MapView).rotation, null);
            });
        }, eventRateLimit ?? 0);
    });
}

// One row per view event that carries a C# callback.
//
// - `name`   is the C# event name. The generated component exposes the JS-Invokable method
//            `OnJs{name}`, the listener flag `has{name}Listener` and the defer flag
//            `has{name}DeferListener`. For the view components these names keep the `View`
//            prefix the ArcGIS map-component declarations add (`arcgisViewClick`), so the
//            method is `OnJsViewClick` and not `OnJsClick`.
// - `tag`    is what the CORE view object's `.on()` expects (`click`, `layerview-create`). It is
//            deliberately NOT the `arcgisView*` DOM event name the `<arcgis-map>` element
//            dispatches: this file listens on the map component's own `MapView`/`SceneView`
//            instance, so the Accessor event names are the ones that fire.
// - `loadPayload`  builds the .NET payload with the same builder the generated builder uses for
//            that event. Kept as a dynamic import so this module does not gain a static cycle
//            back into the event payload builders.
// - `rateLimited`  coalesces bursts through the view's configured rate (drag, mouse-wheel,
//            pointer-move), matching EventsToRateLimit in CustomGenerationRules.json.
type ViewEventSpec = {
    name: string;
    tag: string;
    loadPayload?: (evt: any, layerId: string | null, viewId: string | null) => Promise<any>;
    changesExtent?: boolean;
    rateLimited?: boolean;
    pointerState?: 'down' | 'up';
    /** arm the extent watcher only while a pointer button is held (pointer-move) */
    extentWhilePointerDown?: boolean;
    /**
     * The event can move the view through the keyboard. Only the ArcGIS navigation keys count, and they only make the
     * user a candidate: the view reporting a new extent is what confirms that a key moved it.
     */
    keyNavigation?: boolean;
    /** wire the listener even when C# has no handler, because callers depend on the event */
    alwaysOn?: boolean;
    /**
     * Overrides the C# JS-Invokable method name, which otherwise derives from `name` as `OnJs{name}`.
     * Only the view's layerview-create needs it: its wiring handler predates the generator's 5.x rename
     * and lives on the base `View` as `OnJsViewLayerViewCreate` (capital `View`), because it must run for
     * BOTH MapView and SceneView and it takes the internal payload with the basemap/reference flags. Its
     * generated sibling `OnJsViewLayerviewCreate` deserializes the plain event and does none of that
     * wiring, so routing the event there leaves every LayerView without a JsComponentReference.
     */
    callbackName?: string;
};

// The keys ArcGIS itself uses to navigate a view: arrows pan, plus and minus zoom, and Page Up/Down, Home, and End
// jump. Any other key is not a navigation input, so it must not arm the user-change candidate.
const viewNavigationKeys = new Set([
    'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight',
    '+', '=', '-', '_',
    'PageUp', 'PageDown', 'Home', 'End'
]);

const viewEventSpecs: ViewEventSpec[] = [
    {
        name: 'ViewAnalysisViewCreate',
        tag: 'analysis-view-create',
        loadPayload: async (evt, layerId, viewId) => {
            const { buildDotNetViewAnalysisViewCreateEvent } = await import('./viewAnalysisViewCreateEvent');
            return await buildDotNetViewAnalysisViewCreateEvent(evt, layerId, viewId);
        }
    },
    {
        name: 'ViewAnalysisViewCreateError',
        tag: 'analysis-view-create-error',
        loadPayload: async (evt) => {
            const { buildDotNetViewAnalysisViewCreateErrorEvent } = await import('./viewAnalysisViewCreateErrorEvent');
            return await buildDotNetViewAnalysisViewCreateErrorEvent(evt);
        }
    },
    {
        name: 'ViewAnalysisViewDestroy',
        tag: 'analysis-view-destroy',
        loadPayload: async (evt, layerId, viewId) => {
            const { buildDotNetViewAnalysisViewDestroyEvent } = await import('./viewAnalysisViewDestroyEvent');
            return await buildDotNetViewAnalysisViewDestroyEvent(evt, layerId, viewId);
        }
    },
    {
        name: 'ViewClick',
        tag: 'click',
        loadPayload: async (evt) => {
            const { buildDotNetClickEvent } = await import('./clickEvent');
            return buildDotNetClickEvent(evt);
        }
    },
    {
        name: 'ViewDoubleClick',
        tag: 'double-click',
        changesExtent: true,
        loadPayload: async (evt) => {
            const { buildDotNetDoubleClickEvent } = await import('./doubleClickEvent');
            return buildDotNetDoubleClickEvent(evt);
        }
    },
    { name: 'ViewDoubleTapDrag', tag: 'double-tap-drag' },
    {
        name: 'ViewDrag',
        tag: 'drag',
        changesExtent: true,
        rateLimited: true,
        loadPayload: async (evt) => {
            const { buildDotNetViewDragEvent } = await import('./viewDragEvent');
            return buildDotNetViewDragEvent(evt);
        }
    },
    {
        name: 'ViewHold',
        tag: 'hold',
        loadPayload: async (evt) => {
            const { buildDotNetHoldEvent } = await import('./holdEvent');
            return buildDotNetHoldEvent(evt);
        }
    },
    {
        name: 'ViewImmediateClick',
        tag: 'immediate-click',
        loadPayload: async (evt) => {
            const { buildDotNetImmediateClickEvent } = await import('./immediateClickEvent');
            return buildDotNetImmediateClickEvent(evt);
        }
    },
    {
        name: 'ViewImmediateDoubleClick',
        tag: 'immediate-double-click',
        loadPayload: async (evt) => {
            const { buildDotNetImmediateDoubleClickEvent } = await import('./immediateDoubleClickEvent');
            return buildDotNetImmediateDoubleClickEvent(evt);
        }
    },
    {
        name: 'ViewKeyDown',
        tag: 'key-down',
        keyNavigation: true,
        loadPayload: async (evt) => {
            const { buildDotNetViewKeyDownEvent } = await import('./viewKeyDownEvent');
            return buildDotNetViewKeyDownEvent(evt);
        }
    },
    {
        name: 'ViewKeyUp',
        tag: 'key-up',
        loadPayload: async (evt) => {
            const { buildDotNetViewKeyUpEvent } = await import('./viewKeyUpEvent');
            return buildDotNetViewKeyUpEvent(evt);
        }
    },
    {
        // Wired unconditionally (as the generated builders do): the C# test harness waits on this
        // event to know a layer has rendered, and it is the only signal for that.
        // These are the VIEW-side events ({layer, layerView}); the identically-triggered layer-side
        // events ({layerView, view}) use the separate LayerView*Event types on each Layer.
        name: 'ViewLayerviewCreate',
        tag: 'layerview-create',
        alwaysOn: true,
        callbackName: 'OnJsViewLayerViewCreate',
        loadPayload: async (evt, layerId, viewId) => {
            const { buildDotNetViewLayerViewCreateEvent } = await import('./viewLayerViewCreateEvent');
            return await buildDotNetViewLayerViewCreateEvent(evt, layerId, viewId);
        }
    },
    {
        name: 'ViewLayerviewCreateError',
        tag: 'layerview-create-error',
        loadPayload: async (evt, layerId, viewId) => {
            const { buildDotNetViewLayerViewCreateErrorEvent } = await import('./viewLayerViewCreateErrorEvent');
            return await buildDotNetViewLayerViewCreateErrorEvent(evt, layerId, viewId);
        }
    },
    {
        name: 'ViewLayerviewDestroy',
        tag: 'layerview-destroy',
        loadPayload: async (evt, layerId, viewId) => {
            const { buildDotNetViewLayerViewDestroyEvent } = await import('./viewLayerViewDestroyEvent');
            return await buildDotNetViewLayerViewDestroyEvent(evt, layerId, viewId);
        }
    },
    {
        name: 'ViewMouseWheel',
        tag: 'mouse-wheel',
        changesExtent: true,
        rateLimited: true,
        loadPayload: async (evt) => {
            const { buildDotNetViewMouseWheelEvent } = await import('./viewMouseWheelEvent');
            return buildDotNetViewMouseWheelEvent(evt);
        }
    },
    {
        name: 'ViewPointerDown',
        tag: 'pointer-down',
        pointerState: 'down',
        loadPayload: async (evt) => {
            const { buildDotNetPointerEvent } = await import('./pointerEvent');
            return buildDotNetPointerEvent(evt);
        }
    },
    {
        name: 'ViewPointerEnter',
        tag: 'pointer-enter',
        loadPayload: async (evt) => {
            const { buildDotNetPointerEvent } = await import('./pointerEvent');
            return buildDotNetPointerEvent(evt);
        }
    },
    {
        name: 'ViewPointerLeave',
        tag: 'pointer-leave',
        loadPayload: async (evt) => {
            const { buildDotNetPointerEvent } = await import('./pointerEvent');
            return buildDotNetPointerEvent(evt);
        }
    },
    {
        name: 'ViewPointerMove',
        tag: 'pointer-move',
        extentWhilePointerDown: true,
        rateLimited: true,
        loadPayload: async (evt) => {
            const { buildDotNetPointerEvent } = await import('./pointerEvent');
            return buildDotNetPointerEvent(evt);
        }
    },
    {
        name: 'ViewPointerUp',
        tag: 'pointer-up',
        pointerState: 'up',
        loadPayload: async (evt) => {
            const { buildDotNetPointerEvent } = await import('./pointerEvent');
            return buildDotNetPointerEvent(evt);
        }
    },
    { name: 'ViewVerticalTwoFingerDrag', tag: 'vertical-two-finger-drag' },
    { name: 'ViewChange', tag: 'view-change' },
    { name: 'ViewReadyChange', tag: 'view-ready-change' },
    { name: 'ViewReadyError', tag: 'view-ready-error' },
    { name: 'LoadError', tag: 'load-error' }
];

// Wires the full set of ArcGIS view events (`view.on(...)`) onto an already-constructed
// MapView/SceneView, invoking the matching C# `OnJs*` handlers.
//
// The generated `buildJsMapViewGenerated`/`buildJsSceneViewGenerated` builders embed this same
// event wiring, but they only do so on a *freshly-constructed* `new MapView()/new SceneView()`.
// The primary render path (`buildArcGisMapView`) uses the `<arcgis-map>`/`<arcgis-scene>` web
// component's own view, which never passes through those builders, so its events were previously
// never wired. This function wires them onto that existing web-component view instead.
//
// `dotNetObject` supplies the `has*Listener` gating flags (serialized from the C# View component);
// `dotNetRef` is the DotNetComponentReference used for the interop callbacks.
export async function setViewEvents(view: MapView | SceneView, dotNetObject: any, dotNetRef: any,
    viewId: string | null, eventRateLimit: number | null): Promise<void> {
    const layerId: string | null = null;
    const rateLimit = eventRateLimit ?? 100;
    // event names below include SceneView-only events (e.g. analysis-view-*) that are not part of
    // the MapView `.on()` overload set, so use an untyped handle to attach every handler uniformly.
    const v: any = view;

    for (const spec of viewEventSpecs) {
        const listenerFlag = `has${spec.name}Listener`;
        const deferFlag = `has${spec.name}DeferListener`;
        const hasListener = spec.alwaysOn
            || (hasValue(dotNetObject?.[listenerFlag]) && dotNetObject[listenerFlag]);
        const hasDeferListener = hasValue(dotNetObject?.[deferFlag]) && dotNetObject[deferFlag];

        // An event that moves the view makes the user a candidate even when C# has no handler for it, and the pointer
        // transitions are always tracked so `pointerDown` is known, so those are wired regardless: the extent
        // bookkeeping must not depend on a component subscribing to an event.
        const drivesView = spec.changesExtent || spec.extentWhilePointerDown || spec.pointerState !== undefined
            || spec.keyNavigation === true;

        if (!hasListener && !drivesView) {
            continue;
        }

        let timeoutId: number | undefined;

        v.on(spec.tag, async (evt: any) => {
            if (spec.pointerState === 'down') {
                setPointerDown(true);
            } else if (spec.pointerState === 'up') {
                setPointerDown(false);
            }

            const keyNavigates = spec.keyNavigation === true && viewNavigationKeys.has(evt?.key);

            if (spec.changesExtent || (spec.extentWhilePointerDown && pointerDown) || keyNavigates) {
                // An input that can move the view makes the user a candidate; the view's own report is what confirms
                // it. The code change's mark is left in place, so a report that belongs to a change still being
                // applied cannot confirm a gesture that moved nothing.
                setUserInputPending(view);
            }

            if (!hasListener) {
                return;
            }

            if (hasDeferListener) {
                // The 5.x defer contract takes the operation: `defer(operation)` runs it and pauses
                // the whole input pipeline until the returned promise settles. The .NET round trip
                // IS the operation, so it is passed inline. Calling `defer()` with no argument (the
                // 4.x shape) reaches `(undefined).then(...)` and throws after the pause flag is set.
                await evt.defer(async () => {
                    const deferEventArgument = buildSerializedEventArgument(generateSerializableJson(evt ?? {}));
                    await dotNetRef.invokeMethodAsync(`OnJs${spec.name}Defer`, deferEventArgument);
                });
            }

            const dispatch = async () => {
                const payload = spec.loadPayload
                    ? await spec.loadPayload(evt, layerId, viewId)
                    : evt;

                const eventArgument = buildSerializedEventArgument(generateSerializableJson(payload ?? {}));
                await dotNetRef.invokeMethodAsync(spec.callbackName ?? `OnJs${spec.name}`, eventArgument);
            };

            if (!spec.rateLimited) {
                await dispatch();

                return;
            }

            if (hasValue(timeoutId)) {
                clearTimeout(timeoutId);
                timeoutId = undefined;
            }

            // @ts-ignore incorrect Node warning
            timeoutId = setTimeout(async () => {
                timeoutId = undefined;
                await dispatch();
            }, rateLimit);
        });
    }

    // The core view has no C# `resize` callback (the map-component `arcgisViewResize` event has no
    // generated handler), but the extent watcher in setEventListeners arms on a resize.
    v.on('resize', () => {
        beginLayoutChange(view);
    });
}
