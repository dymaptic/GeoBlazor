import { buildDotNetLocateSettingBaseGenerated } from './locateSettingBase.gb';
import { buildJsLocateSettingBaseGenerated } from './locateSettingBase.gb';

export function buildDotNetLocateSettingBase(jsObject: any): any {
    return buildDotNetLocateSettingBaseGenerated(jsObject);
}

export function buildJsLocateSettingBase(dotNetObject: any): any {
    return buildJsLocateSettingBaseGenerated(dotNetObject);
}
