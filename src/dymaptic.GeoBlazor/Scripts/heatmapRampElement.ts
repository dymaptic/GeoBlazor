import { buildJsHeatmapRampElementGenerated } from './heatmapRampElement.gb';
import { buildDotNetHeatmapRampElementGenerated } from './heatmapRampElement.gb';

export function buildJsHeatmapRampElement(dotNetObject: any): any {
    return buildJsHeatmapRampElementGenerated(dotNetObject);
}     

export function buildDotNetHeatmapRampElement(jsObject: any): any {
    return buildDotNetHeatmapRampElementGenerated(jsObject);
}
