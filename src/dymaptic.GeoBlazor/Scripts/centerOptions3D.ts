import { buildDotNetCenterOptions3DGenerated } from './centerOptions3D.gb';
import { buildJsCenterOptions3DGenerated } from './centerOptions3D.gb';

export function buildDotNetCenterOptions3D(jsObject: any): any {
    return buildDotNetCenterOptions3DGenerated(jsObject);
}

export function buildJsCenterOptions3D(dotNetObject: any): any {
    return buildJsCenterOptions3DGenerated(dotNetObject);
}
