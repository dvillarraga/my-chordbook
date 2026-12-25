import { matchRoutes } from 'react-router-dom';
import { expect, it } from 'vitest';
import { getDemoBand, songsCrud } from './demoStore';

it('keeps repository song IDs intact when React Router opens a song', () => {
  const songs = songsCrud.list(getDemoBand().id);
  for (const song of songs) {
    const matches = matchRoutes([{ path: '/songs/:id' }], '/songs/' + song.id);
    expect(matches?.[0].params.id).toBe(song.id);
  }
});
