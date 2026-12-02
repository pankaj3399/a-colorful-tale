import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import './BusinessVision.css'

// Content is taken verbatim from the pitch deck (Comparables, then pages 19–25).

const sections = [
  { id: 'comparables', label: 'Comparables' },
  { id: 'structure', label: 'Structure + Format' },
  { id: 'audience', label: 'Audience' },
  { id: 'franchise', label: 'Franchise + Release' },
  { id: 'phase-map', label: 'Phase Map' },
  { id: 'visual-style', label: 'Visual Style' },
  { id: 'directors', label: 'Director Wishlist' },
  { id: 'budget', label: 'Budget' },
  { id: 'why', label: 'Why Me. Why Now.' },
]

function Item({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <li>
      <strong>{label}:</strong> {children}
    </li>
  )
}

export default function BusinessVision() {
  useEffect(() => {
    document.title = 'Business Vision · A Colorful Tale'
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="bv-page">
      <div className="bv-topbar">
        <Link to="/executive-preview" className="bv-back">
          <ArrowLeft size={14} /> Executive Preview
        </Link>
        <a href="mailto:Ohitiin@gmail.com" className="bv-back">Contact</a>
      </div>

      <header className="bv-cover">
        <p className="bv-eyebrow">Business Vision</p>
        <h1 className="bv-title">
          <img src="/images/title.png" alt="A Colorful Tale" />
        </h1>
        <p className="bv-byline">Story and Vision — Created and Written by Ohitiin</p>
        <p className="bv-copyright">
          Copyright © 2026 by Ohitiin.
          <br />
          All Rights Reserved.
        </p>
      </header>

      <nav className="bv-toc" aria-label="Sections">
        {sections.map((s) => (
          <a key={s.id} href={`#${s.id}`}>{s.label}</a>
        ))}
      </nav>

      <main className="bv-body">
        {/* COMPARABLES */}
        <section id="comparables">
          <h2>Comparables</h2>
          <p className="bv-lead">
            <strong>A Colorful Tale</strong> sits at the intersection of emotionally driven
            narrative, surreal visual storytelling, and genre-bending musical structure. These three
            comparable reflect its potential impact, tone, and marketability.
          </p>

          <div className="bv-comps">
            <article className="bv-card">
              <h3><em>Inside Out</em> (Pixar, 2015)</h3>
              <p className="bv-why">Why it’s the primary comparable:</p>
              <p>
                Like <em>Inside Out</em>, <em>A Colorful Tale</em> externalizes a child’s internal
                emotional experience through personified characters. Where Joy, Sadness, and Anger
                represent Riley’s inner turmoil, the living keepsakes in <em>A Colorful Tale</em>{' '}
                represent Blue’s suppressed memories, identity, and cultural roots. Both films blend
                surreal logic with emotional truth.
              </p>
              <ul>
                <Item label="Emotional core">Processing grief, isolation, and change.</Item>
                <Item label="Visual metaphor">Surreal internal space = bedroom that becomes a musical dreamscape.</Item>
                <Item label="Proven success">$858M global box office, Academy Award for Best Animated Feature.</Item>
              </ul>
            </article>

            <article className="bv-card">
              <h3><em>Encanto</em> (Disney, 2021)</h3>
              <p className="bv-why">Why it’s a strong musical parallel:</p>
              <p>
                <em>Encanto</em> showcases a multi-character ensemble, each with distinct sounds,
                flaws, and emotional arcs—just like Blue’s keepsakes. It weaves Latin rhythms,
                cultural specificity, and intergenerational trauma into a modern animated musical.{' '}
                <em>A Colorful Tale</em> takes this further: blending hip-hop, soul, funk, and spoken
                word across a multicultural cast.
              </p>
              <ul>
                <Item label="Genre-bending music">Funk, hip-hop, soul, ballads.</Item>
                <Item label="Ensemble harmony">Tension &gt; Musical revelation &gt; Emotional catharsis.</Item>
                <Item label="Cultural reach">#1 Billboard soundtrack, viral TikTok success (“We Don’t Talk About Bruno”)</Item>
              </ul>
            </article>

            <article className="bv-card">
              <h3><em>The Little Prince</em> (Netflix, 2015)</h3>
              <p className="bv-why">Why it’s a tone/structure match:</p>
              <p>
                While not a musical, <em>The Little Prince</em> masterfully blends stop-motion
                imagination with a modern CG framing device. <em>A Colorful Tale</em> echoes this
                dual-layered narrative: the realism of Blue’s New York life vs. the dreamlike world
                of his awakening keepsakes. It’s a quietly powerful film with deep themes of loss,
                memory, and reconnection.
              </p>
              <ul>
                <Item label="Visual surrealism">Objects come alive with identity.</Item>
                <Item label="Memory &amp; metaphor">Childhood vs reality, holding on vs letting go.</Item>
                <Item label="Hybrid tone">Whimsical yet grounded in emotional weight.</Item>
              </ul>
            </article>

            <article className="bv-card">
              <h3><em>Coco</em> (Pixar, 2017)</h3>
              <p className="bv-why">Why it fits tonally, but not directly:</p>
              <p>
                <em>Coco</em> is about legacy, ancestry, and musical inheritance. While{' '}
                <em>A Colorful Tale</em> is not based in Mexican culture or the afterlife, it shares
                a child unlocking a buried passion through music, with an ensemble of otherworldly
                allies. It also shares the idea of a musical finale revealing truth in front of an
                audience.
              </p>
            </article>
          </div>

          <blockquote className="bv-summary">
            <span>Final Summary</span>
            Think <em>Inside Out</em> meets <em>Encanto</em>, with the surreal intimacy of{' '}
            <em>The Little Prince</em>—a musical journey through grief, memory, and identity.
          </blockquote>
        </section>

        {/* STRUCTURE + FORMAT */}
        <section id="structure">
          <h2>Structure + Format</h2>
          <dl className="bv-facts">
            <div><dt>Format</dt><dd>Animated Feature Film</dd></div>
            <div><dt>Genre</dt><dd>Musical, Family, Coming-of-Age</dd></div>
            <div><dt>Runtime</dt><dd>118 minutes</dd></div>
          </dl>

          <h3>Narrative Arc</h3>
          <p>A classic three-act structure aligned with the Hero’s Journey:</p>
          <ul>
            <li><strong>Act I</strong> introduces Blue’s emotional exile and the awakening of the keepsakes.</li>
            <li><strong>Act II</strong> fractures and reforms the group through musical clashes, revelations, and rising stakes.</li>
            <li>
              <strong>Act III</strong>: Thwrt’s return fury ignites a reckoning—through conflict, the
              once-forgotten objects find unity, inspiring Blue to voice the truth no one dared to name.
            </li>
          </ul>

          <h3>Musical Integration</h3>
          <p>
            The songs drive plot and deepen character — never ornamental. Each musical number
            unlocks backstory, escalates conflict, or propels connection. Genres shift with
            emotional tone, from funk and hip-hop to blues and ballad, ensuring musical variety with
            narrative purpose.
          </p>
        </section>

        {/* TARGET AUDIENCE + MARKETABILITY */}
        <section id="audience">
          <h2>Target Audience + Marketability</h2>
          <h3>Target Audience</h3>
          <p>
            <em>A Colorful Tale</em> speaks to kids (8–14) and families, while resonating deeply
            with young adults and adults who’ve ever felt invisible, displaced, or voiceless. Like{' '}
            <em>Inside Out</em>, <em>Coco</em>, and <em>The Little Prince</em>, it operates on
            layered levels: whimsical and emotional for children, poignant and profound for
            grown-ups.
          </p>
          <h3>Why It Connects</h3>
          <ul>
            <Item label="Emotionally Relatable">
              At its heart is grief, self-expression, and finding connection in unlikely places.
              Every generation knows what it feels like to be misunderstood or unheard.
            </Item>
            <Item label="Culturally Resonant">
              A global sound palette—funk, hip-hop, reggae, blues, and more—reflects a diverse world
              and invites a wide spectrum of emotional and musical identification.
            </Item>
            <Item label="Merch Potential">
              Distinct, stylized keepsake characters offer built-in collectible appeal—each one
              toyetic, musically expressive, and instantly recognizable.
            </Item>
            <Item label="School &amp; Family Friendly">
              Tackles emotional literacy, creativity, and inclusivity without ever talking down to
              its audience.
            </Item>
          </ul>
        </section>

        {/* FRANCHISE EXPANSION + RELEASE STRATEGY */}
        <section id="franchise">
          <h2>Franchise Expansion + Release Strategy</h2>
          <p className="bv-lead">
            <em>A COLORFUL TALE</em> is not just a film—it’s a generational, cross-platform
            experience designed for global theatrical release, long-tail streaming success, and
            expansive world-building across music, literature, games, live events, and immersive
            technology.
          </p>

          <div className="bv-grid">
            <div>
              <h3>Release Strategy</h3>
              <h4>Theatrical Launch</h4>
              <ul>
                <Item label="Global IMAX &amp; Premium Formats">
                  From Dolby Cinema to 4DX, launching as a prestige family event across global markets.
                </Item>
                <Item label="Holiday Season Release">
                  Positioned as a winter cultural tentpole (Q4), capturing the same
                  multi-generational audience as <em>Frozen</em> and <em>Encanto</em>.
                </Item>
              </ul>
              <h4>Streaming Window</h4>
              <ul>
                <Item label="Prestige Streaming Partner">
                  Post-theatrical exclusive on platforms such as{' '}
                  <strong>Apple TV+, Amazon Prime, Netflix, or Max</strong>—paired with
                  behind-the-scenes features, musical breakdowns, and extended lore access.
                </Item>
                <Item label="Multilingual Launch">
                  Simultaneous worldwide translation and dubbing, including AI-enhanced cultural
                  localization (with musical accuracy preserved).
                </Item>
              </ul>
            </div>

            <div>
              <h3>Music Dominance</h3>
              <ul>
                <li><strong>Original Soundtrack Albums</strong> per character, genre, and theme.</li>
                <Item label="Global Concert Tours">
                  <em>The Voices of Color</em> live stage experience—music + story + animation
                  hybrid (comparable to <em>Disney on Ice</em> or <em>Hamilton Live</em> tours).
                </Item>
                <Item label="Cross-Cultural Remixes">
                  Partner with global artists (Latin, Afrobeat, K-Pop, Indigenous, etc.) for
                  reimaginings of core songs, generating global chart crossovers.
                </Item>
                <Item label="Grammy Campaign Strategy">
                  Best Original Song, Soundtrack, and International Collaboration.
                </Item>
              </ul>
            </div>

            <div>
              <h3>Games + Interactive</h3>
              <p>
                <strong>AAA Game Series</strong> (Developed by top-tier studio, e.g., Ubisoft, Santa
                Monica Studio):
              </p>
              <ul>
                <Item label="Open-World RPG">
                  Players explore Blue’s room-turned-realm, unlocking character arcs and musical
                  powers. Each keepsake has a playable arc, soundtrack, and unlockable powers.
                </Item>
                <Item label="Mobile Tie-In">
                  Rhythmic puzzler + visual storytelling, focused on character duets and emotional themes.
                </Item>
                <Item label="Multiplayer Co-op Mode">
                  Survive the storm of Thwrt—team up, improvise instruments, and restore harmony in a
                  collapsing world.
                </Item>
                <Item label="AI Voice Assistant (in-world characters)">
                  Speak to Noodle, Ink, Paper, etc. for interactive, emotional support-style
                  engagement (perfect for parents/educators).
                </Item>
              </ul>
            </div>

            <div>
              <h3>Literary Expansion</h3>
              <ul>
                <Item label="YA Novel Series">
                  Deepen Blue’s world, before and after the movie. Emotional realism meets musical mythology.
                </Item>
                <Item label="Graphic Novels">
                  Each keepsake’s origin story—illustrated, stylized, genre-diverse (e.g., jazz noir
                  for Ikra, graffiti panels for Ink).
                </Item>
                <Item label="Lore Bible (Codex of Color)">
                  Hardcover collectible, behind-the-scenes artistry + musical composition notes +
                  character design and backstory archive.
                </Item>
              </ul>
            </div>

            <div>
              <h3>Live Experiences + Immersive Media</h3>
              <ul>
                <Item label="Arena Shows">
                  Live-musical touring performance with LED projection, shadow play, voice acting,
                  and puppetry.
                </Item>
                <Item label="Museum Exhibits">
                  “The World of <em>A Colorful Tale</em>” – traveling exhibit featuring original
                  artwork, animatics, AI tools used, and interactive musical rooms.
                </Item>
                <li>
                  <strong>Theme Parks:</strong>
                  <ul>
                    <li>
                      <strong>Universal Studios or Disney Collaboration</strong> for permanent
                      immersive realm: Blue’s Room as explorable ride-through attraction,
                      music-triggered effects, and shifting soundscapes.
                    </li>
                    <li>
                      <strong>Thwrt’s Storm Coaster</strong>, <strong>Noodle’s Groove Café</strong>,
                      and <strong>Paper’s Shape Room</strong> as family attractions.
                    </li>
                  </ul>
                </li>
                <li>
                  <strong>VR + AR Integration:</strong>
                  <ul>
                    <li>
                      <strong>World Tree Walk</strong> VR experience: walk through harmony from
                      memory to melody.
                    </li>
                    <li>
                      <strong>AR Sound Companion App</strong>: point at real-world objects—trigger
                      character interactions and music-building sequences.
                    </li>
                  </ul>
                </li>
              </ul>
            </div>

            <div>
              <h3>Merchandise + Licensing</h3>
              <ul>
                <Item label="Character Toys">
                  Stylized, collectible, genre-themed action figures and plushes (Paper with foldable
                  modes, Thwrt with sand shifter).
                </Item>
                <Item label="Apparel Lines">
                  Streetwear collaborations based on Ink, Royal B., Clover (blending hip-hop, vintage
                  cabaret, and contemporary styles).
                </Item>
                <Item label="Musical Keepsake Box Sets">Interactive replicas with embedded sound chips.</Item>
                <Item label="Home Décor">
                  Lamps shaped like Blue’s desk, journals with Paper’s quotes, musical mobiles.
                </Item>
                <Item label="Rune Jewelry &amp; Instruments">
                  Inspired by the emotional arcs—grief, joy, connection.
                </Item>
                <Item label="Ceremonial Kits">
                  For parents and children—story + music + object to open conversations on emotions
                  and healing.
                </Item>
              </ul>
            </div>

            <div>
              <h3>Education + Global Outreach</h3>
              <ul>
                <Item label="School Curriculum Partnerships">
                  Emotional literacy through music, identity, and storytelling.
                </Item>
                <Item label="International Translations">
                  Fully re-voiced versions preserving musicality and lyrical intention across{' '}
                  <strong>25+ languages</strong>, with culturally sensitive dubs.
                </Item>
                <Item label="Global Nonprofit Collaborations">
                  Music therapy groups, youth emotional education centers, grief &amp; trauma programs.
                </Item>
              </ul>
            </div>
          </div>
        </section>

        {/* FRANCHISE PHASE MAP */}
        <section id="phase-map">
          <h2>Franchise Phase Map (5–10 Years)</h2>
          <p>
            <em>A Colorful Tale</em> is envisioned as the first chapter in a character-driven
            trilogy that scales with its audience—emotionally, musically, and globally.
          </p>
          <ol className="bv-phases">
            <li>
              <span className="bv-phase-num">Film 1</span>
              <strong>A Colorful Tale (Origin Story)</strong>
              <p>One boy. Ten keepsakes. A silent world awakened through music, memory, and soul.</p>
            </li>
            <li>
              <span className="bv-phase-num">Film 2</span>
              <strong>[Working Title: <em>The Broken Chord</em>]</strong>
              <p>
                The keepsakes face their past lives—expanding the mythology as dissonance from the
                outside world threatens the fragile harmony they've built.
              </p>
            </li>
            <li>
              <span className="bv-phase-num">Film 3</span>
              <strong>[Working Title: <em>Harmony’s Edge</em>]</strong>
              <p>
                The final crescendo. A test of unity as the boy and his found family face a world
                louder, harsher, and more divided than ever before.
              </p>
            </li>
          </ol>
          <p>
            Each film expands the genre palette, deepens the emotional stakes, and matures with its
            core audience—offering layered, timeless resonance across generations.
          </p>
        </section>

        {/* VISUAL STYLE / TONE */}
        <section id="visual-style">
          <h2>Visual Style / Tone</h2>
          <p className="bv-lead">
            <em>A Colorful Tale</em> blends grounded realism with lyrical surrealism. It begins in a
            gritty, indifferent New York—fast, loud, metallic. But as music enters, color blooms.
            The world bends. Rhythm reshapes reality.
          </p>
          <h3>Visual Inspiration</h3>
          <p>
            Spider-Verse’s kinetic layering meets the tactile warmth of <em>The Little Prince</em>,
            with emotional intimacy akin to <em>Turning Red</em>. The film’s style lives between
            contrast: grime vs magic, silence vs sound, hard edges vs soulful textures.
          </p>
          <h3>Key Environments</h3>
          <p>
            <strong>New York Exterior:</strong> Steel and steam. Holiday lights flicker against grey
            glass. A city that moves fast and rarely looks back.
          </p>
          <p>
            <strong>Blue’s Bedroom:</strong> Muted warmth. Sketchpads, a dusty glove, fading
            posters—traces of a boy who hasn’t spoken his dream in a long time. Imagination Space /
            Musical World: Characters radiate their own light. Color pulses with sound. Every song
            reshapes the world: flowing, glowing, transforming space into stage.
          </p>
          <p>
            This is a world where music isn’t background—it’s engine, emotion, transformation. And
            every color sings.
          </p>
        </section>

        {/* DIRECTOR WISHLIST */}
        <section id="directors">
          <h2>Director Wishlist — Who and Why</h2>
          <p>
            This section answers: <em>Who could elevate this story cinematically?</em>
            <br />
            Not just in animation—but directors who understand emotional nuance, musical timing,
            and visual poetry.
          </p>
          <h3>Director Wishlist for <em>A Colorful Tale</em></h3>
          <ol className="bv-directors">
            <li>
              <strong>Domee Shi</strong> (<em>Turning Red</em>)
              <p>
                Why: She crafts emotionally raw, culturally specific coming-of-age stories with
                surreal flair. <em>A Colorful Tale</em> would benefit from her ability to blend
                humor, tenderness, and visual metaphor with bold style.
              </p>
            </li>
            <li>
              <strong>Peter Ramsey</strong> (<em>Spider-Man: Into the Spider-Verse</em>)
              <p>
                Why: He understands rhythm, visual layering, and the emotional truth behind animated
                spectacle. He brings weight to youthful voices navigating chaotic worlds—perfect for
                Blue’s journey.
              </p>
            </li>
            <li>
              <strong>Carlos López Estrada</strong> (<em>Summertime</em>, <em>Blindspotting</em>)
              <p>
                Why: A master of musical realism and poetic dialogue. His work fuses spoken word,
                movement, and grounded emotion—aligning beautifully with the genre-blending vision
                of <em>A Colorful Tale</em>.
              </p>
            </li>
            <li>
              <strong>Nora Twomey</strong> (<em>The Breadwinner</em>, <em>The Secret of Kells</em>)
              <p>
                Why: Known for lyrical storytelling rooted in cultural depth. Her painterly aesthetic
                and narrative restraint could bring haunting stillness to Blue’s quieter
                moments—before the music explodes.
              </p>
            </li>
            <li>
              <strong>Benjamin Renner</strong> (<em>Ernest &amp; Celestine</em>, <em>The Big Bad Fox</em>)
              <p>
                Why: For moments of whimsy, irreverence, and emotional softness. Renner can bring
                subtle magic and eccentric charm to the ensemble without losing sincerity.
              </p>
            </li>
          </ol>
          <p>
            These directors don’t just shoot animation. They shape cinematic language that sings
            across age, culture, and emotion.
          </p>
        </section>

        {/* BUDGET */}
        <section id="budget">
          <h2>Budget &amp; Production Scope</h2>
          <div className="bv-budget">
            <span className="bv-budget-label">Estimated Budget</span>
            <span className="bv-budget-value">$95M–$120M</span>
            <span className="bv-budget-note">(Comparable to: <em>Encanto</em>, <em>Frozen II</em>, <em>Spider-Verse</em>)</span>
          </div>
          <p>
            <em>A Colorful Tale</em> is a 118-minute animated musical with 10 original songs woven
            into the story’s emotional and visual arc. The animation blends grounded realism with
            surreal musical transformation, requiring extensive visual design, dynamic musical
            sequencing, and a hybrid animation pipeline.
          </p>
          <p>This range reflects:</p>
          <ul>
            <li>A stylized, layered visual aesthetic (<em>Spider-Verse</em> meets <em>The Little Prince</em>)</li>
            <li>High musical integration (10 distinct genre-driven sequences)</li>
            <li>Runtime designed for cinematic pacing and emotional depth</li>
            <li>Global appeal and multi-market resonance</li>
          </ul>
          <p>
            This is not just a film—it’s a flagship title. A global musical event engineered for
            artistic longevity and cultural impact.
          </p>
        </section>

        {/* WHY ME */}
        <section id="why" className="bv-letter">
          <h2>Why Me. Why This Story. Why Now.</h2>
          <p className="bv-by"><em>By Ohitiin</em></p>
          <p>
            I didn’t chase this story. It found me—in the quiet. In the tension between noise and
            meaning. In that space where memory meets defiance.
          </p>
          <p>
            I’ve lived in cities that move too fast to care if you keep up. I’ve heard the tone
            shift when I spoke with an accent. I’ve seen dreams dismissed before they ever had a
            chance. And I’ve watched brilliance get buried—not because it lacked power, but because
            it didn’t come from the “right” place.
          </p>
          <p>So I wrote <em>A Colorful Tale</em>.</p>
          <p>
            Because no one gets to define your worth by the language you speak, the color of your
            skin, or the rhythm of your journey. Because too many are told to stay quiet while
            others coast on the labor of voices they never tried to understand.
          </p>
          <p>
            This musical is my answer to that. It’s a world where every voice has a genre—and no
            genre is more valid than another. It’s about the outsider who doesn’t need permission
            to belong. It’s about rising—not by shouting over others, but by creating something so
            true, so human, so honest, it can’t be ignored.
          </p>
          <p>
            <strong>Why now?</strong>
            <br />
            Because the world is loud—and still too many are silenced. Because judgment moves faster
            than empathy. Because art isn’t a luxury. It’s how we survive. How we connect. How we
            fight back.
          </p>
          <p>
            This is why I made <em>A Colorful Tale</em>.
            <br />
            To remind us: if you have something to say, don’t wait for permission. Say it loud. Say
            it strange. Say it beautifully. And when someone tries to dim your light—show them you
            shine in ways they never could.
          </p>
          <p>
            <em>A Colorful Tale</em> is more than a coming-of-age story. It’s a collision of rhythm
            and soul. A found family forged from broken pieces. Chaos turned into harmony—not
            perfectly, not instantly—but truthfully.
          </p>
          <p>
            I believe the next great musical doesn’t need to repeat the formulas of the past. It
            needs to reach across cultures, generations, and genres. It needs to dare to be strange.
            Honest. Resonant. It needs to echo long after the lights come up.
          </p>
          <p>This is that story. This is <em>A Colorful Tale</em>.</p>

          <blockquote className="bv-quote">
            “This isn’t just a film. It’s rhythm. It’s color. It’s soul. And it’s ready to be heard.”
          </blockquote>
        </section>
      </main>

      <footer className="bv-footer">
        <div className="bv-footer-actions">
          <Link to="/executive-preview" className="bv-btn">Executive Preview</Link>
          <Link to="/" className="bv-btn">Full Website</Link>
          <a href="mailto:Ohitiin@gmail.com" className="bv-btn">Contact</a>
        </div>
        <p>All rights reserved. Copyright © 2026 by Ohitiin · Contact: ohitiin@gmail.com</p>
      </footer>
    </div>
  )
}
