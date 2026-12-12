// Отметки пройденных тем и прогресс-бар на странице профессии.
//
// В localStorage хранится:
//   "roadmap-progress:backend" -> ["http", "git-basics", ...]  (id пройденных тем)
//   "roadmap-percent:backend"  -> 42                          (процент для карточки на главной)
//   "roadmap-branch:mobile"    -> "Android"                   (выбранная ветка, если есть)
import { load, save, remove, progressKey } from './storage.js';

const root = document.querySelector('[data-roadmap]');

if (root) {
  const slug = root.dataset.roadmap;
  const key = progressKey(slug);
  const branchKey = `roadmap-branch:${slug}`;
  const checkboxes = [...root.querySelectorAll('input[data-topic]')];
  const done = new Set(load(key, []));
  const branchSelect = root.querySelector('[data-branch-select]');

  // Ветки: скрываем этапы чужой ветки, на схеме делаем их бледными
  function applyBranch() {
    const branch = branchSelect ? branchSelect.value : '';
    root.querySelectorAll('section[data-branch]').forEach((section) => {
      section.hidden = Boolean(branch) && section.dataset.branch !== branch;
    });
    root.querySelectorAll('[data-stage-block][data-branch]').forEach((block) => {
      block.classList.toggle('is-muted', Boolean(branch) && block.dataset.branch !== branch);
    });
  }

  // Считаем только темы видимых этапов
  function activeCheckboxes() {
    return checkboxes.filter((cb) => !cb.closest('section')?.hidden);
  }

  function update() {
    const active = activeCheckboxes();
    const total = active.length;
    const count = active.filter((cb) => cb.checked).length;
    const percent = total ? Math.round((count / total) * 100) : 0;

    document.querySelectorAll('[data-progress-fill]').forEach((el) => {
      el.style.width = percent + '%';
    });
    document.querySelectorAll('[data-progress-text]').forEach((el) => {
      el.textContent = `${count} из ${total} тем · ${percent}%`;
    });
    document.querySelectorAll('[data-progress]').forEach((el) => {
      el.setAttribute('aria-valuenow', String(percent));
    });
    save(`roadmap-percent:${slug}`, percent);

    // Подсвечиваем пройденные темы на схеме и в списке
    checkboxes.forEach((cb) => {
      const id = cb.dataset.topic;
      cb.closest('.topic')?.classList.toggle('is-done', cb.checked);
      root.querySelectorAll(`[data-chip="${id}"]`).forEach((chip) => {
        chip.classList.toggle('is-done', cb.checked);
      });
    });

    // Этап на схеме считается пройденным, если отмечены все его темы
    root.querySelectorAll('[data-stage-block]').forEach((block) => {
      const stageId = block.dataset.stageBlock;
      const own = checkboxes.filter((cb) => cb.dataset.stage === stageId);
      block.classList.toggle('is-done', own.length > 0 && own.every((cb) => cb.checked));
    });
  }

  checkboxes.forEach((cb) => {
    cb.checked = done.has(cb.dataset.topic);
    cb.addEventListener('change', () => {
      if (cb.checked) done.add(cb.dataset.topic);
      else done.delete(cb.dataset.topic);
      save(key, [...done]);
      update();
    });
  });

  if (branchSelect) {
    const savedBranch = load(branchKey, '');
    if ([...branchSelect.options].some((o) => o.value === savedBranch)) {
      branchSelect.value = savedBranch;
    }
    branchSelect.addEventListener('change', () => {
      save(branchKey, branchSelect.value);
      applyBranch();
      update();
    });
  }

  document.querySelector('[data-progress-reset]')?.addEventListener('click', () => {
    if (!confirm('Сбросить все отметки для этой профессии?')) return;
    done.clear();
    remove(key);
    checkboxes.forEach((cb) => (cb.checked = false));
    update();
  });

  applyBranch();
  update();
}
