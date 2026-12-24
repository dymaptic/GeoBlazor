import { buildDotNetExportCircuitsParametersPropertiesGenerated } from './exportCircuitsParametersProperties.gb';
import { buildJsExportCircuitsParametersPropertiesGenerated } from './exportCircuitsParametersProperties.gb';

export function buildDotNetExportCircuitsParametersProperties(jsObject: any): any {
    return buildDotNetExportCircuitsParametersPropertiesGenerated(jsObject);
}

export function buildJsExportCircuitsParametersProperties(dotNetObject: any): any {
    return buildJsExportCircuitsParametersPropertiesGenerated(dotNetObject);
}
