// EXAMPLE SOURCE, for reading only. This is the film code of one finished Wrapped.
// It does not run here (its art and audio are not included) and it is not a template:
// the scenes, timing, colours and character belong to one person. Read it for technique.

import React from 'react';
import {Audio, Sequence, staticFile} from 'remotion';

// Cue sheet: [frame, sound, volume]
const disc = (i: number): [number, string, number] => [250 + i * 7, 'pop', 0.16];
const CUES: [number, string, number][] = [
	[0, 'brush', 0.4], [20, 'brush', 0.3], [36, 'brush', 0.3],
	[34, 'pop', 0.3], [44, 'pop', 0.3], [54, 'pop', 0.3], [64, 'pop', 0.3],
	[216, 'brush', 0.28], [232, 'brush', 0.28],
	...[0, 1, 2, 3, 4, 5, 6, 7].map(disc),
	[308, 'pop', 0.26], [360, 'pop', 0.22], [378, 'pop', 0.26], [386, 'pop', 0.24],
	[434, 'brush', 0.45], [480, 'brush', 0.35], [494, 'brush', 0.26],
	[512, 'pop', 0.26], [532, 'pop', 0.26], [540, 'pop', 0.24], [548, 'pop', 0.24], [556, 'pop', 0.24],
	[572, 'pour', 0.5],
	[704, 'pop', 0.26], [730, 'brush', 0.4], [734, 'brush', 0.26], [754, 'brush', 0.26], [766, 'pop', 0.24], [800, 'pop', 0.26], [802, 'pop', 0.22],
	[866, 'brush', 0.35], [898, 'pencil', 0.5],
	[1010, 'pop', 0.26], [1036, 'pop', 0.22], [1042, 'pop', 0.22], [1048, 'pop', 0.22], [1054, 'pop', 0.22], [1060, 'pop', 0.22],
	[1072, 'brush', 0.32], [1142, 'pop', 0.3],
];

export const Sound: React.FC = () => (
	<>
		<Audio src={staticFile('audio/music.mp3')} volume={0.85} />
		{CUES.map(([from, n, v], i) => (
			<Sequence key={i} from={from} layout="none">
				<Audio src={staticFile(`audio/${n}.mp3`)} volume={v} />
			</Sequence>
		))}
	</>
);
