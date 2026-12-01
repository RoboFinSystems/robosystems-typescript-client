#!/usr/bin/env node

/**
 * Prepare script for SDK publishing
 * This script copies the generated SDK files and creates the necessary structure for npm publishing
 */

const fs = require('fs')
const path = require('path')
const { execSync } = require('child_process')

// `new RegExp` reads its input as a pattern, so a literal path has to have its
// metacharacters escaped before being interpolated into one.
const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

console.log('🚀 Preparing RoboSystems SDK for publishing...')

// First, build the TypeScript
console.log('🔨 Building TypeScript...')
try {
  execSync('npm run build', { stdio: 'inherit' })
  console.log('✅ TypeScript build complete')
} catch (error) {
  console.error('❌ TypeScript build failed:', error.message)
  process.exit(1)
}

const sdkSourceDir = path.join(__dirname, 'sdk')
const currentDir = __dirname

// Check if SDK directory exists
if (!fs.existsSync(sdkSourceDir)) {
  console.error('❌ SDK source directory not found. Please run "npm run generate" first.')
  process.exit(1)
}

// Copy all SDK files
console.log('📋 Copying SDK files...')
const filesToCopy = fs.readdirSync(sdkSourceDir)

filesToCopy.forEach((file) => {
  const sourcePath = path.join(sdkSourceDir, file)
  const destPath = path.join(currentDir, file)

  if (fs.statSync(sourcePath).isDirectory()) {
    // Copy directory recursively
    fs.cpSync(sourcePath, destPath, { recursive: true })
    console.log(`  ✓ Copied directory: ${file}/`)
  } else {
    // Copy file
    fs.copyFileSync(sourcePath, destPath)
    console.log(`  ✓ Copied file: ${file}`)
  }
})

// Create main index.js that re-exports everything. CommonJS, like the rest of
// the build (package.json has no "type"), in the shape tsc emits so Node's ESM
// loader still sees every named export.
console.log('📝 Creating index files...')
const indexContent = `"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.client = void 0;
// Re-export everything from the generated SDK
__exportStar(require("./sdk.gen.js"), exports);
__exportStar(require("./types.gen.js"), exports);
var client_gen_1 = require("./client.gen.js");
Object.defineProperty(exports, "client", { enumerable: true, get: function () { return client_gen_1.client; } });
__exportStar(require("./client/index.js"), exports);
// Re-export SDK artifacts
__exportStar(require("./artifacts/index.js"), exports);
`

fs.writeFileSync(path.join(currentDir, 'index.js'), indexContent)
console.log('  ✓ Created index.js')

// Create index.d.ts for TypeScript
const indexDtsContent = `// Re-export all types
export * from './sdk.gen';
export * from './types.gen';
export { client } from './client.gen';
export * from './client/index';

// Re-export SDK artifacts
export * from './artifacts/index';
`

fs.writeFileSync(path.join(currentDir, 'index.d.ts'), indexDtsContent)
console.log('  ✓ Created index.d.ts')

// Copy SDK artifacts
console.log('🚀 Copying SDK artifacts...')
const artifactsSourceDir = path.join(__dirname, 'clients')
const artifactsDestDir = path.join(currentDir, 'artifacts')

// Wipe the mirror before rebuilding so stale files from old sources
// (renamed clients, removed subdirectories) never linger in a publish.
// Without this, `artifacts/` accumulates cruft over time — every
// file ever mirrored stays until someone deletes it by hand.
if (fs.existsSync(artifactsDestDir)) {
  fs.rmSync(artifactsDestDir, { recursive: true, force: true })
}
fs.mkdirSync(artifactsDestDir, { recursive: true })

// Copy artifacts files
if (fs.existsSync(artifactsSourceDir)) {
  // The TypeScript compiler will have already built these files
  // Just copy the compiled .js and .d.ts files, and recurse into
  // subdirectories (e.g. clients/graphql/ + generated/). Never the `.ts`
  // sources: TypeScript resolves `./x` to `x.ts` before `x.d.ts`, so a
  // shipped source would be compiled under the consumer's settings.
  //
  // Import rewriting: the source tree has `clients/` and `sdk/`
  // as siblings, so imports use `../sdk/...`. In the published layout
  // `artifacts/` and the generated SDK files live at the package root,
  // so imports become `../...`. We match `../sdk/` and `../../sdk/`
  // (the latter when copying a file from a nested subdirectory).
  const walk = (srcDir, destDir, depth) => {
    if (!fs.existsSync(destDir)) {
      fs.mkdirSync(destDir, { recursive: true })
    }
    const entries = fs.readdirSync(srcDir, { withFileTypes: true })

    for (const entry of entries) {
      const sourcePath = path.join(srcDir, entry.name)
      const destPath = path.join(destDir, entry.name)

      if (entry.isDirectory()) {
        walk(sourcePath, destPath, depth + 1)
        continue
      }

      // Skip test files — never ship them
      if (entry.name.endsWith('.test.ts') || entry.name.endsWith('.test.js')) {
        continue
      }

      if (entry.name.endsWith('.js') || entry.name.endsWith('.d.ts')) {
        let content = fs.readFileSync(sourcePath, 'utf8')

        // Every extra directory level adds one more `..` segment to the
        // SDK-relative import path.
        const upOne = '../'.repeat(depth)
        const upToSdk = '../'.repeat(depth) + 'sdk/'
        content = content
          .replace(
            new RegExp(`require\\((['"])${escapeRegExp(upToSdk)}`, 'g'),
            (_m, q) => `require(${q}${upOne}`
          )
          .replace(
            new RegExp(`from (['"])${escapeRegExp(upToSdk)}`, 'g'),
            (_m, q) => `from ${q}${upOne}`
          )

        fs.writeFileSync(destPath, content)
        console.log(`  ✓ ${path.relative(artifactsSourceDir, sourcePath)}`)
      }
    }
  }

  walk(artifactsSourceDir, artifactsDestDir, 1)
  console.log('  ✓ SDK artifacts copied')
} else {
  console.log('  ⚠️  SDK artifacts not found')
}

// Format the generated files.
//
// The artifacts glob uses `**` so nested files — e.g. everything under
// `artifacts/graphql/` (client, generated types, queries/**) — get
// reformatted alongside the top-level clients. A flat `artifacts/*.ts`
// would silently skip the entire GraphQL tree.
console.log('💅 Formatting generated files...')
try {
  execSync(
    'npx prettier --write index.ts index.js index.d.ts "artifacts/**/*.ts" "artifacts/**/*.js" "artifacts/**/*.d.ts"',
    {
      cwd: currentDir,
      stdio: 'inherit',
    }
  )
  console.log('  ✓ Files formatted')
} catch (error) {
  console.log('  ⚠️  Formatting skipped (prettier not available)')
}

console.log('✅ SDK prepared for publishing!')
console.log('\nTo publish:')
console.log('  1. npm version <patch|minor|major>')
console.log('  2. npm publish')
