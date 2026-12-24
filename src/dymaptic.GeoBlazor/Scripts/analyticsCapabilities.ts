import { buildDotNetAnalyticsCapabilitiesGenerated } from './analyticsCapabilities.gb';
import { buildJsAnalyticsCapabilitiesGenerated } from './analyticsCapabilities.gb';

export function buildDotNetAnalyticsCapabilities(jsObject: any): any {
    return buildDotNetAnalyticsCapabilitiesGenerated(jsObject);
}

export function buildJsAnalyticsCapabilities(dotNetObject: any): any {
    return buildJsAnalyticsCapabilitiesGenerated(dotNetObject);
}
