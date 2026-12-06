use vstd::prelude::*;

verus! {

#[derive(Debug, PartialEq, Eq)]
enum Call { None, Pull, Inspect, Download, Offline }

// A receipt is the ordered pair of Docker calls observed at the shell boundary.
// An invalid image or mode has no call. A failed first call precludes the second.
fn calls(image_bound: bool, verify: bool, mode_known: bool, first_ok: bool)
    -> (result: (Call, Call))
    ensures
        (result.0 is None) == (!image_bound || !mode_known),
        (result.0 is Download) == (image_bound && mode_known && verify),
        (result.0 is Pull) == (image_bound && mode_known && !verify),
        (result.1 is None) == (!image_bound || !mode_known || !first_ok),
        (result.1 is Offline) == (image_bound && mode_known && verify && first_ok),
        (result.1 is Inspect) == (image_bound && mode_known && !verify && first_ok),
{
    if !image_bound || !mode_known { (Call::None, Call::None) }
    else if verify { (Call::Download, if first_ok { Call::Offline } else { Call::None }) }
    else { (Call::Pull, if first_ok { Call::Inspect } else { Call::None }) }
}
}

#[verifier::external]
fn main() {
    use std::{fs, process::Command};
    let root = "docs/project/native-three-query";
    for (file, compiled) in [
        ("replay.sh", include_bytes!("replay.sh").as_slice()),
        ("observe_replay.sh", include_bytes!("observe_replay.sh").as_slice()),
    ] {
        assert_eq!(fs::read(format!("{root}/{file}")).unwrap(), compiled, "{file}");
    }
    let observations = Command::new("sh").arg(format!("{root}/observe_replay.sh"))
        .output().expect("observe replay with a mock container engine");
    assert!(observations.status.success(), "{}", String::from_utf8_lossy(&observations.stderr));
    let mut expected = Vec::new();
    for image_bound in [false, true] {
        for mode in ["prepare", "verify", "unknown"] {
            for fail_at in 0..=2 {
                let (first, second) = calls(image_bound, mode == "verify", mode != "unknown", fail_at != 1);
                expected.push(format!("{first:?} {second:?}").to_ascii_lowercase());
            }
        }
    }
    assert_eq!(String::from_utf8(observations.stdout).unwrap().lines().collect::<Vec<_>>(), expected);
}
