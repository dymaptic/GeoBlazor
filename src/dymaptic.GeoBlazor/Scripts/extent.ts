
import ExtentGenerated from './extent.gb';
import Extent from '@arcgis/core/geometry/Extent';
import {arcGisObjectRefs, copyValuesIfExists, hasValue, jsObjectRefs, lookupGeoBlazorId} from './geoBlazor';
import {buildDotNetSpatialReference, buildJsSpatialReference} from './spatialReference';
import {buildJsPoint} from './point';
import {buildJsGeometry} from './geometry';

export default class ExtentWrapper extends ExtentGenerated {
    public extent: Extent;
    public geoBlazorId: string | null = null;
    
    constructor(extent: Extent) {
        super(extent);
        this.extent = extent;
    }
    
    centerAt(point: any) {
        const jsPoint = buildJsPoint(point);
        const jsExtent = this.extent.centerAt(jsPoint);
        const dotNetExtent = buildDotNetExtent(jsExtent);
        return dotNetExtent;
    }
    
    contains(geometry: any) {
        const jsGeometry = buildJsGeometry(geometry);
        const contains = this.extent.contains(jsGeometry);
        return contains;
    }
    
    expand(factor: number) {
        const jsExtent = this.extent.expand(factor);
        const dotNetExtent = buildDotNetExtent(jsExtent);
        return dotNetExtent;
    }
    
    intersection(extent: any) {
        const jsExtent = buildJsExtent(extent);
        const jsIntersection = this.extent.intersection(jsExtent);
        const dotNetIntersection = buildDotNetExtent(jsIntersection);
        return dotNetIntersection;
    }
    
    intersects(geometry: any) {
        const jsGeometry = buildJsGeometry(geometry);
        const intersects = this.extent.intersects(jsGeometry);
        return intersects;
    }
    
    normalize() {
        const jsNormalized = this.extent.normalize();
        const dotNetNormalized = jsNormalized?.map(e => buildDotNetExtent(e));
        return dotNetNormalized;
    }
    
    offset(dx, dy, dz) {
        const jsOffset = this.extent.offset(dx, dy, dz);
        const dotNetOffset = buildDotNetExtent(jsOffset);
        return dotNetOffset;
    }
    
    union(extent: any) {
        const jsExtent = buildJsExtent(extent);
        const jsUnion = this.extent.union(jsExtent);
        const dotNetUnion = buildDotNetExtent(jsUnion);
        return dotNetUnion;
    }
}

export function buildJsExtent(dotNetExtent: any, currentSpatialReference: any | null = null): any {
    if (!hasValue(dotNetExtent)) {
        return null;
    }
    
    const properties: any = {};
    copyValuesIfExists(dotNetExtent, properties, 'xmax', 'xmin', 'ymax', 'ymin', 'zmax', 'zmin', 'mmax', 'mmin');

    if (hasValue(dotNetExtent.spatialReference)) {
        properties.spatialReference = buildJsSpatialReference(dotNetExtent.spatialReference);
    } else if (currentSpatialReference !== null) {
        properties.spatialReference = currentSpatialReference;
    }
    
    const extent = new Extent(properties);
    arcGisObjectRefs[dotNetExtent.id] = extent;

    const extentWrapper = new ExtentWrapper(extent);
    extentWrapper.geoBlazorId = dotNetExtent.id;
    extentWrapper.dotNetComponentReference = dotNetExtent.dotNetComponentReference;
    jsObjectRefs[dotNetExtent.id] = extentWrapper;
    arcGisObjectRefs[dotNetExtent.id] = extent;
    
    return extent;
}

export function buildDotNetExtent(extent: any): any {
    if (extent === undefined || extent === null) return null;
    const dnExtent: any = {
        type: 'extent',
        xmin: extent.xmin,
        ymin: extent.ymin,
        xmax: extent.xmax,
        ymax: extent.ymax,
        zmin: extent.zmin,
        zmax: extent.zmax,
        mmin: extent.mmin,
        mmax: extent.mmax,
        hasM: extent.hasM,
        hasZ: extent.hasZ,
        spatialReference: buildDotNetSpatialReference(extent.spatialReference)
    } as any;

    let id = lookupGeoBlazorId(extent);
    if (id === null) {
        id = crypto.randomUUID();
        arcGisObjectRefs[id] = extent;
    }

    dnExtent.id = id;

    return dnExtent;
}
