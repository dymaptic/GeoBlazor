import { buildDotNetHeatmapRendererResultGenerated } from './heatmapRendererResult.gb';
import { buildJsHeatmapRendererResultGenerated } from './heatmapRendererResult.gb';
export function buildDotNetHeatmapRendererResult(jsObject: any): any {
    return buildDotNetHeatmapRendererResultGenerated(jsObject);
}

export function buildJsHeatmapRendererResult(dotNetObject: any): any {
    return buildJsHeatmapRendererResultGenerated(dotNetObject);
}
