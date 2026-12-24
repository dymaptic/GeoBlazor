import { buildDotNetUpdateElevationWithConstantGenerated } from './updateElevationWithConstant.gb';
import { buildJsUpdateElevationWithConstantGenerated } from './updateElevationWithConstant.gb';

export function buildDotNetUpdateElevationWithConstant(jsObject: any): any {
    return buildDotNetUpdateElevationWithConstantGenerated(jsObject);
}

export function buildJsUpdateElevationWithConstant(dotNetObject: any): any {
    return buildJsUpdateElevationWithConstantGenerated(dotNetObject);
}
