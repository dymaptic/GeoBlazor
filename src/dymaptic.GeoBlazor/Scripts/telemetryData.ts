import { buildDotNetTelemetryDataGenerated } from './telemetryData.gb';
import { buildJsTelemetryDataGenerated } from './telemetryData.gb';

export function buildDotNetTelemetryData(jsObject: any): any {
    return buildDotNetTelemetryDataGenerated(jsObject);
}

export function buildJsTelemetryData(dotNetObject: any): any {
    return buildJsTelemetryDataGenerated(dotNetObject);
}
