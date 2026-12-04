import React from 'react';
import {Composition} from 'remotion';
import {Film, T} from './Film';
import {theme} from './theme';

// To make cards in another shape, add a second <Composition> with its own width,
// height and component, and lay the scenes out again for that size.
export const Root: React.FC = () => (
	<Composition id="Film" component={Film} width={theme.width} height={theme.height} fps={theme.fps} durationInFrames={T.end} />
);
