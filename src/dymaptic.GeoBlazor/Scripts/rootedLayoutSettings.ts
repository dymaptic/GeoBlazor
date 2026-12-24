import { buildJsRootedLayoutSettingsGenerated } from './rootedLayoutSettings.gb';
import { buildDotNetRootedLayoutSettingsGenerated } from './rootedLayoutSettings.gb';
export function buildDotNetRootedLayoutSettings(jsObject: any): any {
    return buildDotNetRootedLayoutSettingsGenerated(jsObject);
}

export function buildJsRootedLayoutSettings(dotNetObject: any): any {
    return buildJsRootedLayoutSettingsGenerated(dotNetObject);
}
