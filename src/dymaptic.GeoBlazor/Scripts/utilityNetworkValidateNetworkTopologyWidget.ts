// override generated code in this file
import UtilityNetworkValidateNetworkTopologyWidgetGenerated from './utilityNetworkValidateNetworkTopologyWidget.gb';
import type { ArcgisUtilityNetworkValidateNetworkTopology } from '@arcgis/map-components/dist/components/arcgis-utility-network-validate-network-topology';

export default class UtilityNetworkValidateNetworkTopologyWidgetWrapper
    extends UtilityNetworkValidateNetworkTopologyWidgetGenerated {

    constructor(widget: ArcgisUtilityNetworkValidateNetworkTopology) {
        super(widget);
    }

}

export async function buildDotNetUtilityNetworkValidateNetworkTopologyWidget(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetUtilityNetworkValidateNetworkTopologyWidgetGenerated } =
        await import('./utilityNetworkValidateNetworkTopologyWidget.gb');
    return await buildDotNetUtilityNetworkValidateNetworkTopologyWidgetGenerated(jsObject, layerId, viewId);
}

export async function buildJsUtilityNetworkValidateNetworkTopologyWidget(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsUtilityNetworkValidateNetworkTopologyWidgetGenerated } =
        await import('./utilityNetworkValidateNetworkTopologyWidget.gb');
    return await buildJsUtilityNetworkValidateNetworkTopologyWidgetGenerated(dotNetObject, layerId, viewId);
}
