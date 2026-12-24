import FeatureReductionClusterGenerated from './featureReductionCluster.gb';
import type FeatureReductionCluster from '@arcgis/core/layers/support/FeatureReductionCluster';

export async function buildJsFeatureReductionCluster(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsFeatureReductionClusterGenerated } = await import('./featureReductionCluster.gb');
    return await buildJsFeatureReductionClusterGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetFeatureReductionCluster(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetFeatureReductionClusterGenerated } = await import('./featureReductionCluster.gb');
    return await buildDotNetFeatureReductionClusterGenerated(jsObject, layerId, viewId);
}

export default class FeatureReductionClusterWrapper extends FeatureReductionClusterGenerated {

    constructor(component: FeatureReductionCluster) {
        super(component);
    }

}
