# 03 · Frame Contract

> The shared data shapes both developers code against. **Part A** is fixed. **Part B** is yours: answer every question **together** in Week 1, write the answers here, and get reviewer sign-off before building on them. After sign-off, changes go through a contract-change issue.

---

## Part A: Fixed shapes

### Parse config

```js
{
  mode: "ascii",            // "ascii" | "hex" | "timestamped"
  delimiter: {
    type: "newline",        // "newline" | "char" | "hex"
    char: ";",
    start: "AA 55",
    end: "0D 0A",
  },
  fieldSeparator: ",",
  timestampedPayload: "hex",  // "hex" | "ascii"
  expectedLength: { unit: "bytes", value: null },  // unit: "bytes" | "fields"; value: number | null
  spikeThresholdMs: 50,
}
```

### Frame object

```js
{
  id: 1,
  raw: "AA 55 04 10 2F 0D 0A",
  text: ".U../..",          // printable view of the bytes
  timestampMs: 1240,        // or null
  deltaMs: 15,              // or null
  direction: "RX",          // "RX" | "TX" | null
  bytes: [0xAA, 0x55, 0x04, 0x10, 0x2F, 0x0D, 0x0A],
  fields: null,             // string[] or null
  status: "ok",             // "ok" | "warning" | "error"
  flags: [],
}
```

**Hard rule:** no value is ever `undefined` or `NaN`. Missing values are `null`.

### Parse result

```js
{ frames: Frame[], notices: { code: string, message: string }[] }
```

### Flags

| Flag | Severity |
| --- | --- |
| `MALFORMED_TOKEN` | error |
| `MISSING_DELIMITER` | error |
| `LENGTH_MISMATCH` | warning |
| `TIMING_SPIKE` | warning |

**Status:** any error flag → `"error"`; else any warning → `"warning"`; else `"ok"`.

### Summary

```js
{ totalFrames, totalBytes, errorCount, warningCount, avgDeltaMs, maxDeltaMs }  // deltas: number | null
```

### Profile

```js
{ name: string, config: ParseConfig, updatedAt: number }
```

---

## Part B: Decisions you must make

Write a short answer **and the reason** under each one. "We didn't think about it" is not an answer: pick something and justify it.

### Tokenizing hex

1. Which hex input formats do you accept? (spaces, no spaces, `0x`, lowercase, commas …)
2. What happens to `AA 5`, `ZZ` or `0xG1`? Are those bytes kept, dropped, or something else?
3. Does a tab or a blank line inside a hex stream mean anything?

### Framing

4. Hex mode with start/end sequences: are the delimiter bytes part of `bytes`?
5. What happens to bytes before the first start sequence?
6. A new start sequence appears before the previous frame's end. What does each frame look like?
7. The input ends mid-frame. What then?
8. Blank or whitespace-only frames: emitted or dropped?
9. Which delimiter types make sense in which modes? What if the user picks a nonsense combination?

### Timestamps & timing

10. Which timestamp formats do you support? How do you convert them to `timestampMs`?
11. A line in timestamped mode has no valid timestamp. Is it a frame? What are its `deltaMs` and the next frame's?
12. What is `deltaMs` for the very first frame?
13. Negative delta (device clock reset): flag it, ignore it, or something else?
14. Is the spike check `>` or `>=` the threshold?

### Length

15. In ASCII mode, what counts as a "byte"? (Hint: what is `"é"` in bytes?)
16. Can a frame have both `LENGTH_MISMATCH` and `MALFORMED_TOKEN`? In what order are flags listed?

### Filtering & summary

17. Does search hide non-matching frames, highlight matches, or both?
18. Should `5504` match a frame containing `55 04`? Is search case-sensitive?
19. How is `avgDeltaMs` calculated when some deltas are `null`?

### Notices & limits

20. Which non-frame problems get a notice? List your notice codes.
21. v0.1 must stay usable with a 10,000-frame log. What happens above that?

### Storage

22. What `localStorage` key(s)? How will you handle a future v2 format?
23. Are profile names unique? Case-sensitive?
24. Stored data is corrupted (invalid JSON). What does the user see? Is the bad data lost?
25. `localStorage` is unavailable or full. What happens?
26. Does "Reset to defaults" reset the form, delete all profiles, or both?

### Your additions

27. List any other decision you hit while building, with your answer.

---

## Sign-off

- [ ] Developer 1: ____________ date ______
- [ ] Developer 2: ____________ date ______
- [ ] Reviewer: ____________ date ______
