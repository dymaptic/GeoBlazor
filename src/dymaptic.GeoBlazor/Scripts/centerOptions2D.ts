import { buildDotNetCenterOptions2DGenerated } from './centerOptions2D.gb';
import { buildJsCenterOptions2DGenerated } from './centerOptions2D.gb';

export function buildDotNetCenterOptions2D(jsObject: any): any {
    return buildDotNetCenterOptions2DGenerated(jsObject);
}

export function buildJsCenterOptions2D(dotNetObject: any): any {
    return buildJsCenterOptions2DGenerated(dotNetObject);
}
