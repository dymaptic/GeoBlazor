import { buildDotNetNamedTraceConfigurationGenerated } from './namedTraceConfiguration.gb';
import { buildJsNamedTraceConfigurationGenerated } from './namedTraceConfiguration.gb';
export function buildDotNetNamedTraceConfiguration(jsObject: any): any {
    return buildDotNetNamedTraceConfigurationGenerated(jsObject);
}

export function buildJsNamedTraceConfiguration(dotNetObject: any): any {
    return buildJsNamedTraceConfigurationGenerated(dotNetObject);
}
