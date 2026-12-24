import { buildDotNetVersionManagementServicePropertiesGenerated } from './versionManagementServiceProperties.gb';
import { buildJsVersionManagementServicePropertiesGenerated } from './versionManagementServiceProperties.gb';

export function buildDotNetVersionManagementServiceProperties(jsObject: any): any {
    return buildDotNetVersionManagementServicePropertiesGenerated(jsObject);
}

export function buildJsVersionManagementServiceProperties(dotNetObject: any): any {
    return buildJsVersionManagementServicePropertiesGenerated(dotNetObject);
}
