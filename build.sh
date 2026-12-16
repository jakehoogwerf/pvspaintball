#!/bin/sh
set -e
npx --no-install esbuild main.js --bundle --minify --outfile=game.js
npx --no-install esbuild wars/main.js --bundle --minify --outfile=battles.js
