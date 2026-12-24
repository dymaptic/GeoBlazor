import { buildDotNetSyncCapabilitiesGenerated } from './syncCapabilities.gb';
import { buildJsSyncCapabilitiesGenerated } from './syncCapabilities.gb';

export function buildDotNetSyncCapabilities(jsObject: any): any {
    return buildDotNetSyncCapabilitiesGenerated(jsObject);
}

export function buildJsSyncCapabilities(dotNetObject: any): any {
    return buildJsSyncCapabilitiesGenerated(dotNetObject);
}
