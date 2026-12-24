// override generated code in this file
import JobInfoGenerated from './jobInfo.gb';
import type JobInfo from '@arcgis/core/rest/support/JobInfo';

export default class JobInfoWrapper extends JobInfoGenerated {

    constructor(component: JobInfo) {
        super(component);
    }

}

export async function buildDotNetJobInfo(jsObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildDotNetJobInfoGenerated } = await import('./jobInfo.gb');
    return await buildDotNetJobInfoGenerated(jsObject, layerId, viewId);
}

export async function buildJsJobInfo(dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildJsJobInfoGenerated } = await import('./jobInfo.gb');
    return await buildJsJobInfoGenerated(dotNetObject, layerId, viewId);
}
