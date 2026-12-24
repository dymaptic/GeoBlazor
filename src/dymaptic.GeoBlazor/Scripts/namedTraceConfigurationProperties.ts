import { buildDotNetNamedTraceConfigurationPropertiesGenerated } from './namedTraceConfigurationProperties.gb';
import { buildJsNamedTraceConfigurationPropertiesGenerated } from './namedTraceConfigurationProperties.gb';
export function buildDotNetNamedTraceConfigurationProperties(jsObject: any): any {
    return buildDotNetNamedTraceConfigurationPropertiesGenerated(jsObject);
}

export function buildJsNamedTraceConfigurationProperties(dotNetObject: any): any {
    return buildJsNamedTraceConfigurationPropertiesGenerated(dotNetObject);
}
