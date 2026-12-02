# D3 Code

D3 Code is an unofficial fork of [T3 Code](https://github.com/pingdotgg/t3code). It runs coding agents from a desktop or web app, with an Android client that pairs with a running environment.

The fork removes first-party product analytics, remote crash reporting, and trace export. It also removes the bundled Cursor SDK's usage-event sender and disables Clerk SDK telemetry. Agent providers and explicitly configured integrations still contact their own services.

## Install and connect

- macOS arm64: run `brew install --cask dictcp/tap/d3-code` or extract the ZIP and move **D3 Code.app** to Applications.
- Android arm64: install the APK from [D3 Code releases](https://github.com/dictcp/d3-code/releases/latest). In D3 Code, add an environment using a pairing URL from the desktop or from `d3 pair`.
- To install the `d3` command, open **Settings → About** in the desktop app. D3 Code uses `~/.d3` for its server state. Set `D3CODE_HOME` to use a different directory.

Update macOS through the Homebrew tap and Android through **Settings → About → Download updates**. The app bundles its model catalog and Android JavaScript. The APK and macOS app use the identifier `io.github.dictcp.d3code`.

## Build from source

Use the Node.js and pnpm versions pinned in [package.json](package.json).

```sh
pnpm install --frozen-lockfile
pnpm exec vp run build:desktop:bundle
```

On an Apple Silicon Mac with Xcode and Rust installed, run `pnpm exec vp run dist:desktop:dmg:arm64` to package the desktop app. See the [upstream release instructions](https://github.com/pingdotgg/t3code/blob/main/docs/operations/03_release.md) for the native build requirements.

For a local Android release build, set up Java and the Android SDK, prebuild the native project, then assemble the APK. Use a dedicated release signing key when distributing the APK.

```sh
cd apps/mobile
EXPO_NO_TELEMETRY=1 APP_VARIANT=production pnpm exec expo prebuild --platform android --no-install
cd android
EXPO_NO_TELEMETRY=1 APP_VARIANT=production ./gradlew assembleRelease -PreactNativeArchitectures=arm64-v8a
```

## Source and license

The source is available under the [MIT License](LICENSE). The [M3 Code analytics removal](https://github.com/MiaAI-Lab/m3code/commit/b669527fef424bf69b7faf2be1d534a657e4463c) was used as a reference.

## Build host operations

- 2026-12-02. Installed the pinned Node runtime with `mise install node@26.13.1`. Installed Android NDK 27.1 and Build Tools 37 into the user SDK with `sdkmanager --install 'ndk;27.1.12297006'` and `sdkmanager --install 'build-tools;37.0.0'`. All installs succeeded without sudo.
