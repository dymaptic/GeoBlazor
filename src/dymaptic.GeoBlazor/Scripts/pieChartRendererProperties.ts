import { buildDotNetPieChartRendererPropertiesGenerated } from './pieChartRendererProperties.gb';
import { buildJsPieChartRendererPropertiesGenerated } from './pieChartRendererProperties.gb';

export function buildDotNetPieChartRendererProperties(jsObject: any): any {
    return buildDotNetPieChartRendererPropertiesGenerated(jsObject);
}

export function buildJsPieChartRendererProperties(dotNetObject: any): any {
    return buildJsPieChartRendererPropertiesGenerated(dotNetObject);
}
