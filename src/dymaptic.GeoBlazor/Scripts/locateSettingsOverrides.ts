import { buildDotNetLocateSettingsOverridesGenerated } from './locateSettingsOverrides.gb';
import { buildJsLocateSettingsOverridesGenerated } from './locateSettingsOverrides.gb';

export function buildDotNetLocateSettingsOverrides(jsObject: any): any {
    return buildDotNetLocateSettingsOverridesGenerated(jsObject);
}

export function buildJsLocateSettingsOverrides(dotNetObject: any): any {
    return buildJsLocateSettingsOverridesGenerated(dotNetObject);
}
