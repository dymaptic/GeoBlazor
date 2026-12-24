import { buildDotNetExportCircuitsResultTypeGenerated } from './exportCircuitsResultType.gb';
import { buildJsExportCircuitsResultTypeGenerated } from './exportCircuitsResultType.gb';

export function buildDotNetExportCircuitsResultType(jsObject: any): any {
    return buildDotNetExportCircuitsResultTypeGenerated(jsObject);
}

export function buildJsExportCircuitsResultType(dotNetObject: any): any {
    return buildJsExportCircuitsResultTypeGenerated(dotNetObject);
}
