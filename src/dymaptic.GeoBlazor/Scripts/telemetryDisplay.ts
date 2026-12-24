import { buildDotNetTelemetryDisplayGenerated } from './telemetryDisplay.gb';
import { buildJsTelemetryDisplayGenerated } from './telemetryDisplay.gb';

export function buildDotNetTelemetryDisplay(jsObject: any): any {
    return buildDotNetTelemetryDisplayGenerated(jsObject);
}

export function buildJsTelemetryDisplay(dotNetObject: any): any {
    return buildJsTelemetryDisplayGenerated(dotNetObject);
}
