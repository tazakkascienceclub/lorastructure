window.TX = window.TX || {};
TX.en = {
  meta: { title: "Lora Structure — Long-Range Wireless Sensor Network for Integrated Monitoring", dir: "ltr", name: "English" },
  ui: {
    brand: "Lora Structure", skip: "Skip to content",
    nav: { home: "Home", article: "Article", team: "Research Team", inst: "Institution", gallery: "Gallery", testi: "Testimonials", dash: "Dashboard" },
    theme: "Toggle light/dark mode", lang: "Language", menu: "Menu",
    heroKicker: "Research article · KMI Pondok Modern Tazakka · 2026",
    heroSummary: "An integrated LoRa wireless sensor network built on ESP32 microcontrollers that brings water, electricity and sanitation monitoring of the whole campus into one command center.",
    ctaArticle: "Read the article", ctaDash: "Open the dashboard", scroll: "Scroll",
    statsTitle: "Key figures from the study",
    stats: [
      ["nodes", "Sensor nodes"], ["buildings", "Buildings mapped"], ["dist", "Farthest node (m)"],
      ["marginR2", "Repeater R2 → CC margin (dB)"], ["aloha", "Collision risk of pure ALOHA (%)"], ["energy", "Daily energy saving of the solar node (%)"]
    ],
    homeAboutTitle: "What this study does",
    homeAbout: [
      ["Integrates", "Seven separate monitoring systems — source water, reservoir, filtration, ablution wastewater, R-S-T load imbalance, panels and dormitory sanitation — report to one command center."],
      ["Plans before installing", "Link budget and Fresnel analysis decide where the receiver and the repeater go, using only datasheets and building coordinates."],
      ["Shares the channel", "Fixed addressing, sequence numbers and a beacon-based TDMA schedule remove random-access collisions by design."]
    ],
    homeNote: "Design-stage study: all margins, capacities and energy figures are design values, not field measurements.",
    tabText: "Text", tabPdf: "PDF", toc: "Contents", download: "Download PDF", openNew: "Open PDF in a new tab",
    pdfZoomIn: "Zoom in", pdfZoomOut: "Zoom out", pdfPage: "Page", pdfOf: "of", pdfPrev: "Previous page", pdfNext: "Next page", pdfFit: "Fit width",
    dlOk: "Download started", dlFail: "Could not start the download; opened the PDF in a new tab instead.",
    abstract: "Abstract", keywords: "Keywords", compiledBy: "Compiled by", references: "References",
    figure: "Figure", table: "Table", backTop: "Back to top",
    teamTitle: "Research Team", teamSub: "Starting line-up", compiler: "Compiler", role: "Role", institution: "Institution",
    teamRole: "Compiler of the article", teamProfile: "Short profile not provided yet — placeholder text. Replace it with a one- or two-sentence bio.",
    placeholder: "placeholder", prev: "Previous", next: "Next", pause: "Pause", play: "Play", pick: "Choose member",
    instTitle: "Institution", instFacts: "Facts from the article", instMonitored: "Systems monitored in the article",
    instDesc: "Pondok Modern Tazakka is a modern Islamic boarding school (pesantren) that runs its own water, electrical and sanitation infrastructure for thousands of residents. The authors are students of KMI (Kulliyatul Mu'allimin Al-Islamiyyah) at the pondok.",
    instDescNote: "The description is taken from the article's introduction; the short institution profile, address and year of founding are not in the article — placeholder.",
    galleryTitle: "Gallery", gAll: "All", gDiagram: "Diagrams", gMap: "Maps", gDash: "Dashboard", gLogo: "Logo",
    close: "Close", lbPrev: "Previous image", lbNext: "Next image",
    dashTitle: "Research Dashboard", dashSub: "Results of the design study, drawn from the article's tables and equations.",
    dashKeyTitle: "Key numbers",
    keyCards: [
      ["13", "nodes in 10 buildings", "247–597 m from the CC"],
      ["17.9–34.1 dB", "direct link margin", "at 22 dBm, n = 4.0"],
      ["61.3 dB", "R2 → CC margin", "Apartment Building rooftop"],
      ["22.6 dB", "lowest network margin", "up from 17.9 dB with R2"],
      ["11.2 %", "pure ALOHA collisions", "G ≈ 0.060 Erlang"],
      ["≈ 80 %", "less energy for node N2", "1.72 vs 8.4 Wh/day"]
    ],
    c1Title: "Link margin per node", c1Sub: "Margin = predicted RSSI − sensitivity (−127 dBm). Feasible when ≥ 10 dB.",
    txPower: "Transmit power", routeDirect: "All direct", routeR2: "With repeater R2", threshold: "10 dB threshold", margin: "Margin", dB: "dB", via: "via R2", direct: "direct", lowest: "Lowest margin",
    c2Title: "Link budget calculator", c2Sub: "Equations (1)–(2): move the sliders to see how distance, exponent, power and walls change the margin.",
    cDist: "Distance (m)", cN: "Path loss exponent n", cPt: "Transmit power (dBm)", cIndoor: "Indoor node (+10 dB wall loss)", cRepeater: "Elevated antennas (5 dBi at both ends)",
    cRssi: "Predicted RSSI", cMargin: "Link margin", cFeasible: "Feasible (≥ 10 dB)", cMarginal: "Below 10 dB — not feasible", cRange: "Range at −117 dBm design threshold", metres: "m", presetNodes: "Preset: node", presetCustom: "Custom",
    c3Title: "Channel access: ALOHA vs TDMA", c3Sub: "Pure ALOHA success probability e^(−2G) against the channel load G. The design load is marked.",
    c3Aloha: "Pure ALOHA", c3Tdma: "TDMA (by design)", c3Load: "Channel load G (Erlang)", c3Succ: "Packet success (%)", c3Design: "Design load G ≈ 0.060",
    c4Title: "Energy of the solar reservoir node N2", c4Sub: "Daily energy with and without the TDMA sleep schedule.",
    c4Awake: "Always awake", c4Tdma: "TDMA schedule", whDay: "Wh/day", c4Days: "days without sun (2 × 18650, safety factor 2)",
    c5Title: "TDMA slot usage", c5Sub: "Each 5-minute cycle has 600 slot opportunities.", c5Used: "used", c5Free: "free for expansion", slots: "slots",
    c6Title: "Repeater candidates", c6Sub: "Margins at 22 dBm: repeater → CC (n = 2.9) and weakest node → repeater (n = 4.0).",
    c6a: "R → CC margin", c6b: "Weakest node → R margin",
    sortHint: "Click a column header to sort.",
    tblNode: "Node", tblApp: "Monitoring application", tblBld: "Building / site", tblElev: "Elev. (m)", tblDist: "Dist. (m)", tblPlace: "Placement / interval", tblRssi: "Pred. RSSI (dBm)", tblMargin: "Margin (dB)",
    out: "Outdoor", in: "Indoor", min: "min", s: "s", alt: "Alternative", sel: "Selected (active)",
    limTitle: "Limitations of the study",
    limIntro: "The design rests on several assumptions that will be tested during implementation. All margins, capacities and energy figures are design values, not measurements from an installed system.",
    dataTables: "Data tables", t1Cap: "Node inventory and direct node → CC link budget (n = 4.0; S = −127 dBm)",
    sources: "Source: Tables 1–4 and Chapter 4 of the article."
  },
  apps: { source: "Source water (pump house)", reservoir: "Main reservoir", inlet: "Reservoir inlet filtration", ablution: "Ablution wastewater filtration", rst: "R-S-T load imbalance (3-phase panel)", panel: "3-phase electrical panel", dorm: "Dormitory sanitation", filtration: "Water filtration" },
  figs: {
    fig1: "Figure 1. LoRaStructure design stages.",
    fig2: "Figure 2. LoRaStructure architecture: ESP32 + E220 nodes, repeater R2 on the Apartment Building rooftop, and the command center in the BLK building.",
    fig3: "Figure 3. Layout of nodes (N), candidate repeaters (R), and the command center (CC) in the BLK building, based on building coordinates; values in parentheses are ground elevations (m), and orange lines are routes through R2.",
    fig4: "Figure 4. LoRaStructure command center dashboard in demo mode (simulated data from design values): 13 active nodes, four of them via repeater R2, with a critical R-S-T load imbalance alert at N5 (three-phase panel of the Az-Zaky Mosque).",
    logo: "Logo of Pondok Modern Tazakka (from the article's cover)."
  },
  figCat: { fig1: "diagram", fig2: "diagram", fig3: "map", fig4: "dash", logo: "logo" },
  tbl: {
    t2: { cap: "Table 2. Evaluation of candidate repeater sites (node → R: n = 4.0; R → CC: n = 2.9).",
      head: ["Candidate", "Ground elevation (m) / distance to CC (m)", "R → CC margin (dB)", "Weakest node → R: node / margin (dB)", "0.6 r₁ R → CC (m)", "Status"],
      names: ["R1 Az-Zaky Mosque tower", "R2 Apartment Building rooftop", "R3 Reservoir water tower"] },
    t3: { cap: "Table 3. TDMA slot schedule (30 s frame, 60 slots × 0.5 s, 10-frame cycle = 5 minutes).",
      head: ["Slot", "Device (address)", "Function", "Frequency"],
      rows: [
        ["0", "CC (0x0000)", "Synchronization beacon", "Every frame"],
        ["1–4", "N5–N8 (0x0105–0x0108)", "Electrical data (N5, N6 → R2)", "Every frame"],
        ["5–6", "R2 (0x00F4)", "Relay of N5, N6 → CC", "Every frame"],
        ["7–15", "N1–N4, N9–N13", "Water, filtration, and sanitation data (N2, N3 → R2)", "Frame 0"],
        ["16–17", "R2 (0x00F4)", "Relay of N2, N3 → CC", "Frame 0"],
        ["18–19", "N5–N8", "Reserved for event alarms", "Every frame"],
        ["20–59", "–", "Reserved for expansion", "–"]
      ] },
    t4: { cap: "Table 4. Design values and field test acceptance criteria for each link.",
      head: ["Link", "Margin at 22 dBm (dB)", "Margin at 10 dBm (dB)", "Status / criterion"],
      rows: [
        ["N1, N4, N7–N13 → CC (direct)", "22.6–34.1", "10.6–22.1", "Target: margin ≥ 10 dB, PDR ≥ 95%"],
        ["N2, N3 → R2 → CC", "28.3 / 61.3", "16.3 / 49.3", "Target: margin ≥ 10 dB, PDR ≥ 95%"],
        ["N5, N6 → R2 → CC (indoor)", "37.0–39.4 / 61.3", "25.0–27.4 / 49.3", "Target: margin ≥ 10 dB, PDR ≥ 95%"],
        ["N2, N3, N5, N6 → CC (direct)", "17.9–20.0", "5.9–8.0", "Baseline: not feasible at 10 dBm without R2"]
      ],
      note: "The acceptance criteria follow the design margin threshold (Chapter 3.IV) and the reliability reported for scheduled multi-hop networks [14]." },
    t1note: "Note: distances are calculated from building coordinates relative to the CC; elevations are ground elevations, excluding building and mast heights. Outdoor = antenna outdoors; Indoor = node in the panel room (10 dB extra loss). The Madinah building (KMI office) and Student Affairs and Development Department have no nodes. Margins are for direct links; final routes are set in Chapter 4.III."
  },
  team: {
    badge: "Compiler", roleLabel: "Role", instLabel: "Institution"
  },
  lim: [
    "The exponents n = 4.0 and n = 2.9 come from the literature and have not yet been calibrated locally.",
    "The 10 dB wall loss for panel nodes is assumed.",
    "Elevations are ground elevations; building heights, mast heights, and the terrain between buildings have not been surveyed.",
    "Time on air (ToA) is estimated from the bit rate.",
    "Channel 23 (433.125 MHz) lies within the 433.05–434.79 MHz band allowed for LPWAN devices in Indonesia [22], but the permitted transmit power must still be checked against 22 dBm before permanent operation; the design keeps at least 10 dB of margin at 10 dBm."
  ],
  art: {
    title: "LoRaSTRUCTURE: LONG-RANGE WIRELESS SENSOR NETWORK INFRASTRUCTURE USING ESP32 MICROCONTROLLER FOR INTEGRATED MONITORING SYSTEM",
    short: "LoRaStructure: Long-Range Wireless Sensor Network Infrastructure Using ESP32 Microcontroller for Integrated Monitoring System",
    abstract: "Pondok Modern Tazakka runs several ESP32- and LoRa-based monitoring systems, each built separately: source water, the reservoir, water filtration, ablution (wudhu) wastewater filtration, three-phase (R-S-T) load imbalance, distribution panels, and dormitory sanitation. We designed LoRaStructure, an integrated LoRa wireless sensor network that brings all of these data to a single command center (CC) in the BLK building, using ESP32 microcontrollers and EBYTE E220-400T22D modules (LLCC68, 433 MHz, 22 dBm). Thirteen nodes are placed in ten buildings whose coordinates and elevations were mapped; they lie 247–597 m from the CC and 2–40 m above it (CC elevation 390 m). A log-distance path loss model is used, with n = 4.0 for low antennas in obstructed surroundings and n = 2.9 between elevated antennas. With a receiver sensitivity of −127 dBm at an air rate of 2.4 kbps and a 10 dB minimum fade margin, every node is expected to reach the CC directly with 17.9–34.1 dB of margin. Three candidate repeater sites were compared on link budget, Fresnel clearance, power, and access. Because the transmit power may have to be cut to 10 dBm to meet regulations, a repeater on the Apartment Building rooftop (R2, 61.3 dB margin to the CC) is installed from the start to relay the four nodes whose direct margin is below 22 dB: two reservoir nodes and two panel nodes. This lifts the lowest network margin from 17.9 dB to 22.6 dB and keeps every link at or above 10 dB in the 10 dBm case. The network is a star with one two-hop branch, using fixed addressing (fixed transmission) on channel 23 (433.125 MHz), sequence-numbered packets, and beacon-based TDMA with 30 s frames and 0.5 s slots. At the design load (G ≈ 0.060 Erlang), pure ALOHA would give an 11.2% collision probability per packet; slot scheduling removes this by design. Scheduling also cuts the daily energy use of the solar-powered reservoir node to about 1.7 Wh, against 8.4 Wh if it stayed awake. A web dashboard shows node status, RSSI trends, and alerts.",
    keywords: "LoRa, ESP32, wireless sensor network, repeater placement, link budget, command center",
    sections: [
      { id: "ch1", h: "Chapter 1 — Introduction", blocks: [
        ["p", "A modern Islamic boarding school (pondok pesantren) runs its own water, electrical, and sanitation infrastructure for thousands of residents. At Pondok Modern Tazakka, different teams have built separate IoT monitoring systems for source water, reservoir volume, reservoir inlet filtration, ablution wastewater treatment, three-phase (R-S-T) load imbalance, electrical panels, and dormitory sanitation. Most use ESP32 microcontrollers and LoRa modules, but each has its own receiver, configuration, and dashboard. Operators must check several screens, nothing standardizes addressing or channel use, and every new node raises the chance of packet collisions."],
        ["p", "The site's topography also limits coverage. The command center is planned in the BLK building (elevation 390 m), the lowest monitored location, while the node buildings sit at 392–430 m on the slope to the south, so signals from the farther nodes cross rows of buildings without line of sight. The network therefore has to be planned before installation. We need to decide where the receiver goes, whether repeaters are needed, and how nodes share the channel."],
        ["p", "LoRa has been applied to river and reservoir level monitoring [1,2], clean water distribution [3,4], solar-powered water quality monitoring [5], raw water parameters [6], and three-phase load balance [7], but mostly for one application with one receiver. A campus deployment showed that link performance depends heavily on obstructions and radio settings [8], and other work has used relays or repeaters [9,10], gateway placement optimization [11,12], and multi-hop networks [13–15] to extend coverage. Few studies bring together repeater site selection, addressing and channel scheduling, and energy budgeting for a small campus where many applications report to one control center."],
        ["p", "This study aims to (1) design an integrated LoRa network architecture with an ESP32 in every node, repeater, and gateway; (2) assess whether and where repeaters are needed, using link budget and Fresnel zone analysis; (3) design the topology, addressing, channel, packet format, and access schedule; and (4) evaluate channel capacity and node energy demand analytically, so that LoRa can serve as the backbone of an integrated command center. The work is still at the design stage, and installation and field testing come next. Its main contribution is a simple design procedure that similar institutions can repeat before deployment, because it needs only datasheets, published parameters, and building coordinates."]
      ] },
      { id: "ch2", h: "Chapter 2 — Literature Review", blocks: [
        ["h", "I. LoRa and the E220-400T22D Module"],
        ["p", "LoRa is a chirp spread spectrum modulation that trades data rate for range and low power, which suits small, periodic telemetry [13]. The EBYTE E220-400T22D module (LLCC68 chip) operates at 410.125–493.125 MHz with up to 22 dBm of transmit power and a UART interface. Its manual lists a receive current of 16.8 mA and a sensitivity of about −147 dBm at an air rate of 2.4 kbps [16]; this design takes a more conservative −127 dBm. In fixed transmission mode, each packet starts with the destination address and channel, so several applications can share one channel under different addresses. LoRa water monitoring with ESP32 and similar modules has been reported at various scales [1,2,4]."],
        ["h", "II. ESP32 as the Node Microcontroller"],
        ["p", "The ESP32 combines UART, ADC, I²C, a deep sleep mode, and Wi-Fi in one low-cost chip, so it can act as either a sensor node or a gateway. ESP32–LoRa combinations have been used for solar-powered water monitoring [5], water distribution [3], and load balance monitoring with PZEM-004T sensors [7]."],
        ["h", "III. Path Loss Model and Link Budget"],
        ["p", "LoRa coverage is usually planned with empirical models, most commonly the log-distance model, whose parameters can be calibrated from local measurements [17]. The path loss exponent n is about 2 in free space and typically 3–5 among buildings [18]. In an oil palm plantation at 433 MHz, line-of-sight exponents of 2.34–2.9 were reported, while foliage added substantial loss without line of sight [19]. A link budget compares the predicted RSSI with the receiver sensitivity, and the difference (margin) must be large enough to absorb fading and environmental changes."],
        ["h", "IV. Fresnel Zone and Repeater Placement"],
        ["p", "A reliable radio link needs at least 60% of the first Fresnel zone radius around the line of sight to be free of obstacles [20]. Repeaters or relays extend coverage into shadowed areas; their locations have been chosen through SNR- and success-probability-based optimization [9], energy-aware relay selection [10], and coverage–cost formulations for gateway placement [11,12]."],
        ["h", "V. Channel Access and Multi-hop Networks"],
        ["p", "Uncoordinated LoRa nodes access the channel at random, much like pure ALOHA, so collisions become more likely as the load grows, whereas time-scheduled access can remove them altogether [21]. A multi-hop protocol with real-time slot scheduling achieved more than 95% reliability for two-hop nodes [14], and a 1.5 km multi-hop test clearly outperformed a lossy point-to-point link [15]."]
      ] },
      { id: "ch3", h: "Chapter 3 — Research Method", blocks: [
        ["h", "I. Design Approach and Stages"],
        ["p", "The study follows a calculation-based design approach, using parameters from manufacturer datasheets and the literature (Figure 1). What we present is an infrastructure design with an implementation and validation plan, not test results from an installed system."],
        ["fig", "fig1"],
        ["h", "II. Site and Node Inventory"],
        ["p", "The study site is the Pondok Modern Tazakka campus. The command center (CC) is planned in the BLK building (7°02′20.75″S, 109°48′06.90″E; elevation 390 m), with its antenna on a mast. Table 1 lists the thirteen nodes with their host building, elevation, distance to the CC, placement, reporting interval, and direct link budget (discussed in Chapter 4); their positions are shown in Figure 3 (Chapter 4.III). Node N5 measures R-S-T load imbalance on the three-phase reference panel of the Az-Zaky Mosque, while N6–N8 monitor the three-phase panels at Rabithah Building (leadership office), Apartment Building (water and electricity management office), and the Syaikh Rajab Mosque. Both mosques have an ablution wastewater filtration node (N4 and N12), sanitation nodes sit in the Makkah, Syuriah, and Indonesia 2 dormitories (N9–N11), and water filtration node N13 is at Midlo’ah."],
        ["tbl", "t1"],
        ["h", "III. Hardware"],
        ["p", "Each node consists of an ESP32 microcontroller (ESP32-C3 for solar-powered nodes), an E220-400T22D module with a 3 dBi external antenna, and sensors for its application: a JSN-SR04T for water level, turbidity and TDS sensors for filtration, flow sensors, and one PZEM-004T per phase for electrical panels. Off-grid nodes use a 6 Wp solar panel, a TP4056 charger, two parallel 18650 cells, and an MT3608 boost converter. The repeater uses the same hardware without sensors, with a 5 dBi mast antenna and grid power backed by a UPS. The CC gateway (ESP32 + E220, 5 dBi antenna) is also grid-powered with a UPS and connects to a local server that hosts the database and dashboard."],
        ["h", "IV. Link Budget Model and Design Parameters"],
        ["p", "The predicted RSSI is calculated with equations (1)–(2):"],
        ["eq", "eq1"], ["eq", "eq2"],
        ["p", "where Pₜ = 22 dBm, Gₜ and Gᵣ are the antenna gains (3 dBi for nodes, 5 dBi for the repeater and CC), L꜀ = 2 dB is the cable loss, Lₑ is the extra loss (10 dB for indoor nodes), d₀ = 1 m, and f = 433 MHz, which gives PL(d₀) = 25.17 dB. Links with low antennas (≤ 3 m) that pass through vegetation or buildings use n = 4.0, the middle of the 3–5 range for obstructed environments [18]. Links between two elevated antennas with adequate Fresnel clearance use n = 2.9, the upper end of the line-of-sight range at 433 MHz [19]. The link margin is M = RSSI − S with S = −127 dBm, and a link is considered feasible when M ≥ 10 dB."],
        ["h", "V. Repeater Site Selection Criteria"],
        ["p", "The repeater candidates are R1 on the Az-Zaky Mosque tower, R2 on the Apartment Building rooftop, and R3 on the reservoir water tower. Because the permitted transmit power for the 433 MHz band has yet to be confirmed (Chapter 4.VIII), the design requires every link to keep at least 10 dB of margin even if the transmit power is cut by 12 dB to 10 dBm, so nodes with a direct margin below 22 dB at 22 dBm are routed through the repeater. Candidates are assessed in order on (1) weakest node → repeater margin ≥ 10 dB; (2) repeater → CC margin ≥ 10 dB; (3) antenna height that clears 60% of the first Fresnel zone radius, given by equation (3), above the tallest obstacle; and (4) power availability and maintenance access."],
        ["eq", "eq3"],
        ["p", "where r₁ is in meters, d₁ and d₂ are the distances (km) from each end of the link to the point considered, D = d₁ + d₂ (km), and f is in GHz [20]."],
        ["h", "VI. Network Design and Channel Access"],
        ["p", "All devices use E220 fixed transmission on channel 23 (433.125 MHz) at an air rate of 2.4 kbps, with an RSSI byte appended to each received packet. Addresses are 0x0000 for the CC, 0x00F4 for repeater R2, and 0x0101–0x010D for nodes N1–N13. Each packet carries a node ID (1 B), data type (1 B), sequence number (2 B), timestamp (4 B), sensor payload (32–64 B), battery voltage (2 B), and CRC-16 (2 B). The ToA (time on air) is approximated as ToA ≈ 8(N + 16)/R, where N is the payload length in bytes, 16 bytes cover the preamble and header, and R = 2,400 bit/s. The channel load G is the sum of ToA × packet rate over all nodes, including repeater retransmissions, and the pure ALOHA success probability is e^(−2G) [21]. For comparison, a TDMA scheme is designed: the CC sends a synchronization beacon at the start of every 30 s frame of 60 slots of 0.5 s, and each device transmits only in its own slot."],
        ["h", "VII. Test Plan"],
        ["p", "During implementation, each link will be tested with at least 100 sequence-numbered packets, logging RSSI and computing PDR = packets received / packets sent × 100%. The nodes relayed by R2 (N2, N3, N5, and N6) will be tested both directly and through R2. At this design stage, the solar node's energy use is calculated from its active and sleep currents under the TDMA schedule, and field results will later be used to calibrate n."]
      ] },
      { id: "ch4", h: "Chapter 4 — Results and Discussion", blocks: [
        ["h", "I. LoRaStructure Architecture"],
        ["p", "Figure 2 shows the resulting architecture. Thirteen nodes communicate with the CC in the BLK building in a star topology. Nine connect directly, while the four with the lowest direct margins (N2, N3, N5, and N6) are relayed by repeater R2 on the Apartment Building rooftop, forming a single two-hop branch. The CC forwards every packet and its RSSI to a local server, which shows all applications on one dashboard with alerts."],
        ["fig", "fig2"],
        ["h", "II. Direct Link Budget"],
        ["p", "With n = 4.0, Table 1 shows direct margins of 17.9–34.1 dB to the CC for all nodes N1–N13, including the indoor panel nodes after the 10 dB deduction. The lowest margin is at N5 on the indoor R-S-T panel of the Az-Zaky Mosque (17.9 dB), followed by reservoir nodes N2 and N3 (18.8 dB), the farthest away at 597 m. An exponent of 4.0, higher than the line-of-sight values at 433 MHz (2.34–2.9) [19], fits the site: the CC is at the lowest point (390 m) and the nodes are 2–40 m higher on the southern slope, so paths from the farther nodes cross the nearest buildings (Indonesia 2, the Syaikh Rajab Mosque, and Apartment Building, at 247–270 m) without line of sight."],
        ["p", "At n = 4.0, outdoor nodes reach the −117 dBm design threshold at about 990 m and indoor nodes at about 560 m. With the farthest outdoor node at 597 m and all indoor nodes within 353 m, a single CC in the BLK building covers every node, with about 40% distance headroom outdoors and 37% indoors."],
        ["h", "III. Repeater Site Selection"],
        ["p", "At 22 dBm, every direct link clears the 10 dB threshold, but at 10 dBm the margins of N5, N2/N3, and N6 would fall to 5.9, 6.8, and 8.0 dB. A repeater is therefore installed from the start for nodes with a direct margin below 22 dB. Table 2 compares the three candidates (node → repeater: n = 4.0; repeater → CC: n = 2.9, since both antennas are elevated). R2 on the Apartment Building rooftop gives the highest margin to the CC (61.3 dB over 270 m), the best weakest-node margin (28.3 dB for N2), and the smallest Fresnel radius, and it sits in the water and electricity management office, where grid power and maintenance access are on hand. R3, the highest point (430 m), is the farthest from the CC, gives only 16.6 dB to the panel node at the Syaikh Rajab Mosque, and would need solar power; R1 offers a similar weakest-node margin (28.0 dB) but is farther from the CC. Through R2, the first-hop margins of N2/N3, N5, and N6 become 28.3, 37.0, and 39.4 dB, raising the lowest network margin from 17.9 dB to 22.6 dB (N7, direct)."],
        ["tbl", "t2"],
        ["p", "The Fresnel criterion sets the mounting height of R2. For the 270 m hop from R2 to the CC, 60% of the first Fresnel zone radius at mid-path is 4.1 m. Since Apartment Building stands on ground 14 m higher than BLK (404 m), the R2 antenna is planned on a mast above the Apartment Building roof and the CC antenna on a mast above BLK, provided the line of sight passes at least 4.1 m above the roofs and trees in between; a terrain profile survey will check this before R2 is installed. Figure 3 shows all locations."],
        ["fig", "fig3"],
        ["h", "IV. Network Design, Channel Capacity, and Access Schedule"],
        ["p", "Under the ToA approximation, an electrical packet (64 B) takes about 267 ms, a filtration packet (40 B) 187 ms, and a water or sanitation packet (32 B) 160 ms. The total channel load, including relaying by R2, is G ≈ 0.060 Erlang, and 89% of it comes from the four electrical nodes (and their relayed copies), which report every 30 s. With pure ALOHA, the per-packet success probability is e^(−2G) = 0.888, so about 11.2% of packets could collide even before path loss is taken into account. The TDMA schedule in Table 3 gives each device its own slot, which rules out collisions between nodes by design [14,21]."],
        ["tbl", "t3"],
        ["p", "Each 5-minute cycle offers 600 slot opportunities, of which only 101 (about 17%) are used, leaving room for dozens more nodes. A 0.5 s slot leaves about 0.23 s of guard time for ESP32 clock drift, which is corrected by resynchronizing every 30 s."],
        ["h", "V. Energy Budget of the Solar-Powered Node"],
        ["p", "The reservoir node (N2) is assumed to be off-grid and solar-powered. A node that stays awake for synchronization and commands draws about 70 mA (ESP32 active, E220 receiving) at 5 V, or 1,680 mAh (8.4 Wh) per day. With TDMA, it wakes only 288 times a day, for about 1.5 s to catch the beacon with guard time and 0.16 s to transmit (170 mA); with a 14 mA sleep current (including the converter's quiescent draw), the total is 344.7 mAh or 1.72 Wh per day, about 80% less. With a safety factor of two (3.5 Wh/day), two 18650 cells (18.5 Wh) would in theory last about 5.3 days without sun. Repeater R2 needs no solar supply, as it runs on the Apartment Building grid with a UPS. By this calculation, the access schedule not only prevents collisions but also makes the solar node practical."],
        ["h", "VI. Command Center Dashboard Design"],
        ["p", "The command center dashboard is a single web page on a local server or the operator's laptop (Figure 4). The CC gateway passes every packet to it over USB serial (115200 baud) as one JSON line with the source address, sequence number, RSSI, route (direct or via the repeater), and sensor values. The dashboard shows a network summary (active nodes and their routes, PDR from sequence-number gaps, R2 status, lowest margin, and the solar node's battery voltage), a node map drawn from building coordinates, a status table with each node's route, the TDMA schedule, RSSI trends against the −117 dBm design threshold, and a packet log."],
        ["p", "Alerts are raised when a node has not been heard for more than 2.5 times its reporting interval, when the mean margin of its last five packets drops below 10 dB, when the R-S-T load imbalance (largest deviation of a phase current from the mean) exceeds 10% (warning) or 20% (critical), when a panel voltage leaves the 198–242 V range, when the reservoir falls below 30%, or when turbidity or TDS exceeds operator limits. A demo mode generates data from the design values in Tables 1–3, including scenarios with R2 switched off or the transmit power cut to 10 dBm, so that the display and alert rules can be tested before installation; Figure 4 was produced in this mode and does not show field measurements."],
        ["fig", "fig4"],
        ["h", "VII. Implementation and Validation Plan"],
        ["p", "The design will be implemented and validated in four stages: (1) field checks of the coordinates and a terrain profile survey to fix antenna positions and mast heights; (2) installation of the CC in the BLK building and R2 on the Apartment Building rooftop, with configuration of addresses, channel, TDMA schedule, and the gateway–dashboard link; (3) a 100-packet test on each link to measure RSSI and PDR, including wall loss at the panel nodes; and (4) at least seven days of current and battery voltage logging on the solar reservoir node. Table 4 gives the design values and acceptance criteria for each link, and the test results will also be used to calibrate n."],
        ["tbl", "t4"],
        ["h", "VIII. Design Assumptions and Limitations"],
        ["p", "The design rests on several assumptions that we will test during implementation: (1) the exponents n = 4.0 and n = 2.9 come from the literature and have not yet been calibrated locally; (2) the 10 dB wall loss for panel nodes is assumed; (3) elevations are ground elevations, and building heights, mast heights, and the terrain between buildings have not been surveyed; (4) ToA is estimated from the bit rate; and (5) channel 23 (433.125 MHz) lies within the 433.05–434.79 MHz band allowed for LPWAN devices in Indonesia [22], but the permitted transmit power must still be checked against 22 dBm before permanent operation, although the design keeps at least 10 dB of margin at 10 dBm. All margins, capacities, and energy figures in this chapter are therefore design values, not measurements from an installed system."]
      ] },
      { id: "ch5", h: "Chapter 5 — Conclusion", blocks: [
        ["p", "We designed LoRaStructure, an ESP32-based LoRa wireless sensor network that brings the monitoring of source water, the reservoir, water filtration, ablution wastewater, R-S-T load imbalance, three-phase electrical panels, and dormitory sanitation at Pondok Modern Tazakka into a single command center in the BLK building. Based on building coordinates and elevations, the thirteen nodes are 247–597 m from the CC and 2–40 m above it. The log-distance model with a literature exponent (n = 4.0) predicts that every node can reach the CC directly with 17.9–34.1 dB of margin at 22 dBm. To keep the network reliable even if the transmit power has to be lowered to 10 dBm, repeater R2 on the Apartment Building rooftop is installed from the start to relay two reservoir nodes and two panel nodes. R2 has a 61.3 dB margin to the CC and at least 28.3 dB to the nodes it serves, which raises the lowest network margin to 22.6 dB and keeps every link at or above 10 dB in the 10 dBm case, provided the antennas are mounted high enough to clear 60% of the first Fresnel zone."],
        ["p", "Fixed addressing, a single shared channel, sequence-numbered packets, and a TDMA schedule together remove, by design, the roughly 11.2% collision risk of random access, leave about 83% of the slot capacity free for expansion, and, by calculation, cut the solar node's energy use by about 80%. The web-based command center dashboard completes the design, showing node status, link margins, the TDMA schedule, and automatic alerts in one view. Other boarding schools and large campuses that want to bring several IoT systems together can follow the same procedure. The next step is implementation, starting with surveying coordinates and terrain profiles, installing the CC in the BLK building and R2 on the Apartment Building rooftop, and testing RSSI and PDR on every link to validate and refine the model."]
      ] }
    ]
  }
};
