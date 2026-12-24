// override generated code in this file
import NetworkSystemLayersGenerated from './networkSystemLayers.gb';
import type NetworkSystemLayers from '@arcgis/core/networks/support/NetworkSystemLayers';

export default class NetworkSystemLayersWrapper extends NetworkSystemLayersGenerated {

    constructor(component: NetworkSystemLayers) {
        super(component);
    }

}

export async function buildDotNetNetworkSystemLayers(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetNetworkSystemLayersGenerated } = await import('./networkSystemLayers.gb');
    return await buildDotNetNetworkSystemLayersGenerated(jsObject, layerId, viewId);
}

export async function buildJsNetworkSystemLayers(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsNetworkSystemLayersGenerated } = await import('./networkSystemLayers.gb');
    return await buildJsNetworkSystemLayersGenerated(dotNetObject, layerId, viewId);
}
