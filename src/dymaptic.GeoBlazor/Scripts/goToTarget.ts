import { buildJsGoToTargetGenerated } from './goToTarget.gb';
import { buildDotNetGoToTargetGenerated } from './goToTarget.gb';
import { hasValue } from './geoBlazor';

// view.goTo() takes the target ARM itself - a Geometry, Graphic, Viewpoint, Camera, a
// `[longitude, latitude]` pair, or an array of any of those. It does NOT take the GoToTarget record.
// The generated builder emits that record's property bag (`{ goToTargetGeometry: ... }`), which
// goTo() silently ignores, so a C# GoTo call moved nothing and the GoTo tests read a center of
// (0, 0). Convert by the type marker the serializer puts on every GeoBlazor object instead.
export async function buildJsGoToTargetArm(dotNetObject: any): Promise<any> {
    if (!hasValue(dotNetObject)) {
        return null;
    }

    if (Array.isArray(dotNetObject)) {
        // A `[longitude, latitude]` pair is already the shape goTo() wants; an array of
        // geometries or graphics is not.
        if (dotNetObject.every((item: any) => typeof item === 'number')) {
            return dotNetObject;
        }

        return await Promise.all(dotNetObject.map((item: any) => buildJsGoToTargetArm(item)));
    }

    // A Graphic is protobuf-serialized (Graphic is [ProtobufSerializable], not a MapComponent), so the
    // decoded value carries no `geoBlazorClassName`. Without this arm a graphic fell through to the
    // geometry builder, whose switch found no `type` and returned undefined — so `view.goTo` was handed
    // a null target and the view never moved. A Graphic is the only arm carrying `geometry`.
    if (hasValue(dotNetObject.geometry)
        || hasValue(dotNetObject.symbol)
        || hasValue(dotNetObject.attributes)) {
        const { buildJsGraphic } = await import('./graphic');

        return buildJsGraphic(dotNetObject);
    }

    switch (dotNetObject.geoBlazorClassName) {
        case 'Graphic': {
            const { buildJsGraphic } = await import('./graphic');

            return buildJsGraphic(dotNetObject);
        }
        case 'Viewpoint': {
            const { buildJsViewpoint } = await import('./viewpoint');

            return buildJsViewpoint(dotNetObject);
        }
        case 'Camera': {
            const { buildJsCamera } = await import('./camera');

            return buildJsCamera(dotNetObject);
        }
        case 'CenterOptions3D': {
            const { buildJsCenterOptions3D } = await import('./centerOptions3D');

            return buildJsCenterOptions3D(dotNetObject);
        }
        case 'TargetOptions3D': {
            const { buildJsTargetOptions3D } = await import('./targetOptions3D');

            return buildJsTargetOptions3D(dotNetObject, null, null);
        }
        default: {
            const { buildJsGeometry } = await import('./geometry');

            return buildJsGeometry(dotNetObject);
        }
    }
}

export function buildDotNetGoToTarget(jsObject: any, layerId: string | null, viewId: string | null): any {
    return buildDotNetGoToTargetGenerated(jsObject, layerId, viewId);
}

export function buildJsGoToTarget(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsGoToTargetGenerated(dotNetObject, layerId, viewId);
}
