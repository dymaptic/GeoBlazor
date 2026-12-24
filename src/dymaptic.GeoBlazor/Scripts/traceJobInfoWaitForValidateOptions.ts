import { buildDotNetTraceJobInfoWaitForValidateOptionsGenerated } from './traceJobInfoWaitForValidateOptions.gb';

export function buildDotNetTraceJobInfoWaitForValidateOptions(jsObject: any): any {
    return buildDotNetTraceJobInfoWaitForValidateOptionsGenerated(jsObject);
}

export async function buildJsTraceJobInfoWaitForValidateOptions(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsTraceJobInfoWaitForValidateOptionsGenerated } =
        await import('./traceJobInfoWaitForValidateOptions.gb');
    return await buildJsTraceJobInfoWaitForValidateOptionsGenerated(dotNetObject, layerId, viewId);
}
