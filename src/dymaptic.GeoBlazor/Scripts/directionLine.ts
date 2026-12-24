// override generated code in this file
import DirectionLineGenerated from './directionLine.gb';
import type DirectionLine from '@arcgis/core/rest/support/DirectionLine';

export default class DirectionLineWrapper extends DirectionLineGenerated {

    constructor(component: DirectionLine) {
        super(component);
    }

}

export async function buildDotNetDirectionLine(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetDirectionLineGenerated } = await import('./directionLine.gb');
    return await buildDotNetDirectionLineGenerated(jsObject, layerId, viewId);
}

export async function buildJsDirectionLine(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsDirectionLineGenerated } = await import('./directionLine.gb');
    return await buildJsDirectionLineGenerated(dotNetObject, layerId, viewId);
}
