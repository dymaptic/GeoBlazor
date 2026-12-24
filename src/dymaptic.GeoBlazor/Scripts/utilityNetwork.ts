// override generated code in this file
import UtilityNetworkGenerated from './utilityNetwork.gb';
import type UtilityNetwork from '@arcgis/core/networks/UtilityNetwork';

export default class UtilityNetworkWrapper extends UtilityNetworkGenerated {

    constructor(component: UtilityNetwork) {
        super(component);
    }

}

export async function buildDotNetUtilityNetwork(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetUtilityNetworkGenerated } = await import('./utilityNetwork.gb');
    return await buildDotNetUtilityNetworkGenerated(jsObject, layerId, viewId);
}

export async function buildJsUtilityNetwork(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsUtilityNetworkGenerated } = await import('./utilityNetwork.gb');
    return await buildJsUtilityNetworkGenerated(dotNetObject, layerId, viewId);
}
