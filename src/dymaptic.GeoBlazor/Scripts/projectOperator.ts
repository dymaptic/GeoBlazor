import * as projectOperator from '@arcgis/core/geometry/operators/projectOperator';
import ProjectOperatorGenerated from './projectOperator.gb';
// override generated code in this file

export async function buildDotNetProjectOperator(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetProjectOperatorGenerated } = await import('./projectOperator.gb');
    return await buildDotNetProjectOperatorGenerated(jsObject, layerId, viewId);
}

export async function buildJsProjectOperator(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsProjectOperatorGenerated } = await import('./projectOperator.gb');
    return await buildJsProjectOperatorGenerated(dotNetObject, layerId, viewId);
}

export default class ProjectOperatorWrapper extends ProjectOperatorGenerated {

    constructor(_component?: any) {
        super(projectOperator);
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
