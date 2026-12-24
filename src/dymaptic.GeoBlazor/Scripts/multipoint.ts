import MultipointGenerated from './multipoint.gb';
import {buildDotNetMultipointPoints} from './multipointPoints';
import {arcGisObjectRefs, hasValue, jsObjectRefs, lookupGeoBlazorId} from './geoBlazor';
import Multipoint from '@arcgis/core/geometry/Multipoint';
import {buildDotNetSpatialReference, buildJsSpatialReference} from './spatialReference';
import {buildDotNetExtent} from './extent';

export function buildJsMultipoint(dotNetObject: any): any {
    const properties: any = {};

    if (hasValue(dotNetObject.hasM)) {
        properties.hasM = dotNetObject.hasM;
    }
    if (hasValue(dotNetObject.hasZ)) {
        properties.hasZ = dotNetObject.hasZ;
    }
    if (hasValue(dotNetObject.points) && dotNetObject.points.length > 0) {
        properties.points = dotNetObject.points.map(p =>
            hasValue(p.coordinates)
                ? p.coordinates
                : hasValue(p.x) && hasValue(p.y)
                    ? [p.x, p.y]
                    : hasValue(p.longitude) && hasValue(p.latitude)
                        ? [p.longitude, p.latitude]
                        : p
        );
    }
    if (hasValue(dotNetObject.spatialReference)) {
        properties.spatialReference = buildJsSpatialReference(dotNetObject.spatialReference);
    }
    
    const jsMultipoint = new Multipoint(properties);
    const multiPointWrapper = new MultipointWrapper(jsMultipoint);
    multiPointWrapper.geoBlazorId = dotNetObject.id;
    multiPointWrapper.dotNetComponentReference = dotNetObject.dotNetComponentReference;
    jsObjectRefs[dotNetObject.id] = multiPointWrapper;
    arcGisObjectRefs[dotNetObject.id] = jsMultipoint;
    return jsMultipoint;
}     

export function buildDotNetMultipoint(jsObject: any): any {
    if (!hasValue(jsObject)) {
        return null;
    }

    const dotNetMultipoint: any = {
        type: 'multipoint'
    };

    if (hasValue(jsObject.extent)) {
        dotNetMultipoint.extent = buildDotNetExtent(jsObject.extent);
    }

    if (hasValue(jsObject.cache)) {
        dotNetMultipoint.cache = jsObject.cache;
    }

    if (hasValue(jsObject.hasM)) {
        dotNetMultipoint.hasM = jsObject.hasM;
    }

    if (hasValue(jsObject.hasZ)) {
        dotNetMultipoint.hasZ = jsObject.hasZ;
    }

    if (hasValue(jsObject.points)) {
        dotNetMultipoint.points = buildDotNetMultipointPoints(jsObject.points, jsObject.hasZ === true,
            jsObject.hasM === true);
    }

    if (hasValue(jsObject.spatialReference)) {
        dotNetMultipoint.spatialReference = buildDotNetSpatialReference(jsObject.spatialReference);
    }

    let id = lookupGeoBlazorId(jsObject);
    if (id === null) {
        id = crypto.randomUUID();
        arcGisObjectRefs[id] = jsObject;
    }

    dotNetMultipoint.id = id;

    return dotNetMultipoint;
}

export default class MultipointWrapper extends MultipointGenerated {

    constructor(component: Multipoint) {
        super(component);
    }

}
