# Kyros — бета

Гілка `beta`: тестові збірки Kyros для онлайн-оновлення приладу (Settings → Update → Firmware → Beta або кнопка
Beta на сторінці режиму OTA). Версія бети — `X.Y.Z-beta`: X.Y.Z — номер майбутнього випуску, більший за поточний
стабільний. Прилад пропонує бету, лише якщо вона новіша за встановлену версію.

Прилад читає файли з передвипуску (pre-release) `beta-latest` цього репозиторію:
`https://github.com/Churilov-stack/Kyros/releases/download/beta-latest/kyros.json`

Після кожного push у цю гілку GitHub Action (`.github/workflows/beta.yml`) створює передвипуск `beta-latest`
заново з двома файлами:
- `Kyros-X.Y.Z-beta.kyros` — підписаний файл прошивки;
- `kyros.json` — опис (версія, ім'я файлу, розмір, контрольна сума, коміт).

Передвипуск не стає останнім випуском (Latest): стабільний канал (гілка `main`) його не бачить.

Push без `kyros.json` передвипуск не чіпає. Прибрати бету з приладів — видалити передвипуск `beta-latest` на
GitHub (Releases → beta-latest → Delete). «Immutable releases» у налаштуваннях репозиторію не вмикати: тег
`beta-latest` щоразу створюється заново.
