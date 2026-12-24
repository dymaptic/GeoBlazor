import { buildDotNetUpdateCapabilitiesGenerated } from './updateCapabilities.gb';
import { buildJsUpdateCapabilitiesGenerated } from './updateCapabilities.gb';

export function buildDotNetUpdateCapabilities(jsObject: any): any {
    return buildDotNetUpdateCapabilitiesGenerated(jsObject);
}

export function buildJsUpdateCapabilities(dotNetObject: any): any {
    return buildJsUpdateCapabilitiesGenerated(dotNetObject);
}
