import { buildDotNetPieChartRampElementGenerated } from './pieChartRampElement.gb';
import { buildJsPieChartRampElementGenerated } from './pieChartRampElement.gb';

export function buildJsPieChartRampElement(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsPieChartRampElementGenerated(dotNetObject, layerId, viewId);
}     

export function buildDotNetPieChartRampElement(jsObject: any): any {
    return buildDotNetPieChartRampElementGenerated(jsObject);
}
