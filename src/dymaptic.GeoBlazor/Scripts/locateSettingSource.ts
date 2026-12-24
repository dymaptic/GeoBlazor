import { buildDotNetLocateSettingSourceGenerated } from './locateSettingSource.gb';
import { buildJsLocateSettingSourceGenerated } from './locateSettingSource.gb';

export function buildDotNetLocateSettingSource(jsObject: any): any {
    return buildDotNetLocateSettingSourceGenerated(jsObject);
}

export function buildJsLocateSettingSource(dotNetObject: any): any {
    return buildJsLocateSettingSourceGenerated(dotNetObject);
}
