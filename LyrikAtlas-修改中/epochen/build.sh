#!/bin/sh
set -eu
cd "$(dirname "$0")"
esbuild src/gallery.js --bundle --format=iife --target=safari16,chrome105 --minify --outfile=gallery.js
