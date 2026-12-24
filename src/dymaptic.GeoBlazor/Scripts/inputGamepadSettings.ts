import { buildDotNetInputGamepadSettingsGenerated } from './inputGamepadSettings.gb';
import { buildJsInputGamepadSettingsGenerated } from './inputGamepadSettings.gb';

export function buildDotNetInputGamepadSettings(jsObject: any): any {
    return buildDotNetInputGamepadSettingsGenerated(jsObject);
}

export function buildJsInputGamepadSettings(dotNetObject: any): any {
    return buildJsInputGamepadSettingsGenerated(dotNetObject);
}
