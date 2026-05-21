import type { Messages } from '../types';

// Russian message bundle. Type-checked against the English shape in
// `Messages` — adding a new key in `en.ts` and forgetting it here will
// fail the build.

export const ru: Messages = {
  brand: {
    name: 'gdatum',
    homeAria: 'gdatum — на главную',
  },
  actions: {
    refresh: 'Обновить',
    refreshing: 'Обновляем…',
    refreshAria: 'Обновить данные',
    tryAgain: 'Попробовать снова',
  },
  theme: {
    label: 'Тема',
    system: 'Системная тема',
    light: 'Светлая тема',
    dark: 'Тёмная тема',
    aria: (label: string) => `Тема: ${label}. Нажмите чтобы переключить.`,
  },
  language: {
    label: 'Язык',
    aria: (current: string, next: string) =>
      `Язык: ${current}. Нажмите чтобы переключить на ${next}.`,
  },
  footer: {
    docs: 'OpenAPI документация',
    github: 'Github',
  },
  states: {
    loading: 'Загружаем…',
    somethingWrong: 'Что-то пошло не так',
    nothingToShow: 'Пока пусто',
  },
  crumbs: {
    allPlatforms: 'Все платформы',
    backToServers: 'К списку серверов',
  },
  platforms: {
    pageTitle: 'Мультиплеер в реальном времени.',
    pageDescription:
      'Все поддерживаемые платформы с текущим онлайном и переходом к каждому серверу.',
    statTotalOnline: 'Всего онлайн',
    statPlatforms: 'Платформ',
    sectionTitle: 'Платформы',
    loading: 'Загружаем платформы…',
    loadFailedTitle: 'Не удалось загрузить платформы',
    loadFailedDescription: 'Возможно, коллектор перезапускается. Попробуйте через минуту.',
    empty: 'Пока ни одна платформа не отзывается',
    cardHint: 'игроков онлайн',
    cardAria: (label: string, count: string) => `${label}: ${count} игроков онлайн`,
  },
  servers: {
    pageMeta: 'Платформа',
    statOnline: 'Онлайн сейчас',
    statOnlineHint: 'на всех серверах',
    statServersOnPage: 'Серверов на странице',
    statServersOnPageHint: (page: number) => `страница ${page}`,
    sectionTitle: 'Серверы',
    sortLabel: 'Сортировка по онлайну',
    sortMost: 'Больше',
    sortLeast: 'Меньше',
    includeOffline: 'Показывать офлайн-серверы',
    loading: 'Загружаем серверы…',
    loadFailedTitle: 'Не удалось загрузить серверы',
    loadFailedDescription: 'Платформа может не существовать или коллектор перезапускается.',
    emptyTitle: 'Серверов не найдено',
    emptyAllOffline: 'На этой платформе вообще нет серверов.',
    emptyOnlyOffline:
      'Нет онлайн-серверов. Включите «Показывать офлайн-серверы» чтобы расширить выборку.',
    noPlatformTitle: 'Платформа не выбрана',
    noPlatformDescription: 'Откройте платформу с главной чтобы увидеть её серверы.',
    rowAria: (count: string) => `${count} игроков онлайн`,
    paginationPrev: 'Предыдущая страница',
    paginationNext: 'Следующая страница',
    paginationAria: 'Постраничная навигация серверов',
  },
  server: {
    noServerTitle: 'Сервер не выбран',
    noServerDescription: 'Откройте сервер из списка платформы.',
    loading: 'Загружаем сервер…',
    notFoundTitle: 'Сервер не найден',
    notFoundDescription: 'Возможно, этот хост больше не отслеживается.',
    noData: 'Данных по этому серверу нет',
    metaWebsite: 'Сайт',
    metaUpdated: (relative: string) => `Обновлено ${relative}`,
    statOnline: 'Онлайн сейчас',
    statOnlineHint: 'живой снимок',
    statGamemode: 'Игровой режим',
    statStatus: 'Статус',
    statusActive: 'Активен',
    statusQuiet: 'Тихо',
  },
  chart: {
    title: 'Игроки онлайн',
    legend: 'Игроки',
    loading: 'Загружаем статистику…',
    loadFailedTitle: 'Не удалось загрузить график',
    loadFailedDescription: 'Статистики за этот диапазон нет.',
    emptyTitle: 'Недостаточно данных',
    emptyDescription: 'В этом диапазоне ещё нет точек.',
    aria: 'Количество игроков по времени',
    rangeSubtitle: (precision: 'perHour' | 'perDay', range: string) =>
      `${precision === 'perDay' ? 'Среднее по дням' : 'Замеры по часам'} · последние ${range}`,
    ranges: {
      '24h': '24 часа',
      '7d': '7 дней',
      '30d': '30 дней',
      '90d': '90 дней',
    },
    tooltipPlayers: (count: string) => `${count} игроков`,
  },
  platformsMeta: {
    ragemp: {
      label: 'RAGE Multiplayer',
      tagline: 'Модификация мультиплеера для GTA V.',
    },
    magestic: {
      label: 'Magestic',
      tagline: 'Платформа мультиплеера в стиле GTA.',
    },
    fallbackTagline: 'Мультиплеерная платформа.',
  },
};
