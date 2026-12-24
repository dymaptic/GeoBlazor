import { buildDotNetImageryMensurationCapabilitiesGenerated } from './imageryMensurationCapabilities.gb';
import { buildJsImageryMensurationCapabilitiesGenerated } from './imageryMensurationCapabilities.gb';

export function buildDotNetImageryMensurationCapabilities(jsObject: any): any {
    return buildDotNetImageryMensurationCapabilitiesGenerated(jsObject);
}

export function buildJsImageryMensurationCapabilities(dotNetObject: any): any {
    return buildJsImageryMensurationCapabilitiesGenerated(dotNetObject);
}
