import type Geometry from '@arcgis/core/geometry/Geometry';
import Polygon from '@arcgis/core/geometry/Polygon';
import Polyline from '@arcgis/core/geometry/Polyline';
import type SpatialReference from '@arcgis/core/geometry/SpatialReference';
import Point from '@arcgis/core/geometry/Point';
import type {DotNetExtent, DotNetGeometry, DotNetPoint, DotNetPolygon, DotNetPolyline} from './definitions';
import Extent from '@arcgis/core/geometry/Extent';
import {buildDotNetExtent, buildJsExtent} from './extent';
import {buildDotNetPolygon, buildJsPolygon} from './polygon';
import {buildDotNetGeometry, buildJsGeometry} from './geometry';
import {buildDotNetPoint, buildJsPoint} from './point';
import {buildDotNetPolyline, buildJsPathsOrRings, buildJsPolyline} from './polyline';
import Mesh from '@arcgis/core/geometry/Mesh';
import Multipoint from '@arcgis/core/geometry/Multipoint';
import {hasValue} from './geoBlazor';
import BaseComponent from './baseComponent';
import type {LinearUnit as LinearUnits} from '@arcgis/core/geometry/geometryEngineTypes';
import type {ExtendedSpatialReferenceInfo as SpatialReferenceInfo} from '@arcgis/core/geometry/geometryEngineTypes';
import type {GeometryUnion} from '@arcgis/core/unionTypes';
import type {AreaUnit, LengthUnit} from '@arcgis/core/core/units';

export default class GeometryEngineWrapper extends BaseComponent {
    
    async buffer(geometries: DotNetGeometry | Array<DotNetGeometry>, distances: number | Array<number>,
        unit: LinearUnits | null, unionResults: boolean | null): Promise<any> {
        const bufferOperator = await import('@arcgis/core/geometry/operators/bufferOperator');
        let jsGeometries: Geometry | Array<Geometry>;
        let jsBuffer: Polygon | Polygon[];
        const options: any = {};
        if (Array.isArray(geometries)) {
            jsGeometries = [];
            geometries.forEach(g => (jsGeometries as Array<Geometry>).push(buildJsGeometry(g) as Geometry));
            if (hasValue(unit)) {
                options.unit = unit;
            }
            if (hasValue(unionResults)) {
                options.union = unionResults;
            }
            jsBuffer = bufferOperator.executeMany(jsGeometries as GeometryUnion[], distances as number[], options);
            return jsBuffer.map(g => buildDotNetPolygon(g) as DotNetPolygon);
        }

        jsGeometries = buildJsGeometry(geometries) as Geometry;
        if (hasValue(unit)) {
            options.unit = unit;
        }
        jsBuffer = bufferOperator.execute(jsGeometries as GeometryUnion, distances as number, options) as Polygon;
        
        return buildDotNetPolygon(jsBuffer);

    }

    async clip(geometry: DotNetGeometry, extent: DotNetExtent): Promise<any> {
        const clipOperator = await import('@arcgis/core/geometry/operators/clipOperator');
        const jsClip = clipOperator.execute(buildJsGeometry(geometry) as any, buildJsExtent(extent, null));
        return buildDotNetGeometry(jsClip);
    }

    async contains(containerGeometry: DotNetGeometry, insideGeometry: DotNetGeometry): Promise<any> {
        const containsOperator = await import('@arcgis/core/geometry/operators/containsOperator');
        return containsOperator.execute(buildJsGeometry(containerGeometry) as GeometryUnion,
            buildJsGeometry(insideGeometry) as GeometryUnion);
    }

    async convexHull(geometries: Array<DotNetGeometry> | DotNetGeometry, merge: boolean | null): Promise<any> {
        const convexHullOperator = await import('@arcgis/core/geometry/operators/convexHullOperator');
        let jsGeometries: Geometry | Array<Geometry>;
        let jsHull: GeometryUnion | GeometryUnion[];
        if (Array.isArray(geometries)) {
            jsGeometries = [];
            geometries.forEach(g => (jsGeometries as Array<GeometryUnion>).push(buildJsGeometry(g) as GeometryUnion));
            const options: any = {};
            if (hasValue(merge)) {
                options.merge = merge;
            }
            jsHull = convexHullOperator.executeMany(jsGeometries as GeometryUnion[], options) as GeometryUnion[];
            return jsHull.map(g => buildDotNetGeometry(g) as DotNetGeometry);
        }

        jsGeometries = buildJsGeometry(geometries) as Geometry;
        jsHull = convexHullOperator.execute(jsGeometries as any) as GeometryUnion;
        
        return buildDotNetGeometry(jsHull);
    }

    async crosses(geometry1: DotNetGeometry, geometry2: DotNetGeometry): Promise<boolean | null> {
        const crossesOperator = await import('@arcgis/core/geometry/operators/crossesOperator');
        return crossesOperator.execute(buildJsGeometry(geometry1) as GeometryUnion,
            buildJsGeometry(geometry2) as GeometryUnion);
    }

    async cut(geometry: DotNetGeometry, cutter: DotNetPolyline): Promise<any> {
        const cutOperator = await import('@arcgis/core/geometry/operators/cutOperator');
        const jsCut = cutOperator.execute(buildJsGeometry(geometry) as GeometryUnion,
            buildJsPolyline(cutter) as Polyline);
        return jsCut.map(g => buildDotNetGeometry(g) as DotNetGeometry);
    }

    async densify(geometries: DotNetGeometry | Array<DotNetGeometry>, maxSegmentLength: number,
        maxSegmentLengthUnit: LengthUnit | null)
        : Promise<any> {
        const densifyOperator = await import('@arcgis/core/geometry/operators/densifyOperator');
        const options: any = {};
        let hasOptions = false;
        if (hasValue(maxSegmentLengthUnit)) {
            options.unit = maxSegmentLengthUnit;
            hasOptions = true;
        }

        if (geometries instanceof Array) {
            const jsGeometries: GeometryUnion[] = geometries.map(buildJsGeometry) as GeometryUnion[];
            let jsDensified: Geometry[];
            if (hasOptions) {
                jsDensified = densifyOperator.executeMany(jsGeometries, maxSegmentLength, options);
            } else {
                jsDensified = densifyOperator.executeMany(jsGeometries, maxSegmentLength);
            }

            return jsDensified.map(g => buildDotNetGeometry(g) as DotNetGeometry);
        }

        const jsGeometry = buildJsGeometry(geometries) as GeometryUnion;
        let jsDensified: Geometry;
        if (hasOptions) {
            jsDensified = densifyOperator.execute(jsGeometry, maxSegmentLength, options);
        } else {
            jsDensified = densifyOperator.execute(jsGeometry, maxSegmentLength);
        }

        return buildDotNetGeometry(jsDensified);
    }

    async difference(geometries: Array<DotNetGeometry> | DotNetGeometry, subtractor: DotNetGeometry)
        : Promise<any> {
        const differenceOperator = await import('@arcgis/core/geometry/operators/differenceOperator');
        let jsGeometries: GeometryUnion | Array<GeometryUnion>;
        let jsDifference: any;
        if (Array.isArray(geometries)) {
            jsGeometries = [];
            geometries.forEach(g => (jsGeometries as Array<GeometryUnion>).push(buildJsGeometry(g) as GeometryUnion));
            jsDifference = differenceOperator.executeMany(jsGeometries as GeometryUnion[],
                buildJsGeometry(subtractor) as GeometryUnion);
            return jsDifference.map(g => buildDotNetGeometry(g) as DotNetGeometry);
        }

        jsGeometries = buildJsGeometry(geometries) as GeometryUnion;
        jsDifference = differenceOperator.execute(jsGeometries as any, buildJsGeometry(subtractor) as GeometryUnion);
        return buildDotNetGeometry(jsDifference);
    }

    async disjoint(geometry1: DotNetGeometry, geometry2: DotNetGeometry): Promise<any> {
        const disjointOperator = await import('@arcgis/core/geometry/operators/disjointOperator');
        return disjointOperator.execute(buildJsGeometry(geometry1) as GeometryUnion,
            buildJsGeometry(geometry2) as GeometryUnion);
    }

    async distance(geometry1: DotNetGeometry, geometry2: DotNetGeometry, distanceUnit: LinearUnits | null)
        : Promise<number | null> {
        const distanceOperator = await import('@arcgis/core/geometry/operators/distanceOperator');
        const jsGeometry1 = buildJsGeometry(geometry1) as GeometryUnion;
        const jsGeometry2 = buildJsGeometry(geometry2) as GeometryUnion;
        const options: any = {};
        if (hasValue(distanceUnit)) {
            options.unit = distanceUnit;
        }
        
        return distanceOperator.execute(jsGeometry1, jsGeometry2, options);
    }

    async areEqual(geometry1: DotNetGeometry, geometry2: DotNetGeometry): Promise<boolean | null> {
        const equalsOperator = await import('@arcgis/core/geometry/operators/equalsOperator');
        return equalsOperator.execute(buildJsGeometry(geometry1) as GeometryUnion,
            buildJsGeometry(geometry2) as GeometryUnion);
    }

    async extendedSpatialReferenceInfo(spatialReference: SpatialReference)
        : Promise<SpatialReferenceInfo | null> {
        const geometryEngine = await import('@arcgis/core/geometry/geometryEngine');
        return geometryEngine.extendedSpatialReferenceInfo(spatialReference);
    }

    async flipHorizontal(geometries: DotNetGeometry | DotNetGeometry[], flipOrigin: DotNetPoint | null): Promise<any> {
        return await this.flipImplementation(geometries, flipOrigin, 'x');
    }

    async flipVertical(geometries: DotNetGeometry | DotNetGeometry[], flipOrigin: DotNetPoint | null): Promise<any> {
        return await this.flipImplementation(geometries, flipOrigin, 'y');
    }

    async flipImplementation(geometries: DotNetGeometry | DotNetGeometry[], flipOrigin: DotNetPoint | null,
        axis: 'x' | 'y'): Promise<any> {
        const { default: Transformation } = await import('@arcgis/core/geometry/operators/support/Transformation');
        const transformation = new Transformation();
        const affineTransformOperator = await import('@arcgis/core/geometry/operators/affineTransformOperator');

        let jsGeometries: GeometryUnion[] = [];
        if (geometries instanceof Array) {
            jsGeometries = geometries.map(buildJsGeometry) as GeometryUnion[];
        } else {
            jsGeometries.push(buildJsGeometry(geometries) as GeometryUnion);
        }

        let extent: Extent = jsGeometries[0].extent as Extent;
        for (let i = 0; i < jsGeometries.length; i++) {
            const geom = jsGeometries[i];
            if (i > 0) {
                extent = extent.union(geom.extent as Extent) as Extent;
            }
        }
        let n0 = axis == 'x' ? extent.xmin : extent.ymin;
        let n1 = axis == 'x' ? extent.xmax : extent.ymax;
        if (hasValue(flipOrigin) && hasValue(flipOrigin![axis])) {
            // without a flip origin, the flip point is halfway between the min and max values
            const center = n1 - n0;
            // with a set origin point, we need to calculate the distance from the min and max values
            const flipN = flipOrigin![axis];
            if (flipN < center) {
                n0 = n1 - (flipN * 2);
            } else if (flipN > center) {
                n1 = n0 + (flipN * 2);
            }
        }
        if (axis == 'x') {
            transformation.flipX(n0, n1);
        } else {
            transformation.flipY(n0, n1);
        }
        if (jsGeometries.length == 1) {
            const jsFlip = affineTransformOperator.execute(jsGeometries[0] as any, transformation);
            return buildDotNetGeometry(jsFlip);
        }

        const jsFlip = affineTransformOperator.executeMany(jsGeometries, transformation);
        return jsFlip.map(g => buildDotNetGeometry(g) as DotNetGeometry);
    }

    async generalize(geometries: DotNetGeometry | DotNetGeometry[], maxDeviation: number,
        removeDegenerateParts: boolean | null,
        maxDeviationUnit: LengthUnit | null): Promise<any> {
        const generalizeOperator = await import('@arcgis/core/geometry/operators/generalizeOperator');

        let jsGeneralize: GeometryUnion | GeometryUnion[];
        const options: any = {};
        let hasOptions = false;
        if (hasValue(removeDegenerateParts)) {
            options.removeDegenerateParts = removeDegenerateParts;
            hasOptions = true;
        }
        if (hasValue(maxDeviationUnit)) {
            options.unit = maxDeviationUnit;
            hasOptions = true;
        }

        if (geometries instanceof Array) {
            const jsGeometries = geometries.map(buildJsGeometry) as GeometryUnion[];

            if (hasOptions) {
                jsGeneralize = generalizeOperator.executeMany(jsGeometries, maxDeviation, options) as GeometryUnion[];
            } else {
                jsGeneralize = generalizeOperator.executeMany(jsGeometries, maxDeviation, options) as GeometryUnion[];
            }

            return jsGeneralize.map(g => buildDotNetGeometry(g) as DotNetGeometry);
        }

        const jsGeometry = buildJsGeometry(geometries) as GeometryUnion;

        if (hasOptions) {
            jsGeneralize = generalizeOperator.execute(jsGeometry as GeometryUnion, maxDeviation,
                options) as GeometryUnion;
        } else {
            jsGeneralize = generalizeOperator.execute(jsGeometry as GeometryUnion, maxDeviation) as GeometryUnion;
        }

        return buildDotNetGeometry(jsGeneralize);
    }

    async geodesicArea(geometry: DotNetPolygon, unit: AreaUnit | null): Promise<any> {
        const geodeticAreaOperator = await import('@arcgis/core/geometry/operators/geodeticAreaOperator');
        if (!geodeticAreaOperator.isLoaded()) {
            await geodeticAreaOperator.load();
        }
        const options: any = {
            curveType: 'geodesic'
        };
        if (hasValue(unit)) {
            options.unit = unit;
        }
        
        return geodeticAreaOperator.execute(buildJsPolygon(geometry) as Polygon, options);
    }

    async geodesicBuffer(geometries: Array<DotNetGeometry> | DotNetGeometry, distances: Array<number> | number,
        unit: LengthUnit | null, unionResults: boolean | null): Promise<any> {
        const geodesicBufferOperator = await import('@arcgis/core/geometry/operators/geodesicBufferOperator');
        if (!geodesicBufferOperator.isLoaded()) {
            await geodesicBufferOperator.load();
        }
        let jsGeometries: Geometry | Array<Geometry>;
        let jsBuffer: Polygon | Polygon[];
        const options: any = {
            curveType: 'geodesic'
        };
        if (hasValue(unit)) {
            options.unit = unit;
        }
        if (hasValue(unionResults)) {
            options.union = unionResults;
        }
        if (Array.isArray(geometries)) {
            jsGeometries = [];
            geometries.forEach(g => (jsGeometries as Array<GeometryUnion>).push(buildJsGeometry(g) as GeometryUnion));
            jsBuffer = geodesicBufferOperator.executeMany(jsGeometries as GeometryUnion[], distances as number[],
                options);
            return jsBuffer.map(g => buildDotNetPolygon(g) as DotNetPolygon);
        }

        jsGeometries = buildJsGeometry(geometries) as Geometry;
        jsBuffer = geodesicBufferOperator.execute(jsGeometries as GeometryUnion, distances as number,
            options) as Polygon;
        return buildDotNetPolygon(jsBuffer);
    }

    async geodesicDensify(geometries: DotNetGeometry | DotNetGeometry[], maxSegmentLength: number,
        maxSegmentLengthUnit: LengthUnit | null): Promise<any> {
        const geodeticDensifyOperator = await import('@arcgis/core/geometry/operators/geodeticDensifyOperator');
        if (!geodeticDensifyOperator.isLoaded()) {
            await geodeticDensifyOperator.load();
        }

        const options: any = {};
        let hasOptions = false;
        if (hasValue(maxSegmentLengthUnit)) {
            options.unit = maxSegmentLengthUnit;
            hasOptions = true;
        }

        let jsDensify: GeometryUnion | GeometryUnion[];

        if (geometries instanceof Array) {
            const jsGeometries = geometries.map(buildJsGeometry) as GeometryUnion[];
            if (hasOptions) {
                jsDensify = geodeticDensifyOperator.executeMany(jsGeometries, maxSegmentLength,
                    options) as GeometryUnion[];
            } else {
                jsDensify = geodeticDensifyOperator.executeMany(jsGeometries, maxSegmentLength) as GeometryUnion[];
            }

            return jsDensify.map(buildDotNetGeometry);
        }

        const jsGeometry = buildJsGeometry(geometries) as GeometryUnion;

        if (hasOptions) {
            jsDensify = geodeticDensifyOperator.execute(jsGeometry, maxSegmentLength, options) as GeometryUnion;
        } else {
            jsDensify = geodeticDensifyOperator.execute(jsGeometry, maxSegmentLength) as GeometryUnion;
        }
        
        return buildDotNetGeometry(jsDensify);

    }

    async geodesicLength(geometry: DotNetGeometry, unit: LengthUnit | null): Promise<number | null> {
        const geodeticLengthOperator = await import('@arcgis/core/geometry/operators/geodeticLengthOperator');
        if (!geodeticLengthOperator.isLoaded()) {
            await geodeticLengthOperator.load();
        }
        const options: any = {};
        if (hasValue(unit)) {
            options.unit = unit;
        }
        return geodeticLengthOperator.execute(buildJsGeometry(geometry) as GeometryUnion, options);
    }

    async intersect(geometry1: DotNetGeometry | Array<DotNetGeometry>, geometry2: DotNetGeometry)
        : Promise<any> {
        const intersectionOperator = await import('@arcgis/core/geometry/operators/intersectionOperator');
        let jsGeometries: GeometryUnion | Array<GeometryUnion>;
        let jsIntersection: GeometryUnion | Array<GeometryUnion>;
        if (Array.isArray(geometry1)) {
            jsGeometries = [];
            geometry1.forEach(g => (jsGeometries as Array<GeometryUnion>).push(buildJsGeometry(g) as GeometryUnion));
            jsIntersection = intersectionOperator.executeMany(jsGeometries as GeometryUnion[],
                buildJsGeometry(geometry2) as GeometryUnion);
            return jsIntersection.map(g => buildDotNetGeometry(g) as DotNetGeometry);
        }

        jsGeometries = buildJsGeometry(geometry1) as GeometryUnion;
        jsIntersection = intersectionOperator.execute(jsGeometries,
            buildJsGeometry(geometry2) as GeometryUnion) as GeometryUnion;
        return buildDotNetGeometry(jsIntersection);

    }

    async intersects(geometry1: DotNetGeometry, geometry2: DotNetGeometry): Promise<boolean | null> {
        const intersectsOperator = await import('@arcgis/core/geometry/operators/intersectsOperator');
        return intersectsOperator.execute(buildJsGeometry(geometry1) as GeometryUnion,
            buildJsGeometry(geometry2) as GeometryUnion);

    }

    async isSimple(geometry: DotNetGeometry): Promise<boolean | null> {
        const simplifyOperator = await import('@arcgis/core/geometry/operators/simplifyOperator');
        return simplifyOperator.isSimple(buildJsGeometry(geometry) as GeometryUnion);

    }

    async nearestCoordinate(geometry: DotNetGeometry, inputPoint: DotNetPoint)
        : Promise<any> {
        const proximityOperator = await import('@arcgis/core/geometry/operators/proximityOperator');
        const jsResult = proximityOperator.getNearestCoordinate(buildJsGeometry(geometry) as any,
            buildJsPoint(inputPoint) as Point);
        return {
            coordinate: buildJsPoint(jsResult.coordinate),
            distance: jsResult.distance,
            isEmpty: jsResult.isEmpty,
            vertexIndex: jsResult.vertexIndex,
            isRightSide: jsResult.isRightSide
        };
    }

    async nearestVertex(geometry: DotNetGeometry, inputPoint: DotNetPoint): Promise<any> {
        const proximityOperator = await import('@arcgis/core/geometry/operators/proximityOperator');
        const jsResult = proximityOperator.getNearestVertex(buildJsGeometry(geometry) as GeometryUnion,
            buildJsPoint(inputPoint) as Point);
        return {
            coordinate: buildDotNetPoint(jsResult.coordinate) as DotNetPoint,
            distance: jsResult.distance,
            vertexIndex: jsResult.vertexIndex,
            isEmpty: jsResult.isEmpty
        };

    }

    async nearestVertices(geometry: DotNetGeometry, inputPoint: DotNetPoint, searchRadius: number,
        maxVertexCountToReturn: number): Promise<any> {
        const proximityOperator = await import('@arcgis/core/geometry/operators/proximityOperator');
        const jsResult = proximityOperator.getNearestVertices(
            buildJsGeometry(geometry) as GeometryUnion, buildJsPoint(inputPoint) as Point,
            searchRadius, maxVertexCountToReturn);
        return jsResult.filter(v => v !== undefined).map(r => {
            return {
                coordinate: buildDotNetPoint(r.coordinate) as DotNetPoint,
                distance: r.distance,
                vertexIndex: r.vertexIndex,
                isEmpty: r.isEmpty
            };
        });

    }

    async offset(geometries: Array<DotNetGeometry> | DotNetGeometry, offsetDistance: number,
        offsetUnit: LengthUnit | null | undefined, joinType: any | null | undefined,
        miterLimit: number | null | undefined, flattenError: number | null | undefined): Promise<any> {
        const offsetOperator = await import('@arcgis/core/geometry/operators/offsetOperator');
        let jsGeometries: GeometryUnion | Array<GeometryUnion>;
        const options: any = {};
        let hasOptions = false;
        if (hasValue(offsetUnit)) {
            options.unit = offsetUnit;
            hasOptions = true;
        }
        if (hasValue(joinType)) {
            options.joins = joinType;
            hasOptions = true;
        }
        if (hasValue(flattenError)) {
            options.flattenError = flattenError;
            hasOptions = true;
        }

        if (hasValue(miterLimit)) {
            options.miterLimit = miterLimit;
            hasOptions = true;
        }

        let jsOffset: any;
        if (Array.isArray(geometries)) {
            jsGeometries = [];
            geometries.forEach(g => (jsGeometries as Array<GeometryUnion>).push(buildJsGeometry(g) as GeometryUnion));
            if (hasOptions) {
                jsOffset = offsetOperator.executeMany(jsGeometries as GeometryUnion[], offsetDistance, options);
            } else {
                jsOffset = offsetOperator.executeMany(jsGeometries as GeometryUnion[], offsetDistance);
            }
            return jsOffset.map(g => buildDotNetGeometry(g) as DotNetGeometry);
        } 
            
        jsGeometries = buildJsGeometry(geometries as DotNetGeometry) as GeometryUnion;
        if (hasOptions) {
            jsOffset = offsetOperator.execute(jsGeometries as GeometryUnion, offsetDistance, options) as GeometryUnion;
        } else {
            jsOffset = offsetOperator.execute(jsGeometries as GeometryUnion, offsetDistance) as GeometryUnion;
        }
        return buildDotNetGeometry(jsOffset);
    }

    async overlaps(geometry1: DotNetGeometry, geometry2: DotNetGeometry): Promise<boolean | null> {
        const overlapsOperator = await import('@arcgis/core/geometry/operators/overlapsOperator');
        return overlapsOperator.execute(buildJsGeometry(geometry1) as GeometryUnion,
            buildJsGeometry(geometry2) as GeometryUnion);
    }

    async planarArea(geometry: DotNetPolygon, unit: AreaUnit | null): Promise<number | null> {
        const areaOperator = await import('@arcgis/core/geometry/operators/areaOperator');
        if (unit === null) {
            return areaOperator.execute(buildJsPolygon(geometry) as Polygon);
        }
        return areaOperator.execute(buildJsPolygon(geometry) as Polygon, {unit: unit as any});
    }

    async planarLength(geometry: DotNetGeometry, unit: LengthUnit | null): Promise<number | null> {
        const lengthOperator = await import('@arcgis/core/geometry/operators/lengthOperator');
        if (unit === null) {
            return lengthOperator.execute(buildJsGeometry(geometry) as GeometryUnion);
        }
        return lengthOperator.execute(buildJsGeometry(geometry) as GeometryUnion, {unit: unit as any});

    }

    async relate(geometry1: DotNetGeometry, geometry2: DotNetGeometry, relation: string): Promise<boolean | null> {
        const relateOperator = await import('@arcgis/core/geometry/operators/relateOperator');
        return relateOperator.execute(buildJsGeometry(geometry1) as GeometryUnion,
            buildJsGeometry(geometry2) as GeometryUnion, relation);

    }

    async rotate(geometries: DotNetGeometry | DotNetGeometry[], angle: number,
        rotationOrigin: DotNetPoint): Promise<any> {
        const { default: Transformation } = await import('@arcgis/core/geometry/operators/support/Transformation');
        const transformation = new Transformation();
        const affineTransformOperator = await import('@arcgis/core/geometry/operators/affineTransformOperator');

        let jsGeometries: Array<GeometryUnion> = [];
        if (geometries instanceof Array) {
            jsGeometries = geometries.map(buildJsGeometry) as Array<GeometryUnion>;
        } else {
            jsGeometries.push(buildJsGeometry(geometries) as GeometryUnion);
        }

        let jsRotationOrigin: Point;

        if (!hasValue(rotationOrigin)) {
            let geom: GeometryUnion = jsGeometries[0] as GeometryUnion;

            if (jsGeometries.length > 1) {
                const unionOperator = await import('@arcgis/core/geometry/operators/unionOperator');
                geom = unionOperator.executeMany(jsGeometries) as GeometryUnion;
            }
            const centroidOperator = await import('@arcgis/core/geometry/operators/centroidOperator');
            jsRotationOrigin = centroidOperator.execute(geom);
        } else {
            jsRotationOrigin = buildJsPoint(rotationOrigin) as Point;
        }
        
        transformation.rotate(angle, jsRotationOrigin.x, jsRotationOrigin.y);

        let jsRotated: GeometryUnion | Array<GeometryUnion>;
        if (jsGeometries.length > 1) {
            jsRotated = affineTransformOperator.executeMany(jsGeometries, transformation) as Array<GeometryUnion>;
            return jsRotated.map(g => buildDotNetGeometry(g) as DotNetGeometry);
        }
        jsRotated = affineTransformOperator.execute(jsGeometries[0] as GeometryUnion, transformation);
        return buildDotNetGeometry(jsRotated);

    }

    async simplify(geometries: DotNetGeometry | DotNetGeometry[]): Promise<any> {
        const simplifyOperator = await import('@arcgis/core/geometry/operators/simplifyOperator');
        if (geometries instanceof Array) {
            const jsGeometries = geometries.map(buildJsGeometry) as Array<GeometryUnion>;
            const jsSimplified = simplifyOperator.executeMany(jsGeometries) as GeometryUnion[];
            return jsSimplified.map(g => buildDotNetGeometry(g) as DotNetGeometry);
        }

        const jsSimplified = simplifyOperator.execute(buildJsGeometry(geometries) as GeometryUnion);
        return buildDotNetGeometry(jsSimplified);
    }

    async symmetricDifference(leftGeometry: Array<DotNetGeometry> | DotNetGeometry, rightGeometry: DotNetGeometry)
        : Promise<any> {
        const symmetricDifferenceOperator = await import('@arcgis/core/geometry/operators/symmetricDifferenceOperator');
        let jsGeometries: GeometryUnion | Array<GeometryUnion>;
        if (Array.isArray(leftGeometry)) {
            jsGeometries = [];
            leftGeometry.forEach(g => (jsGeometries as Array<GeometryUnion>).push(buildJsGeometry(g) as GeometryUnion));
            const jsDifference = symmetricDifferenceOperator.executeMany(jsGeometries as GeometryUnion[],
                buildJsGeometry(rightGeometry) as GeometryUnion);
            return jsDifference.map(g => buildDotNetGeometry(g) as DotNetGeometry);
        }
        
        jsGeometries = buildJsGeometry(leftGeometry) as GeometryUnion;
        const jsDifference = symmetricDifferenceOperator.execute(jsGeometries as GeometryUnion,
            buildJsGeometry(rightGeometry) as GeometryUnion);
        return buildDotNetGeometry(jsDifference);

    }

    async touches(geometry1: DotNetGeometry, geometry2: DotNetGeometry): Promise<boolean | null> {
        const touchesOperator = await import('@arcgis/core/geometry/operators/touchesOperator');
        return touchesOperator.execute(buildJsGeometry(geometry1) as GeometryUnion,
            buildJsGeometry(geometry2) as GeometryUnion);
    }

    async union(...args: Array<any>): Promise<any> {
        const unionOperator = await import('@arcgis/core/geometry/operators/unionOperator');
        const jsGeometries: Array<GeometryUnion> = [];
        if (Array.isArray(args[0])) {
            args[0].forEach(g => (jsGeometries as Array<GeometryUnion>).push(buildJsGeometry(g) as GeometryUnion));
        } else {
            args.forEach(g => (jsGeometries as Array<GeometryUnion>).push(buildJsGeometry(g) as GeometryUnion));
        }

        const jsUnion = unionOperator.executeMany(jsGeometries);
        return buildDotNetGeometry(jsUnion);
    }

    async within(innerGeometry: DotNetGeometry, outerGeometry: DotNetGeometry): Promise<boolean | null> {
        const withinOperator = await import('@arcgis/core/geometry/operators/withinOperator');
        return withinOperator.execute(buildJsGeometry(innerGeometry) as GeometryUnion,
            buildJsGeometry(outerGeometry) as GeometryUnion);
    }

    fromArcGisJson(json: string, typeName: string): any {
        let jsGeometry: Geometry;
        const jsonObject = JSON.parse(json);
        switch (typeName) {
            case 'Point':
                jsGeometry = Point.fromJSON(jsonObject);
                break;
            case 'PolyLine':
                jsGeometry = Polyline.fromJSON(jsonObject);
                break;
            case 'Polygon':
                jsGeometry = Polygon.fromJSON(jsonObject);
                break;
            case 'Extent':
                jsGeometry = Extent.fromJSON(jsonObject);
                break;
            case 'Mesh':
                jsGeometry = Mesh.fromJSON(jsonObject);
                break;
            case 'Multipoint':
                jsGeometry = Multipoint.fromJSON(jsonObject);
                break;
            default:
                throw new Error('Invalid geometry type');
        }
        return buildDotNetGeometry(jsGeometry);

    }

    toArcGisJson(geometry: any): string {
        const jsGeometry = buildJsGeometry(geometry) as Geometry;
        return JSON.stringify(jsGeometry.toJSON());
    }

    clone(geometry: DotNetGeometry): any {
        const jsGeometry = buildJsGeometry(geometry) as Geometry;
        const clonedGeometry = jsGeometry.clone();
        return buildDotNetGeometry(clonedGeometry);

    }

    centerExtentAt(extent: DotNetExtent, center: DotNetPoint): any {
        const jsExtent = buildJsExtent(extent, null) as Extent;
        const newExtent = jsExtent.centerAt(buildJsPoint(center) as Point);
        return buildDotNetExtent(newExtent);
    }

    expand(extent: DotNetExtent, factor: number): any {
        const jsExtent = buildJsExtent(extent, null) as Extent;
        const newExtent = jsExtent.expand(factor);
        return buildDotNetExtent(newExtent);
    }

    normalizeExtent(extent: DotNetExtent): DotNetExtent[] {
        const jsExtent = buildJsExtent(extent, null) as Extent;
        const newExtents = jsExtent.normalize();
        return newExtents.map(e => buildDotNetExtent(e) as DotNetExtent);
    }

    offsetExtent(extent: DotNetExtent, dx: number, dy: number, dz: number): DotNetExtent {
        const jsExtent = buildJsExtent(extent, null) as Extent;
        const newExtent = jsExtent.offset(dx, dy, dz);
        return buildDotNetExtent(newExtent);
    }

    normalizePoint(point: DotNetPoint): DotNetPoint {
        const jsPoint = buildJsPoint(point) as Point;
        const newPoint = jsPoint.normalize();
        return buildDotNetPoint(newPoint);
    }

    addPath(polyline: DotNetPolyline, path: any): DotNetPolyline {
        const jsPolyline = buildJsPolyline(polyline) as Polyline;
        const jsPaths = buildJsPathsOrRings([path]);
        const newPolyline = jsPolyline.addPath(jsPaths[0]);
        return buildDotNetPolyline(newPolyline);
    }

    getPoint(geometry: DotNetGeometry, firstIndex: number, secondIndex: number) : DotNetPoint | null {
        const jsGeometry = buildJsGeometry(geometry) as Geometry;
        const jsPoint = (jsGeometry as any).getPoint(firstIndex, secondIndex);
        return buildDotNetPoint(jsPoint);
    }

    insertPoint(geometry: DotNetGeometry, firstIndex: number, secondIndex: number, point: DotNetPoint)
        : DotNetPolyline | null {
        const jsGeometry = buildJsGeometry(geometry) as Geometry;
        const jsPoint = buildJsPoint(point) as Point;
        const newPolyline = (jsGeometry as any).insertPoint(firstIndex, secondIndex, jsPoint);
        return buildDotNetGeometry(newPolyline);
    }

    removePath(polyline: DotNetPolyline, pathIndex: number): any | null {
        const jsPolyline = buildJsPolyline(polyline) as Polyline;
        const path = jsPolyline.removePath(pathIndex);
        const newLine = buildDotNetPolyline(jsPolyline) as DotNetPolyline;
        return {
            polyline: newLine,
            path: path?.map(p => buildDotNetPoint(p) as DotNetPoint) ?? []
        };
    }

    removePoint(geometry: DotNetGeometry, firstIndex: number, secondIndex: number): any | null {
        const jsGeometry = buildJsGeometry(geometry) as Geometry;
        const point = (jsGeometry as any).removePoint(firstIndex, secondIndex);
        return {
            polyline: buildDotNetGeometry(jsGeometry) as DotNetGeometry,
            polygon: buildDotNetGeometry(jsGeometry) as DotNetGeometry,
            point: buildDotNetPoint(point) as DotNetPoint
        };
    }

    setPoint(geometry: DotNetGeometry, firstIndex: number, secondIndex: number, point: DotNetPoint)
        : DotNetPolyline | null {
        const jsGeometry = buildJsGeometry(geometry) as Geometry;
        const jsPoint = buildJsPoint(point) as Point;
        const newPolyline = (jsGeometry as any).setPoint(firstIndex, secondIndex, jsPoint);
        return buildDotNetGeometry(newPolyline);
    }

    addRing(polygon: DotNetPolygon, ring: any): DotNetPolygon {
        const jsPolygon = buildJsPolygon(polygon) as Polygon;
        const jsRings = buildJsPathsOrRings([ring]);
        const newPolygon = jsPolygon.addRing(jsRings[0]);
        return buildDotNetPolygon(newPolygon);
    }

    polygonFromExtent(extent: DotNetExtent): DotNetPolygon {
        const jsExtent = buildJsExtent(extent, null) as Extent;
        const jsPolygon = Polygon.fromExtent(jsExtent);
        return buildDotNetPolygon(jsPolygon);
    }
    isClockwise(polygon: DotNetPolygon, ring: any): boolean {
        const jsPolygon = buildJsPolygon(polygon) as Polygon;
        const jsRings = buildJsPathsOrRings([ring]);
        return jsPolygon.isClockwise(jsRings[0]);
    }

    removeRing(polygon: DotNetPolygon, index: number): any {
        const jsPolygon = buildJsPolygon(polygon) as Polygon;
        const ring = jsPolygon.removeRing(index);
        return {
            polygon: buildDotNetPolygon(jsPolygon) as DotNetPolygon,
            ring: ring?.map(p => buildDotNetPoint(p) as DotNetPoint) ?? []
        };
    }

    getExtentCenter(extent: DotNetExtent): DotNetPoint {
        const jsExtent = buildJsExtent(extent, null);
        return buildDotNetPoint(jsExtent.center) as DotNetPoint;
    }

    getExtentHeight(extent: DotNetExtent): number {
        const jsExtent = buildJsExtent(extent, null);
        return jsExtent.height;
    }

    getExtentWidth(extent: DotNetExtent): number {
        const jsExtent = buildJsExtent(extent, null);
        return jsExtent.width;
    }

    async intersectLinesToPoints(line1: any,
        line2: any): Promise<any> {
        const intersectionOperator = await import('@arcgis/core/geometry/operators/intersectionOperator');
        const {buildJsPolyline} = await import('./polyline');
        const jsLine1 = buildJsPolyline(line1) as any;
        const jsLine2 = buildJsPolyline(line2) as any;
        const results = intersectionOperator.executeMany(jsLine1, jsLine2);
        if (results.length === 0) {
            return [];
        }
        
        const pointResults: any = [];
        
        for (let i = 0; i < results.length; i++) {
            const result = results[i];
            if (result instanceof Multipoint) {
                for (let j = 0; j < result.points.length; j++) {
                    const c = result.points[j];
                    pointResults.push({
                        x: c[0],
                        y: c[1],
                        spatialReference: result.spatialReference,
                        hasM: result.hasM,
                        hasZ: result.hasZ,
                        z: c.length > 2 ? c[2] : null
                    });
                }
            } else if (result instanceof Polyline) {
                pointResults[i] = [];
                
                for (let j = 0; j < result.paths.length; j++) {
                    for (let k = 0; k < result.paths[j].length; k++) {
                        const c = result.paths[j][k];
                        pointResults[i].push({
                            x: c[0],
                            y: c[1],
                            spatialReference: result.spatialReference,
                            hasM: result.hasM,
                            hasZ: result.hasZ,
                            z: c.length > 2 ? c[2] : null
                        });
                    }
                }
            }
        }
        
        return pointResults;
    }
    
    async convertMultipartGeometriesToSinglePartGeometries(geometries: DotNetGeometry[], simplifyPolygons: boolean)
        : Promise<DotNetGeometry[]> {
        const jsGeometries = geometries.map(buildJsGeometry);
        const multiPartToSinglePartOperator = await import('@arcgis/core/geometry/operators/multiPartToSinglePartOperator');
        const results = multiPartToSinglePartOperator.executeMany(jsGeometries,
            {simplifyPolygons: simplifyPolygons});
        return results.map(buildDotNetGeometry);
    }
}

export async function buildJsGeometryEngine(_dotNetObject: any, _viewId: string | null): Promise<any> {
    // excluded
}

export async function buildDotNetGeometryEngine(_jsObject: any, _viewId: string | null): Promise<any> {
    // excluded
}
