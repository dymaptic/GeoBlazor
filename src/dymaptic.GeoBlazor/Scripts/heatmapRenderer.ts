import { buildDotNetHeatmapRendererGenerated } from './heatmapRenderer.gb';
import { buildJsHeatmapRendererGenerated } from './heatmapRenderer.gb';
export function buildDotNetHeatmapRenderer(jsObject: any): any {
    return buildDotNetHeatmapRendererGenerated(jsObject);
}

export function buildJsHeatmapRenderer(dotNetObject: any): any {
    return buildJsHeatmapRendererGenerated(dotNetObject);
}
