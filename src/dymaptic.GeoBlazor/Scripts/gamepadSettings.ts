import { buildDotNetGamepadSettingsGenerated } from './gamepadSettings.gb';
import { buildJsGamepadSettingsGenerated } from './gamepadSettings.gb';

export function buildDotNetGamepadSettings(jsObject: any): any {
    return buildDotNetGamepadSettingsGenerated(jsObject);
}

export function buildJsGamepadSettings(dotNetObject: any): any {
    return buildJsGamepadSettingsGenerated(dotNetObject);
}
