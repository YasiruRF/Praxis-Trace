# 01 · Product Overview

| | |
| --- | --- |
| **Product** | Praxis Trace |
| **Organization** | Praxis (`praxiscompetitive.site`) |
| **Version** | v0.1.0, initial open-source MVP |
| **License** | MIT |

## One-line pitch

A zero-install, browser-based serial frame and protocol timing inspector that turns raw UART/ASCII/Hex telemetry logs into an interactive, inspectable visual timeline.

## Problem

Embedded and robotics developers debug microcontroller output by staring at unaligned terminal text or raw hex dumps. Spotting a dropped byte, wrong delimiter, frame length mismatch or timestamp gap by eye wastes hours.

## Target users

- Embedded systems students
- Firmware engineers
- Robotics builders
- Open-source hardware contributors

## In scope for v0.1

Paste or upload a log → parse into frames → flag anomalies → browse a timeline → inspect bytes and bits → save parsing profiles. Full detail: [04-requirements.md](04-requirements.md).

## Explicitly out of scope for v0.1

- Live serial capture (Web Serial): v0.2
- Protocol decoders and checksums (NMEA, MAVLink, Modbus, CRC): v0.3
- Export and sharing: v0.4
- Saving raw logs to `localStorage` (only **profiles** are saved; logs can be several MB and would hit the ~5 MB quota)
- Logs larger than **10,000 frames** (parsing stops at the limit with a notice)
