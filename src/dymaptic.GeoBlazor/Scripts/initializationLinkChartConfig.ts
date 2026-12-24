import { buildJsInitializationLinkChartConfigGenerated } from './initializationLinkChartConfig.gb';
import { buildDotNetInitializationLinkChartConfigGenerated } from './initializationLinkChartConfig.gb';

export function buildDotNetInitializationLinkChartConfig(jsObject: any): any {
    return buildDotNetInitializationLinkChartConfigGenerated(jsObject);
}

export function buildJsInitializationLinkChartConfig(dotNetObject: any): any {
    return buildJsInitializationLinkChartConfigGenerated(dotNetObject);
}
