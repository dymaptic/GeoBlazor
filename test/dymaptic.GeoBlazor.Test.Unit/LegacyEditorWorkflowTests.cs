using dymaptic.GeoBlazor.Components;
using dymaptic.GeoBlazor.Components.Widgets;


namespace dymaptic.GeoBlazor.Test.Unit;

[TestClass]
public sealed class LegacyEditorWorkflowTests
{
    [TestMethod]
    public async Task LegacyCandidatesAreMaterializedOnce()
    {
        var editor = new EditorWidget();
        int enumerations = 0;
        IEnumerable<Graphic> Candidates()
        {
            enumerations++;
            yield return new Graphic();
            yield return new Graphic();
        }

#pragma warning disable CS0618 // Exercise the V4 signature and its named argument.
        await editor.StartUpdateWorkflowAtMultipleFeatureSelection(candidates: Candidates());
        await editor.StartUpdateWorkflowAtMultipleFeatureSelection((IEnumerable<Graphic>)null!);
#pragma warning restore CS0618

        Assert.AreEqual(1, enumerations);
    }

    [TestMethod]
    public async Task CurrentCollectionAndNullCallsStillSelectNonObsoleteOverloads()
    {
        var editor = new EditorWidget();
        Graphic[] candidates = [new Graphic()];
        IReadOnlyCollection<Graphic> collection = candidates;

        // CS0618 remains enabled: selecting the compatibility overload fails compilation.
        await editor.StartUpdateWorkflowAtMultipleFeatureSelection(candidates);
        await editor.StartUpdateWorkflowAtMultipleFeatureSelection(candidates: collection);
        await editor.StartUpdateWorkflowAtMultipleFeatureSelection(null!);
    }
}