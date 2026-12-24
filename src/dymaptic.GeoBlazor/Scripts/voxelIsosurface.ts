import { buildDotNetVoxelIsosurfaceGenerated } from './voxelIsosurface.gb';
import { buildJsVoxelIsosurfaceGenerated } from './voxelIsosurface.gb';

export function buildDotNetVoxelIsosurface(jsObject: any): any {
    return buildDotNetVoxelIsosurfaceGenerated(jsObject);
}

export function buildJsVoxelIsosurface(dotNetObject: any): any {
    return buildJsVoxelIsosurfaceGenerated(dotNetObject);
}
