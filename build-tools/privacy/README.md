# The public publish gate

`dymaptic.GeoBlazor` (the library) and `dymaptic/GeoBlazor-Samples` are public. Two repositories stay
private permanently: `dy-licensing` (the key service) and `dymaptic.GeoBlazor.CodeGen` (the code
generator, called the generator below). The rule this folder enforces is that no part of either may
reach a public artifact.

## Why a gate and not a `.gitignore`

`.gitignore` protects against an accidental `git add`. It does nothing about a file that is already
tracked on a private branch, which rides along the moment that branch is published. Both of the
gate's first two findings were exactly that case: tracked files that only needed a push to become
permanent.

The generator writes into the library tree by design, so this is a standing hazard rather than a
one-time cleanup. The gate is the control that makes every later step safe to run privately.

## What it refuses

By path, anywhere in a tracked tree:

- the generator's run report, `CodeGenerationReport.md`;
- `*.binlog`, the binary build logs whose command lines carry private values;
- the generator's cache folders, `ArcGISDefinitions/` and `GeoBlazorMetaData/`;
- `.history/`, the local editor history.

By content, in text and in binaries:

- the developer's absolute checkout path of the generator (a drive letter followed by its name);
- a generator stack frame, meaning its name, a separator, a source file, and a line number;
- any reference to the licensing service's namespace;
- the private owner-and-repository form of the generator's name;
- the private tracker's own coinage for an issue, whether or not a number follows it;
- one of the generator's issue numbers named against the generator, in any of the forms a comment
  takes: attached, spaced, or with the owner in front. Each form is a case in the test suite below,
  which is why this list can describe them without spelling them out; a literal example here would be
  a finding in this file.

The generator's bare assembly name is **not** refused. `InternalsVisibleTo` naming it is an accepted
disclosure under section 0a, because the generator's name is not the secret, its contents are. The
issue-number rule keeps that carve-out: it fires on the name plus a number, never on the name alone.
Likewise the directory rule matches a folder name, so the public source file `GeoBlazorMetaData.cs`
is not caught by the cache-folder rule.

A compiled build script embeds the absolute path of the developer's checkout in its debug directory,
and a generated runtime config records the absolute path of its entry point. Both are content
findings precisely because they are invisible to a path rule.

## Running it

```bash
# the tree of HEAD
build-tools/privacy/public-leak-gate.sh

# one commit
build-tools/privacy/public-leak-gate.sh --tree v5.0

# every commit, tree, and blob newly reachable from a base, including files added then deleted
build-tools/privacy/public-leak-gate.sh --range origin/main..HEAD
```

The exit code is `0` when clean, `1` when anything is found, and `2` for bad usage. The report groups
findings by file and names every rule that fired, so the fix is obvious from the output alone.

## Testing the rules

```bash
bash build-tools/privacy/public-leak-gate.tests.sh
```

The suite builds a throwaway repository per case, with a clean base commit and a second commit that
carries the input under test, runs the gate over it, and asserts both directions: a marker is refused
under the rule that names it, and accepted text - `InternalsVisibleTo` naming the generator, a public
issue number, the generator's own test project, an identifier that ends in the tracker's last letters -
stays clean. One case proves an exclusion is an exact path by hiding a marker under a folder that
copies an excluded file's name. A bad invocation is pinned to exit `2` with the missing argument named,
because a usage error must never read as a clean verdict.

`public-publish-gate.yml` runs this suite before it scans the publication range, so a rule that
silently stops firing fails the required check instead of leaving it green.

## Where it runs

| Place | Role |
|---|---|
| `.github/workflows/public-publish-gate.yml` | **Authoritative.** Runs the rule tests, then a required check on the public release branch. |
| `.githooks/pre-push` | Fast local feedback, only for pushes aimed at a public remote. |

Enable the hook once per clone with `git config core.hooksPath .githooks`. The hook is a
convenience: `git push --no-verify` skips it, which is why the workflow is the enforcement point.

The workflow scans the whole publication range rather than the final tree alone, because publishing a
private branch makes every ancestor and every object reachable from it public. Deleting a sensitive
file today does not make the earlier blob safe.

## Keeping it honest

The scanner, the workflow, and the hook all contain the patterns they search for, so those three
paths are excluded from the content check by exact path. Nothing else is excluded, and a folder-wide
exclusion would be a hole. A change to any of the three is reviewed at pull request time.

The test suite needs no exclusion: it assembles every marker from fragments at run time, so its
committed bytes carry none. That is deliberate. A file that had to be exempted in order to test the
gate would be the one file nobody could check, and its fixtures would publish whatever they quoted.
