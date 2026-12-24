// override generated code in this file
import NetworkGenerated from './network.gb';
import type Network from '@arcgis/core/networks/Network';

export default class NetworkWrapper extends NetworkGenerated {

    constructor(component: Network) {
        super(component);
    }

}

export async function buildDotNetNetwork(jsObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildDotNetNetworkGenerated } = await import('./network.gb');
    return await buildDotNetNetworkGenerated(jsObject, layerId, viewId);
}

export async function buildJsNetwork(dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildJsNetworkGenerated } = await import('./network.gb');
    return await buildJsNetworkGenerated(dotNetObject, layerId, viewId);
}
