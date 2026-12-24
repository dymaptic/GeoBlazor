using dymaptic.GeoBlazor.Serialization;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using System.Collections.Concurrent;


namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     Covers concurrent <see cref="DependencyExtension.AddGeoBlazor" /> calls, the shape a test host or a
///     multi-host process produces when several applications start at once. Registration touches the process-wide
///     protobuf runtime model and the static serialization maps, so two callers must not add types to the model
///     at the same time.
/// </summary>
[TestClass]
[DoNotParallelize]
public sealed class ConcurrentRegistrationTests
{
    [TestMethod]
    public async Task ConcurrentAddGeoBlazorCallsInitializeSerializationOnceWithoutRacing()
    {
        const int callerCount = 16;
        using Barrier barrier = new(callerCount);
        ConcurrentBag<Exception> failures = [];

        Task[] callers = [.. Enumerable.Range(0, callerCount).Select(_ => Task.Run(() =>
        {
            barrier.SignalAndWait();

            try
            {
                IConfiguration configuration = new ConfigurationBuilder().Build();
                new ServiceCollection().AddGeoBlazor(configuration);
            }
            catch (Exception ex)
            {
                failures.Add(ex);
            }
        }))];

        await Task.WhenAll(callers);

        Assert.IsEmpty(failures.ToArray(),
            $"Concurrent AddGeoBlazor calls threw:{Environment.NewLine}"
            + string.Join(Environment.NewLine, failures.Select(failure => failure.ToString())));
        Assert.AreSame(GeoBlazorSerializationData.ProtoContractTypes, JsSyncManager.ProtoContractTypes);
        Assert.AreSame(GeoBlazorSerializationData.ProtoCollectionTypes, JsSyncManager.ProtoCollectionTypes);
        Assert.AreSame(GeoBlazorSerializationData.SerializableMethods, JsSyncManager.SerializableMethods);
    }

    [TestMethod]
    public void FailedProtobufRegistrationIsRetriedOnLaterCalls()
    {
        // string has inbuilt protobuf behaviour, so RuntimeTypeModel.Add rejects it and the failure must not mark
        // the type as registered.
        Dictionary<Type, Type> contracts = new() { [typeof(string)] = typeof(string) };

        try
        {
            Assert.ThrowsExactly<ArgumentException>(() => JsSyncManager.SetSerializationData([], contracts, []));
            Assert.ThrowsExactly<ArgumentException>(() => JsSyncManager.SetSerializationData([], contracts, []));
        }
        finally
        {
            JsSyncManager.SetSerializationData(GeoBlazorSerializationData.SerializableMethods,
                GeoBlazorSerializationData.ProtoContractTypes, GeoBlazorSerializationData.ProtoCollectionTypes);
        }
    }
}