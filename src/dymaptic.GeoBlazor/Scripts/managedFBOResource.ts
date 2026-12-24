// override generated code in this file
import ManagedFBOResourceGenerated from './managedFBOResource.gb';
import type ManagedFBOResource from '@arcgis/core/views/3d/webgl/ManagedFBOResource';

export default class ManagedFBOResourceWrapper extends ManagedFBOResourceGenerated {

    constructor(component: ManagedFBOResource) {
        super(component);
    }

}

export async function buildDotNetManagedFBOResource(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetManagedFBOResourceGenerated } = await import('./managedFBOResource.gb');
    return await buildDotNetManagedFBOResourceGenerated(jsObject, layerId, viewId);
}

export async function buildJsManagedFBOResource(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsManagedFBOResourceGenerated } = await import('./managedFBOResource.gb');
    return await buildJsManagedFBOResourceGenerated(dotNetObject, layerId, viewId);
}
