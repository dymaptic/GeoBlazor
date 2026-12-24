import globals from 'globals';
import pluginJs from '@eslint/js';
import tseslint from 'typescript-eslint';
import stylistic from '@stylistic/eslint-plugin';
import sonarjs from 'eslint-plugin-sonarjs';

// Every block below carries a filter. The single entry that used to have one, `Scripts/*.{ts}`, was
// non-recursive with a one-element brace expansion, and every rule block after it had no filter at all,
// so what actually got linted was whatever path the command line happened to pass.
const scripts = ['Scripts/**/*.ts'];

// The one place `any` is not a smell. Each root wrapper in `Scripts/` is the C#<->JS boundary: it
// receives the dynamically shaped object C# serialized for it, and `(dotNetObject: any): any` is the
// documented, accepted shape there (CODE_STYLE.md, TypeScript / JavaScript > Type Safety). The three
// files excluded below are the hand-written helpers inside `Scripts/` that are not interop builder
// wrappers, so `no-explicit-any` still applies to them.
const handWrittenHelpers = [
    'Scripts/authenticationManager.ts',
    'Scripts/baseComponent.ts',
    'Scripts/geoblazorProto.ts'
];

/** @type {import('eslint').Linter.Config[]} */
export default [
    {
        name: 'geoblazor/ignores',
        ignores: ['wwwroot/**', 'node_modules/**', 'Scripts/**/*.gb.ts']
    },
    {
        name: 'geoblazor/language-options',
        files: scripts,
        languageOptions: {
            globals: {
                ...globals.browser,
                __esri: 'readonly',
                DotNet: 'readonly',
                IHandle: 'readonly',
                HTMLCollectionOf: 'readonly'
            }
        }
    },
    {
        // The `__tests__` suite runs under `node --test`, not in a browser, so Node's globals (Buffer,
        // process, ...) are in scope there and nowhere else in `Scripts/`.
        name: 'geoblazor/node-test-globals',
        files: ['Scripts/__tests__/**/*.ts'],
        languageOptions: {
            globals: {
                ...globals.node
            }
        }
    },
    { name: 'geoblazor/js-recommended', files: scripts, ...pluginJs.configs.recommended },
    ...tseslint.configs.recommended.map((config) => ({ ...config, files: scripts })),
    {
        name: 'geoblazor/style',
        files: scripts,
        plugins: { '@stylistic': stylistic, sonarjs },
        rules: {
            // Turned back on: each of these three shipped disabled by name with no reason recorded.
            'prefer-const': 'error',
            '@typescript-eslint/no-explicit-any': 'error',
            '@typescript-eslint/no-unused-vars': ['error', {
                // Generated builder signatures carry parameters the wrapper never reads.
                args: 'none',
                caughtErrors: 'none',

                // Omit-a-key destructuring (`const { a, ...rest } = obj`) is how these wrappers drop payload
                // fields before handing the object on. The omitted names are unused by design, and flagging
                // them made the lint step unusable as a pre-build check.
                ignoreRestSiblings: true,
                varsIgnorePattern: '^_'
            }],
            'no-unused-vars': 'off',

            // Formatting, from CODE_STYLE.md's TypeScript table: 4 spaces, single quotes, semicolons,
            // same-line braces, 120 columns. Prettier cannot express the no-final-newline rule, so the
            // stylistic plugin is what enforces it here (see CODE_STYLE.md for the reasoning).
            '@stylistic/indent': ['error', 4],
            '@stylistic/quotes': ['error', 'single', { avoidEscape: true }],
            '@stylistic/semi': ['error', 'always'],
            '@stylistic/brace-style': ['error', '1tbs', { allowSingleLine: true }],
            '@stylistic/max-len': ['error', {
                code: 120,
                ignoreUrls: true,
                ignoreStrings: true,
                ignoreTemplateLiterals: true
            }],

            // Conventions from CODE_STYLE.md's TypeScript > Naming table.
            '@typescript-eslint/naming-convention': [
                'error',
                {
                    selector: 'variable',
                    format: ['camelCase', 'UPPER_CASE', 'PascalCase'],
                    leadingUnderscore: 'allow'
                },
                { selector: 'typeLike', format: ['PascalCase'] }
            ],
            '@typescript-eslint/consistent-type-imports': 'error',

            // The sonarjs rules were commented out while the dependency stayed declared, so it enforced
            // nothing. Turned on rather than dropped, because they are the design rules .editorconfig
            // cannot express.
            'sonarjs/argument-type': 'error',
            'sonarjs/no-extra-arguments': 'error',
            'sonarjs/no-unused-function-argument': 'error',

            // House deviations from the typescript-eslint defaults, each with its reason.
            '@typescript-eslint/no-this-alias': 'off',
            '@typescript-eslint/typedef': 'error',
            '@typescript-eslint/ban-ts-comment': 'off',
            '@typescript-eslint/no-unsafe-function-type': 'off',
            'no-prototype-builtins': 'off',
            'no-case-declarations': 'off',
            'no-useless-catch': 'off',
            'no-undef': 'error'
        }
    },
    {
        name: 'geoblazor/interop-boundary',
        files: scripts,
        ignores: handWrittenHelpers,
        rules: {
            '@typescript-eslint/no-explicit-any': 'off'
        }
    }
];
