#!/bin/bash
# ShipFlow Installer (bash wrapper)
#
# Usage: ./install.sh [--global | --local] [--uninstall]

node "$(dirname "$0")/install.js" "$@"
