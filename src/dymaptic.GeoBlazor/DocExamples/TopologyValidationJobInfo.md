## Poll the job with a status callback

<!-- key: dymaptic.GeoBlazor.Model.TopologyValidationJobInfo#parameter:WaitForJobCompletion.Options#1 hash: 724b28619e1cb7c1 -->

```csharp
// ArcGIS: jobInfo.waitForJobCompletion({ interval: 1500, statusCallback }).
// GeoBlazor's WaitForJobCompletion takes the status callback alone; the polling interval is not exposed.
TopologyValidationJobInfo? jobInfo = await network.SubmitTopologyValidationJob(props);

await jobInfo!.WaitForJobCompletion(status =>
{
    Console.WriteLine($"Job status: {status}");

    return Task.CompletedTask;
});
```

## Check the job status once

<!-- key: dymaptic.GeoBlazor.Model.TopologyValidationJobInfo#parameter:CheckJobStatus.RequestOptions#1 hash: a27d6a49bf59c03f -->

```csharp
// ArcGIS: const jobInfo = await result.checkJobStatus(). GeoBlazor awaits the same call.
TopologyValidationJobInfo? jobInfo = await network.SubmitTopologyValidationJob(props);
TopologyValidationJobInfo? current = await jobInfo!.CheckJobStatus();

Console.WriteLine($"Job status: {current?.Status}");
```
