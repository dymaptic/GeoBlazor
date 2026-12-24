import { buildDotNetExportCircuitsParametersGenerated } from './exportCircuitsParameters.gb';
import { buildJsExportCircuitsParametersGenerated } from './exportCircuitsParameters.gb';

export function buildDotNetExportCircuitsParameters(jsObject: any): any {
    return buildDotNetExportCircuitsParametersGenerated(jsObject);
}

export function buildJsExportCircuitsParameters(dotNetObject: any): any {
    return buildJsExportCircuitsParametersGenerated(dotNetObject);
}
