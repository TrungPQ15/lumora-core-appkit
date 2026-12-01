#!/bin/zsh
# Builds @trungpq15/lumora-core-web and packs it (dist only, as "files" says) into the local package
# folder that products install from. Nothing is published.
# Usage: scripts/pack-local.sh [folder]   (default: ../../packages/npm next to the workspace)
set -euo pipefail
script_dir="${0:A:h}"
cd "$script_dir/../packages/web"
out="${1:-$script_dir/../../../packages/npm}"
mkdir -p "$out"
out="${out:A}"
yarn build
version=$(node -p "require('./package.json').version")
yarn pack --out "$out/lumora-core-web-$version.tgz"
echo "packed $out/lumora-core-web-$version.tgz"
