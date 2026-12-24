import { buildDotNetHeatmapSchemeGenerated } from './heatmapScheme.gb';
import { buildJsHeatmapSchemeGenerated } from './heatmapScheme.gb';

export function buildDotNetHeatmapScheme(jsObject: any): any {
    return buildDotNetHeatmapSchemeGenerated(jsObject);
}

export function buildJsHeatmapScheme(dotNetObject: any): any {
    return buildJsHeatmapSchemeGenerated(dotNetObject);
}
