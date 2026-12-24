import type UpdateFeaturesWorkflowData from '@arcgis/core/widgets/Editor/UpdateFeaturesWorkflowData';
import UpdateFeaturesWorkflowDataGenerated from './updateFeaturesWorkflowData.gb';

export async function buildDotNetUpdateFeaturesWorkflowData(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetUpdateFeaturesWorkflowDataGenerated } = await import('./updateFeaturesWorkflowData.gb');
    return await buildDotNetUpdateFeaturesWorkflowDataGenerated(jsObject, layerId, viewId);
}

export async function buildJsUpdateFeaturesWorkflowData(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsUpdateFeaturesWorkflowDataGenerated } = await import('./updateFeaturesWorkflowData.gb');
    return await buildJsUpdateFeaturesWorkflowDataGenerated(dotNetObject, layerId, viewId);
}

export default class UpdateFeaturesWorkflowDataWrapper extends UpdateFeaturesWorkflowDataGenerated {

    constructor(component: UpdateFeaturesWorkflowData) {
        super(component);
    }

}
