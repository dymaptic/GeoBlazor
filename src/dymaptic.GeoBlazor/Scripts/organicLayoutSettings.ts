import { buildDotNetOrganicLayoutSettingsGenerated } from './organicLayoutSettings.gb';
import { buildJsOrganicLayoutSettingsGenerated } from './organicLayoutSettings.gb';

export function buildDotNetOrganicLayoutSettings(jsObject: any): any {
    return buildDotNetOrganicLayoutSettingsGenerated(jsObject);
}

export function buildJsOrganicLayoutSettings(dotNetObject: any): any {
    return buildJsOrganicLayoutSettingsGenerated(dotNetObject);
}
