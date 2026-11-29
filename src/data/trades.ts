// Trade pages under /finishes/. Capability only: say what BOQExtract reads and measures, never how
// accurate it is (no accuracy figures until independent QS certification).

export interface Trade {
  slug: string
  label: string
  menuNote: string
  kicker: string
  title: string
  accent: string
  seoTitle: string
  description: string
  intro: string
  measures: { title: string; text: string }[]
  extra?: { kicker: string; title: string; text: string; items: string[] }
  products?: { title: string; items: string[] }
  drawn: { title: string; text: string }[]
  review: string[]
}

export const trades: Trade[] = [
  {
    slug: 'walls',
    label: 'Wall finishes & hygienic cladding',
    menuNote: 'Whiterock, Be-Plas, wall protection',
    kicker: 'Wall finishes',
    title: 'Hygienic wall cladding and wall finishes.',
    accent: 'Areas, corners, stops and protection.',
    seoTitle: 'Hygienic Wall Cladding Take-Off | BOQExtract',
    description: 'Measure hygienic wall cladding such as Altro Whiterock and Be-Plas, wall finishes and wall protection from tender drawings, every line traced to its sheet.',
    intro: 'Kitchens, wet rooms, changing rooms, pool halls and clinical spaces: BOQExtract finds the rooms and walls a tender pack marks for cladding and drafts the quantities a cladding estimator prices, with the drawing, scale and height behind each one.',
    measures: [
      { title: 'Clad wall area by room', text: 'Each clad room’s wall line, at the height the note or ceiling plan gives. Where neither does, the assumed height is stated on the line.' },
      { title: 'Corners and stops', text: 'Internal and external corners from the room outline, and stops at door frames, each as an extra-over line.' },
      { title: 'Short runs apart', text: 'Nibs, returns and reveals under 300 mm counted and measured separately from full-width sheet runs.' },
      { title: 'Door heads', text: 'Cladding over door heads counted where the clad wall carries on over the door.' },
      { title: 'Wet-room wall panels', text: 'Panel systems such as Reco measured on the typical room drawings and multiplied by the room counts on the general arrangement plans.' },
      { title: 'Wall finishes by code', text: 'Painted, plastered and lined walls from finish codes and schedules, drafted for review.' },
    ],
    extra: {
      kicker: 'Wall protection',
      title: 'Wall protection is part of the same package.',
      text: 'Cladding contractors usually supply and fit the protection too, and the bills price it alongside the cladding. BOQExtract reads it from the same finishes plans.',
      items: ['Crash rails and bump rails measured as runs', 'Corner guards counted', 'Protection lines matched to their key, solid or dotted'],
    },
    products: {
      title: 'Products it recognises by name',
      items: ['Altro Whiterock', 'Be-Plas', 'Bioclad', 'AM Clad', 'Saniclad', 'Trovex', 'Trovicel', 'Reco', 'Multipanel', 'Showerwall'],
    },
    drawn: [
      { title: 'Colour-keyed finishes plans', text: 'A coloured line along each clad wall, matched to the key.' },
      { title: 'Scope mark-ups', text: 'Filled colour bands marking the walls in scope.' },
      { title: 'Codes in room tags', text: '“WF-08” or “Wc:1” in the room tag, joined to the legend that says it is cladding.' },
      { title: 'Notes with leaders', text: '“WALLS: HYGIENIC CLADDING” pointing into the room.' },
      { title: 'Schedules of finishes by room', text: 'A table giving each room its wall finish code.' },
      { title: 'Wall types', text: 'Blockwork and partition types tagged on setting-out plans, measured per type.' },
    ],
    review: [
      'Rooms that open into another without a door, which will not trace on their own',
      'Heights where neither a note nor a ceiling plan gives one',
      'Splashbacks and other runs set by fittings rather than walls',
    ],
  },
  {
    slug: 'floors',
    label: 'Floor finishes',
    menuNote: 'Vinyl, carpet, resin, skirtings, screeds',
    kicker: 'Floor finishes',
    title: 'Floor finishes and skirtings.',
    accent: 'From the room areas the drawings already give.',
    seoTitle: 'Floor Finishes & Skirting Take-Off | BOQExtract',
    description: 'Measure floor finishes, skirtings and floor build-ups from tender drawings: areas per finish code, skirting lengths less doors, screeds and insulation.',
    intro: 'Most finishes plans tag every room with its area and a floor finish code. BOQExtract pairs the two, totals each finish, traces each room for its skirting, and reads the floor notes for what goes underneath.',
    measures: [
      { title: 'Floor area per finish', text: 'Room areas from the CAD room tags, grouped and totalled by floor finish code.' },
      { title: 'Skirtings', text: 'Each room’s wall line traced from the plan and checked against its tagged area, less door openings, totalled per skirting type.' },
      { title: 'Screeds and insulation', text: 'Screed, insulation and membranes from a plan’s floor build-up notes, multiplied by the room areas they apply to.' },
      { title: 'Large single spaces', text: 'Halls and production spaces whose finishes are given as a legend for the one room, measured on the plan that tags it.' },
      { title: 'Finishes schedules', text: 'A schedule of finishes by room joined to the room names and areas on the plan.' },
    ],
    drawn: [
      { title: 'Room tags with areas', text: 'Number, name and area stacked in the tag, with a finish code such as “F1-W1-S2”.' },
      { title: 'Finish legends', text: 'Floor, wall and skirting headings with the specification under each.' },
      { title: 'Floor notes', text: 'Build-up notes naming the screed, insulation and membranes.' },
      { title: 'Sheets with no printed scale', text: 'Scaled by matching a room’s outline to its tagged area on another drawing.' },
    ],
    review: [
      'Rooms on the schedule but not found on the plan',
      'Plan names shared by two scheduled rooms with different finishes',
      'Rooms whose traced outline does not match their tagged area',
    ],
  },
  {
    slug: 'ceilings',
    label: 'Ceilings',
    menuNote: 'Grid, MF, fire-rated, heights',
    kicker: 'Ceilings',
    title: 'Ceilings from the reflected ceiling plans.',
    accent: 'Types, areas and heights.',
    seoTitle: 'Ceiling Take-Off from Reflected Ceiling Plans | BOQExtract',
    description: 'Measure suspended grid, plasterboard and fire-rated ceilings from reflected ceiling plans, with ceiling types joined to room areas and ceiling heights read.',
    intro: 'Reflected ceiling plans give each room a ceiling type and often a height, but rarely an area. BOQExtract reads the ceiling plans, measures each type, and joins ceiling tags to the room areas on the general arrangement plans.',
    measures: [
      { title: 'Ceiling area per type', text: 'Suspended grid, plasterboard on metal frame and fire-rated boards measured from the ceiling plan.' },
      { title: 'Types joined to room areas', text: 'Where the ceiling plan tags a type in each room but gives no area, the area comes from the room tag on the plans.' },
      { title: 'Ceiling heights', text: 'Height tags on the ceiling plan, also used for full-height wall finishes in the same room.' },
    ],
    drawn: [
      { title: 'Reflected ceiling plans', text: 'Ceiling types drawn as hatches and grids with a key.' },
      { title: 'Ceiling type tags', text: 'A type code in each room, joined to the room’s area on another sheet.' },
      { title: 'Height tags', text: 'Heights to the underside of the ceiling, such as “c:2700”, next to the room number.' },
    ],
    review: [
      'Rooms with a ceiling tag but no area anywhere in the pack',
      'Bulkheads and sloped ceilings, which the plan alone does not settle',
    ],
  },
]
