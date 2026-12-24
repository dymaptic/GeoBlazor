import { buildJsLocateSettingGenerated } from './locateSetting.gb';
import { buildDotNetLocateSettingGenerated } from './locateSetting.gb';

export function buildDotNetLocateSetting(jsObject: any): any {
    return buildDotNetLocateSettingGenerated(jsObject);
}

export function buildJsLocateSetting(dotNetObject: any): any {
    return buildJsLocateSettingGenerated(dotNetObject);
}
