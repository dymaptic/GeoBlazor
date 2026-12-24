import { buildDotNetUniqueValueClassPropertiesGenerated } from './uniqueValueClassProperties.gb';
import { buildJsUniqueValueClassPropertiesGenerated } from './uniqueValueClassProperties.gb';

export function buildDotNetUniqueValueClassProperties(jsObject: any): any {
    return buildDotNetUniqueValueClassPropertiesGenerated(jsObject);
}

export function buildJsUniqueValueClassProperties(dotNetObject: any): any {
    return buildJsUniqueValueClassPropertiesGenerated(dotNetObject);
}
