import { buildJsConfigurationGenerated } from './configuration.gb';
import { buildDotNetConfigurationGenerated } from './configuration.gb';
export function buildJsConfiguration(dotNetObject: any): any {
    return buildJsConfigurationGenerated(dotNetObject);
}     

export function buildDotNetConfiguration(jsObject: any): any {
    return buildDotNetConfigurationGenerated(jsObject);
}
