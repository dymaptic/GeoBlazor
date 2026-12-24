import { buildJsCIMObjectMarker3DLODGenerated } from './cIMObjectMarker3DLOD.gb';
import { buildDotNetCIMObjectMarker3DLODGenerated } from './cIMObjectMarker3DLOD.gb';

export function buildDotNetCIMObjectMarker3DLOD(jsObject: any): any {
    return buildDotNetCIMObjectMarker3DLODGenerated(jsObject);
}

export function buildJsCIMObjectMarker3DLOD(dotNetObject: any): any {
    return buildJsCIMObjectMarker3DLODGenerated(dotNetObject);
}
