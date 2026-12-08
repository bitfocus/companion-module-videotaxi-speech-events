export function UpdateVariableDefinitions(self) {
	self.setVariableDefinitions({
		sending: { name: 'Currently sending (true/false)' },
		status: { name: 'Status (idle/connecting/sending/error/disconnected)' },
		error: { name: 'Error text' },
		language: { name: 'Input language (code)' },
		session: { name: 'Session ID' },
		session_name: { name: 'Session name (delivery)' },
		level: { name: 'Audio level (0–100)' },
		zoom: { name: 'Browser zoom (factor)' },
		connected: { name: 'Extension connected (true/false)' },
		viewer_language: { name: 'Fullscreen display language (code, "" = source language)' },
		direction: { name: 'Fullscreen text direction (btt/ttb)' },
		voiceover: { name: 'Fullscreen: audio translation (true/false)' },
		original: { name: 'Fullscreen: source language (true/false)' },
		qr: { name: 'Fullscreen: QR code (true/false)' },
		info: { name: 'Fullscreen: event info link (true/false)' },
		display: { name: 'Fullscreen monitor (ID)' },
		display_name: { name: 'Fullscreen monitor (name)' },
		fullscreen: { name: 'Transcript fullscreen open (true/false)' },
		output_enabled: { name: 'Output to vMix/OBS enabled (true/false)' },
		output_running: { name: 'Output to vMix/OBS running (true/false)' },
		output_ok: { name: 'Output to vMix/OBS: all targets reachable (true/false)' },
		output_target: { name: 'Output target (vmix/obs/obsov)' },
		session_open: { name: 'VIDEO.TAXI session open: started, not yet ended (true/false)' },
		session_duration: {
			name: 'Session duration H:MM:SS since the first start, pauses included ("" = no open session)',
		},
	})
	self.publish()
}
