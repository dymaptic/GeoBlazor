import { buildDotNetVoxelColorStopGenerated } from './voxelColorStop.gb';
import { buildJsVoxelColorStopGenerated } from './voxelColorStop.gb';

export function buildDotNetVoxelColorStop(jsObject: any): any {
    return buildDotNetVoxelColorStopGenerated(jsObject);
}

export function buildJsVoxelColorStop(dotNetObject: any): any {
    return buildJsVoxelColorStopGenerated(dotNetObject);
}
