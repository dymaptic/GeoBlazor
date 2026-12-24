// override generated code in this file
import UnitIdentifierManagerGenerated from './unitIdentifierManager.gb';
import type UnitIdentifierManager from '@arcgis/core/networks/UnitIdentifierManager';

export default class UnitIdentifierManagerWrapper extends UnitIdentifierManagerGenerated {

    constructor(component: UnitIdentifierManager) {
        super(component);
    }

}

export async function buildDotNetUnitIdentifierManager(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetUnitIdentifierManagerGenerated } = await import('./unitIdentifierManager.gb');
    return await buildDotNetUnitIdentifierManagerGenerated(jsObject, layerId, viewId);
}

export async function buildJsUnitIdentifierManager(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsUnitIdentifierManagerGenerated } = await import('./unitIdentifierManager.gb');
    return await buildJsUnitIdentifierManagerGenerated(dotNetObject, layerId, viewId);
}
