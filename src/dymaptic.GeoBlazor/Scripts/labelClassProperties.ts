import { buildDotNetLabelClassPropertiesGenerated } from './labelClassProperties.gb';
import { buildJsLabelClassPropertiesGenerated } from './labelClassProperties.gb';

export function buildDotNetLabelClassProperties(jsObject: any): any {
    return buildDotNetLabelClassPropertiesGenerated(jsObject);
}

export function buildJsLabelClassProperties(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsLabelClassPropertiesGenerated(dotNetObject, layerId, viewId);
}
