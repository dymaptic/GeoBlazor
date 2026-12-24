import { buildDotNetImageryLayerOperationsGenerated } from './imageryLayerOperations.gb';
import { buildJsImageryLayerOperationsGenerated } from './imageryLayerOperations.gb';

export function buildDotNetImageryLayerOperations(jsObject: any): any {
    return buildDotNetImageryLayerOperationsGenerated(jsObject);
}

export function buildJsImageryLayerOperations(dotNetObject: any): any {
    return buildJsImageryLayerOperationsGenerated(dotNetObject);
}
