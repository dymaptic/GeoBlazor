import { buildJsFieldConfigurationGenerated } from './fieldConfiguration.gb';
import { buildDotNetFieldConfigurationGenerated } from './fieldConfiguration.gb';
export function buildDotNetFieldConfiguration(jsObject: any): any {
    return buildDotNetFieldConfigurationGenerated(jsObject);
}

export function buildJsFieldConfiguration(dotNetObject: any): any {
    return buildJsFieldConfigurationGenerated(dotNetObject);
}
