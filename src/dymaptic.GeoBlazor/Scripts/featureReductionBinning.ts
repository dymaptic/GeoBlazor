import FeatureReductionBinningGenerated from './featureReductionBinning.gb';
import type FeatureReductionBinning from '@arcgis/core/layers/support/FeatureReductionBinning';

export async function buildJsFeatureReductionBinning(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsFeatureReductionBinningGenerated } = await import('./featureReductionBinning.gb');
    return await buildJsFeatureReductionBinningGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetFeatureReductionBinning(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetFeatureReductionBinningGenerated } = await import('./featureReductionBinning.gb');
    return await buildDotNetFeatureReductionBinningGenerated(jsObject, layerId, viewId);
}

export default class FeatureReductionBinningWrapper extends FeatureReductionBinningGenerated {

    constructor(component: FeatureReductionBinning) {
        super(component);
    }

}
