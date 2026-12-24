import type Geometry from '@arcgis/core/geometry/Geometry';
import type {DotNetGeographicTransformation, DotNetGeometry} from './definitions';
import {buildDotNetGeometry, buildJsGeometry} from './geometry';
import {buildJsSpatialReference} from './spatialReference';
import {hasValue} from './geoBlazor';
import {buildJsExtent} from './extent';
import BaseComponent from './baseComponent';

export default class ProjectionWrapper extends BaseComponent {
    // ArcGIS 5 removed the `geometry/projection` module this wrapper used to own a component for, so there is no
    // ArcGIS object behind it. `BaseComponent` requires one, and every generated wrapper narrows it to a concrete
    // class, so the empty slot crosses this one constructor rather than widening the base type.
    constructor(component: object | null = null) {
        super(component as object);
    }

    async load(): Promise<void> {
        const projectionOperator = await import('@arcgis/core/geometry/operators/projectOperator');
        if (!projectionOperator.isLoaded()) {
            await projectionOperator.load();
        }
    }
    async project(geometry: any[] | any, outSpatialReference, geographicTransformation?):
    Promise<any> {
        const projectionOperator = await import('@arcgis/core/geometry/operators/projectOperator');
        if (!projectionOperator.isLoaded()) {
            await projectionOperator.load();
        }
        const options: any = {};
        if (hasValue(geographicTransformation)) {
            options.geographicTransformation = geographicTransformation;
        }
        
        if (geometry === null) return null;

        if (Array.isArray(geometry)) {
            if (geometry.length === 0) return [];
            const jsGeometries = geometry.map(g => buildJsGeometry(g));
            const result = projectionOperator.executeMany(jsGeometries,
                buildJsSpatialReference(outSpatialReference) as any,
                options);
            
            const resultArray: DotNetGeometry[] = [];
            (result as Geometry[]).forEach(g => {
                const dotNetGeom = buildDotNetGeometry(g);
                if (dotNetGeom !== null) {
                    resultArray.push(dotNetGeom);
                }
            });

            return resultArray;
        }

        const jsGeometry = buildJsGeometry(geometry);
        const result = projectionOperator.execute(jsGeometry, buildJsSpatialReference(outSpatialReference) as any,
            options);
        
        return buildDotNetGeometry(result);
    }

    async getTransformation(inSpatialReference, outSpatialReference, extent):
    Promise<DotNetGeographicTransformation | null> {
        const geographicTransformationUtils = await import('@arcgis/core/geometry/operators/support/geographicTransformationUtils');
        if (!geographicTransformationUtils.isLoaded()) {
            await geographicTransformationUtils.load();
        }
        
        let geoTransform;
        if (hasValue(extent)) {
            const jsExtent = buildJsExtent(extent, buildJsSpatialReference(inSpatialReference));
            geoTransform = geographicTransformationUtils.getTransformation(
                buildJsSpatialReference(inSpatialReference) as any,
                buildJsSpatialReference(outSpatialReference) as any, jsExtent);
        } else {
            geoTransform = geographicTransformationUtils.getTransformation(
                buildJsSpatialReference(inSpatialReference) as any,
                buildJsSpatialReference(outSpatialReference) as any);
        }
        const {buildDotNetGeographicTransformation} = await import('./geographicTransformation');
        return buildDotNetGeographicTransformation(geoTransform);
    }

    async getTransformations(inSpatialReference, outSpatialReference, extent):
    Promise<DotNetGeographicTransformation[] | null> {
        const geographicTransformationUtils = await import('@arcgis/core/geometry/operators/support/geographicTransformationUtils');
        if (!geographicTransformationUtils.isLoaded()) {
            await geographicTransformationUtils.load();
        }
        
        let geoTransforms;
        if (hasValue(extent)) {
            const jsExtent = buildJsExtent(extent, buildJsSpatialReference(inSpatialReference));
            geoTransforms = geographicTransformationUtils.getTransformations(
                buildJsSpatialReference(inSpatialReference) as any,
                buildJsSpatialReference(outSpatialReference) as any, jsExtent);
        } else {
            geoTransforms = geographicTransformationUtils.getTransformations(
                buildJsSpatialReference(inSpatialReference) as any,
                buildJsSpatialReference(outSpatialReference) as any);
        }
        const dotNetTransforms: Array<DotNetGeographicTransformation> = [];
        const {buildDotNetGeographicTransformation} = await import('./geographicTransformation');
        if (!hasValue(geoTransforms)) {
            return [];
        }
        geoTransforms.forEach(t => {
            const dotNetT = buildDotNetGeographicTransformation(t);
            if (dotNetT !== null) {
                dotNetTransforms.push(dotNetT);
            }
        });
        return dotNetTransforms;
    }
}

export async function buildJsProjection(
    _dotNetObject: any,
    _layerId: string | null,
    _viewId: string | null): Promise<any> {
    // not used
}

export async function buildDotNetProjection(
    _jsObject: any,
    _layerId: string | null,
    _viewId: string | null): Promise<any> {
    // not used
}
