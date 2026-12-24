// override generated code in this file
import ConnectedLayerViewGenerated from './connectedLayerView.gb';
import type {ConnectedLayerView} from '@arcgis/core/widgets/LayerList/ListItem';

export default class ConnectedLayerViewWrapper extends ConnectedLayerViewGenerated {

    constructor(component: ConnectedLayerView) {
        super(component);
    }

}

export async function buildDotNetConnectedLayerView(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetConnectedLayerViewGenerated } = await import('./connectedLayerView.gb');
    return await buildDotNetConnectedLayerViewGenerated(jsObject, layerId, viewId);
}

export async function buildJsConnectedLayerView(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsConnectedLayerViewGenerated } = await import('./connectedLayerView.gb');
    return await buildJsConnectedLayerViewGenerated(dotNetObject, layerId, viewId);
}
