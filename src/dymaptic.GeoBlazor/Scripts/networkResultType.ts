import { buildDotNetNetworkResultTypeGenerated } from './networkResultType.gb';
import { buildJsNetworkResultTypeGenerated } from './networkResultType.gb';

export function buildDotNetNetworkResultType(jsObject: any): any {
    return buildDotNetNetworkResultTypeGenerated(jsObject);
}

export function buildJsNetworkResultType(dotNetObject: any): any {
    return buildJsNetworkResultTypeGenerated(dotNetObject);
}
