// override generated code in this file
import UpdateFeaturesWorkflowGenerated from './updateFeaturesWorkflow.gb';
import type UpdateFeaturesWorkflow from '@arcgis/core/widgets/Editor/UpdateFeaturesWorkflow';

export default class UpdateFeaturesWorkflowWrapper extends UpdateFeaturesWorkflowGenerated {

    constructor(component: UpdateFeaturesWorkflow) {
        super(component);
    }
    
}

export async function buildJsUpdateFeaturesWorkflow(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsUpdateFeaturesWorkflowGenerated } = await import('./updateFeaturesWorkflow.gb');
    return await buildJsUpdateFeaturesWorkflowGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetUpdateFeaturesWorkflow(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetUpdateFeaturesWorkflowGenerated } = await import('./updateFeaturesWorkflow.gb');
    return await buildDotNetUpdateFeaturesWorkflowGenerated(jsObject, layerId, viewId);
}
