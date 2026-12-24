import { buildJsFindPathsToolSettingsGenerated } from './findPathsToolSettings.gb';
import { buildDotNetFindPathsToolSettingsGenerated } from './findPathsToolSettings.gb';

export function buildDotNetFindPathsToolSettings(jsObject: any): any {
    return buildDotNetFindPathsToolSettingsGenerated(jsObject);
}

export function buildJsFindPathsToolSettings(dotNetObject: any): any {
    return buildJsFindPathsToolSettingsGenerated(dotNetObject);
}
