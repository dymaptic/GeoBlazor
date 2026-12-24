// override generated code in this file
import SketchWidgetGenerated from './sketchWidget.gb';
import type { ArcgisSketch } from '@arcgis/map-components/dist/components/arcgis-sketch';
import {
    buildDotNetGraphic,
    graphicGeometryIsStale,
    lookupGraphicId,
    notifyGraphicsFromJs,
    notifyGraphicsRemovedFromJs,
    pruneGraphicsFromJs,
    recordReportedGeometry,
    refreshReportedGraphic,
    resolveGraphicsLayerId
} from './graphic';
import { hasValue } from './geoBlazor';

export default class SketchWidgetWrapper extends SketchWidgetGenerated {

    constructor(widget: ArcgisSketch) {
        super(widget);

        // Keep the target layer's C# Graphics in step with what Sketch does to that layer, whatever the
        // application subscribes to. The generated listeners exist only for the events an app sets a handler
        // for, and the layer's contents are the layer's, not the handler's: an app that reads Graphics on its
        // own schedule must still see a sketched graphic, and must still stop seeing a deleted one.
        widget.addEventListener('arcgisCreate', (evt: any) => this.onGraphicsChanged(evt, 'create'));
        widget.addEventListener('arcgisUpdate', (evt: any) => this.onGraphicsChanged(evt, 'update'));
        widget.addEventListener('arcgisDelete', (evt: any) => this.onGraphicsChanged(evt, 'delete'));
        widget.addEventListener('arcgisUndo', () => this.resyncLayer());
        widget.addEventListener('arcgisRedo', () => this.resyncLayer());
    }

    // The layer this widget draws into: the live layer once one is bound, otherwise the id it was built with.
    // The generated listeners resolve through the same helper, so queueing, payload conversion, and waiting
    // cannot key off different layer ids after a post-build layer assignment or swap.
    private get targetLayerId(): string | null {
        return resolveGraphicsLayerId(this.widget, this.layerId);
    }

    private onGraphicsChanged(evt: any, kind: 'create' | 'update' | 'delete'): void {
        const layerId = this.targetLayerId;
        const detail = evt?.detail;

        if (!hasValue(layerId) || !hasValue(detail)) {
            return;
        }

        if (kind === 'delete') {
            // A deleted graphic was named to C# when it was created, so its id is what identifies it here.
            const ids = toArray(detail.graphics)
                .map((graphic: any) => lookupGraphicId(graphic))
                .filter((id: string | null): id is string => hasValue(id));

            notifyGraphicsRemovedFromJs(ids, layerId, this.viewId);

            return;
        }

        // Create and update both report per-state events; only the completed one carries the final shape.
        if (detail.state !== 'complete') {
            return;
        }

        const jsGraphics =
            kind === 'create' ? (hasValue(detail.graphic) ? [detail.graphic] : []) : toArray(detail.graphics);
        const dotNetGraphics = jsGraphics.map((graphic: any) => buildDotNetGraphic(graphic, layerId, this.viewId));

        if (kind === 'update') {
            // An update reshapes a graphic C# already holds, whose readback is skipped as already reported, so this
            // send is what refreshes the entry in place, symbol and geometry alike.
            if (notifyGraphicsFromJs(dotNetGraphics, layerId, this.viewId)) {
                jsGraphics.forEach((graphic: any) => recordReportedGeometry(graphic));
            }

            return;
        }

        // A create's finished shape. C# holds the graphic from the readback taken at the draw's start state, where the
        // graphic still had no geometry, so the shape goes out unless this readback is the one that just registered it.
        // The shared event builder (createEvent.ts) makes the same check for the SketchViewModel, which has no wrapper
        // listener of its own; the geometry each send records keeps the two from sending twice.
        jsGraphics.forEach((graphic: any, index: number) => {
            if (graphicGeometryIsStale(graphic)) {
                refreshReportedGraphic(dotNetGraphics[index], graphic, layerId, this.viewId);
            }
        });
    }

    // An undo or a redo rewrites the layer without naming the graphics it restored or removed, so the whole set
    // is reconciled: report what the layer holds now, then drop every entry it no longer holds.
    private resyncLayer(): void {
        const layerId = this.targetLayerId;
        const liveLayer = (this.widget as any)?.layer;

        if (!hasValue(layerId) || !hasValue(liveLayer) || !hasValue(liveLayer.graphics)) {
            return;
        }

        const present = toArray(liveLayer.graphics);
        const dotNetGraphics = present.map((graphic: any) => buildDotNetGraphic(graphic, layerId, this.viewId));

        if (notifyGraphicsFromJs(dotNetGraphics, layerId, this.viewId)) {
            present.forEach((graphic: any) => recordReportedGeometry(graphic));
        }

        const keep: string[] = dotNetGraphics.map((graphic: any) => graphic.id);

        // ArcGIS also raises redo while a create drag is still running, before the graphic being drawn is in the
        // layer. C# registered that graphic at the draw's start state, so it stays; pruning it raced the create's
        // completion and could leave the page's create handler reading Graphics without the new shape.
        const creating = (this.widget as any)?.createGraphic;
        const creatingId = hasValue(creating) && !present.includes(creating) ? lookupGraphicId(creating) : null;

        if (hasValue(creatingId)) {
            keep.push(creatingId);
        }

        pruneGraphicsFromJs(keep, layerId, this.viewId);
    }
}

function toArray(value: any): any[] {
    return hasValue(value) ? Array.from(value) : [];
}

export async function buildDotNetSketchWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSketchWidgetGenerated } = await import('./sketchWidget.gb');
    return await buildDotNetSketchWidgetGenerated(jsObject, layerId, viewId);
}

export async function buildJsSketchWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSketchWidgetGenerated } = await import('./sketchWidget.gb');
    return await buildJsSketchWidgetGenerated(dotNetObject, layerId, viewId);
}
