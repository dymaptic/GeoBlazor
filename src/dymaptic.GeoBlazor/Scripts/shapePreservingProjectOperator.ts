import * as shapePreservingProjectOperator from '@arcgis/core/geometry/operators/shapePreservingProjectOperator';
import ShapePreservingProjectOperatorGenerated from './shapePreservingProjectOperator.gb';
// override generated code in this file

export async function buildDotNetShapePreservingProjectOperator(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetShapePreservingProjectOperatorGenerated } = await import('./shapePreservingProjectOperator.gb');
    return await buildDotNetShapePreservingProjectOperatorGenerated(jsObject, layerId, viewId);
}

export async function buildJsShapePreservingProjectOperator(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsShapePreservingProjectOperatorGenerated } = await import('./shapePreservingProjectOperator.gb');
    return await buildJsShapePreservingProjectOperatorGenerated(dotNetObject, layerId, viewId);
}

export default class ShapePreservingProjectOperatorWrapper extends ShapePreservingProjectOperatorGenerated {

    constructor(_component?: any) {
        super(shapePreservingProjectOperator);
    }

    // the projection engine must be loaded before the operator can project
    private async ensureLoaded(): Promise<void> {
        if (!this.component.isLoaded()) {
            await this.component.load();
        }
    }

    override async execute(geometry: any, outSpatialReference: any, options?: any | null): Promise<any> {
        await this.ensureLoaded();
        return await super.execute(geometry, outSpatialReference, options);
    }

    override async executeMany(geometries: any, outSpatialReference: any, options?: any | null): Promise<any> {
        await this.ensureLoaded();
        return await super.executeMany(geometries, outSpatialReference, options);
    }
}
