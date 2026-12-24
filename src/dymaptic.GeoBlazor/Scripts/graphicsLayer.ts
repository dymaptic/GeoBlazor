// override generated code in this file
import GraphicsLayerGenerated from './graphicsLayer.gb';
import type GraphicsLayer from '@arcgis/core/layers/GraphicsLayer';
import {graphicsRefs, hasValue, lookupJsGraphicById} from './geoBlazor';
import {clearGraphicsFromJs, hasPendingGraphicsSync, removeGraphicsFromJs} from './graphic';

export default class GraphicsLayerWrapper extends GraphicsLayerGenerated {

    constructor(layer: GraphicsLayer) {
        super(layer);
    }

    async load(signal: AbortSignal): Promise<any> {
        const options = {signal: signal};
        const result = await this.layer.load(options);
        return await buildDotNetGraphicsLayer(result, this.layerId, this.viewId);
    }
    // These methods are invoked only by GraphicsLayer.Remove/RemoveMany/RemoveAll, after C# has already removed the
    // graphic from its own collection. A notification is needed only when the layer's JS-to-C# sync chain is busy,
    // where an already queued registration could otherwise re-add the graphic after that local removal.
    async remove(graphic: any): Promise<void> {
        const jsGraphic = lookupJsGraphicById(graphic.id, this.geoBlazorId, this.viewId);
        if (hasValue(jsGraphic)) {
            this.layer.remove(jsGraphic!);
        }
        if (hasValue(graphicsRefs[this.geoBlazorId!])) {
            delete graphicsRefs[this.geoBlazorId!][graphic.id];
        }
        if (hasPendingGraphicsSync(this.geoBlazorId)) {
            await removeGraphicsFromJs([graphic.id], this.geoBlazorId, this.viewId);
        }
    }

    async removeAll(): Promise<void> {
        this.layer.removeAll();
        graphicsRefs[this.geoBlazorId!] = {};
        if (hasPendingGraphicsSync(this.geoBlazorId)) {
            await clearGraphicsFromJs(this.geoBlazorId, this.viewId);
        }
    }

    async removeMany(graphics: any): Promise<void> {
        // A readback graphic nothing displays can already be collected, as in remove, so drop the misses.
        const jsGraphics = graphics
            .map((i: any) => lookupJsGraphicById(i.id, this.geoBlazorId, this.viewId))
            .filter((i: any) => hasValue(i));
        if (jsGraphics.length > 0) {
            this.layer.removeMany(jsGraphics);
        }
        graphics.forEach((graphic: any) => {
            if (hasValue(graphicsRefs[this.geoBlazorId!])) {
                delete graphicsRefs[this.geoBlazorId!][graphic.id];
            }
        });
        if (hasPendingGraphicsSync(this.geoBlazorId)) {
            await removeGraphicsFromJs(graphics.map((i: any) => i.id), this.geoBlazorId, this.viewId);
        }
    }
}

export async function buildJsGraphicsLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildJsGraphicsLayerGenerated} = await import('./graphicsLayer.gb');
    const jsObject = await buildJsGraphicsLayerGenerated(dotNetObject, layerId, viewId);

    if (hasValue(dotNetObject.graphics) && dotNetObject.graphics.length > 0) {
        const { buildJsGraphic } = await import('./graphic');
        jsObject.graphics = dotNetObject.graphics.map(i => buildJsGraphic(i)) as any;
    }
    
    return jsObject;
}

export async function buildDotNetGraphicsLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildDotNetGraphicsLayerGenerated} = await import('./graphicsLayer.gb');
    return await buildDotNetGraphicsLayerGenerated(jsObject, layerId, viewId);
}
