import { buildDotNetVoxelUniqueValueGenerated } from './voxelUniqueValue.gb';
import { buildJsVoxelUniqueValueGenerated } from './voxelUniqueValue.gb';

export function buildDotNetVoxelUniqueValue(jsObject: any): any {
    return buildDotNetVoxelUniqueValueGenerated(jsObject);
}

export function buildJsVoxelUniqueValue(dotNetObject: any): any {
    return buildJsVoxelUniqueValueGenerated(dotNetObject);
}
