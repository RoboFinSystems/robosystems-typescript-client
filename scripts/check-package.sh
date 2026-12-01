#!/usr/bin/env bash
# Pack the package and typecheck a minimal consumer against the tarball, as an
# integrator installs it: the stock Node 24 tsconfig, strict, no DOM lib.
# Run after `npm run prepare:publish`, which builds what the tarball ships.
set -euo pipefail

root="$(cd "$(dirname "$0")/.." && pwd)"
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT

cd "$root"
tarball="$work/$(npm pack --silent --pack-destination "$work" | tail -n 1)"

# Only JavaScript and declarations ship: TypeScript resolves a source `.ts`
# before the `.d.ts` beside it, and would compile it under the consumer's settings.
if tar -tzf "$tarball" | grep -E '\.ts$' | grep -vE '\.d\.ts$'; then
  echo "The tarball ships TypeScript sources (listed above)" >&2
  exit 1
fi

version() { node -p "require('$root/node_modules/$1/package.json').version"; }

mkdir "$work/consumer"
cp -R "$root/test/consumer/." "$work/consumer/"
cd "$work/consumer"
npm install --silent --no-audit --no-fund --no-package-lock \
  "$tarball" \
  "typescript@$(version typescript)" \
  "@types/node@$(version @types/node)" \
  "@types/react@$(version @types/react)" \
  @tsconfig/node24
npx --no-install tsc -p .
echo "The packed tarball typechecks as a consumer"
