import { buildDotNetUtilityNetworkAssociationTypeGenerated } from './utilityNetworkAssociationType.gb';
import { buildJsUtilityNetworkAssociationTypeGenerated } from './utilityNetworkAssociationType.gb';

export function buildDotNetUtilityNetworkAssociationType(jsObject: any): any {
    return buildDotNetUtilityNetworkAssociationTypeGenerated(jsObject);
}

export function buildJsUtilityNetworkAssociationType(dotNetObject: any): any {
    return buildJsUtilityNetworkAssociationTypeGenerated(dotNetObject);
}
