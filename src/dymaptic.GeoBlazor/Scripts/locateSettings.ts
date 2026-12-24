import { buildDotNetLocateSettingsGenerated } from './locateSettings.gb';
import { buildJsLocateSettingsGenerated } from './locateSettings.gb';

export function buildDotNetLocateSettings(jsObject: any): any {
    return buildDotNetLocateSettingsGenerated(jsObject);
}

export function buildJsLocateSettings(dotNetObject: any): any {
    return buildJsLocateSettingsGenerated(dotNetObject);
}
