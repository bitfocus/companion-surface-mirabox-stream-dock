import type { StreamDockModelDefinition } from './list.js'
import { N4_1234Definition } from './N4-1234.js'

export const Mirabox_N4_ProDefinition: StreamDockModelDefinition = {
	...N4_1234Definition,
	productName: 'Mirabox Stream Dock N4 Pro',
	usbIds: [
		{
			vendorId: 0x5548,
			// 0x1008: China-market N4 Pro (firmware "V4.N4 Pro.02.010"), seen 2026-11-07
			productIds: [0x1021, 0x1008],
		},
	],
	ledArrayLength: 12,
	outputs: [
		...N4_1234Definition.outputs,
		{ type: 'led', id: 0, row: 3, column: 0, name: 'Rotary encoder LED 1' },
		{ type: 'led', id: 1, row: 3, column: 1, name: 'Rotary encoder LED 2' },
		{ type: 'led', id: 2, row: 3, column: 2, name: 'Rotary encoder LED 3' },
		{ type: 'led', id: 3, row: 3, column: 3, name: 'Rotary encoder LED 4' },
	],
}
