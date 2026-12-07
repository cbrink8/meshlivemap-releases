<p align="center">
  <img src="assets/icon.png" width="110" alt="Mesh Live Map logo">
</p>

<h1 align="center">Mesh Live Map</h1>

<p align="center">
  <b>A live map, messaging and team-safety app for Meshtastic radios.</b><br>
  Built for the Corry, Pennsylvania mesh. Works with no internet and no cell service.
</p>

<p align="center">
  <a href="https://github.com/cbrink8/meshlivemap-releases/releases/latest"><img alt="Latest version" src="https://img.shields.io/github/v/release/cbrink8/meshlivemap-releases?label=latest%20version&color=1a73e8"></a>
  <img alt="Windows 10 and 11" src="https://img.shields.io/badge/Windows-10%20%7C%2011-0078d4">
  <img alt="Android 8 and newer" src="https://img.shields.io/badge/Android-8%2B-3ddc84">
  <img alt="Works offline" src="https://img.shields.io/badge/works-offline-555">
</p>

<p align="center">
  <a href="https://github.com/cbrink8/meshlivemap-releases/releases/latest/download/MeshLiveMap-Setup.exe"><b>⬇ Download for Windows</b></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/cbrink8/meshlivemap-releases/releases/latest/download/MeshLiveMap-Android.apk"><b>⬇ Download for Android</b></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/cbrink8/meshlivemap-releases/releases/latest/download/Fire-Department-Quick-Guide.pdf"><b>📄 Fire Department Quick Guide</b></a>
</p>

<p align="center">
  <img src="assets/screenshot-desktop.png" width="900" alt="Mesh Live Map on Windows: the map of radios around Corry with lines showing how each message traveled, and the public chat beside it">
</p>

---

## What it does

Mesh Live Map connects to your Meshtastic radio and shows the whole mesh around you on a map: who's on, where they are, how well you hear them and what they're saying. Everything goes through the radios, so it keeps working in a power or internet outage.

| | |
|---|---|
| 🗺️ **Live map** | Every radio your mesh can hear, with signal strength, battery and the path each message took. A built-in map of the Corry area shows even with no internet. |
| 💬 **Messaging** | Public chat, private channels and direct messages. Talk instead of typing with 🎤, and have messages read aloud with 🔊. |
| 🆘 **SOS** | One button sends an emergency alert with your position. Everyone on the channel gets a repeating alarm until someone responds. |
| 📟 **Team tools** | Team status, timed check-ins with missed-check-in alarms, roll call, shared map pins and a printable incident log. |
| 📶 **Coverage and replay** | See where the mesh reaches, and replay the last week of activity on the map. |
| 📡 **Radio reach** | Tap any hilltop, roof or radio to see where a radio there could be heard over the hills. A quick way to choose where the next router goes. |
| ⛰️ **Line of sight** | Check whether hills block the signal between two points before you put up an antenna. |
| 🌦️ **Weather** | Moving weather radar and National Weather Service warnings for your area. A Windows PC can also send warnings over the mesh to friends without internet or cell service. |
| 📺 **Command post** | A full-screen station view for a TV: incident mode with a running clock and timed PAR roll calls, and a card for each crew member that turns red when someone goes quiet. Plus a view-only map for other screens in the house. |
| 👋 **Easy setup** | A brand-new radio is set up by typing your name. A large-text "Big & simple" mode is one tap away. |

<table>
  <tr>
    <td align="center" width="32%"><img src="assets/screenshot-phone.png" alt="Mesh Live Map on an Android phone"><br><sub><b>Android</b>, connected to the radio by Bluetooth</sub></td>
    <td align="center"><img src="assets/screenshot-command-post.png" alt="The command post screen: an incident clock with PAR roll call results and a card for each crew member beside the map"><br><sub><b>Command post</b>: incident clock, PAR roll calls and crew cards on a station TV</sub></td>
  </tr>
</table>

<p align="center"><sub>Screenshots show a made-up demo mesh. The names and positions are not real radios.</sub></p>

## Getting started

**1. Get a Meshtastic radio.** Screw the antenna on before powering it up.

**2. Install the app.**

| | Windows PC | Android phone |
|---|---|---|
| **Download** | [`MeshLiveMap-Setup.exe`](https://github.com/cbrink8/meshlivemap-releases/releases/latest/download/MeshLiveMap-Setup.exe) | [`MeshLiveMap-Android.apk`](https://github.com/cbrink8/meshlivemap-releases/releases/latest/download/MeshLiveMap-Android.apk) |
| **Connects by** | USB cable or Wi-Fi | Bluetooth |
| **Install** | Run the file and click **Next**. If Windows says *"Windows protected your PC"*, click **More info**, then **Run anyway**. | Open the file and tap **Install**. You may need to allow installs from your browser or Files app. |

**3. Plug in or pair your radio.** If it's brand new, the app asks for your name and sets it up for the Corry mesh.

The full instructions are in [`READ-ME-FIRST.txt`](https://github.com/cbrink8/meshlivemap-releases/releases/latest/download/READ-ME-FIRST.txt). Both apps, the instructions and the quick guide are also in one [`MeshLiveMap.zip`](https://github.com/cbrink8/meshlivemap-releases/releases/latest/download/MeshLiveMap.zip).

## Updates

Once installed, the app checks this page for new versions and shows a blue **"ready"** bar when one is out. Your messages and settings are kept. You can also check any time from **About → Check for updates**. See the [release history](https://github.com/cbrink8/meshlivemap-releases/releases) for what changed in each version.

## For fire departments and first responders

The **[Fire Department Quick Guide](https://github.com/cbrink8/meshlivemap-releases/releases/latest/download/Fire-Department-Quick-Guide.pdf)** is a 4-page printable PDF covering SOS, team status, check-ins, roll call, map pins, US National Grid positions, the incident log and the station's incident mode, plus cut-out pocket cards.

> [!IMPORTANT]
> Mesh Live Map is a **backup and coordination tool**. It does not replace 911, dispatch or official emergency radios. Messages over the mesh can be delayed or lost.

## Need help?

In the app, press **About → 📨 Problem report** and send the report to Chuck. It includes the app and radio details needed to sort out a problem, but not your messages, channel keys or locations.

## Privacy

- The app talks to your own radio. It has no accounts, no ads and no tracking.
- Private channel messages are encrypted by the radios, and channel keys stay on your devices.
- The app itself only goes online for map pictures, weather (radar from Iowa State University and warnings from the National Weather Service, which is told only your area, rounded to about half a mile) and the update check on this page. Voice typing (🎤) uses your phone's or web browser's own speech service.

---

<p align="center">
  <sub>A Chuck's Place project · Corry, PA<br>
  Not affiliated with or endorsed by the Meshtastic project. Meshtastic® is a registered trademark of Meshtastic LLC.<br>
  Map data © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors · Built-in map from <a href="https://protomaps.com">Protomaps</a> · Elevation from <a href="https://github.com/tilezen/joerd/blob/master/docs/attribution.md">Mapzen Terrain Tiles</a><br>
  Radar from the <a href="https://mesonet.agron.iastate.edu/">Iowa Environmental Mesonet</a> · Warnings from the <a href="https://www.weather.gov/">National Weather Service</a></sub>
</p>
