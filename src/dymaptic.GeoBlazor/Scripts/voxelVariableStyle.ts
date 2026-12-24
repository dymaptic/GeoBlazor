import { buildJsVoxelVariableStyleGenerated } from './voxelVariableStyle.gb';
import { buildDotNetVoxelVariableStyleGenerated } from './voxelVariableStyle.gb';
export function buildDotNetVoxelVariableStyle(jsObject: any): any {
    return buildDotNetVoxelVariableStyleGenerated(jsObject);
}

export function buildJsVoxelVariableStyle(dotNetObject: any): any {
    return buildJsVoxelVariableStyleGenerated(dotNetObject);
}
