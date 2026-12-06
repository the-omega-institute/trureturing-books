#!/bin/sh
# Run from the book repository root. The certificate runtime is Linux/amd64.
set -eu
image=$(cat .chrono-harness/ci/book-runtime-image)
if ! printf '%s\n' "$image" | grep -Eq '^[a-z0-9./_-]+@sha256:[0-9a-f]{64}$'; then
    echo 'native-three-query requires a content-addressed book runtime image' >&2
    exit 2
fi
case "$1" in
    prepare)
        docker pull --platform linux/amd64 "$image"
        exec docker image inspect --format '{{.Os}}/{{.Architecture}} {{.Id}}' "$image"
        ;;
    verify) ;;
    *) echo 'usage: replay.sh prepare|verify' >&2; exit 2 ;;
esac

wheels=$(mktemp -d)
trap 'rm -rf -- "$wheels"' EXIT
set -- --rm --pull=never --platform linux/amd64 --read-only --tmpfs /tmp:exec \
    --user "$(id -u):$(id -g)" --env HOME=/tmp --env PYTHONDONTWRITEBYTECODE=1 \
    --volume "$PWD/docs/project/native-three-query:/proof:ro" --workdir /proof

# Acquire just the declared wheels. Pip checks the original lock here and again
# before the offline verification, where untracked host libraries are unavailable.
docker run "$@" --volume "$wheels:/wheels" "$image" \
    python -I -m pip --isolated download --disable-pip-version-check --no-cache-dir \
    --only-binary=:all: --require-hashes --dest /wheels -r requirements.txt
docker run "$@" --network none --volume "$wheels:/wheels:ro" \
    --env OPENBLAS_NUM_THREADS=1 --env OMP_NUM_THREADS=1 "$image" sh -eu -c '
    python -I -m venv /tmp/three-query
    /tmp/three-query/bin/python -I -m pip --isolated install --disable-pip-version-check \
        --no-cache-dir --no-index --find-links=/wheels --only-binary=:all: \
        --require-hashes -r requirements.txt
    for checker in verify_adaptive.py verify_parallel.py verify_pgm.py verify_marginal.py; do
        /tmp/three-query/bin/python -B "$checker"
    done
'
