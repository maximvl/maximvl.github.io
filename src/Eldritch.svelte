<script lang="ts">
  import ModCard from './lib/ModCard.svelte';
  import { dataset } from './lib/eldritch-data';
  import { SLOT_ICONS, SLOT_LABELS, SOURCE_ICONS, SOURCES } from './lib/labels';
  import type { ModGroup, SlotKey, SourceKey } from './lib/types';

  const groups: ModGroup[] = dataset.groups;
  const slots: SlotKey[] = dataset.slots.filter((s) => SLOT_LABELS[s]);

  let slot = $state<SlotKey | 'all'>('all');
  let source = $state<SourceKey | 'all'>('all');
  let query = $state('');
  let sort = $state<'name' | 'slot'>('name');
  let dense = $state(true);
  let searchEl = $state<HTMLInputElement | null>(null);
  let openKeys = $state<Set<string>>(new Set());

  const slotCounts = $derived.by(() => {
    const counts = { all: groups.length } as Record<SlotKey | 'all', number>;
    for (const s of slots) counts[s] = groups.filter((g) => g.slots.includes(s)).length;
    return counts;
  });

  const sourceCounts = $derived.by(() => {
    const counts = { all: groups.length, exarch: 0, eater: 0 } as Record<SourceKey | 'all', number>;
    for (const g of groups) counts[g.source] += 1;
    return counts;
  });

  const needle = $derived(query.trim().toLowerCase());

  const filtered = $derived.by(() => {
    const list = groups.filter((g) => {
      if (source !== 'all' && g.source !== source) return false;
      if (slot !== 'all' && !g.slots.includes(slot)) return false;
      if (needle) {
        const haystack = `${g.name} ${g.tags.join(' ')}`.toLowerCase();
        if (!haystack.includes(needle)) return false;
      }
      return true;
    });

    if (sort === 'slot') {
      const first = (g: ModGroup): number => slots.findIndex((s) => g.slots.includes(s));
      list.sort((a, b) => first(a) - first(b) || a.name.localeCompare(b.name));
    }
    return list;
  });

  const filteredTiers = $derived(
    filtered.reduce(
      (n, g) => n + Object.values(g.tiers).reduce((sum, list) => sum + (list?.length ?? 0), 0),
      0
    )
  );

  const hasFilters = $derived(slot !== 'all' || source !== 'all' || needle !== '');

  const allOpen = $derived(filtered.length > 0 && filtered.every((g) => openKeys.has(g.key)));

  function toggle(key: string) {
    const next = new Set(openKeys);
    if (next.has(key)) next.delete(key);
    else next.add(key);
    openKeys = next;
  }

  function toggleAll() {
    openKeys = allOpen ? new Set() : new Set(filtered.map((g) => g.key));
  }

  function reset() {
    slot = 'all';
    source = 'all';
    query = '';
  }

  function onKeydown(event: KeyboardEvent) {
    if (event.key === '/' && document.activeElement !== searchEl) {
      event.preventDefault();
      searchEl?.focus();
    } else if (event.key === 'Escape' && document.activeElement === searchEl) {
      query = '';
      searchEl?.blur();
    }
  }
</script>

<svelte:window onkeydown={onKeydown} />

<div class="page">
  <nav class="topnav">
    <a href="../../">← Path of Exile</a>
    <span>·</span>
    <a href="../../../">All projects</a>
    <span>·</span>
    <a href="../corrupted/">Corrupted implicits</a>
  </nav>

  <header class="masthead">
    <div class="titles">
      <h1>Eldritch Implicits</h1>
      <p>
        Implicit modifiers from the <strong class="exarch">Searing Exarch</strong> and
        <strong class="eater">Eater of Worlds</strong> eldritch currencies, grouped by modifier with
        every tier side by side. Click a modifier to expand its tiers.
      </p>
    </div>
    <div class="links">
      <a href="https://poedb.tw/us/Eldritch_implicit" target="_blank" rel="noreferrer">poedb source</a>
      <span class="dot">·</span>
      <span>item level 75</span>
    </div>
  </header>

  <div class="toolbar">
    <div class="row">
      <div class="search">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M10 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12Zm-8 6a8 8 0 1 1 14.32 4.9l4.39 4.4-1.42 1.41-4.39-4.39A8 8 0 0 1 2 10Z"
          />
        </svg>
        <input
          bind:this={searchEl}
          bind:value={query}
          type="search"
          placeholder="Search modifiers or tags — e.g. attack speed, frenzy"
          aria-label="Search modifiers"
        />
        <kbd>/</kbd>
      </div>

      <label class="sort">
        Sort
        <select bind:value={sort}>
          <option value="name">Name</option>
          <option value="slot">Slot</option>
        </select>
      </label>

      <div class="segmented small" role="group" aria-label="Tier detail">
        <button class:active={dense} onclick={() => (dense = true)} title="Show only the rolled values">
          Values
        </button>
        <button class:active={!dense} onclick={() => (dense = false)} title="Show the full modifier text">
          Full text
        </button>
      </div>

      <button class="ghost" onclick={toggleAll} disabled={filtered.length === 0}>
        {allOpen ? 'Collapse all' : 'Expand all'}
      </button>

      {#if hasFilters}
        <button class="reset" onclick={reset}>Clear filters</button>
      {/if}
    </div>

    <div class="filter-row">
      <div class="filter-group">
        <span class="filter-label" id="slot-label">Slot</span>
        <div class="icon-buttons" role="group" aria-labelledby="slot-label">
          <button
            class="icon-button"
            class:active={slot === 'all'}
            onclick={() => (slot = 'all')}
            aria-label="All equipment slots"
            aria-pressed={slot === 'all'}
            data-tooltip={`All slots · ${groups.length}`}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 4h6v6H4V4Zm10 0h6v6h-6V4ZM4 14h6v6H4v-6Zm10 0h6v6h-6v-6Z" />
            </svg>
          </button>
          {#each slots as s (s)}
            <button
              class="icon-button"
              class:active={slot === s}
              onclick={() => (slot = s)}
              aria-label={`${SLOT_LABELS[s]}: ${slotCounts[s]} modifiers`}
              aria-pressed={slot === s}
              data-tooltip={`${SLOT_LABELS[s]} · ${slotCounts[s]}`}
            >
              <img src={SLOT_ICONS[s]} alt="" width="27" height="27" loading="lazy" />
            </button>
          {/each}
        </div>
      </div>

      <span class="filter-divider" aria-hidden="true"></span>

      <div class="filter-group">
        <span class="filter-label" id="source-label">Source</span>
        <div class="icon-buttons" role="group" aria-labelledby="source-label">
          <button
            class="icon-button"
            class:active={source === 'all'}
            onclick={() => (source = 'all')}
            aria-label="Both Eldritch sources"
            aria-pressed={source === 'all'}
            data-tooltip={`Both sources · ${sourceCounts.all}`}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 4h6v6H4V4Zm10 0h6v6h-6V4ZM4 14h6v6H4v-6Zm10 0h6v6h-6v-6Z" />
            </svg>
          </button>
          <button
            class="icon-button source"
            class:active={source === 'exarch'}
            data-source="exarch"
            onclick={() => (source = 'exarch')}
            aria-label={`${SOURCES.exarch.label}: ${sourceCounts.exarch} modifiers`}
            aria-pressed={source === 'exarch'}
            data-tooltip={`${SOURCES.exarch.label} · ${sourceCounts.exarch}`}
          >
            <img src={SOURCE_ICONS.exarch} alt="" width="27" height="27" loading="lazy" />
          </button>
          <button
            class="icon-button source"
            class:active={source === 'eater'}
            data-source="eater"
            onclick={() => (source = 'eater')}
            aria-label={`${SOURCES.eater.label}: ${sourceCounts.eater} modifiers`}
            aria-pressed={source === 'eater'}
            data-tooltip={`${SOURCES.eater.label} · ${sourceCounts.eater}`}
          >
            <img src={SOURCE_ICONS.eater} alt="" width="27" height="27" loading="lazy" />
          </button>
        </div>
      </div>
    </div>
  </div>

  <main>
    <p class="summary">
      Showing <strong>{filtered.length}</strong> modifier{filtered.length === 1 ? '' : 's'}
      {#if slot !== 'all'}for <strong>{SLOT_LABELS[slot]}</strong>{/if}
      {#if source !== 'all'}from <strong class={source}>{SOURCES[source].label}</strong>{/if}
      <span class="tiers">· {filteredTiers} tiers total</span>
    </p>

    {#if filtered.length}
      <div class="grid">
        {#each filtered as group (group.key)}
          <ModCard
            {group}
            {slot}
            {dense}
            open={openKeys.has(group.key)}
            ontoggle={() => toggle(group.key)}
          />
        {/each}
      </div>
    {:else}
      <div class="empty">
        <p>No modifiers match those filters.</p>
        <button onclick={reset}>Clear filters</button>
      </div>
    {/if}
  </main>

  <footer>
    <p>
      Pick a slot to see spawn weights: the typical weight appears in each column header, and a
      badge marks any tier that differs (higher is more likely, <code>0</code> means that tier
      cannot roll there). Tier 1 is the strongest tier. Amulet entries come from
      <a href="https://poedb.tw/us/Ukatoas_Ducat" target="_blank" rel="noreferrer">Ukatoa's Ducat</a>,
      the Deepwater currency that grants an eldritch implicit to a non-unique amulet — Embers and
      Ichors themselves only work on body armour, boots, gloves and helmet. Data scraped from
      <a href={dataset.source} target="_blank" rel="noreferrer">poedb</a>; item and source icons
      from the PoEDB asset CDN.
    </p>
  </footer>
</div>

<style>
  .page {
    max-width: 1500px;
    margin: 0 auto;
    padding: 1.5rem clamp(0.75rem, 2.5vw, 2rem) 3rem;
  }

  .topnav {
    margin-bottom: 0.9rem;
    font-size: 0.78rem;
    display: flex;
    gap: 0.45rem;
  }

  .topnav a {
    color: var(--muted);
  }

  .topnav a:hover {
    color: var(--gold);
    text-decoration: none;
  }

  .masthead {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
    justify-content: space-between;
    gap: 0.75rem 2rem;
    padding-bottom: 1.1rem;
    border-bottom: 1px solid var(--border);
    margin-bottom: 1rem;
  }

  h1 {
    margin: 0;
    font-size: clamp(1.5rem, 3vw, 2.1rem);
    font-weight: 700;
    letter-spacing: 0.01em;
    color: var(--text-bright);
  }

  .titles p {
    margin: 0.35rem 0 0;
    max-width: 62ch;
    color: var(--muted);
    font-size: 0.9rem;
  }

  .exarch {
    color: var(--exarch);
    font-weight: 600;
  }

  .eater {
    color: var(--eater);
    font-weight: 600;
  }

  .links {
    font-size: 0.78rem;
    color: var(--muted);
    display: flex;
    gap: 0.5rem;
    align-items: center;
  }

  .links a {
    color: var(--gold);
  }

  .toolbar {
    position: sticky;
    top: 0;
    z-index: 5;
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
    padding: 0.7rem 0;
    margin-bottom: 0.35rem;
    background: color-mix(in srgb, var(--bg) 88%, transparent);
    backdrop-filter: blur(10px);
    border-bottom: 1px solid var(--border);
  }

  .row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.6rem;
  }

  .search {
    position: relative;
    flex: 1 1 320px;
    display: flex;
    align-items: center;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 8px;
    padding: 0 0.6rem;
    transition: border-color 0.15s;
  }

  .search:focus-within {
    border-color: var(--gold);
  }

  .search svg {
    width: 15px;
    height: 15px;
    fill: var(--muted);
    flex: none;
  }

  .search input {
    flex: 1;
    background: none;
    border: none;
    outline: none;
    color: var(--text-bright);
    font: inherit;
    font-size: 0.9rem;
    padding: 0.5rem 0.55rem;
  }

  .search input::-webkit-search-cancel-button {
    filter: invert(0.6);
  }

  kbd {
    font-size: 0.7rem;
    color: var(--muted);
    border: 1px solid var(--border);
    border-bottom-width: 2px;
    border-radius: 4px;
    padding: 0 0.3rem;
    font-family: inherit;
  }

  .segmented {
    display: flex;
    border: 1px solid var(--border);
    border-radius: 8px;
    overflow: hidden;
    background: var(--surface);
  }

  .segmented button,
  .ghost,
  .reset,
  .empty button {
    font: inherit;
    font-size: 0.82rem;
    color: var(--muted);
    background: none;
    border: none;
    cursor: pointer;
    padding: 0.45rem 0.7rem;
    transition:
      color 0.15s,
      background 0.15s;
  }

  .segmented button + button {
    border-left: 1px solid var(--border);
  }

  .segmented button:hover {
    color: var(--text-bright);
    background: color-mix(in srgb, var(--text-bright) 6%, transparent);
  }

  .segmented button.active {
    color: var(--text-bright);
    background: color-mix(in srgb, var(--gold) 16%, transparent);
    box-shadow: inset 0 -2px 0 var(--gold);
  }

  .segmented.small button {
    font-size: 0.76rem;
    padding: 0.3rem 0.55rem;
  }

  .filter-row {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-start;
    gap: 0.7rem;
  }

  .filter-group {
    display: flex;
    align-items: flex-start;
    gap: 0.55rem;
    min-width: 0;
  }

  .filter-label {
    flex: none;
    padding-top: 0.48rem;
    font-size: 0.68rem;
    font-weight: 600;
    letter-spacing: 0.09em;
    text-transform: uppercase;
    color: var(--muted);
  }

  .icon-buttons {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.25rem;
    min-width: 0;
  }

  .filter-divider {
    flex: none;
    width: 1px;
    height: 1.55rem;
    margin: 0.3rem 0.2rem 0;
    background: var(--border);
  }

  .icon-button {
    --icon-accent: var(--gold);
    position: relative;
    display: grid;
    place-items: center;
    width: 2.15rem;
    height: 2.15rem;
    padding: 0.23rem;
    color: var(--muted);
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 7px;
    cursor: pointer;
    transition:
      border-color 0.15s,
      background 0.15s,
      transform 0.15s;
  }

  .icon-button:hover {
    color: var(--text-bright);
    border-color: color-mix(in srgb, var(--icon-accent) 45%, var(--border));
    background: color-mix(in srgb, var(--icon-accent) 7%, var(--surface));
    transform: translateY(-1px);
  }

  .icon-button.active {
    color: var(--icon-accent);
    border-color: var(--icon-accent);
    background: color-mix(in srgb, var(--icon-accent) 16%, var(--surface));
    box-shadow:
      0 0 0 1px color-mix(in srgb, var(--icon-accent) 35%, transparent),
      0 0 14px color-mix(in srgb, var(--icon-accent) 12%, transparent);
  }

  .icon-button.source[data-source='exarch'] {
    --icon-accent: var(--exarch);
  }

  .icon-button.source[data-source='eater'] {
    --icon-accent: var(--eater);
  }

  .icon-button img {
    display: block;
    width: 1.65rem;
    height: 1.65rem;
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
  }

  .icon-button svg {
    width: 1rem;
    height: 1rem;
    fill: currentColor;
  }

  .icon-button::after {
    position: absolute;
    top: calc(100% + 0.45rem);
    left: 50%;
    z-index: 20;
    padding: 0.22rem 0.42rem;
    border: 1px solid var(--border);
    border-radius: 5px;
    background: #0b0e12;
    box-shadow: 0 6px 18px rgb(0 0 0 / 0.4);
    color: var(--text-bright);
    content: attr(data-tooltip);
    font-size: 0.68rem;
    line-height: 1.2;
    white-space: nowrap;
    opacity: 0;
    pointer-events: none;
    transform: translate(-50%, -0.15rem);
    transition:
      opacity 0.12s,
      transform 0.12s;
  }

  .icon-button:hover::after,
  .icon-button:focus-visible::after {
    opacity: 1;
    transform: translate(-50%, 0);
  }

  .icon-button:first-child::after {
    left: 0;
    transform: translate(0, -0.15rem);
  }

  .icon-button:first-child:hover::after,
  .icon-button:first-child:focus-visible::after {
    transform: translate(0, 0);
  }

  .icon-button:nth-last-child(-n + 2)::after {
    right: 0;
    left: auto;
    transform: translate(0, -0.15rem);
  }

  .icon-button:nth-last-child(-n + 2):hover::after,
  .icon-button:nth-last-child(-n + 2):focus-visible::after {
    transform: translate(0, 0);
  }

  .sort {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    font-size: 0.78rem;
    color: var(--muted);
  }

  .sort select {
    font: inherit;
    font-size: 0.8rem;
    color: var(--text-bright);
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 6px;
    padding: 0.28rem 0.4rem;
  }

  .ghost {
    border: 1px solid var(--border);
    border-radius: 6px;
    padding: 0.3rem 0.6rem;
    background: var(--surface);
  }

  .ghost:hover:not(:disabled) {
    color: var(--gold);
    border-color: color-mix(in srgb, var(--gold) 55%, transparent);
  }

  .ghost:disabled {
    opacity: 0.45;
    cursor: default;
  }

  .reset {
    border: 1px dashed var(--border);
    border-radius: 6px;
    padding: 0.3rem 0.6rem;
  }

  .reset:hover {
    color: var(--text-bright);
    border-color: var(--muted);
  }

  .summary {
    margin: 0.5rem 0 0.75rem;
    font-size: 0.82rem;
    color: var(--muted);
  }

  .summary strong {
    color: var(--text-bright);
    font-weight: 600;
  }

  .summary strong.exarch {
    color: var(--exarch);
  }

  .summary strong.eater {
    color: var(--eater);
  }

  .tiers {
    opacity: 0.75;
  }

  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 390px), 1fr));
    gap: 0.75rem;
    align-items: start;
  }

  .empty {
    text-align: center;
    padding: 4rem 1rem;
    color: var(--muted);
    border: 1px dashed var(--border);
    border-radius: 12px;
  }

  .empty button {
    margin-top: 0.75rem;
    border: 1px solid var(--gold);
    color: var(--gold);
    border-radius: 6px;
  }

  footer {
    margin-top: 2.5rem;
    padding-top: 1rem;
    border-top: 1px solid var(--border);
    color: var(--muted);
    font-size: 0.76rem;
    line-height: 1.6;
  }

  footer p {
    margin: 0;
    max-width: 80ch;
  }

  footer a {
    color: var(--gold);
  }

  code {
    font-size: 0.72rem;
    padding: 0 0.2rem;
    border-radius: 3px;
    background: var(--surface);
  }

  @media (max-width: 640px) {
    .toolbar {
      position: static;
    }

    .segmented {
      flex: 1 1 100%;
    }

    .segmented button {
      flex: 1;
    }

    .filter-row {
      flex-direction: column;
      gap: 0.45rem;
    }

    .filter-divider {
      display: none;
    }

    .filter-label {
      padding-top: 0.4rem;
    }

    .icon-buttons {
      gap: 0.2rem;
    }

    .icon-button {
      width: 1.95rem;
      height: 1.95rem;
      padding: 0.2rem;
    }

    .icon-button img {
      width: 1.5rem;
      height: 1.5rem;
    }
  }
</style>
