## VIDEO.TAXI SPEECH EVENTS

Companion module for the Chrome extension **"VIDEO.TAXI - SPEECH EVENTS Controller"**. The module hosts a local WebSocket server; the extension connects to it, sends audio to a VIDEO.TAXI Speech session and shows the live transcript in fullscreen.

### Setup

1. Add this **VIDEO.TAXI Speech** connection. Keep **WebSocket IP** `127.0.0.1` and **Port** `8465` (default).
2. In the Chrome extension options, open the card **"Companion / Stream Deck"**, enable it and set the address `ws://127.0.0.1:8465`.
3. The connection turns **green ("OK")** once the extension connects.

### Features

- **Actions:** start/stop sending, start/stop toggle, next/previous input language, direct language choice, session selection and cycling, fullscreen open/close/toggle, monitor selection and cycling, browser zoom, output to vMix/OBS on/off and clear captions (extension 1.13 or newer), end session (closes the VIDEO.TAXI session for good, like "Sitzung beenden" there; extension 1.15 or newer), and the fullscreen viewer options (audio translation, original language, QR code, event info link, text direction) per session.
- **Feedbacks** for every state (sending, error, connection, language, session, viewer options, monitor, fullscreen open, output to vMix/OBS enabled/running/target not reachable).
- **Variables** such as `sending`, `language`, `session_name`, `zoom`, `display_name`, `fullscreen`, `output_enabled`, `output_running`, `output_ok`, `output_target`, `session_open`, `session_duration` (H:MM:SS since the first start of the VIDEO.TAXI session, pauses included).
- **Presets** for the common buttons. The "End session" preset only fires after holding the button for 2 seconds.

Preset button texts reference the connection's own label, so they keep working after you rename the connection.
