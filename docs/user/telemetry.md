# Privacy and network connections

This fork removes product analytics, installation and analytics device identifiers, automatic crash reporting, connection tracing, OpenTelemetry export, and agent feedback uploads.

Local logs, startup crash details, process monitoring, and CPU/memory history support diagnostics on your devices. See [Diagnostics](./diagnostics.md).

Features you choose to use still contact their services. These include coding providers, authentication, update and model checks, Git hosting, and T3 Connect. Remote pairing and push notifications use account and device identifiers to authorize connections and address notifications.
