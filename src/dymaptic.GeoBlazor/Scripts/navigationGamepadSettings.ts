import { buildDotNetNavigationGamepadSettingsGenerated } from './navigationGamepadSettings.gb';
import { buildJsNavigationGamepadSettingsGenerated } from './navigationGamepadSettings.gb';

export function buildDotNetNavigationGamepadSettings(jsObject: any): any {
    return buildDotNetNavigationGamepadSettingsGenerated(jsObject);
}

export function buildJsNavigationGamepadSettings(dotNetObject: any): any {
    return buildJsNavigationGamepadSettingsGenerated(dotNetObject);
}
