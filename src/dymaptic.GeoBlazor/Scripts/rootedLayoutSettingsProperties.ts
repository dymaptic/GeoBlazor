import { buildDotNetRootedLayoutSettingsPropertiesGenerated } from './rootedLayoutSettingsProperties.gb';
import { buildJsRootedLayoutSettingsPropertiesGenerated } from './rootedLayoutSettingsProperties.gb';

export function buildDotNetRootedLayoutSettingsProperties(jsObject: any): any {
    return buildDotNetRootedLayoutSettingsPropertiesGenerated(jsObject);
}

export function buildJsRootedLayoutSettingsProperties(dotNetObject: any): any {
    return buildJsRootedLayoutSettingsPropertiesGenerated(dotNetObject);
}
