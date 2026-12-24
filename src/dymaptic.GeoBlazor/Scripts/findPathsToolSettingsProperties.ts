import { buildJsFindPathsToolSettingsPropertiesGenerated } from './findPathsToolSettingsProperties.gb';
import { buildDotNetFindPathsToolSettingsPropertiesGenerated } from './findPathsToolSettingsProperties.gb';

export function buildDotNetFindPathsToolSettingsProperties(jsObject: any): any {
    return buildDotNetFindPathsToolSettingsPropertiesGenerated(jsObject);
}

export function buildJsFindPathsToolSettingsProperties(dotNetObject: any): any {
    return buildJsFindPathsToolSettingsPropertiesGenerated(dotNetObject);
}
