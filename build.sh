#!/bin/sh
cd "$(dirname "$0")" && rm -f tab-to-new-window.zip && zip -r tab-to-new-window.zip manifest.json background.js icons LICENSE
