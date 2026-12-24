import { buildDotNetLayoutSettingsGenerated } from './layoutSettings.gb';
import { buildJsLayoutSettingsGenerated } from './layoutSettings.gb';

export function buildDotNetLayoutSettings(jsObject: any): any {
    return buildDotNetLayoutSettingsGenerated(jsObject);
}

export function buildJsLayoutSettings(dotNetObject: any): any {
    return buildJsLayoutSettingsGenerated(dotNetObject);
}
