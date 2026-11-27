# 07 · Roadmap (v0.2+, senior Praxis engineers)

The v0.1 layers (pure parser ↔ app ↔ UI) are designed so these plug in without a rewrite.

| Version | Feature | Plugs in at |
| --- | --- | --- |
| **v0.2** | **Live hardware capture** via Web Serial (`navigator.serial`) from ESP32 / STM32 / Arduino | New `js/serial.js` feeds chunks into the existing `parseLog` pipeline. Needs an incremental parse API. |
| **v0.3** | **Protocol decoders & checksums**: NMEA-0183, MAVLink, Modbus RTU, CRC-8/CRC-16/XOR | Decoder plugins that add `frame.decoded` + new flags (e.g. `CHECKSUM_FAIL`). Contract bump. |
| **v0.4** | **Export & sharing**: JSON/CSV reports, URL-encoded snippets | Pure serializers on `frames[]`. No UI coupling. |

Known v0.1 limits to revisit: list them here at release time (frame cap, framing types not supported, etc.).
