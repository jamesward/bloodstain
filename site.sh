#!/bin/sh
# Puts the demo page in $1 (default work/site): site/, and demo.wasm built from demo/.
# Needs what `blood build` needs for wasm32: clang and wasm-ld (BLOOD_WASM_LD names another).
set -eu
cd "$(dirname "$0")"
out=${1:-work/site}
rm -rf "$out"; mkdir -p "$out"
cp -r site/. "$out/"
blood build demo --target wasm32-unknown-unknown --emit cdylib -o "$out/demo.wasm"
