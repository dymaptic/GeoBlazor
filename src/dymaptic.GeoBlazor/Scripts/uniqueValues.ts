// override generated code in this file
import UniqueValuesGenerated from './uniqueValues.gb';
import type uniqueValues from '@arcgis/core/smartMapping/statistics/uniqueValues';

export default class UniqueValuesWrapper extends UniqueValuesGenerated {

    constructor(component: typeof uniqueValues) {
        super(component);
    }
    
}

export async function buildDotNetUniqueValues(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetUniqueValuesGenerated } = await import('./uniqueValues.gb');
    return await buildDotNetUniqueValuesGenerated(jsObject, layerId, viewId);
}

export async function buildJsUniqueValues(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsUniqueValuesGenerated } = await import('./uniqueValues.gb');
    return await buildJsUniqueValuesGenerated(dotNetObject, layerId, viewId);
}
