// override generated code in this file
import ConnectionGenerated from './connection.gb';
import type Connection from '@arcgis/core/core/workers/Connection';

export default class ConnectionWrapper extends ConnectionGenerated {

    constructor(component: Connection) {
        super(component);
    }

}

export async function buildDotNetConnection(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetConnectionGenerated } = await import('./connection.gb');
    return await buildDotNetConnectionGenerated(jsObject, layerId, viewId);
}

export async function buildJsConnection(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsConnectionGenerated } = await import('./connection.gb');
    return await buildJsConnectionGenerated(dotNetObject, layerId, viewId);
}
