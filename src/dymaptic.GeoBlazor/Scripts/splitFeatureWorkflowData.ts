// override generated code in this file
import SplitFeatureWorkflowDataGenerated from './splitFeatureWorkflowData.gb';
import type SplitFeatureWorkflowData from '@arcgis/core/widgets/Editor/SplitFeatureWorkflowData';

export default class SplitFeatureWorkflowDataWrapper extends SplitFeatureWorkflowDataGenerated {

    constructor(component: SplitFeatureWorkflowData) {
        super(component);
    }

}

export async function buildDotNetSplitFeatureWorkflowData(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSplitFeatureWorkflowDataGenerated } = await import('./splitFeatureWorkflowData.gb');
    return await buildDotNetSplitFeatureWorkflowDataGenerated(jsObject, layerId, viewId);
}

export async function buildJsSplitFeatureWorkflowData(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSplitFeatureWorkflowDataGenerated } = await import('./splitFeatureWorkflowData.gb');
    return await buildJsSplitFeatureWorkflowDataGenerated(dotNetObject, layerId, viewId);
}
