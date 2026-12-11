// All catalog data lives here. Edit freely: products are plain strings.
export type Section = { name: string; description?: string; items: string[] };
export type Group = { group: string; sections: Section[] };
export type Block = Section | Group;
export type Division = { slug: string; title: string; logo?: string; blocks: Block[] };
export type Company = {
  slug: string;
  name: string;
  color: string;
  subtitle: string;
  divisions: Division[];
};

export const isGroup = (b: Block): b is Group => "group" in b;
const L = (s: string) => s.split(" | ");
const T = (tpl: (v: string) => string, vals: (string | number)[]) => vals.map((v) => tpl(String(v)));

const S1 = [0.75, 1, 1.5, 2.5, 4, 6];
const singleA = (p: string) => ({
  name: p,
  items: [...S1.map((s) => `${p} ${s} sq.mm (90 mtr)`), ...[10, 16].map((s) => `${p} ${s} sq.mm (100 mtr)`)],
});
const singleB = (p: string) => ({ name: p, items: [...S1, 10, 16].map((s) => `${p} ${s} sq.mm (200 mtr)`) });
const FLEX = ["0.5", "0.75", "1", "1.5", "2.5", "4", "6", "10", "16", "25", "35", "50", "70", "95", "120"];
const flex = (c: number, sizes: string[]) => ({
  name: `${c} Core`,
  items: sizes.map((s) => `Flexible ${c} Core ${s} sq.mm (100 mtr)`),
});
const ROMA_M = ["12M", "16M", "18M", "2M", "3M", "4M", "6M", "8(H)M", "8(S)M"];

export const companies: Company[] = [
  {
    slug: "finolex", name: "Finolex", color: "#C8372D", subtitle: "Pipes, cables, lighting and more",
    divisions: [
      { slug: "pipes", title: "Finolex Pipes", logo: "finolex-pipes", blocks: [
        { name: "Conduit Pipes", description: "For concealed and surface electrical wiring, telecommunication and cable ducting, Finolex conduits are the optimal choice. These conduits come in Black, Grey and Ivory colors and are fire and impact resistant. They have a smooth inner surface that allows easy wire installation.",
          items: L("19mm LMS RPVC Socket Conduit Pipe (1.2mm) | 19mm MMS RPVC Socket Conduit Pipe (1.5mm) | 19mm HMS RPVC Socket Conduit Pipe (2.0mm) | 25mm LMS RPVC Socket Conduit Pipe (1.2mm) | 25mm MMS RPVC Socket Conduit Pipe (1.5mm) | 25mm HMS RPVC Socket Conduit Pipe (2.0mm) | 32mm LMS RPVC Socket Conduit Pipe (1.2mm) | 32mm MMS RPVC Socket Conduit Pipe (1.5mm) | 32mm HMS RPVC Socket Conduit Pipe (2.0mm)") },
        { name: "Bend Slip Type", items: L("19mm Slip Type Bend | 25mm Slip Type Bend (1.5mm) | 25mm Coupler Ivory") },
        { name: "Circular Box", items: L("19mm 1-Way Circular Box | 19mm 2-Way Circular Box Angle | 19mm 2-Way Circular Box Through | 19mm 3-Way Circular Box Tee | 19mm 4-Way Circular Box Intersection | 25mm 1-Way Circular Box | 25mm 1-Way Circular Box (PP) | 25mm 2-Way Circular Box Angle | 25mm 2-Way Circular Box Angle (PP) | 25mm 2-Way Circular Box Through | 25mm 3-Way Circular Box Tee | 25mm 3-Way Circular Box Tee (PP) | 25mm 4-Way Circular Box Intersection | 25mm 4-Way Circular Box Intersection (PP)") },
        { name: "Deep Circular Boxes", items: L("19mm 1-Way Deep Circular Box Terminal | 19mm 2-Way Deep Circular Box Angle | 19mm 2-Way Deep Circular Box Through | 19mm 3-Way Deep Circular Box Tee | 19mm 4-Way Deep Circular Box Intersection | 25mm 1-Way Deep Circular Box Terminal | 25mm 2-Way Deep Circular Box Angle | 25mm 2-Way Deep Circular Box Through | 25mm 3-Way Deep Circular Box Tee | 25mm 4-Way Deep Circular Box Intersection") },
      ] },
      { slug: "lighting", title: "Finolex Lighting", blocks: [
        { group: "Battens", sections: [
          { name: "TS Batten", items: L("5W Batten | 9W Batten | 20W Batten (40 Pack) | 22W Batten (40 Pack) | 25W Batten | 36W Batten 4FT | 50W Batten") },
          { name: "NXG Batten", items: L("25W Batten | 36W Batten | 40W Batten") },
        ] },
        { group: "Bulbs", sections: [
          { name: "Sensor Bulb", items: L("Sensor Bulb 9W") },
          { name: "Inverter Bulb", items: L("9W Inverter Bulb | 15W Inverter Bulb") },
          { name: "High Beam", items: L("0.5W LED Bulb (W/R/B/G/Y/P/WW) | 3W LED Bulb | 5W LED Bulb | 7W LED Bulb | 9W LED Bulb") },
          { name: "LED Bulb B22/65K", items: L("12W LED Bulb | 15W LED Bulb | 18W LED Bulb | 23W LED Bulb") },
          { name: "Higher Watts", items: L("30W DOB Bulb | 40W DOB Bulb | 50W DOB Bulb") },
        ] },
        { name: "Junction Light", items: L("3W Junction 65K/27K | 3W Junction B/G/R | 7W Junction 65K") },
        { name: "Spotlight", items: L("2W Spot (Warm/White/Blue/Green/Pink/Red)") },
        { name: "PVC Panels", items: L("9W Round/Square 65K | 12W Round/Square 65K | 15W Round/Square 65K | 20W Round/Square 65K") },
        { name: "PVC Panels Tri Colour", items: L("12W Round Tri Colour | 15W Round Tri Colour") },
        { name: "Eco Street Light PVC", items: L("Eco Street Light 24W | Eco Street Light 35W | Eco Street Light 50W") },
        { name: "Eco Flood Light", items: L("Eco Flood Light 50W | Eco Flood Light 100W") },
        { name: "Bulk Head", items: L("Bulk Head 10W | Bulk Head 20W") },
        { name: "Rope", items: L("120 LED Rope Light 1 Mtr (WW/R/B/G/P) | Rope Adapter") },
        { name: "Surface Light", items: L("8W Round 65K | 15W Round 65K | 20W Round 65K") },
        { name: "2x2 Panel", items: L("36W 2x2 LED Backlite Slim Panel 6500K") },
      ] },
      { slug: "fans-geysers-accessories", title: "Fans, Geysers and Other Accessories", blocks: [
        { name: "Ceiling Fans", items: L("Smasher 1S | Torrence 1S | Ecosport 1S | 600mm Torrence | 900mm Torrence | Torrence Deco 1S | Ecosport Deco 1S | Jubito 1S | Jubito Metallic 1S | Alessandra NXG 1S") },
        { name: "Table, Wall and Pedestal Fans", items: L("Krayer NS Table Fan | Krayer NS Wall Fan | Krayer NS Pedestal Fan | Krayer HS Table Fan | Krayer HS Wall Fan | Krayer HS Pedestal Fan") },
        { name: "Barney Fans", items: L('150mm (6") Barney HS | 230mm (9") Barney NS | 230mm (9") Barney HS | 300mm (12") Barney NS') },
        { name: "Blowing Fans", items: L('150mm (6") Blowing | 200mm (8") Blowing | 250mm (10") Blowing') },
        { name: "Smasher Fans", items: L('150mm (6") Smasher | 200mm (8") Smasher | 250mm (10") Smasher') },
        { name: "Smasher Nuvo Fans", items: L('150mm (6") Smasher Nuvo | 200mm (8") Smasher Nuvo') },
        { name: "Iron Boxes", items: L("Dry Iron Fionn NXG 1000W | Dry Iron Fionn 1000W | Dry Iron Maglev 1000W | Dry Iron Cupid 1000W | Dry Iron Quinto 1000W | Steam Iron 1600W") },
        { name: "Immersion Heaters", items: L("Finolex IH 1000W | Finolex IH 1500W | FIH10 02 1000W | FIH15 02 1500W") },
        { name: "Geysers", items: L("Diazo Geyser 3 Ltr | Quomodo Geyser 3 Ltr | Quomodo Geyser 5.9 Ltr | Alessandro Geyser 3 Ltr | Velikan Geyser 6 Ltr | Velikan Geyser 10 Ltr | Velikan Geyser 15 Ltr | Velikan Geyser 25 Ltr | Jubito NXG Geyser 10 Ltr | Jubito NXG Geyser 15 Ltr | Jubito NXG Geyser 25 Ltr") },
      ] },
      { slug: "switch-switchgear", title: "Switch and Switchgear", blocks: [
        { name: "Metal Box", items: L("2M Metal Box | 3M Metal Box | 4M Metal Box | 6M Metal Box | 8M Metal Box | 8M SQ Metal Box | 12M Metal Box | 16M Metal Box | 18M Metal Box") },
        { name: "Accessories", items: L("Spike Guard - 1.5 Mtrs | Spike Guard - 2.5 Mtrs | Spike Guard - 5 Mtrs | Modular Ceiling Rose | Fancy Angle Holder | Fancy Batten Holder | 32A Surface DP | Power Extension - 2 Pin 4 Mtrs | Power Extension - 3 Pin 4 Mtrs | Power Extension - 2 Pin 8 Mtrs | Power Extension with Handle - 2 Pin 4 Mtrs | Power Extension with Handle - 3 Pin 4 Mtrs | Power Extension with Handle - 2 Pin 8 Mtrs | 4*4 Spike Guard 1.5 Mtrs | 4*4 Spike Guard 2.5 Mtrs | 4*4 Spike Guard 5 Mtrs | Square Plate Angle Holder | Square Plate Batten Holder | Square Plate Ceiling Rose | Pendant Holder | Ding Dong Bell Arch | Ding Dong Bell Sky | 3 Pin Plug Top - 6A 240V (ISI) | 3 Pin Plug Top - 16A 240V (ISI) | Finolex S S Combined with Box 4 Hole | Finolex Double S S Combined with Box | Tape All Colours") },
        { name: "MCB", items: L("MCB SP C (6A - 32A) | MCB SP C-40A | MCB SP C-50A | MCB SP C-63A | MCB DP C (6A - 32A) | MCB DP C-40A | MCB DP C-50A | MCB DP C-63A | MCB TP C (6A - 32A) | MCB TP C-40A | MCB TP C-50A | MCB TP C-63A | MCB FP C (6A - 32A) | MCB FP C-40A | MCB FP C-50A | MCB FP C-63A") },
        { name: "Isolators", items: L("DP 40A Isolator | DP 63A Isolator | FP 40A Isolator | FP 63A Isolator") },
        { name: "Distribution Boards", items: L("4 Way PSDB with 63A Selector Switch | 6 Way PSDB with 63A Selector Switch | 4 Way SPN Double Door Distribution Board | 6 Way SPN Double Door Distribution Board | 8 Way SPN Double Door Distribution Board | 12 Way SPN Double Door Distribution Board | 16 Way SPN Double Door Distribution Board | Acrylic Door DB 6 Way | Acrylic Door DB 9 Way | Acrylic Door DB 13 Way | 4 Way TPN Double Door Horizontal DB | 6 Way TPN Double Door Horizontal DB | 8 Way TPN Double Door Horizontal DB | 30/20Amp SPN ACCL | P & S 20A SPN DB (AC Box)") },
      ] },
      { slug: "finoultra-cable", title: "Finoultra Cable", blocks: [{ name: "Cable", items: ["Finoultra 90mtr"] }] },
    ],
  },
  {
    slug: "rr-kabel", name: "RR Kabel", color: "#E08A1E", subtitle: "Wires and cables",
    divisions: [
      { slug: "single-core", title: "Single Core Wires", blocks: [
        ...["Superex Green HR+FR", "Firex LSOH-EBXL", "Flamex HR+FR", "Q1 Flame Retardant"].map(singleA),
        ...["FR HSF", "RR FR-LSH", "LSOH-EBXL"].map(singleB),
      ] },
      { slug: "flexibles", title: "Flexibles - Multi Core (100 mtr)", blocks: [
        flex(1, FLEX), flex(2, FLEX.slice(0, 10)), flex(3, FLEX), flex(4, FLEX),
      ] },
      { slug: "co-x", title: "Co-X Cable", blocks: [{ name: "Co-X Cable", items: L("RG59 F Co-X Cable (90 mtr) | RG59 F Co-X Cable (305 mtr) | RG6 F Co-X Cable (90 mtr) | RG6 F Co-X Cable (305 mtr) | RG11 F Co-X Cable (90 mtr) | RG11 F Co-X Cable (305 mtr)") }] },
      { slug: "lan", title: "LAN Cable", blocks: [{ name: "LAN Cable", items: L("CAT 5e LAN Cable (100 mtr) | CAT 5e LAN Cable (305 mtr) | CAT 6 LAN Cable (100 mtr) | CAT 6 LAN Cable (305 mtr)") }] },
      { slug: "speaker", title: "Speaker Cable", blocks: [{ name: "Speaker Cable (TWPL)", items: T((s) => `Speaker Cable TWPL 2C x ${s} sq.mm Transparent (90 mtr)`, ["0.50", "0.75", "1.0", "1.5", "2.5"]) }] },
      { slug: "telephone", title: "Telephone Cable", blocks: [{ name: "Telephone Cable (0.5mm)", items: T((n) => `Telephone Cable 0.5mm ${n} Pair (90 mtr)`, [1, 2, 3, 4, 6, 10, 20]) }] },
      { slug: "submersible", title: "Submersible Flat Cable", blocks: [{ name: "Submersible Flat Cable", items: T((s) => `3 Core Submersible Flat Cable ${s} sq.mm (per mtr)`, ["1.5", "2.5", 4, 6, 10, 16, 25]) }] },
    ],
  },
  {
    slug: "panasonic", name: "Panasonic", color: "#1C4FA0", subtitle: "Electrical and home products",
    divisions: [
      { slug: "lighting", title: "Panasonic Lighting", blocks: [
        { name: "Battens", items: L("5W LED Batten Thea Ace 6500K | 10W LED Batten Thea Ace 6500K | 20W LED Batten Thea Ace 6500K | 22W LED Batten | 24W LED Batten Thea Ace 6500K | 36W LED Batten Thea Ace 6500K | 40W LED Batten Alu Thea Ace 6500K | 50W LED Batten Thea Ace 6500K | 70W LED Batten 6500K | 100W LED Batten 6500K") },
        { name: "LED Night Lamp Light", items: L("0.5W LED Night Lamp Light (W/PK/BL/GN/YW/WW)") },
        { name: "LED Bulbs Range", items: L("3W LED Bulb 6500K | 5W LED Bulb 6500K | 7W LED Bulb 6500K | 9W LED High Beam Bulb 6500K | 12W LED Bulb 240D 6500K | 15W LED Bulb 240D 6500K | 18W LED Bulb 240D 6500K | 23W LED Bulb 6500K | 30W LED Bulb 6500K | 40W LED Bulb 6500K | 50W LED Bulb 6500K | 70W LED Bulb 6500K") },
        { name: "Emergency Bulb", items: L("9W Emergency Bulb | 12W Emergency Bulb") },
        { name: "Spot Light", items: L("2W LED Spot Light (W/WW/R/G/B)") },
        { name: "Sensor Bulb", items: L("9W LED Sensor Bulb") },
        { name: "LED Rope Lights", items: L("LED Rope Light 45 Mtrs (120 LED) 3K/4K/65K/BL/GN/PN | LED Rope Light 100 Mtrs (120 LED) 3K/4K/65K/BL/GN/PN | LED Rope Light 18 Mtrs (120 LED) Tri Col | LED Rope Light 20 Mtrs (60W) RMT | LED Rope Light 20 Mtrs (120 LED) | Rope Kit") },
        { name: "Strip Light Range", items: L("25W LED Strip Light 60 LED 5 Mtrs IP20 RD/GR/BL | 25W LED Strip Light 60 LED 5 Mtrs IP65 WH/WW | 25W LED Strip Light IP65 R/G/B | 36W LED Strip Light DC 120 LED 5 Mtrs 3K/4K/65K/RGB | 60W LED Strip Light DC 240 LED 5 Mtrs 3K/4K/65K/RGB | LED Strip RGB with Remote") },
        { name: "Drivers for Strip Light", items: L("120 LED 3A Driver | 240 LED 5A Driver | 240 LED 10A Driver | 240 LED 14A Driver | 24W LED Strip Driver | 24W LED Strip Driver IP20 | 24W LED Strip Driver IP65") },
        { name: "Flood Lights", items: T((w) => `${w}W LED Flood Light 6500K`, [20, 30, 50, 100, 150, 200]) },
        { name: "PC Street Lights Range", items: L("20W LED PC Street Light 6500K | 30W LED PC Street Light 6500K | 50W LED PC Street Light 6500K | 50W Day & Night Sensor Street Light") },
        { name: "Deep Recessed COB Light", items: T((w) => `${w}W LED Deep COB Down Light Recess (RG/GBK/YW) 3K/4K/65K`, [7, 12, 18]) },
        { name: "Deep Recessed COB Light (Tri CCT) White", items: T((w) => `${w}W Deep Recessed COB Light Tri CCT White`, [7, 12, 18]) },
        { name: "LED Down Light", items: L("5W LED Down Light Round 30K/65K | 10W LED Down Light Round 6500K | 15W LED Down Light Round 6500K | 20W LED Down Light Round 6500K") },
        { name: "LED Down Light Tri CCT", items: L("5W LED Down Light Tri CCT Round | 10W LED Down Light Tri CCT Round | 10W LED Down Light RBV | 15W LED Down Light Tri CCT Round | 15W LED Down Light RBV | 20W LED Down Light Tri CCT Round") },
        { name: "Anora Slim Hybrid PC Down Light R3", items: T((w) => `${w}W LED Anora Slim Down Light 6500K R3`, [5, 10, 12, 15, 20]) },
        { name: "Anora Slim Hybrid PC Down Light R4", items: T((w) => `${w}W LED Anora Slim Down Light 6500K R4`, [5, 10, 12, 15, 20]) },
        { name: "Anora Slim Hybrid PC Down Light Tri CCT R3", items: T((w) => `${w}W LED Anora Slim Down Light Tri CCT`, [5, 10, 12, 15, 20]) },
        { name: "LED Concealed Down Light", items: L("5W LED Concealed Down Light 3000K | 5W LED Concealed Down Light 6500K | 7W LED Concealed Down Light 6500K | 9W LED Concealed Down Light 6500K | 12W LED Concealed Down Light 6500K") },
        { name: "LED Concealed Down Light Tri CCT", items: L("5W LED Concealed Down Light Tri CCT Round | 7W LED Concealed Down Light Tri CCT Round | 7W LED Concealed Down Light (R,B,V/W,R,P) Round | 9W LED Concealed Down Slim Light Tri CCT | 9W LED Concealed Down Light (R,B,V/W,R,P) Round") },
        { name: "Step LED Panel Light Alu", items: T((w) => `${w}W LED Step Panel Light Alu`, [3, 5, 10, 15, 20, 24]) },
        { name: "Rimless Surface Panel Light", items: T((w) => `${w}W LED Rimless Surface Panel Light Round 6500K`, [6, 12, 18, 24]) },
        { name: "Rimless Surface Panel Light Tri CCT", items: T((w) => `${w}W LED Rimless Surface Panel Light Round Tri CCT`, [6, 12, 18, 24]) },
        { name: "Honeycomb Tri CCT", items: T((w) => `${w}W LED Honeycomb Round Light Tri CCT Rose Gold`, [8, 12, 18]) },
        { name: "Panel Light", items: L("2x2 36W LED Base Light | 2x2 40W LED Base Light | 2x2 36W Clamps (4 Pcs Set)") },
        { name: "Modular Surface Light", items: L("3W Surface RGB Light | 5W Surface Light | 5W Surface Light Colour | 7W Dual Colour Junction Box") },
      ] },
    ],
  },
  {
    slug: "anchor", name: "Anchor", color: "#2B8A6E", subtitle: "Switches and accessories, by Panasonic",
    divisions: [
      { slug: "ziva", title: "Ziva Switches", blocks: [
        { name: "Switches", items: L("Ziva 16A 1W Switch (W.Ind) | Ziva 16A 2W Switch | Ziva 32A DP 1W 2M Switch | Ziva 6A 1W Switch | Ziva 6A 2W Switch | Ziva 6A Bell Push Switch 1M | Ziva Blank Plate Single | Ziva Indicator LED (Red) 1M") },
        { name: "Sockets and Regulators", items: L("Ziva 100W Tiny 4 Step Regulator 1M | Ziva 100W Tiny 5 Step Regulator 2M | Ziva 6A/16A Twin Socket | Ziva 6A 3 Pin Socket (W/O Shutter) | Ziva LED Foot Light 2M (Cool Day)") },
        { name: "Plates", items: L("Ziva 12M Plate (With B.F) | Ziva 12M Plate (With S.B) | Ziva 16M Plate (With B.F) | Ziva 16M Plate (With S.B) | Ziva 18M Plate (With B.F) | Ziva 18M Plate (With S.B) | Ziva 1M Plate (With S.B) | Ziva 2M Plate (With B.F) | Ziva 2M Plate (With CH.C) | Ziva 3M Plate (With B.F) | Ziva 3M Plate (With S.B) | Ziva 4M Plate (With B.F) | Ziva 4M Plate (With S.B) | Ziva 6M Plate (With B.F) | Ziva 6M Plate (With S.B) | Ziva 8(H)M Plate (With CH.C) | Ziva 8M Plate (With B.F) | Ziva 8(V)M Plate (With S.B)") },
        { name: "Surface Boxes", items: T((m) => `Ziva ${m} Surface Box with Plate`, ["12M", "2M", "3M", "4M", "6M", "8(H)M", "8(V)M"]) },
      ] },
      { slug: "penta-modular", title: "Penta Modular Switches", blocks: [
        { name: "Zen Switches", items: L("Penta Mod Zen 10A 2W Switch | Penta Mod Zen 3M F.T (Gina Plate) | Penta Mod Zen 10A 1W Bell Switch (W.Ind) | Penta Mod Zen 10A 1W Switch | Penta Mod Zen 10A Bell Switch (W.Ind) | Penta Mod Zen 16A 1W Switch | Penta Mod Zen 16A 1W Switch (W.Ind) | Penta Mod Zen 2 Way Switch | Penta Mod Zen 32A 1W Switch 2M (W.Ind)") },
        { name: "Gina Plates", items: T((m) => `Penta Mod Gina ${m} Plate (With S.B)`, ["12M", "16M", "18M", "2M", "3M", "4M", "6M", "8(H)", "8(SQ)"]) },
        { name: "Sockets and Regulators", items: L("Penta Mod 100W Tiny 4 Step Regulator 1M | Penta Mod 100W Tiny 5 Step Regulator 2M | Penta Mod 6/16A Twin Socket 2M | Penta Mod 6A 3 Pin Socket (W/O Shutter) 2M | Penta Mod Blank Plate Single | Penta Mod Indicator LED (Red) 1M | Penta Mod Zen 4 Socket + 1 Switch Spike Guard 2 Mtrs") },
        { name: "Regular Switches", items: L("Penta Mod 16AX 1 Way Switch 1M 200W SBL | Penta Mod 32A 1 Way DP Switch (W.Neon) 2M | Penta Mod 6A Bell Push 1M | Penta Mod 6AX 1 Way Switch 1M SBL Load | Penta Mod 6AX 2 Way Switch 1M SBL Load") },
      ] },
      { slug: "roma-urban", title: "Roma Urban Switches", blocks: [
        { name: "Switches Black", items: L("Roma Urban 10A 1 Way Switch Black | Roma Urban 10A 2 Way Switch Black | Roma Urban 20A 1 Way Switch Black (With Ind) | Roma Urban 20A 1 Way Switch (With Ind) 1M Black | Roma Urban 20A 2 Way Switch Black | Roma Urban 3M Foot Light (Cool Day) Black") },
        { name: "Switches G. Black", items: L("Roma Urban 10A 1 Way Switch G. Black | Roma Urban 10A 2M Bell Push G. Black (With Ind) | Roma Urban 10A 2 Way Switch G. Black | Roma Urban 10A Bell Push Switch G. Black | Roma Urban 20A 1 Way Switch G. Black (With Ind) | Roma Urban 20A 2 Way Switch G. Black | Roma Urban 3M Foot Light (Cool Day) G. Black | Roma Urban Blank Plate G. Black") },
        { name: "Sockets and Regulators Black", items: L("Roma Urban 100W Tiny 5 Step Regulator 2M Black | Roma Urban 6A/16A 3 Pin Socket 2M Black | Roma Urban 6A 3 Pin Socket 2M Black") },
        { name: "Sockets and Regulators G. Black", items: L("Roma Urban 4 Step Regulator 1M G. Black | Roma Urban 5 Step Regulator 2M G. Black | Roma Urban 6A/16A 3 Pin Socket 2M G. Black | Roma Urban 6A 3 Pin Socket 2M G. Black") },
        { name: "Plates G. Pure White", items: T((m) => `Roma Urban ${m} Plate G. Pure White`, ROMA_M) },
        { name: "Plates Aqua Blue Glass", items: T((m) => `Roma Urban ${m} Plate (Aqua Blue Glass)`, ROMA_M) },
        { name: "Plates Starline Copper", items: T((m) => `Roma Urban ${m} Plate Starline Copper`, ROMA_M) },
        { name: "Switches White", items: L("Roma Urban 10A 1 Way Switch White | Roma Urban 10A 2 Way Switch White | Roma Urban 1M Blank Plate White | Roma Urban 20A 1 Way Switch (With Ind) White | Roma Urban 3M Foot Light White") },
        { name: "Sockets White", items: L("Roma Urban 100W Tiny 5 Step Fan Regulator 2M White | Roma Urban 6A/16A 3 Pin Socket White | Roma Urban 6A 3 Pin Socket White | Roma Urban 6A 3 Pin Socket (Silver)") },
        { name: "Plates White", items: T((m) => `Roma Urban ${m} Plate (With Cu. White)`, ["12M", "16M", "18M", "2M", "3M", "4M", "6M", "8M"]) },
      ] },
      { slug: "rider", title: "Rider Switches", blocks: [
        { name: "Switches and Sockets", items: L("Rider 16AX 1 Way Switch Slim 200W SBL Load | Rider 3 Pin Round Socket (W.S) 6A 240V | Rider 6A/16A Twin Socket W.H | Rider 6A Bell Push Slim | Rider 6AX 1 Way Switch Slim 100W SBL Load | Rider 6AX 2 Way Switch Slim 100W SBL Load | Rider 32A Mega 1 Way Switch 2M | Rider Neon Indicator RD 1M") },
        { name: "Plates Regency Glossy", items: T((n) => `${n} Module Plate Regency Glossy`, [2, 4, 6, 8, 12, 16, 18]) },
      ] },
      { slug: "accessories", title: "Accessories", blocks: [
        { name: "Bells", items: L("Electronic Ding Dong Door Bell | Electronic Ding Dong Door Bell (Single Tune) | Musical Mantra Bell (10 S. Tune) With (V.C) | Electronic Ding Dong Door Bell with Resettable Fuse") },
        { name: "Accessories", items: L("Anchor Tapes | 16A 3 Pin Plug Top | 6A 3 Pin Top | 6A/16A S S Combined Box | 32A Surface DP Switch (W. Neon White) | 16A 240V Porcelain Fuse Unit Pilot | 16A 415V Porcelain Fuse Unit Pilot | 16A Dyna Flexicord Socket 4 Mtr | 6A Cherry Flexicord 2 Pin 4 Mtr | Cherry Flexicord 2 Pin 8 Mtr | 6A Dyna Flexi Cord 2P Socket | 6A Dyna Flexi Cord 2P 8 Mtr Socket | Dyna Flexicord 2 Pin 4 Mtr Smart | Power Strip 6A 4 Socket + 1 Switch 1.5 M | Spike Guard 6A 2P Socket | 6A 2 Socket Spike Guard Smart | Water Tank Alarm") },
        { name: "Fuse Units", items: L("Fuse Unit 32A 415V UNO Porcelain Unit | Fuse Unit 63A 415V UNO Porcelain Unit") },
      ] },
    ],
  },
  { slug: "oci-cables", name: "OCI Cables", color: "#6B4FA0", subtitle: "Cables", divisions: [] },
];

// Home-page logo tiles (order as shown).
export const heroBrands = ["finolex", "panasonic", "rr-kabel", "oci-cables"];

export const PHONE_DISPLAY = "98480 13076";
export const PHONE_TEL = "+919848013076";
export const WHATSAPP = "919848013076";
export const EMAIL = "mkb.hind@gmail.com";

export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const blockSections = (b: Block): Section[] => (isGroup(b) ? b.sections : [b]);
export const divisionCount = (d: Division) =>
  d.blocks.reduce((n, b) => n + blockSections(b).reduce((m, s) => m + s.items.length, 0), 0);
export const totalProducts = companies.reduce((n, c) => n + c.divisions.reduce((m, d) => m + divisionCount(d), 0), 0);
export const findDivision = (company: string, division: string) => {
  const c = companies.find((x) => x.slug === company);
  const d = c?.divisions.find((x) => x.slug === division);
  return c && d ? { company: c, division: d } : null;
};
export const bannerSrc = (company: string, division: string, name: string) =>
  `/images/${company}-${division}/banner-${slugify(name)}.jpg`;
