## Poll a job until it finishes

<!-- key: dymaptic.GeoBlazor.Model.JobInfo#parameter:WaitForJobCompletion.Options#1 hash: 20fcf4ce4a164eee -->

```csharp
// ArcGIS: submitJob(url, params).then(jobInfo => jobInfo.waitForJobCompletion({ interval, statusCallback })).
// GeoBlazor has no geoprocessor client, so this example starts from a JobInfo you already hold; the wait
// takes the polling interval, and there is no statusCallback (read Progress yourself, next example).
await jobInfo.WaitForJobCompletion(new WaitForJobOptions { Interval = 1500 });

// The finished job's output layer, ready to add to the map.
MapImageLayer? layer = await jobInfo.FetchResultMapImageLayer();
```

## Read job progress while the job runs

<!-- key: dymaptic.GeoBlazor.Model.JobInfo#property:Progress#1 hash: 4c095d8314986b9b -->

```csharp
// ArcGIS: the statusCallback destructures { jobStatus, progress }. GeoBlazor: JobInfo.Progress holds the
// same message and percent, refreshed by CheckJobStatus.
while (jobInfo.JobStatus is JobStatus.JobSubmitted or JobStatus.JobExecuting)
{
    Console.WriteLine($"Message:  {jobInfo.Progress?.Message}");
    Console.WriteLine($"Progress: {jobInfo.Progress?.Percent?.ToString() ?? "not specified"}");

    await Task.Delay(5000);

    jobInfo = (await jobInfo.CheckJobStatus())!;
}
```

## Fetch the output layer of a finished job

<!-- key: dymaptic.GeoBlazor.Model.JobInfo#method:FetchResultMapImageLayer#1 hash: 6fc94414573b0f2a -->

```csharp
// ArcGIS: jobInfo.fetchResultMapImageLayer() then view.map.add(layer).
// GeoBlazor: the same call; the layer then joins the map as a child of Map rather than through map.add().
MapImageLayer? resultLayer = await jobInfo.FetchResultMapImageLayer();

// <Map Layers="@([resultLayer])" /> renders it.
```

## Cancel a running job

<!-- key: dymaptic.GeoBlazor.Model.JobInfo#parameter:CancelJob.RequestOptions#1 hash: c174c2131ca3a7b7 -->

```razor
@* ArcGIS: a DOM click listener calls jobInfo.cancelJob(). GeoBlazor: a Blazor button click, the same call. *@
<button @onclick="CancelJob">Cancel</button>

@code {
    private async Task CancelJob()
    {
        await jobInfo.CancelJob();

        Console.WriteLine("Job canceled successfully.");
    }
}
```
