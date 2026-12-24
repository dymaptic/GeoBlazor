import { buildDotNetValuesChangeDataGenerated } from './valuesChangeData.gb';
import { buildJsValuesChangeDataGenerated } from './valuesChangeData.gb';

export function buildDotNetValuesChangeData(jsObject: any, layerId: string | null, viewId: string | null): any {
    return buildDotNetValuesChangeDataGenerated(jsObject, layerId, viewId);
}

export function buildJsValuesChangeData(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsValuesChangeDataGenerated(dotNetObject, layerId, viewId);
}
