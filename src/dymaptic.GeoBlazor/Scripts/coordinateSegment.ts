import { buildDotNetCoordinateSegmentGenerated } from './coordinateSegment.gb';
import { buildJsCoordinateSegmentGenerated } from './coordinateSegment.gb';

export function buildJsCoordinateSegment(dotNetObject: any): any {
    return buildJsCoordinateSegmentGenerated(dotNetObject);
}     

export function buildDotNetCoordinateSegment(jsObject: any): any {
    return buildDotNetCoordinateSegmentGenerated(jsObject);
}
