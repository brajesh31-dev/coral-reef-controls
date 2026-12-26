# API
- Pearl Clam Toggle: checked boolean, form value string true/false; defaults closed; opening reveals the actual pearl.
- Jellyfish Current Range: integer 0–100, defaults 50; actual drift and tentacle geometry.
- Shoal Count: integer 0–8, defaults 4; native bounded quantity and stepper buttons.
Each control uses real form internals and reset callbacks.
- Octopus Grip Check: boolean checked, string form true/false, default released.
- Anemone Segments: coral/gold/violet, defaults coral, native radio semantics.
- Tide Gate Range: JSON {lower,upper}, bounded integers 0–100 and ordered, defaults 20–80.
- Starfish Rating: integer 1–5, defaults 3, native radio selection.
- Turtle Disclosure: boolean open, string form value, defaults closed, slot for real content.
- Buoy Depth: integer 0–30 metres, defaults 12.
- Urchin Select: selected array of north/east/south/west, JSON form value, defaults north.
- Nautilus Dial: angle 0–180 in 5° increments, defaults 45.
- Hermit Picker: spiral/conch/scallop, defaults spiral.
- Seahorse Hold: count of confirmed 750ms holds, defaults zero; early release cancels.
- Manta Tabs: feeding/gliding/resting, named slots, defaults feeding.
- Coral Pigment: validated six-digit hex string, defaults #eb907f.
- Crab Claw Range: integer 0–100%, defaults 35, direct native range overlay.
- Reef Tunnel Search: string query and items (up to four short labels); matches getter, defaults empty query.
- Bubble Order: validates a four-item order permutation; JSON form value, defaults air/foam/mist/pearl.
