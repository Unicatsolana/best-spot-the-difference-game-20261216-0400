// The four scenes and their difference lists. Coordinates are in the
// 600x450 picture space both panels share; `r` is the click radius.
// Every difference is sized to be fair: the smallest target is a
// missing duck or pearl, never a single pixel.

import { paintAlpine } from './paint-alpine.js';
import { paintGlasshouse } from './paint-glasshouse.js';
import { paintObservatory } from './paint-observatory.js';
import { paintReef } from './paint-reef.js';

export const SCENES = [
  {
    id: 'alpine',
    name: 'Alpine Lake Dawn',
    tagline: 'The sun came up twice. One of them is wrong.',
    seconds: 120,
    paint: paintAlpine,
    diffs: [
      { id: 'sun', x: 492, y: 74, r: 42, label: 'the sun is a crescent moon' },
      { id: 'window', x: 128, y: 238, r: 30, label: 'the cabin window went dark' },
      { id: 'smoke', x: 152, y: 146, r: 34, label: 'the chimney smoke vanished' },
      { id: 'flag', x: 402, y: 290, r: 28, label: 'the boat flag changed colour' },
      { id: 'duck', x: 340, y: 398, r: 28, label: 'one duck swam away' },
      { id: 'snowcap', x: 330, y: 100, r: 38, label: 'the snowcap melted smaller' },
      { id: 'lantern', x: 300, y: 316, r: 28, label: 'the dock lantern is unlit' },
      { id: 'pine', x: 548, y: 250, r: 38, label: 'a pine tree is missing' },
    ],
  },
  {
    id: 'glasshouse',
    name: 'The Glasshouse',
    tagline: 'Everything grows here, including the lies.',
    seconds: 150,
    paint: paintGlasshouse,
    diffs: [
      { id: 'butterfly', x: 210, y: 140, r: 28, label: 'the butterfly changed colour' },
      { id: 'cat', x: 110, y: 350, r: 34, label: 'the cat woke up' },
      { id: 'flowers', x: 205, y: 388, r: 30, label: 'the pot of flowers changed colour' },
      { id: 'jar', x: 478, y: 168, r: 28, label: 'a jar left the shelf' },
      { id: 'fountain', x: 352, y: 272, r: 30, label: 'one fountain arc dried up' },
      { id: 'bulb', x: 300, y: 64, r: 26, label: 'a string-light bulb went out' },
      { id: 'can', x: 452, y: 392, r: 30, label: 'the watering can changed colour' },
      { id: 'hangpot', x: 420, y: 96, r: 30, label: 'the hanging pot changed colour' },
      { id: 'monstera', x: 66, y: 214, r: 32, label: 'a monstera leaf is missing' },
      { id: 'butterfly2', x: 502, y: 118, r: 26, label: 'the second butterfly left' },
    ],
  },
  {
    id: 'observatory',
    name: 'Night Observatory',
    tagline: 'The astronomer swears the sky moved.',
    seconds: 180,
    paint: paintObservatory,
    diffs: [
      { id: 'moon', x: 96, y: 78, r: 38, label: 'the moon lost a bite' },
      { id: 'comet', x: 430, y: 70, r: 36, label: 'the comet vanished' },
      { id: 'constellation', x: 300, y: 92, r: 30, label: 'a constellation star went out' },
      { id: 'owl', x: 92, y: 238, r: 30, label: 'the owl closed its eyes' },
      { id: 'dome', x: 300, y: 212, r: 32, label: 'the dome slit closed' },
      { id: 'telescope', x: 358, y: 164, r: 30, label: 'the telescope swung lower' },
      { id: 'window', x: 266, y: 294, r: 28, label: 'the observatory window went dark' },
      { id: 'lantern', x: 420, y: 390, r: 28, label: 'a path lantern is missing' },
      { id: 'signpost', x: 492, y: 350, r: 30, label: 'the signpost points the other way' },
      { id: 'fireflies', x: 472, y: 268, r: 30, label: 'the fireflies scattered' },
      { id: 'pine', x: 548, y: 296, r: 36, label: 'a pine tree is missing' },
      { id: 'bigstar', x: 522, y: 148, r: 28, label: 'the bright star changed colour' },
    ],
  },
  {
    id: 'reef',
    name: 'Coral Reef',
    tagline: 'Even the turtle is pretending nothing changed.',
    seconds: 210,
    paint: paintReef,
    diffs: [
      { id: 'turtle', x: 150, y: 120, r: 36, label: 'the turtle lost a shell spot' },
      { id: 'jelly', x: 480, y: 110, r: 34, label: 'the jellyfish changed colour' },
      { id: 'schoolfish', x: 338, y: 168, r: 28, label: 'one fish left the school' },
      { id: 'clown', x: 96, y: 356, r: 28, label: 'the clownfish lost a stripe' },
      { id: 'pearl', x: 250, y: 398, r: 28, label: 'the pearl is gone from the clam' },
      { id: 'chest', x: 430, y: 382, r: 34, label: 'the treasure chest slammed shut' },
      { id: 'anchor', x: 528, y: 330, r: 32, label: 'the anchor tilted over' },
      { id: 'starfish', x: 160, y: 414, r: 28, label: 'the starfish changed colour' },
      { id: 'crab', x: 340, y: 420, r: 28, label: 'the crab scuttled off' },
      { id: 'coral', x: 540, y: 220, r: 32, label: 'the stag coral changed colour' },
      { id: 'seaweed', x: 52, y: 300, r: 30, label: 'the seaweed grew shorter' },
      { id: 'bubbles', x: 392, y: 250, r: 28, label: 'the bubble column stopped' },
      { id: 'seahorse', x: 210, y: 250, r: 28, label: 'the seahorse changed colour' },
      { id: 'rayfish', x: 120, y: 212, r: 26, label: 'the little yellow fish left' },
    ],
  },
];
