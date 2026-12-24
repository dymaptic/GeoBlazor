import { buildDotNetVersionManagementServiceCapabilitiesGenerated } from './versionManagementServiceCapabilities.gb';
import { buildJsVersionManagementServiceCapabilitiesGenerated } from './versionManagementServiceCapabilities.gb';

export function buildDotNetVersionManagementServiceCapabilities(jsObject: any): any {
    return buildDotNetVersionManagementServiceCapabilitiesGenerated(jsObject);
}

export function buildJsVersionManagementServiceCapabilities(dotNetObject: any): any {
    return buildJsVersionManagementServiceCapabilitiesGenerated(dotNetObject);
}
