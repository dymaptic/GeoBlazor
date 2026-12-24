import { buildDotNetChronologicalLayoutSettingsGenerated } from './chronologicalLayoutSettings.gb';
import { buildJsChronologicalLayoutSettingsGenerated } from './chronologicalLayoutSettings.gb';

export function buildDotNetChronologicalLayoutSettings(jsObject: any): any {
    return buildDotNetChronologicalLayoutSettingsGenerated(jsObject);
}

export function buildJsChronologicalLayoutSettings(dotNetObject: any): any {
    return buildJsChronologicalLayoutSettingsGenerated(dotNetObject);
}
