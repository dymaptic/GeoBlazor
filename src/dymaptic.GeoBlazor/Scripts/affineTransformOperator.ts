import * as affineTransformOperator from '@arcgis/core/geometry/operators/affineTransformOperator';
import AffineTransformOperatorGenerated from './affineTransformOperator.gb';
// override generated code in this file

export async function buildDotNetAffineTransformOperator(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetAffineTransformOperatorGenerated } = await import('./affineTransformOperator.gb');
    return await buildDotNetAffineTransformOperatorGenerated(jsObject, layerId, viewId);
}

export async function buildJsAffineTransformOperator(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsAffineTransformOperatorGenerated } = await import('./affineTransformOperator.gb');
    return await buildJsAffineTransformOperatorGenerated(dotNetObject, layerId, viewId);
}

export default class AffineTransformOperatorWrapper extends AffineTransformOperatorGenerated {

    constructor(_component?: any) {
        super(affineTransformOperator);
    }
    
}
