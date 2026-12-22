/* =====================================================================
   CONTENT FILE  -  edit this file to change your website.
   You never need to touch index.html, style.css, or main.js.

   Rules:
   - Keep the quote marks "like this" around text.
   - Keep the commas at the end of each line and between items.
   - Images: put files in the "images" folder, then write "images/your-file.jpg".
   ===================================================================== */

window.SITE_CONTENT = {

  /* ---------- BASICS ---------- */
  name: "Logan Mims",
  role: "Industrial & UI/UX Design",          // shown in the browser tab
  logo: "images/logo.png",                     // top-left corner
  footer: "© 2026 Logan Mims",

  /* ---------- NAVIGATION (top bar) ---------- */
  // Only change the labels. Keep page: "home" and page: "works".
  nav: [
    { label: "About",    page: "home"  },
    { label: "My works", page: "works" }
  ],
  contactButtonLabel: "Contact",               // button in the top-right corner

  /* ---------- HOME PAGE ---------- */
  home: {
    // Each item starts on its own line in the big headline.
    headline: [
      "INDUSTRIAL DESIGNER",
      "+ UX/UI DESIGNER",
      "I make things, take them apart, and figure out how they could work better."
    ],
    portrait: "images/portrait.jpg",
    portraitAlt: "Portrait of Logan Mims",
    intro: "",
    backgroundSketches: "images/sketches-bg.jpg",   // faded drawings behind the headline. Use "" for none.

    aboutTitle: "About me",
    // One line of text per paragraph. Add or remove lines freely.
    about: [
      "I’m a designer who works where physical products meet digital interfaces. I like figuring out how things work, taking them apart, sketching possibilities, building prototypes, and seeing how an idea changes once it’s in my hands. As an Industrial Design student at RISD, I move between 3D modeling, user research, fabrication, and digital prototyping to create products and experiences that feel natural to use, whether you’re holding them or tapping through them.",
      "My work explores technology, home goods, soft goods, and the everyday objects we interact with. I’m interested in the space between making and problem-solving, using iteration and visual communication to turn complicated ideas into something tangible and understandable."
    ],
    // Button under the About text. Use "" for file to hide it.
    resumeLabel: "View my resume",
    resumeFile: "resume/Logan_Mims_Resume.pdf",

    toolsTitle: "Tools I use",
    // Each group has a name and a list of tools.
    tools: [
      { group: "CAD and other software", items: ["Rhino", "SolidWorks", "KeyShot", "Arduino IDE"] },
      { group: "UI/UX",      items: ["Figma", "FigJam"] },
      { group: "Graphics",   items: ["Illustrator", "Photoshop", "InDesign"] },
      { group: "By hand",    items: ["Sketching", "Foam modeling", "Woodshop", "Metalworking", "3D printing", "Machine sewing"] }
    ],

    // Shown next to the tools. Copy a { ... } block to add another school.
    // Use "" for degree, minor, location, coursework, or dates to leave that line out.
    education: {
      title: "Education",
      items: [
        { school: "Rhode Island School of Design (RISD)", degree: "BFA in Industrial Design", minor: "Minor in Nature, Culture, and Sustainability Studies (NCSS)", location: "Providence, RI", coursework: "Relevant coursework: Design + Entrepreneurship, Furniture Design, Wood I, Metal I", dates: "Expected May 2028" },
        { school: "Brown University", degree: "Eco Entrepreneurship", minor: "", location: "Providence, RI", coursework: "", dates: "" }
      ]
    },

    // Shown right under Education. Copy a { ... } block to add another certificate.
    // Use "" for dates or details to leave that line out.
    certifications: {
      title: "Certifications",
      items: [
        { name: "Google UX Design Professional Certificate", dates: "04/2024 – 07/2024", details: "User-centered research, rapid prototyping, usability testing, and digital-physical integration." }
      ]
    }
  },

  /* ---------- MY WORKS PAGE ---------- */
  works: {
    title: "My works",
    allLabel: "All",

    // The filter buttons. "id" is a short code used by projects below.
    categories: [
      { id: "id",    label: "Industrial Design" },
      { id: "ux",    label: "UI/UX" },
      { id: "other", label: "Crafting & Making" }
    ],

    defaultCategory: "id",       // filter selected when the page opens ("id", "ux", "other", or "all")
    linkLabel: "View project",   // text on a project's link, if it has one
    caseStudyLabel: "View case study",   // text on the link to a project's case study page
    backLabel: "← All works",            // link at the top of a case study page

    /* Add a project by copying one block ( { ... }, ) and pasting it in the list.
       Fields:
         title        - project name
         category     - one of the ids above ("id", "ux", "other")
         description  - one or two sentences
         image        - path to an image, or "" for a blank placeholder
         imageAlt     - short description of the image (helps accessibility)
         link         - web address to a case study, Figma file, etc. or "" for none
       The order here is the order on the page. */
    projects: [
      {
        title: "The Maker’s Wrap",
        category: "id",
        description: "A denim apron for multimedia artists, with gathered straps, bias-bound edges, and a wrap-around tie.",
        image: "images/apron-front.jpg",
        imageFit: "contain",                             // show the whole photo on the card, not a crop
        imageBackground: "#fff",                        // photo has a white background, so fill the sides white
        imageAlt: "Front view of the denim wrap apron worn over a green sweatshirt, with cream bias binding and a twill tie at the waist",
        link: "",
        caseStudy: {
          id: "makers-wrap",                             // page address becomes #works/makers-wrap
          // "editorial" = portfolio-deck look: giant faded title, cut-out photo, numbered sections.
          // Delete this line to go back to the standard case study layout.
          layout: "editorial",
          theme: "makers-wrap",                          // works-page card title uses the case study font (see style.css)
          ghost: [],                                     // huge faded words behind the photo, e.g. ["MAKER’S", "WRAP"]; [] for none
          year: "2026",                                  // top-right corner of the header
          duration: "2 weeks",
          titleImage: "",
          subtitle: "A wrap apron for multimedia artists",
          summary: "The Maker’s Wrap is a denim apron designed for multimedia artists who move between paint, clay, fabric, foam, and the shop. Two panels cross over the front of the body, a gathered strap spreads the weight across the back of the neck, and a long twill tie wraps around the waist, so the apron stays close while you lean, reach, and switch between materials.",
          heroImage: "images/apron-front.jpg",          // white background disappears into the grey header
          heroImageAlt: "Front view of the denim wrap apron worn over a green sweatshirt, with cream bias binding and a twill tie at the waist",
          facts: [
            { label: "Materials", value: "Denim, cotton bias binding, twill tape" },
            { label: "Software",  value: "Adobe Illustrator" },
            { label: "Course",    value: "Softgoods" }
          ],
          sections: [
            {
              type: "timeline",                          // dots on a line, paragraph underneath
              label: "Context",
              title: "Context & problems",
              text: [
                "Multimedia artists rarely stay with one material. In a single day they might paint, sculpt, sew, sand foam, and work in the shop, sitting at a bench one moment and standing over a table the next. Most studio aprons are a single flat panel that hangs from the neck, so it tugs every time you lean in and leaves the sides open. That gap between how artists actually move and what they wear became the starting point for this project."
              ],
              steps: [
                { title: "Many materials",    text: "Artists switch between paint, clay, fabric, foam, and tools, often in the same session." },
                { title: "Mess everywhere",   text: "Paint, dust, glue, and shavings land on the lap, chest, and sleeves." },
                { title: "Strain at the neck", text: "A standard bib hangs from one neck strap that pulls whenever you lean forward." },
                { title: "Opportunity",       text: "An apron that wraps around the body and moves with it, instead of hanging off it." }
              ],
              // slowly scrolling strip of common studio aprons, left of the text. Swap src for photos anytime.
              marqueeLabel: "Common studio aprons",
              marquee: [
                { src: "images/std-apron-bib.svg",       caption: "Bib apron",       text: "Hangs from the neck and leaves the sides open.",
                  alt: "Line drawing of a standard bib apron with a neck loop, waist ties, and a front pocket" },
                { src: "images/std-apron-crossback.svg", caption: "Cross-back apron", text: "Straps can bunch and slide when you reach.",
                  alt: "Line drawing of a cross-back apron with two straps crossing behind the shoulders" },
                { src: "images/std-apron-waist.svg",     caption: "Waist apron",     text: "Covers the lap but leaves the chest exposed.",
                  alt: "Line drawing of a waist apron with a tie band and a row of pockets" },
                { src: "images/std-apron-smock.svg",     caption: "Painter’s smock", text: "Full coverage, but bulky sleeves get in the way.",
                  alt: "Line drawing of a long-sleeved painter's smock with a button front and pocket" }
              ]
            },
            {
              type: "text",
              label: "",                                 // no small heading above the title
              title: "The solution",
              fullWidth: true,
              text: [
                "The Maker’s Wrap opens flat into two denim panels joined by a single gathered neck strap. One panel carries a ruffled edge and a pocket, the other a wrap-around front with a grommet for the tie, so when it’s on, the two halves overlap across the body and the long twill tape pulls everything close at the waist."
              ],
              fullImage: "images/apron-flat.jpg",
              fullImageAlt: "The denim wrap apron laid flat on white: two teardrop-shaped panels joined by a gathered neck strap, edged in cream bias binding, with a ruffled pocket panel on the left and a wrap panel with a grommet and loose twill tape tie on the right",
              fullImageStyle: "photo"
            },
            {
              type: "goals",                             // text left, numbered boxes right
              label: "Concept",
              title: "A wrap, not a bib",
              text: [
                "Instead of one panel tied behind the neck, the Maker’s Wrap is built from two panels that cross over the front like a wrap top. The overlap doubles the coverage where mess lands most, and because the tie wraps around the waist, the apron hugs the body rather than swinging away from it.",
                "Denim was chosen for its weight and durability, and cream bias binding outlines every edge so the wrapped shape reads clearly."
              ],
              goals: [
                { title: "Cover what gets messy", text: "Protect the lap and chest from paint, dust, glue, and shavings." },
                { title: "Move with the body",    text: "Stay in place while sitting, leaning, and reaching, without pulling at the neck." },
                { title: "Simple to put on",      text: "Slip it on, wrap the tie, and knot it in seconds, even with messy hands." }
              ]
            },
            {
              type: "text",
              label: "Ideation",
              title: "Designed around the artist",
              text: [
                "The sketches started with the artist, not the apron: how they sit and stand while they work, where their arms rest, and where mess ends up. From there I worked out how a wrapped front, a gathered neckline, and a pocket could come together in one piece, then drew the apron flat to plan how it would be cut and sewn."
              ],
              fullImage: "images/apron-sketches.jpg",
              fullImageAlt: "Three sketches: an artist seated on a stool wearing the wrap apron, the apron laid flat with its gathered neckline and tie, and a three-quarter view showing the wrap, ruffle, and pocket",
              fullImageStyle: "drawing"
            },
            {
              type: "flow",                              // images in a row, arrows between captions
              label: "Progress",
              title: "Pattern to finished piece",
              text: [
                "Over two weeks the apron went from a paper pattern to a sewn prototype to a finished piece, with fittings along the way to adjust how far the panels overlap and how long the strap and tie should be."
              ],
              steps: [
                { src: "images/apron-pattern.jpg",
                  alt: "Paper pattern pieces for the apron's right and left panels and pocket, labeled and weighted on a cutting table",
                  caption: "Drafting the pattern",
                  text: "Each side of the wrap was drafted as its own paper pattern, labeled for the shoulder, the pocket placement, and where the wrap panel attaches to the right side." },
                { src: "images/apron-sewn.jpg",
                  alt: "The two denim apron panels sewn and bound in cream bias tape, joined by the gathered neck strap, laid on a wood floor",
                  caption: "Sewing and binding",
                  text: "The denim panels were edged in cream bias binding and joined by a gathered strap that sits at the back of the neck, with the pocket stitched onto the front panel." },
                { src: "images/softgoods-cover.jpg",
                  alt: "The finished denim wrap apron on a dress form in the sewing studio",
                  caption: "Fitting",
                  text: "On the dress form, I checked how the panels overlap, where the pocket falls, and how the tie sits at the waist." }
              ]
            },
            {
              type: "showcase",                          // big rounded photos + feature notes
              label: "",                                 // no small heading above the title
              title: "The finished wrap",
              text: [
                "The final apron is cut from mid-weight denim and finished in cream cotton bias binding. Worn, the two panels settle into a soft diagonal across the body, and the twill tie can be knotted at the side or the front."
              ],
              images: [
                { src: "images/apron-front.jpg",
                  alt: "Front view of the denim wrap apron worn over a green sweatshirt, showing the gathered neck strap, cream bias binding, wrap-around tie, and front pocket" },
                { src: "images/apron-worn.jpg",
                  square: true,                          // sharp corners
                  alt: "Wearing the denim wrap apron in the shop while shaping a foam block with a rasp, the gathered strap and cream-bound edges in focus" }
              ],
              notes: [
                { title: "Gathered strap",  text: "Shirred at the back of the neck to spread the weight and add a little stretch." },
                { title: "Bias-bound edges", text: "Cream binding finishes every curve and outlines the wrapped shape." },
                { title: "Wrap-around tie", text: "A long twill tape circles the waist, pulling the apron close to the body." },
                { title: "Front pocket",     text: "Sized for brushes, pencils, or small tools, within easy reach while you work." }
              ]
            },
            {
              type: "banner",                            // full-width photo with the text on top
              label: "In use",
              title: "Made for the mess.",
              text: [],
              image: "images/apron-worn.jpg",
              imageAlt: "Wearing the denim wrap apron in the shop while shaping a foam block with a rasp",
              position: "30% 35%"
            },
            {
              type: "text",
              label: "Reflection",
              title: "",                                 // big heading removed (was "What I learned")
              fullWidth: true,                           // text spans the whole page width
              text: [
                "Sewing a wrapped garment showed me how much a flat pattern changes once it’s on a body. Small changes to the overlap and the strap length made a big difference in how the apron moved, and binding every curved edge taught me patience and precision with bias tape.",
                "Next, I’d test the apron with artists across different studios, add a towel loop and a second tool pocket, and try a waxed or water-resistant denim that holds up better to paint and wet materials."
              ]
            }
          ]
        }
      },
      {
        title: "HEARTH",
        category: "id",
        description: "An insulated camping carafe with an integrated nesting cup, designed for compact outdoor storage and easy serving.",
        image: "images/hearth-three-quarter.jpg",
        imageAlt: "HEARTH carafe render: a sage green textured vessel with a handle and pouring lid, its brushed metal nesting cup attached at the base",
        link: "",
        caseStudy: {
          id: "hearth",                                  // page address becomes #works/hearth
          // "studio" = cream page, sage accents, numbered sections, click-to-enlarge images.
          layout: "studio",

          /* ---- HOW TO EDIT IMAGES ----
             src:     the image file. Leave "" to show a placeholder box.
             file:    the file name the placeholder suggests (save your image as that, then copy it into src).
             focus:   which part of the photo to center, as "left% top%".
             zoom:    how far to zoom into the focus point (1 = whole frame filled, 2 = twice as close).
                      Clicking any image always opens the whole, uncropped file. */

          /* 01 HERO */
          hero: {
            title: "HEARTH",
            kicker: "Industrial Design",
            subtitle: "Insulated Camping Carafe",
            description: "A portable insulated beverage vessel with an integrated nesting cup designed for compact outdoor storage and convenient serving.",
            year: "",                                    // e.g. "2026"
            meta: [
              { label: "Discipline", value: "Industrial Design" },
              { label: "Category",   value: "Outdoor Equipment" },
              { label: "Scope",      value: "Product Development" },
              { label: "Tools",      value: "Rhino, KeyShot, Adobe Photoshop" }
            ],
            image: { src: "images/hearth-sunlight.jpg", focus: "50% 14%",
                     alt: "HEARTH carafe standing in warm afternoon sunlight, casting a long shadow across a cream surface" }
          },

          sections: [
            /* 02 CONCEPT */
            {
              type: "concept",
              label: "Concept",
              title: "One vessel to carry, pour, and share.",
              text: [
                "HEARTH combines a camp carafe and its cup in a single object. The cup rides on the base of the insulated vessel on the way out and comes off at camp, so there’s one less thing to pack."
              ],
              // light blue graphic + the problem HEARTH answers (shown above the features)
              problem: {
                image: { src: "images/hearth-campers.svg", alt: "Light blue line drawing of two hikers walking past a tent, pine trees, and mountains" },
                title: "The problem on the trail",
                text: [
                  "Campers and hikers count every item they carry. A hot drink outdoors usually means packing a thermos plus a separate mug for each person: loose pieces that rattle around a bag, get misplaced at camp, or never make it out of the car.",
                  "What if the cup was part of the vessel? HEARTH keeps everything together in one piece that packs as easily as it pours."
                ]
              },
              features: [
                { title: "Integrated pouring lid",
                  text: "Pour straight from the carafe without taking the lid off.",
                  image: { src: "images/hearth-exploded-metal.jpg", focus: "50% 13.7%", zoom: 2.4,
                           alt: "Close-up of the HEARTH lid: a sage textured cap with a dark pour tab and threaded underside" } },
                { title: "Detachable nesting cup",
                  text: "A brushed metal cup seats onto the base of the carafe for travel and lifts off to serve.",
                  image: { src: "images/hearth-detached.jpg", focus: "49% 69%", zoom: 2.2,
                           alt: "Close-up of the HEARTH nesting cup: brushed metal with a sage grip band around its base" } },
                { title: "Insulated beverage vessel",
                  text: "An insulated body with a single sculpted handle, finished in a textured sage coating.",
                  image: { src: "images/hearth-exploded-metal.jpg", focus: "53% 44%", zoom: 2,
                           alt: "Close-up of the HEARTH carafe body: a sage green textured vessel with a sculpted handle and metal lower section" } }
              ]
            },

            /* 03 DESIGN DIRECTION (moodboard) - sizes: "xl" (wide) or "md" (portrait) */
            {
              type: "moodboard",
              label: "Design Direction",
              title: "Rugged, warm, and quiet.",
              text: [
                "Muted outdoor color, textured finishes that hold up to handling, and honest brushed metal."
              ],
              items: [
                { size: "lg", src: "images/hearth-sketches.jpg", fit: "contain", bg: "#fff",
                  caption: "Sketch exploration: proportions, handles, and stacking cups",
                  alt: "Sheet of carafe sketches exploring tall vessels with handles, lids, and cups that stack onto the base" },
                { size: "sm", src: "images/hearth-separated.jpg", focus: "50% 29%", zoom: 5.5,
                  caption: "Material: textured sage coating",
                  alt: "Macro view of the pebbled sage green texture on the HEARTH vessel" },
                { size: "sm", src: "images/hearth-detached.jpg", focus: "49% 66%", zoom: 8,
                  caption: "Material: brushed metal",
                  alt: "Macro view of the brushed metal finish on the HEARTH nesting cup" },
                { size: "full", src: "images/hearth-moodboard.jpg", ratio: "2800 / 928",
                  caption: "Mood Board and Material Inspiration",
                  alt: "Mood board of camp stoves, forest campsites, steel cups, insulated bottles, carafes, paper textures, and an earthy color palette" }
              ],
              paletteTitle: "Color exploration",
              // colors sampled from the HEARTH renders
              palette: [
                { name: "Sage",          color: "#636854", note: "vessel" },
                { name: "Brushed steel", color: "#847B72", note: "cup" },
                { name: "Gunmetal",      color: "#322E2A", note: "trim" },
                { name: "Warm stone",    color: "#CFC5BA", note: "studio" }
              ]
            },

            /* 04 FORM DEVELOPMENT */
            {
              type: "process",
              label: "Form Development",
              title: "From sketch to final form",
              text: [],
              steps: [
                { title: "Initial sketches",
                  text: "Exploring proportions, handle positions, and how a cup could stack onto the vessel.",
                  image: { src: "images/hearth-sketches.jpg", focus: "24% 42%", zoom: 1, bg: "#fff",
                           alt: "Two shaded carafe sketches with handles and a stacked cup" } },
                { title: "CAD model",
                  text: "Modeled in Rhino, shown from the top and in perspective.",
                  // two views stacked in one step; add or remove { } blocks to change how many
                  images: [
                    { src: "images/hearth-cad-top.jpg", focus: "50% 37%", zoom: 1.5,
                      alt: "Rhino top view of the HEARTH model: the round lid with its pour tab and the handle" },
                    { src: "images/hearth-cad-perspective.jpg", focus: "59.5% 57%", zoom: 1.5,
                      alt: "Rhino perspective view of the HEARTH model showing the lid, handle, vessel, and nesting cup surfaces" }
                  ] },
                { title: "Final design",
                  text: "The selected form, rendered with its textured sage finish and brushed metal cup.",
                  image: { src: "images/hearth-three-quarter.jpg", focus: "50% 48%", zoom: 1.25,
                           alt: "Final HEARTH render floating at a three-quarter angle" } }
              ]
            },

            /* 05 PRODUCT DETAILS - x / y place each numbered dot, as % across and down the image */
            {
              type: "details",
              label: "Product Details",
              title: "Anatomy of the carafe",
              text: [],
              image: { src: "images/hearth-detached.jpg", bg: "#D9D0C5",
                       alt: "HEARTH carafe with its lid on, floating above the detached nesting cup" },
              callouts: [
                { title: "Pouring lid",      text: "Integrated lid with a pour tab.",                     x: 47, y: 8.5 },
                { title: "Handle",           text: "A single sculpted handle for pouring.",               x: 67, y: 27 },
                { title: "Insulated vessel", text: "Main body in a textured sage finish.",                x: 46, y: 27 },
                { title: "Metal base",       text: "Brushed metal lower section that nests into the cup.", x: 49, y: 47 },
                { title: "Nesting cup",      text: "Brushed metal cup with a sage grip band.",           x: 49, y: 66 }
              ],
              exploded: {
                label: "Exploded view",
                title: "Lid, carafe, and nesting cup",
                text: "Three parts: the threaded pouring lid, the insulated carafe, and the cup that nests onto its base.",
                image: { src: "images/hearth-exploded-metal.jpg",
                         alt: "Exploded view of HEARTH: the lid floating above the carafe, which floats above the nesting cup" }
              }
            },

            /* 06 NESTING SYSTEM */
            {
              type: "nesting",
              label: "Nesting System",
              title: "Packs as one. Serves as two.",
              text: [
                "The cup lives on the carafe, so the whole set travels as a single compact piece."
              ],
              configs: [
                { title: "Packed", text: "Cup attached to the base for transport.",
                  image: { src: "images/hearth-outdoors.jpg", focus: "73.4% 41.4%", zoom: 1.2,
                           alt: "HEARTH with its cup attached, standing on a wooden table in a forest" } },
                { title: "Separated", text: "Cup detached from the vessel.",
                  image: { src: "images/hearth-exploded.jpg", focus: "53% 57.6%", zoom: 1.05,
                           alt: "The HEARTH carafe lifted off its nesting cup" } },
                { title: "Serving", text: "Carafe pouring into the cup.",
                  image: { src: "images/hearth-pour.jpg", focus: "42% 50%", zoom: 1.05,
                           alt: "A hand pouring water from the HEARTH carafe into its cup" } }
              ],
              statement: ""                                  // big line under the three photos; "" for none
            },

            /* 07 FINAL DESIGN - each row holds 1 image (full width) or 2 (side by side) */
            {
              type: "gallery",
              label: "Final Design",
              title: "Final design",
              text: [],
              rows: [
                [ { src: "images/hearth-pour.jpg",
                    alt: "A hand in a green sleeve pouring from HEARTH into its cup" },
                  { src: "images/hearth-sunlight.jpg", focus: "77.5% 14%", zoom: 2.2,
                    alt: "Close-up of the HEARTH lid and pour tab in warm sunlight, with water droplets on the textured surface" } ],
                [ { src: "images/hearth-detached.jpg", focus: "62.6% 30%", zoom: 2.2,
                    alt: "Close-up of the HEARTH handle and the brushed metal section below the sage body" },
                  { src: "images/hearth-table.jpg", focus: "74% 50%",
                    alt: "HEARTH on the corner of a weathered wooden table in a sunlit forest" } ],
                { title: "Full Color Collection", images: [
                  { src: "images/hearth-color-clay.jpg", focus: "52% 46%", caption: "Terracotta Clay",
                    alt: "HEARTH in a clay red finish with a brushed metal cup, floating against a warm grey backdrop" },
                  { src: "images/hearth-color-sky.jpg", focus: "52% 46%", caption: "Pale Sky",
                    alt: "HEARTH in a pale blue finish with a brushed metal cup, floating against a warm grey backdrop" },
                  { src: "images/hearth-color-charcoal.jpg", focus: "52% 46%", caption: "Evergreen",
                    alt: "HEARTH in a charcoal grey finish with an olive metal cup, floating against a warm grey backdrop" } ] }
              ]
            },

            /* 08 WHAT I LEARNED - text over a faded forest photo */
            {
              type: "reflection",
              label: "Reflection",
              title: "What I learned",
              text: [
                "Designing HEARTH taught me how much a product’s parts have to agree with each other. The cup, the metal base, and the vessel all had to share one set of proportions so they could nest cleanly, look like a single object when packed, and still work on their own at camp.",
                "Moving from loose sketches to a CAD model showed me where early ideas needed real dimensions, and rendering the final form helped me judge finish and color in context. Next, I’d build a physical prototype to test the fit between the cup and the carafe, the feel of the handle when it’s full, and how well the insulation holds up on a cold morning outside."
              ],
              background: "images/hearth-outdoors.jpg",     // faded nature photo behind the text
              backgroundPosition: "0% 30%",               // left side of the photo: forest, not the product
              backgroundZoom: 1.75,                        // zoomed in so only the forest shows
              nextLabel: "Next project",
              backLabel: "Portfolio"
            }
          ]
        }
      },
      {
        title: "Nomia Pack",
        category: "id",
        description: "A padded utility bag inspired by technical hiking and climbing gear, built to move between the city and the trail.",
        image: "images/nomia-hero.jpg",
        imageFit: "contain",
        imageBackground: "#F2EEE6",
        imageAlt: "The Nomia Pack: a navy padded bag with braided olive paracord handles, a bungee cord net, and a water bottle in its side pocket",
        link: "",
        caseStudy: {
          id: "nomia",                                   // page address becomes #works/nomia
          layout: "studio",                              // same cream editorial layout as HEARTH
          theme: "nomia",                                // puffy, outdoorsy Fraunces headings (see style.css)

          /* 01 HERO */
          hero: {
            title: "Nomia Pack",
            kicker: "Industrial Design",
            subtitle: "Padded Utility Bag",
            note: "Case study in progress: final photos and details are still being added.",
            description: "A padded utility bag inspired by technical hiking backpacks and climbing gear, with braided paracord handles, a bungee cord net, and an exterior water bottle pocket for moving between everyday life and the outdoors.",
            year: "",
            meta: [
              { label: "Discipline", value: "Industrial Design, Soft Goods" },
              { label: "Category",   value: "Bags & Carry" },
              { label: "Scope",      value: "Research, Sketching, Patternmaking, Sewing" },
              { label: "Materials",  value: "500D Cordura nylon, polyester, foam padding" }
            ],
            image: { src: "images/nomia-hero.jpg", fit: "contain", bg: "#F2EEE6",
                     alt: "The Nomia Pack: a navy padded bag with braided olive paracord handles, a bungee cord net, and a water bottle in its side pocket" }
          },

          sections: [
            /* 02 INSPIRATION + USERS */
            {
              type: "lists",
              label: "Inspiration",
              title: "Gear for the city and the trail.",
              text: [
                "Nomia borrows from technical hiking backpacks and climbing equipment to make an everyday bag that carries like outdoor gear."
              ],
              columns: [
                { title: "Design inspiration", items: [
                  { b: "Outdoor & hiking gear", t: "Inspired by technical hiking backpacks and climbing equipment." },
                  { b: "Rope & cord systems", t: "Braided handles and bungee netting reference climbing ropes and external gear attachments." },
                  { b: "Modular storage", t: "External netting and integrated pockets let users carry and secure additional items." },
                  { b: "Military utility aesthetics", t: "Muted navy, olive, and charcoal tones create a rugged, functional look." },
                  { b: "Technical textiles", t: "Durable woven fabrics and reinforced details emphasize practicality and everyday use." }
                ] },
                { title: "Target user group", items: [
                  { b: "Outdoor enthusiasts", t: "People who enjoy hiking, camping, and exploring." },
                  { b: "Active commuters", t: "People who move between work, school, and outdoor activities." },
                  { b: "Students & young professionals", t: "Users looking for a versatile bag that combines style and function." },
                  { b: "Minimalist travelers", t: "People who value accessible, organized storage without carrying multiple bags." },
                  { b: "Utility-focused consumers", t: "People who appreciate durable materials, adaptable storage, and practical design." }
                ] }
              ],
              callout: {
                title: "Primary user",
                text: "Young adults (18–35) who lead active lifestyles and want a versatile everyday bag that transitions between urban environments and outdoor activities."
              }
            },

            /* 03 MOOD BOARD */
            {
              type: "moodboard",
              label: "Design Direction",
              title: "Rugged, practical, and muted.",
              text: [
                "Reference images of bags, campsites, and trails in the field set the tone: soft but structured carry, external cord details, and earthy outdoor color."
              ],
              // collage: at = [first column, last column + 1, first row, last row + 1] on a 12-column grid;
              // tilt = rotation in degrees; z = which photo sits on top where they overlap
              collage: true,
              items: [
                { src: "images/nomia-insp-bike.jpg", focus: "50% 55%", at: [1, 4, 1, 10], tilt: -2, z: 2, alt: "Olive gathered tote hanging from a bicycle" },
                { src: "images/nomia-insp-carry.jpg", focus: "50% 60%", at: [4, 8, 2, 8], tilt: 2, z: 3, alt: "Dark tote with a bright green lining carried at the side" },
                { src: "images/nomia-insp-tote.jpg", bg: "#fff", at: [7, 10, 1, 7], tilt: -1.5, z: 2, alt: "Black tote with braided rope handles and colorful toggles" },
                { src: "images/nomia-insp-shoulder.jpg", focus: "50% 55%", at: [10, 13, 2, 9], tilt: 2.5, z: 3, alt: "Brown bag with red cord lacing carried on the shoulder" },
                { src: "images/nomia-insp-trail.jpg", at: [7, 10, 7, 13], tilt: 1, z: 1, alt: "Rocky trail through a green forest" },
                { src: "images/nomia-insp-sketching.jpg", at: [1, 5, 10, 15], tilt: 1.5, z: 3, alt: "Person sketching outdoors on a grassy hillside with a red pack beside them" },
                { src: "images/nomia-insp-camera.jpg", at: [4, 7, 8, 14], tilt: -2.5, z: 4, alt: "Person taking a photo outdoors, a camera slung across their jacket" },
                { src: "images/nomia-insp-camp.jpg", at: [9, 13, 9, 14], tilt: -1.5, z: 3, alt: "Campsite with a tent and campfire by a river" }
              ],
              paletteTitle: "Color palette",
              // colors sampled from the final materials
              palette: [
                { name: "Navy",       color: "#2F3547", note: "Cordura body" },
                { name: "Lilac grey", color: "#746F77", note: "polyester side panels" },
                { name: "Olive",      color: "#55512F", note: "paracord + bungee" },
                { name: "Stone",      color: "#B8AC9E", note: "twill lining" }
              ]
            },

            /* 04 SKETCHING */
            {
              type: "split",
              label: "Sketching & Planning",
              title: "Exploring the silhouette.",
              text: [],
              images: [
                { src: "images/nomia-sketches.jpg", fit: "contain", bg: "#fff", ratio: "2100 / 1496",
                  alt: "Sheet of bag sketches: rounded totes, duffels, gathered tops, quilted and netted pockets" }
              ],
              listTitle: "Design goals",
              list: [
                "Soft, structured silhouette for flexible storage",
                "Wide opening for easy access",
                "Reinforced bottom for added support",
                "Exterior water bottle pocket",
                "Elastic cord system for extra storage",
                "Multiple pockets for organization",
                "Braided paracord handles for versatile carrying",
                "Adjustable strap for shoulder and crossbody use",
                "Contrasting fabrics for visual interest and durability",
                "Gathered top for a flexible closure"
              ]
            },

            /* 05 MATERIALS */
            {
              type: "gallery",
              label: "Materials",
              title: "Material research.",
              text: [
                "Fabric, twill, and cord samples were tested before choosing durable, structured materials for the final bag."
              ],
              rows: [
                [ { src: "images/nomia-test-canvas.jpg", caption: "Canvas sample", alt: "Folded khaki canvas fabric sample" },
                  { src: "images/nomia-test-twill.jpg", caption: "Twill sample", alt: "Gold woven twill fabric sample" },
                  { src: "images/nomia-test-cord.jpg", focus: "50% 40%", caption: "Cord knotting test", alt: "Light blue cord knotted into a net pattern on denim" } ],
                { title: "Final materials", images: [
                  { src: "images/nomia-mat-cordura.jpg", caption: "500D Cordura nylon", alt: "Navy 500D Cordura nylon swatch" },
                  { src: "images/nomia-mat-polyester.jpg", caption: "Polyester", alt: "Lilac grey polyester swatch" },
                  { src: "images/nomia-mat-twill.jpg", caption: "Cotton-polyester twill", alt: "Off-white cotton-polyester twill swatch" },
                  { src: "images/nomia-mat-foam.jpg", fit: "contain", bg: "#fff", caption: "High-density foam padding, 0.25 in", alt: "Block of white high-density foam" } ] }
              ]
            },

            /* 06 TECHNICAL DRAWINGS + PATTERN */
            {
              type: "gallery",
              label: "Technical Drawings",
              title: "Drawings and pattern.",
              text: [
                "Front, side, and top views set the final dimensions: 14.5 in wide, 7.0 in deep, and 12.0 in tall (15.0 in to the top of the handles). They then became a full sewing pattern with ½ in seam allowance."
              ],
              rows: [
                [ { src: "images/nomia-tech-drawing.jpg", fit: "contain", bg: "#fff", caption: "Front, side, and top views",
                    alt: "Line drawings of the bag from the front, side, and top, with dimensions" },
                  { src: "images/nomia-pattern.jpg", fit: "contain", bg: "#fff", caption: "Bag sewing pattern",
                    alt: "Sewing pattern sheet with side panels, base, top flap, and pocket pieces" } ],
                [ { src: "images/nomia-color-studies.jpg", fit: "contain", bg: "#fff", ratio: "2.4 / 1", caption: "Color studies",
                    alt: "Five colorway drawings of the bag in grey and sage, purple and black, pink and red, lilac and navy" } ]
              ]
            },

            /* 07 PROCESS */
            {
              type: "process",
              label: "Process",
              title: "From mockup to finished bag.",
              text: [],
              steps: [
                { title: "Canvas mockups",
                  text: "Quick canvas mockups tested size, the gathered top, and cord placement.",
                  images: [
                    { src: "images/nomia-mockup-front.jpg", alt: "Canvas mockup of the bag with blue cord lacing" },
                    { src: "images/nomia-mockup-side.jpg", alt: "Canvas mockup seen from the side" } ] },
                { title: "First prototype",
                  text: "A navy and canvas prototype tried the braided handles and zip top.",
                  images: [
                    { src: "images/nomia-proto-front.jpg", focus: "50% 45%", alt: "Prototype with navy front panel, canvas sides, and braided handles" },
                    { src: "images/nomia-proto-zip.jpg", focus: "50% 45%", alt: "Prototype with a lilac zipper along the top" } ] },
                { title: "Cutting & sewing",
                  text: "Pattern pieces were cut and sewn on an industrial machine.",
                  images: [
                    { src: "images/nomia-pattern-pieces.jpg", alt: "Paper pattern pieces laid out on a wood floor" },
                    { src: "images/nomia-sewing.jpg", alt: "Navy panel being sewn on an industrial sewing machine" } ] },
                { title: "Pockets & side panels",
                  text: "Side panels were built with their pockets and loops, and test-fit with a bottle.",
                  images: [
                    { src: "images/nomia-bottle-pocket.jpg", focus: "50% 55%", alt: "Bottle test-fit in the pocket of a lilac side panel, held with sewing clips" },
                    { src: "images/nomia-side-panel.jpg", focus: "55% 45%", alt: "Finished lilac side panel with a pocket, olive twill base, and cord loops, next to a ruler" } ] },
                { title: "Assembly",
                  text: "The bungee net and shoulder strap went on last.",
                  images: [
                    { src: "images/nomia-assembly.jpg", focus: "45% 50%", alt: "Nearly finished bag with bungee net and shoulder strap on a work table" } ] }
              ]
            },

            /* 08 KEY FEATURES */
            {
              type: "split",
              label: "Key Features",
              title: "Made to carry more.",
              text: [],
              reverse: true,
              images: [
                { src: "images/nomia-final-front.jpg", focus: "50% 40%", alt: "Front of the finished bag with the bungee net, braided handles, and a water bottle in the side pocket" },
                { src: "images/nomia-back.jpg", focus: "50% 40%", alt: "Back of the finished bag showing the zippered outer compartment" }
              ],
              listTitle: "Features",
              list: [
                "Spacious main outer compartment",
                "Water bottle holder with an adjustable cord",
                "Bungee cord net for external gear",
                "Short handle for hand carry",
                "Long handle as an adjustable shoulder / crossbody strap"
              ]
            },

            /* 09 BILL OF MATERIALS */
            {
              type: "table",
              label: "Bill of Materials",
              title: "What it took to build.",
              text: [],
              caption: "Bill of materials",
              columns: ["Material", "Qty", "Unit", "Price"],
              rows: [
                ["Navy 500D Cordura nylon fabric", "2", "yards", "$20.00"],
                ["Light purple polyester fabric", "1", "yard", "$2.99"],
                ["Green polyester fabric", "1", "yard", "$4.99"],
                ["High-density foam padding, 0.25 in", "1.25", "yards", "$11.22"],
                ["White cotton-polyester twill", "3", "yards", "$8.57"],
                ["Army green reflective PPM cord, 8 mm", "3", "yards", "$1.60"],
                ["Elastic bungee shock cord, 3 mm", "10", "meters", "$9.69"],
                ["Spring toggle stopper (lock)", "2", "pieces", "$0.22"],
                ["Grey zipper", "2", "yards", "$1.74"],
                ["Nickel-plated snap hook, 52 mm", "2", "pieces", "$0.67"]
              ],
              total: ["Total", "", "", "$61.69"]
            },

            /* 10 FINAL PHOTOS - placeholders until the photo shoot is done */
            {
              type: "gallery",
              label: "Final Photos",
              title: "Final photos coming soon.",
              text: [
                "Finished photography of the Nomia Pack is in progress. Check back soon to see the final bag in use."
              ],
              rows: [
                [ { hint: "Final photo coming soon" },
                  { hint: "Final photo coming soon" },
                  { hint: "Final photo coming soon" } ]
              ]
            }
          ]
        }
      },
      {
        title: "Pologlow",
        category: "id",
        description: "An interactive Polaroid-inspired table lamp that stores and displays instant photos in a warm glow.",
        image: "images/pologlow-glow.jpg",
        imageFit: "contain",                             // show the whole photo on the card, not a crop
        imageAlt: "Pologlow lamp glowing in a dark room, its clear curved shade lighting a stack of photo cards",
        link: "",
        caseStudy: {
          id: "pologlow",                                // page address becomes #works/pologlow
          theme: "pologlow",                             // Syne headings (see style.css)
          accent: "#C81D6B",                             // pink section labels, from the Pologlow title color
          titleImage: "",
          subtitle: "An interactive Polaroid-inspired table lamp",
          heroImage: "images/pologlow-studio.jpg",
          heroImageAlt: "Studio render of the Pologlow lamp: a clear curved shade over a rotating stack of photo cards on a dark base",
          heroImageShape: "tall",
          heroTint: false,
          facts: [
            { label: "Role",         value: "Industrial design, prototyping, fabrication" },
            { label: "Timeline",     value: "6 weeks" },
            { label: "Tools",        value: "SolidWorks, KeyShot, 3D printing" },
            { label: "Deliverables", value: "Functional full-scale prototype, production-ready documentation, material specifications" }
          ],
          sections: [
            {
              type: "text",
              label: "Overview",
              title: "Light meets memory",
              text: [
                "The Pologlow is a contemporary table lamp inspired by the tactile experience of Polaroid photography. The project explores how a familiar photographic object can be transformed into an interactive lighting experience while preserving the nostalgia and physicality of instant photography."
              ],
              figures: [
                { src: "images/pologlow-dial-sketch.jpg",
                  alt: "Line drawing of a hand turning the side dial of the Pologlow lamp to flip through its stack of photo cards",
                  title: "Core challenge",
                  text: "Collaborate with an established brand to design a tabletop lamp." }
              ]
            },
            {
              type: "text",
              label: "Brand research",
              title: "A small gallery for the moments you’ve captured",
              text: [
                "Drawing on Polaroid’s visual language, the Pologlow reimagines the relationship between light and memory. This tabletop lamp doesn’t just illuminate a space, it creates a small gallery for the moments you’ve captured. Its design allows you to store and display your Polaroids, while the warm glow intentionally washes over each photo, bringing their colors and stories forward. The result is an interactive display that turns everyday illumination into a way of honoring memories."
              ],
              image: "images/pologlow-brand.jpg",          // beside the text
              imageAlt: "The Polaroid wordmark and rainbow stripe, softly glowing"
            },
            {
              type: "compare",
              label: "Rough sketches and planning",
              title: "Sizing the photo card",
              softIntro: true,
              text: [
                "Early sketch studies explored the photo frame, rotating mechanism, and compact silhouette, testing how the object could feel tactile, display-ready, and easy to use."
              ],
              // Drag the divider: sketch on the left, finished card on the right.
              before: { src: "images/pologlow-sketch.jpg", label: "Sketch",
                        alt: "Sketch of the photo card: total film size 3.4 by 2.1 inches, photo area 2.4 by 1.8 inches" },
              after:  { src: "images/pologlow-card.jpg",   label: "Photo card",
                        alt: "Finished photo card holding a street photo inside a border of pastel squares, with two slots for the rotating axle" }
            },
            {
              type: "text",
              label: "Form and mechanism ideation",
              title: "How photos rotate and latch",
              softIntro: true,
              text: [
                "Detail sketches exploring how photos rotate and latch (rotary axle, gear clicks, detents, or rolodex-style sleeves)."
              ],
              figures: [
                { src: "images/pologlow-mechanism-sketch.jpg",
                  alt: "Notebook sketch of the rotating axle with side knobs, identical rails, and a card stopper, next to a traditional Rolodex cylinder",
                  title: "Rotating axle",
                  // notes taken from the sketch annotations
                  list: [
                    "Side knobs: increased size for more grip, and more like an old-fashioned camera",
                    "Easy grip for rotating",
                    "Identical rails hold each photo card",
                    "Card stopper keeps cards from falling off",
                    "Why it works: physics and gravity, compared with a traditional Rolodex’s complete cylinder"
                  ] }
              ]
            },
            {
              type: "text",
              label: "Final design",
              title: "Built to glow",
              text: [],
              figures: [
                { src: "images/pologlow-glow.jpg",
                  alt: "Render of the Pologlow lit in a dark room, light spilling through the clear shade onto the photo cards",
                  title: "A warm wash of light",
                  text: "When lit, the clear shade washes a warm glow over the displayed photo, bringing its colors forward like a small gallery." },
                { src: "images/pologlow-orthographic.png",
                  fit: "natural",                        // small CAD drawing shown at its own size
                  alt: "Orthographic CAD views of the Pologlow: top, front, and side",
                  title: "Orthographic views",
                  text: "Top, front, and side views from the SolidWorks model, part of the production-ready documentation." },
                { src: "images/pologlow-prototype.jpg",
                  alt: "3D-printed Pologlow prototype lit from within, with a pink-framed instant photo on the front card",
                  title: "Full-scale prototype",
                  text: "A functional full-scale prototype, 3D printed and assembled to test the rotating photo cards and the way light falls across each photo." }
              ]
            },
            {
              type: "text",
              label: "Key features",
              title: "Made to be handled",
              text: [],
              figures: [
                { src: "images/pologlow-features.jpg",
                  fit: "natural",                        // whole render shown, scaled rather than cropped
                  alt: "Render of the Pologlow with its shade tilted back and two photo cards flipped open on the central spindle",
                  features: [
                    { title: "Movable shade",
                      text: "The shade is designed with a smooth rotational mechanism that allows it to pivot up to 90 degrees, giving users full control over the direction of light. This adjustability makes it easy to angle illumination precisely to suit individual preferences." },
                    { title: "Photo rotation",
                      text: "Photos attached to individual cards are clipped onto a central spindle that can be manually rotated up to 180 degrees. This mechanism allows users to smoothly flip and adjust the photos, encouraging easy interaction and fluid movement during browsing or viewing." },
                    { title: "Lighting display",
                      text: "An overhead light is positioned to shine directly onto the photos, enhancing visibility and detail. The light is easily activated with a gentle press and emits a soft pastel glow that subtly illuminates the images without overpowering them." }
                  ] }
              ]
            },
            {
              type: "text",
              label: "Reflection",
              title: "Next steps",
              text: [
                "If taken into mass production, the next step would be resolving the base for injection molding: adding draft angles, internal boss locations for the PCB and weights, and optimizing the rotary spindle for snap-fit assembly to reduce part count.",
                "Also, because instant film emulsions are sensitive to heat and prolonged direct UV/light exposure, designing the LED enclosure required internal heat management and selecting a low-heat, diffused light source to illuminate the prints safely without degrading the photograph over time."
              ],
              fullImage: "images/pologlow-dimensions.png",
              fullImageAlt: "Dimensioned drawing of the Pologlow: isometric view with a 75-degree shade rotation and 180-degree dial rotation, true radii of 1.25 and 4.85, and a top view measuring 4.75 by 5.95 with a 2.76 diameter knob",
              fullImageStyle: "drawing"                  // shown at its own size so the linework stays crisp
            }
          ]
        }
      },
      {
        title: "LeapFrog: A Product Redesign",
        category: "id",
        subcategory: "CAD Work",                         // shown under a "CAD Work" heading within Industrial Design
        description: "A redesign of the LeapFrog Mr. Pencil learning toy with a wider screen, an activity dial, and a more ergonomic grip, modeled in CAD and 3D printed.",
        image: "images/leapfrog-card-exploded.jpg",
        imageFit: "contain",
        imageBackground: "#fff",
        imageAlt: "Exploded CAD view of the LeapFrog redesign: shell panels, screen frame, circuit boards, speaker, dial, and pencil stylus spread apart",
        link: "",
        caseStudy: {
          id: "leapfrog",                                // page address becomes #works/leapfrog
          theme: "leapfrog",                             // smaller hero title (see style.css)
          layout: "studio",

          /* 01 HERO */
          hero: {
            title: "LeapFrog: A Product Redesign",
            kicker: "Industrial Design · CAD Work",
            subtitle: "Mr. Pencil, sketch, write, and read",
            description: "I chose to redesign the LeapFrog Mr. Pencil because I saw an opportunity to expand its interactive learning experience through improved functionality, more engaging features, and a refreshed design that encourages creativity and exploration.",
            year: "",
            meta: [
              { label: "Discipline", value: "Industrial Design, CAD" },
              { label: "Category",   value: "Children’s learning toy, ages 3+" },
              { label: "Scope",      value: "Teardown, Sketching, Foam Model, CAD, 3D Printing" },
              { label: "Tools",      value: "Rhino, Procreate, KeyShot, Vizcom" }
            ],
            image: { src: "images/leapfrog-original-photo.jpg", fit: "contain", bg: "#fff",
                     alt: "The original LeapFrog Mr. Pencil's Scribble, Write & Read: white and green body, small screen, alphabet keypad, and a yellow pencil stylus on a cord" }
          },

          sections: [
            /* 02 ORIGINAL PRODUCT */
            {
              type: "split",
              label: "Original Product",
              title: "Mr. Pencil’s Scribble, Write & Read.",
              text: [
                "The original toy combines traditional physical controls with a digital touchscreen to create a guided, interactive learning experience. Its core interaction revolves around selecting an activity, using the stylus, and receiving audio and visual feedback.",
                "8.6 in tall, 7.7 in wide, 14.4 oz. For ages 3+."
              ],
              images: [
                { src: "images/leapfrog-original.jpg", fit: "contain", bg: "#F5F5F5",
                  alt: "The original LeapFrog Mr. Pencil's Scribble, Write & Read: white and green body, small screen, alphabet keypad, and a pencil stylus on a cord" }
              ],
              listTitle: "Key features",
              list: [
                "Audio feedback: verbal instructions, letter sounds, and spoken words",
                "Interactive learning: physical buttons combined with touchscreen interaction",
                "Portable design: compact, handheld tabletop device",
                "Battery powered: uses 3 AA batteries",
                "Repeat function: replays instructions or questions",
                "Automatic shutoff: powers down after inactivity",
                "LED feature: indicates a correct answer"
              ]
            },

            /* 03 TEARDOWN */
            {
              type: "gallery",
              label: "Teardown",
              title: "Main inner components.",
              text: [
                "Taking the toy apart revealed a speaker, the main circuit board, smaller boards for the light and the power switch, and a flexible membrane connector running to the keypad circuit."
              ],
              rows: [
                [ { src: "images/leapfrog-teardown.jpg", caption: "Speaker, main circuit board, and the smaller light and switch boards",
                    alt: "Opened LeapFrog toy showing the speaker, green main circuit board, ribbon cables, and smaller boards inside the green shell" },
                  { src: "images/leapfrog-membrane.jpg", focus: "50% 40%", caption: "Flexible membrane connector and keypad circuit",
                    alt: "Flexible membrane keypad circuit being peeled away from the white shell" } ]
              ]
            },

            /* 04 CHANGES */
            {
              type: "split",
              label: "Changes",
              title: "Write, speak, and explore.",
              text: [],
              images: [
                { src: "images/leapfrog-sketch-2.jpg", fit: "contain", bg: "#fff", ratio: "1800 / 1202",
                  alt: "Shaded sketch of the redesign with a wide screen, activity dial, home and repeat buttons, arrows, and a side-mounted pencil" }
              ],
              listTitle: "Design changes",
              list: [
                "Wider, larger screen",
                "Forward and back arrows to allow for more freedom",
                "More ergonomic form on the sides for an easier grip",
                "New position for the pencil",
                "Activity dial: replaces the traditional one-way selection method with a rotating dial, encouraging varied hand movements and more interactive exploration"
              ]
            },

            /* 05 PROCESS */
            {
              type: "process",
              label: "Process",
              title: "From sketch to foam to print.",
              text: [],
              steps: [
                { title: "Early sketch",
                  text: "Write, Speak & Explore: a first pass at the wide screen and large dial.",
                  images: [
                    { src: "images/leapfrog-sketch-1.jpg", fit: "contain", bg: "#fff", alt: "Early line sketch titled Write, Speak & Explore with a large dial and a wide screen" } ] },
                { title: "Foam model",
                  text: "A foam model of the overall structure became the guide for the CAD.",
                  images: [
                    { src: "images/leapfrog-foam.jpg", alt: "Carved purple foam model with a handle, a wood screen insert, and a round dial" } ] },
                { title: "3D printed model",
                  text: "Printing the model gave a much clearer sense of the exact measurements needed to fit the two main body panels together.",
                  images: [
                    { src: "images/leapfrog-print-inside.jpg", fit: "contain", bg: "#fff", alt: "3D printed shell with the original circuit board, speaker, and switch board mounted inside" },
                    { src: "images/leapfrog-print-front.jpg", fit: "contain", bg: "#fff", alt: "Assembled 3D printed model in black and grey with the screen, dial, and stylus cord" } ] }
              ]
            },

            /* 06 CAD WORK */
            {
              type: "gallery",
              label: "CAD Work",
              title: "Modeling the two body panels.",
              text: [
                "Main tools used: SubD Cylinder, SubD Box, Split, Pipe, BlendSrf, Patch, Sphere, ToNURBS, and Control Point Curve."
              ],
              rows: [
                [ { src: "images/leapfrog-clay.jpg", fit: "contain", bg: "#fff", caption: "Clay render",
                    alt: "White clay render of the CAD model from above, with the screen, dial, speaker, and stylus" },
                  { src: "images/leapfrog-cad-back.jpg", fit: "contain", bg: "#fff", caption: "Back with battery cover",
                    alt: "CAD model from the back showing four feet and the battery cover" } ],
                [ { src: "images/leapfrog-cad-open-1.jpg", fit: "contain", bg: "#fff", caption: "Front panel and circuit board",
                    alt: "CAD model split open, showing the circuit board mounted in the front panel" },
                  { src: "images/leapfrog-cad-open-2.jpg", fit: "contain", bg: "#fff", caption: "Back panel and battery compartment",
                    alt: "CAD model split open, showing the back panel with screw bosses and the battery compartment" } ],
                { title: "Exploded views", images: [
                  { src: "images/leapfrog-exploded-2.jpg", fit: "contain", bg: "#EDEDE8", alt: "Line drawing exploded view of the redesign from the front" },
                  { src: "images/leapfrog-exploded-1.jpg", fit: "contain", bg: "#EDEDE8", alt: "Line drawing exploded view of the redesign from the back, with the circuit boards" } ] }
              ]
            },

            /* 07 FINAL DESIGN - x / y place each numbered dot, as % across and down the image */
            {
              type: "details",
              label: "Final Design",
              title: "A friendlier way to learn.",
              text: [ "Tools: Procreate, KeyShot, Vizcom." ],
              image: { src: "images/leapfrog-hero.jpg", bg: "#F2F2EF",
                       alt: "Render of the redesigned LeapFrog toy from the front" },
              callouts: [
                { title: "Activity dial",       text: "Rotate to pick an activity.",              x: 28.8, y: 67.4 },
                { title: "Repeat",              text: "Replays instructions or questions.",      x: 47.4, y: 63.5 },
                { title: "Forward / back arrows", text: "Move freely between activities.",       x: 68.4, y: 62.5 },
                { title: "Hint",                text: "Gives a hint.",                          x: 71.6, y: 54.5 },
                { title: "Erase",               text: "Clears the drawing.",                    x: 48.0, y: 73.2 },
                { title: "Free draw",           text: "Open drawing mode.",                     x: 57.1, y: 73.2 },
                { title: "Save",                text: "Saves a drawing.",                       x: 66.2, y: 73.0 }
              ]
            },

            /* 08 RENDERS */
            {
              type: "gallery",
              label: "Renders",
              title: "Color and light.",
              text: [],
              rows: [
                [ { src: "images/leapfrog-hero.jpg", fit: "contain", bg: "#F2F2EF", caption: "Front view",
                    alt: "Render of the redesigned LeapFrog toy: green body, orange-framed screen, a colorful activity dial, and a pencil stylus on an orange cord" },
                  { src: "images/leapfrog-render-angle.jpg", fit: "contain", bg: "#fff", caption: "Three-quarter view",
                    alt: "Render of the redesign at an angle" },
                  { src: "images/leapfrog-render-glow.jpg", fit: "contain", bg: "#7A7B76", caption: "Screen frame lit",
                    alt: "Render of the redesign with the orange screen frame glowing" } ],
                { title: "Color studies", images: [
                  { src: "images/leapfrog-color-studies.jpg", fit: "contain", bg: "#C4C4C4", ratio: "2.2 / 1",
                    alt: "Color study drawings of the redesign in green, yellow, and red-orange colorways" } ] }
              ]
            },

            /* 09 NEXT STEPS */
            {
              type: "lists",
              label: "Next Steps",
              title: "If I were to continue…",
              text: [],
              columns: [
                { title: "Technical improvements", items: [
                  { t: "Make the top handle one piece, as it would be easier for manufacturing." },
                  { t: "Focus more on the mechanics of the activity dial." }
                ] },
                { title: "Other factors to consider", items: [
                  { t: "How changes in button mechanisms affect the learning process." },
                  { t: "How the character, Mr. Pencil, interacts with this different interface." },
                  { t: "How the form itself can be even more explorative." }
                ] }
              ]
            },

            /* 10 CLOSING - next project / all works */
            {
              type: "reflection",
              label: "Outcome",
              title: "Sketch, write, and read.",
              text: [
                "The redesign keeps Mr. Pencil’s guided learning but adds a wider screen, an activity dial, forward and back arrows, and a grip shaped for small hands, taken from teardown through foam, CAD, and a working 3D printed model."
              ],
              nextLabel: "Next project",
              backLabel: "Portfolio"
            }
          ]
        }
      },
      {
        title: "Bentwood Felt Lamp",                     // working title; rename anytime
        category: "other",                               // Crafting & Making
        description: "A table lamp with curving bent-wood legs and a hand-felted wool shade that softens and colors the light.",
        image: "images/lamp-glow.jpg",
        imageFit: "contain",                             // show the whole lamp on the card, not a crop
        imageAlt: "Lamp glowing warm white: a crumpled felted wool shade on four curving bent-wood legs",
        link: "",
        caseStudy: {
          id: "bentwood-felt-lamp",                      // page address becomes #works/bentwood-felt-lamp
          titleImage: "",
          subtitle: "Bent wood and felted wool table lamp",
          heroImage: "images/lamp-glow.jpg",
          heroImageAlt: "The lit lamp: a glowing felted wool shade on four curving bent-wood legs",
          heroImageShape: "tall",
          heroTint: false,
          facts: [
            { label: "Materials", value: "Bent wood laminations, felted wool, brass screws" },
            { label: "Course",    value: "" },
            { label: "Year",      value: "" }
          ],
          sections: [
            {
              type: "images",
              label: "Initial sketches",
              title: "Early ideas",
              text: [],
              // Empty src shows a grey "Add ..." box until the sketch is added.
              images: [
                { src: "", alt: "Initial lamp sketch", hint: "Add an initial sketch" },
                { src: "", alt: "Initial lamp sketch", hint: "Add an initial sketch" },
                { src: "", alt: "Initial lamp sketch", hint: "Add an initial sketch" }
              ]
            },
            {
              type: "text",
              label: "Process",
              title: "Building the frame",
              text: [],
              figures: [
                { src: "images/lamp-parts.jpg",
                  alt: "Four bent wood legs with pre-drilled screw holes laid out beside the wooden center block",
                  title: "Bent legs and hub",
                  text: "Four identical legs were bent into a gentle S-curve and drilled to fasten around a central wooden block that holds the bulb." },
                { src: "images/lamp-frame.jpg",
                  alt: "The assembled frame without its shade: four curved legs cradling a white globe bulb",
                  title: "Assembled frame",
                  text: "Assembled, the legs flare out at the top to cradle the bulb and sweep down to the table like petals." },
                { src: "images/lamp-joint.jpg",
                  alt: "Close-up of brass slotted screws fastening two bent legs to the center block",
                  title: "Brass hardware",
                  text: "Pairs of brass slotted screws fasten each leg to the hub, left visible as a small detail against the pale wood." }
              ]
            },
            {
              type: "text",
              label: "The shade",
              title: "Felted to diffuse",
              text: [],
              figures: [
                { images: [
                    { src: "images/lamp-shade-top.jpg",  alt: "Looking down into the glowing felted wool shade" },
                    { src: "images/lamp-underside.jpg",  alt: "Low view of the bent legs rising into the underside of the felted shade, the bulb glowing inside" }
                  ],
                  title: "Soft, uneven light",
                  text: "The wool shade was felted by hand, so its thickness varies across the surface. Light glows through the thin areas and catches in the folds, giving the lamp an organic, cloud-like texture." }
              ]
            },
            {
              type: "images",
              label: "In color",
              title: "One lamp, many moods",
              text: [],
              images: [
                { src: "images/lamp-blue.jpg",   caption: "Blue",   alt: "The lamp lit deep blue" },
                { src: "images/lamp-coral.jpg",  caption: "Coral",  alt: "The lamp glowing a warm coral pink" },
                { src: "images/lamp-violet.jpg", caption: "Violet", alt: "The lamp lit violet and magenta" }
              ]
            },
            {
              type: "text",
              label: "Reflection",
              title: "What I learned",
              background: "wood",                        // faint wood grain behind the text
              text: [
                "This project paired two very different materials: bent wood, which demands precision and planning, and felted wool, which is unpredictable by nature. Bending four matching legs and fastening them cleanly around a single hub taught me how small inconsistencies multiply in a symmetrical form. The felted shade pushed the other way, encouraging me to embrace irregularity and let the material shape how the light is diffused. Moving forward, I would refine the shade’s attachment and explore how its thickness could be controlled to tune the quality of light."
              ]
            }
          ]
        }
      },
      {
        title: "Edify",
        category: "ux",
        description: "A mobile tutoring platform concept that connects parents with remote tutors based on each student’s needs, schedule, and learning goals.",
        image: "",
        imageAlt: "",
        cover: "edify",                                  // animated cover from js/covers.js (replaces image). Use "" to turn off.
        link: "",

        /* CASE STUDY PAGE (optional). Delete this whole caseStudy block to turn it off.
           Anything left as "" shows a grey "Add ..." hint on the page until you fill it in.
           Section types: "text", "carousel", "compare", "research", "cards", "journey", "images". */
        caseStudy: {
          id: "edify",                                   // page address becomes #works/edify
          titleImage: "images/edify-logo.png",           // logo shown instead of the title text. Use "" for plain text.
          subtitle: "Mobile tutoring platform concept",
          heroImage: "images/edify-cover.jpg",           // e.g. "images/edify-cover.jpg"
          heroImageAlt: "A parent and teen looking at a laptop together",
          heroTint: true,                                // faded photo with a light green-to-white gradient. Use false to show the plain photo.
          facts: [
            { label: "Timeline", value: "July–August 2026" },
            { label: "Role",     value: "UX research, UI/UX design, prototyping" },
            { label: "Tools",    value: "Figma, Google Forms, Adobe After Effects" }
          ],
          sections: [
            {
              type: "text",
              label: "Overview",                         // small blue text above the title (optional)
              title: "How might we make finding the right tutor easier for parents?",
              text: [
                "Parents need an easy, trustworthy way to find tutors who match their child’s unique learning needs, schedule, and budget, while tutors need a simple platform to showcase their expertise and manage bookings. Existing solutions often lack transparency and make it difficult for both groups to connect effectively."
              ]
            },
            {
              type: "text",
              beside: true,                              // sits to the right of the section above; its image goes full width below both
              title: "Solution",
              text: [
                "The goal of Edify was to simplify the process of finding and booking qualified tutors for families. By creating a transparent, user-friendly platform, I aimed to help parents make more confident decisions by accurately matching each child’s unique learning needs, goals, and preferences with the right remote tutor, while giving tutors an easier way to showcase their expertise and manage their services."
              ],
              image: "images/edify-prototype.jpg",       // the image below the Overview and Solution text
              imageAlt: "Two Edify app screens: the home screen for Margot, and the top tutors recommended for her son Kody with match scores",

              /* Interactive points on the image. x and y are where each numbered dot sits,
                 as a percent of the image's width (x) and height (y). Delete this block for a plain image. */
              hotspots: {
                label: "Why Edify",
                title: "Tutor discovery built around the child",
                text: "Edify combines a child’s academic needs, learning preferences, and tutor qualifications to help parents find a more meaningful match.",
                hint: "Point to or tap the numbered dots on the prototype to see how.",
                points: [
                  { x: 28,   y: 49, title: "Child-first matching",
                    text: "Instead of starting with “What subject are you looking for?”, Edify starts with “Who is your child, and what do they need?” Each child’s profile (the subjects they struggle with, learning style, goals, grade level, and upcoming needs) shapes every recommendation." },
                  { x: 60.5, y: 52, title: "Qualifications plus personal fit",
                    text: "Most tutor marketplaces sort by rating, experience, subject, and price. Edify keeps those, then adds the question parents actually ask: does this person fit my child? Tutor qualifications + child’s needs + compatibility." },
                  { x: 78.5, y: 55.5, title: "Meet the tutor, not just the resume",
                    text: "Each tutor profile opens with an introduction video, so parents get a sense of personality and teaching style before booking. A transcript keeps it accessible. Choosing a tutor is partly about human connection." },
                  { x: 79.4, y: 72.7, title: "Match scores",
                    text: "Instead of leaving parents to weigh ten tutors on their own, a match score answers “Why is this tutor a good fit for my child?”, so parents can quickly spot tutors whose experience and teaching approach align with their child’s needs." }
                ]
              }
            },
            {
              type: "carousel",
              label: "High-fidelity prototypes",
              title: "From first search to booked session",
              text: [],
              // One screen per slide, in the order a parent moves through the app.
              slides: [
                { src: "images/edify-hifi-home.png",    caption: "Home",              alt: "Edify home screen greeting Margot, with a Search For a Tutor button and online learning tips" },
                { src: "images/edify-hifi-search.png",  caption: "Top matches",       alt: "Top tutors recommended for Kody, each with a match score, subjects, and grade levels" },
                { src: "images/edify-hifi-profile.png", caption: "Tutor profile",     alt: "Henry Warber's profile with rating, location, background check, about, and qualifications" },
                { src: "images/edify-hifi-video.png",   caption: "Introduction video", alt: "Henry's introduction video with a timestamped transcript below" },
                { src: "images/edify-hifi-booking.png", caption: "Book a session",    alt: "Select the date screen with subject, day, time, session length prices, and comments" },
                { src: "images/edify-hifi-subject.png", caption: "Pick a subject",    alt: "Subject dropdown open on the booking screen, listing ACT Prep, Algebra, and AP courses" }
              ],
              image: "images/edify-mockup-desk.jpg",     // shown full width under the carousel
              imageAlt: "Phone showing the Edify home screen greeting Margot, lying on a wooden desk beside homework, books, and a laptop"
            },
            {
              type: "research",
              label: "Research",                         // small blue text above the title (optional)
              title: "What to know about Parents and tutors?",
              text: [
                "Through user interviews and competitive analysis, I uncovered the challenges parents and tutors face with remote tutoring, and the key pain points that shaped the design."
              ],
              columns: [
                { title: "Methods",      items: ["5 user interviews", "Online survey", "Competitive analysis", "Affinity mapping"] },
                { title: "Participants", items: ["Parents", "Independent tutors"] },
                { title: "Duration",     items: ["1 week"] }
              ],
              questionsTitle: "Key research questions",
              questions: [
                "What information do parents need to confidently choose a tutor?",
                "What challenges do tutors face when managing bookings and attracting students?",
                "How can a platform personalize tutor recommendations for each child’s learning needs?"
              ],
              insights: [
                { title: "Insight #1", text: "Parents need an efficient way to compare and book tutors." },
                { title: "Insight #2", text: "Parents don’t just want a qualified tutor, but also the right tutor for their child’s unique learning style, goals, and personality." },
                { title: "Insight #3", text: "Trust and transparency influence decision-making." }
              ]
            },
            {
              type: "text",
              label: "Personas",                         // small blue text above the title (optional)
              title: "Understand the user",
              softIntro: true,                           // intro text smaller, italic, and lighter
              text: [
                "I turned interview notes and quotes into an affinity map, then distilled the patterns into a persona to keep every design decision grounded in a real parent’s needs."
              ],
              // Image + explanation rows, alternating sides. Each row: src, alt, title, text.
              figures: [
                { src: "images/edify-affinity-map.png",
                  alt: "Affinity map of sticky notes and parent quotes grouped into six themes: Trust & Transparency, Tutor Profile, Child Personalization, Search Function, Booking, and Communication",
                  title: "Affinity map",
                  list: [
                    "Grouped what parents told me into six themes: trust and transparency, tutor profiles, child personalization, search, booking, and communication",
                    "Starred the notes that came up most often: background checks, a clear tutor introduction, matching based on each child’s needs, subject and grade filters, booking confirmation, and easy messaging",
                    "Those starred needs became the core of Edify"
                  ] },
                { src: "images/edify-persona-margot.png",
                  alt: "Persona card for Margot Yung, 37, a nurse with a master’s degree from Townsend, Tennessee, married with three kids, with her goals and frustrations",
                  title: "Meet Margot",
                  text: "Margot Yung is a 37-year-old nurse and mother of three who needs a qualified remote tutor for her son, Kody. She wants a tutor who fits his schedule, subjects, and budget, but a busy schedule makes booking and communicating hard, and she worries about a tutor’s trustworthiness and background. Her goals and frustrations shaped Edify’s match scores, introduction videos, and simple booking flow." }
              ]
            },
            {
              type: "cards",
              label: "Usability testing",                // small blue text above the title (optional)
              title: "Design improvements based on usability testing",
              softIntro: true,                           // intro text smaller, italic, and lighter
              text: [
                "Testing showed parents struggled to compare tutors quickly, so I redesigned the search results around what they look for first."
              ],
              numbered: true,                            // shows 01, 02, ... on each card
              items: [
                { title: "Personalized recommendations", text: "Recommendations are tailored to each child’s learning needs." },
                { title: "Match percentage",             text: "Helps parents quickly compare tutor suitability." },
                { title: "Improved information hierarchy", text: "Ratings, experience, and descriptions are easier to scan." },
                { title: "Enhanced tutor cards",         text: "More relevant information is visible before opening a profile." },
                { title: "Color-coded learning tags",    text: "Subjects and grade levels can be identified at a glance." }
              ]
            },
            {
              type: "cards",
              label: "Accessibility",
              title: "Designed for accessibility",
              text: [],
              // Screens and color palette shown beside the cards. Delete either to leave it out.
              screens: [
                { src: "images/edify-hifi-video.png",   alt: "Tutor introduction video with a timestamped transcript" },
                { src: "images/edify-hifi-booking.png", alt: "Booking screen with clearly labeled subject, day, and time fields" }
              ],
              palette: [
                { color: "#433DE1", name: "Indigo" },
                { color: "#B7E399", name: "Soft green" },
                { color: "#301F1F", name: "Espresso" },
                { color: "#FFF7EF", name: "Cream" }
              ],
              items: [
                { title: "Readability",      list: ["High-contrast color palette", "Clear typography", "Strong visual hierarchy"] },
                { title: "Interaction",      list: ["Large touch targets", "Clearly labeled form fields", "Consistent navigation"] },
                { title: "Inclusive content", list: ["Tutor introduction videos include transcripts", "Information communicated through both text and visuals"] },
                { title: "Usability",        list: ["Personalized recommendations reduce cognitive load", "Color paired with text labels for easy recognition"] }
              ]
            },
            {
              type: "text",
              label: "Sticker sheet",
              title: "A consistent design system",
              softIntro: true,                           // intro text smaller, italic, and lighter
              text: [
                "These principles are built into a shared set of components, so typography, color, buttons, and controls look and behave the same on every screen."
              ],
              fullImage: "images/edify-ui-kit.png",      // shown full width, uncropped
              fullImageAlt: "Edify sticker sheet: Shippori Antique and Sintony typography, main colors 433DE1, B7E399, 301F1F and FFF7EF, logo, icons, navigation bar, main and secondary buttons, tutor card, profiles, dropdowns, subject chips, calendar control, text field, and checkbox"
            },
            {
              type: "compare",
              label: "Wireframes",
              title: "From paper to pixels",
              softIntro: true,                           // intro text smaller, italic, and lighter
              text: [
                "I sketched several layouts for the homepage and tutor profile on paper, starred the strongest ideas, then rebuilt them as digital wireframes to map the full flow, from search through booking."
              ],
              // Drag the divider: the left image shows on the left side, the right image on the right.
              before: { src: "images/edify-wireframes-paper.jpg",   label: "Paper sketches",
                        alt: "Hand-drawn wireframe sketches: four homepage layouts labeled A to D and four tutor profile layouts" },
              after:  { src: "images/edify-wireframes-digital.png", label: "Digital wireframes",
                        alt: "Grayscale digital wireframes: menu, home, tutor detail, tips video, tutor profile, date and time booking, booking confirmed, and my sessions" }
            },
            {
              type: "text",
              label: "Reflection",                       // small blue text above the title (optional)
              title: "What I learned",
              background: "mesh",                        // soft blue / yellow / white color-point background. Use "" for none.
              cover: "edify",                            // animated logo beside the text (from js/covers.js). Use "" to turn off.
              text: [
                "Designing Edify reinforced the importance of creating solutions around real user needs rather than assumptions. Throughout the project, I learned how research, usability testing, and continuous iteration shape more thoughtful design decisions. One of the biggest challenges was balancing detailed tutor information with a clean, intuitive interface, which required multiple iterations to simplify the experience without sacrificing trust and transparency. Looking ahead, I would continue refining the personalized matching experience through additional user testing while exploring features such as progress tracking and AI-assisted tutor recommendations."
              ]
            }
          ]
        }
      },
      {
        title: "Wood Disk Trophy",
        category: "other",
        description: "A sculptural walnut and basswood stand designed to hold and showcase a lathed wooden disc.",
        image: "images/trophy-display.jpg",
        imageFit: "contain",                             // show the whole photo on the card, not a crop
        imageAlt: "Walnut disc held upright by curving light-wood arms on a sculptural stand",
        link: "",
        caseStudy: {
          id: "wood-disk-trophy",                        // page address becomes #works/wood-disk-trophy
          titleImage: "",
          subtitle: "Walnut and basswood display stand",
          heroImage: "images/trophy-disc.jpg",
          heroImageAlt: "The lathed walnut disc on its own, showing its swirling grain",
          heroTint: false,
          facts: [
            { label: "Materials", value: "Walnut and basswood" },
            { label: "Course",    value: "Woodworking I" },
            { label: "Year",      value: "2026" }
          ],
          sections: [
            {
              type: "text",
              label: "Overview",
              title: "A vessel for a lathed disc",
              text: [
                "After creating a lathed wooden disc, the objective was to design and fabricate a vessel that would both contain and showcase it. The only project requirement was to incorporate lathed wood veneer into the final design."
              ]
            },
            {
              type: "text",
              beside: true,                              // sits to the right of the Overview
              label: "Approach",
              title: "Let the disc lead",
              text: [
                "My goal was to create a display that celebrated the craftsmanship of the lathed wooden disc by making it the visual centerpiece of the design. Every decision was made to support and highlight the disc rather than compete with it."
              ]
            },
            {
              type: "images",
              label: "Final piece",
              title: "Built around the disc",
              text: [],
              images: [
                { src: "images/trophy-display.jpg",      caption: "Display position", alt: "Front three-quarter view of the stand holding the walnut disc upright" },
                { src: "images/trophy-disc-removed.jpg", caption: "Disc removed",     alt: "The stand on its own, showing the curved arms, pegs, and walnut cradle" },
                { src: "images/trophy-back.jpg",         caption: "Back view",        alt: "Back of the stand with the disc seated in the walnut cradle between two arms" }
              ]
            },
            {
              type: "text",
              label: "Reflection",
              title: "What I learned",
              background: "wood",                        // faint walnut grain behind the text
              text: [
                "Beyond exploring form and presentation, this project expanded my technical woodworking abilities, particularly in joinery, precision shaping, and finishing. It reinforced the importance of balancing aesthetics with craftsmanship to create a thoughtful and cohesive final product."
              ]
            }
          ]
        }
      },
      {
        title: "Candle Holder",
        category: "other",
        description: "A functional candle holder cut, bent, and riveted from a single 12\" × 18\" sheet of aluminum.",
        image: "images/candle-final.jpg",
        imageAlt: "Lit tea light inside an aluminum candle holder with curling petal-like arms on a wooden table",
        link: "",
        caseStudy: {
          id: "candle-holder",                           // page address becomes #works/candle-holder
          accent: "#B8460E",                             // orange section labels for this page (dark enough to read on white and metal)
          titleImage: "",
          subtitle: "Aluminum sheet metal candle holder",
          heroBackground: "images/candle-bokeh.jpg",     // photo behind the header, darkened for readability. Use "" for none.
          heroImage: "images/candle-final.jpg",
          heroImageAlt: "Lit tea light inside the finished aluminum candle holder, its folded arms catching the light",
          heroTint: false,
          facts: [
            { label: "Materials", value: "Aluminum sheet metal" },
            { label: "Course",    value: "Metalworking I" },
            { label: "Year",      value: "2025" }
          ],
          sections: [
            {
              type: "text",
              label: "Overview",
              title: "One sheet, no waste",
              text: [
                "The objective of this project was to design and fabricate a functional candle holder using a single 12\" × 18\" sheet of metal. Every cut, bend, and connection had to be carefully planned to maximize the material while creating a stable and visually engaging final product. The project emphasized thoughtful design, efficient material use, and precision in metal fabrication techniques."
              ]
            },
            {
              type: "text",
              label: "Design process",
              title: "From folded studies to final form",
              text: [],
              figures: [
                { src: "images/candle-studies.jpg",
                  alt: "Small folded and curled aluminum studies laid out on a workbench",
                  title: "Material exploration",
                  text: "Early metal studies tested how light, shadow, and folded form could shape the candle holder’s presence." },
                { images: [
                    { src: "images/candle-top.jpg",       alt: "Top view of a prototype: an octagonal riveted plate with paired curved arms on four sides" },
                    { src: "images/candle-prototype.jpg", alt: "Prototype standing on curved legs with a cross-shaped divider on top" }
                  ],
                  title: "Form refinement",
                  text: "Prototype iterations narrowed the proportions, curve, and cut line so the object felt balanced from every angle." }
              ]
            },
            {
              type: "text",
              label: "Final piece",
              title: "Curves that frame the flame",
              text: [],
              fullImage: "images/candle-unlit.jpg",
              fullImageAlt: "The finished aluminum candle holder unlit on a wooden table, showing its riveted octagonal base, scored X center, curved arms, and rolled feet",
              fullImageStyle: "photo"                    // edge-to-edge photo instead of a framed sheet
            },
            {
              type: "text",
              label: "Reflection",
              title: "What I learned",
              background: "metal",                       // pale blue brushed metal behind the text
              text: [
                "This project challenged me to balance creativity with the constraints of working from a single sheet of metal. My intention was to create a design that emphasized the candle as the focal point while using curved forms to add movement and visual interest. Through the fabrication process, I strengthened my skills in sheet metal forming, bending, rolling, and assembly, while gaining a greater appreciation for planning designs that are both manufacturable and aesthetically cohesive."
              ]
            }
          ]
        }
      },
      {
        title: "Crossbody Tote",                         // working title; rename anytime
        category: "other",
        description: "A lined crossbody tote with layered front pockets, braided trim, and a long two-tone strap.",
        image: "images/bag-front.jpg",
        imageFit: "contain",                             // show the whole photo on the card, not a crop
        imageAlt: "Pink and rust striped tote with a black front pocket panel, braided burgundy trim, and a black strap",
        link: "",
        caseStudy: {
          id: "crossbody-tote",                          // page address becomes #works/crossbody-tote
          titleImage: "",
          subtitle: "Lined crossbody tote with layered pockets",
          heroImage: "images/bag-flat.jpg",
          heroImageAlt: "The finished tote laid flat, showing the black pocket panel and the long strap looped above",
          heroImageShape: "tall",
          heroTint: false,
          facts: [
            { label: "Materials", value: "Printed cotton, black nylon, satin lining, braided trim" },
            { label: "Process",   value: "Pattern cutting, sewing, lining" }
          ],
          sections: [
            {
              type: "text",
              label: "Process",
              title: "From flat pieces to finished bag",
              text: [],
              figures: [
                { src: "images/bag-pieces.jpg",
                  alt: "Cut satin lining and striped cotton pieces laid out on a gridded cutting table",
                  title: "Cutting the pattern",
                  text: "The outer shell and satin lining were cut as matching panels, with notched corners that fold into the bag’s boxed base." },
                { src: "images/bag-pocket-panel.jpg",
                  alt: "The front pocket panel before assembly: black nylon with quilted stitch lines, a striped accent band, braided trim, and a shaped pocket",
                  title: "Building the pocket panel",
                  text: "The front panel was assembled separately: black nylon with stitched channels, a striped accent band, and a shaped pocket edged in braided trim, before being sewn onto the bag." },
                { src: "images/bag-interior.jpg",
                  alt: "Looking down into the tote at the smooth champagne satin lining and the open tops of the front pockets",
                  title: "Lined interior",
                  text: "A satin lining finishes the inside, while the front pockets sit open at the top for quick access." }
              ]
            },
            {
              type: "images",
              label: "Final piece",
              title: "Front and back",
              text: [],
              images: [
                { src: "images/bag-angled.jpg", caption: "Front", alt: "Front of the tote at an angle, showing its layered black pockets, braided trim, and strap" },
                { src: "images/bag-back.jpg",  caption: "Back",  alt: "Back of the tote showing the full striped cotton print and the strap" }
              ]
            },
            {
              type: "text",
              label: "Worn",
              title: "On the shoulder",
              text: [],
              figures: [
                { images: [
                    { src: "images/bag-worn-front.jpg", alt: "The tote worn over one shoulder, front pockets facing out, strap held at the shoulder" },
                    { src: "images/bag-worn-back.jpg",  alt: "The tote worn crossbody, seen from behind, resting at the hip" }
                  ],
                  fit: "natural",                        // tall photos shown whole, side by side
                  title: "Sized to carry",
                  text: "The long strap lets the bag sit at the hip, worn over the shoulder or crossbody, with the front pockets within easy reach." }
              ]
            }
          ]
        }
      },
      {
        title: "Storage Display Table",
        category: "other",
        comingSoon: true,                                // shows "Coming soon" over the image and hides the case study. Delete this line to publish it.
        description: "A small table with a display top for plants and an open base that keeps books and sketchbooks within reach.",
        image: "images/table-styled.jpg",
        imageFit: "contain",                             // show the whole photo on the card, not a crop
        imageAlt: "Small wooden table with scalloped apron and notched legs, a plant on top and sketchbooks stored underneath",
        link: "",
        caseStudy: {
          id: "storage-display-table",                   // page address becomes #works/storage-display-table
          titleImage: "",
          subtitle: "Display table with open book storage",
          heroImage: "images/table-styled.jpg",
          heroImageAlt: "The finished table holding a potted plant on its inset top, with books and sketchbooks stored in the open base",
          heroImageShape: "tall",                        // portrait photo in the header
          heroTint: false,
          facts: [
            { label: "Materials", value: "Basswood" },
            { label: "Course",    value: "Metalworking I" },
            { label: "Year",      value: "2025" }
          ],
          sections: [
            {
              type: "text",
              label: "Design process",
              title: "From silhouette to finished piece",
              text: [],
              // Image + text rows, alternating sides. An empty src shows a grey "Add ..." box until the image is added.
              figures: [
                { src: "", hint: "Add the initial table sketch",
                  alt: "Ink sketch of the table with a plant on top and books below",
                  title: "01 · Initial direction",
                  text: "The table’s overall silhouette established the furniture piece as simple, functional, and easy to read." },
                { images: [
                    { src: "images/table-shop.jpg",  alt: "Workbench with milled boards, legs, and joinery pieces for the table in progress" },
                    { src: "images/table-joint.jpg", alt: "Close-up of a test corner joint for the table frame, dry-fitted on the workbench" }
                  ],
                  title: "02 · Fabrication",
                  text: "Parts were milled and the frame joinery was cut and dry-fitted at the workbench before assembly." },
                { src: "", hint: "Add the detail sketches",
                  alt: "Detail sketches of the scalloped apron edge and a leg profile",
                  title: "03 · Detail pass",
                  text: "Material and edge decisions were refined through smaller views of the table’s touch points." },
                { src: "images/table-finished.jpg",
                  alt: "The finished table on its own, showing the inset top panel, scalloped apron, and notched legs",
                  title: "04 · Final read",
                  text: "The finished piece balances sturdy construction with a clean furniture profile." }
              ]
            },
            {
              type: "text",
              label: "In use",
              title: "Display on top, storage below",
              text: [],
              fullImage: "images/table-in-use.jpg",
              fullImageAlt: "The table at home with a plant on its inset top and folded fabrics stored upright in the open base",
              fullImageStyle: "photo tall"
            }
          ]
        }
      }
    ]
  },

  /* ---------- CONTACT PANEL ---------- */
  contact: {
    title: "Get in touch",
    message: "Open to internships, collaborations, and freelance projects.",
    // Each link: label (left), text (right, grey), url.
    // Email links start with mailto:
    links: [
      { label: "Email",    text: "loganmims.design@gmail.com",     url: "mailto:loganmims.design@gmail.com" },
      { label: "LinkedIn", text: "/in/logan-mims-30923934b",      url: "https://www.linkedin.com/in/logan-mims-30923934b" }
    ]
  }
};
