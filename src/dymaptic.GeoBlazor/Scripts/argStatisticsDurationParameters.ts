import { buildDotNetArgStatisticsDurationParametersGenerated } from './argStatisticsDurationParameters.gb';
import { buildJsArgStatisticsDurationParametersGenerated } from './argStatisticsDurationParameters.gb';

export function buildDotNetArgStatisticsDurationParameters(jsObject: any): any {
    return buildDotNetArgStatisticsDurationParametersGenerated(jsObject);
}

export function buildJsArgStatisticsDurationParameters(dotNetObject: any): any {
    return buildJsArgStatisticsDurationParametersGenerated(dotNetObject);
}
