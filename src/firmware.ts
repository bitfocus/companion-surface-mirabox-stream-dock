import { HIDAsync } from 'node-hid'

export async function getFirmwareVersion(devicePath: string): Promise<string | undefined> {
	const device = await HIDAsync.open(devicePath)
	try {
		// The report contains a 512-byte payload plus the report ID byte.
		const report = await device.getInputReport(0, 513)
		const data = report.subarray(1)
		const start = data.findIndex((byte) => byte !== 0)
		if (start < 0) return undefined
		const end = data.indexOf(0, start)
		return data.toString('utf8', start, end < 0 ? data.length : end).trim() || undefined
	} finally {
		await device.close()
	}
}
