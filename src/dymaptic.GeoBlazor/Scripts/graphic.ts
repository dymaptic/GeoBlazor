import Graphic from '@arcgis/core/Graphic';
import {
    arcGisObjectRefs,
    blazorServer,
    buildSerializedEventArgument,
    copyValuesIfExists,
    dotNetRefs,
    generateSerializableJson,
    graphicsRefs,
    hasValue,
    jsObjectRefs,
    lookupGeoBlazorId,
    lookupJsGraphicById
} from './geoBlazor';
import type Geometry from '@arcgis/core/geometry/Geometry';
import type PopupTemplate from '@arcgis/core/PopupTemplate';
import {buildDotNetGeometry, buildJsGeometry} from './geometry';
import {buildJsPopupTemplate} from './popupTemplate';
import {buildDotNetSymbol, buildJsSymbol} from './symbol';
import {buildJsAttributes} from './attributes';
import {GraphicIdIndex} from './graphicIdIndex';

// Graphics already reported to C# via View.RegisterGraphicFromJs.
const notifiedGraphics = new WeakSet<any>();

// The geometry each reported graphic carried when C# last heard about it, so a caller can tell a graphic C# holds an
// old shape for from one it already has the current shape of.
const reportedGeometry = new WeakMap<any, any>();

export function buildJsGraphic(graphicObject: any): any {
    let graphic: Graphic | null = lookupJsGraphicById(graphicObject.id, graphicObject.layerId, graphicObject.viewId);
    if (graphic !== null) {
        graphic.geometry = buildJsGeometry(graphicObject.geometry) as Geometry ?? graphic.geometry;
        graphic.symbol =
            buildJsSymbol(graphicObject.symbol, graphicObject.layerId, graphicObject.viewId) as any ?? graphic.symbol;
    } else {
        graphic = new Graphic({
            geometry: buildJsGeometry(graphicObject.geometry) as Geometry ?? null,
            symbol: buildJsSymbol(graphicObject.symbol, graphicObject.layerId, graphicObject.viewId) as any ?? null,
        });
    }

    if (hasValue(graphicObject.attributes)) {
        graphic.attributes = buildJsAttributes(graphicObject.attributes);
    }

    if (hasValue(graphicObject.popupTemplate)) {
        graphic.popupTemplate = buildJsPopupTemplate(
            graphicObject.popupTemplate,
            graphicObject.layerId,
            graphicObject.viewId
        ) as PopupTemplate;
    }

    if (hasValue(graphicObject.origin)) {
        let layer: any | undefined = undefined;
        if (arcGisObjectRefs.hasOwnProperty(graphicObject.origin.layerId)) {
            layer = arcGisObjectRefs[graphicObject.origin.layerId] as any;
        }
        graphic.origin = {
            type: 'vector-tile',
            layer: layer,
            layerId: graphicObject.origin.arcGISLayerId,
            layerIndex: graphicObject.origin.layerIndex
        };
    }
    
    if (hasValue(graphicObject.layerId) && arcGisObjectRefs.hasOwnProperty(graphicObject.layerId)) {
        graphic.layer = arcGisObjectRefs[graphicObject.layerId] as any;
    }
    
    if (hasValue(graphicObject.aggregateGeometries)) {
        graphic.aggregateGeometries = JSON.parse(graphicObject.aggregateGeometries);
    }

    copyValuesIfExists(graphicObject, graphic, 'visible');

    const groupId = graphicObject.layerId 
        ?? graphicObject.layer?.id 
        ?? graphicObject.viewId;
    if (hasValue(groupId)) {
        if (!graphicsRefs.hasOwnProperty(groupId!)) {
            graphicsRefs[groupId!] = {};
        }
        graphicsRefs[groupId!][graphicObject.id] = graphic;
    }

    // The graphic itself, not a DotNet.createJSObjectReference to it: Blazor holds the target of every such reference
    // until .NET disposes it, so creating one per graphic pinned every graphic ever added, with its geometry, for the
    // life of the page (6,000 graphics after three 2,000-parcel queries, though only the last 2,000 were drawn). The
    // reference was not useful either: getJsComponent wrapped it in a transport whose getProperty read the
    // reference's fields rather than the graphic's. getJsComponent now wraps the graphic, and Blazor makes a
    // reference only when .NET asks for one, which MapComponent.DisposeAsync disposes.
    jsObjectRefs[graphicObject.id] = graphic;
    arcGisObjectRefs[graphicObject.id] = graphic;

    return graphic;
}

// A caller converting many graphics at once (a query result) passes `idIndex`, built once with
// createGraphicIdIndex(), so each graphic is found in a map instead of a scan of every registered graphic.
export function buildDotNetGraphic(
    graphic: Graphic | undefined | null,
    layerId: string | null,
    viewId: string | null,
    idIndex: GraphicIdIndex | null = null): any {
    if (graphic === undefined || graphic === null) return null;
    const dotNetGraphic: any = {};

    // hasValue, not === null: widget DTOs carrying only `layer` deliver layerId as undefined
    if (!hasValue(layerId) && hasValue(graphic.layer)) {
        layerId = lookupGeoBlazorId(graphic.layer);
    }

    let id = idIndex !== null ? idIndex.find(graphic) : lookupGeoBlazorGraphicId(graphic);
    if (id === null) {
        id = crypto.randomUUID();
        const groupId = layerId ?? viewId;
        if (hasValue(groupId)) {
            if (!graphicsRefs.hasOwnProperty(groupId!)) {
                graphicsRefs[groupId!] = {};
            }
            graphicsRefs[groupId!][id] = graphic;
            idIndex?.add(graphic, id);
        }
    }
    dotNetGraphic.id = id;

    copyValuesIfExists(graphic, dotNetGraphic, 'visible', 'aggregateGeometries', 'uid');

    if (hasValue(graphic.attributes)) {
        const fields = (graphic.layer as any)?.fields;
        dotNetGraphic.attributes = Object.keys(graphic.attributes).map(attr => {
            const typedValue = graphic.attributes[attr];
            let valueType: string | undefined = undefined;
            if (hasValue(fields)) {
                const field = fields!.find(f => f.name === attr);
                if (hasValue(field)) {
                    valueType = field!.type;
                }
            }
            valueType ??= Object.prototype.toString.call(typedValue);
            return {
                key: attr,
                value: typedValue?.toString(),
                valueType: valueType
            };
        });
    }
    dotNetGraphic.layerId = layerId;
    dotNetGraphic.viewId = viewId;

    if (hasValue(graphic.symbol)) {
        dotNetGraphic.symbol = buildDotNetSymbol(graphic.symbol);
    }

    if (hasValue(graphic.geometry)) {
        dotNetGraphic.geometry = buildDotNetGeometry(graphic.geometry);
    }

    // Notify once per graphic, on the first readback that resolves to a graphics layer -- NOT on the
    // mint pass, which happens mid-draw while the graphic is still in the Sketch's transient layer.
    // WeakSet so entries die with the graphic; no cleanup needed. C# no-ops for other layer types.
    // The event wrappers call notifyGraphicsFromJs/notifyGraphicsRemovedFromJs directly for the states
    // that matter (a completed create, an update, a delete), where once-only is the wrong rule.
    if (!notifiedGraphics.has(graphic) && hasValue(layerId) && arcGisObjectRefs[layerId!]?.type === 'graphics') {
        // Mark it only once the call is on its way, so a not-yet-ready view reference retries on the next readback.
        if (notifyGraphicsFromJs([dotNetGraphic], layerId, viewId)) {
            notifiedGraphics.add(graphic);
            reportedGeometry.set(graphic, graphic.geometry);
        }
    }

    return dotNetGraphic;
}

/**
 * Whether C# holds this graphic with a different geometry from the one it carries now. A sketch reports its create
 * graphic the first time it reads it back, which is the draw's start state, before the graphic has a shape; the
 * completing state is exactly the case this describes.
 */
export function graphicGeometryIsStale(jsGraphic: any): boolean {
    return notifiedGraphics.has(jsGraphic) && reportedGeometry.get(jsGraphic) !== jsGraphic.geometry;
}

/**
 * Records the geometry C# now holds for a graphic a caller sent itself, so the staleness check stays truthful. The
 * readback path records its own sends; an update or a layer resync sends through notifyGraphicsFromJs and has to say
 * so here.
 */
export function recordReportedGeometry(jsGraphic: any): void {
    if (notifiedGraphics.has(jsGraphic)) {
        reportedGeometry.set(jsGraphic, jsGraphic.geometry);
    }
}

/**
 * Takes back a graphic C# was told about, when JavaScript discards it without it ever joining the layer: a canceled
 * sketch create. Also stops tracking it, so a later readback of the same graphic reports it again. Returns whether a
 * removal was sent.
 */
export function unreportGraphic(jsGraphic: any, layerId: string | null, viewId: string | null): boolean {
    if (!notifiedGraphics.has(jsGraphic)) {
        return false;
    }

    const graphicId = lookupGeoBlazorGraphicId(jsGraphic);

    // Stop tracking only once the removal is on its way. A skipped send leaves the graphic in C#, so it has to stay
    // tracked, the same rule the readback path follows for its first report.
    if (graphicId === null || !notifyGraphicsRemovedFromJs([graphicId], layerId, viewId)) {
        return false;
    }

    notifiedGraphics.delete(jsGraphic);
    reportedGeometry.delete(jsGraphic);

    return true;
}

/**
 * Re-sends a graphic whose geometry changed since C# last heard about it, and records what C# now holds. Returns
 * whether a call was made.
 */
export function refreshReportedGraphic(dotNetGraphic: any, jsGraphic: any, layerId: string | null,
    viewId: string | null): boolean {
    if (!notifyGraphicsFromJs([dotNetGraphic], layerId, viewId)) {
        return false;
    }

    reportedGeometry.set(jsGraphic, jsGraphic.geometry);

    return true;
}

/**
 * Tells C# about graphics JavaScript added to a GraphicsLayer, or refreshed on it. The Sketch widget draws
 * straight into its layer, so the layer's C# Graphics has no other way to learn about the graphic.
 *
 * The payload travels in the event-argument envelope rather than a bare stream reference: a JSStreamReference
 * cannot cross as an argument to a JavaScript-Invokable method, and sending one made every registration fail
 * with only a console message. The envelope also keeps a large graphic from overflowing the transport.
 *
 * Returns whether a call was made, so a caller that reports a graphic only once can tell a real send from a
 * skipped one and retry later.
 */
export function notifyGraphicsFromJs(dotNetGraphics: any[], layerId: string | null, viewId: string | null): boolean {
    const dotNetRef = hasValue(viewId) ? dotNetRefs[viewId!] : null;

    if (!hasValue(dotNetRef) || !hasValue(layerId)) {
        return false;
    }

    let dispatched = false;

    for (const dotNetGraphic of dotNetGraphics) {
        if (!hasValue(dotNetGraphic)) {
            continue;
        }

        invokeGraphicsSync(dotNetRef, layerId, 'RegisterGraphicFromJs', buildGraphicsSyncArgument(dotNetGraphic));
        dispatched = true;
    }

    return dispatched;
}

/**
 * Tells C# about graphics JavaScript removed from a GraphicsLayer, so the layer's C# Graphics stops reporting
 * them. Ids are enough: the removal only has to name what left. Returns whether a call was made.
 */
export function notifyGraphicsRemovedFromJs(graphicIds: string[], layerId: string | null,
    viewId: string | null): boolean {
    const dotNetRef = hasValue(viewId) ? dotNetRefs[viewId!] : null;

    if (!hasValue(dotNetRef) || !hasValue(layerId) || graphicIds.length === 0) {
        return false;
    }

    for (let index = 0; index < graphicIds.length; index += graphicsSyncBatchSize) {
        invokeGraphicsSync(dotNetRef, layerId, 'UnregisterGraphicsFromJs', layerId,
            graphicIds.slice(index, index + graphicsSyncBatchSize));
    }

    return true;
}

/**
 * Tells C# to drop every graphic it holds for the layer except these, which is how an undo or a redo is applied:
 * both rewrite the layer without naming the graphics they touched.
 */
export function pruneGraphicsFromJs(graphicIds: string[], layerId: string | null, viewId: string | null): void {
    const dotNetRef = hasValue(viewId) ? dotNetRefs[viewId!] : null;

    if (!hasValue(dotNetRef) || !hasValue(layerId)) {
        return;
    }

    invokeGraphicsSync(dotNetRef, layerId, 'PruneGraphicsFromJs', layerId, graphicIds);
}

/**
 * Tells C# about graphics removed from a layer through the same per-layer chain as the registrations, so a
 * registration snapshotted before the removal cannot land after it and resurrect the removed graphic.
 */
export function removeGraphicsFromJs(graphicIds: string[], layerId: string | null,
    viewId: string | null): Promise<void> {
    const dotNetRef = hasValue(viewId) ? dotNetRefs[viewId!] : null;

    if (!hasValue(dotNetRef) || !hasValue(layerId) || graphicIds.length === 0) {
        return Promise.resolve();
    }

    let last: Promise<void> = Promise.resolve();

    for (let index = 0; index < graphicIds.length; index += graphicsSyncBatchSize) {
        last = invokeGraphicsSync(dotNetRef, layerId, 'UnregisterGraphicsFromJs', layerId,
            graphicIds.slice(index, index + graphicsSyncBatchSize));
    }

    return last;
}

/**
 * Whether the layer still has a registration or reconcile waiting in the JS-to-C# sync chain. A removal only needs
 * to enter that chain when something is pending; with an idle chain the C# collection already removed the graphic
 * synchronously and no queued snapshot can bring it back.
 */
export function hasPendingGraphicsSync(layerId: string | null): boolean {
    return hasValue(layerId) && (pendingGraphicsSync.get(layerId!) ?? 0) > 0;
}

/**
 * Resolves once every graphics-sync call queued for the layer has reached C#. A generated event listener awaits
 * this before invoking its handler, so OnCreate or OnUpdate cannot read Graphics while an earlier registration
 * or delete still holds the layer's chain.
 */
export function waitForGraphicsSync(layerId: string | null): Promise<void> {
    return hasValue(layerId) ? graphicsSyncChains.get(layerId!) ?? Promise.resolve() : Promise.resolve();
}

/**
 * Resolves the graphics-sync layer id from the component's live layer when one is bound. A widget built before
 * its layer was assigned, or whose layer was swapped after build, must queue, convert, and wait on the same
 * layer id; the builder's captured layerId is only the fallback.
 */
export function resolveGraphicsLayerId(component: any, layerId: string | null): string | null {
    const liveLayer = component?.layer;

    if (hasValue(liveLayer)) {
        const liveLayerId = lookupGeoBlazorId(liveLayer);

        if (hasValue(liveLayerId)) {
            return liveLayerId;
        }
    }

    return layerId;
}

/**
 * Tells C# to drop every graphic in a layer through the same per-layer chain and waits for the reconcile, so a
 * queued registration cannot restore a graphic the layer has already cleared.
 */
export function clearGraphicsFromJs(layerId: string | null, viewId: string | null): Promise<void> {
    const dotNetRef = hasValue(viewId) ? dotNetRefs[viewId!] : null;

    if (!hasValue(dotNetRef) || !hasValue(layerId)) {
        return Promise.resolve();
    }

    return invokeGraphicsSync(dotNetRef, layerId, 'PruneGraphicsFromJs', layerId, []);
}

// Same 16 KB the shipped Blazor Server threshold uses. WebAssembly and Hybrid stream every event because measuring
// them found no speed gain from inline text, but a streamed payload cannot land before the C# handler that follows
// it, and this sync exists so that Graphics already holds the graphic when OnCreate or OnUpdate runs. That is why
// the threshold is passed here: for ordering, not for speed. A sketch graphic fits well under 16 KB, and a larger
// one still streams rather than overflowing the transport; the ordering guarantee stops at that size.
const graphicsSyncTextThreshold = 16 * 1024;

function buildGraphicsSyncArgument(dotNetGraphic: any): any {
    const json = generateSerializableJson(dotNetGraphic);

    return blazorServer
        ? buildSerializedEventArgument(json)
        : buildSerializedEventArgument(json, graphicsSyncTextThreshold);
}

// One call into the view's graphics-sync methods, per layer, each waiting for the previous one to finish. Order
// matters: a create that streams its payload yields while C# reads it, and a delete queued behind it must not be
// applied first, or the delete would be undone by the registration that lands after it. A generated event listener
// waits for the chain before invoking its handler; other callers do not, and the chain catches its own failures so
// a failed sync cannot break the event the user is handling.
const graphicsSyncChains = new Map<string, Promise<void>>();
const pendingGraphicsSync = new Map<string, number>();

// Keep each JS-to-C# removal callback well under SignalR's 32 KB default MaximumReceiveMessageSize. Removing many
// graphics one id per call is slow; sending a large RemoveMany in one array closes the Blazor Server circuit.
const graphicsSyncBatchSize = 200;

function invokeGraphicsSync(dotNetRef: any, layerId: string, methodName: string, ...args: any[]): Promise<void> {
    const previous = graphicsSyncChains.get(layerId) ?? Promise.resolve();
    pendingGraphicsSync.set(layerId, (pendingGraphicsSync.get(layerId) ?? 0) + 1);

    const next: Promise<void> = previous
        .catch(() => undefined)
        .then(async () => {
            await dotNetRef.invokeMethodAsync(methodName, ...args);
        })
        .catch(() => {
            console.debug(`Could not invoke GeoBlazor dotnet callback ${methodName} for graphics sync.`);
        });

    const tracked: Promise<void> = next.then(() => {
        const remaining = (pendingGraphicsSync.get(layerId) ?? 1) - 1;

        if (remaining <= 0) {
            pendingGraphicsSync.delete(layerId);
        } else {
            pendingGraphicsSync.set(layerId, remaining);
        }
    });

    graphicsSyncChains.set(layerId, tracked);

    return tracked;
}

/**
 * The GeoBlazor id already minted for a JavaScript graphic, or null when C# has never been told about it. A caller
 * that has to name a graphic without re-reporting it (a delete, a removal) uses this instead of minting a new id.
 */
export function lookupGraphicId(jsGraphic: any): string | null {
    return lookupGeoBlazorGraphicId(jsGraphic);
}

// One pass over the registered graphics, for a caller about to convert many graphics with buildDotNetGraphic.
export function createGraphicIdIndex(): GraphicIdIndex {
    return new GraphicIdIndex(graphicsRefs);
}

function lookupGeoBlazorGraphicId(jsObject: any): string | null {
    for (const key in graphicsRefs) {
        const group = graphicsRefs[key];
        if (!hasValue(group)) {
            continue;
        }
        for (const k2 in group) {
            const item = group[k2];
            if (!hasValue(item)) {
                delete group[k2];
                continue;
            }

            if (item === jsObject
                // @ts-ignore
                || (hasValue(jsObject.uid) && item.uid === jsObject.uid)) {
                return k2;
            }
        }
    }

    return null;
}
