# Privacy and network connections

This fork removes product analytics, installation and analytics device identifiers, automatic crash reporting, connection tracing, OpenTelemetry export, and agent feedback uploads.

Local logs, startup crash details, process monitoring, and CPU/memory history support diagnostics on your devices. See [Diagnostics](./diagnostics.md).

Features you choose to use still contact their services. These include coding providers, authentication, update and model checks, Git hosting, and T3 Connect. Remote pairing and push notifications use account and device identifiers to authorize connections and address notifications.

The distributed Android app contains its JavaScript bundle and opens the D3 Code GitHub releases page only when you choose **Download updates**. The desktop release uses the Homebrew tap or a replacement build. The default model catalog is bundled with the server.

Cloud access and push notifications require an explicitly configured service. Some optional compatibility flows link to the upstream T3 service. A local or tailnet connection can pair directly with its configured server address. Android supports plain HTTP for local server connections.

See the [source license](../../LICENSE) and [security policy](../../SECURITY.md).
