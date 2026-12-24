using dymaptic.GeoBlazor.Events;
using dymaptic.GeoBlazor.Interfaces;
using dymaptic.GeoBlazor.Serialization;
using System.Runtime.ExceptionServices;
using System.Text.Json;


namespace dymaptic.GeoBlazor.Test.Unit;

/// <summary>
///     <see cref="DiscriminatorResolver" /> picks a union member by reading each candidate's constant <c>Type</c>
///     getter. A positional record such as <see cref="CursorUpdateEventInfo" /> has no parameterless constructor, and
///     a Sketch create event carries one on every pointer move while drawing, so the probe must not throw.
/// </summary>
[TestClass]
public class DiscriminatorResolverTests
{
    [TestMethod]
    public void ASketchCreateEventResolvesCursorUpdateWithoutThrowingInternally()
    {
        const string json = """
                            {
                              "state": "active",
                              "tool": "rectangle",
                              "toolEventInfo": { "type": "cursor-update", "coordinates": [ -1000.5, 2000.25 ] }
                            }
                            """;
        var missingConstructorExceptions = 0;

        void CountMissingConstructor(object? sender, FirstChanceExceptionEventArgs args)
        {
            if (args.Exception is MissingMethodException && args.Exception.Message.Contains(nameof(CursorUpdateEventInfo)))
            {
                Interlocked.Increment(ref missingConstructorExceptions);
            }
        }

        AppDomain.CurrentDomain.FirstChanceException += CountMissingConstructor;
        CreateEvent? createEvent;

        try
        {
            createEvent = JsonSerializer.Deserialize<CreateEvent>(json, GeoBlazorSerialization.JsonSerializerOptions);
        }
        finally
        {
            AppDomain.CurrentDomain.FirstChanceException -= CountMissingConstructor;
        }

        Assert.IsNotNull(createEvent);
        var cursorUpdate = createEvent.ToolEventInfo as CursorUpdateEventInfo;
        Assert.IsNotNull(cursorUpdate, $"expected a {nameof(CursorUpdateEventInfo)}, got {createEvent.ToolEventInfo?.GetType().Name ?? "null"}");
        CollectionAssert.AreEqual(new[] { -1000.5, 2000.25 }, cursorUpdate.Coordinates.ToArray());
        Assert.AreEqual(0, missingConstructorExceptions,
            "resolving the union should not throw (and catch) a MissingMethodException for the record");
    }

    [TestMethod]
    public void ResolvingTheSameDiscriminatorAgainReturnsTheSameType()
    {
        Type[] candidates = [.. GeoBlazorMetaData.GeoblazorTypes
            .Where(t => t.IsAssignableTo(typeof(ICreateToolEventInfo)) && t is { IsClass: true, IsAbstract: false })];

        Type? first = DiscriminatorResolver.Resolve(candidates, "cursor-update");
        Type? second = DiscriminatorResolver.Resolve(candidates, "cursor-update");

        Assert.AreEqual(typeof(CursorUpdateEventInfo), first);
        Assert.AreEqual(first, second);
    }

    [TestMethod]
    public void AnUnknownDiscriminatorResolvesToNothing()
    {
        Type[] candidates = [.. GeoBlazorMetaData.GeoblazorTypes
            .Where(t => t.IsAssignableTo(typeof(ICreateToolEventInfo)) && t is { IsClass: true, IsAbstract: false })];

        Assert.IsNull(DiscriminatorResolver.Resolve(candidates, "not-a-tool-event"));
    }
}
