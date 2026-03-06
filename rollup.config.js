import typescript from 'rollup-plugin-typescript2';
import {terser} from "rollup-plugin-terser";
import json from 'rollup-plugin-json';
import commonjs from 'rollup-plugin-commonjs'
import resolve from 'rollup-plugin-node-resolve';
import pkg from './package.json';

export default {
  input: './src/index.ts',
  plugins: [
    // Compile TypeScript and emit declaration files to the directory specified in tsconfig.
    typescript({
      tsconfigDefaults: {compilerOptions: {}},
      tsconfig: "tsconfig.json",
      tsconfigOverride: {compilerOptions: {}},
      useTsconfigDeclarationDir: true
    }),

    // Minify the output bundles.
    terser(),

    // Allow importing JSON files.
    json(),

    // Convert CommonJS modules to ES modules for bundling.
    commonjs(),

    // Resolve bare module specifiers from node_modules.
    resolve({
      mainFields: ['module', 'main']
    })
  ],
  output: [
    // ESM build for modern bundlers (webpack, Rollup, etc.)
    {
      format: 'esm',
      file: pkg.module
    },
    // CommonJS build for Node.js require()
    // exports: 'default' ensures `const Scissor = require('js-scissor')` works without `.default`.
    {
      format: 'cjs',
      file: pkg.main,
      exports: 'default'
    },
    // UMD build for direct browser <script> loading.
    // The global variable name is derived from the package name in camelCase.
    {
      format: 'umd',
      file: pkg.browser,
      exports: 'default',
      name: pkg.name
        .replace(/^.*\/|\.js$/g, '')
        .replace(/([-_][a-z])/g, (group) => group.toUpperCase().replace('-', '').replace('_', ''))
    }
  ],
  watch: {
    exclude: 'node_modules/**',
    include: 'src/**'
  }
}
