import { buildDotNetArgStatisticsParametersGenerated } from './argStatisticsParameters.gb';
import { buildJsArgStatisticsParametersGenerated } from './argStatisticsParameters.gb';

export function buildDotNetArgStatisticsParameters(jsObject: any): any {
    return buildDotNetArgStatisticsParametersGenerated(jsObject);
}

export function buildJsArgStatisticsParameters(dotNetObject: any): any {
    return buildJsArgStatisticsParametersGenerated(dotNetObject);
}
