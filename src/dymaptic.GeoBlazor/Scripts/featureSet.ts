// override generated code in this file

import {buildDotNetGeometry, buildJsGeometry} from './geometry';
import {buildDotNetGraphic, buildJsGraphic, createGraphicIdIndex} from './graphic';
import {buildDotNetSpatialReference, buildJsSpatialReference} from './spatialReference';
import {hasValue} from './geoBlazor';
import {buildDotNetField, buildJsField} from './field';
import FeatureSet from '@arcgis/core/rest/support/FeatureSet';

export function buildJsFeatureSet(dotNetFs: any): any {
    const properties: any = {};
    if (hasValue(dotNetFs.displayFieldName)) {
        properties.displayFieldName = dotNetFs.displayFieldName;
    }
    if (hasValue(dotNetFs.exceededTransferLimit)) {
        properties.exceededTransferLimit = dotNetFs.exceededTransferLimit;
    }
    if (hasValue(dotNetFs.geometryType)) {
        properties.geometryType = dotNetFs.geometryType;
    }
    if (hasValue(dotNetFs.features) && dotNetFs.features.length > 0) {
        properties.features  = dotNetFs.features.map(f => buildJsGraphic(f));
    }
    if (hasValue(dotNetFs.fields)) {
        properties.fields = dotNetFs.fields.map(f => buildJsField(f));
    }    
    if (hasValue(dotNetFs.spatialReference)) {
        properties.spatialReference = buildJsSpatialReference(dotNetFs.spatialReference);
    }
    
    if (hasValue(dotNetFs.queryGeometry)) {
        properties.queryGeometry = buildJsGeometry(dotNetFs.queryGeometry);
    }
    
    const jsFeatureSet = new FeatureSet(properties);
    return jsFeatureSet;
}

export async function buildDotNetFeatureSet(jsFs: any, layerId: string | null, viewId: string | null): Promise<any> {
    const dotNetFeatureSet: any = {
        features: [],
        displayFieldName: jsFs.displayFieldName,
        exceededTransferLimit: jsFs.exceededTransferLimit,
        fields: jsFs.fields?.map(buildDotNetField),
        geometryType: jsFs.geometryType,
        queryGeometry: buildDotNetGeometry(jsFs.queryGeometry),
        spatialReference: buildDotNetSpatialReference(jsFs.spatialReference)
    };
    const graphics: any[] = [];
    // One index for the whole result: a lookup per feature scanned every registered graphic, which made a
    // 2,000-feature query block the page for seconds, and longer after each query.
    const idIndex = createGraphicIdIndex();
    for (let i = 0; i < jsFs.features.length; i++) {
        const feature = jsFs.features[i];
        const graphic = buildDotNetGraphic(feature, layerId, viewId, idIndex);
        graphics.push(graphic);
    }
    dotNetFeatureSet.features = graphics;

    return dotNetFeatureSet;
}
