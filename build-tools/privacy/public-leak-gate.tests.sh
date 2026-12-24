#!/usr/bin/env bash
#
# public-leak-gate.tests.sh - the gate's own regression tests.
#
# Each case builds a throwaway repository with a clean base commit and a second commit that carries the
# input under test, runs the gate over it, and asserts the exit code and the rule label the gate
# reports. A rule that stops firing lets private content reach a public artifact, and a rule that fires
# on accepted text blocks a release for nothing, so both directions are pinned here.
#
# Every marker fixture is assembled from fragments at run time. This file is published, and it is not
# one of the gate's exclusions, so a literal marker here would be the finding the gate exists to
# prevent - and a real issue number would be the private reference itself.
#
# Usage: bash build-tools/privacy/public-leak-gate.tests.sh
# Exit codes: 0 every case passed, 1 at least one case failed.

set -uo pipefail

gate="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)/public-leak-gate.sh"
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT

passed=0
failed=0

# The fixtures, assembled rather than written out. The tracker's coinage and the generator's issue
# forms are the markers; a number no tracker could reach keeps a fixture from naming a real issue.
tracker="gi""ssue"
generator="GeoBlazor""."'CodeGen'
fake_issue=999999

fail() {
    printf 'FAIL %s: %s\n' "$1" "$2"
    failed=$((failed + 1))
}

pass() {
    passed=$((passed + 1))
}

# git_in <dir> <args...> - a fixture repository command that cannot be derailed by local Git
# configuration: no inherited hooks, no signing, no line-ending rewriting.
git_in() {
    local dir="$1"
    shift

    git -C "$dir" -c core.hooksPath=/dev/null -c commit.gpgsign=false -c user.email=gate@example.test \
        -c user.name=gate -c core.autocrlf=false "$@"
}

# new_repo <name> - creates a repository whose first commit is clean, and prints its path.
new_repo() {
    local dir="$work/$1"

    mkdir -p "$dir" || return 1
    git -C "$dir" init -q || return 1
    git -C "$dir" symbolic-ref HEAD refs/heads/main || return 1
    printf 'public content\n' > "$dir/README.md" || return 1
    git_in "$dir" add -A || return 1
    git_in "$dir" commit -qm "clean base" || return 1
    printf '%s\n' "$dir"
}

# commit_file <repo> <path> <content> <message>
commit_file() {
    local dir="$1" path="$2" content="$3" message="$4"

    mkdir -p "$dir/$(dirname "$path")" || return 1
    printf '%s\n' "$content" > "$dir/$path" || return 1
    git_in "$dir" add -A || return 1
    git_in "$dir" commit -qm "$message" || return 1
}

# expect_refused <case> <repo> <label> [range]
expect_refused() {
    local name="$1" dir="$2" label="$3" range="${4:-}"
    local out status

    if [[ -n "$range" ]]; then
        out="$( cd "$dir" && bash "$gate" --range "$range" 2>&1 )"
    else
        out="$( cd "$dir" && bash "$gate" --tree HEAD 2>&1 )"
    fi
    status=$?

    if [[ $status -ne 1 ]]; then
        fail "$name" "expected exit 1, got $status; output: $(printf '%s' "$out" | tr '\n' ' ')"
        return
    fi

    # The label has to be one whole reported rule, not a substring of a mangled one. One file can carry
    # several rules, and the gate prints them comma-separated.
    if ! printf '%s' "$out" | awk -v want="$label" '
        {
            line = $0
            sub(/^ +/, "", line)
            count = split(line, fields, ", ")
            for (i = 1; i <= count; i++) {
                if (fields[i] == want) { found = 1 }
            }
        }
        END { exit(found ? 0 : 1) }'; then
        fail "$name" "refused without the rule label '$label'; output: $(printf '%s' "$out" | tr '\n' ' ')"
        return
    fi

    pass
}

# expect_clean <case> <repo> [range]
expect_clean() {
    local name="$1" dir="$2" range="${3:-}"
    local out status

    if [[ -n "$range" ]]; then
        out="$( cd "$dir" && bash "$gate" --range "$range" 2>&1 )"
    else
        out="$( cd "$dir" && bash "$gate" --tree HEAD 2>&1 )"
    fi
    status=$?

    if [[ $status -ne 0 ]]; then
        fail "$name" "expected exit 0, got $status; output: $(printf '%s' "$out" | tr '\n' ' ')"
        return
    fi

    pass
}

# --- The rule that bans the private tracker's name -------------------------------------------------

dir=$(new_repo tracker-bare) || exit 1
commit_file "$dir" "src/Widget.cs" "// tracked as $tracker #12: the element loads late" "cite the tracker" || exit 1
expect_refused tracker-bare "$dir" "private tracker name"

dir=$(new_repo tracker-cased) || exit 1
commit_file "$dir" "src/Widget.cs" "// ${tracker^} #7: the element loads late" "cite the tracker in another casing" || exit 1
expect_refused tracker-cased "$dir" "private tracker name"

dir=$(new_repo tracker-no-number) || exit 1
commit_file "$dir" "docs/NOTES.md" "File a $tracker for anything this does not cover." "name the tracker without a number" || exit 1
expect_refused tracker-no-number "$dir" "private tracker name"

dir=$(new_repo tracker-in-range) || exit 1
commit_file "$dir" "src/Widget.cs" "// tracked as $tracker #12" "cite the tracker" || exit 1
expect_refused tracker-in-range "$dir" "private tracker name" "HEAD~1..HEAD"

# --- The rule that bans naming one of the generator's issues ---------------------------------------

dir=$(new_repo issue-attached) || exit 1
commit_file "$dir" "test/WidgetTests.cs" "// Regression coverage for $generator#$fake_issue." "cite a generator issue" || exit 1
expect_refused issue-attached "$dir" "private generator issue reference"

dir=$(new_repo issue-spaced) || exit 1
commit_file "$dir" "test/WidgetTests.cs" "// Regression coverage for $generator #$fake_issue." "cite a generator issue with a space" || exit 1
expect_refused issue-spaced "$dir" "private generator issue reference"

dir=$(new_repo issue-word) || exit 1
commit_file "$dir" "test/WidgetTests.cs" "// Regression coverage for $generator issue #$fake_issue." "cite a generator issue by name" || exit 1
expect_refused issue-word "$dir" "private generator issue reference"

dir=$(new_repo issue-qualified) || exit 1
commit_file "$dir" "test/WidgetTests.cs" "// Regression coverage for dymaptic.$generator: #$fake_issue." "cite a qualified generator issue" || exit 1
expect_refused issue-qualified "$dir" "private generator issue reference"

dir=$(new_repo issue-lowercase) || exit 1
commit_file "$dir" "test/WidgetTests.cs" "// See ${generator,,}#$fake_issue." "cite a generator issue in another casing" || exit 1
expect_refused issue-lowercase "$dir" "private generator issue reference"

dir=$(new_repo issue-unqualified) || exit 1
commit_file "$dir" "test/WidgetTests.cs" "// See CodeGen#$fake_issue." "cite the generator issue by its short name" || exit 1
expect_refused issue-unqualified "$dir" "private generator issue reference"

dir=$(new_repo issue-owner-form) || exit 1
commit_file "$dir" "test/WidgetTests.cs" "// See dymaptic/dymaptic.$generator#$fake_issue." "cite a generator issue in the owner form" || exit 1
expect_refused issue-owner-form "$dir" "private repository name"

# --- Accepted text: the rules above must leave these alone -----------------------------------------

dir=$(new_repo internals-visible-to) || exit 1
commit_file "$dir" "src/Library.csproj" "<ItemGroup><InternalsVisibleTo Include=\"dymaptic.$generator\" /></ItemGroup>" "grant internals" || exit 1
expect_clean internals-visible-to "$dir"

dir=$(new_repo public-issue-number) || exit 1
commit_file "$dir" "src/Widget.cs" "// Fixed in #1133, and the element loads late." "cite a public issue" || exit 1
expect_clean public-issue-number "$dir"

dir=$(new_repo generator-test-project) || exit 1
commit_file "$dir" "docs/NOTES.md" "Run dotnet test dymaptic.$generator.Test for the generator's own tests." "name the generator test project" || exit 1
expect_clean generator-test-project "$dir"

dir=$(new_repo ordinary-identifier) || exit 1
commit_file "$dir" "src/Logging.cs" "// The logger raises a LogIssue and a loggingIssue for anything it cannot classify." "use an identifier that ends in the same letters" || exit 1
expect_clean ordinary-identifier "$dir"

# --- The exclusions are exact paths: a marker under another folder is still a finding --------------

dir=$(new_repo exclusion-is-not-a-prefix) || exit 1
commit_file "$dir" "elsewhere/build-tools/privacy/public-leak-gate.sh" "// tracked as $tracker #12" "hide a marker under an excluded name" || exit 1
expect_refused exclusion-is-not-a-prefix "$dir" "private tracker name"

dir=$(new_repo exclusion-is-not-a-directory) || exit 1
commit_file "$dir" "build-tools/privacy/public-leak-gate.sh/nested.md" "// tracked as $tracker #12" "hide a marker beneath a directory named after an excluded file" || exit 1
expect_refused exclusion-is-not-a-directory "$dir" "private tracker name"

# --- Usage: a bad invocation is a distinct exit code, never a clean verdict -------------------------

dir=$(new_repo usage) || exit 1
out="$( cd "$dir" && bash "$gate" --range 2>&1 )"
status=$?

if [[ $status -ne 2 ]]; then
    fail usage "expected exit 2 for a --range without a range, got $status"
elif ! printf '%s' "$out" | grep -q "range"; then
    fail usage "exit 2 without naming the missing range; output: $(printf '%s' "$out" | tr '\n' ' ')"
else
    pass
fi

printf '\npublic-leak-gate tests: %d passed, %d failed\n' "$passed" "$failed"

if [[ $failed -ne 0 ]]; then
    exit 1
fi
