import { buildDotNetTraceConfigurationPropertiesGenerated } from './traceConfigurationProperties.gb';
import { buildJsTraceConfigurationPropertiesGenerated } from './traceConfigurationProperties.gb';

export function buildDotNetTraceConfigurationProperties(jsObject: any): any {
    return buildDotNetTraceConfigurationPropertiesGenerated(jsObject);
}

export function buildJsTraceConfigurationProperties(dotNetObject: any): any {
    return buildJsTraceConfigurationPropertiesGenerated(dotNetObject);
}
