// override generated code in this file
import DirectionPointGenerated from './directionPoint.gb';
import type DirectionPoint from '@arcgis/core/rest/support/DirectionPoint';

export default class DirectionPointWrapper extends DirectionPointGenerated {

    constructor(component: DirectionPoint) {
        super(component);
    }

}

export async function buildDotNetDirectionPoint(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetDirectionPointGenerated } = await import('./directionPoint.gb');
    return await buildDotNetDirectionPointGenerated(jsObject, layerId, viewId);
}

export async function buildJsDirectionPoint(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsDirectionPointGenerated } = await import('./directionPoint.gb');
    return await buildJsDirectionPointGenerated(dotNetObject, layerId, viewId);
}
