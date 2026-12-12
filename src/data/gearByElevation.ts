// Edited less often than blog/summit posts, so this lives as a small data
// file rather than a content collection. Update the arrays below to change
// the Gear Lists page (/gear/guide).

export interface GearTier {
  id: string;
  range: string;
  title: string;
  description: string;
  categories: {
    category: string;
    items: string[];
  }[];
  // For tiers with no real-world experience to draw on yet — shown instead
  // of the category grid rather than guessing at a gear list.
  notesOnly?: string;
}

export const gearByElevation: GearTier[] = [
  {
    id: 'mt-washington',
    range: '6,288 ft · Winter · Lion Head Route',
    title: 'Mt. Washington List',
    description: "A winter day push. No glaciers and no overnight, so it's all about wind and cold. You'll have crampons on from trailhead to summit.",
    categories: [
      { category: 'Head & face', items: ['2x warm hats: 1 thick, 1 skull cap that fits under a helmet (no cotton)', '1x buff for wind and sun', '1x balaclava for when the wind gets out of control', '1x ski goggles', '2x headlamps + spare batteries (BD Astro 300)', 'SPF 70+ sunscreen (lotion, not spray)', '1x chapstick'] },
      { category: 'Upper body', items: ['1x baselayer top, wool or synthetic (know how you layer before you go)', '1x softshell jacket (OR Ferrosi)', '1x waterproof 3L hardshell for the summit and bad weather', '1x mid-weight down or synthetic jacket (I wore a 650 down)'] },
      { category: 'Hands', items: ['1 pair waterproof softshell gloves (Hestra or BD Guide)', "1 pair thin liner gloves (Arc'teryx Rho)"] },
      { category: 'Lower body', items: ['1x synthetic or wool long johns', '1x softshell pants, or thick fleece pants under a shell (OR Cirque II)', '1x cheap full-zip hardshell pants + duct tape (crampons will rip them)', '1 pair gaiters (optional, depends on snow)'] },
      { category: 'Feet', items: ['1 pair mountaineering boots (renting is fine for Washington)', '1 pair medium-weight wool socks (Darn Tough)', '2 pairs heavyweight socks (1 goes over your water bottle)'] },
      { category: 'Climbing gear', items: ['1x ice axe (renting is fine for Washington)', '1 pair crampons (rentable)', '1 pair trekking poles with snow baskets, lever-lock'] },
      { category: 'Pack & water', items: ['1x 45–55L pack', '1x contractor bag liner', '2x wide-mouth Nalgenes (skinny mouths freeze)'] },
      { category: 'Health & food', items: ['1x small first-aid kit', 'Hand sanitizer', 'Camera (optional)', 'Carbs, carbs, carbs'] },
    ],
  },
  {
    id: 'tuckerman-ravine',
    range: 'Mt. Washington · Add-on',
    title: 'Tuckerman Ravine Add-ons',
    description: 'Everything on the Washington list, plus what we may need if we go up Tuckerman Ravine instead of Lion Head, depending on conditions.',
    categories: [
      { category: 'Technical', items: ['2x technical ice tools', '1 pair crampons with vertical front points', '1x climbing helmet (certified, not a ski helmet)', '1x climbing harness (if using ropes/protection)', '2x locking carabiners'] /* TODO: confirm Tuckerman counts (lockers, screws, pickets) */ },
      { category: 'Shared team gear', items: ['1x rope per team (may not be needed)', '4x ice screws per team', '2x pickets per team'] },
      { category: 'Avalanche safety', items: ['1x avalanche beacon (rentable)', '1x shovel', '1x probe', 'Check the Mount Washington Avalanche Center forecast the morning of'] },
    ],
  },
  {
    id: 'glaciated-peak',
    range: 'Mt. Baker · Hood · Rainier',
    title: 'Glaciated Peak List',
    description: 'The full list from my guided Mt. Baker climb, with what I actually use. Rope, tents and group gear came from the guides.',
    categories: [
      { category: 'Head & face', items: ['1x warm hat (Mountain Hardwear)', '1x glacier glasses, category 4 (Julbo)', '1x sun buff', '1x baseball hat (non-cotton)', '1x balaclava (Black Diamond)', '1x headlamp', 'SPF 50+ sunscreen', '1x lip balm'] },
      { category: 'Upper body', items: ['1x long synthetic/wool baselayer top', '1x softshell jacket with hood (OR Ferrosi)', "1x hardshell jacket (Arc'teryx Beta)", '1x heavy down parka, 800+ fill (Mountain Hardwear Subzero)'] },
      { category: 'Hands', items: ['1 pair lightweight softshell gloves (Hestra)', "1 pair liner gloves (Arc'teryx Rho)", '1 pair insulated shell mittens'] },
      { category: 'Lower body', items: ['1x synthetic long johns', '1x lightweight approach pants', '1x softshell pants (OR Cirque II)', '1x hardshell pants with full side zips (Marmot PreCip)', '1 pair waterproof gaiters (OR Crocodile)'] },
      { category: 'Feet', items: ['1 pair mountaineering boots (La Sportiva Nepal Evo GTX)', '2 pairs medium-weight socks (Darn Tough)', '1 pair heavyweight socks for sleeping', '1x crampon bag (Petzl)'] },
      { category: 'Sleeping', items: ['1x 0°F sleeping bag', '1x closed-cell foam pad (Therm-a-Rest)', '1x inflatable pad + patch kit (Therm-a-Rest NeoAir XLite NXT)'] },
      { category: 'Pack & water', items: ['1x 70L mountaineering pack (Hyperlite Ice Pack)', '1x contractor bag liner', '2x 1L wide-mouth Nalgenes', 'Water treatment tablets'] },
      { category: 'Climbing gear', items: ['1x ice axe, 55–75 cm', '1 pair 12-point steel crampons with anti-balling plates', '1x helmet (Petzl Sirocco)', '1x alpine harness (Petzl Altitude)', '1 pair trekking poles with snow baskets'] },
      { category: 'Crevasse rescue', items: ['2x large pear-shaped locking carabiners', '2x medium pear-shaped locking carabiners', '4x wire-gate carabiners', '1x belay device (Black Diamond ATC Guide)', '1x rescue pulley', '30 ft of 6 mm prusik cord', '1x 60 cm sling', '1x 120 cm sling', 'Optional: 1x Petzl Micro/Nano Traxion, 1x Tibloc, 1x snow picket'] },
      { category: 'Health & camp', items: ['WAG bags + wet wipes (1 per 1–2 days)', '1x small first-aid kit', 'Foam ear plugs', 'Hand sanitizer', '1x power bank', '1x bear canister or Ursack (rentable)', 'Camera (optional)'] },
    ],
  },
  {
    id: 'orizaba-east-face',
    range: '18,491 ft · Mexico · Nov 2026',
    title: 'Orizaba East Face List',
    description: 'What I actually packed for the Mexico volcanoes trip. Tent, rope, pickets and the extra ice screws were carried by my partner.',
    categories: [
      { category: 'Head', items: ['1x Mountain Hardwear heavy hat', '1x lightweight balaclava', '1x heavyweight balaclava', '2x buffs', '3x skull caps / thin hats', '1x Julbo glacier glasses', '1x snow goggles', '2x headlamps'] },
      { category: 'Hands', items: ['1 pair Hestra heavyweight gloves', "1 pair Arc'teryx Rho liner gloves", 'A few plastic surgical gloves (vapor barrier)'] },
      { category: 'Torso', items: ['1x Pioneer Camp long baselayer', '1x Pioneer Camp white tee', '1x Nike short baselayer', '1x Pioneer Camp sun hoodie', '1x Outdoor Research Ferrosi softshell', '1x Outdoor Research 650 down hoodie', '1x Mountain Hardwear Subzero down parka', "1x Arc'teryx shell jacket"] },
      { category: 'Legs', items: ['1x Pioneer Camp long johns', '1x Outdoor Research Cirque II softshell pants', '1x Marmot PreCip hardshell pants', '7x underwear'] },
      { category: 'Feet', items: ['1 pair La Sportiva trail runners', '1 pair La Sportiva Nepal Evo GTX boots', "5 pairs Darn Tough socks (mix of new, old, lightweight)", "1 pair Cabela's heavyweight socks", '1 pair toe socks', '1 pair Outdoor Research Crocodile gaiters'] },
      { category: 'Technical', items: ['1x Petzl Sirocco helmet', '1x Petzl Altitude harness', '1 pair Petzl Sarken crampons', '2x Petzl Quark ice tools (hammer + adze)', '1x 60 cm sling', '1x 120 cm sling', '2x 13 cm ice screws', '2x 17 cm ice screws', '3x Black Diamond alpine quickdraws', '4x locking carabiners', '4x wire-gate carabiners', /* TODO: confirm Orizaba carabiner counts + trad biners */ '1x Black Diamond ATC Guide', '2x prusiks + spare cord', '1 pair trekking poles'] },
      { category: 'Packs & sleep', items: ['1x North Face 150L duffel', '1x Hyperlite 70L Ice Pack', '1x Paria Thermodown 0° sleeping bag', '1x inflatable sleeping pad', '1x foam sleeping pad', '1x SOL bivvy', '1x pillow', '3x contractor bags', 'Gallon + small ziplock bags'] },
      { category: 'Electronics & nav', items: ['1x Zoleo satellite communicator', '1x DJI Osmo Action 5 Pro', '2x power banks', '3x USB-C + 1x micro-USB cables', '1x watch charger'] },
      { category: 'Health & hygiene', items: ['1x small first-aid kit', 'SPF 70 sunscreen', '3x chapsticks', 'Liquid IV', 'Creatine (a few days)', 'Hand sanitizer', 'Poop wipes + WAG bags', 'Ear plugs!', 'Toothbrush + paste'] },
      { category: 'Logistics', items: ['$100 USD cash for Servimont', 'Hand warmers (buy them there)'] },
    ],
  },
];
