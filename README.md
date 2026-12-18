<p align="center">
  <img src="apps/renderer/src/renderer/src/assets/luna-logo.png" width="100" alt="Luna Launcher logo" />
</p>

<h1 align="center">Luna Launcher</h1>

<p align="center">An independent, open-source Minecraft: Java Edition launcher for Windows.</p>

## Project status

**Version 0.1.0 — early development.** The application has been compiled and opened successfully on Windows. The Luna server status panel has been tested against a local Minecraft server. Minecraft authentication and game launching are still being verified. Public installers are not yet available.

## Features

- Minecraft version selection and recommended versions for the community server.
- Game instance and Java management.
- Mod and modpack management, inherited from Refract MC.
- Minecraft account sign-in through the Microsoft OAuth device-code flow.
- A server status panel with player count and latency.
- A Russian-language interface and a custom Luna visual theme.

## Authentication and privacy

Luna uses its own Microsoft Entra application client ID. Microsoft account authentication takes place in the browser. The Microsoft password is not collected by Luna, and the launcher stores authorization tokens in the native Stronghold vault protected by the operating system's credential store.

The Microsoft, Xbox Live and Minecraft Services authorization chain is implemented, but Minecraft Services access is currently awaiting application approval. Luna does not claim that a Microsoft sign-in alone establishes Minecraft ownership. A successful Minecraft profile check is required for a verified Minecraft account.

Local offline profiles are available for compatible testing and do not establish Minecraft ownership or grant access to servers requiring verified accounts. The project does not send analytics to the upstream launcher, and upstream automatic updates are disabled.

## Build from source on Windows

Requirements:

- Node.js 24 LTS (a newer compatible version may work)
- pnpm 11
- Rust and Cargo
- Microsoft C++ Build Tools, MSVC and the Windows SDK
- Microsoft Edge WebView2

Clone this repository, then run `BUILD-WINDOWS.bat`. Select **1** to open the development window or **2** to attempt a Windows installer build. Use your own registered Microsoft application client ID if you are testing Microsoft sign-in. Never enter a client secret or a password into the build script.

For detailed Russian instructions, see [LUNA-README-RU.md](LUNA-README-RU.md).

The server address and recommended game versions are defined in `apps/renderer/src/renderer/src/lib/luna-server.ts`. The current default `localhost:25565` is suitable only for local testing.

## Origin and license

Luna Launcher is a modified version of [Refract MC](https://github.com/RefractMC/Refract_MC), based on upstream version 1.5.1. Original credit belongs to the Refract MC contributors. The source remains available under the [GNU General Public License v3.0](LICENSE).

The original Refract documentation is retained for attribution and reference in [README-REFRACT.md](README-REFRACT.md). Upstream documentation and historical assets do not necessarily describe current Luna services or release processes.

Luna Launcher is an unofficial community project and is not affiliated with Mojang Studios, Microsoft or the Refract MC maintainers. Minecraft is a trademark of its respective owner.
