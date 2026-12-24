import * as geodeticUtilsOperator from '@arcgis/core/geometry/operators/geodeticUtilsOperator';
import BaseComponent from './baseComponent';
import { arcGisObjectRefs, jsObjectRefs, hasValue } from './geoBlazor';

// Hand-written because the generator does not yet emit a wrapper for this module (new in ArcGIS 4.34).

export default class GeodeticUtilsOperatorWrapper extends BaseComponent {
    // `declare` keeps this a type-only annotation. A plain field declaration is emitted as an assignment
    // after super() under useDefineForClassFields, which overwrote the module reference the base
    // constructor had just stored and left every method reading through an undefined `component`.
    declare public component: typeof geodeticUtilsOperator;
    public geoBlazorId: string | null = null;
    public viewId: string | null = null;
    public layerId: string | null = null;
    public dotNetComponentReference: any = null;

    constructor(_component?: any) {
        super(geodeticUtilsOperator);
    }

    async calculateDistanceAndAzimuth(point1: any, point2: any, options?: any | null): Promise<any> {
        const { buildJsPoint } = await import('./point');
        const paramList: any[] = [buildJsPoint(point1), buildJsPoint(point2)];

        if (hasValue(options)) {
            paramList.push(options);
        }

        return (this.component.calculateDistanceAndAzimuth as any)(...paramList);
    }

    async pointFromDistance(point: any, distance: number, azimuth: number, options?: any | null): Promise<any> {
        const { buildJsPoint, buildDotNetPoint } = await import('./point');
        const paramList: any[] = [buildJsPoint(point), distance, azimuth];

        if (hasValue(options)) {
            paramList.push(options);
        }

        const result = (this.component.pointFromDistance as any)(...paramList);

        return hasValue(result) ? buildDotNetPoint(result) : null;
    }

    async isLoaded(): Promise<any> {
        return this.component.isLoaded();
    }

    async load(): Promise<any> {
        await this.component.load();
        return null;
    }
}

export async function buildDotNetGeodeticUtilsOperator(
    jsObject: any,
    _layerId: string | null,
    _viewId: string | null): Promise<any> {
    if (!hasValue(jsObject)) {
        return null;
    }

    return {};
}

export async function buildJsGeodeticUtilsOperator(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    if (!hasValue(dotNetObject)) {
        return null;
    }

    const wrapper = new GeodeticUtilsOperatorWrapper();
    wrapper.geoBlazorId = dotNetObject.id;
    wrapper.viewId = viewId;
    wrapper.layerId = layerId;
    wrapper.dotNetComponentReference = dotNetObject.dotNetComponentReference;

    jsObjectRefs[dotNetObject.id] = wrapper;
    arcGisObjectRefs[dotNetObject.id] = wrapper.component;

    return wrapper.component;
}
