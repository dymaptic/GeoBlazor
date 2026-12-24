import { buildDotNetNetworkSourceJSONGenerated } from './networkSourceJSON.gb';
import { buildJsNetworkSourceJSONGenerated } from './networkSourceJSON.gb';

export function buildDotNetNetworkSourceJSON(jsObject: any): any {
    return buildDotNetNetworkSourceJSONGenerated(jsObject);
}

export function buildJsNetworkSourceJSON(dotNetObject: any): any {
    return buildJsNetworkSourceJSONGenerated(dotNetObject);
}
