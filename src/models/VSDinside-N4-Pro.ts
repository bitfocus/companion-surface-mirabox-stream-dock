import type { StreamDockModelDefinition } from './list.js'
import { N4_1234Definition } from './N4-1234.js'

// VSDinside's own N4 Pro, labelled "VSD N4 Pro" on the unit. Same hardware as
// the Mirabox Stream Dock N4 Pro already supported at 0x5548:0x1021, on a
// different product id; it reports as "HOTSPOTEKUSB HID DEMO", the same OEM
// chipset string as the VSDinside M18 at 0x5548:0x1000.
//
// 0x1023 is registered neither here nor in Mirabox's own device SDK. Verified
// against a physical unit on 2026-11-29: a single vendor HID interface at
// usagePage 0xffa0 on interface 0, so checkSupportsHidDevice's interface === 0
// requirement is satisfied.
//
// Every input function code was confirmed by pressing each control in turn and
// matches the N4 exactly: keys 0x01-0x0a, strip zones 0x40-0x43, horizontal
// swipes 0x38/0x39, and all four encoders including the non-sequential push
// codes 0x37, 0x35, 0x33, 0x36 with rotations 0xa0/0xa1, 0x50/0x51, 0x90/0x91
// and 0x70/0x71. An ordering that irregular matching by chance is implausible,
// so the N4 definition is inherited wholesale, exactly as Mirabox-N4-Pro does.
//
// Two capabilities this definition deliberately does not describe, because the
// module has no way to express them:
//   - Four RGB knob-ring LEDs. One SETLB carrying twelve bytes drives them,
//     LED n at payload offset n*3, confirmed on hardware; but ledArrayLength
//     does not exist in this version (see PR #74, which adds it for the
//     Mirabox N4 Pro and would drive these rings unchanged). Left undeclared,
//     the rings keep their own built-in effect, which is harmless.
//   - A surface-wide background image. BGPIC selector [2,0] at (2,2) 798x148
//     fills the entire touch strip as one unbroken rectangle on this deck,
//     unlike the plain N4 where no geometry or selector reaches it. A
//     SurfaceSchemaControlDefinition is one (row, column) plus a bitmap, with
//     no concept of an image behind the controls, so there is nowhere to put
//     it.
//
// Also verified: encoder pushes never send a release event on this firmware,
// matching the documented N4 Pro E behaviour. Anything relying on a knob
// press/release pair will not work here.
export const VSDinside_N4_ProDefinition: StreamDockModelDefinition = {
	...N4_1234Definition,
	productName: 'VSDinside Stream Dock N4 Pro',
	usbIds: [{ vendorId: 0x5548, productIds: [0x1023] }],
}
