import { buildDotNetVoxelOpacityStopGenerated } from './voxelOpacityStop.gb';
import { buildJsVoxelOpacityStopGenerated } from './voxelOpacityStop.gb';

export function buildDotNetVoxelOpacityStop(jsObject: any): any {
    return buildDotNetVoxelOpacityStopGenerated(jsObject);
}

export function buildJsVoxelOpacityStop(dotNetObject: any): any {
    return buildJsVoxelOpacityStopGenerated(dotNetObject);
}
