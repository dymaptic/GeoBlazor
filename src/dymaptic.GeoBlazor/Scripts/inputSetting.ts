import { buildJsInputSettingGenerated } from './inputSetting.gb';
import { buildDotNetInputSettingGenerated } from './inputSetting.gb';

export function buildJsInputSetting(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsInputSettingGenerated(dotNetObject, layerId, viewId);
}     

export function buildDotNetInputSetting(jsObject: any): any {
    return buildDotNetInputSettingGenerated(jsObject);
}
