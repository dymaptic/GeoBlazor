// override generated code in this file
import SingleParameterValueFeatureRecordSetLayerGenerated from './singleParameterValueFeatureRecordSetLayer.gb';

export default class SingleParameterValueFeatureRecordSetLayerWrapper
    extends SingleParameterValueFeatureRecordSetLayerGenerated {

    constructor(layer: any) {
        super(layer);
    }

}

export async function buildDotNetSingleParameterValueFeatureRecordSetLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSingleParameterValueFeatureRecordSetLayerGenerated } =
        await import('./singleParameterValueFeatureRecordSetLayer.gb');
    return await buildDotNetSingleParameterValueFeatureRecordSetLayerGenerated(jsObject, layerId, viewId);
}

export async function buildJsSingleParameterValueFeatureRecordSetLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSingleParameterValueFeatureRecordSetLayerGenerated } =
        await import('./singleParameterValueFeatureRecordSetLayer.gb');
    return await buildJsSingleParameterValueFeatureRecordSetLayerGenerated(dotNetObject, layerId, viewId);
}
