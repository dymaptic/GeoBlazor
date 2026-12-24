import { buildJsUtilityNetworkAssociationsContentGenerated } from './utilityNetworkAssociationsContent.gb';
import { buildDotNetUtilityNetworkAssociationsContentGenerated } from './utilityNetworkAssociationsContent.gb';

export function buildDotNetUtilityNetworkAssociationsContent(jsObject: any): any {
    return buildDotNetUtilityNetworkAssociationsContentGenerated(jsObject);
}

export function buildJsUtilityNetworkAssociationsContent(dotNetObject: any): any {
    return buildJsUtilityNetworkAssociationsContentGenerated(dotNetObject);
}
