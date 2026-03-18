(function () {
  const FORMATIONS = {
    '2-2-2': [2, 2, 2],
    '3-2-1': [3, 2, 1],
    '2-3-1': [2, 3, 1],
    '1-3-2': [1, 3, 2],
    '2-1-3': [2, 1, 3]
  };

const LINE_META = [
  { key: 'goalkeeper', label: 'Goleiro', shortLabel: 'Gol', top: 12 },
  { key: 'defense', label: 'Defesa', shortLabel: 'Def', top: 30 },
  { key: 'midfield', label: 'Meio', shortLabel: 'Mei', top: 58 },
  { key: 'attack', label: 'Ataque', shortLabel: 'Ata', top: 84 }
];

  const DEFAULT_FIELD_IMAGE = createDefaultFieldImage();
  let adminBindingsReady = false;

  function createDefaultFieldImage() {
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 920">
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#c7f443"/>
            <stop offset="48%" stop-color="#39e4a8"/>
            <stop offset="100%" stop-color="#56d8ff"/>
          </linearGradient>
          <linearGradient id="shade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="rgba(255,255,255,0.16)"/>
            <stop offset="100%" stop-color="rgba(255,255,255,0)"/>
          </linearGradient>
        </defs>
        <rect width="1600" height="920" fill="url(#bg)"/>
        <rect width="1600" height="920" fill="url(#shade)" opacity="0.38"/>
        <g opacity="0.12" stroke="#ffffff" stroke-width="18">
          <line x1="0" y1="184" x2="1600" y2="184"/>
          <line x1="0" y1="368" x2="1600" y2="368"/>
          <line x1="0" y1="552" x2="1600" y2="552"/>
          <line x1="0" y1="736" x2="1600" y2="736"/>
        </g>
        <g fill="none" stroke="#b4f7de" stroke-width="6" opacity="0.82">
          <rect x="30" y="30" width="1540" height="860"/>
          <rect x="450" y="30" width="700" height="148"/>
          <rect x="610" y="30" width="380" height="76"/>
          <line x1="0" y1="460" x2="1600" y2="460"/>
          <circle cx="800" cy="460" r="88"/>
          <path d="M710 178a88 88 0 0 0 180 0"/>
          <circle cx="800" cy="106" r="6" fill="#b4f7de" stroke="none"/>
        </g>
      </svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  function getDefaultSelection() {
    return {
      enabled: false,
      formation: '2-2-2',
      goalkeeperId: '',
      outfieldIds: Array(6).fill(''),
      fieldImage: '',
      updatedAt: '',
      version: 1,
      history: []
    };
  }

  function normalizeSelection(selection) {
    const base = getDefaultSelection();
    const raw = selection && typeof selection === 'object' ? selection : {};
    const outfield = Array.isArray(raw.outfieldIds) ? raw.outfieldIds.slice(0, 6) : [];

    while (outfield.length < 6) outfield.push('');

    return {
      ...base,
      ...raw,
      enabled: raw.enabled === true || raw.enabled === 'true',
      formation: FORMATIONS[raw.formation] ? raw.formation : base.formation,
      goalkeeperId: raw.goalkeeperId || '',
      outfieldIds: outfield.map((item) => item || ''),
      fieldImage: raw.fieldImage || ''
    };
  }

  function getSelectionFromState() {
    return normalizeSelection(getSettings()?.teamOfRound);
  }

  function getFieldImage(selection) {
    return selection?.fieldImage || DEFAULT_FIELD_IMAGE;
  }

  function getFormationCounts(formation) {
    return FORMATIONS[formation] || FORMATIONS['2-2-2'];
  }

  function getLinePositions(count) {
    if (count <= 1) return [50];
    const start = 22;
    const end = 78;
    const step = (end - start) / (count - 1);
    return Array.from({ length: count }, (_, index) => Number((start + (step * index)).toFixed(2)));
  }

  function getCompactPlayerName(name) {
    const full = String(name || '').trim();
    if (!full) return 'Jogador';
    if (full.length <= 13) return full;
    const parts = full.split(/\s+/).filter(Boolean);
    const last = parts[parts.length - 1] || full;
    if (last.length <= 12) return last;
    return last.slice(0, 11).trim() + '…';
  }

  function buildPositionedSlots(selection, includePlaceholders) {
    const normalized = normalizeSelection(selection);
    const counts = getFormationCounts(normalized.formation);
    const slots = [];

    if (normalized.goalkeeperId || includePlaceholders) {
      slots.push({
        role: 'goalkeeper',
        label: 'Goleiro',
        playerId: normalized.goalkeeperId || '',
        left: 50,
        top: LINE_META[0].top,
        slotIndex: -1
      });
    }

    let cursor = 0;
    ['defense', 'midfield', 'attack'].forEach((lineKey, lineIndex) => {
      const count = counts[lineIndex];
      const positions = getLinePositions(count);
      positions.forEach((left, localIndex) => {
        const slotIndex = cursor;
        const playerId = normalized.outfieldIds[slotIndex] || '';
        if (playerId || includePlaceholders) {
          slots.push({
            role: lineKey,
            label: `${LINE_META[lineIndex + 1].label} ${localIndex + 1}`,
            playerId,
            left,
            top: LINE_META[lineIndex + 1].top,
            slotIndex
          });
        }
        cursor += 1;
      });
    });

    return slots;
  }

  function buildPlayerOptions(selected) {
    const players = [...(appState.data?.players || [])].sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));
    return ['<option value="">Sem jogador</option>']
      .concat(players.map((player) => {
        const team = byId(appState.data?.teams || [], player.teamId);
        const label = team?.name ? `${player.name} • ${team.name}` : player.name;
        return `<option value="${escapeHtml(player.id)}" ${player.id === selected ? 'selected' : ''}>${escapeHtml(label)}</option>`;
      }))
      .join('');
  }

  function buildSlotGroupsMarkup(selection) {
    const normalized = normalizeSelection(selection);
    const counts = getFormationCounts(normalized.formation);
    let cursor = 0;
    const lines = [
      { key: 'defense', label: 'Defesa' },
      { key: 'midfield', label: 'Meio' },
      { key: 'attack', label: 'Ataque' }
    ];

    return lines.map((line, index) => {
      const count = counts[index];
      const slots = Array.from({ length: count }, (_, localIndex) => {
        const slotIndex = cursor++;
        return `
          <div class="field">
            <label for="team-of-round-slot-${slotIndex}">${escapeHtml(line.label)} ${localIndex + 1}</label>
            <select id="team-of-round-slot-${slotIndex}" data-team-of-round-slot="${slotIndex}">
              ${buildPlayerOptions(normalized.outfieldIds[slotIndex] || '')}
            </select>
          </div>`;
      }).join('');

      return `
        <div class="team-of-round-slot-group">
          <div class="team-of-round-slot-head">
            <strong>${escapeHtml(line.label)}</strong>
            <span>${count} ${count === 1 ? 'jogador' : 'jogadores'}</span>
          </div>
          <div class="team-of-round-slot-grid">${slots}</div>
        </div>`;
    }).join('');
  }

  function buildDraftFromForm() {
    const form = document.getElementById('team-of-round-form');
    if (!form) return getSelectionFromState();

    const outfieldIds = Array(6).fill('');
    form.querySelectorAll('[data-team-of-round-slot]').forEach((select) => {
      const index = Number(select.dataset.teamOfRoundSlot);
      if (Number.isFinite(index) && index >= 0 && index < 6) {
        outfieldIds[index] = select.value || '';
      }
    });

    const current = getSelectionFromState();
    const removeField = document.getElementById('team-of-round-remove-field-image')?.value === 'true';
    const fileInput = document.getElementById('team-of-round-field-image');

    return normalizeSelection({
      ...current,
      enabled: document.getElementById('team-of-round-enabled')?.value === 'true',
      formation: document.getElementById('team-of-round-formation')?.value || current.formation,
      goalkeeperId: document.getElementById('team-of-round-goalkeeper')?.value || '',
      outfieldIds,
      fieldImage: removeField ? '' : current.fieldImage,
      fieldImagePendingName: fileInput?.files?.[0]?.name || ''
    });
  }

  function renderSelectionPitch(selection, options) {
    const normalized = normalizeSelection(selection);
    const showPlaceholders = Boolean(options?.showPlaceholders);
    const preview = Boolean(options?.preview);
    const message = options?.message || '';
    const slots = buildPositionedSlots(normalized, showPlaceholders);

    const playersMarkup = slots.map((slot) => {
      const player = byId(appState.data?.players || [], slot.playerId);
      const team = byId(appState.data?.teams || [], player?.teamId);
      const isPlaceholder = !player;
      const label = player ? getCompactPlayerName(player.name) : 'Vago';
      return `
        <div class="team-of-round-player ${slot.role === 'goalkeeper' ? 'is-goalkeeper' : ''} ${isPlaceholder ? 'team-of-round-placeholder' : ''}"
             style="left:${slot.left}%; top:${slot.top}%;"
             title="${escapeHtml(slot.label)}${player ? ` • ${escapeHtml(player.name)}` : ''}">
          <div class="team-of-round-player-figure">
            ${player
              ? `<img class="team-of-round-player-photo" src="${escapeHtml(getPlayerPhoto(player))}" alt="${escapeHtml(player.name)}">`
              : `<div class="team-of-round-placeholder-dot">+</div>`}
          </div>
          <div class="team-of-round-player-label">
            ${player ? renderTeamIdentity(team) : '<span class="team-of-round-form-muted">&nbsp;</span>'}
            <strong>${escapeHtml(label)}</strong>
          </div>
        </div>`;
    }).join('');

    const guidesMarkup = LINE_META.map((line) => `
      <div class="team-of-round-guide" style="top:${line.top}%;"><span>${escapeHtml(preview ? line.label : line.shortLabel)}</span></div>`).join('');

    return `
      <div class="team-of-round-pitch-frame ${preview ? 'team-of-round-admin-preview-frame' : ''}">
        <div class="team-of-round-pitch" style="background-image:url('${escapeHtml(getFieldImage(normalized))}');">
          <div class="team-of-round-guides">${guidesMarkup}</div>
          ${playersMarkup}
          ${message ? `<div class="team-of-round-overlay-message">${escapeHtml(message)}</div>` : ''}
        </div>
      </div>`;
  }

  function renderDashboardSection() {
    const el = document.getElementById('dashboard-team-of-round');
    if (!el) return;

    const selection = getSelectionFromState();
    const hasAnyPlayer = Boolean(selection.goalkeeperId || selection.outfieldIds.some(Boolean));
    const message = selection.enabled
      ? (hasAnyPlayer ? '' : 'Nenhum jogador selecionado no admin.')
      : 'Seleção desativada no admin.';

    el.innerHTML = `
      <div class="team-of-round-surface">
        <div class="team-of-round-toolbar">
          <div class="team-of-round-pills">
            <div class="team-of-round-pill">
              <span>Formação ativa</span>
              <strong>${escapeHtml(selection.formation)}</strong>
            </div>
          </div>
        </div>
        ${renderSelectionPitch(selection, {
          preview: false,
          showPlaceholders: selection.enabled && !hasAnyPlayer,
          message
        })}
      </div>`;
  }

  function renderAdminPanel() {
    const form = document.getElementById('team-of-round-form');
    const preview = document.getElementById('team-of-round-admin-preview');
    if (!form || !preview) return;

    const selection = getSelectionFromState();
    const enabled = document.getElementById('team-of-round-enabled');
    const formation = document.getElementById('team-of-round-formation');
    const goalkeeper = document.getElementById('team-of-round-goalkeeper');
    const slots = document.getElementById('team-of-round-slot-groups');
    const formationLabel = document.getElementById('team-of-round-formation-label');
    const removeFieldInput = document.getElementById('team-of-round-remove-field-image');
    const fieldInput = document.getElementById('team-of-round-field-image');

    if (enabled) enabled.value = String(selection.enabled);
    if (formation) formation.value = selection.formation;
    if (goalkeeper) goalkeeper.innerHTML = buildPlayerOptions(selection.goalkeeperId);
    if (slots) slots.innerHTML = buildSlotGroupsMarkup(selection);
    if (formationLabel) formationLabel.textContent = selection.formation;
    if (removeFieldInput) removeFieldInput.value = 'false';
    if (fieldInput) fieldInput.value = '';

    renderAdminPreview(selection);
  }

  function renderAdminPreview(selection) {
    const el = document.getElementById('team-of-round-admin-preview');
    if (!el) return;

    const normalized = normalizeSelection(selection);
    const hasAnyPlayer = Boolean(normalized.goalkeeperId || normalized.outfieldIds.some(Boolean));
    const fileInput = document.getElementById('team-of-round-field-image');
    const pendingImage = fileInput?.files?.[0]?.name ? `Nova imagem pronta para salvar: ${fileInput.files[0].name}` : '';
    const message = pendingImage || (normalized.enabled ? (hasAnyPlayer ? '' : 'Seleção vazia. A prévia permanece íntegra.') : 'Seleção desativada.');

    el.innerHTML = `
      <div class="team-of-round-surface">
        <div class="team-of-round-toolbar">
          <div class="team-of-round-pills">
            <div class="team-of-round-pill">
              <span>Formação</span>
              <strong>${escapeHtml(normalized.formation)}</strong>
            </div>
            <div class="team-of-round-pill">
              <span>Exibição</span>
              <strong>${normalized.enabled ? 'Dashboard ativo' : 'Bloco vazio'}</strong>
            </div>
          </div>
        </div>
        ${renderSelectionPitch(normalized, {
          preview: true,
          showPlaceholders: true,
          message
        })}
      </div>`;
  }

  function updatePreviewFromForm() {
    const draft = buildDraftFromForm();
    document.getElementById('team-of-round-formation-label').textContent = draft.formation;
    const slots = document.getElementById('team-of-round-slot-groups');
    if (!slots) return;

    const expectedCounts = getFormationCounts(draft.formation).join('-');
    const currentCounts = Array.from(slots.querySelectorAll('.team-of-round-slot-group .team-of-round-slot-head span'))
      .map((item) => Number(String(item.textContent).split(' ')[0] || 0))
      .join('-');

    if (expectedCounts !== currentCounts) {
      slots.innerHTML = buildSlotGroupsMarkup(draft);
    }

    renderAdminPreview(buildDraftFromForm());
  }

  async function handleSave(event) {
    event.preventDefault();

    await withAdminSubmit(event.currentTarget, 'Salvando...', async () => {
      const draft = buildDraftFromForm();
      const file = document.getElementById('team-of-round-field-image')?.files?.[0];
      const removeFieldImage = document.getElementById('team-of-round-remove-field-image')?.value === 'true';
      const ids = [draft.goalkeeperId].concat(draft.outfieldIds).filter(Boolean);
      const hasDuplicates = new Set(ids).size !== ids.length;

      if (hasDuplicates) {
        showAdminMessage('Não repita o mesmo jogador em mais de uma posição da Seleção da Rodada.', 'error');
        return;
      }

      const current = getSelectionFromState();
      const nextSelection = normalizeSelection({
        ...draft,
        fieldImage: removeFieldImage
          ? ''
          : (file ? await uploadImage(file, 'team-of-round-field') : current.fieldImage),
        updatedAt: new Date().toISOString(),
        version: 1,
        history: Array.isArray(current.history) ? current.history : []
      });

      appState.data.settings = {
        ...(appState.data.settings || {}),
        teamOfRound: nextSelection,
        updatedAt: new Date().toISOString()
      };

      await setDoc(COLLECTIONS.settings, 'main', appState.data.settings, true);
      persistLocalSnapshot();
      showAdminMessage('Seleção da rodada salva e sincronizada com o Dashboard.', 'success');
      rerenderAll();
    });
  }

  async function handleResetSelection() {
    if (!window.confirm('Zerar a Seleção da Rodada e limpar os jogadores posicionados?')) return;

    const current = getSelectionFromState();
    const cleared = normalizeSelection({
      ...current,
      enabled: false,
      goalkeeperId: '',
      outfieldIds: Array(6).fill(''),
      updatedAt: new Date().toISOString()
    });

    appState.data.settings = {
      ...(appState.data.settings || {}),
      teamOfRound: cleared,
      updatedAt: new Date().toISOString()
    };

    await setDoc(COLLECTIONS.settings, 'main', appState.data.settings, true);
    persistLocalSnapshot();
    showAdminMessage('Seleção da rodada zerada com sucesso.', 'success');
    rerenderAll();
  }

  function handleRestoreFieldImage() {
    const removeFieldInput = document.getElementById('team-of-round-remove-field-image');
    const fieldInput = document.getElementById('team-of-round-field-image');
    if (removeFieldInput) removeFieldInput.value = 'true';
    if (fieldInput) fieldInput.value = '';
    showAdminMessage('Campo padrão selecionado. Salve para aplicar a restauração.', 'success');
    renderAdminPreview(buildDraftFromForm());
  }

  function bindAdminEnhancements() {
    if (adminBindingsReady || appState.page !== 'admin') return;
    adminBindingsReady = true;

    const form = document.getElementById('team-of-round-form');
    const formation = document.getElementById('team-of-round-formation');
    const resetButton = document.getElementById('team-of-round-reset');
    const restoreField = document.getElementById('team-of-round-restore-field');
    const fileInput = document.getElementById('team-of-round-field-image');

    form?.addEventListener('submit', handleSave);
    form?.addEventListener('change', (event) => {
      if (event.target && event.target.id === 'team-of-round-field-image') {
        const removeFieldInput = document.getElementById('team-of-round-remove-field-image');
        if (removeFieldInput) removeFieldInput.value = 'false';
      }
      updatePreviewFromForm();
    });
    formation?.addEventListener('change', updatePreviewFromForm);
    fileInput?.addEventListener('change', updatePreviewFromForm);
    resetButton?.addEventListener('click', handleResetSelection);
    restoreField?.addEventListener('click', handleRestoreFieldImage);
  }

  function patchLifecycle() {
    const originalPopulatePublicPages = populatePublicPages;
    populatePublicPages = function patchedPopulatePublicPages() {
      originalPopulatePublicPages();
      renderDashboardSection();
    };

    const originalRefreshAdmin = refreshAdmin;
    refreshAdmin = function patchedRefreshAdmin() {
      originalRefreshAdmin();
      renderAdminPanel();
    };

    const originalBindAdminEvents = bindAdminEvents;
    bindAdminEvents = function patchedBindAdminEvents() {
      originalBindAdminEvents();
      bindAdminEnhancements();
    };
  }

  patchLifecycle();
  bindAdminEnhancements();

  if (appState.dataLoaded) {
    if (appState.page === 'admin') renderAdminPanel();
    renderDashboardSection();
  }
})();
