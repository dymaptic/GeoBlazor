import PointGenerated from './point.gb';

import { buildDotNetSpatialReference, buildJsSpatialReference } from './spatialReference';
import Point from '@arcgis/core/geometry/Point';
import { arcGisObjectRefs, copyValuesIfExists, hasValue, jsObjectRefs, lookupGeoBlazorId } from './geoBlazor';
import { buildDotNetExtent } from './extent';

export function buildDotNetPoint(point: any): any {
    if (point === undefined || point === null) return null;
    const dnPoint: any = {
        type: 'point',
        latitude: point.latitude,
        longitude: point.longitude,
        hasM: point.hasM,
        hasZ: point.hasZ,
        extent: buildDotNetExtent(point.extent),
        x: point.x,
        y: point.y,
        z: point.z,
        m: point.m,
        spatialReference: buildDotNetSpatialReference(point.spatialReference)
    };

    let id = lookupGeoBlazorId(point);
    if (id === null) {
        id = crypto.randomUUID();
        arcGisObjectRefs[id] = point;
    }

    dnPoint.id = id;
    return dnPoint;
}

export function buildJsPoint(dotNetObject: any): any {
    if (dotNetObject === undefined || dotNetObject === null) return null;
    const properties: any = {};
    if (hasValue(dotNetObject.spatialReference)) {
        properties.spatialReference = buildJsSpatialReference(dotNetObject.spatialReference);
    }
    copyValuesIfExists(dotNetObject, properties, 'latitude', 'longitude', 'x', 'y', 'z', 'm',
        'hasZ', 'hasM');
    const point = new Point(properties);
    const pointWrapper = new PointWrapper(point);
    pointWrapper.geoBlazorId = dotNetObject.id;
    jsObjectRefs[dotNetObject.id] = pointWrapper;
    arcGisObjectRefs[dotNetObject.id] = point;

    return point;
}

export default class PointWrapper extends PointGenerated {

    constructor(component: Point) {
        super(component);
    }
    
}
