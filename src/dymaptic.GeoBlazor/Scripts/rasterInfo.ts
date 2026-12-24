// override generated code in this file

import {hasValue} from './geoBlazor';

export async function buildJsRasterInfo(dotNetObject: any, viewId: string | null): Promise<any> {
    const { buildJsRasterInfoGenerated } = await import('./rasterInfo.gb');
    return await buildJsRasterInfoGenerated(dotNetObject, viewId);
}

export async function buildDotNetRasterInfo(jsObject: any, viewId: string | null): Promise<any> {
    const { buildDotNetRasterInfoGenerated } = await import('./rasterInfo.gb');
    const dotNetRasterInfo = await buildDotNetRasterInfoGenerated(jsObject, viewId);
    if (hasValue(jsObject.attributeTable)) {
        const { buildDotNetFeatureSet } = await import('./featureSet');
        dotNetRasterInfo.attributeTable = await buildDotNetFeatureSet(jsObject.attributeTable, null, null);
    }
    
    return dotNetRasterInfo;
}
