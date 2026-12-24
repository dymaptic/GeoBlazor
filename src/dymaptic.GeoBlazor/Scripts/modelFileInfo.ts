// override generated code in this file
import ModelFileInfoGenerated from './modelFileInfo.gb';
import type ModelFileInfo from '@arcgis/core/layers/scene/ModelFileInfo';

export default class ModelFileInfoWrapper extends ModelFileInfoGenerated {

    constructor(component: ModelFileInfo) {
        super(component);
    }

}

export async function buildDotNetModelFileInfo(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetModelFileInfoGenerated } = await import('./modelFileInfo.gb');
    return await buildDotNetModelFileInfoGenerated(jsObject, layerId, viewId);
}

export async function buildJsModelFileInfo(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsModelFileInfoGenerated } = await import('./modelFileInfo.gb');
    return await buildJsModelFileInfoGenerated(dotNetObject, layerId, viewId);
}
