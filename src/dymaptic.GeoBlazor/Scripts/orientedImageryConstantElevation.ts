import { buildDotNetOrientedImageryConstantElevationGenerated } from './orientedImageryConstantElevation.gb';
import { buildJsOrientedImageryConstantElevationGenerated } from './orientedImageryConstantElevation.gb';

export function buildDotNetOrientedImageryConstantElevation(jsObject: any): any {
    return buildDotNetOrientedImageryConstantElevationGenerated(jsObject);
}

export function buildJsOrientedImageryConstantElevation(dotNetObject: any): any {
    return buildJsOrientedImageryConstantElevationGenerated(dotNetObject);
}
