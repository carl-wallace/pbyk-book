# Release Notes

## v0.4.4

* Release builds include the `legacy_p12` feature, so PKCS #12 files that use legacy encryption (RC2, 3DES, SHA-1) can still be installed
* Release builds are made only from a commit that passed CI. BUILT-SHA256SUMS lists the archives as built from the tag, before the macOS and Windows binaries were signed (see [Release builds](4_miscellaneous.md#release-builds))
* Dependency updates, including fixes for `cargo audit` findings

## v0.4.3

* First release built, signed and published by CI, for Linux (x86_64), macOS (universal) and Windows (x86_64), in a production build (NIPR) and a test build (development and NIPR O&M). See [Release builds](4_miscellaneous.md#release-builds)
* The macOS binary is a notarized app bundle; the macOS and Windows binaries are signed
* GUI support on Linux
* Production builds no longer include the development environment
* The CA certificate returned by GetCACert is validated against the target environment, and each issued certificate's public key is checked against the request's
* A PUK must be ASCII, as a PIN already had to be (reset in the GUI and on the command line)
* Generating a 4096-bit RSA key is retried, as it sporadically caused enrollment to fail
* A failure to write a key or certificate to a slot now fails the operation
* `--list-vscs` shows each VSC's serial number as presented to the portal
* Support for legacy PKCS #12 encryption moved to the non-default `legacy_p12` feature (release builds turn it on from v0.4.4)
* CMS messages are built, verified and decrypted with the `certval-cms` crate, and signatures are verified with the platform's crypto provider
* PKI artifacts come from the `certval-stores` crates, in place of `pb_pki`
* Dependency updates, including Dioxus 0.7

## v0.4.2

* Fixed a GUI bug on the reset form where the YubiKey PUK input fields were bound to the PIN value
* Replaced the openssl-based PKCS #12 implementation with the pure-Rust `pkcs12_builder` crate, removing the native openssl build dependency
* Dependency updates

## v0.4.1

* Changes some language displayed to users when provisioning a YubiKey that has not been configured with the expected management key. 

## v0.4.0

* Adds support for YubiKeys that use AES management keys
* Adds support for larger RSA key sizes on YubiKeys that support larger RSA key sizes. For devices that support larger RSA key sizes, a 3072-bit RSA key is generated during pre-enrollment (instead of the default 2048-bit key). During enrollment and user key management, key sizes are dictated by the payloads supplied by the Purebred portal. If a device does not support a requested key size, a 2048-bit key is generated instead. Recovery operations that attempt to install an RSA key larger than the target YubiKey supports will fail.
* Removes prohibition on using "nipr" and "om_nipr" features
* Update Rust edition and version
* Align with pre-release versions of PKI-related crates, i.e., x509-cert, certval, etc.
* Use updated PKI artifacts from pb_pki
* Copy and paste functionality now works in GUI mode on macOS
* YubiKey reset capability is now available on macOS on x86_64 hardware

## v0.3.0

* Added support for VSCs

## v0.2.0

* Added GUI

## v0.1.0

* Command line only app release