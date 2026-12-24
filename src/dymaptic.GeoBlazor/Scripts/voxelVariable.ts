import { buildDotNetVoxelVariableGenerated } from './voxelVariable.gb';
import { buildJsVoxelVariableGenerated } from './voxelVariable.gb';

export function buildDotNetVoxelVariable(jsObject: any): any {
    return buildDotNetVoxelVariableGenerated(jsObject);
}

export function buildJsVoxelVariable(dotNetObject: any): any {
    return buildJsVoxelVariableGenerated(dotNetObject);
}
