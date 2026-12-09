import type { StreamDockModelDefinition } from './list.js'
import { MiraboxXLDefinition } from './Mirabox-XL.js'

// chipset (reports as "HOTSPOTEKUSB HID DEMO").
// mapping below is carried over from Mirabox-XL.
// Tested on real hardware.

export const VSDinside_XLDefinition: StreamDockModelDefinition = {
	...MiraboxXLDefinition,
	productName: 'VSDinside XL',
	usbIds: [
		{
			vendorId: 0x5548,
			productIds: [0x1034], // VSDinside XL PID 0x1034
		},
	],
}
