import { buildDotNetCurvatureTypeGenerated } from './curvatureType.gb';
import { buildJsCurvatureTypeGenerated } from './curvatureType.gb';

export function buildDotNetCurvatureType(jsObject: any): any {
    return buildDotNetCurvatureTypeGenerated(jsObject);
}

export function buildJsCurvatureType(dotNetObject: any): any {
    return buildJsCurvatureTypeGenerated(dotNetObject);
}
