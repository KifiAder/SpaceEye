# SpaceEye

Интерактивный атлас созвездий на чистом HTML, CSS и JavaScript.

## Запуск

```bash
cd SpaceEye
python -m http.server 8000
```

Откройте `http://localhost:8000/`.

## Структура

- `index.html` — лендинг и Three.js мини-планетарий.
- `pages/explore.html` — поиск и canvas-анимация созвездий.
- `pages/constellation.html?id=orion` — детальная страница, Web Audio, WebXR-заглушки, машина времени.
- `pages/collection.html` — профиль, коллекция, заметки, теги, экспорт/импорт.
- `data/constellations.json` — локальные данные.
- `docs/comments.md` — пояснения по архитектуре и файлам.
