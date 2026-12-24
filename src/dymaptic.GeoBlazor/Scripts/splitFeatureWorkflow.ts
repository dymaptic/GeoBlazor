// override generated code in this file
import SplitFeatureWorkflowGenerated from './splitFeatureWorkflow.gb';
import type SplitFeatureWorkflow from '@arcgis/core/widgets/Editor/SplitFeatureWorkflow';

export default class SplitFeatureWorkflowWrapper extends SplitFeatureWorkflowGenerated {

    constructor(component: SplitFeatureWorkflow) {
        super(component);
    }

}

export async function buildDotNetSplitFeatureWorkflow(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSplitFeatureWorkflowGenerated } = await import('./splitFeatureWorkflow.gb');
    return await buildDotNetSplitFeatureWorkflowGenerated(jsObject, layerId, viewId);
}

export async function buildJsSplitFeatureWorkflow(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSplitFeatureWorkflowGenerated } = await import('./splitFeatureWorkflow.gb');
    return await buildJsSplitFeatureWorkflowGenerated(dotNetObject, layerId, viewId);
}
