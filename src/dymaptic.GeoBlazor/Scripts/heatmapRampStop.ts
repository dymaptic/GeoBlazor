import { buildDotNetHeatmapRampStopGenerated } from './heatmapRampStop.gb';
import { buildJsHeatmapRampStopGenerated } from './heatmapRampStop.gb';

export function buildJsHeatmapRampStop(dotNetObject: any): any {
    return buildJsHeatmapRampStopGenerated(dotNetObject);
}     

export function buildDotNetHeatmapRampStop(jsObject: any): any {
    return buildDotNetHeatmapRampStopGenerated(jsObject);
}
