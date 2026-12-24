import CircleGenerated from './circle.gb';
// override generated code in this file
import Circle from '@arcgis/core/geometry/Circle';
import { arcGisObjectRefs, hasValue, jsObjectRefs, lookupGeoBlazorId } from './geoBlazor';
import { buildJsSpatialReference } from './spatialReference';
import { buildJsPoint } from './point';

export function buildJsCircle(dotNetObject: any): any {
    if (!hasValue(dotNetObject)) {
        return null;
    }
    
    const properties: any = {};
    
    if (hasValue(dotNetObject.center)) {
        properties.center = buildJsPoint(dotNetObject.center);
    }
    
    if (hasValue(dotNetObject.spatialReference)) {
        properties.spatialReference = buildJsSpatialReference(dotNetObject.spatialReference);
    }
    
    if (hasValue(dotNetObject.geodesic)) {
        properties.geodesic = dotNetObject.geodesic;
    }
    
    if (hasValue(dotNetObject.hasM)) {
        properties.hasM = dotNetObject.hasM;
    }
    
    if (hasValue(dotNetObject.hasZ)) {
        properties.hasZ = dotNetObject.hasZ;
    }
    
    if (hasValue(dotNetObject.numberOfPoints)) {
        properties.numberOfPoints = dotNetObject.numberOfPoints;
    }
    
    if (hasValue(dotNetObject.radius)) {
        properties.radius = dotNetObject.radius;
    }
    
    if (hasValue(dotNetObject.radiusUnit)) {
        properties.radiusUnit = dotNetObject.radiusUnit;
    }
    
    if (hasValue(dotNetObject.rings) && dotNetObject.rings!.length > 0) {
        properties.rings = dotNetObject.rings;
    }
    
    const jsCircle = new Circle(properties);
    
    const circleWrapper = new CircleWrapper(jsCircle);
    circleWrapper.geoBlazorId = dotNetObject.id;
    circleWrapper.dotNetComponentReference = dotNetObject.dotNetComponentReference;
        
    jsObjectRefs[dotNetObject.id] = circleWrapper;
    arcGisObjectRefs[dotNetObject.id] = jsCircle;
        
    return jsCircle;
}     

export async function buildDotNetCircle(jsObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildDotNetCircleGenerated } = await import('./circle.gb');
    const dnCircle = await buildDotNetCircleGenerated(jsObject, layerId, viewId);

    let id = lookupGeoBlazorId(jsObject);
    if (id === null) {
        id = crypto.randomUUID();
        arcGisObjectRefs[id] = jsObject;
    }

    dnCircle.id = id;
    return dnCircle;
}

export default class CircleWrapper extends CircleGenerated {

    constructor(component: Circle) {
        super(component);
    }

}
