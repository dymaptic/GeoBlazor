// override generated code in this file
import AnnotationFeatureLayerViewGenerated from './annotationFeatureLayerView.gb';
import type AnnotationFeatureLayerView from '@arcgis/core/views/layers/AnnotationFeatureLayerView';

export default class AnnotationFeatureLayerViewWrapper extends AnnotationFeatureLayerViewGenerated {

    constructor(component: AnnotationFeatureLayerView) {
        super(component);
    }

}

export async function buildDotNetAnnotationFeatureLayerView(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetAnnotationFeatureLayerViewGenerated } = await import('./annotationFeatureLayerView.gb');
    return await buildDotNetAnnotationFeatureLayerViewGenerated(jsObject, layerId, viewId);
}

export async function buildJsAnnotationFeatureLayerView(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsAnnotationFeatureLayerViewGenerated } = await import('./annotationFeatureLayerView.gb');
    return await buildJsAnnotationFeatureLayerViewGenerated(dotNetObject, layerId, viewId);
}
