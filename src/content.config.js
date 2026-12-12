// Схема данных роадмапов.
//
// Каждый файл src/content/professions/<slug>.json — одна профессия.
// Имя файла становится адресом страницы: backend.json -> /backend/
//
// При сборке Astro проверяет каждый JSON по этой схеме. Если поле
// пропущено или в нём недопустимое значение, сборка остановится
// и покажет, в каком файле и в каком поле ошибка. Так сломанные
// данные не попадут на сайт.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// id тем и этапов: латиница в нижнем регистре, цифры, дефис.
// По этим id сохраняется прогресс в браузере, поэтому
// после публикации их лучше не менять.
const id = z
  .string()
  .regex(/^[a-z0-9-]+$/, 'id: только латиница в нижнем регистре, цифры и дефис');

const text = z.string().min(1, 'Поле не должно быть пустым');

const resource = z.object({
  title: text,
  url: z.string().url('Нужна полная ссылка, начиная с https://'),
  // course — курс, article — статья, docs — документация,
  // video — видео, book — книга, practice — практика/тренажёр
  type: z.enum(['course', 'article', 'docs', 'video', 'book', 'practice']),
  lang: z.enum(['ru', 'en']),
  free: z.boolean(),
  // Одна строка: почему стоит взять именно этот ресурс
  why: text,
  // true — ссылку открыли и проверили, false — проверить не удалось
  verified: z.boolean(),
});

const topic = z.object({
  id,
  title: text,
  why: text,
  duration: text,
  // must — обязательно, nice — желательно, later — можно позже
  priority: z.enum(['must', 'nice', 'later']),
});

const stage = z.object({
  id,
  title: text,
  // start — с нуля, junior — до Junior, middle — от Junior к Middle
  level: z.enum(['start', 'junior', 'middle']),
  // Необязательно: название ветки, если профессия раздваивается
  // (например, "Android" и "iOS")
  branch: z.string().optional(),
  duration: text,
  topics: z.array(topic).min(1),
  resources: z
    .array(resource)
    .min(2, 'На этапе нужно минимум 2 ресурса')
    .max(4, 'На этапе не больше 4 ресурсов'),
  project: z.object({
    title: text,
    description: text,
  }),
});

const profession = z
  .object({
    title: text,
    icon: text,
    // Порядок карточки на главной (меньше — выше)
    order: z.number(),
    // Короткое описание для карточки и для поисковиков (до 200 символов)
    summary: text.max(200, 'summary: не длиннее 200 символов'),
    about: z.object({
      what: text,
      tasks: z.array(text).min(1),
      confusedWith: z.array(z.object({ slug: id, difference: text })),
    }),
    stages: z.array(stage).min(1),
    mistakes: z.array(text),
    canSkip: z.array(text),
    jobReady: z.object({
      portfolio: z.array(text).min(1),
      interviewQuestions: z.array(text).min(1),
    }),
    related: z.array(z.object({ slug: id, note: text })),
  })
  // Дополнительная проверка: id этапов и тем не должны повторяться
  .superRefine((data, ctx) => {
    const seen = new Set();
    for (const s of data.stages) {
      if (seen.has('stage:' + s.id)) {
        ctx.addIssue({ code: 'custom', message: `Повторяется id этапа "${s.id}"` });
      }
      seen.add('stage:' + s.id);
      for (const t of s.topics) {
        if (seen.has('topic:' + t.id)) {
          ctx.addIssue({ code: 'custom', message: `Повторяется id темы "${t.id}"` });
        }
        seen.add('topic:' + t.id);
      }
    }
  });

export const collections = {
  professions: defineCollection({
    loader: glob({ pattern: '*.json', base: './src/content/professions' }),
    schema: profession,
  }),
};
