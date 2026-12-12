// Edited less often than blog/summit posts, so this lives as a small data
// file rather than a content collection. Update the arrays below to change
// the Gear Lists page (/gear/guide).
//
// Each item is { qty, name } with an optional short `note`. Keep names to the
// gear type only (no brands).

export interface GearItem {
  qty: string;
  name: string;
  note?: string;
}

export interface GearTier {
  id: string;
  range: string;
  title: string;
  description: string;
  categories: {
    category: string;
    items: GearItem[];
  }[];
}

const i = (qty: string, name: string, note?: string): GearItem => ({ qty, name, note });

export const gearByElevation: GearTier[] = [
  {
    id: 'mt-washington',
    range: '6,288 ft · Winter · Lion Head Route',
    title: 'Mt. Washington List',
    description: 'Winter day push, C2C, no overnight.',
    categories: [
      { category: 'Head & face', items: [
        i('1', 'Warm hat'),
        i('1', 'Thin hat'),
        i('1', 'Buff'),
        i('1', 'Balaclava'),
        i('1', 'Ski goggles'),
        i('2', 'Headlamps', '+ spare batteries'),
        i('1', 'Sunscreen', 'SPF 70+, lotion not spray'),
        i('1', 'Chapstick'),
      ] },
      { category: 'Upper body', items: [
        i('1', 'Long baselayer'),
        i('1', 'Waffle top'),
        i('1', 'Down puffy'),
        i('1', 'Hardshell jacket', 'waterproof 3L'),
      ] },
      { category: 'Hands', items: [
        i('1 pair', 'Softshell gloves', 'waterproof'),
        i('1 pair', 'Liner gloves'),
      ] },
      { category: 'Lower body', items: [
        i('1', 'Long underwear bottoms', 'wool or synthetic'),
        i('1', 'Softshell pants', 'or fleece pants under a shell'),
        i('1', 'Hardshell pants', 'full-zip'),
        i('1', 'Duct tape', 'for crampon rips'),
        i('1 pair', 'Gaiters', 'optional'),
      ] },
      { category: 'Feet', items: [
        i('1 pair', 'Mountaineering boots', 'rentable'),
        i('1 pair', 'Midweight wool socks'),
        i('2 pairs', 'Heavyweight socks', '1 goes over your water bottle'),
      ] },
      { category: 'Climbing gear', items: [
        i('1', 'Ice axe', 'rentable'),
        i('1 pair', 'Crampons', 'rentable'),
        i('1 pair', 'Trekking poles', 'snow baskets, lever-lock'),
      ] },
      { category: 'Pack & water', items: [
        i('1', 'Pack', '45L'),
        i('1', 'Contractor bag', 'pack liner'),
        i('2', 'Wide-mouth water bottles', 'skinny mouths freeze'),
      ] },
      { category: 'Health & food', items: [
        i('1', 'First-aid kit'),
        i('1', 'Hand sanitizer'),
        i('—', 'Carbs'),
      ] },
    ],
  },
  {
    id: 'glaciated-peak',
    range: 'Mt. Baker · Hood · Rainier',
    title: 'Glaciated Peak List',
    description: "The gear I took for Baker and Hood. Not everything, but most. I'll add more as I think of it.",
    categories: [
      { category: 'Head & face', items: [
        i('1', 'Warm hat'),
        i('1', 'Glacier glasses', 'category 4'),
        i('1', 'Sun buff'),
        i('1', 'Baseball hat', 'non-cotton'),
        i('1', 'Balaclava'),
        i('1', 'Headlamp'),
        i('1', 'Sunscreen', 'SPF 50+'),
        i('1', 'Lip balm'),
      ] },
      { category: 'Upper body', items: [
        i('1', 'Long-sleeve baselayer'),
        i('1', 'Short-sleeve baselayer'),
        i('1', 'Waffle top'),
        i('1', 'Down puffy'),
        i('1', 'Softshell jacket'),
        i('1', 'Hardshell jacket'),
      ] },
      { category: 'Hands', items: [
        i('1 pair', 'Softshell gloves'),
        i('1 pair', 'Liner gloves'),
      ] },
      { category: 'Lower body', items: [
        i('1', 'Long underwear bottoms'),
        i('1', 'Approach shorts'),
        i('1', 'Softshell pants'),
        i('1', 'Hardshell pants', 'full side zips'),
        i('1 pair', 'Gaiters', 'waterproof'),
      ] },
      { category: 'Feet', items: [
        i('1 pair', 'Mountaineering boots'),
        i('2 pairs', 'Midweight socks'),
        i('1 pair', 'Heavyweight socks', 'for sleeping'),
      ] },
      { category: 'Sleeping', items: [
        i('1', 'Sleeping bag', '0°F'),
        i('1', 'Inflatable sleeping pad', '+ patch kit'),
      ] },
      { category: 'Pack & water', items: [
        i('1', 'Mountaineering pack', '65L'),
        i('1', 'Contractor bag', 'pack liner'),
        i('2', 'Wide-mouth water bottles', '1L'),
        i('1', 'Water treatment tablets'),
      ] },
      { category: 'Climbing gear', items: [
        i('1', 'Ice axe', '55–75 cm'),
        i('1 pair', 'Crampons', '12-point steel, anti-balling plates'),
        i('1', 'Helmet'),
        i('1', 'Alpine harness'),
        i('1 pair', 'Trekking poles', 'snow baskets'),
      ] },
      { category: 'Crevasse rescue', items: [
        i('2', 'Large pear-shaped locking carabiners'),
        i('2', 'Medium pear-shaped locking carabiners'),
        i('4', 'Wire-gate carabiners'),
        i('1', 'ATC'),
        i('1', 'Rescue pulley'),
        i('30 ft', 'Prusik cord', '6 mm'),
        i('1', 'Sling', '60 cm'),
        i('1', 'Sling', '120 cm'),
        i('1', 'Snow picket'),
        i('—', 'Optional', 'progress-capture pulley, mini ascender'),
      ] },
      { category: 'Health & camp', items: [
        i('—', 'WAG bags + wet wipes', '1 per 1–2 days'),
        i('1', 'First-aid kit'),
        i('1', 'Ear plugs', 'foam'),
        i('1', 'Hand sanitizer'),
        i('1', 'Power bank'),
        i('1', 'Ursack', 'keeps pikas and rodents out of your food'),
        i('1', 'Camera', 'optional'),
      ] },
    ],
  },
  {
    id: 'orizaba-east-face',
    range: '18,491 ft · Mexico · Nov 2026',
    title: 'Orizaba East Face List',
    description: 'What I brought to ATTEMPT the East Face. My partner had a lot of other gear as well, so this is not everything you would need.',
    categories: [
      { category: 'Head', items: [
        i('1', 'Heavy hat'),
        i('3', 'Thin hats'),
        i('1', 'Lightweight balaclava'),
        i('1', 'Heavyweight balaclava'),
        i('2', 'Buffs'),
        i('1', 'Glacier glasses'),
        i('1', 'Snow goggles'),
        i('2', 'Headlamps'),
      ] },
      { category: 'Hands', items: [
        i('1 pair', 'Heavyweight gloves'),
        i('1 pair', 'Liner gloves'),
        i('—', 'Plastic surgical gloves'),
      ] },
      { category: 'Torso', items: [
        i('1', 'Long-sleeve baselayer'),
        i('1', 'T-shirt'),
        i('1', 'Short-sleeve baselayer'),
        i('1', 'Sun hoodie'),
        i('1', 'Waffle top'),
        i('1', 'Softshell jacket'),
        i('1', 'Down hoodie', '650 fill'),
        i('1', 'Down parka', '800 fill'),
        i('1', 'Hardshell jacket'),
      ] },
      { category: 'Legs', items: [
        i('1', 'Long underwear bottoms'),
        i('1', 'Softshell pants'),
        i('1', 'Hardshell pants'),
        i('7', 'Underwear'),
      ] },
      { category: 'Feet', items: [
        i('1 pair', 'Trail runners'),
        i('1 pair', 'Mountaineering boots'),
        i('5 pairs', 'Wool socks', 'mix of weights'),
        i('1 pair', 'Heavyweight socks'),
        i('1 pair', 'Gaiters'),
      ] },
      { category: 'Technical', items: [
        i('1', 'Helmet'),
        i('1', 'Harness'),
        i('1 pair', 'Crampons'),
        i('2', 'Technical ice tools', 'hammer + adze'),
        i('1', 'Sling', '60 cm'),
        i('1', 'Sling', '120 cm'),
        i('2', 'Ice screws', '13 cm'),
        i('2', 'Ice screws', '17 cm'),
        i('6+', 'Alpine quickdraws'),
        i('6+', 'Locking carabiners'),
        i('6+', 'Wire-gate carabiners'),
        i('1', 'ATC'),
        i('2', 'Prusiks', '+ spare cord'),
        i('1 pair', 'Trekking poles'),
      ] },
      { category: 'Packs & sleep', items: [
        i('1', 'Mountaineering pack', '70L'),
        i('1', 'Sleeping bag', '0°F'),
        i('1', 'Inflatable sleeping pad'),
        i('1', 'Foam sleeping pad'),
        i('1', 'Emergency bivy'),
        i('1', 'Pillow'),
        i('3', 'Contractor bags'),
        i('—', 'Ziplock bags', 'gallon + small'),
      ] },
      { category: 'Electronics & nav', items: [
        i('1', 'Satellite communicator'),
        i('2', 'Power banks'),
        i('4', 'Charging cables'),
        i('1', 'Watch charger'),
      ] },
      { category: 'Health & hygiene', items: [
        i('1', 'First-aid kit'),
        i('1', 'Sunscreen', 'SPF 70'),
        i('3', 'Chapsticks'),
        i('—', 'Electrolyte packets'),
        i('—', 'Creatine', 'a few days'),
        i('1', 'Hand sanitizer'),
        i('—', 'Wipes + WAG bags'),
        i('1', 'Ear plugs'),
        i('1', 'Toothbrush + paste'),
      ] },
    ],
  },
];
