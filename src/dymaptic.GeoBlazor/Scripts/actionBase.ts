import { buildDotNetActionBaseGenerated } from './actionBase.gb';
import { buildJsActionBaseGenerated } from './actionBase.gb';
import { hasValue } from './geoBlazor';

// override generated code in this file

// The generated builder switches on `dotNetObject.geoBlazorClassName`, but an action crosses as a protobuf-decoded
// ActionBaseSerializationRecord, which carries no marker. The switch matched nothing, so sanitize() took over: it
// dropped the component `id` and left the .NET `actionId` unmapped, and ArcGIS then held an ActionButton with no
// id. The popup refused that action (`trigger-action:invalid-action: action.id is missing`, a console error) and
// the read-back produced an empty ActionId, so no `triggerEvent.Action.ActionId == "test-1"` test could ever
// match. `type` is present on both wire shapes, so name the arm from it, as GeoBlazor V4's builder did.
export function buildJsActionBase(dotNetObject: any): any {
    let actionObject = dotNetObject;

    if (hasValue(dotNetObject) && !hasValue(dotNetObject.geoBlazorClassName)) {
        let className: string | null = null;

        if (dotNetObject.type === 'button') {
            className = 'ActionButton';
        } else if (dotNetObject.type === 'toggle') {
            className = 'ActionToggle';
        }

        if (className !== null) {
            actionObject = { ...dotNetObject, geoBlazorClassName: className };
        }
    }

    return buildJsActionBaseGenerated(actionObject);
}

export function buildDotNetActionBase(jsObject: any): any {
    return buildDotNetActionBaseGenerated(jsObject);
}
