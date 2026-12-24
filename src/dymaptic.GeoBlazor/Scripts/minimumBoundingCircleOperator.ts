import * as minimumBoundingCircleOperator from '@arcgis/core/geometry/operators/minimumBoundingCircleOperator';
import * as densifyOperator from '@arcgis/core/geometry/operators/densifyOperator';
import MinimumBoundingCircleOperatorGenerated from './minimumBoundingCircleOperator.gb';
import { buildDotNetGeometry, buildJsGeometry } from './geometry';
import { hasValue } from './geoBlazor';
// override generated code in this file

export async function buildDotNetMinimumBoundingCircleOperator(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetMinimumBoundingCircleOperatorGenerated } = await import('./minimumBoundingCircleOperator.gb');
    return await buildDotNetMinimumBoundingCircleOperatorGenerated(jsObject, layerId, viewId);
}

export async function buildJsMinimumBoundingCircleOperator(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsMinimumBoundingCircleOperatorGenerated } = await import('./minimumBoundingCircleOperator.gb');
    return await buildJsMinimumBoundingCircleOperatorGenerated(dotNetObject, layerId, viewId);
}

// The logic-component loader instantiates the default export with no arguments, so this wrapper calls the
// ArcGIS operator module directly instead of the empty component the generated base would hold.
//
// The operator returns the circle as true arcs (curveRings) with an empty rings array, and GeoBlazor's
// polygon builder only carries rings across, so the circle is densified into an ordinary ring first.
// Densifying by angle keeps the segment count independent of the spatial reference's units.
const MAX_SEGMENT_ANGLE_DEGREES = 5;

function toRingPolygon(circle: any): any {
    if (!hasValue(circle) || circle.rings?.length > 0 || !hasValue(circle.curveRings)) {
        return circle;
    }

    return densifyOperator.execute(circle, 0, { maxAngleInDegrees: MAX_SEGMENT_ANGLE_DEGREES });
}

export default class MinimumBoundingCircleOperatorWrapper extends MinimumBoundingCircleOperatorGenerated {

    constructor(_component?: any) {
        super(minimumBoundingCircleOperator);
    }

    async execute(geometry: any): Promise<any> {
        return buildDotNetGeometry(toRingPolygon(minimumBoundingCircleOperator.execute(buildJsGeometry(geometry))));
    }

    async executeMany(geometries: any[], options?: any | null): Promise<any> {
        if (!hasValue(geometries) || geometries.length === 0) {
            return [];
        }

        const jsGeometries = geometries.map(g => buildJsGeometry(g));
        const jsResult = minimumBoundingCircleOperator.executeMany(jsGeometries, options);

        return jsResult.map(r => buildDotNetGeometry(toRingPolygon(r)));
    }
}
