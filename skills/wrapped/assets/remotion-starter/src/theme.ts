// Everything that belongs to one person's Wrapped lives here and in Film.tsx.
// The values below are placeholders. Replace them with the approved look.
export const theme = {
	width: 1080,
	height: 1920,
	fps: 30,
	colors: {
		paper: '#F4F4F2', // the film's background
		ink: '#1C1C1C',
		a: '#6B6B6B',
		b: '#B5B5B5',
	},
	font: 'system-ui, sans-serif',
	music: null as string | null, // a file name in public/audio, for example 'music.mp3'
	musicVolume: 0.85,
	rough: 0, // how much drawn lines wobble. 0 gives clean vector lines; about 10 looks painted
	boil: 0, // jitter in pixels for hand-made art. 0 turns it off; 1 to 2 is subtle
	boilEvery: 4, // the jitter changes every this many frames
};
