// override generated code in this file
import UtilityNetworkAssociationInputGenerated from './utilityNetworkAssociationInput.gb';
import type UtilityNetworkAssociationInput from '@arcgis/core/widgets/FeatureForm/UtilityNetworkAssociationInput';

export default class UtilityNetworkAssociationInputWrapper extends UtilityNetworkAssociationInputGenerated {

    constructor(component: UtilityNetworkAssociationInput) {
        super(component);
    }

}

export async function buildDotNetUtilityNetworkAssociationInput(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetUtilityNetworkAssociationInputGenerated } = await import('./utilityNetworkAssociationInput.gb');
    return await buildDotNetUtilityNetworkAssociationInputGenerated(jsObject, layerId, viewId);
}

export async function buildJsUtilityNetworkAssociationInput(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsUtilityNetworkAssociationInputGenerated } = await import('./utilityNetworkAssociationInput.gb');
    return await buildJsUtilityNetworkAssociationInputGenerated(dotNetObject, layerId, viewId);
}
