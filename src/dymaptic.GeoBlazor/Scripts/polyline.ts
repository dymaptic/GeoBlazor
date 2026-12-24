import PolylineGenerated from './polyline.gb';

import {buildDotNetExtent} from './extent';
import {buildDotNetSpatialReference, buildJsSpatialReference} from './spatialReference';
import Polyline from '@arcgis/core/geometry/Polyline';
import {arcGisObjectRefs, copyValuesIfExists, hasValue, jsObjectRefs, lookupGeoBlazorId} from './geoBlazor';

export function buildDotNetPolyline(polyline: any): any {
    const dnPolyline: any = {
        type: 'polyline',
        paths: polyline.paths,
        hasM: polyline.hasM,
        hasZ: polyline.hasZ,
        extent: buildDotNetExtent(polyline.extent),
        spatialReference: buildDotNetSpatialReference(polyline.spatialReference)
    };

    let id = lookupGeoBlazorId(polyline);
    if (id === null) {
        id = crypto.randomUUID();
        arcGisObjectRefs[id] = polyline;
    }

    dnPolyline.id = id;
    
    return dnPolyline;
}

export function buildJsPolyline(dotNetObject: any): any {
    if (dotNetObject === undefined || dotNetObject === null) return null;
    const properties: any = {};
    
    const paths = buildJsPathsOrRings(dotNetObject.paths);
    if (hasValue(paths)) {
        properties.paths = paths;
    }
    
    if (hasValue(dotNetObject.spatialReference)) {
        properties.spatialReference = buildJsSpatialReference(dotNetObject.spatialReference);
    }
    
    copyValuesIfExists(dotNetObject, properties, 'hasM', 'hasZ');
    
    const polyline = new Polyline(properties);

    const polylineWrapper = new PolylineWrapper(polyline);
    polylineWrapper.geoBlazorId = dotNetObject.id;
    jsObjectRefs[dotNetObject.id] = polylineWrapper;
    arcGisObjectRefs[dotNetObject.id] = polyline;
    
    return polyline;
}

export function buildJsPathsOrRings(pathsOrRings: any) {
    // An empty array has no first element to test, and both geometry constructors reject `rings: null`
    // and `paths: null`, so an empty collection is reported as "nothing to assign".
    if (!hasValue(pathsOrRings) || pathsOrRings.length === 0) return null;
    if (pathsOrRings[0].hasOwnProperty('points')) {
        const array: [][][] = [];
        for (let i = 0; i < pathsOrRings.length; i++) {
            const points = pathsOrRings[i].points;
            const pointsArray: [][] = [];
            for (let j = 0; j < points.length; j++) {
                pointsArray.push(points[j].coordinates);
            }
            array.push(pointsArray);
        }
        return array;
    }
    return pathsOrRings;
}

export function buildProtobufPathsOrRings(pathsOrRings: any) {
    if (!hasValue(pathsOrRings)) return null;
    const array: any = [];
    for (let i = 0; i < pathsOrRings.length; i++) {
        const points = pathsOrRings[i];
        const ring : any = {
            points: []
        };
        
        for (let j = 0; j < points.length; j++) {
            ring.points.push({
                coordinates: points[j]
            });
        }
        array.push(ring);
    }
    
    return array;
}

export default class PolylineWrapper extends PolylineGenerated {

    constructor(component: Polyline) {
        super(component);
    }
    
}
