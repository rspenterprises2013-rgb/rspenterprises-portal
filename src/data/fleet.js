// ---- Update every week -------------------------------------------------
// How many of each machine are free this week. Use null for "Ask for this week".
export const AVAILABLE_THIS_WEEK = {
  excavators: null, // out of 4
  tippers: null, // out of 8
  jcb: null, // out of 2
  tankers: null, // out of 5
  ambulances: null, // out of 3
};
export const UPDATED_ON = ''; // e.g. '3 Nov 2026'
// ------------------------------------------------------------------------

export const FLEET = [
  {
    key: 'excavators',
    img: 'fleet/excavator.jpg',
    alt: 'RSP excavator loading a tipper',
    name: 'Excavators',
    one: 'an excavator',
    total: 4,
  },
  {
    key: 'tippers',
    img: 'fleet/tipper.jpg',
    alt: 'RSP tipper with a covered load',
    name: 'Tippers',
    one: 'a tipper',
    total: 8,
  },
  {
    key: 'jcb',
    img: 'fleet/jcb.jpg',
    alt: 'JCB backhoe loader',
    name: 'Backhoe loaders (JCB)',
    one: 'a JCB backhoe loader',
    total: 2,
  },
  {
    key: 'tankers',
    img: 'fleet/tanker.jpg',
    alt: 'RSP water tanker',
    name: 'Water tankers',
    one: 'a water tanker',
    total: 5,
  },
  {
    key: 'ambulances',
    img: 'fleet/ambulance.jpg',
    alt: 'RSP ambulance van',
    name: 'Ambulances',
    one: 'an ambulance',
    total: 3,
  },
];
