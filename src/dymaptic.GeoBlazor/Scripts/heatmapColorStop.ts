import { buildDotNetHeatmapColorStopGenerated } from './heatmapColorStop.gb';
import { buildJsHeatmapColorStopGenerated } from './heatmapColorStop.gb';

export function buildDotNetHeatmapColorStop(jsObject: any): any {
    return buildDotNetHeatmapColorStopGenerated(jsObject);
}

export function buildJsHeatmapColorStop(dotNetObject: any): any {
    return buildJsHeatmapColorStopGenerated(dotNetObject);
}
