// override generated code in this file
import MultipleParameterValueFeatureRecordSetLayerGenerated from './multipleParameterValueFeatureRecordSetLayer.gb';

export default class MultipleParameterValueFeatureRecordSetLayerWrapper
    extends MultipleParameterValueFeatureRecordSetLayerGenerated {

    constructor(layer: any) {
        super(layer);
    }

}

export async function buildDotNetMultipleParameterValueFeatureRecordSetLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetMultipleParameterValueFeatureRecordSetLayerGenerated } =
        await import('./multipleParameterValueFeatureRecordSetLayer.gb');
    return await buildDotNetMultipleParameterValueFeatureRecordSetLayerGenerated(jsObject, layerId, viewId);
}

export async function buildJsMultipleParameterValueFeatureRecordSetLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsMultipleParameterValueFeatureRecordSetLayerGenerated } =
        await import('./multipleParameterValueFeatureRecordSetLayer.gb');
    return await buildJsMultipleParameterValueFeatureRecordSetLayerGenerated(dotNetObject, layerId, viewId);
}
