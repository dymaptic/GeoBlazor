import { buildDotNetActionColumnPropertiesGenerated } from './actionColumnProperties.gb';
import { buildJsActionColumnPropertiesGenerated } from './actionColumnProperties.gb';

export function buildDotNetActionColumnProperties(jsObject: any): any {
    return buildDotNetActionColumnPropertiesGenerated(jsObject);
}

export function buildJsActionColumnProperties(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsActionColumnPropertiesGenerated(dotNetObject, layerId, viewId);
}
