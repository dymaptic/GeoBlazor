import type AnnotationFeatureSublayer from '@arcgis/core/layers/support/AnnotationFeatureSublayer';
import AnnotationFeatureSublayerGenerated from './annotationFeatureSublayer.gb';
export async function buildDotNetAnnotationFeatureSublayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetAnnotationFeatureSublayerGenerated } = await import('./annotationFeatureSublayer.gb');
    return await buildDotNetAnnotationFeatureSublayerGenerated(jsObject, layerId, viewId);
}

export async function buildJsAnnotationFeatureSublayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsAnnotationFeatureSublayerGenerated } = await import('./annotationFeatureSublayer.gb');
    return await buildJsAnnotationFeatureSublayerGenerated(dotNetObject, layerId, viewId);
}

export default class AnnotationFeatureSublayerWrapper extends AnnotationFeatureSublayerGenerated {

    constructor(component: AnnotationFeatureSublayer) {
        super(component);
    }

}
