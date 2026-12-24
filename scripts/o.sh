#!/bin/bash

LOCAL="--local"

for arg in "$@"; do
    if [ "$arg" = "--remote" ]; then
        echo "找到 --remote 参数"
        LOCAL=""
        break
    fi
done

if [[ -n "$1" ]]; then
    DB="$1"
else
    read -r -p "Your DB UUID: " DB
fi


# echo parmas: $DB $LOCAL
