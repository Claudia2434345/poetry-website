#!/bin/sh
set -eu
cd "$(dirname "$0")"
if [ -x node_modules/@esbuild/darwin-arm64/bin/esbuild ]; then
  PATH="$PWD/node_modules/@esbuild/darwin-arm64/bin:$PATH"
fi
esbuild src/gallery.js --bundle --format=iife --target=safari16,chrome105 --minify --outfile=gallery.js
