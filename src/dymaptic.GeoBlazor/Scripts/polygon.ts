import PolygonGenerated from './polygon.gb';
import CircleWrapper from './circle';
import {buildDotNetExtent} from './extent';
import {buildDotNetSpatialReference, buildJsSpatialReference} from './spatialReference';
import Polygon from '@arcgis/core/geometry/Polygon';
import {arcGisObjectRefs, copyValuesIfExists, hasValue, jsObjectRefs, lookupGeoBlazorId} from './geoBlazor';
import Circle from '@arcgis/core/geometry/Circle';
import {buildDotNetPoint, buildJsPoint} from './point';
import {buildJsPathsOrRings} from './polyline';

export function buildDotNetPolygon(polygon: any): any {
    if (polygon === undefined || polygon === null) return null;

    const dnPolygon: any = {
        type: 'polygon'
    };
    
    if (hasValue(polygon.rings)) {
        dnPolygon.rings = polygon.rings;
    }
    
    if (hasValue(polygon.spatialReference)) {
        dnPolygon.spatialReference = buildDotNetSpatialReference(polygon.spatialReference);
    }

    if (hasValue(polygon.extent)) {
        dnPolygon.extent = buildDotNetExtent(polygon.extent);
    }
    
    if (hasValue(polygon.hasM)) {
        dnPolygon.hasM = polygon.hasM;
    }
    
    if (hasValue(polygon.hasZ)) {
        dnPolygon.hasZ = polygon.hasZ;
    }
    
    // circle properties
    if (hasValue(polygon.center)) {
        dnPolygon.center = buildDotNetPoint(polygon.center);
    }
    
    if (hasValue(polygon.radius)) {
        dnPolygon.radius = polygon.radius;
    }
    
    if (hasValue(polygon.geodesic)) {
        dnPolygon.geodesic = polygon.geodesic;
    }

    if (hasValue(polygon.isSelfIntersecting)) {
        dnPolygon.isSelfIntersecting = polygon.isSelfIntersecting;
    }
    
    if (hasValue(polygon.numberOfPoints)) {
        dnPolygon.numberOfPoints = polygon.numberOfPoints;
    }
    
    if (hasValue(polygon.radiusUnit)) {
        dnPolygon.radiusUnit = polygon.radiusUnit;
    }

    let id = lookupGeoBlazorId(polygon);
    if (id === null) {
        id = crypto.randomUUID();
        arcGisObjectRefs[id] = polygon;
    }

    dnPolygon.id = id;
    
    return dnPolygon;
}

export function buildJsPolygon(dnPolygon: any): any {
    if (dnPolygon === undefined || dnPolygon === null) return null;
    
    const properties : any = {};

    // A Circle carries its shape as center plus radius and has no rings of its own until ArcGIS
    // tessellates it, so an empty rings array must not reach the constructor as `rings: null`.
    const rings = buildJsPathsOrRings(dnPolygon.rings);
    if (hasValue(rings)) {
        properties.rings = rings;
    }
    
    if (hasValue(dnPolygon.spatialReference)) {
        properties.spatialReference = buildJsSpatialReference(dnPolygon.spatialReference);
    }
    
    copyValuesIfExists(dnPolygon, properties, 'hasM', 'hasZ');

    let polygon: Polygon;
    if (hasValue(dnPolygon.center) && hasValue(dnPolygon.radius)) {
        properties.center = buildJsPoint(dnPolygon.center);
        properties.radius = dnPolygon.radius;
        if (hasValue(dnPolygon.geodesic)) {
            properties.geodesic = dnPolygon.geodesic;
        }
        if (hasValue(dnPolygon.numberOfPoints)) {
            properties.numberOfPoints = dnPolygon.numberOfPoints;
        }
        if (hasValue(dnPolygon.radiusUnit)) {
            properties.radiusUnit = dnPolygon.radiusUnit;
        }
        polygon = new Circle(properties);
    } else {
        polygon = new Polygon(properties);
    }
    
    const polygonWrapper = new PolygonWrapper(polygon);
    polygonWrapper.geoBlazorId = dnPolygon.id;
    jsObjectRefs[dnPolygon.id] = polygonWrapper;
    arcGisObjectRefs[dnPolygon.id] = polygon;

    // A circle reaches this builder through a member it inherits from Polygon, and the transport has to be the circle's
    // own or the next circle-only member reads it as a polygon (GeoBlazor issue #1183).
    if (polygon.declaredClass === 'esri.geometry.Circle') {
        const circleWrapper = new CircleWrapper(polygon as any);
        circleWrapper.geoBlazorId = dnPolygon.id;
        circleWrapper.dotNetComponentReference = dnPolygon.dotNetComponentReference;
        jsObjectRefs[dnPolygon.id] = circleWrapper;
    }

    return polygon;
}

export default class PolygonWrapper extends PolygonGenerated {

    constructor(component: Polygon) {
        super(component);
    }
    
}
