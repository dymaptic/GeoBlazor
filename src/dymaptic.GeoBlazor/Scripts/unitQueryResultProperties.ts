import { buildDotNetUnitQueryResultPropertiesGenerated } from './unitQueryResultProperties.gb';
import { buildJsUnitQueryResultPropertiesGenerated } from './unitQueryResultProperties.gb';

export function buildDotNetUnitQueryResultProperties(jsObject: any): any {
    return buildDotNetUnitQueryResultPropertiesGenerated(jsObject);
}

export function buildJsUnitQueryResultProperties(dotNetObject: any): any {
    return buildJsUnitQueryResultPropertiesGenerated(dotNetObject);
}
