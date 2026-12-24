import { buildDotNetSizeVariableLegendOptionsGenerated } from './sizeVariableLegendOptions.gb';
import { buildJsSizeVariableLegendOptionsGenerated } from './sizeVariableLegendOptions.gb';

export function buildDotNetSizeVariableLegendOptions(jsObject: any): any {
    return buildDotNetSizeVariableLegendOptionsGenerated(jsObject);
}

export function buildJsSizeVariableLegendOptions(dotNetObject: any): any {
    return buildJsSizeVariableLegendOptionsGenerated(dotNetObject);
}
