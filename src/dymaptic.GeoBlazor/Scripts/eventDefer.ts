import { buildDotNetEventDeferGenerated } from './eventDefer.gb';

export function buildDotNetEventDefer(jsObject: any): any {
    return buildDotNetEventDeferGenerated(jsObject);
}

export async function buildJsEventDefer(dotNetObject: any): Promise<any> {
    const { buildJsEventDeferGenerated } = await import('./eventDefer.gb');
    return await buildJsEventDeferGenerated(dotNetObject);
}
