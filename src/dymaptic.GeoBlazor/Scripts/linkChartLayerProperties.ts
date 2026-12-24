import { buildJsLinkChartLayerPropertiesGenerated } from './linkChartLayerProperties.gb';
import { buildDotNetLinkChartLayerPropertiesGenerated } from './linkChartLayerProperties.gb';
export function buildDotNetLinkChartLayerProperties(jsObject: any): any {
    return buildDotNetLinkChartLayerPropertiesGenerated(jsObject);
}

export function buildJsLinkChartLayerProperties(dotNetObject: any): any {
    return buildJsLinkChartLayerPropertiesGenerated(dotNetObject);
}
