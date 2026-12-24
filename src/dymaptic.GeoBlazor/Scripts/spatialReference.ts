
// override generated code in this file
import SpatialReference from '@arcgis/core/geometry/SpatialReference';
import {arcGisObjectRefs, jsObjectRefs, hasValue, lookupGeoBlazorId, generateSerializableJson} from './geoBlazor';
export function buildDotNetSpatialReference(jsObject: any): any {
    if (!hasValue(jsObject)) {
        return null;
    }
    
    const dotNetSpatialReference: any = {};
    if (hasValue(jsObject.imageCoordinateSystem)) {
        dotNetSpatialReference.imageCoordinateSystem = jsObject.imageCoordinateSystem;
    }
    if (hasValue(jsObject.wkid)) {
        dotNetSpatialReference.wkid = jsObject.wkid;
    }
    if (hasValue(jsObject.wkt)) {
        dotNetSpatialReference.wkt = jsObject.wkt;
    }
    if (hasValue(jsObject.wkt2)) {
        dotNetSpatialReference.wkt2 = jsObject.wkt2;
    }
    if (hasValue(jsObject.isGeographic)) {
        dotNetSpatialReference.isGeographic = jsObject.isGeographic;
    }
    if (hasValue(jsObject.isWebMercator)) {
        dotNetSpatialReference.isWebMercator = jsObject.isWebMercator;
    }
    if (hasValue(jsObject.isWGS84)) {
        dotNetSpatialReference.isWGS84 = jsObject.isWGS84;
    }
    if (hasValue(jsObject.isWrappable)) {
        dotNetSpatialReference.isWrappable = jsObject.isWrappable;
    }
    if (hasValue(jsObject.imageCoordinateSystem)) {
        dotNetSpatialReference.imageCoordinateSystem = generateSerializableJson(jsObject.imageCoordinateSystem);
    }

    dotNetSpatialReference.id = lookupGeoBlazorId(jsObject);
    
    return dotNetSpatialReference;
}

export function buildJsSpatialReference(dotNetObject: any): any {
    if (!hasValue(dotNetObject)) {
        return null;
    }
    const jsSpatialReference = new SpatialReference();

    if (hasValue(dotNetObject.imageCoordinateSystem)) {
        jsSpatialReference.imageCoordinateSystem = dotNetObject.imageCoordinateSystem;
    }
    if (hasValue(dotNetObject.wkid)) {
        jsSpatialReference.wkid = dotNetObject.wkid;
    }
    if (hasValue(dotNetObject.wkt)) {
        jsSpatialReference.wkt = dotNetObject.wkt;
    }
    if (hasValue(dotNetObject.wkt2)) {
        jsSpatialReference.wkt2 = dotNetObject.wkt2;
    }

    jsObjectRefs[dotNetObject.id] = jsSpatialReference;
    arcGisObjectRefs[dotNetObject.id] = jsSpatialReference;

    return jsSpatialReference;
}
