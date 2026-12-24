// override generated code in this file
import MergeFeaturesWorkflowGenerated from './mergeFeaturesWorkflow.gb';
import type MergeFeaturesWorkflow from '@arcgis/core/widgets/Editor/MergeFeaturesWorkflow';

export default class MergeFeaturesWorkflowWrapper extends MergeFeaturesWorkflowGenerated {

    constructor(component: MergeFeaturesWorkflow) {
        super(component);
    }

}

export async function buildDotNetMergeFeaturesWorkflow(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetMergeFeaturesWorkflowGenerated } = await import('./mergeFeaturesWorkflow.gb');
    return await buildDotNetMergeFeaturesWorkflowGenerated(jsObject, layerId, viewId);
}

export async function buildJsMergeFeaturesWorkflow(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsMergeFeaturesWorkflowGenerated } = await import('./mergeFeaturesWorkflow.gb');
    return await buildJsMergeFeaturesWorkflowGenerated(dotNetObject, layerId, viewId);
}
