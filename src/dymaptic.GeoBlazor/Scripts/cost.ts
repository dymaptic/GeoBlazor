import { buildDotNetCostGenerated } from './cost.gb';
import { buildJsCostGenerated } from './cost.gb';

export function buildDotNetCost(jsObject: any): any {
    return buildDotNetCostGenerated(jsObject);
}

export function buildJsCost(dotNetObject: any): any {
    return buildJsCostGenerated(dotNetObject);
}
