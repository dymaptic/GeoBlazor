import { buildDotNetVoxelTransferFunctionStyleGenerated } from './voxelTransferFunctionStyle.gb';
import { buildJsVoxelTransferFunctionStyleGenerated } from './voxelTransferFunctionStyle.gb';

export function buildDotNetVoxelTransferFunctionStyle(jsObject: any): any {
    return buildDotNetVoxelTransferFunctionStyleGenerated(jsObject);
}

export function buildJsVoxelTransferFunctionStyle(dotNetObject: any): any {
    return buildJsVoxelTransferFunctionStyleGenerated(dotNetObject);
}
