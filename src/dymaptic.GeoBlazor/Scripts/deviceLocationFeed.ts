import { buildJsDeviceLocationFeedGenerated } from './deviceLocationFeed.gb';
import { buildDotNetDeviceLocationFeedGenerated } from './deviceLocationFeed.gb';

export function buildDotNetDeviceLocationFeed(jsObject: any): any {
    return buildDotNetDeviceLocationFeedGenerated(jsObject);
}

export function buildJsDeviceLocationFeed(dotNetObject: any): any {
    return buildJsDeviceLocationFeedGenerated(dotNetObject);
}
