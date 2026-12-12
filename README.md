# Hindustanagencies

Build a static product-catalog website (no backend, no login, no database) for "Hindustan Agencies", a wholesale electrical distributor in Guntur, Andhra Pradesh. It is a digital catalog of products by brand and division. There are NO prices anywhere: every product has a "Call for quote" button.

STACK/ROUTING: React + TypeScript + Tailwind. Put all catalog data in one typed file src/data/catalog.ts so it is easy to edit. Routes: "/" (home) and "/:company/:division" (e.g. /finolex/pipes, /rr-kabel/single-core). Smooth page changes (use the View Transitions API where available, with a plain fade fallback; respect prefers-reduced-motion). Fully responsive.

LOOK: palette navy #13203A (ink), copper #B8651F (accent), page background #F1F3F6, white cards, soft grey borders. Fonts: "Bricolage Grotesque" for headings, "Instrument Sans" for body. Header is a dark navy gradient with a subtle dotted pattern and a soft copper glow at the top-right.

HOME PAGE: top bar with "Hindustan Agencies" (small line: "Guntur, Andhra Pradesh") and a copper pill button "Call 98480 13076". Hero: headline "Electrical supplies for every project, since 1958." and sub-text "Browse what we stock from our trusted brands. Call us for stock and quotes." Below it a row of 4 white logo tiles (Finolex, Panasonic, RR Kabel, OCI Cables) and a stats row: "1958 – Serving since", "5 – Brands", "<total product count>+ – Products listed" (compute from data), "Guntur – Andhra Pradesh". Then a section "Our companies" with one card per company (Finolex, RR Kabel, Panasonic, Anchor, OCI Cables). Each card has a white logo band at the top, a thin top border in the brand colour, a one-line subtitle, a list of its divisions (each a link with a small chevron; divisions without products yet show a muted "Coming soon" tag and are not clickable) and a "N divisions" count. Cards lift slightly on hover. Brand colours: Finolex #C8372D, RR Kabel #E08A1E, Panasonic #1C4FA0, Anchor #2B8A6E, OCI Cables #6B4FA0. Subtitles: Finolex "Pipes, cables, lighting and more"; RR Kabel "Wires and cables"; Panasonic "Electrical and home products"; Anchor "Switches and accessories, by Panasonic"; OCI Cables "Cables". OCI Cables has no divisions yet: show it as an empty card ("Divisions will be added soon").

LOGOS: Do not invent or redraw logos. Use image slots at public/images/logos/<brand>.png (finolex, panasonic, rr-kabel, anchor, oci-cables); until a file exists, show the brand name as bold text in the brand colour. Finolex Pipes (/finolex/pipes) should use its own logo slot public/images/logos/finolex-pipes.png, falling back to the Finolex slot.

DIVISION PAGE: "‹ All companies" back link, the company logo, the division title, "N products. Call us for stock and a quote.", a search box (matches ALL typed words, case-insensitive, hides empty sections and shows "No product matches your search. Call us and we will help you find it." when nothing matches), and a horizontally scrollable row of section jump buttons (smooth scroll). Then each section: a heading with the section name and item count in grey (singular "1 item"), a coloured underline in the division's brand colour, an optional description paragraph (only Conduit Pipes has one, see data), ONE wide banner image slot, then the products as a plain two-column list (one column on mobile): each row = product name on the left and a small outlined copper "Call for quote" pill on the right. NO per-product images. Banner slot rules: file path public/images/<company>-<division>/banner-<section-slug>.jpg (division folder = route with "/" replaced by "-", e.g. images/finolex-pipes/banner-conduit-pipes.jpg; section slug = lowercase, non-alphanumerics to "-"). The banner box keeps the photo's own shape (aspect ratio clamped between 2.2:1 and 4:1, max height 420px), never crops it, and fills leftover space with a soft blurred copy of the same photo. If no file exists show a plain soft grey-blue gradient box. Some sections are GROUPED under one shared banner: the group heading is shown once with one banner, and the member sections appear below it as small sub-headings with their own lists (see "GROUP" in the data).

CALL-FOR-QUOTE: every "Call for quote" button, the header "Call 98480 13076" button and a floating "Call for quote" button (bottom right) behave like this: on a phone, dial tel:+919848013076; on desktop open a small dialog with the product name (if any), the big number 98480 13076, a "Copy number" button, a "Message on WhatsApp" link (https://wa.me/919848013076?text=<url-encoded "Hello, I would like a quote for: <product>">) and a "Send an email" link (mailto:mkb.hind@gmail.com with subject "Quote request: <product>"), and a Close button.

FOOTER: three columns. "Hindustan Agencies – Distributors of Finolex, Panasonic, RR Kabel and OCI Cables." / "Visit us: Dn.No 18-6-48, Stadium Road, Guntur - 522003, Andhra Pradesh" with a "Get directions" link to a Google Maps search for "Hindustan Agencies Stadium Road Guntur 522003" / "Get a quote: 98480 13076 and mkb.hind@gmail.com". Small line: "Prices are not listed. Call or email for a quote."

DATA FORMAT NOTES. Below, "# X" = company, "## Title [route]" = division page, "### Name" = section, "#### Name" = sub-section inside a GROUP. Items inside a list are separated by " | ". Where I write a template with {x}, create one product per listed value, using exactly the template text as the product name. Use the product names EXACTLY as written (including capitalisation, brackets and quotes). Do not add, rename or drop products.

# Finolex  (colour #C8372D)
## Finolex Pipes [finolex/pipes]
### Conduit Pipes — description: "For concealed and surface electrical wiring, telecommunication and cable ducting, Finolex conduits are the optimal choice. These conduits come in Black, Grey and Ivory colors and are fire and impact resistant. They have a smooth inner surface that allows easy wire installation." — items: 19mm LMS RPVC Socket Conduit Pipe (1.2mm) | 19mm MMS RPVC Socket Conduit Pipe (1.5mm) | 19mm HMS RPVC Socket Conduit Pipe (2.0mm) | 25mm LMS RPVC Socket Conduit Pipe (1.2mm) | 25mm MMS RPVC Socket Conduit Pipe (1.5mm) | 25mm HMS RPVC Socket Conduit Pipe (2.0mm) | 32mm LMS RPVC Socket Conduit Pipe (1.2mm) | 32mm MMS RPVC Socket Conduit Pipe (1.5mm) | 32mm HMS RPVC Socket Conduit Pipe (2.0mm)
### Bend Slip Type: 19mm Slip Type Bend | 25mm Slip Type Bend (1.5mm) | 25mm Coupler Ivory
### Circular Box: 19mm 1-Way Circular Box | 19mm 2-Way Circular Box Angle | 19mm 2-Way Circular Box Through | 19mm 3-Way Circular Box Tee | 19mm 4-Way Circular Box Intersection | 25mm 1-Way Circular Box | 25mm 1-Way Circular Box (PP) | 25mm 2-Way Circular Box Angle | 25mm 2-Way Circular Box Angle (PP) | 25mm 2-Way Circular Box Through | 25mm 3-Way Circular Box Tee | 25mm 3-Way Circular Box Tee (PP) | 25mm 4-Way Circular Box Intersection | 25mm 4-Way Circular Box Intersection (PP)
### Deep Circular Boxes: 19mm 1-Way Deep Circular Box Terminal | 19mm 2-Way Deep Circular Box Angle | 19mm 2-Way Deep Circular Box Through | 19mm 3-Way Deep Circular Box Tee | 19mm 4-Way Deep Circular Box Intersection | 25mm 1-Way Deep Circular Box Terminal | 25mm 2-Way Deep Circular Box Angle | 25mm 2-Way Deep Circular Box Through | 25mm 3-Way Deep Circular Box Tee | 25mm 4-Way Deep Circular Box Intersection
## Finolex Lighting [finolex/lighting]
### GROUP "Battens" (one shared banner)
#### TS Batten: 5W Batten | 9W Batten | 20W Batten (40 Pack) | 22W Batten (40 Pack) | 25W Batten | 36W Batten 4FT | 50W Batten
#### NXG Batten: 25W Batten | 36W Batten | 40W Batten
### GROUP "Bulbs" (one shared banner)
#### Sensor Bulb: Sensor Bulb 9W
#### Inverter Bulb: 9W Inverter Bulb | 15W Inverter Bulb
#### High Beam: 0.5W LED Bulb (W/R/B/G/Y/P/WW) | 3W LED Bulb | 5W LED Bulb | 7W LED Bulb | 9W LED Bulb
#### LED Bulb B22/65K: 12W LED Bulb | 15W LED Bulb | 18W LED Bulb | 23W LED Bulb
#### Higher Watts: 30W DOB Bulb | 40W DOB Bulb | 50W DOB Bulb
### Junction Light: 3W Junction 65K/27K | 3W Junction B/G/R | 7W Junction 65K
### Spotlight: 2W Spot (Warm/White/Blue/Green/Pink/Red)
### PVC Panels: 9W Round/Square 65K | 12W Round/Square 65K | 15W Round/Square 65K | 20W Round/Square 65K
### PVC Panels Tri Colour: 12W Round Tri Colour | 15W Round Tri Colour
### Eco Street Light PVC: Eco Street Light 24W | Eco Street Light 35W | Eco Street Light 50W
### Eco Flood Light: Eco Flood Light 50W | Eco Flood Light 100W
### Bulk Head: Bulk Head 10W | Bulk Head 20W
### Rope: 120 LED Rope Light 1 Mtr (WW/R/B/G/P) | Rope Adapter
### Surface Light: 8W Round 65K | 15W Round 65K | 20W Round 65K
### 2x2 Panel: 36W 2x2 LED Backlite Slim Panel 6500K
## Fans, Geysers and Other Accessories [finolex/fans-geysers-accessories]
### Ceiling Fans: Smasher 1S | Torrence 1S | Ecosport 1S | 600mm Torrence | 900mm Torrence | Torrence Deco 1S | Ecosport Deco 1S | Jubito 1S | Jubito Metallic 1S | Alessandra NXG 1S
### Table, Wall and Pedestal Fans: Krayer NS Table Fan | Krayer NS Wall Fan | Krayer NS Pedestal Fan | Krayer HS Table Fan | Krayer HS Wall Fan | Krayer HS Pedestal Fan
### Barney Fans: 150mm (6") Barney HS | 230mm (9") Barney NS | 230mm (9") Barney HS | 300mm (12") Barney NS
### Blowing Fans: 150mm (6") Blowing | 200mm (8") Blowing | 250mm (10") Blowing
### Smasher Fans: 150mm (6") Smasher | 200mm (8") Smasher | 250mm (10") Smasher
### Smasher Nuvo Fans: 150mm (6") Smasher Nuvo | 200mm (8") Smasher Nuvo
### Iron Boxes: Dry Iron Fionn NXG 1000W | Dry Iron Fionn 1000W | Dry Iron Maglev 1000W | Dry Iron Cupid 1000W | Dry Iron Quinto 1000W | Steam Iron 1600W
### Immersion Heaters: Finolex IH 1000W | Finolex IH 1500W | FIH10 02 1000W | FIH15 02 1500W
### Geysers: Diazo Geyser 3 Ltr | Quomodo Geyser 3 Ltr | Quomodo Geyser 5.9 Ltr | Alessandro Geyser 3 Ltr | Velikan Geyser 6 Ltr | Velikan Geyser 10 Ltr | Velikan Geyser 15 Ltr | Velikan Geyser 25 Ltr | Jubito NXG Geyser 10 Ltr | Jubito NXG Geyser 15 Ltr | Jubito NXG Geyser 25 Ltr
## Switch and Switchgear [finolex/switch-switchgear]
### Metal Box: 2M Metal Box | 3M Metal Box | 4M Metal Box | 6M Metal Box | 8M Metal Box | 8M SQ Metal Box | 12M Metal Box | 16M Metal Box | 18M Metal Box
### Accessories: Spike Guard - 1.5 Mtrs | Spike Guard - 2.5 Mtrs | Spike Guard - 5 Mtrs | Modular Ceiling Rose | Fancy Angle Holder | Fancy Batten Holder | 32A Surface DP | Power Extension - 2 Pin 4 Mtrs | Power Extension - 3 Pin 4 Mtrs | Power Extension - 2 Pin 8 Mtrs | Power Extension with Handle - 2 Pin 4 Mtrs | Power Extension with Handle - 3 Pin 4 Mtrs | Power Extension with Handle - 2 Pin 8 Mtrs | 4*4 Spike Guard 1.5 Mtrs | 4*4 Spike Guard 2.5 Mtrs | 4*4 Spike Guard 5 Mtrs | Square Plate Angle Holder | Square Plate Batten Holder | Square Plate Ceiling Rose | Pendant Holder | Ding Dong Bell Arch | Ding Dong Bell Sky | 3 Pin Plug Top - 6A 240V (ISI) | 3 Pin Plug Top - 16A 240V (ISI) | Finolex S S Combined with Box 4 Hole | Finolex Double S S Combined with Box | Tape All Colours
### MCB: MCB SP C (6A - 32A) | MCB SP C-40A | MCB SP C-50A | MCB SP C-63A | MCB DP C (6A - 32A) | MCB DP C-40A | MCB DP C-50A | MCB DP C-63A | MCB TP C (6A - 32A) | MCB TP C-40A | MCB TP C-50A | MCB TP C-63A | MCB FP C (6A - 32A) | MCB FP C-40A | MCB FP C-50A | MCB FP C-63A
### Isolators: DP 40A Isolator | DP 63A Isolator | FP 40A Isolator | FP 63A Isolator
### Distribution Boards: 4 Way PSDB with 63A Selector Switch | 6 Way PSDB with 63A Selector Switch | 4 Way SPN Double Door Distribution Board | 6 Way SPN Double Door Distribution Board | 8 Way SPN Double Door Distribution Board | 12 Way SPN Double Door Distribution Board | 16 Way SPN Double Door Distribution Board | Acrylic Door DB 6 Way | Acrylic Door DB 9 Way | Acrylic Door DB 13 Way | 4 Way TPN Double Door Horizontal DB | 6 Way TPN Double Door Horizontal DB | 8 Way TPN Double Door Horizontal DB | 30/20Amp SPN ACCL | P & S 20A SPN DB (AC Box)
## Finoultra Cable [finolex/finoultra-cable]
### Cable: Finoultra 90mtr

# RR Kabel  (colour #E08A1E)
## Single Core Wires [rr-kabel/single-core]
Sections (one per product), item name template "{product} {size} sq.mm ({length} mtr)":
### Superex Green HR+FR / ### Firex LSOH-EBXL / ### Flamex HR+FR / ### Q1 Flame Retardant: sizes 0.75, 1, 1.5, 2.5, 4, 6 with length 90; sizes 10 and 16 with length 100.
### FR HSF / ### RR FR-LSH / ### LSOH-EBXL: sizes 0.75, 1, 1.5, 2.5, 4, 6, 10, 16, all with length 200.
## Flexibles - Multi Core (100 mtr) [rr-kabel/flexibles]
Template "Flexible {c} Core {size} sq.mm (100 mtr)". Sections "1 Core", "2 Core", "3 Core", "4 Core". Sizes for 1, 3 and 4 Core: 0.5, 0.75, 1, 1.5, 2.5, 4, 6, 10, 16, 25, 35, 50, 70, 95, 120. Sizes for 2 Core: 0.5, 0.75, 1, 1.5, 2.5, 4, 6, 10, 16, 25.
## Co-X Cable [rr-kabel/co-x]
### Co-X Cable: RG59 F Co-X Cable (90 mtr) | RG59 F Co-X Cable (305 mtr) | RG6 F Co-X Cable (90 mtr) | RG6 F Co-X Cable (305 mtr) | RG11 F Co-X Cable (90 mtr) | RG11 F Co-X Cable (305 mtr)
## LAN Cable [rr-kabel/lan]
### LAN Cable: CAT 5e LAN Cable (100 mtr) | CAT 5e LAN Cable (305 mtr) | CAT 6 LAN Cable (100 mtr) | CAT 6 LAN Cable (305 mtr)
## Speaker Cable [rr-kabel/speaker]
### Speaker Cable (TWPL): template "Speaker Cable TWPL 2C x {s} sq.mm Transparent (90 mtr)" for s in 0.50, 0.75, 1.0, 1.5, 2.5
## Telephone Cable [rr-kabel/telephone]
### Telephone Cable (0.5mm): template "Telephone Cable 0.5mm {n} Pair (90 mtr)" for n in 1, 2, 3, 4, 6, 10, 20
## Submersible Flat Cable [rr-kabel/submersible]
### Submersible Flat Cable: template "3 Core Submersible Flat Cable {s} sq.mm (per mtr)" for s in 1.5, 2.5, 4, 6, 10, 16, 25

# Panasonic  (colour #1C4FA0)
## Panasonic Lighting [panasonic/lighting]
### Battens: 5W LED Batten Thea Ace 6500K | 10W LED Batten Thea Ace 6500K | 20W LED Batten Thea Ace 6500K | 22W LED Batten | 24W LED Batten Thea Ace 6500K | 36W LED Batten Thea Ace 6500K | 40W LED Batten Alu Thea Ace 6500K | 50W LED Batten Thea Ace 6500K | 70W LED Batten 6500K | 100W LED Batten 6500K
### LED Night Lamp Light: 0.5W LED Night Lamp Light (W/PK/BL/GN/YW/WW)
### LED Bulbs Range: 3W LED Bulb 6500K | 5W LED Bulb 6500K | 7W LED Bulb 6500K | 9W LED High Beam Bulb 6500K | 12W LED Bulb 240D 6500K | 15W LED Bulb 240D 6500K | 18W LED Bulb 240D 6500K | 23W LED Bulb 6500K | 30W LED Bulb 6500K | 40W LED Bulb 6500K | 50W LED Bulb 6500K | 70W LED Bulb 6500K
### Emergency Bulb: 9W Emergency Bulb | 12W Emergency Bulb
### Spot Light: 2W LED Spot Light (W/WW/R/G/B)
### Sensor Bulb: 9W LED Sensor Bulb
### LED Rope Lights: LED Rope Light 45 Mtrs (120 LED) 3K/4K/65K/BL/GN/PN | LED Rope Light 100 Mtrs (120 LED) 3K/4K/65K/BL/GN/PN | LED Rope Light 18 Mtrs (120 LED) Tri Col | LED Rope Light 20 Mtrs (60W) RMT | LED Rope Light 20 Mtrs (120 LED) | Rope Kit
### Strip Light Range: 25W LED Strip Light 60 LED 5 Mtrs IP20 RD/GR/BL | 25W LED Strip Light 60 LED 5 Mtrs IP65 WH/WW | 25W LED Strip Light IP65 R/G/B | 36W LED Strip Light DC 120 LED 5 Mtrs 3K/4K/65K/RGB | 60W LED Strip Light DC 240 LED 5 Mtrs 3K/4K/65K/RGB | LED Strip RGB with Remote
### Drivers for Strip Light: 120 LED 3A Driver | 240 LED 5A Driver | 240 LED 10A Driver | 240 LED 14A Driver | 24W LED Strip Driver | 24W LED Strip Driver IP20 | 24W LED Strip Driver IP65
### Flood Lights: "{w}W LED Flood Light 6500K" for w in 20, 30, 50, 100, 150, 200
### PC Street Lights Range: 20W LED PC Street Light 6500K | 30W LED PC Street Light 6500K | 50W LED PC Street Light 6500K | 50W Day & Night Sensor Street Light
### Deep Recessed COB Light: "{w}W LED Deep COB Down Light Recess (RG/GBK/YW) 3K/4K/65K" for w in 7, 12, 18
### Deep Recessed COB Light (Tri CCT) White: "{w}W Deep Recessed COB Light Tri CCT White" for w in 7, 12, 18
### LED Down Light: 5W LED Down Light Round 30K/65K | 10W LED Down Light Round 6500K | 15W LED Down Light Round 6500K | 20W LED Down Light Round 6500K
### LED Down Light Tri CCT: 5W LED Down Light Tri CCT Round | 10W LED Down Light Tri CCT Round | 10W LED Down Light RBV | 15W LED Down Light Tri CCT Round | 15W LED Down Light RBV | 20W LED Down Light Tri CCT Round
### Anora Slim Hybrid PC Down Light R3: "{w}W LED Anora Slim Down Light 6500K R3" for w in 5, 10, 12, 15, 20
### Anora Slim Hybrid PC Down Light R4: "{w}W LED Anora Slim Down Light 6500K R4" for w in 5, 10, 12, 15, 20
### Anora Slim Hybrid PC Down Light Tri CCT R3: "{w}W LED Anora Slim Down Light Tri CCT" for w in 5, 10, 12, 15, 20
### LED Concealed Down Light: 5W LED Concealed Down Light 3000K | 5W LED Concealed Down Light 6500K | 7W LED Concealed Down Light 6500K | 9W LED Concealed Down Light 6500K | 12W LED Concealed Down Light 6500K
### LED Concealed Down Light Tri CCT: 5W LED Concealed Down Light Tri CCT Round | 7W LED Concealed Down Light Tri CCT Round | 7W LED Concealed Down Light (R,B,V/W,R,P) Round | 9W LED Concealed Down Slim Light Tri CCT | 9W LED Concealed Down Light (R,B,V/W,R,P) Round
### Step LED Panel Light Alu: "{w}W LED Step Panel Light Alu" for w in 3, 5, 10, 15, 20, 24
### Rimless Surface Panel Light: "{w}W LED Rimless Surface Panel Light Round 6500K" for w in 6, 12, 18, 24
### Rimless Surface Panel Light Tri CCT: "{w}W LED Rimless Surface Panel Light Round Tri CCT" for w in 6, 12, 18, 24
### Honeycomb Tri CCT: "{w}W LED Honeycomb Round Light Tri CCT Rose Gold" for w in 8, 12, 18
### Panel Light: 2x2 36W LED Base Light | 2x2 40W LED Base Light | 2x2 36W Clamps (4 Pcs Set)
### Modular Surface Light: 3W Surface RGB Light | 5W Surface Light | 5W Surface Light Colour | 7W Dual Colour Junction Box

# Anchor  (colour #2B8A6E)
## Ziva Switches [anchor/ziva]
### Switches: Ziva 16A 1W Switch (W.Ind) | Ziva 16A 2W Switch | Ziva 32A DP 1W 2M Switch | Ziva 6A 1W Switch | Ziva 6A 2W Switch | Ziva 6A Bell Push Switch 1M | Ziva Blank Plate Single | Ziva Indicator LED (Red) 1M
### Sockets and Regulators: Ziva 100W Tiny 4 Step Regulator 1M | Ziva 100W Tiny 5 Step Regulator 2M | Ziva 6A/16A Twin Socket | Ziva 6A 3 Pin Socket (W/O Shutter) | Ziva LED Foot Light 2M (Cool Day)
### Plates: Ziva 12M Plate (With B.F) | Ziva 12M Plate (With S.B) | Ziva 16M Plate (With B.F) | Ziva 16M Plate (With S.B) | Ziva 18M Plate (With B.F) | Ziva 18M Plate (With S.B) | Ziva 1M Plate (With S.B) | Ziva 2M Plate (With B.F) | Ziva 2M Plate (With CH.C) | Ziva 3M Plate (With B.F) | Ziva 3M Plate (With S.B) | Ziva 4M Plate (With B.F) | Ziva 4M Plate (With S.B) | Ziva 6M Plate (With B.F) | Ziva 6M Plate (With S.B) | Ziva 8(H)M Plate (With CH.C) | Ziva 8M Plate (With B.F) | Ziva 8(V)M Plate (With S.B)
### Surface Boxes: "Ziva {m} Surface Box with Plate" for m in 12M, 2M, 3M, 4M, 6M, 8(H)M, 8(V)M
## Penta Modular Switches [anchor/penta-modular]
### Zen Switches: Penta Mod Zen 10A 2W Switch | Penta Mod Zen 3M F.T (Gina Plate) | Penta Mod Zen 10A 1W Bell Switch (W.Ind) | Penta Mod Zen 10A 1W Switch | Penta Mod Zen 10A Bell Switch (W.Ind) | Penta Mod Zen 16A 1W Switch | Penta Mod Zen 16A 1W Switch (W.Ind) | Penta Mod Zen 2 Way Switch | Penta Mod Zen 32A 1W Switch 2M (W.Ind)
### Gina Plates: "Penta Mod Gina {m} Plate (With S.B)" for m in 12M, 16M, 18M, 2M, 3M, 4M, 6M, 8(H), 8(SQ)
### Sockets and Regulators: Penta Mod 100W Tiny 4 Step Regulator 1M | Penta Mod 100W Tiny 5 Step Regulator 2M | Penta Mod 6/16A Twin Socket 2M | Penta Mod 6A 3 Pin Socket (W/O Shutter) 2M | Penta Mod Blank Plate Single | Penta Mod Indicator LED (Red) 1M | Penta Mod Zen 4 Socket + 1 Switch Spike Guard 2 Mtrs
### Regular Switches: Penta Mod 16AX 1 Way Switch 1M 200W SBL | Penta Mod 32A 1 Way DP Switch (W.Neon) 2M | Penta Mod 6A Bell Push 1M | Penta Mod 6AX 1 Way Switch 1M SBL Load | Penta Mod 6AX 2 Way Switch 1M SBL Load
## Roma Urban Switches [anchor/roma-urban]
### Switches Black: Roma Urban 10A 1 Way Switch Black | Roma Urban 10A 2 Way Switch Black | Roma Urban 20A 1 Way Switch Black (With Ind) | Roma Urban 20A 1 Way Switch (With Ind) 1M Black | Roma Urban 20A 2 Way Switch Black | Roma Urban 3M Foot Light (Cool Day) Black
### Switches G. Black: Roma Urban 10A 1 Way Switch G. Black | Roma Urban 10A 2M Bell Push G. Black (With Ind) | Roma Urban 10A 2 Way Switch G. Black | Roma Urban 10A Bell Push Switch G. Black | Roma Urban 20A 1 Way Switch G. Black (With Ind) | Roma Urban 20A 2 Way Switch G. Black | Roma Urban 3M Foot Light (Cool Day) G. Black | Roma Urban Blank Plate G. Black
### Sockets and Regulators Black: Roma Urban 100W Tiny 5 Step Regulator 2M Black | Roma Urban 6A/16A 3 Pin Socket 2M Black | Roma Urban 6A 3 Pin Socket 2M Black
### Sockets and Regulators G. Black: Roma Urban 4 Step Regulator 1M G. Black | Roma Urban 5 Step Regulator 2M G. Black | Roma Urban 6A/16A 3 Pin Socket 2M G. Black | Roma Urban 6A 3 Pin Socket 2M G. Black
### Plates G. Pure White: "Roma Urban {m} Plate G. Pure White" for m in 12M, 16M, 18M, 2M, 3M, 4M, 6M, 8(H)M, 8(S)M
### Plates Aqua Blue Glass: "Roma Urban {m} Plate (Aqua Blue Glass)" for the same m
### Plates Starline Copper: "Roma Urban {m} Plate Starline Copper" for the same m
### Switches White: Roma Urban 10A 1 Way Switch White | Roma Urban 10A 2 Way Switch White | Roma Urban 1M Blank Plate White | Roma Urban 20A 1 Way Switch (With Ind) White | Roma Urban 3M Foot Light White
### Sockets White: Roma Urban 100W Tiny 5 Step Fan Regulator 2M White | Roma Urban 6A/16A 3 Pin Socket White | Roma Urban 6A 3 Pin Socket White | Roma Urban 6A 3 Pin Socket (Silver)
### Plates White: "Roma Urban {m} Plate (With Cu. White)" for m in 12M, 16M, 18M, 2M, 3M, 4M, 6M, 8M
## Rider Switches [anchor/rider]
### Switches and Sockets: Rider 16AX 1 Way Switch Slim 200W SBL Load | Rider 3 Pin Round Socket (W.S) 6A 240V | Rider 6A/16A Twin Socket W.H | Rider 6A Bell Push Slim | Rider 6AX 1 Way Switch Slim 100W SBL Load | Rider 6AX 2 Way Switch Slim 100W SBL Load | Rider 32A Mega 1 Way Switch 2M | Rider Neon Indicator RD 1M
### Plates Regency Glossy: "{n} Module Plate Regency Glossy" for n in 2, 4, 6, 8, 12, 16, 18
## Accessories [anchor/accessories]
### Bells: Electronic Ding Dong Door Bell | Electronic Ding Dong Door Bell (Single Tune) | Musical Mantra Bell (10 S. Tune) With (V.C) | Electronic Ding Dong Door Bell with Resettable Fuse
### Accessories: Anchor Tapes | 16A 3 Pin Plug Top | 6A 3 Pin Top | 6A/16A S S Combined Box | 32A Surface DP Switch (W. Neon White) | 16A 240V Porcelain Fuse Unit Pilot | 16A 415V Porcelain Fuse Unit Pilot | 16A Dyna Flexicord Socket 4 Mtr | 6A Cherry Flexicord 2 Pin 4 Mtr | Cherry Flexicord 2 Pin 8 Mtr | 6A Dyna Flexi Cord 2P Socket | 6A Dyna Flexi Cord 2P 8 Mtr Socket | Dyna Flexicord 2 Pin 4 Mtr Smart | Power Strip 6A 4 Socket + 1 Switch 1.5 M | Spike Guard 6A 2P Socket | 6A 2 Socket Spike Guard Smart | Water Tank Alarm
### Fuse Units: Fuse Unit 32A 415V UNO Porcelain Unit | Fuse Unit 63A 415V UNO Porcelain Unit

# OCI Cables (colour #6B4FA0): no divisions yet.

NOTES: Total should be 637 products. Section/banner images and logos are NOT included yet; build all the slots described above and I will upload the images afterwards.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://hindustanagencies.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/013b05e2-2c6b-454b-9c91-d879e3bc59f7).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
