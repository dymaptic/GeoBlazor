// Ground-truth asserts for WebMapWidgets.GetTimeSlider/SetTimeSlider/SetFloorFilter.
// Those three used to go through the generic raw property getter/setter, which dropped the values
// onto the JS object as the deserialized .NET JSON blob instead of marshalling them through
// buildJsWebDocTimeSlider/buildJsWebMapFloorFilter. The regression signal is therefore the *type* of
// the stored value as much as its contents: a properly marshalled time slider is a real ArcGIS
// webdoc TimeSlider (declaredClass "esri.webdoc.widgets.TimeSlider"), and a properly marshalled
// floor filter carries only ArcGIS keys, never the .NET-only "geoBlazorClassName" marker.
import { arcGisObjectRefs } from "./testRunner.js";

function getWidgets(widgetsId) {
    const widgets = arcGisObjectRefs[widgetsId];
    if (!widgets) {
        throw new Error(`WebMapWidgets '${widgetsId}' is not registered in arcGisObjectRefs`);
    }
    return widgets;
}

export function assertTimeSliderMarshalled(methodName, widgetsId, loop, numThumbs, stopDelay) {
    const timeSlider = getWidgets(widgetsId).timeSlider;
    if (!timeSlider) {
        throw new Error('WebMapWidgets.timeSlider was never set on the JS side');
    }
    if (timeSlider.declaredClass !== 'esri.webdoc.widgets.TimeSlider') {
        throw new Error('WebMapWidgets.timeSlider is not an ArcGIS TimeSlider (declaredClass '
            + `'${timeSlider.declaredClass}'), so the value was assigned raw instead of being built.`);
    }
    if (timeSlider.loop !== loop) {
        throw new Error(`Expected timeSlider.loop to be ${loop} but found ${timeSlider.loop}`);
    }
    if (timeSlider.numThumbs !== numThumbs) {
        throw new Error(`Expected timeSlider.numThumbs to be ${numThumbs} but found ${timeSlider.numThumbs}`);
    }
    if (timeSlider.stopDelay !== stopDelay) {
        throw new Error(`Expected timeSlider.stopDelay to be ${stopDelay} but found ${timeSlider.stopDelay}`);
    }
}

export function assertFloorFilterMarshalled(methodName, widgetsId, facility, level, site) {
    const floorFilter = getWidgets(widgetsId).floorFilter;
    if (!floorFilter) {
        throw new Error('WebMapWidgets.floorFilter was never set on the JS side');
    }
    if ('geoBlazorClassName' in floorFilter) {
        throw new Error('WebMapWidgets.floorFilter still carries .NET-only properties, so the raw '
            + 'serialized object was assigned instead of being built by buildJsWebMapFloorFilter.');
    }
    if (floorFilter.enabled !== true) {
        throw new Error(`Expected floorFilter.enabled to be true but found ${floorFilter.enabled}`);
    }
    if (floorFilter.facility !== facility) {
        throw new Error(`Expected floorFilter.facility to be '${facility}' but found '${floorFilter.facility}'`);
    }
    if (floorFilter.level !== level) {
        throw new Error(`Expected floorFilter.level to be '${level}' but found '${floorFilter.level}'`);
    }
    if (floorFilter.site !== site) {
        throw new Error(`Expected floorFilter.site to be '${site}' but found '${floorFilter.site}'`);
    }
}
