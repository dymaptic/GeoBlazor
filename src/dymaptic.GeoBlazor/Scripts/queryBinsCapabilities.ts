import { buildDotNetQueryBinsCapabilitiesGenerated } from './queryBinsCapabilities.gb';
import { buildJsQueryBinsCapabilitiesGenerated } from './queryBinsCapabilities.gb';

export function buildDotNetQueryBinsCapabilities(jsObject: any): any {
    return buildDotNetQueryBinsCapabilitiesGenerated(jsObject);
}

export function buildJsQueryBinsCapabilities(dotNetObject: any): any {
    return buildJsQueryBinsCapabilitiesGenerated(dotNetObject);
}
