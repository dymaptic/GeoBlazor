import { buildDotNetQueryRelatedCapabilitiesGenerated } from './queryRelatedCapabilities.gb';
import { buildJsQueryRelatedCapabilitiesGenerated } from './queryRelatedCapabilities.gb';

export function buildDotNetQueryRelatedCapabilities(jsObject: any): any {
    return buildDotNetQueryRelatedCapabilitiesGenerated(jsObject);
}

export function buildJsQueryRelatedCapabilities(dotNetObject: any): any {
    return buildJsQueryRelatedCapabilitiesGenerated(dotNetObject);
}
