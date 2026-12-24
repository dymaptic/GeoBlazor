## Wait for a trace job

<!-- key: dymaptic.GeoBlazor.Model.TraceJobInfo#parameter:WaitForJobCompletion.Options#1 hash: 3efec50c579e1dec -->

```csharp
// ArcGIS: const jobInfo = await network.submitTraceJob(traceParameters); await jobInfo.waitForJobCompletion().
// GeoBlazor: UtilityNetwork.SubmitTraceJob returns this same TraceJobInfo, and the poll interval is an option.
await jobInfo.WaitForJobCompletion(new TraceJobInfoWaitForValidateOptions { Interval = 1000 });
```

## Poll a trace job once

<!-- key: dymaptic.GeoBlazor.Model.TraceJobInfo#parameter:CheckJobStatus.RequestOptions#1 hash: f5beb8a1d42e9d19 -->

```csharp
// ArcGIS: await jobInfo.checkJobStatus(). GeoBlazor awaits the same call and takes request options,
// so a slow status endpoint can have its own timeout.
await jobInfo.CheckJobStatus(new RequestOptions { Timeout = 30000 });

if (jobInfo.Status is TraceJobStatus.JobSucceeded)
{
    Console.WriteLine($"Trace job {jobInfo.Id} finished.");
}
```
