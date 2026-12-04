import React from 'react';
import {Audio, Sequence, staticFile} from 'remotion';
import {theme} from './theme';

// Cue sheet: [frame, file name in public/audio without ".mp3", volume 0..1].
// Put each sound on the frame of the action it belongs to, and keep it under the music.
//   [34, 'pop', 0.3],
//   [120, 'brush', 0.4],
export const CUES: [number, string, number][] = [];

export const Sound: React.FC = () => (
	<>
		{theme.music && <Audio src={staticFile(`audio/${theme.music}`)} volume={theme.musicVolume} />}
		{CUES.map(([from, name, volume], i) => (
			<Sequence key={i} from={from} layout="none">
				<Audio src={staticFile(`audio/${name}.mp3`)} volume={volume} />
			</Sequence>
		))}
	</>
);
