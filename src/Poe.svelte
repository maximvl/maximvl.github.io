<script lang="ts">
  import { SOURCE_ICONS } from './lib/labels';

  const vaalOrbIcon =
    'https://cdn.poedb.tw/image/Art/2DItems/Currency/CurrencyVaal.webp';

  const mods = [
    {
      name: 'Eldritch implicits',
      href: 'mods/eldritch/',
      description:
        'Implicit modifiers from the Searing Exarch and Eater of Worlds, grouped by modifier with every tier side by side.',
      tag: '2 sources',
      accent: '#e2683f',
      icons: [SOURCE_ICONS.exarch, SOURCE_ICONS.eater]
    },
    {
      name: 'Corrupted implicits',
      href: 'mods/corrupted/',
      description:
        'Vaal Orb corruption outcomes with item-level variants and spawn weights across every item class.',
      tag: 'Vaal Orb',
      accent: '#c77be5',
      icons: [vaalOrbIcon]
    }
  ];
</script>

<div class="page">
  <nav>
    <a href="../">← All projects</a>
  </nav>

  <header>
    <p class="eyebrow">Path of Exile</p>
    <h1>Path of Exile</h1>
    <p class="intro">
      A growing collection of Path of Exile reference tools, focused on making modifier pools
      easier to search, compare and understand.
    </p>
  </header>

  <main>
    <section id="mods" aria-labelledby="mods-heading">
      <div class="section-heading">
        <div>
          <p class="kicker">Databases</p>
          <h2 id="mods-heading">Modifiers</h2>
        </div>
        <span class="section-count">02 groups</span>
      </div>

      <div class="mod-grid">
        {#each mods as mod (mod.href)}
          <a
            class="mod-card"
            href={mod.href}
            style="--accent: {mod.accent}"
            aria-label={`Open ${mod.name}`}
          >
            <span class="icon-wrap" aria-hidden="true">
              <span class="icons">
                {#each mod.icons as icon, index (icon)}
                  <img
                    src={icon}
                    alt=""
                    width="42"
                    height="42"
                    loading={index === 0 ? 'eager' : 'lazy'}
                  />
                {/each}
              </span>
            </span>

            <span class="body">
              <span class="meta">
                <span class="tag">{mod.tag}</span>
                <span class="arrow" aria-hidden="true">→</span>
              </span>
              <span class="name">{mod.name}</span>
              <span class="description">{mod.description}</span>
            </span>
          </a>
        {/each}
      </div>
    </section>

    <aside class="upcoming">
      <span class="upcoming-mark" aria-hidden="true">+</span>
      <p>
        <strong>More modifier groups coming later.</strong> This page is the home for future PoE
        modifier databases and reference tools.
      </p>
    </aside>
  </main>

  <footer>
    <span>Path of Exile reference tools</span>
    <span aria-hidden="true">·</span>
    <a href="https://poedb.tw/us/" target="_blank" rel="noreferrer">data and icons from PoEDB</a>
  </footer>
</div>

<style>
  .page {
    max-width: 1120px;
    margin: 0 auto;
    padding: 1.5rem clamp(0.75rem, 2.5vw, 2rem) 3rem;
  }

  nav {
    margin-bottom: 2.5rem;
    font-size: 0.78rem;
  }

  nav a {
    color: var(--muted);
  }

  nav a:hover {
    color: var(--gold);
    text-decoration: none;
  }

  header {
    max-width: 68ch;
    padding-bottom: 2.2rem;
    border-bottom: 1px solid var(--border);
  }

  .eyebrow,
  .kicker {
    margin: 0;
    color: var(--gold);
    font-size: 0.68rem;
    font-weight: 700;
    letter-spacing: 0.16em;
    text-transform: uppercase;
  }

  h1 {
    margin: 0.55rem 0 0;
    color: var(--text-bright);
    font-size: clamp(2.2rem, 6vw, 4.6rem);
    font-weight: 800;
    letter-spacing: -0.035em;
    line-height: 0.95;
  }

  .intro {
    margin: 1rem 0 0;
    max-width: 62ch;
    color: var(--muted);
    font-size: clamp(0.92rem, 1.7vw, 1.05rem);
  }

  main {
    padding-top: 2rem;
  }

  .section-heading {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 1rem;
    margin-bottom: 0.9rem;
  }

  h2 {
    margin: 0.25rem 0 0;
    color: var(--text-bright);
    font-size: clamp(1.3rem, 2.5vw, 1.7rem);
    font-weight: 700;
  }

  .section-count {
    color: var(--muted);
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    font-size: 0.66rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
  }

  .mod-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.85rem;
  }

  .mod-card {
    --accent-soft: color-mix(in srgb, var(--accent) 13%, transparent);
    position: relative;
    display: flex;
    gap: 1rem;
    min-height: 10.5rem;
    padding: 1.25rem;
    overflow: hidden;
    background:
      radial-gradient(120% 130% at 0% 0%, var(--accent-soft), transparent 68%),
      var(--surface);
    border: 1px solid color-mix(in srgb, var(--accent) 30%, var(--border));
    border-radius: 14px;
    color: inherit;
    transition:
      border-color 0.2s,
      transform 0.2s,
      box-shadow 0.2s;
  }

  .mod-card::after {
    position: absolute;
    right: -2rem;
    bottom: -3.2rem;
    width: 9rem;
    height: 9rem;
    border: 1px solid var(--accent);
    border-radius: 50%;
    content: '';
    opacity: 0.12;
    pointer-events: none;
  }

  .mod-card:hover {
    border-color: color-mix(in srgb, var(--accent) 70%, var(--border));
    box-shadow: 0 14px 34px rgb(0 0 0 / 0.3);
    text-decoration: none;
    transform: translateY(-3px);
  }

  .icon-wrap {
    flex: none;
    display: grid;
    place-items: center;
    width: 4.25rem;
    height: 4.25rem;
    border: 1px solid color-mix(in srgb, var(--accent) 38%, var(--border));
    border-radius: 12px;
    background: color-mix(in srgb, var(--accent) 8%, var(--bg));
  }

  .icons {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .icons img {
    display: block;
    width: 2.45rem;
    height: 2.45rem;
    object-fit: contain;
  }

  .icons img + img {
    margin-left: -0.7rem;
  }

  .body {
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
  }

  .meta {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
  }

  .tag {
    color: var(--accent);
    font-size: 0.62rem;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
  }

  .arrow {
    color: var(--accent);
    font-size: 1.2rem;
    line-height: 1;
    transition: transform 0.2s;
  }

  .mod-card:hover .arrow {
    transform: translateX(0.25rem);
  }

  .name {
    margin-top: 0.55rem;
    color: var(--text-bright);
    font-size: clamp(1.15rem, 2.3vw, 1.4rem);
    font-weight: 700;
    letter-spacing: -0.015em;
  }

  .description {
    margin-top: 0.4rem;
    color: var(--muted);
    font-size: 0.84rem;
    line-height: 1.55;
  }

  .upcoming {
    display: flex;
    align-items: flex-start;
    gap: 0.8rem;
    margin-top: 1.5rem;
    padding: 0.9rem 1rem;
    border: 1px dashed var(--border);
    border-radius: 10px;
    color: var(--muted);
    font-size: 0.8rem;
  }

  .upcoming-mark {
    display: grid;
    flex: none;
    place-items: center;
    width: 1.5rem;
    height: 1.5rem;
    border: 1px solid var(--border);
    border-radius: 50%;
    color: var(--gold);
    font-size: 0.9rem;
  }

  .upcoming p {
    margin: 0;
    max-width: 78ch;
  }

  .upcoming strong {
    color: var(--text);
    font-weight: 600;
  }

  footer {
    display: flex;
    flex-wrap: wrap;
    gap: 0.45rem;
    margin-top: 3rem;
    padding-top: 1rem;
    border-top: 1px solid var(--border);
    color: var(--muted);
    font-size: 0.72rem;
  }

  footer a {
    color: var(--muted);
  }

  footer a:hover {
    color: var(--gold);
  }

  @media (max-width: 760px) {
    .mod-grid {
      grid-template-columns: 1fr;
    }

    .mod-card {
      min-height: 0;
    }
  }

  @media (max-width: 480px) {
    nav {
      margin-bottom: 1.6rem;
    }

    .mod-card {
      padding: 1rem;
    }

    .icon-wrap {
      width: 3.6rem;
      height: 3.6rem;
    }

    .icons img {
      width: 2rem;
      height: 2rem;
    }
  }
</style>
