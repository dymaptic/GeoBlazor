import { buildDotNetNamedTraceConfigurationParametersGenerated } from './namedTraceConfigurationParameters.gb';
import { buildJsNamedTraceConfigurationParametersGenerated } from './namedTraceConfigurationParameters.gb';

export function buildDotNetNamedTraceConfigurationParameters(jsObject: any): any {
    return buildDotNetNamedTraceConfigurationParametersGenerated(jsObject);
}

export function buildJsNamedTraceConfigurationParameters(dotNetObject: any): any {
    return buildJsNamedTraceConfigurationParametersGenerated(dotNetObject);
}
