import { buildJsIPieChartRampElementGenerated } from './iPieChartRampElement.gb';
import { buildDotNetIPieChartRampElementGenerated } from './iPieChartRampElement.gb';
export function buildDotNetIPieChartRampElement(jsObject: any): any {
    return buildDotNetIPieChartRampElementGenerated(jsObject);
}

export function buildJsIPieChartRampElement(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsIPieChartRampElementGenerated(dotNetObject, layerId, viewId);
}
