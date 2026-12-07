import type { LookCloserEntry } from '@/data/vietnam/lookCloser';

// Positions are percentages from the top left of the image. Facts must match
// the image registry caption or the chapter's sources.
export const LOOK_CLOSER: Record<string, LookCloserEntry> = {
  'barker-address-book-1972': {
    prompt: 'Read the page the way the FBI did. Tap a number.',
    spots: [
      {
        x: 58,
        y: 29,
        label: 'HH',
        text: 'The initials HH stand for Howard Hunt, a consultant who worked at the White House.',
      },
      {
        x: 58,
        y: 34,
        label: 'WH',
        text: 'WH marks a White House phone number. Once the FBI confirmed it, the break-in was tied to the White House.',
      },
      {
        x: 85,
        y: 94,
        label: 'The date',
        text: 'Someone wrote 6-17-72 at the bottom of the page, the date of the arrests.',
      },
    ],
  },
  'guard-log-1972': {
    prompt: 'Read the guard’s log for the night of the break-in. Tap a number.',
    spots: [
      {
        x: 85,
        y: 13,
        label: 'The sixth floor',
        text: 'The entry for June 16 mentions the Democratic committee door on the 6th floor.',
      },
      {
        x: 10,
        y: 80,
        label: '1:47 a.m.',
        text: 'The two columns record when the guard left on a round and when he returned. The entry beside 1:47 a.m. is the call to the police.',
      },
      {
        x: 65,
        y: 82,
        label: 'Tape on the doors',
        text: 'The guard wrote that he found tape on the doors and called the police to make an inspection.',
      },
    ],
  },
};
