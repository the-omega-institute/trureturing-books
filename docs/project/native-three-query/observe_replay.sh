#!/bin/sh
# Emit the calls of the real replay script. Only the container engine is mocked.
set -eu
if [ "${0##*/}" = docker ]; then
    require_argument() {
        want=$1
        shift
        for actual do [ "$actual" != "$want" ] || return 0; done
        echo "missing Docker argument: $want" >&2
        return 1
    }
    require_argument "$PROOF_IMAGE" "$@"
    case "$1:$2" in
        pull:--platform)
            require_argument linux/amd64 "$@"
            printf 'pull\n' >> "$TRACE" ;;
        image:inspect) printf 'inspect\n' >> "$TRACE" ;;
        run:--rm)
            for arg in --pull=never linux/amd64 --read-only /tmp:exec; do
                require_argument "$arg" "$@"
            done
            case " $* " in
                *' --network none '*)
                    case " $* " in *":/wheels:ro "*) ;; *) exit 23 ;; esac
                    for required in --no-index --require-hashes \
                        'verify_adaptive.py verify_parallel.py verify_pgm.py verify_marginal.py'; do
                        case "$*" in *"$required"*) ;; *) exit 23 ;; esac
                    done
                    printf 'offline\n' >> "$TRACE" ;;
                *)
                    for arg in download --require-hashes requirements.txt; do
                        require_argument "$arg" "$@"
                    done
                    printf 'download\n' >> "$TRACE" ;;
            esac ;;
        *) exit 24 ;;
    esac
    [ "$(wc -l < "$TRACE")" -ne "$FAIL_AT" ] || exit 19
    exit 0
fi

replay=$PWD/docs/project/native-three-query/replay.sh
stage=$(mktemp -d)
trap 'rm -rf -- "$stage"' EXIT
mkdir -p "$stage/bin" "$stage/.chrono-harness/ci" "$stage/docs/project/native-three-query"
cp "$0" "$stage/bin/docker"
chmod +x "$stage/bin/docker"
cd "$stage"
PATH=$stage/bin:$PATH
TRACE=$stage/calls
PROOF_IMAGE=example.invalid/book@sha256:0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef
export PATH TRACE PROOF_IMAGE
for image in example.invalid/book:latest "$PROOF_IMAGE"; do
    printf '%s\n' "$image" > .chrono-harness/ci/book-runtime-image
    for mode in prepare verify unknown; do
        for FAIL_AT in 0 1 2; do
            export FAIL_AT
            : > "$TRACE"
            status=0
            sh "$replay" "$mode" > "$stage/out" 2>&1 || status=$?
            if [ "$image" != "$PROOF_IMAGE" ] || [ "$mode" = unknown ]; then
                expected=2
            elif [ "$FAIL_AT" != 0 ]; then
                expected=19
            else
                expected=0
            fi
            if [ "$status" != "$expected" ]; then
                cat "$stage/out" >&2
                echo "$image $mode $FAIL_AT returned $status, expected $expected" >&2
                exit 1
            fi
            # Empty slots describe stages that did not execute.
            set -- $(cat "$TRACE") none none
            printf '%s %s\n' "$1" "$2"
        done
    done
done
