// override generated code in this file
import VersionManagerGenerated from './versionManager.gb';
import type VersionManager from '@arcgis/core/versionManagement/VersionManager';

export default class VersionManagerWrapper extends VersionManagerGenerated {

    constructor(component: VersionManager) {
        super(component);
    }

}

export async function buildDotNetVersionManager(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetVersionManagerGenerated } = await import('./versionManager.gb');
    return await buildDotNetVersionManagerGenerated(jsObject, layerId, viewId);
}

export async function buildJsVersionManager(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsVersionManagerGenerated } = await import('./versionManager.gb');
    return await buildJsVersionManagerGenerated(dotNetObject, layerId, viewId);
}
