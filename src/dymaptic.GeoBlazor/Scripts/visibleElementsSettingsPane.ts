import { buildDotNetVisibleElementsSettingsPaneGenerated } from './visibleElementsSettingsPane.gb';
import { buildJsVisibleElementsSettingsPaneGenerated } from './visibleElementsSettingsPane.gb';

export function buildDotNetVisibleElementsSettingsPane(jsObject: any): any {
    return buildDotNetVisibleElementsSettingsPaneGenerated(jsObject);
}

export function buildJsVisibleElementsSettingsPane(dotNetObject: any): any {
    return buildJsVisibleElementsSettingsPaneGenerated(dotNetObject);
}
