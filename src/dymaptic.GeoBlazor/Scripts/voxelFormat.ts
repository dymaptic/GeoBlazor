import { buildDotNetVoxelFormatGenerated } from './voxelFormat.gb';
import { buildJsVoxelFormatGenerated } from './voxelFormat.gb';

export function buildDotNetVoxelFormat(jsObject: any): any {
    return buildDotNetVoxelFormatGenerated(jsObject);
}

export function buildJsVoxelFormat(dotNetObject: any): any {
    return buildJsVoxelFormatGenerated(dotNetObject);
}
