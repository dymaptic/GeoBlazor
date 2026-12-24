// override generated code in this file
import AnnotationFeatureLayerGenerated from './annotationFeatureLayer.gb';
import type AnnotationFeatureLayer from '@arcgis/core/layers/AnnotationFeatureLayer';

export default class AnnotationFeatureLayerWrapper extends AnnotationFeatureLayerGenerated {

    constructor(layer: AnnotationFeatureLayer) {
        super(layer);
    }

}

export async function buildDotNetAnnotationFeatureLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetAnnotationFeatureLayerGenerated } = await import('./annotationFeatureLayer.gb');
    return await buildDotNetAnnotationFeatureLayerGenerated(jsObject, layerId, viewId);
}

export async function buildJsAnnotationFeatureLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsAnnotationFeatureLayerGenerated } = await import('./annotationFeatureLayer.gb');
    return await buildJsAnnotationFeatureLayerGenerated(dotNetObject, layerId, viewId);
}
