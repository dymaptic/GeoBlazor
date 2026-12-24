// override generated code in this file
import ControlPointsGeoreferenceGenerated from './controlPointsGeoreference.gb';
import type ControlPointsGeoreference from '@arcgis/core/layers/support/ControlPointsGeoreference';

export default class ControlPointsGeoreferenceWrapper extends ControlPointsGeoreferenceGenerated {

    constructor(component: ControlPointsGeoreference) {
        super(component);
    }

}

export async function buildDotNetControlPointsGeoreference(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetControlPointsGeoreferenceGenerated } = await import('./controlPointsGeoreference.gb');
    return await buildDotNetControlPointsGeoreferenceGenerated(jsObject, layerId, viewId);
}

export async function buildJsControlPointsGeoreference(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsControlPointsGeoreferenceGenerated } = await import('./controlPointsGeoreference.gb');
    return await buildJsControlPointsGeoreferenceGenerated(dotNetObject, layerId, viewId);
}
