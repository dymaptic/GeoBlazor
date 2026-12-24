import type MultipointDrawAction from '@arcgis/core/views/draw/MultipointDrawAction';
import MultipointDrawActionGenerated from './multipointDrawAction.gb';
export async function buildDotNetMultipointDrawAction(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetMultipointDrawActionGenerated } = await import('./multipointDrawAction.gb');
    return await buildDotNetMultipointDrawActionGenerated(jsObject, layerId, viewId);
}

export async function buildJsMultipointDrawAction(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsMultipointDrawActionGenerated } = await import('./multipointDrawAction.gb');
    return await buildJsMultipointDrawActionGenerated(dotNetObject, layerId, viewId);
}

export default class MultipointDrawActionWrapper extends MultipointDrawActionGenerated {

    constructor(component: MultipointDrawAction) {
        super(component);
    }

}
