import { buildDotNetCIMFilteredFindPathsConfigurationGenerated } from './cIMFilteredFindPathsConfiguration.gb';
import { buildJsCIMFilteredFindPathsConfigurationGenerated } from './cIMFilteredFindPathsConfiguration.gb';

export function buildDotNetCIMFilteredFindPathsConfiguration(jsObject: any): any {
    return buildDotNetCIMFilteredFindPathsConfigurationGenerated(jsObject);
}

export function buildJsCIMFilteredFindPathsConfiguration(dotNetObject: any): any {
    return buildJsCIMFilteredFindPathsConfigurationGenerated(dotNetObject);
}
