'use strict';

/* ================= i18n ================= */
const I18N = {
  ru: {
    appName: 'Яйцетаймер', updReady: v => `Версия ${v} загружена`, updNow: 'Перезапустить',
    tabTimer: 'Таймер', tabStats: 'Статистика', tabSettings: 'Настройки', tabFocus: 'Фокус', focusLead: 'Сайты и приложения, которые отвлекают, закрываются на время работы — на компьютере и на телефоне сразу. Перерывы можно оставить свободными.', fzOffTitle: 'Фокус', fzOffTitle2: 'Фокус выключен', fzOffSub: () => 'Включите, и выбранное будет закрываться на время работы', fzTurnOn: 'Включить', fzTurnOff: 'Выключить', fzPick: 'Выберите, что закрывать на время работы', fzOnTitle: 'Отвлекалки закрыты', fzReadyTitle: 'Фокус ждёт', fzMore: n => `и ещё ${n}`, fzUntil: w => `до ${w}`, fzWhileWork: 'пока идёт работа', fzReleased: 'блок снят до конца захода', fzWhenSub_work: 'закроются, когда начнётся работа', fzWhenSub_series: 'закроются на всю серию', fzWhenSub_off: 'только вручную и по расписанию', fzNowFor: 'Закрыть сейчас на', fzLift: 'Снять блок', fzLiftIn: n => `Снять можно через ${n} с`, fzLiftNow: 'Точно снять?', fzLifted: 'Блок снят до конца этого захода', fzLockedNote: 'Строгий режим: откроется само, когда время выйдет', gFzWhat: 'Что закрывать', gFzWhen: 'Когда', gFzStrict: 'Снять раньше времени', gFzDev: 'Устройства', fzAddPh: 'Свой сайт, например pikabu.ru', fzBadSite: 'Нужен адрес сайта, например pikabu.ru', fzWhen_work: 'Во время работы', fzWhenD_work: 'Перерывы свободны', fzWhen_series: 'Всю серию', fzWhenD_series: 'И в перерывах между заходами', fzWhen_off: 'Только вручную', fzWhenD_off: 'Таймер не трогает, только кнопка и расписание', fzAddWin: 'Добавить время по расписанию', fzSchedBad: 'Выберите дни и время начала и конца', fzEdit: 'Изменить', fzStrict_free: 'Сразу', fzStrict_wait: 'Через 10 с', fzStrict_lock: 'Нельзя', fzStrictDesc: 'Как легко снять блок, пока он идёт', fzPcName: 'Этот компьютер', fzPcOk: 'Сайты закрываются во всех браузерах, открытые вкладки закрываются', fzPcAsk: 'Windows один раз спросит разрешение менять файл hosts', fzPhoneName: 'Этот телефон', fzPhoneOk: 'Приложения и сайты в браузерах закрываются', fzPhoneAsk: 'Включите Яйцетаймер в «Специальных возможностях»', fzWebName: 'Этот браузер', fzWebDesc: 'Здесь блокировка не работает — только настройка. Закрывают приложения для Windows и Android', fzAllow: 'Разрешить', fzPermOk: 'Готово: сайты будут закрываться', fzPermNo: 'Разрешение не дали — закрываются только вкладки', fzNotePc: 'Настройки общие для всех устройств с вашим аккаунтом.', fzNoteAndroid: 'Настройки общие для всех устройств с вашим аккаунтом.', fzNoteWeb: 'Настройки общие для всех устройств с вашим аккаунтом.', fzHitTitle: n => `${n} закрыт — вы в фокусе`, fzSyncWait: 'Пока фокус не синхронизируется: база ещё не знает эту настройку, на каждом устройстве он свой.', fzFindPh: 'Найти приложение или сайт: TikTok, VK, pikabu.ru…', fzFindSite: d => `Закрывать сайт ${d}`, fzFindNone: 'Такого нет в списке. Впишите адрес сайта, например pikabu.ru', fzFindAll: 'Ещё приложения и сайты', fzRemove: 'Убрать', fzPhoneOff: 'Чтобы телефон закрывал приложения, включите одну службу в настройках Android', fzStepOpen: 'Нажмите «Открыть настройки» ниже.', fzStepMiui: 'Откройте «Скачанные приложения» (или «Установленные службы») и выберите «Яйцетаймер · Фокус».', fzStepAny: 'Найдите «Яйцетаймер · Фокус» (бывает в разделе «Скачанные» или «Установленные приложения»).', fzStepSwitch: 'Включите переключатель, подтвердите «ОК» и вернитесь сюда.', fzStepRestricted: 'Переключатель серый или «Ограниченная настройка»? «О приложении» → ⋮ → «Разрешить ограниченные настройки», потом снова «Открыть настройки».', fzOpenSettings: 'Открыть настройки', fzAppInfo: 'О приложении', fzAutoTitle: 'Ещё шаг для Xiaomi: автозапуск', fzAutoDesc: 'Иначе MIUI выключит Фокус, когда будет чистить память. Найдите Яйцетаймер в списке и включите.', fzAutoGo: 'Автозапуск', fzPhoneStopped: 'Служба включена, но телефон её остановил. Выключите и снова включите её в настройках', fzReopen: 'Включить заново', fzNotifyName: 'Прятать уведомления', fzNotifyOk: 'Пока идёт фокус, уведомлений закрытых приложений и красных кружков на иконках нет. Придут, когда фокус закончится', fzNotifyAsk: 'Чтобы не видеть уведомления и красные кружки на иконках закрытых приложений. Разрешите «Доступ к уведомлениям» для «Яйцетаймер · Фокус: тишина»', fzWidgetName: 'Виджет и плитка в шторке', fzWidgetDesc: 'Фокус одним нажатием, без таймера. Виджет: зажмите палец на рабочем столе → «Виджеты» → Яйцетаймер «Фокус». Плитка: шторка → карандаш → перетащите «Фокус»', fzUntilOff: 'пока не выключите', 
    work: 'Работа', break: 'Перерыв', today: 'Сегодня',
    start: 'Старт', pause: 'Пауза', resume: 'Продолжить',
    reset: 'Сбросить', skip: 'Пропустить этап',
    labelPh: 'Над чем работаете?',
    session: n => `Сессия ${n}`, paused: 'пауза',
    last7: '7 дней', last30: '30 дней', goal: 'Цель на сегодня',
    byDay: 'По дням', history: 'История', exportCsv: 'Экспорт CSV', showMore: 'Показать ещё',
    noData: 'Здесь появятся ваши рабочие сессии',
    noLabel: 'Без названия', yesterday: 'Вчера',
    gTimer: 'Таймер', gNotify: 'Сигналы', gLook: 'Внешний вид', gData: 'Данные',
    workLen: 'Рабочий заход', breakLen: 'Перерыв', stepDesc: 'Шаг — 5 минут',
    autoStart: 'Автозапуск', autoStartDesc: 'Сразу начинать следующий этап',
    goalSet: 'Цель на день', goalDesc: 'Часов работы в день',
    sound: 'Звук', notifications: 'Уведомления', notifDesc: 'Системное уведомление в конце этапа',
    language: 'Язык', uiSize: 'Размер интерфейса', accentL: 'Цвет', anyColour: 'Любой цвет', tintL: 'Подкрасить фон', tintDesc: 'Немного вашего цвета во всём окне', sessionsL: 'сессий всего', deadlineL: 'Изменить срок', addTimeS: 'Добавить время', inTime: s => `через ${s}`, ofMin: (a, b) => `${a} из ${b} мин`, planIdle: (n, w, b) => `${n} × ${w} мин, перерыв ${b} мин`, planEnd: (w, b) => `${w} мин, перерыв ${b} мин`, uiSizeDesc: 'Ctrl + и Ctrl −, окно меняется вместе с ним', theme: 'Тема', dark: 'Тёмная', light: 'Светлая', system: 'Системная',
    onTop: 'Поверх всех окон',
    dataName: 'Учёт времени', dataDesc: 'Экспорт и импорт истории в CSV или папка с данными',
    openFolder: 'Открыть папку',
    nBreakTitle: 'Время перерыва', nBreakBody: m => `Рабочий заход завершён. Отдохните ${m} мин.`,
    nWorkTitle: 'За работу', nWorkBody: m => `Перерыв окончен. Следующий заход — ${m} мин.`,
    test: 'Тест 5 сек', testIn: n => `Тест… ${n}`, testToast: 'Через 5 секунд появится напоминание',
    testTitle: 'Тест напоминания', closeToTray: 'Сворачивать в трей', closeToTrayDesc: 'Крестик прячет окно в трей, таймер продолжает идти',
    trayOpen: 'Открыть Яйцетаймер', trayQuit: 'Выйти', trayTest: 'Тест напоминания (5 сек)',
    popup: 'Окно поверх всего', popupDesc: 'Справа снизу, поверх игр и видео. Не исчезает, пока не нажмёте',
    popupA: 'Уведомление с кнопками', popupDescA: 'Всплывает поверх экрана с кнопкой «Начать перерыв». Выключено — простое уведомление',
    dataDescA: 'Экспорт и импорт истории в CSV',
    goBreak: 'Начать перерыв', goWork: 'Начать работу', later: 'Закрыть', gotIt: 'Понятно',
    aBreakBody: (w, b) => `Рабочий заход ${w}\u00a0мин завершён. Перерыв\u00a0—\u00a0${b}\u00a0мин.`,
    aWorkBody: w => `Перерыв окончен. Следующий заход\u00a0—\u00a0${w}\u00a0мин.`,
    aBreakAuto: b => `Перерыв ${b}\u00a0мин уже идёт.`,
    aWorkAuto: w => `Рабочий заход ${w}\u00a0мин уже идёт.`,
    off: 'выкл', exported: 'Файл сохранён', deleted: 'Запись удалена', undo: 'Отменить',
    min: 'мин', h: 'ч',
    days: ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'],
    months: ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'],
    csvHead: 'Дата;Начало;Конец;Минуты;Задача',
    tabProjects: 'Проекты', tabApps: 'Программы',
    projLead: 'Проект — это название в поле «Над чем работаете?». Время каждого захода засчитывается в его проект.',
    projNewPh: 'Новый проект', add: 'Добавить', done: 'Готово',
    seriesN: n => `${n} ${plural(n, 'заход', 'захода', 'заходов')}`, seriesOf: (i, n) => `Заход ${i} из ${n}`,
    seriesStartsIn: (left, at) => `Старт в ${at} · через ${left}`, seriesDoneTitle: 'Серия завершена', seriesDoneBody: 'Все заходы сделаны. Отличная работа!',
    seriesCountL: 'Заходы', endless: 'Без конца', endStopQ: 'Закончить работу?', endStop: 'Закончить', seriesNow: 'Сейчас', seriesAt: at => `В ${at}`, seriesStart: 'Начало', seriesWaitTitle: 'Серия начнётся через',
    bgTitle: 'Разрешите работу в фоне', bgText: 'Иначе телефон может приглушить сигнал конца захода или серию, пока приложение закрыто.', bgGo: 'Открыть настройки', bgLater: 'Позже',
    atTitle: 'Добавить время вручную', atProjectPh: 'Проект или задача', atHow: 'Сколько', atWhen: 'Когда', atSave: 'Добавить',
    atAdded: d => `Добавлено: ${d}`, atManual: 'вручную',
    stopSeries: 'Остановить серию', stopSeriesQ: 'Остановить серию?', stopSeriesText: 'Уже сделанные заходы останутся в истории, текущий запишется как есть.',
    appsNoneA: 'Здесь появятся программы, которые отслеживает Яйцетаймер на компьютере. Нужна синхронизация.',
    adToday: 'Сегодня', ad7: 'Неделя', ad30: 'Месяц', ad90: '3 месяца', adAll: 'Всё время', appsTodayL: 'Активно сегодня', adActiveL: 'активно', adOpenL: 'открыта', adOpenB: 'Открыта', adShareL: 'активность',
    seriesRow: n => `Серия · ${n} ${plural(n, 'заход', 'захода', 'заходов')}`, histAll: 'Вся история',
    alertSound: 'Звук сигнала', choose: 'Выбрать', soundDefault: 'Стандартный', soundSystem: 'Звуки телефона', soundFile: 'Свой файл',
    soundSet: n => `Звук: ${n}`, updTitle: v => `Доступна версия ${v}`, updText: 'Обновление уже скачано, установка займёт несколько секунд.', updInstall: 'Обновить', updLater: 'Позже',
    projEmpty: 'Напишите на вкладке «Таймер», над чем работаете, или добавьте проект здесь',
    pTotal: 'Всего', pWeek: '7 дней', pToday: 'Сегодня', pSessions: n => `${n} ${plural(n, 'заход', 'захода', 'заходов')}`,
    deadline: 'Дедлайн', addDeadline: '+ Дедлайн', clearDeadline: 'Убрать дедлайн',
    dlLeft: n => `через ${n} ${plural(n, 'день', 'дня', 'дней')}`, dlToday: 'сегодня', dlTomorrow: 'завтра',
    dlOver: n => `просрочен на ${n} ${plural(n, 'день', 'дня', 'дней')}`,
    workOn: 'Работать над этим', rename: 'Переименовать', hide: 'Скрыть', unhide: 'Вернуть',
    hiddenN: n => `Скрытые проекты (${n})`, hideHidden: 'Свернуть скрытые', current: 'сейчас',
    appsLead: 'Активное время идёт, когда окно программы впереди, а вы за компьютером. Открытое — всё время, пока программа запущена, даже в фоне. Записываются оба, переключить можно в любой момент.',
    appsAdd: '+ Добавить программу', appsPick: 'Открыты сейчас', appsNone: 'Пока ничего не отслеживается', appsNoneOut: 'Войдите в аккаунт, и здесь появятся программы с других ваших компьютеров', signIn: 'Войти',
    appsNoCand: 'Откройте нужную программу, и она появится в этом списке', running: 'запущена',
    aToday: 'Сегодня', aWeek: '7 дней', aTotal: 'Всего', aActive: 'активно', aOf: 'из', stopTrack: 'Не отслеживать',
    gSystem: 'Система', launchAtStart: 'Запускать вместе с Windows', launchAtStartDesc: 'Стартует свёрнутой в трей',
winMin: 'Свернуть', winMax: 'Развернуть', winClose: 'Закрыть', importCsv: 'Импорт CSV', imported: n => `Добавлено ${n} ${plural(n, 'заход', 'захода', 'заходов')}`, importNone: 'В файле нет новых заходов',    importBad: 'Не удалось прочитать файл', delete: 'Удалить', cancel: 'Отмена', delProjTitle: n => `Удалить проект «${n}»?`,    delProjText: 'Время заходов останется в статистике, но без названия проекта. Это нельзя отменить.', projDeleted: 'Проект удалён',    pTodayL: 'Сегодня', pWeekL: 'За 7 дней', calClear: 'Убрать', calToday: 'Сегодня', noProjects: 'Проектов пока нет',
    monthsNom: ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'],
scale: 'Масштаб', appsPickTitle: 'Добавить программу', appsSearchPh: 'Поиск по программам на компьютере', appsBrowse: 'Выбрать .exe вручную…', appsBrowseTitle: 'Выберите программу',    appsFound: 'Найдено', appsAll: 'Все программы', appsNothing: 'Ничего не нашлось. Попробуйте выбрать .exe вручную', appsAdded: n => `«${n}» отслеживается`,    r3m: '3 мес', r6m: '6 мес', r1y: 'Год', modeBars: 'Столбики', modeSquares: 'Квадратики',    monthsShort: ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'],    daysMon: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'], noWork: 'без работы',    activeDays: n => `${n} ${plural(n, 'рабочий день', 'рабочих дня', 'рабочих дней')}`, streak: n => `серия ${n} ${plural(n, 'день', 'дня', 'дней')} подряд`,    less: 'Меньше', more: 'Больше', byHour: 'По часам за неделю',
    appsActiveL: 'Активное время', adSpan: (a, b) => `Работа в программе с ${a} до ${b}`, singleDoneTitle: 'Заход завершён', singleDoneBody: m => `${m} мин в копилке. Можно отдохнуть.`,
    longBreakL: 'Длинный перерыв', longBreakDesc: 'Каждый N-й перерыв длиннее — как в классическом помодоро', longLenL: 'Длина', longEveryL: 'Как часто', everyN: n => `каждый ${n}-й`,
    simpleL: 'Просто таймер', simpleDesc: 'Только время, кнопка и прогресс дня. Проекты, программы и план прячутся, данные остаются',
    modeQ: 'Как будете пользоваться?', modeText: 'Просто таймер — время, кнопка и прогресс дня, ничего лишнего. Или всё сразу: проекты, программы, план, подробная статистика. Поменять можно в любой момент в настройках.',
    modeSimple: 'Просто таймер', modeFull: 'Всё и сразу', nudgeQ: 'Включить полный режим?', nudgeText: 'Похоже, вам интересна статистика. В полном режиме есть проекты, время в программах и план — всё, что вы уже записали, останется.',
    nudgeYes: 'Включить', nudgeNo: 'Не сейчас', sdGoal: (d, g) => `${d} из ${g}`, sdGoalDay: (d, g) => `${d} из ${g} сегодня`, sdToday: d => `Сегодня ${d}`, sdStreak: n => `${n} ${plural(n, 'день', 'дня', 'дней')} подряд`, goalHit: 'Цель дня выполнена!',
    stopHint: 'Стоп — заход от 10 минут сохранится', goalWeek: 'Цель на неделю', goalWeekDesc: 'Часов работы за неделю (с понедельника)', goalWeekL: 'Цель на неделю',
    pWeekL7: '7 дней', editEntry: 'Изменить запись', saveL: 'Сохранить', edited: 'Запись изменена', newProjOnly: 'Такого проекта нет. Откройте список ▾ и нажмите «Создать новый проект»', newProjBtn: 'Создать новый проект', createNamed: n => `Создать «${n}»`, newProjPh: 'Название нового проекта', projCreated: n => `Проект «${n}» создан`,
    adPerHour: 'активных минут в каждые 10 минут', adPerDay: 'активных часов в день', adToHist: 'В историю', adAddQ: (d, a, b) => `Добавить ${d} работы (${a}–${b}) в историю?`, adAdded: d => `Добавлено: ${d}`,
    activityDays: 'Дни', activityOlder: 'Раньше', activityNewer: 'Позже', activityUnknown: 'Есть итог за день, но точное время не сохранилось.',
    activityOn: 'Работал', activityOff: 'Не работал', activityPickHint: 'Забыли таймер? Выделите отрезок на графике, чтобы записать его в историю', activityDaySum: (a, b, n) => `${a}–${b} · ${n} ${plural(n, 'отрезок', 'отрезка', 'отрезков')} работы`, activityNone: 'В этот день не работали', activityApprox: 'примерно', apSummary: (avg, n, hrs) => `В среднем ${avg} в день · ${n} ${plural(n, 'день', 'дня', 'дней')} с работой${hrs ? ' · обычно ' + hrs : ''}`, apNone: 'За это время работы не было', apIdle: 'без работы', activityFrom: 'С', activityTo: 'До',
    activityRangeHint: 'Выделите отрезок или введите время.',
    activityEstimated: 'Старые данные о времени внутри интервалов приблизительны.',
    activityAlreadyLogged: 'В этом отрезке нет незаписанной работы',
    activitySelection: d => `К записи · ${d}`,
    offerMute: 'Не предлагать для этой программы', offerSetHere: 'Настроить для этой программы', offerPrograms: 'Подсказки по программам',
    offerNoPrograms: 'Сначала добавьте программу: «Статистика» → «Программы».',
    offerTodayOff: 'Закрыть',
    planSkipNext: 'Пропустить ближайший', untilShort: 'до', taQ: 'Над чем вы сейчас работаете?', taSub: tm => `Таймер идёт по плану с ${tm}. Выберите задачу — она запишется ко всем заходам этой серии.`, taNewPh: 'Или новая задача', taLater: 'Позже', quickOff: 'Убрать', schedL: 'Весь план…', taSet: n => `Задача: ${n}`, scTaskL: 'Задача', scNameQ: 'Как назвать эту серию?', scNameSub: 'Название запишется ко всем её заходам.', skipToday: 'пропустить сегодня', planRemove: 'удалить', offerTitle: n => `Работаете в ${n}?`, offerBody: 'Уже 5 минут, а таймер не идёт. Запустить его?', offerGo: 'Запустить таймер', offerLater: 'Не сейчас', offerSet: 'Предлагать запустить таймер', offerSetDesc: 'После 5 минут работы, не чаще раза в день для каждой программы', peLater: 'Выберу в тот день', pePh: 'Или впишите задачу', startAtGo: tm => `Запустить в ${tm}`, clashQ: 'Время занято', clashCur: w => `В это время уже идёт серия (${w}). Два таймера сразу не запустить — выберите другое время.`, clashPlan: (w, d) => `Пересекается с планом ${w} (${d.toLowerCase()}). Два таймера сразу не запустить — выберите другое время или измените тот план.`, autoTellQ: w => `Спрошу вас ${w}`, autoTellText: 'Сам таймер не запустится. Когда придёт время и вы будете рядом, Яйцетаймер спросит, готовы ли вы. Если вас нет, он молча подождёт, а телефон не будет вибрировать.', autoQ: tm => `Таймер запустился сам в ${tm}`, autoText: 'Вы работаете с тех пор? Если нет, ничего не засчитается, а план на сегодня отменится.', autoTextDone: 'Вы работали в это время? Если нет, эти заходы не попадут в историю, а план на сегодня отменится.', autoYes: 'Да, работаю', autoNo: 'Нет, отменить', autoCancelled: 'Заход по плану отменён: ничего не засчитано, на сегодня план снят', autoConfirmed: 'Хорошо, заход засчитывается', undone: 'Отменено', redone: 'Возвращено', undoNone: 'Нечего отменять', redoNone: 'Нечего возвращать', hintLong: 'Можно включить длинный перерыв: каждый 4-й перерыв будет длиннее, как в помодоро', hintLongAct: 'Настроить', hintRange: 'Забыли включить таймер? Выделите участок на графике — его можно записать как работу', hintTrack: 'Выберите программы, в которых вы работаете, — таймер покажет, сколько времени вы в них проводите', hintTrackAct: 'Выбрать', skipTomorrow: 'пропустить завтра', skipDay: d => `пропустить в ${d.toLowerCase()}`, skippedToday: 'сегодня пропущено · вернуть', adPerHourH: 'активных минут в каждом часе', adPickHint: 'Проведите по графику с зажатой кнопкой мыши — выделенный участок можно записать в историю как работу (удобно, если забыли включить таймер). Нажатие на участок берёт весь блок работы вокруг. Колесо мыши приближает и отдаляет, Shift + колесо листает.', adNothing: 'В этом промежутке нет активной работы',
    tabPlan: 'План', planLead: 'В нужное время Яйцетаймер спросит, готовы ли вы, и запустится только после вашего «Начать». Если вас нет, он молча подождёт: без звука и вибрации.',
    planAdd: '+ Добавить время', planNextL: 'Следующий старт:', planNone: 'Ничего не запланировано', planEmpty: 'Например: по будням в 7:30 — два захода',
    planOnOff: 'Включить или выключить', planNew: 'Новое время', planEditT: 'Время старта', peTimeL: 'Во сколько', peRepeatL: 'Повтор',
    peWeekly: 'По дням', peOnce: 'Один раз', planSave: 'Сохранить', planSaved: w => `Напомню ${w}`, planSkipped: w => `Пропущено: ${w}`,
    readyQ: 'Готовы работать?', readySub: (tm, n, l) => `По плану в ${tm} · ${n}${l ? ` · ${l}` : ''}`, readyGo: 'Начать', readyNo: 'Не сегодня', readyLater: 'Позже', readySet: 'Открыть план', readyOff: 'План на сегодня снят', readyOn: 'Таймер идёт',
    tomorrowL: 'завтра', atTime: tm => `в ${tm}`, endlessL: 'без конца',
    everyDay: 'Каждый день', weekdays: 'По будням', weekends: 'По выходным', planTotal: d => `всего ${d}`, untilL: tm => `до ${tm}`,
    crashTitle: 'В прошлый раз Яйцетаймер закрылся неожиданно', crashAt: at => `Это случилось около ${at}. Всё сохраняется по ходу работы, так что прогресс на месте.`,
    crashRun: (d, all) => `Заход продолжается: прошло ${d} из ${all}.`, crashPaused: (d, all) => `Заход на паузе: сохранено ${d} из ${all}.`,
    crashGoes: s => `Таймер продолжает идти: ${s}.`, crashLogged: d => `Заход закончился, пока программа была закрыта, — ${d} записано в историю.`,
    crashToday: d => `Сегодня в истории: ${d}.`, crashSaved: at => `Последнее сохранение — ${at}.`,
    stop: 'Стоп', stopQ: 'Закончить раньше?', stopKeep: 'Продолжить', stopAnyway: 'Остановить',
    stopText: (saved, left) => `До конца захода осталось ${left}. Лучше доделать до конца. Если остановиться сейчас, в историю запишется ${saved}.`,
    stopTextShort: 'Прошло меньше 10 минут — такой заход не сохранится. Лучше доделать до конца.',
    stopSeriesText2: (saved) => `Сделанные заходы останутся в истории. ${saved ? `Текущий запишется как ${saved}.` : 'Текущий заход короче 10 минут и не сохранится.'}`,
    archive: 'Архив', archiveN: n => `Архив · ${n}`, archived: 'Проект выполнен и в архиве', markDone: 'Выполнено', restore: 'Вернуть из архива',
    archEmpty: 'Здесь будут выполненные проекты', doneOn: d => `выполнен ${d}`, newProj: n => `Новый проект «${n}»`, pickProj: 'Выбрать проект',
    startAt: 'Начать позже', clearStart: 'Начать сейчас',
    dayEnd: 'Закончить день', dayReopen: 'Вернуть день', dayStartL: 'Начало нового дня', dayNow: d => `Рабочий день: ${d}`, dayNight: (d, till) => `Идёт рабочий день: ${d}. Ночная работа до ${till} засчитывается в него`,
    dayDone: (d, at) => `${d}: день закончен в ${at}`, dayEndQ: 'Закончить рабочий день?', dayEndText: (d, dur) => `${d} — ${dur} работы. Всё, что начнёте после этого, даже ночью, пойдёт в следующий день.`,
    dayEndRun: 'Таймер остановится.', dayEnded: (d, dur) => `${d}: ${dur}. Хорошего отдыха!`, dayReopened: 'День продолжается',
    modeTime: 'По времени суток', pvOff: 'Без таймера', pvNone: 'Без проекта', pvOther: 'Другие проекты', pvBarHint: 'Столбик — сколько минут из каждых 30 вы работали. Полоса ниже — точное время.',
  },
  en: {
    appName: 'Яйцетаймер', updReady: v => `Version ${v} downloaded`, updNow: 'Restart',
    tabTimer: 'Timer', tabStats: 'Stats', tabSettings: 'Settings', tabFocus: 'Focus', focusLead: 'Distracting sites and apps close while you work, on the PC and the phone together. Breaks can stay free.', fzOffTitle: 'Focus', fzOffTitle2: 'Focus is off', fzOffSub: () => 'Turn it on and what you picked closes while you work', fzTurnOn: 'Turn on', fzTurnOff: 'Turn off', fzPick: 'Pick what to close while you work', fzOnTitle: 'Distractions are closed', fzReadyTitle: 'Focus is ready', fzMore: n => `and ${n} more`, fzUntil: w => `until ${w}`, fzWhileWork: 'while the work lasts', fzReleased: 'lifted until this session ends', fzWhenSub_work: 'they close when work starts', fzWhenSub_series: 'they close for the whole series', fzWhenSub_off: 'by hand and on schedule only', fzNowFor: 'Close now for', fzLift: 'Lift the block', fzLiftIn: n => `You can lift it in ${n} s`, fzLiftNow: 'Lift it now?', fzLifted: 'Lifted until this session ends', fzLockedNote: 'Strict mode: it opens by itself when the time is up', gFzWhat: 'What to close', gFzWhen: 'When', gFzStrict: 'Lifting it early', gFzDev: 'Devices', fzAddPh: 'Your own site, e.g. reddit.com', fzBadSite: 'Type a site address, e.g. reddit.com', fzWhen_work: 'While working', fzWhenD_work: 'Breaks stay free', fzWhen_series: 'The whole series', fzWhenD_series: 'Breaks between sessions too', fzWhen_off: 'By hand only', fzWhenD_off: 'Not tied to the timer: the button and the schedule', fzAddWin: 'Add a scheduled time', fzSchedBad: 'Pick days and a start and end time', fzEdit: 'Edit', fzStrict_free: 'At once', fzStrict_wait: 'After 10 s', fzStrict_lock: 'Never', fzStrictDesc: 'How easily a running block can be lifted', fzPcName: 'This PC', fzPcOk: 'Sites are closed in every browser, open tabs get closed', fzPcAsk: 'Windows asks once for the right to change the hosts file', fzPhoneName: 'This phone', fzPhoneOk: 'Apps and sites in browsers get closed', fzPhoneAsk: 'Turn Яйцетаймер on under Accessibility', fzWebName: 'This browser', fzWebDesc: 'Nothing is blocked here, it is settings only. The Windows and Android apps do the blocking', fzAllow: 'Allow', fzPermOk: 'Done: sites will be closed', fzPermNo: 'Not allowed: only tabs get closed', fzNotePc: 'The settings are the same on every device with your account.', fzNoteAndroid: 'The settings are the same on every device with your account.', fzNoteWeb: 'The settings are the same on every device with your account.', fzHitTitle: n => `${n} is closed: you are in focus`, fzSyncWait: 'Focus does not sync yet: the database does not know this setting, each device keeps its own.', fzFindPh: 'Find an app or site: TikTok, VK, reddit.com…', fzFindSite: d => `Close the site ${d}`, fzFindNone: 'Not in the list. Type a site address, e.g. reddit.com', fzFindAll: 'More apps and sites', fzRemove: 'Remove', fzPhoneOff: 'To close apps on the phone, turn on one service in Android settings', fzStepOpen: 'Tap “Open settings” below.', fzStepMiui: 'Open “Downloaded apps” (or “Installed services”) and pick “Яйцетаймер · Фокус”.', fzStepAny: 'Find “Яйцетаймер · Фокус” (it may be under “Downloaded” or “Installed apps”).', fzStepSwitch: 'Turn the switch on, confirm with “OK” and come back here.', fzStepRestricted: 'Switch greyed out or “Restricted setting”? “App info” → ⋮ → “Allow restricted settings”, then “Open settings” again.', fzOpenSettings: 'Open settings', fzAppInfo: 'App info', fzAutoTitle: 'One more step on Xiaomi: autostart', fzAutoDesc: 'Otherwise MIUI turns Focus off when it clears memory. Find Яйцетаймер in the list and switch it on.', fzAutoGo: 'Autostart', fzPhoneStopped: 'The service is on, but the phone stopped it. Turn it off and on again in settings', fzReopen: 'Turn on again', fzNotifyName: 'Hide notifications', fzNotifyOk: 'While focus is on, the closed apps show no notifications and no red counts on their icons. They arrive when it ends', fzNotifyAsk: 'So you don’t see notifications or red counts on the closed apps’ icons. Allow “Notification access” for “Яйцетаймер · Фокус: тишина”', fzWidgetName: 'Widget and quick tile', fzWidgetDesc: 'Focus in one tap, without the timer. Widget: long-press the home screen → Widgets → Яйцетаймер “Focus”. Tile: shade → pencil → drag “Focus”', fzUntilOff: 'until you turn it off', 
    work: 'Work', break: 'Break', today: 'Today',
    start: 'Start', pause: 'Pause', resume: 'Resume',
    reset: 'Reset', skip: 'Skip phase',
    labelPh: 'What are you working on?',
    session: n => `Session ${n}`, paused: 'paused',
    last7: 'Last 7 days', last30: 'Last 30 days', goal: 'Today’s goal',
    byDay: 'By day', history: 'History', exportCsv: 'Export CSV', showMore: 'Show more',
    noData: 'Your focus sessions will show up here',
    noLabel: 'Untitled', yesterday: 'Yesterday',
    gTimer: 'Timer', gNotify: 'Alerts', gLook: 'Appearance', gData: 'Data',
    workLen: 'Work length', breakLen: 'Break length', stepDesc: '5-minute steps',
    autoStart: 'Auto-start', autoStartDesc: 'Start the next phase automatically',
    goalSet: 'Daily goal', goalDesc: 'Hours of focus per day',
    sound: 'Sound', notifications: 'Notifications', notifDesc: 'System notification when a phase ends',
    language: 'Language', uiSize: 'Interface size', accentL: 'Colour', anyColour: 'Any colour', tintL: 'Tint the background', tintDesc: 'A little of your colour across the window', sessionsL: 'sessions in all', deadlineL: 'Change the date', addTimeS: 'Add time', inTime: s => `in ${s}`, ofMin: (a, b) => `${a} of ${b} min`, planIdle: (n, w, b) => `${n} × ${w} min, ${b} min break`, planEnd: (w, b) => `${w} min, ${b} min break`, uiSizeDesc: 'Ctrl + and Ctrl −; the window changes with it', theme: 'Theme', dark: 'Dark', light: 'Light', system: 'System',
    onTop: 'Always on top',
    dataName: 'Time log', dataDesc: 'Export and import history as CSV, or open the data folder',
    openFolder: 'Open folder',
    nBreakTitle: 'Break time', nBreakBody: m => `Work session done. Rest for ${m} min.`,
    nWorkTitle: 'Back to work', nWorkBody: m => `Break is over. Next session — ${m} min.`,
    test: 'Test 5 sec', testIn: n => `Test… ${n}`, testToast: 'The reminder will pop up in 5 seconds',
    testTitle: 'Reminder test', closeToTray: 'Close to tray', closeToTrayDesc: 'The close button hides the window to the tray; the timer keeps running',
    trayOpen: 'Open Яйцетаймер', trayQuit: 'Quit', trayTest: 'Test reminder (5 sec)',
    popup: 'Pop-up over everything', popupDesc: 'Bottom-right, over games and videos. Stays until you click it',
    popupA: 'Notification with buttons', popupDescA: 'Pops up over the screen with a “Start break” button. Off: a plain notification',
    dataDescA: 'Export and import history as CSV',
    goBreak: 'Start break', goWork: 'Start work', later: 'Close', gotIt: 'Got it',
    aBreakBody: (w, b) => `${w}\u2011min focus session done. Break\u00a0—\u00a0${b} min.`,
    aWorkBody: w => `Break is over. Next session\u00a0—\u00a0${w} min.`,
    aBreakAuto: b => `Your ${b}\u2011min break has started.`,
    aWorkAuto: w => `Your ${w}\u2011min focus session has started.`,
    off: 'off', exported: 'File saved', deleted: 'Entry deleted', undo: 'Undo',
    min: 'min', h: 'h',
    days: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    csvHead: 'Date,Start,End,Minutes,Task',
    tabProjects: 'Projects', tabApps: 'Apps',
    projLead: 'A project is the name in “What are you working on?”. Every focus session counts toward its project.',
    projNewPh: 'New project', add: 'Add', done: 'Done',
    seriesN: n => `${n} session${n === 1 ? '' : 's'}`, seriesOf: (i, n) => `Session ${i} of ${n}`,
    seriesStartsIn: (left, at) => `Starts at ${at} · in ${left}`, seriesDoneTitle: 'Series complete', seriesDoneBody: 'All sessions done. Great work!',
    seriesCountL: 'Sessions', endless: 'Endless', endStopQ: 'Done working?', endStop: 'Finish', seriesNow: 'Now', seriesAt: at => `At ${at}`, seriesStart: 'Start', seriesWaitTitle: 'Series starts in',
    bgTitle: 'Allow running in the background', bgText: 'Otherwise the phone may silence the end-of-session alert or a series while the app is closed.', bgGo: 'Open settings', bgLater: 'Later',
    atTitle: 'Add time by hand', atProjectPh: 'Project or task', atHow: 'How long', atWhen: 'When', atSave: 'Add',
    atAdded: d => `Added: ${d}`, atManual: 'by hand',
    stopSeries: 'Stop series', stopSeriesQ: 'Stop the series?', stopSeriesText: 'Finished sessions stay in your history; the current one is saved as it is.',
    appsNoneA: 'Programs tracked by Яйцетаймер on your PC show up here. Sync needs to be on.',
    adToday: 'Today', ad7: 'Week', ad30: 'Month', ad90: '3 months', adAll: 'All time', appsTodayL: 'Active today', adActiveL: 'active', adOpenL: 'open', adOpenB: 'Open', adShareL: 'active share',
    seriesRow: n => `Series · ${n} session${n === 1 ? '' : 's'}`, histAll: 'All history',
    alertSound: 'Alert sound', choose: 'Choose', soundDefault: 'Default', soundSystem: 'Phone sounds', soundFile: 'Your own file',
    soundSet: n => `Sound: ${n}`, updTitle: v => `Version ${v} is available`, updText: 'The update is already downloaded, installing takes a few seconds.', updInstall: 'Update', updLater: 'Later',
    projEmpty: 'Type what you’re working on in the Timer tab, or add a project here',
    pTotal: 'Total', pWeek: '7 days', pToday: 'Today', pSessions: n => `${n} session${n === 1 ? '' : 's'}`,
    deadline: 'Deadline', addDeadline: '+ Deadline', clearDeadline: 'Remove deadline',
    dlLeft: n => `in ${n} day${n === 1 ? '' : 's'}`, dlToday: 'today', dlTomorrow: 'tomorrow',
    dlOver: n => `${n} day${n === 1 ? '' : 's'} overdue`,
    workOn: 'Work on this', rename: 'Rename', hide: 'Hide', unhide: 'Restore',
    hiddenN: n => `Hidden projects (${n})`, hideHidden: 'Collapse hidden', current: 'now',
    appsLead: 'Active time counts while the program’s window is in front and you’re at the computer. Open time is all the time the program is running, even in the background. Both are always recorded, so you can switch at any moment.',
    appsAdd: '+ Add a program', appsPick: 'Open right now', appsNone: 'Nothing is tracked yet', appsNoneOut: 'Sign in to see the programs from your other computers here', signIn: 'Sign in',
    appsNoCand: 'Open the program you want and it will show up here', running: 'running',
    aToday: 'Today', aWeek: '7 days', aTotal: 'Total', aActive: 'active', aOf: 'of', stopTrack: 'Stop tracking',
    gSystem: 'System', launchAtStart: 'Launch with Windows', launchAtStartDesc: 'Starts hidden in the tray',
winMin: 'Minimize', winMax: 'Maximize', winClose: 'Close', importCsv: 'Import CSV', imported: n => `Added ${n} session${n === 1 ? '' : 's'}`, importNone: 'No new sessions in the file',    importBad: 'Could not read the file', delete: 'Delete', cancel: 'Cancel', delProjTitle: n => `Delete project “${n}”?`,    delProjText: 'Session time stays in your stats, just without the project name. This can’t be undone.', projDeleted: 'Project deleted',    pTodayL: 'Today', pWeekL: 'Last 7 days', calClear: 'Clear', calToday: 'Today', noProjects: 'No projects yet',
    monthsNom: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
scale: 'Zoom', appsPickTitle: 'Add a program', appsSearchPh: 'Search programs on this PC', appsBrowse: 'Pick an .exe manually…', appsBrowseTitle: 'Choose a program',    appsFound: 'Found', appsAll: 'All programs', appsNothing: 'Nothing found. Try picking the .exe manually', appsAdded: n => `Tracking “${n}”`,    r3m: '3 mo', r6m: '6 mo', r1y: 'Year', modeBars: 'Bars', modeSquares: 'Squares',    monthsShort: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],    daysMon: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], noWork: 'no focus',    activeDays: n => `${n} active day${n === 1 ? '' : 's'}`, streak: n => `${n}-day streak`,    less: 'Less', more: 'More', byHour: 'By hour, last 7 days',
    appsActiveL: 'Active time', adSpan: (a, b) => `Worked in it from ${a} to ${b}`, singleDoneTitle: 'Session complete', singleDoneBody: m => `${m} min in the bank. Time to rest.`,
    longBreakL: 'Long break', longBreakDesc: 'Every N-th break is longer, like a classic pomodoro', longLenL: 'Length', longEveryL: 'How often', everyN: n => `every ${n}th`,
    simpleL: 'Just a timer', simpleDesc: 'Only the time, the key and the day’s progress. Projects, apps and plan step aside; your data stays',
    modeQ: 'How will you use it?', modeText: 'Just a timer: the time, the key and the day’s progress, nothing else. Or everything: projects, apps, a plan and detailed stats. You can switch any time in Settings.',
    modeSimple: 'Just a timer', modeFull: 'Everything', nudgeQ: 'Turn on the full mode?', nudgeText: 'Looks like you like the stats. The full mode adds projects, time in apps and a plan; everything you have recorded stays.',
    nudgeYes: 'Turn on', nudgeNo: 'Not now', sdGoal: (d, g) => `${d} of ${g}`, sdGoalDay: (d, g) => `${d} of ${g} today`, sdToday: d => `Today ${d}`, sdStreak: n => `${n}-day streak`, goalHit: 'Daily goal reached!',
    stopHint: 'Stop: a session of 10 minutes or more is kept', goalWeek: 'Weekly goal', goalWeekDesc: 'Hours of work per week (from Monday)', goalWeekL: 'This week’s goal',
    pWeekL7: '7 days', editEntry: 'Edit entry', saveL: 'Save', edited: 'Entry changed', newProjOnly: 'No such project. Open the list ▾ and press “Create a new project”', newProjBtn: 'Create a new project', createNamed: n => `Create “${n}”`, newProjPh: 'New project name', projCreated: n => `Project “${n}” created`,
    adPerHour: 'active minutes in every 10 minutes', adPerDay: 'active hours per day', adToHist: 'To history', adAddQ: (d, a, b) => `Add ${d} of work (${a}–${b}) to your history?`, adAdded: d => `Added: ${d}`,
    activityDays: 'Days', activityOlder: 'Earlier', activityNewer: 'Later', activityUnknown: 'The daily total is available. The exact times were not recorded.',
    activityOn: 'Working', activityOff: 'Not working', activityPickHint: 'Forgot the timer? Select a stretch on the chart to add it to your history', activityDaySum: (a, b, n) => `${a}–${b} · ${n} stretch${n === 1 ? '' : 'es'} of work`, activityNone: 'No work this day', activityApprox: 'approximate', apSummary: (avg, n, hrs) => `${avg} a day on average · ${n} day${n === 1 ? '' : 's'} with work${hrs ? ' · usually ' + hrs : ''}`, apNone: 'No work in this period', apIdle: 'no work', activityFrom: 'From', activityTo: 'To',
    activityRangeHint: 'Drag to select or enter the times.',
    activityEstimated: 'Work times within older intervals are approximate.',
    activityAlreadyLogged: 'No unlogged work in this range',
    activitySelection: d => `To add · ${d}`,
    offerMute: 'Never suggest for this program', offerSetHere: 'Settings for this program', offerPrograms: 'Suggestions by program',
    offerNoPrograms: 'Add a program first: Stats → Apps.', offerTodayOff: 'Close',
    planSkipNext: 'Skip the next one', untilShort: 'to', taQ: 'What are you working on?', taSub: tm => `The timer has been running as planned since ${tm}. Pick a task: it goes to every session of this run.`, taNewPh: 'Or a new task', taLater: 'Later', quickOff: 'Remove', schedL: 'Full plan…', taSet: n => `Task: ${n}`, scTaskL: 'Task', scNameQ: 'Name this series', scNameSub: 'The name goes to all its sessions.', skipToday: 'skip today', planRemove: 'remove', offerTitle: n => `Working in ${n}?`, offerBody: 'Five minutes in, and the timer isn’t running. Start it?', offerGo: 'Start the timer', offerLater: 'Not now', offerSet: 'Offer to start the timer', offerSetDesc: 'After five minutes of work, once a day per program', peLater: 'Pick on the day', pePh: 'Or type a task', startAtGo: tm => `Start at ${tm}`, clashQ: 'That time is taken', clashCur: w => `A run is already going then (${w}). Two timers can’t run at once: pick another time.`, clashPlan: (w, d) => `It overlaps the plan ${w} (${d}). Two timers can’t run at once: pick another time or change that plan.`, autoTellQ: w => `I’ll ask you ${w}`, autoTellText: 'The timer won’t start by itself. When the time comes and you are here, Яйцетаймер asks if you are ready. If you are away it waits quietly, and the phone doesn’t vibrate.', autoQ: tm => `The timer started by itself at ${tm}`, autoText: 'Have you been working since then? If not, nothing counts and today’s plan is called off.', autoTextDone: 'Were you working then? If not, those sessions stay out of your history and today’s plan is called off.', autoYes: 'Yes, I am', autoNo: 'No, cancel', autoCancelled: 'Planned run cancelled: nothing counted, today’s plan is off', autoConfirmed: 'Fine, the run counts', undone: 'Undone', redone: 'Redone', undoNone: 'Nothing to undo', redoNone: 'Nothing to redo', hintLong: 'You can turn on a long break: every 4th break gets longer, pomodoro style', hintLongAct: 'Set up', hintRange: 'Forgot the timer? Mark a stretch on the chart and log it as work', hintTrack: 'Pick the programs you work in, and the timer will show how much time you spend in them', hintTrackAct: 'Pick', skipTomorrow: 'skip tomorrow', skipDay: d => `skip ${d}`, skippedToday: 'skipped today · undo', adPerHourH: 'active minutes in each hour', adPickHint: 'Drag across the chart to mark a stretch and add it to your history as work (handy if you forgot the timer). A click takes the whole block of work around it. The mouse wheel zooms, Shift + wheel moves along.', adNothing: 'No active work in this stretch',
    tabPlan: 'Plan', planLead: 'At the time you set, Яйцетаймер asks if you are ready and starts only when you press Start. If you are away it waits quietly: no sound, no vibration.',
    planAdd: '+ Add a time', planNextL: 'Next start:', planNone: 'Nothing planned', planEmpty: 'For example: weekdays at 7:30, two sessions',
    planOnOff: 'Turn on or off', planNew: 'New time', planEditT: 'Start time', peTimeL: 'At', peRepeatL: 'Repeat',
    peWeekly: 'On days', peOnce: 'Once', planSave: 'Save', planSaved: w => `I’ll ask you ${w}`, planSkipped: w => `Skipped: ${w}`,
    readyQ: 'Ready to work?', readySub: (tm, n, l) => `Planned for ${tm} · ${n}${l ? ` · ${l}` : ''}`, readyGo: 'Start', readyNo: 'Not today', readyLater: 'Later', readySet: 'Open the plan', readyOff: 'Today’s plan is off', readyOn: 'The timer is running',
    tomorrowL: 'tomorrow', atTime: tm => `at ${tm}`, endlessL: 'no end',
    everyDay: 'Every day', weekdays: 'Weekdays', weekends: 'Weekends', planTotal: d => `${d} in all`, untilL: tm => `till ${tm}`,
    crashTitle: 'Яйцетаймер closed unexpectedly last time', crashAt: at => `It happened around ${at}. Everything is saved as you go, so your progress is still here.`,
    crashRun: (d, all) => `The session goes on: ${d} of ${all} done.`, crashPaused: (d, all) => `The session is paused: ${d} of ${all} saved.`,
    crashGoes: s => `The timer keeps going: ${s}.`, crashLogged: d => `The session ended while the app was closed — ${d} went into your history.`,
    crashToday: d => `In today’s history: ${d}.`, crashSaved: at => `Last saved: ${at}.`,
    stop: 'Stop', stopQ: 'Finish early?', stopKeep: 'Keep going', stopAnyway: 'Stop',
    stopText: (saved, left) => `${left} left in this session. Better to finish it. If you stop now, ${saved} goes into your history.`,
    stopTextShort: 'Less than 10 minutes have passed — a session this short isn’t saved. Better to see it through.',
    stopSeriesText2: (saved) => `Finished sessions stay in your history. ${saved ? `The current one is saved as ${saved}.` : 'The current one is under 10 minutes and won’t be saved.'}`,
    archive: 'Archive', archiveN: n => `Archive · ${n}`, archived: 'Project done and archived', markDone: 'Done', restore: 'Restore',
    archEmpty: 'Finished projects will show up here', doneOn: d => `done ${d}`, newProj: n => `New project “${n}”`, pickProj: 'Pick a project',
    startAt: 'Start later', clearStart: 'Start now',
    dayEnd: 'Finish the day', dayReopen: 'Reopen the day', dayStartL: 'A new day starts at', dayNow: d => `Workday: ${d}`, dayNight: (d, till) => `The workday still running: ${d}. Night work until ${till} counts toward it`,
    dayDone: (d, at) => `${d}: day finished at ${at}`, dayEndQ: 'Finish the workday?', dayEndText: (d, dur) => `${d}: ${dur} of work. Anything you start after this, even at night, goes to the next day.`,
    dayEndRun: 'The timer will stop.', dayEnded: (d, dur) => `${d}: ${dur}. Enjoy your rest!`, dayReopened: 'The day goes on',
    modeTime: 'By time of day', pvOff: 'No timer', pvNone: 'No project', pvOther: 'Other projects', pvBarHint: 'A bar shows how many minutes of each 30 you worked. The strip below shows the exact times.',
  },
};

function plural(n, one, few, many) {
  const a = Math.abs(n) % 100, b = a % 10;
  if (a > 10 && a < 20) return many;
  if (b > 1 && b < 5) return few;
  if (b === 1) return one;
  return many;
}

/* ================= State ================= */
const api = window.focusApi;
const ANDROID = !!api.android;
const CLASSIC = false; // the phone's look before 4.1; it has the same design as the computer now
if (!CLASSIC) Object.assign(I18N.ru, { ad90: '3 мес.', adAll: 'Всё' }); // five periods on one line
const DEFAULTS = {
  work: 25, brk: 5, autoStart: false, sound: true, notify: true,
  lang: 'ru', theme: 'dark', goal: 4, alwaysOnTop: false, popup: true, closeToTray: true,
  dayStart: 5, zoom: 1, chartMode: 'bars', heatRange: 13, seriesCount: 0, appsRange: 1, appsTime: 'active', goalWeek: 0, simple: false, modeAsked: 0, appOffer: true, accent: '#f2b13e', tint: false, longOn: false, longBrk: 15, longEvery: 4,
};
const MIN_SAVE_SEC = 10 * 60; // a session stopped by hand is kept only from 10 minutes on
const ZOOM = { min: 0.7, max: 1.6, step: 0.1 };
const LIMITS = {
  work: { min: 5, max: 180, step: 5 },
  brk: { min: 5, max: 60, step: 5 },
  goal: { min: 0, max: 12, step: 0.5 },
  goalWeek: { min: 0, max: 80, step: 1 },
  longBrk: { min: 5, max: 60, step: 5 },
  longEvery: { min: 2, max: 8, step: 1 },
  zoom: ZOOM,
  dayStart: { min: 0, max: 10, step: 1 }, // the hour a new workday begins
  seriesCount: { min: 0, max: 12, step: 1 }, // 0 = endless
};

let settings = { ...DEFAULTS };
let sessions = [];       // {id, start, end, dur(sec), label}
// Project metadata keyed by projKey(name). Projects themselves come from session labels;
// this only stores what labels can't: deadline, hidden flag, projects added before any work.
let projects = {};       // {key: {name, deadline: 'YYYY-MM-DD'|'', hidden, created}}
let systemDark = true;

const timer = {
  phase: 'work',         // 'work' | 'break'
  total: 25 * 60000,
  remaining: 25 * 60000,
  running: false,
  endAt: 0,
  startedAt: 0,          // first start of the current work phase
};

let view = 'timer';
let historyLimit = 7;    // days shown in history
let chartRange = 7;

const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
const t = k => I18N[settings.lang][k];

/* ================= Persistence ================= */
let saveTimer = null;
const snapshot = () => ({ settings, sessions, projects, current: { label: $('#label').value, series, timer: TIMER_KEYS.reduce((o, k) => (o[k] = timer[k], o), {}) }, sync: syncSnapshot() });
function persist() {
  undoTrack();
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    api.save(snapshot());
    syncSchedule();
  }, 250);
}
function persistNow() {
  undoTrack();
  clearTimeout(saveTimer);
  syncSchedule();
  return api.save(snapshot());
}

/* ================= Formatting ================= */
const pad = n => String(n).padStart(2, '0');
function fmtClock(ms) {
  const s = Math.ceil(ms / 1000);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  return h > 0 ? `${h}:${pad(m)}:${pad(sec)}` : `${pad(m)}:${pad(sec)}`;
}
function fmtDur(sec) {
  const m = Math.round(sec / 60);
  const h = Math.floor(m / 60);
  const mm = m % 60;
  if (h === 0) return `${mm} ${t('min')}`;
  if (mm === 0) return `${h} ${t('h')}`;
  return `${h} ${t('h')} ${mm} ${t('min')}`;
}
function fmtMinutes(m) { return m >= 60 && m % 60 === 0 ? `${m / 60} ${t('h')}` : (m >= 60 ? `${Math.floor(m / 60)} ${t('h')} ${m % 60} ${t('min')}` : `${m} ${t('min')}`); }
function fmtHours(h) {
  if (h === 0) return t('off');
  const s = Number.isInteger(h) ? String(h) : String(h).replace('.', settings.lang === 'ru' ? ',' : '.');
  return `${s} ${t('h')}`;
}
const hm = ts => { const d = new Date(ts); return `${pad(d.getHours())}:${pad(d.getMinutes())}`; };
const dayKey = ts => { const d = new Date(ts); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
const startOfDay = (ts = Date.now()) => { const d = new Date(ts); d.setHours(0, 0, 0, 0); return d.getTime(); };
/* ---------- The workday ----------
   A workday is named after the date it began on and may run past midnight: it lasts until
   settings.dayStart (05:00) of the next date, or until "Finish the day" was pressed
   (settings.dayEnds: day key -> time), earlier or later than that. Sessions keep their real times;
   only the day they are counted in follows from this. A workday is written as the midnight of its date. */
const DAY_END_MAX = 12 * 3600000; // a finish pressed after noon no longer belongs to the day before
function dayBegin(day0) {
  const end = Number((settings.dayEnds || {})[dayKey(addDays(day0, -1))]) || 0;
  if (end) return Math.min(Math.max(end, day0), day0 + DAY_END_MAX);
  return new Date(day0).setHours(settings.dayStart, 0, 0, 0);
}
function workDay(ts = Date.now()) {
  const d0 = startOfDay(ts);
  return ts < dayBegin(d0) ? addDays(d0, -1) : d0;
}
const workKey = ts => dayKey(workDay(ts));
const workTitle = ts => dayTitle(workDay(ts), workDay());
const dayLong = day0 => {
  const s = new Intl.DateTimeFormat(settings.lang, { weekday: 'long', day: 'numeric', month: 'long' }).format(day0);
  return s[0].toUpperCase() + s.slice(1);
};
function dayTitle(ts, today = startOfDay()) {
  const day = startOfDay(ts);
  if (day === today) return t('today');
  if (day === today - 86400000 || Math.round((today - day) / 86400000) === 1) return t('yesterday');
  const d = new Date(ts);
  return settings.lang === 'ru'
    ? `${t('days')[d.getDay()]}, ${d.getDate()} ${t('months')[d.getMonth()]}`
    : `${t('days')[d.getDay()]}, ${t('months')[d.getMonth()]} ${d.getDate()}`;
}

/* ================= Aggregates ================= */
function secondsSince(fromTs) {
  return sessions.reduce((acc, s) => acc + (s.start >= fromTs ? s.dur : 0), 0);
}
function liveWorkSec() {
  // time of the current, not yet logged work phase
  if (timer.phase !== 'work' || !timer.startedAt) return 0;
  return Math.max(0, Math.floor((timer.total - currentRemaining()) / 1000));
}
// like a logged session, the running one counts in the day it was started
const liveSince = from => (timer.startedAt && timer.startedAt < from ? 0 : liveWorkSec());
function todaySec() {
  const from = dayBegin(workDay());
  return secondsSince(from) + liveSince(from);
}

/* ---------- "Finish the day" ---------- */
// The day the button closes: the current one, or yesterday's when the work has gone on without a
// long pause since before the new day's hour (you stayed up past 05:00)
function dayToClose(now = Date.now()) {
  const d0 = workDay(now), from = dayBegin(d0), prev = addDays(d0, -1);
  if (now - d0 >= DAY_END_MAX || (settings.dayEnds || {})[dayKey(prev)]) return d0;
  let at = liveWorkSec() && timer.startedAt ? timer.startedAt : now;
  for (const s of [...sessions].sort((a, b) => b.end - a.end)) {
    if (s.start > now) continue;
    if (at < from || s.end < at - 90 * 60000) break;
    at = Math.min(at, s.start);
  }
  return at < from ? prev : d0;
}
// What the day line shows: the day going on, and the one just finished while nothing new was started
function dayStatus(now = Date.now()) {
  const d0 = workDay(now), ends = settings.dayEnds || {};
  for (const d of [d0, addDays(d0, -1)]) {
    const at = Number(ends[dayKey(d)]) || 0;
    if (at && now - at < DAY_END_MAX && !liveWorkSec() && !sessions.some(s => s.start >= at)) return { d0, closed: d, at };
  }
  return { d0, closed: 0, at: 0 };
}
function renderDayLine() {
  const st = dayStatus(), night = startOfDay() !== st.d0;
  const show = !!st.closed || liveWorkSec() > 0 || todaySec() >= 60;
  const set = (el, txt) => { if (el.textContent !== txt) el.textContent = txt; };
  $$('.day-end').forEach(b => {
    b.hidden = !show;
    b.classList.toggle('done', !!st.closed);
    set(b.querySelector('span'), st.closed ? t('dayReopen') : t('dayEnd'));
  });
  set($('#dayNow'), st.closed ? t('dayDone')(dayLong(st.closed), hm(st.at))
    : night ? t('dayNight')(dayLong(st.d0), `${pad(settings.dayStart)}:00`) : CLASSIC ? t('dayNow')(dayLong(st.d0)) : dayLong(st.d0));
}
function afterDayChange() {
  persistNow();
  render();
  renderApps();
  if (view === 'projects') renderProjects();
}
async function finishDay() {
  const st = dayStatus();
  if (st.closed) { reopenDay(st.closed); return; }
  const running = () => (timer.phase === 'work' && timer.startedAt) || (series && !seriesPos.startsWith('wait')) || timer.running;
  const day = dayToClose(), from = dayBegin(day);
  const live = liveWorkSec() >= MIN_SAVE_SEC ? liveWorkSec() : 0; // shorter work is not kept, as with Stop
  const text = [t('dayEndText')(dayLong(day), fmtDur(secondsSince(from) + live))];
  if (running()) text.push(t('dayEndRun'));
  if (!(await confirmModal(t('dayEndQ'), text.join('\n'), t('dayEnd'), { safe: true }))) return;
  if (running()) {
    if (series) stopSeries();
    else {
      api.closeAlert();
      if (liveWorkSec() >= MIN_SAVE_SEC) logWork(false);
      setPhase('work');
    }
  }
  settings.dayEnds = { ...settings.dayEnds, [dayKey(day)]: Date.now() };
  afterDayChange();
  const total = sessions.reduce((n, s) => n + (workDay(s.start) === day ? s.dur : 0), 0);
  toast(t('dayEnded')(dayLong(day), fmtDur(total)), t('undo'), () => reopenDay(day));
}
function reopenDay(day, quiet) {
  const ends = { ...settings.dayEnds };
  delete ends[dayKey(day)];
  settings.dayEnds = ends;
  if (quiet) return;
  afterDayChange();
  toast(t('dayReopened'));
}
// Work started again on the date of a day already finished (finished at 20:00, back at 22:00): it goes on
function resumeDay() {
  if ((settings.dayEnds || {})[workKey(Date.now())]) reopenDay(workDay(), true);
}
function completedToday() {
  const from = dayBegin(workDay());
  return sessions.filter(s => s.start >= from && s.full).length;
}

/* ================= Sound ================= */
let audioCtx = null;
function chime(kind) {
  if (!settings.sound) return;
  try {
    audioCtx = audioCtx || new AudioContext();
    const now = audioCtx.currentTime;
    const notes = kind === 'work' ? [659.25, 880, 1318.5] : [880, 659.25, 523.25];
    notes.forEach((f, i) => {
      const o = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      o.type = 'sine';
      o.frequency.value = f;
      const t0 = now + i * 0.18;
      g.gain.setValueAtTime(0, t0);
      g.gain.linearRampToValueAtTime(0.18, t0 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.1);
      o.connect(g).connect(audioCtx.destination);
      o.start(t0);
      o.stop(t0 + 1.2);
    });
  } catch {}
}

/* ================= Timer logic ================= */
const phaseMinutes = p => (p === 'work' ? settings.work : settings.brk);
function currentRemaining() {
  return timer.running ? Math.max(0, timer.endAt - Date.now()) : timer.remaining;
}
const isUntouched = () => !timer.running && timer.remaining === timer.total;

function setPhase(phase) {
  timer.phase = phase;
  timer.total = phaseMinutes(phase) * 60000;
  timer.remaining = timer.total;
  timer.running = false;
  timer.startedAt = 0;
  if (api.schedule) api.schedule(0);
}

function start() {
  if (timer.running) return;
  resumeDay();
  if (series) {
    const now = Date.now();
    if (series.pausedAt) { series.start += now - series.pausedAt; series.pausedAt = 0; }
    else if (seriesPos.startsWith('wait')) series.start = now; // start the planned series right away
    api.closeAlert();
    seriesPos = '';
    applySeries(true);
    persist();
    render();
    return;
  }
  if (timer.phase === 'work' && !timer.startedAt) timer.startedAt = Date.now();
  timer.endAt = Date.now() + timer.remaining;
  timer.running = true;
  api.schedule(timer.remaining);
  api.closeAlert();
  if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
  render();
}
function pause() {
  if (!timer.running) return;
  if (series) {
    if (series.count > 0) return; // a set number of sessions runs through without a pause
    // an endless run pauses: the whole schedule waits
    series.pausedAt = Date.now();
    seriesPos = '';
    applySeries(true);
    persist();
    render();
    return;
  }
  timer.remaining = Math.max(0, timer.endAt - Date.now());
  timer.running = false;
  api.schedule(0);
  render();
}
// "Finish working?": the work in progress is kept from 10 minutes on
function askEndSeries() {
  const done = timer.phase === 'work' && timer.startedAt ? Math.floor((timer.total - currentRemaining()) / 1000) : 0;
  confirmModal(t('endStopQ'), t('stopSeriesText2')(done >= MIN_SAVE_SEC ? fmtDur(done) : ''), t('endStop'), { cancel: t('stopKeep'), keepFirst: true })
    .then(ok => { if (ok) stopSeries(); });
}
const toggle = () => {
  // From an untouched timer: endless (0), more than one session or a start time means a series
  // the simple mode is a plain pomodoro: work and break by turns until you stop (an endless run)
  const cnt = settings.simple ? 0 : settings.seriesCount;
  if (!series && !timer.running && isUntouched() && timer.phase === 'work' && (!(cnt > 0) || cnt > 1 || seriesStartAt)) {
    startSeries(cnt > 0 ? cnt : 0, seriesStartAt);
    return;
  }
  if (series && series.pausedAt) { start(); return; } // a pause saved by 2.9 resumes
  if (series && !seriesPos.startsWith('wait') && series.count > 0) { askEndSeries(); return; } // a counted series: the big key finishes
  if (series && !seriesPos.startsWith('wait')) { pause(); return; } // an endless run: the big key pauses, ■ stops
  if (timer.running) pause(); else start();
};

function logWork(full, sync) {
  const elapsedMs = timer.total - currentRemaining();
  const dur = Math.round(elapsedMs / 1000);
  if (!full && dur < 60) return; // ignore accidental starts
  sessions.push({
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    start: timer.startedAt || (Date.now() - elapsedMs),
    end: timer.running ? Math.min(Date.now(), timer.endAt) : Date.now(),
    dur,
    label: $('#label').value.trim(),
    full: !!full,
    ...(series && series.id ? { series: series.id } : {}),
  });
  if (sync) api.saveSync(snapshot());
  else persistNow();
  updateDatalist();
  renderLabelMeta();
}

// One session on its own ends with no break after it: it is logged and the timer
// goes back to the start. Breaks exist only between the sessions of a series.
function complete() {
  const finished = timer.phase;
  if (finished === 'work') {
    logWork(true);
    celebrate(timer.total);
    alertPhaseEnd('work');
    setPhase('work');
    render();
    return;
  }
  setPhase('work');
  alertPhaseEnd(finished);
  render();
}

// Stop by hand, Forest style: it is allowed, but the dialog leans towards keeping on.
// From 10 minutes on the work done is saved; a shorter one is dropped.
async function stopEarly() {
  if (!(timer.phase === 'work' && timer.startedAt)) { reset(); return; }
  const done = Math.floor((timer.total - currentRemaining()) / 1000);
  const keep = done >= MIN_SAVE_SEC;
  const text = keep ? t('stopText')(fmtDur(done), fmtDur(Math.ceil(currentRemaining() / 1000))) : t('stopTextShort');
  const ok = await confirmModal(t('stopQ'), text, t('stopAnyway'), { cancel: t('stopKeep'), keepFirst: true });
  if (!ok) return;
  api.closeAlert();
  if (keep) logWork(false);
  setPhase('work');
  persist();
  render();
}

let alertIsTest = false;
let brkMinNow = 0; // minutes of the break that just began (a long one is longer than settings.brk)
function alertTexts(finished, test, forceAuto) {
  const workMin = series ? Math.round(series.work / 60000) : settings.work; // a run has its own length
  if (finished === 'work' && !test && !forceAuto && !series) {
    return { next: 'break', auto: true, single: true, title: t('singleDoneTitle'), body: t('singleDoneBody')(settings.work), goLabel: '', okLabel: t('gotIt') };
  }
  const next = finished === 'work' ? 'break' : 'work';
  const auto = test ? false : (forceAuto || settings.autoStart);
  return {
    next, auto,
    title: test ? t('testTitle') : (next === 'break' ? t('nBreakTitle') : t('nWorkTitle')),
    body: auto
      ? (next === 'break' ? t('aBreakAuto')(brkMinNow || settings.brk) : t('aWorkAuto')(workMin))
      : (next === 'break' ? t('aBreakBody')(settings.work, brkMinNow || settings.brk) : t('aWorkBody')(settings.work)),
    goLabel: next === 'break' ? t('goBreak') : t('goWork'),
    okLabel: auto ? t('gotIt') : t('later'),
  };
}
function alertPhaseEnd(finished, test, forceAuto) {
  alertIsTest = !!test;
  const { next, auto, title, body, goLabel, okLabel, single } = alertTexts(finished, test, forceAuto);
  if (settings.popup || test) {
    api.showAlert({
      next, title, body, goLabel, okLabel,
      hideGo: auto,
      test: !!test,
      sound: settings.sound,
      repeatSec: 15,
      theme: effectiveTheme(),
      lang: settings.lang,
    });
  } else {
    chime(next);
    if (settings.notify) {
      api.notify(title, single ? body : next === 'break' ? t('nBreakBody')(brkMinNow || settings.brk) : t('nWorkBody')(series ? Math.round(series.work / 60000) : settings.work));
    }
  }
}

let testTimer = null;
function runTest() {
  if (testTimer) return;
  api.closeAlert();
  toast(t('testToast'));
  let n = 5;
  const btn = $('#btnTest');
  btn.textContent = t('testIn')(n);
  btn.disabled = true;
  testTimer = setInterval(() => {
    n -= 1;
    if (n > 0) { btn.textContent = t('testIn')(n); return; }
    clearInterval(testTimer);
    testTimer = null;
    btn.textContent = t('test');
    btn.disabled = false;
    alertPhaseEnd('work', true);
  }, 1000);
}

let lastTray = '';
function syncTray() {
  const rem = currentRemaining();
  const touched = !isUntouched();
  const phase = timer.phase === 'work' ? t('work') : t('break');
  const tooltip = touched ? `${t('appName')} — ${fmtClock(rem)} · ${phase}` : `${t('appName')} — ${phase} ${fmtClock(rem)}`;
  const state = {
    running: timer.running,
    tooltip,
    labels: { open: t('trayOpen'), start: touched ? t('resume') : t('start'), pause: t('pause'), test: t('trayTest'), quit: t('trayQuit') },
  };
  const key = JSON.stringify(state);
  if (key !== lastTray) { lastTray = key; api.updateTray(state); }
}

function skip() {
  api.closeAlert();
  if (series) {
    const now = Date.now(), at = series.pausedAt || now, p = seriesAt(series, at);
    if (p.waiting) series.start = now;
    else {
      if (p.phase === 'work' && timer.startedAt) { logWork(false); series.logged = p.idx + 1; }
      series.start -= p.end - at; // the next phase begins now
      if (series.pausedAt) series.pausedAt = now;
    }
    seriesPos = '';
    applySeries(true);
    persist();
    render();
    return;
  }
  if (timer.phase === 'work') { stopEarly(); return; } // a single session has nothing to skip to
  setPhase('work');
  render();
}

function reset() {
  api.closeAlert();
  if (series) { stopSeries(); return; }
  if (timer.phase === 'work' && timer.startedAt && (timer.total - currentRemaining()) / 1000 >= MIN_SAVE_SEC) logWork(false);
  setPhase(timer.phase);
  render();
}

/* ================= Series =================
   A run of N work sessions with breaks between them, from a chosen start time (or now).
   It is a schedule, not a chain of events: work k runs from start + k*(work+brk) for `work`
   ms, then its break. So any device, at any moment — even after being closed for an hour —
   knows exactly where the series is, logs the sessions that passed, and carries on.
   Pause moves the whole schedule later; skip moves it earlier. No break after the last one. */
let series = null; // {start, count, work, brk, logged, pausedAt}
let seriesPos = '';
let seriesStartAt = 0; // start time picked in the setup (0 = now)

// a series of N sessions, or (count 0) an endless run: work and break by turns until stopped
const validSeries = s => !!s && typeof s === 'object' && s.work > 0 && Number(s.count) >= 0;
const isEndless = () => !!series && !(series.count > 0);
// Long break: every `every`-th break lasts `lbrk` instead of `brk` (0 = no long breaks), like a
// classic pomodoro (25-5, 25-5, 25-5, 25-15). The schedule stays pure arithmetic, so any device
// still knows where a series is. The same maths is in Host.java.
// the long break as set now (both 0 when it is off)
const longOf = () => (settings.longOn && settings.longBrk > 0 ? { every: settings.longEvery, lbrk: settings.longBrk * 60000 } : { every: 0, lbrk: 0 });
const seriesLong = s => (s.every > 1 && s.lbrk > 0 ? { n: s.every, L: s.lbrk } : null);
function seriesWorkStart(s, k) {
  const lg = seriesLong(s), c = s.work + s.brk;
  if (!lg) return s.start + k * c;
  const block = lg.n * s.work + (lg.n - 1) * s.brk + lg.L;
  return s.start + Math.floor(k / lg.n) * block + (k % lg.n) * c;
}
const seriesBreakLen = (s, k) => { const lg = seriesLong(s); return lg && k % lg.n === lg.n - 1 ? lg.L : s.brk; };
function seriesAt(s, at) {
  if (at < s.start) return { waiting: true, idx: 0, phase: 'work', start: s.start, end: s.start + s.work };
  const lg = seriesLong(s), c = s.work + s.brk;
  let k;
  if (!lg) k = Math.floor((at - s.start) / c);
  else {
    const block = lg.n * s.work + (lg.n - 1) * s.brk + lg.L;
    const b = Math.floor((at - s.start) / block), rem = at - s.start - b * block;
    k = b * lg.n + Math.min(lg.n - 1, Math.floor(rem / c));
  }
  const base = seriesWorkStart(s, k), within = at - base;
  if (s.count > 0 && (k >= s.count || (k === s.count - 1 && within >= s.work))) return { done: true, idx: s.count }; // count 0: endless
  const bl = seriesBreakLen(s, k);
  return within < s.work
    ? { idx: k, phase: 'work', start: base, end: base + s.work }
    : { idx: k, phase: 'break', start: base + s.work, end: base + s.work + bl, long: bl !== s.brk };
}
const seriesWorksDone = (s, at) => {
  const p = seriesAt(s, at);
  return p.done ? s.count : p.waiting ? 0 : p.idx + (p.phase === 'break' ? 1 : 0);
};

// Brings the timer in line with the schedule; logs work sessions that ended meanwhile.
// Returns true when the phase changed since the last call.
let begunElsewhere = 0; // a run somebody just started on another device: a clock a second behind must not announce it here
function applySeries(quiet) {
  const s = series;
  if (!s) return false;
  const now = Date.now(), at = s.pausedAt || now;
  const finished = seriesWorksDone(s, at);
  const label = s.label || $('#label').value.trim(); // the series' own task name, the same on every device
  let logged = false;
  for (let w = s.logged; w < finished; w++) {
    const start = seriesWorkStart(s, w);
    const one = { start, end: start + s.work, dur: Math.round(s.work / 1000), label, full: true, ...(s.id ? { series: s.id } : {}) };
    if (!sessions.some(x => sessionKey(x) === sessionKey(one))) { sessions.push({ id: newId(), ...one }); logged = true; }
  }
  if (finished > s.logged) { s.logged = finished; if (logged) { persistNow(); renderLabelMeta(); } }
  const p = seriesAt(s, at);
  const key = p.done ? 'done' : `${p.waiting ? 'wait' : p.phase}${p.idx}`;
  const changed = key !== seriesPos;
  const prev = seriesPos;
  seriesPos = key;
  if (p.done) {
    series = null;
    seriesPos = '';
    setPhase('work');
    persist();
    // only a boundary that just happened rings here; older ones already rang (phone host) or are stale
    const lastEnd = seriesWorkStart(s, s.count - 1) + s.work;
    if (!quiet && prev && now - lastEnd < 4000) alertSeriesDone();
    render();
    return true;
  }
  timer.phase = p.phase;
  timer.total = p.phase === 'work' ? s.work : p.end - p.start; // a long break is longer
  timer.startedAt = p.phase === 'work' && !p.waiting ? p.start : 0;
  timer.running = !p.waiting && !s.pausedAt;
  timer.endAt = timer.running ? p.end : 0;
  timer.remaining = p.waiting ? timer.total : Math.max(0, p.end - at);
  if (changed && !quiet && prev && now - p.start < 4000 && p.start !== begunElsewhere) {
    // a new phase began while we watched: the same alert as a normal phase end, already running
    if (p.phase === 'break') celebrate(s.work);
    brkMinNow = p.phase === 'break' ? Math.round((p.end - p.start) / 60000) : 0; // a long break says how long it is
    alertPhaseEnd(p.phase === 'work' ? 'break' : 'work', false, true);
  }
  if (changed) api.schedule(timer.running ? Math.max(0, p.end - now) : p.waiting ? Math.max(0, p.start - now) : 0);
  return changed;
}

function startSeries(count, at) {
  const now = Date.now();
  resumeDay();
  series = {
    id: newId(), start: at && at > now ? at : now, count,
    work: settings.work * 60000, brk: settings.brk * 60000, ...longOf(), logged: 0, pausedAt: 0,
    label: $('#label').value.trim(),
  };
  seriesPos = '';
  seriesStartAt = 0;
  api.closeAlert();
  applySeries(true);
  persist();
  render();
}
function stopSeries() {
  if (!series) return;
  const s = series;
  // the work in progress is kept from 10 minutes on (still part of the series)
  if (timer.phase === 'work' && timer.startedAt && (timer.total - currentRemaining()) / 1000 >= MIN_SAVE_SEC) logWork(false);
  series = null;
  seriesPos = '';
  setPhase('work');
  persist();
  render();
  void s;
}
function alertSeriesDone() {
  api.showAlert({
    next: 'break', title: t('seriesDoneTitle'), body: t('seriesDoneBody'),
    goLabel: '', okLabel: t('gotIt'), hideGo: true, sound: settings.sound, repeatSec: 15,
    theme: effectiveTheme(), lang: settings.lang,
  });
}
// "In 12 min · 14:00" for a series that has not started yet
function seriesWaitText() {
  if (!series || !seriesPos.startsWith('wait')) return '';
  const left = Math.max(0, series.start - Date.now());
  return t('seriesStartsIn')(fmtClock(left), hm(series.start));
}

// Light on resources: while the window is hidden in the tray only the title, tray tooltip and
// taskbar progress update, once a second; a paused timer redraws once a second too.
let winVisible = true;
let tickN = 0;
let lastTick = 0;
let focusTickAt = 0;
function tick() {
  planTick();
  if (Date.now() - focusTickAt >= 1000) { focusTickAt = Date.now(); focusTick(); }
  if (series && !(tickN++ % 8)) maybeAskTask(); // about every 2 s: a planned run without a task asks once
  if (series) applySeries();
  if (timer.running && Date.now() >= timer.endAt) {
    timer.remaining = 0;
    complete();
    return;
  }
  const now = Date.now();
  if (winVisible && timer.running) renderTimer();
  else if (now - lastTick >= 1000) {
    lastTick = now;
    if (winVisible) renderTimer(); else renderOuter();
  }
}

/* ================= Rendering ================= */
let lastTitle = '';
let lastProg = '';
let lastStatus = '';
const TIMER_KEYS = ['phase', 'total', 'remaining', 'running', 'endAt', 'startedAt'];
let lastHostState = '';
function syncHost() {
  if (!api.timerState) return;
  const a = alertTexts(timer.phase);
  const state = {
    phase: timer.phase, total: timer.total, running: timer.running,
    remaining: timer.running ? 0 : timer.remaining, endAt: timer.running ? timer.endAt : 0,
    startedAt: timer.startedAt,
    label: $('#label').value.trim(),
    sound: settings.sound, popup: settings.popup,
    series,
    plan: hostPlan(), // the phone arms an alarm for the next planned start
    text: {
      phase: timer.phase === 'work' ? t('work') : t('break'), paused: t('paused'),
      pause: t('pause'), resume: t('resume'), reset: t('reset'),
      doneTitle: a.title, doneBody: a.body, go: a.auto ? '' : a.goLabel, ok: a.okLabel,
      // texts the host uses when it moves a series on by itself
      toBreakTitle: t('nBreakTitle'), toBreakBody: t('aBreakAuto')(settings.brk),
      toWorkTitle: t('nWorkTitle'), toWorkBody: t('aWorkAuto')(settings.work),
      seriesDoneTitle: t('seriesDoneTitle'), seriesDoneBody: t('seriesDoneBody'), gotIt: t('gotIt'), waitTitle: t('seriesWaitTitle'),
      work: t('work'), brk: t('break'),
    },
  };
  const key = JSON.stringify(state);
  if (key !== lastHostState) { lastHostState = key; api.timerState(state); }
}
function applyHostTimer(s) {
  if (!s || (s.phase !== 'work' && s.phase !== 'break') || !(s.total > 0)) return false;
  if (unattended(s.series)) return false;
  if (validSeries(s.series)) { series = { logged: 0, pausedAt: 0, ...(series || {}), ...s.series }; seriesPos = ''; applySeries(true); return true; }
  if (series && !s.series) { series = null; seriesPos = ''; }
  TIMER_KEYS.forEach(k => { if (k in s) timer[k] = s[k]; });
  timer.running = !!timer.running;
  if (!timer.running && !(timer.remaining >= 0)) timer.remaining = timer.total;
  return true;
}

let lastSavedTimer = '';
function renderOuter() {
  syncHost();
  syncTimer();
  // keep the running timer on disk too, so quitting or updating the app does not stop it
  const tk = `${timer.phase}|${timer.total}|${timer.running}|${timer.running ? timer.endAt : timer.remaining}|${timer.startedAt}`;
  if (tk !== lastSavedTimer) { if (lastSavedTimer) persist(); lastSavedTimer = tk; }
  const rem = currentRemaining();
  const isWork = timer.phase === 'work';
  const touched = !isUntouched();
  const ratio = timer.total ? 1 - rem / timer.total : 0;
  const title = touched ? `${fmtClock(rem)} · ${isWork ? t('work') : t('break')} — ${t('appName')}` : t('appName');
  if (title !== lastTitle) { api.title(title); lastTitle = title; }
  const prog = touched ? Math.min(1, Math.max(0.001, ratio)).toFixed(3) : '-1';
  const progKey = `${prog}|${touched && !timer.running}`;
  if (progKey !== lastProg) { lastProg = progKey; api.progress(Number(prog), touched && !timer.running); }
  syncTray();
}

function renderTimer() {
  const rem = currentRemaining();
  const isWork = timer.phase === 'work';
  const touched = !isUntouched();

  if (CLASSIC) $('#time').textContent = fmtClock(rem); else MO.clock(fmtClock(rem), timer.running);
  $('#time').classList.toggle('paused', touched && !timer.running);

  const tag = $('#phaseTag');
  const longNow = !isWork && !!series && !seriesPos.startsWith('wait') && !!seriesAt(series, series.pausedAt || Date.now()).long;
  tag.textContent = isWork ? t('work') : longNow ? t('longBreakL') : t('break');
  tag.classList.toggle('break', !isWork);

  const endless = isEndless(), run0 = !!series && !seriesPos.startsWith('wait');
  let info = series
    ? (seriesPos.startsWith('wait') ? seriesWaitText()
      : endless ? t('session')(seriesAt(series, series.pausedAt || Date.now()).idx + 1)
      : t('seriesOf')(Math.min(series.count, seriesAt(series, series.pausedAt || Date.now()).idx + 1), series.count))
    : t('session')(completedToday() + (isWork ? 1 : 0));
  if (touched && !timer.running) info += ` · ${t('paused')}`;
  $('#cycleInfo').textContent = info;

  const ratio = timer.total ? 1 - rem / timer.total : 0;
  const fill = $('#barFill');
  fill.style.width = `${(ratio * 100).toFixed(2)}%`;
  fill.classList.toggle('break', !isWork);
  const ring = $('#ringFill');
  ring.style.strokeDashoffset = String(289.03 * (1 - ratio));
  ring.classList.toggle('break', !isWork);
  ring.classList.toggle('empty', ratio <= 0);
  if (!CLASSIC) {
    // this session at a glance: how much of it is done, which one it is, minutes on the right
    const waits = !!series && seriesPos.startsWith('wait'), tot = Math.round(timer.total / 60000);
    MO.fill(touched || series ? Math.min(1, Math.max(0, ratio)) : 0);
    $('#prog').classList.toggle('break', !isWork);
    $('#prog').setAttribute('aria-valuenow', Math.round(ratio * 100));
    const l = isWork || waits ? info : `${tag.textContent}${touched && !timer.running ? ` · ${t('paused')}` : ''}`, r = waits ? '' : t('ofMin')(Math.floor(ratio * tot + 1e-6), tot);
    if ($('#progL').textContent !== l) $('#progL').textContent = l;
    if ($('#progR').textContent !== r) $('#progR').textContent = r;
    const nt = touched || run0 ? fmtClock(rem) : '';
    if ($('#navTime').textContent !== nt) $('#navTime').textContent = nt;
  }
  $('#time').classList.toggle('long', $('#time').textContent.length > 5);
  $('#face').classList.toggle('break', !isWork);
  $('#face').classList.toggle('running', timer.running);

  const btn = $('#btnStart');
  // an endless run behaves like a plain timer on the keys: pause / resume, ■ to finish
  const run = !!series && !seriesPos.startsWith('wait'); // every running series pauses like a plain timer (2.19)
  // a series with a set number of sessions does not pause: its big key finishes it (an endless run still pauses)
  const seriesOn = run && series.count > 0 && !series.pausedAt;
  const btnText = seriesOn ? t('endStop') : timer.running ? t('pause') : (touched || run ? t('resume') : t('start'));
  // Single session: stop (left) only once it has started, skip only for a leftover break.
  // In a series: no skip, no stop key; while it waits for its start time, the left key cancels it.
  // Endless: ■ always, skip during a break.
  const idleNow = !series && isUntouched() && timer.phase === 'work';
  $('#btnSkip').hidden = run ? timer.phase !== 'break' : (!!series || timer.phase !== 'break');
  $('#btnReset').hidden = seriesOn ? true : run ? false : (!series && !(timer.phase === 'work' && touched));
  if (!CLASSIC) { $('#btnSkip').disabled = $('#btnSkip').hidden; $('#btnReset').disabled = $('#btnReset').hidden; } // shown pale, not pressable
  $('#btnReset').title = run ? t('endStop') : series ? t('reset') : t('stopHint');
  if (CLASSIC) {
    // phone: a triangle that flows into two bars, or into a stop square
    // and the word next to it, as on the PC: one key, one look
    if (!btn.dataset.ico) { btn.dataset.ico = '1'; btn.innerHTML = PLAY_PAUSE_SVG + '<span class="bs-l"></span>'; }
    btn.classList.toggle('is-running', timer.running && !seriesOn);
    btn.classList.toggle('is-stop', seriesOn);
    const bl = btn.querySelector('.bs-l');
    if (bl && bl.textContent !== btnText) bl.textContent = btnText;
    btn.setAttribute('aria-label', btnText);
  } else {
    // PC: the yolk is the sign, the word is its name
    MO.setSign(seriesOn ? 'stop' : timer.running ? 'pause' : 'play');
    if (btn.title !== btnText) { btn.title = btnText; btn.setAttribute('aria-label', btnText); }
  }
  btn.classList.toggle('secondary', timer.running);

  const goalH = settings.goal;
  const tSec = todaySec();
  $('#todayVal').textContent = goalH > 0 ? `${fmtDur(tSec)} / ${fmtHours(goalH)}` : fmtDur(tSec);
  if (CLASSIC) $('#faceToday').textContent = series ? info : $('#todayVal').textContent;
  // idle (nothing started): the phone shows the setup wheels instead of the ring
  const idle = !series && isUntouched() && timer.phase === 'work';
  const wasIdle = $('#view-timer').classList.contains('idle');
  $('#view-timer').classList.toggle('idle', idle);
  if (CLASSIC && wasIdle !== idle && lastTick) kick(idle ? $('.dials') : $('#face'), 'appear');
  $('#view-timer').classList.toggle('in-series', !!series);
  $('#view-timer').classList.toggle('no-brk', !series && !settings.simple && settings.seriesCount === 1);
  renderWhen();
  renderSimpleDay();
  renderChips();

  // Running time in the title bar while another tab is open
  const status = touched && view !== 'timer' ? `${isWork ? 'w' : 'b'}${timer.running ? '' : 'p'}|${fmtClock(rem)}` : '';
  if (status !== lastStatus) {
    lastStatus = status;
    const el = $('#tbStatus');
    el.hidden = !status;
    if (status) {
      el.textContent = fmtClock(rem);
      el.className = `brand-status${isWork ? '' : ' break'}${timer.running ? '' : ' paused'}`;
    }
  }
  renderOuter();
}


/* ---------- PC timer page: the settings of a run behind one button ----------
   "25 / 5 min"; it opens a small card with work, break, sessions and a later start.
   Shown only before a run starts. */
function renderChips() {
  const box = $('#tChips');
  if (!box || CLASSIC) return;
  const hasBrk = !!settings.simple || settings.seriesCount !== 1; // one session has no break
  const n = settings.simple ? null : nextPlan();
  const cnt = settings.simple ? 0 : settings.seriesCount;
  const txt = !hasBrk ? fmtMinutes(settings.work) : settings.work + ' / ' + settings.brk;
  box.title = !hasBrk ? '' : cnt > 1 ? t('planIdle')(cnt, settings.work, settings.brk) : t('planEnd')(settings.work, settings.brk);
  const chip = box.querySelector('.tchip'), s = chip.querySelector('span');
  if (s.textContent !== txt) s.textContent = txt;
  chip.classList.toggle('set', !!n);
  if (!chipKey) return;
  const r = $('#chipPop [data-r="brk"]');
  if (r) r.hidden = !hasBrk;
  const w = $('#chipPop .cp-when');
  if (w) w.textContent = n ? (startOfDay(n.at) === startOfDay() ? hm(n.at) : `${hm(n.at)} +1`) : t('startAt');
}
let chipKey = '';
function openChip(btn) {
  const pop = $('#chipPop');
  if (chipKey) { closeChip(); return; }
  chipKey = btn.dataset.chip;
  const row = (key, name) => `<div class="cp-row" data-r="${key}"><span>${esc(name)}</span><div class="stepper" data-key="${key}"></div></div>`;
  pop.innerHTML = row('work', t('work')) + row('brk', t('break'))
    + (settings.simple ? '' : row('seriesCount', t('seriesCountL')) + `<div class="cp-row"><span>${esc(t('seriesStart'))}</span><button class="ghost cp-when" type="button"></button></div>`);
  pop.hidden = false;
  renderSteppers();
  renderChips();
  const later = pop.querySelector('.cp-when');
  if (later) later.addEventListener('click', () => { closeChip(); quickStart(btn); });
  const r = btn.getBoundingClientRect(), w = pop.offsetWidth, h = pop.offsetHeight;
  pop.style.left = `${Math.min(Math.max(10, r.left + r.width / 2 - w / 2), innerWidth - w - 10)}px`;
  pop.style.top = `${Math.max(10, Math.min(r.bottom + 6, innerHeight - h - 10))}px`;
  btn.classList.add('open');
}
function closeChip() {
  chipKey = '';
  $('#chipPop').hidden = true;
  $$('#tChips .tchip').forEach(b => b.classList.remove('open'));
}
function bindChips() {
  if (CLASSIC) return;
  // the task and the lengths share one row on the computer
  const line = document.createElement('div'), lw = $('.label-wrap'), inner = document.createElement('div');
  line.className = 'tline';
  inner.className = 'lw-in';
  lw.before(line);
  inner.append($('#label'), $('#labelChev'));
  lw.prepend(inner);
  line.append(lw);
  $('#under').append($('#tChips'));
  if ($('#labelMeta')) line.after($('#labelMeta'));
  $('#tChips').addEventListener('click', e => { const b = e.target.closest('.tchip'); if (b) openChip(b); });
  document.addEventListener('mousedown', e => { if (chipKey && !e.target.closest('#chipPop') && !e.target.closest('.tchip')) closeChip(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && chipKey) closeChip(); });
  addEventListener('resize', () => { if (chipKey) closeChip(); });
}
function renderSteppers() {
  if (CLASSIC) renderDials();
  $$('.stepper[data-key]').forEach(el => {
    const key = el.dataset.key;
    const lim = LIMITS[key];
    const v = settings[key];
    const cnt = key === 'seriesCount', endless = cnt && !(v > 0);
    const label = key === 'goal' || key === 'goalWeek' ? fmtHours(v) : cnt ? (endless ? t('endless') : t('seriesN')(v))
      : key === 'longEvery' ? t('everyN')(v) : key === 'zoom' ? `${Math.round(v * 100)}%` : key === 'dayStart' ? `${pad(v)}:00` : fmtMinutes(v);
    if (!el.firstChild) {
      // the number of sessions: − 2 + and a separate ∞ switch next to it (on = endless)
      el.innerHTML = '<button class="dec" aria-label="−">−</button><span class="val"></span><button class="inc" aria-label="+">+</button>'
        + (cnt ? `<button class="inf" title="${esc(t('endless'))}">∞</button>` : '');
      el.querySelector('.dec').addEventListener('click', () => changeSetting(key, -1));
      el.querySelector('.inc').addEventListener('click', () => changeSetting(key, +1));
      if (cnt) el.querySelector('.inf').addEventListener('click', () => setEndless(settings.seriesCount > 0));
    }
    const val = el.querySelector('.val');
    const prev = Number(el.dataset.v);
    el.dataset.v = v;
    val.textContent = label;
    if (!Number.isNaN(prev) && el.dataset.v !== '' && prev !== v && !cnt) roll(val, v > prev); // the number rolls to its new value
    el.classList.toggle('endless', endless);
    if (cnt) el.querySelector('.inf').classList.toggle('on', endless);
    el.querySelector('.dec').disabled = cnt ? (!endless && v <= 1) : v <= lim.min;
    el.querySelector('.inc').disabled = !endless && v >= lim.max;
  });
}

function renderControls() {
  $$('.toggle[data-key]').forEach(el => el.classList.toggle('on', !!settings[el.dataset.key]));
  if ($('#offerPrograms')?.open) renderAppOfferPrograms();
  $$('[data-long]').forEach(el => el.classList.toggle('off', !settings.longOn));
  $$('.seg[data-key]').forEach(seg => {
    seg.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.val === settings[seg.dataset.key]));
  });
  $$('#chartRange button').forEach(b => b.classList.toggle('on', Number(b.dataset.range) === chartRange));
  $$('#heatRange button').forEach(b => b.classList.toggle('on', Number(b.dataset.range) === settings.heatRange));
  $$('#chartMode button').forEach(b => b.classList.toggle('on', b.dataset.mode === settings.chartMode));
}

/* ---------- A small "i" next to a heading: the longer explanation lives there, not on the page ---------- */
function initInfo() {
  $$('[data-info]').forEach(h => {
    if (h.parentElement.classList.contains('head-i')) return;
    const w = document.createElement('div');
    w.className = 'head-i';
    h.parentNode.insertBefore(w, h);
    w.appendChild(h);
    w.insertAdjacentHTML('beforeend', `<button type="button" class="info-i" data-k="${h.dataset.info}" aria-label="i">i</button>`);
  });
  const tip = document.createElement('div');
  tip.className = 'info-tip';
  tip.hidden = true;
  document.body.appendChild(tip);
  let open = null;
  const close = () => { tip.hidden = true; if (open) open.classList.remove('on'); open = null; };
  document.addEventListener('click', e => {
    const b = e.target.closest('.info-i');
    if (!b) { if (open && !e.target.closest('.info-tip')) close(); return; }
    e.preventDefault();
    e.stopPropagation();
    if (open === b) { close(); return; }
    close();
    open = b;
    b.classList.add('on');
    tip.textContent = t(b.dataset.k);
    tip.hidden = false;
    const r = b.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight;
    tip.style.left = `${Math.min(Math.max(10, r.left + r.width / 2 - w / 2), innerWidth - w - 10)}px`;
    tip.style.top = `${r.bottom + h + 8 > innerHeight - 10 ? Math.max(10, r.top - h - 8) : r.bottom + 8}px`;
  }, true);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && open) close(); });
  addEventListener('resize', close);
  $('main').addEventListener('scroll', close, { passive: true });
}

/* ---------- "Just a timer": the same app, folded down to the essentials ----------
   Three tabs (timer, stats, settings); on the timer page the time, the key and the day at a glance
   (today towards the goal, the streak). Nothing is lost: everything comes back with the switch.
   One class on <html> hides the rest, so it costs nothing in memory. */
const SIMPLE_HIDDEN = ['projects', 'plan', 'focus'];
function applyMode() {
  document.documentElement.classList.toggle('simple', !!settings.simple);
  if (settings.simple && SIMPLE_HIDDEN.includes(view)) $('.tab[data-view="timer"]').click();
  fitTabs();
  if (CLASSIC && typeof setPager === 'function') setPager(false);
}
// First start of a new user: which way to use it (old users keep everything, without a question)
function maybeAskMode() {
  if (settings.modeAsked) return;
  settings.modeAsked = 1;
  persist();
  if (sessions.length) return;
  setTimeout(() => confirmModal(t('modeQ'), t('modeText'), t('modeSimple'), { safe: true, cancel: t('modeFull') })
    .then(ok => setValue('simple', !!ok)), 900);
}
// Someone in the simple mode who keeps coming back to the stats may want the rest: offer it once,
// only when it is a habit (8 visits on at least 3 different days of the last week), never at once
function nudgeFull() {
  if (!settings.simple || settings.nudged) return;
  const today = dayKey(Date.now()), weekAgo = dayKey(addDays(startOfDay(), -6));
  settings.simpleStats = (settings.simpleStats || 0) + 1;
  settings.statsDays = [...new Set([...(settings.statsDays || []).filter(d => d >= weekAgo), today])];
  persist();
  if (settings.simpleStats < 8 || settings.statsDays.length < 3) return;
  settings.nudged = 1;
  confirmModal(t('nudgeQ'), t('nudgeText'), t('nudgeYes'), { safe: true, cancel: t('nudgeNo') })
    .then(ok => { if (ok) setValue('simple', false); });
}
let streakKey = '', streakVal = 0;
function dayStreak() {
  const key = `${sessions.length}|${workKey(Date.now())}|${liveWorkSec() >= 60}`;
  if (key === streakKey) return streakVal;
  streakKey = key;
  const byDay = workByDay(), today0 = workDay();
  let n = 0;
  for (let ts = (byDay.get(dayKey(today0)) || 0) >= 60 ? today0 : addDays(today0, -1); (byDay.get(dayKey(ts)) || 0) >= 60; ts = addDays(ts, -1)) n++;
  streakVal = n;
  return n;
}
function renderSimpleDay() {
  const done = todaySec(), goal = settings.goal * 3600;
  const txt = goal > 0 ? t(CLASSIC ? 'sdGoal' : 'sdGoalDay')(fmtDur(done), fmtHours(settings.goal)) : t('sdToday')(fmtDur(done));
  if ($('#sdDone').textContent !== txt) $('#sdDone').textContent = txt;
  const st = ''; // no streak here: the day is enough (2.19.2)
  if ($('#sdStreak').textContent !== st) $('#sdStreak').textContent = st;
  $('#simpleDay').classList.toggle('no-goal', !(goal > 0));
  $('#sdFill').style.width = `${goal > 0 ? Math.min(100, (done / goal) * 100).toFixed(1) : 0}%`;
  renderDayLine();
  // the goal reached: once a day, a flash and a word (in either mode)
  const today = workKey(Date.now());
  if (goal > 0 && done >= goal && settings.goalHit !== today) {
    settings.goalHit = today;
    persist();
    kick($('#simpleDay'), 'win');
    toast(t('goalHit'));
    if (!CLASSIC) MO.bloom($('#simpleDay'), 260);
  }
}
// PC tab bar: six tabs must fit any window and language — tighter spacing first, then icons only
function fitTabs() {
  if (CLASSIC) return;
  const bar = $('.tabs');
  if (!bar) return;
  const steps = ['tight', 'tighter', 'icons'];
  bar.classList.remove(...steps);
  for (const s of steps) {
    if (bar.scrollWidth <= bar.clientWidth + 1) break;
    bar.classList.add(s);
  }
}
function applyI18n() {
  document.documentElement.lang = settings.lang;
  $$('[data-i18n]').forEach(el => {
    const v = t(el.dataset.i18n);
    if (el.dataset.i18n === 'hint') el.innerHTML = v; else el.textContent = v;
  });
  $$('[data-i18n-title]').forEach(el => { el.title = t(el.dataset.i18nTitle); });
  $$('[data-i18n-ph]').forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
  fitTabs();
}

function effectiveTheme() {
  return settings.theme === 'system' ? (systemDark ? 'dark' : 'light') : settings.theme;
}
function applyTheme() {
  document.documentElement.dataset.theme = effectiveTheme();
  applyAccent();
  api.theme(settings.theme);
}

function esc(s) {
  return s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function renderStats() {
  const today0 = workDay();
  const live = liveWorkSec();
  const since = n => { const from = dayBegin(addDays(today0, -n)); return secondsSince(from) + liveSince(from); };
  renderDayLine();
  if (CLASSIC) swapText($('#stToday'), fmtDur(since(0))); else setHTML($('#stToday'), fmtDur(since(0)).replace(/\d+/g, '<b>$&</b>'));
  swapText($('#stWeek'), fmtDur(since(6)));
  swapText($('#stMonth'), fmtDur(since(29)));

  // goal
  const goalSec = settings.goal * 3600;
  $('#goalBlock').style.display = goalSec > 0 ? '' : 'none';
  if (goalSec > 0) {
    const done = todaySec();
    const pct = Math.min(100, (done / goalSec) * 100);
    $('#goalFill').style.width = `${pct}%`;
    swapText($('#goalText'), `${fmtDur(done)} / ${fmtHours(settings.goal)} · ${Math.round((done / goalSec) * 100)}%`);
  }
  // the week's goal (from Monday): an uneven week still adds up
  const wkSec = (settings.goalWeek || 0) * 3600;
  $('#goalWeekBlock').style.display = wkSec > 0 ? '' : 'none';
  if (wkSec > 0) {
    const done = since((new Date(today0).getDay() + 6) % 7);
    $('#goalWeekFill').style.width = `${Math.min(100, (done / wkSec) * 100)}%`;
    swapText($('#goalWeekText'), `${fmtDur(done)} / ${fmtHours(settings.goalWeek)} · ${Math.round((done / wkSec) * 100)}%`);
  }

  const squares = settings.chartMode === 'squares', byTime = settings.chartMode === 'time';
  $('#chart').hidden = squares || byTime;
  $('#timeline').hidden = !byTime;
  $('#heat').hidden = !squares;
  $('#chartRange').hidden = squares;
  $('#heatRange').hidden = !squares;
  if (squares) renderHeat();
  else if (byTime) renderSessionsTimeline(today0);
  else renderBars(today0, goalSec, live);
  renderHistory();
}

/* ---------- Activity heatmap (GitHub-style squares) ---------- */
function addDays(ts, n) { const d = new Date(ts); d.setDate(d.getDate() + n); return d.getTime(); }

function workByDay() {
  const m = new Map();
  sessions.forEach(s => { const k = workKey(s.start); m.set(k, (m.get(k) || 0) + s.dur); });
  const live = liveWorkSec();
  if (live) { const k = workKey(timer.startedAt || Date.now()); m.set(k, (m.get(k) || 0) + live); }
  return m;
}

// 0 = no work (neutral, never red), 1..4 = more and more green.
function dayLevel(sec, maxSec) {
  if (sec < 60) return 0;
  const goal = settings.goal * 3600;
  const r = goal > 0 ? sec / goal : sec / Math.max(maxSec, 1);
  const steps = goal > 0 ? [0.25, 0.5, 1] : [0.25, 0.5, 0.75];
  return r < steps[0] ? 1 : r < steps[1] ? 2 : r < steps[2] ? 3 : 4;
}

function renderHeat() {
  const el = $('#heat');
  const weeks = settings.heatRange;
  const today0 = workDay();
  const dow = (new Date(today0).getDay() + 6) % 7; // Monday = 0
  const monday0 = addDays(today0, -dow);
  const byDay = workByDay();
  const maxSec = Math.max(0, ...byDay.values());

  // The squares always fill the width: columns are whole weeks (a multiple of 7, so weekdays line
  // up), as many as fit at a comfortable size. Rows go down in time, newest on top, so a longer
  // range only adds rows at the bottom and the page grows downwards.
  const gap = CLASSIC ? 3 : 4;
  const labelW = 0; // just squares: no weekday or month labels
  // width only decides how many weeks share a row; the columns themselves stretch to fit (a scrollbar
  // appearing later can never push the last one out)
  const avail = Math.max(140, (el.clientWidth || el.parentElement.clientWidth || 600) - labelW - 14);
  const perWeek = k => 7 * k;
  let k = Math.max(1, Math.floor((avail + gap) / (perWeek(1) * (15 + gap))));
  k = Math.min(k, Math.ceil(weeks / 2)); // keep at least two rows
  const cols = perWeek(k);
  const cell = (avail - (cols - 1) * gap) / cols;
  const rows = Math.ceil(weeks / k);

  const dayNames = t('daysMon');
  let head = '<span></span>';
  for (let c = 0; c < cols; c++) head += `<span>${c < 7 ? dayNames[c].slice(0, 2) : ''}</span>`;
  let cells = '';
  let activeDays = 0;
  let lastMonth = -1;
  // calendar order: oldest week first, so every row is full and only the last one (ending today) may be short
  const firstMonday = addDays(monday0, -(rows * k - 1) * 7);
  for (let r = 0; r < rows; r++) {
    const rowStart = addDays(firstMonday, r * k * 7);
    const m = new Date(rowStart).getMonth();
    void m;
    lastMonth = m;
    for (let c = 0; c < cols; c++) {
      const ts = addDays(rowStart, c);
      const pos = `grid-row:${r + 1};grid-column:${c + 1}`;
      if (ts > today0) break; // the days still to come are simply not drawn
      const sec = byDay.get(dayKey(ts)) || 0;
      if (sec >= 60) activeDays++;
      const lv = dayLevel(sec, maxSec);
      const tip = `${dayTitle(ts, today0)} · ${sec >= 60 ? fmtDur(sec) : t('noWork')}`;
      cells += `<i class="hc l${lv}${ts === today0 ? ' today' : ''}" data-tip="${esc(tip)}" style="${pos};--r:${r};--c:${c}"></i>`;
    }
  }

  // current streak of days with work (today may still be empty)
  let streak = 0;
  for (let ts = (byDay.get(dayKey(today0)) || 0) >= 60 ? today0 : addDays(today0, -1); (byDay.get(dayKey(ts)) || 0) >= 60; ts = addDays(ts, -1)) streak++;

  const legend = [0, 1, 2, 3, 4].map(l => `<i class="hc l${l}"></i>`).join('');
  const old = el.querySelector('.heat-wrap');
  const fromH = old ? old.getBoundingClientRect().height : 0;
  el.style.setProperty('--cols', cols);
  el.style.setProperty('--cell', `${cell.toFixed(2)}px`);
  el.style.setProperty('--gap', `${gap}px`);
  el.style.setProperty('--lw', `${labelW}px`);
  el.classList.remove('dense');
  el.innerHTML = `
    <div class="heat-wrap"><div class="heat-grid">${cells}</div></div>
    <div class="heat-foot">
      <span class="muted">${t('activeDays')(activeDays)}${streak > 1 ? ` · ${t('streak')(streak)}` : ''}</span>
      <span class="heat-legend">${t('less')}${legend}${t('more')}</span>
    </div>`;
  // a longer range opens downwards smoothly: one element changes height, new rows unfold in
  const wrap = el.querySelector('.heat-wrap');
  const toH = wrap.getBoundingClientRect().height; // the grid sizes itself (fluid columns)
  const sig = `${weeks}|${!!fromH}`;
  if (heatSig && sig !== heatSig && fromH) {
    wrap.style.height = `${fromH}px`;
    void wrap.offsetHeight;
    wrap.style.height = `${toH}px`;
    kick(el, 'unfold');
    clearTimeout(heatT);
    heatT = setTimeout(() => { el.classList.remove('unfold'); wrap.style.height = ''; }, 1200);
  }
  heatSig = sig;
}
let heatSig = '', heatT = null;

// one floating tooltip for all squares
function initHeatTip() {
  const tip = document.createElement('div');
  tip.className = 'heat-tip';
  document.body.appendChild(tip);
  $('#heat').addEventListener('mouseover', e => {
    const c = e.target.closest('[data-tip]');
    if (!c) { tip.classList.remove('show'); return; }
    tip.textContent = c.dataset.tip;
    const r = c.getBoundingClientRect();
    tip.classList.add('show');
    const w = tip.offsetWidth;
    tip.style.left = `${Math.min(Math.max(8, r.left + r.width / 2 - w / 2), window.innerWidth - w - 8)}px`;
    tip.style.top = `${r.top - tip.offsetHeight - 8}px`;
  });
  $('#heat').addEventListener('mouseleave', () => tip.classList.remove('show'));
}

function renderBars(today0, goalSec, live) {
  const days = [];
  for (let i = chartRange - 1; i >= 0; i--) {
    const d0 = new Date(today0); d0.setDate(d0.getDate() - i);
    days.push({ ts: d0.getTime(), key: dayKey(d0.getTime()), sec: 0 });
  }
  const byKey = Object.fromEntries(days.map(d => [d.key, d]));
  sessions.forEach(s => { const d = byKey[workKey(s.start)]; if (d) d.sec += s.dur; });
  if (live) { const d = byKey[workKey(timer.startedAt || Date.now())]; if (d) d.sec += live; }
  const maxSec = Math.max(goalSec, ...days.map(d => d.sec), 3600);
  const chart = $('#chart');
  const labelEvery = chartRange <= 7 ? 1 : chartRange <= 14 ? 2 : 5;
  chart.innerHTML = days.map((d, i) => {
    const h = (d.sec / maxSec) * 100;
    const dt = new Date(d.ts);
    const isToday = d.ts === today0;
    const lbl = chartRange <= 7 ? t('days')[dt.getDay()] : String(dt.getDate());
    const showLbl = (days.length - 1 - i) % labelEvery === 0;
    return `<div class="col${isToday ? ' today' : ''}">
      <div class="tip">${esc(dayTitle(d.ts, today0))} · ${fmtDur(d.sec)}</div>
      <div class="b${d.sec < 30 ? ' zero' : ''}" style="height:${h.toFixed(1)}%"></div>
      ${showLbl ? `<div class="lbl">${lbl}</div>` : ''}
    </div>`;
  }).join('') + (goalSec > 0 ? '<div class="goal-line"></div>' : '');
  // place goal line precisely
  const gl = chart.querySelector('.goal-line');
  if (gl) {
    const inner = chart.clientHeight - 20;
    gl.style.bottom = `${20 + (goalSec / maxSec) * inner}px`;
  }
}

function renderHistory() {
  renderHistoryShort();
  if ($('#histAll').hidden) return; // the full list is built only while its card is open
  const hist = $('#historyFull');
  if (!sessions.length) {
    hist.innerHTML = `<div class="empty-state">${t('noData')}</div>`;
    $('#btnMore').style.display = 'none';
    return;
  }
  const groups = new Map();
  [...sessions].sort((a, b) => b.start - a.start).forEach(s => {
    const k = workKey(s.start);
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k).push(s);
  });
  const keys = [...groups.keys()];
  const shown = keys.slice(0, historyLimit);
  hist.innerHTML = shown.map(k => {
    const list = groups.get(k);
    const total = list.reduce((a, s) => a + s.dur, 0);
    return `<div class="day-head"><span>${esc(workTitle(list[0].start))}</span><span>${fmtDur(total)}</span></div>` +
      list.map(s => `<div class="row" data-id="${s.id}" title="${esc(t('editEntry'))}">
        <span class="r-time">${s.manual ? t('atManual') : `${hm(s.start)}–${hm(s.end)}`}</span>
        <span class="r-label${s.label ? '' : ' empty'}">${esc(s.label || t('noLabel'))}</span>
        <span class="r-dur">${fmtDur(s.dur)}</span>
        <button class="del" data-id="${s.id}" title="×"><svg width="12" height="12" viewBox="0 0 12 12"><path d="M3 3l6 6M9 3l-6 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg></button>
      </div>`).join('');
  }).join('');
  $('#btnMore').style.display = keys.length > historyLimit ? '' : 'none';
}

function render() {
  renderTimer();
  renderSteppers();
  renderControls();
  if (view === 'stats') renderStats();
}

/* ================= Projects ================= */
const projKey = s => String(s || '').trim().replace(/\s+/g, ' ').toLowerCase();
const cleanName = s => String(s || '').trim().replace(/\s+/g, ' ');
let showHidden = false;

function projectList() {
  const map = new Map();
  const get = name => {
    const k = projKey(name);
    if (!map.has(k)) map.set(k, { key: k, name: cleanName(name), total: 0, week: 0, today: 0, count: 0, last: 0, deadline: '', hidden: false, created: 0, current: false });
    return map.get(k);
  };
  for (const m of Object.values(projects)) {
    const p = get(m.name);
    p.name = m.name; p.deadline = m.deadline || ''; p.hidden = !!m.hidden; p.created = m.created || 0;
  }
  const today0 = dayBegin(workDay());
  const week0 = dayBegin(addDays(workDay(), -6));
  const add = (p, start, dur) => {
    p.total += dur;
    if (start >= week0) p.week += dur;
    if (start >= today0) p.today += dur;
  };
  [...sessions].sort((a, b) => a.start - b.start).forEach(s => {
    if (!projKey(s.label)) return;
    const p = get(s.label);
    if (!projects[p.key]) p.name = cleanName(s.label); // latest spelling wins
    add(p, s.start, s.dur);
    p.count += 1;
    p.last = Math.max(p.last, s.end || s.start);
  });
  const cur = projKey($('#label').value);
  if (cur) {
    const p = map.get(cur);
    if (p) {
      p.current = true;
      const live = liveWorkSec();
      if (live) { add(p, timer.startedAt || Date.now(), live); p.last = Date.now(); }
    }
  }
  return [...map.values()].sort((a, b) => (b.current - a.current) || (Math.max(b.last, b.created) - Math.max(a.last, a.created)));
}

function parseDay(s) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || '');
  return m ? new Date(+m[1], +m[2] - 1, +m[3]).getTime() : 0;
}
function fmtDate(s) {
  const d = new Date(parseDay(s));
  const thisYear = d.getFullYear() === new Date().getFullYear();
  const y = thisYear ? '' : ` ${d.getFullYear()}`;
  return settings.lang === 'ru'
    ? `${d.getDate()} ${t('months')[d.getMonth()]}${y}`
    : `${t('months')[d.getMonth()]} ${d.getDate()}${y}`;
}
function deadlineInfo(s) {
  const ts = parseDay(s);
  if (!ts) return null;
  const days = Math.round((ts - startOfDay()) / 86400000);
  const when = days < 0 ? t('dlOver')(-days) : days === 0 ? t('dlToday') : days === 1 ? t('dlTomorrow') : t('dlLeft')(days);
  const cls = days < 0 ? 'over' : days <= 2 ? 'soon' : '';
  return { days, when, cls, text: `${fmtDate(s)} · ${when}` };
}

function meta(key, name) {
  if (!projects[key]) projects[key] = { name: cleanName(name), deadline: '', hidden: false, created: Date.now() };
  return projects[key];
}

// The custom suggestion list reads projects on demand; nothing to precompute.
function updateDatalist() {}

function renderLabelMeta() {
  // nothing under the project name on the timer page: no total, no deadline
  $('#labelMeta').innerHTML = '';
  fitTimer();
}

const ICONS = {
  play: '<svg viewBox="0 0 24 24"><path d="M7 5.2v13.6a.8.8 0 0 0 1.2.7l10.4-6.8a.8.8 0 0 0 0-1.4L8.2 4.5A.8.8 0 0 0 7 5.2z" fill="currentColor"/></svg>',
  edit: '<svg viewBox="0 0 24 24"><path d="M15.5 4.5l4 4L9 19H5v-4z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
  hide: '<svg viewBox="0 0 24 24"><path d="M3 12s3.3-6 9-6 9 6 9 6-3.3 6-9 6-9-6-9-6z" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M4.5 19.5l15-15" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  show: '<svg viewBox="0 0 24 24"><path d="M3 12s3.3-6 9-6 9 6 9 6-3.3 6-9 6-9-6-9-6z" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="2.6" fill="currentColor"/></svg>',
  trash: '<svg viewBox="0 0 24 24"><path d="M4.5 7h15M10 4h4M6.5 7l.9 12a1.6 1.6 0 0 0 1.6 1.5h6a1.6 1.6 0 0 0 1.6-1.5l.9-12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  cal: '<svg viewBox="0 0 20 20"><rect x="3.5" y="4.5" width="13" height="12" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M3.5 8.5h13M7 3v3M13 3v3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
  clockPlus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M20 11.5A8 8 0 1 0 12.5 20"/><path d="M12 7.5V12l2.5 1.5M18 15v6M15 18h6"/></svg>',
  repeat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 11a7 7 0 0 1 12-4.9L19 8M19 4v4h-4M19 13a7 7 0 0 1-12 4.9L5 16M5 20v-4h4"/></svg>',
  dot: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4" fill="currentColor"/></svg>',
  x: '<svg width="12" height="12" viewBox="0 0 12 12"><path d="M3 3l6 6M9 3l-6 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
  prev: '<svg viewBox="0 0 20 20"><path d="M12 5l-5 5 5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  next: '<svg viewBox="0 0 20 20"><path d="M8 5l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};

function projRow(p) {
  const dl = deadlineInfo(p.deadline);
  const chip = dl
    ? `<span class="chip ${dl.cls}"><button class="chip-main" data-act="deadline">${ICONS.cal}<span>${esc(dl.text)}</span></button><button class="chip-x" data-act="cleardl" title="${esc(t('clearDeadline'))}">${ICONS.x}</button></span>`
    : (p.hidden ? '' : `<button class="chip add" data-act="deadline">${ICONS.cal}<span>${esc(t('addDeadline').replace('+ ', ''))}</span></button>`);
  const stat = (label, val) => `<span class="ps"><span class="ps-l">${esc(label)}</span> ${val}</span>`;
  const stats = [stat(t('pTodayL'), fmtDur(p.today)), stat(t('pWeekL7'), fmtDur(p.week)), `<span class="ps">${t('pSessions')(p.count)}</span>`].join('');
  const btn = (act, icon, title, cls = '') => `<button class="icon-btn sm${cls}" data-act="${act}" title="${esc(title)}">${icon}</button>`;
  const acts = btn('work', ICONS.play, t('workOn')) + btn('addtime', ICONS.clockPlus, t('atTitle')) + btn('rename', ICONS.edit, t('rename'));
  return `<div class="proj${p.current ? ' current' : ''}" data-key="${esc(p.key)}">
    <div class="proj-top">
      <button class="pcheck" data-act="done" title="${esc(t('markDone'))}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path pathLength="1" d="M6.5 12.5l3.6 3.6 7.4-7.6"/></svg></button>
      <div class="proj-name"><span class="pn">${esc(p.name)}</span>${p.current ? `<span class="tag mini">${esc(t('current'))}</span>` : ''}</div>
      ${projectStatsButton()}<div class="proj-acts">${acts}</div>
      <div class="proj-total" title="${esc(t('pTotal'))}">${fmtDur(p.total)}</div>
    </div>
    <div class="proj-stats">${stats}${chip}</div>
  </div>`;
}

// Projects: active ones in the list; a ticked one goes to the archive (the old "hidden" flag).
function renderProjects() {
  if (document.querySelector('.proj .inline') || document.querySelector('.proj.checking')) return; // renaming or ticking
  const all = projectList();
  const vis = all.filter(p => !p.hidden);
  const arch = all.filter(p => p.hidden);
  setHTML($('#projList'), vis.length ? vis.map(CLASSIC ? projRow : projSheet).join('') : `<div class="empty-state">${t('projEmpty')}</div>`);
  $('#btnArchive').parentElement.hidden = !arch.length;
  $('#btnArchive span').textContent = t('archiveN')(arch.length);
  if (!$('#archive').hidden) renderArchive();
}

/* ---------- Archive of finished projects ---------- */
function renderArchive() {
  const arch = projectList().filter(p => p.hidden).sort((a, b) => ((projects[b.key] || {}).doneAt || b.last) - ((projects[a.key] || {}).doneAt || a.last));
  const btn = (act, icon, title, cls = '') => `<button class="icon-btn sm${cls}" data-act="${act}" title="${esc(title)}">${icon}</button>`;
  setHTML($('#archList'), arch.length ? arch.map(p => {
    const at = (projects[p.key] || {}).doneAt;
    return `<div class="arch-item" data-key="${esc(p.key)}">
      <span class="arch-check"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 12.5l3.6 3.6 7.4-7.6"/></svg></span>
      <span class="hs-main"><span class="hs-title pn">${esc(p.name)}</span><span class="hs-sub">${fmtDur(p.total)}${at ? ` · ${t('doneOn')(fmtDate(dayKey(at)))}` : ''}</span></span>
      ${projectStatsButton()}<span class="arch-acts">${btn('unhide', ICONS.show, t('restore'))}${btn('delete', ICONS.trash, t('delete'), ' danger')}</span>
    </div>`;
  }).join('') : `<div class="empty-state">${t('archEmpty')}</div>`);
}
function desktopPress(e) {
  if (e.defaultPrevented || e.button !== 0 || !e.isTrusted || e.isPrimary===false) return;
  const el = e.target, title = el.closest('#titlebar');
  if (!title && !el.closest('main, .tabs')) return;
  if (el.closest('button,input,textarea,select,option,a,label,summary,[contenteditable],[draggable=true],[role=button],[role=tab],[role=slider],[data-act],.modal,.proj,.app,.set,.seg,.chip,.label-wrap,.tchip,.chart,.ap-plot,.dw-plot,.lc-plot,.activity-plot,.zm-bar,.zm-note,.wheel,.hist-scroll,.fz-chip,canvas,svg,[data-hit]')) {
    const edge=el.closest('[data-hit]');
    if (edge && title && !api.mac) api.ncdrag(Number(edge.dataset.hit));
    return;
  }
  const x=e.clientX,y=e.clientY;
  if (!title) {
    if (Math.min(x,y,innerWidth-x,innerHeight-y)<6) return;
    // Overlay scrollbars may report the underlying child as the target.
    for(let p=el;p && p!==document.body;p=p.parentElement){
      const r=p.getBoundingClientRect();
      if ((p.scrollHeight>p.clientHeight && x>=r.right-16) || (p.scrollWidth>p.clientWidth && y>=r.bottom-16)) return;
      const style=getComputedStyle(p);
      if (style.userSelect==='text' || /pointer|resize|grab|crosshair|text/.test(style.cursor)) return;
      if (p.matches('main')) break;
    }
    // Exclude actual glyphs, including text inside otherwise empty flex rows.
    const range=document.createRange();
    for(const n of el.childNodes)if(n.nodeType===3 && n.textContent.trim()){
      range.selectNodeContents(n);
      if([...range.getClientRects()].some(r=>x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom))return;
    }
  }
  api.ncdrag(2,e);
}

function ambiguousProject(key) {
  // Older imports can contain distinct metadata keys with the same display name.
  return Object.entries(projects).some(([id,p])=>id!==key && projKey(p?.name)===key);
}
function projectRecords(key) {
  if(ambiguousProject(key))return [];
  // The sync schema identifies a project by its normalized label.
  return sessions.filter(s=>key && projKey(s.label)===key).sort((a,b)=>b.start-a.start);
}
function projectStatsButton(){
  return ANDROID ? '' : '<button class="ghost project-report" data-act="report">'+esc(t('tabStats'))+'</button>';
}
function recordedDuration(seconds){
  const n=Math.round(seconds);
  return n%60 ? fmtDur(n-n%60)+' '+n%60+(settings.lang==='ru'?' с':' s') : fmtDur(n);
}
function projectReport(key,name){
  if(ambiguousProject(key))return toast(settings.lang==='ru'?'Неоднозначное имя проекта в истории. Сессии не объединены.':'Ambiguous project name in history. Sessions were not combined.');
  const rows=projectRecords(key), dlg=document.createElement('dialog');
  dlg.className='project-history modal-card hist-card';
  dlg.innerHTML='<div class="ad-head"><h3>'+esc(name)+'</h3><button class="when-x" aria-label="'+esc(t('cancel'))+'">×</button></div>'+
    '<strong>'+recordedDuration(rows.reduce((total,s)=>total+s.dur,0))+' · '+esc(t('pSessions')(rows.length))+'</strong>'+
    '<div class="hist-scroll">'+(rows.map(s=>'<div class="report-line"><time>'+esc(new Date(s.start).toLocaleDateString(settings.lang))+' · '+hm(s.start)+'</time><b>'+recordedDuration(s.dur)+'</b></div>').join('') || esc(settings.lang==='ru'?'Пока нет записанных сессий':'No recorded sessions yet'))+'</div>';
  document.body.append(dlg);
  dlg.querySelector('button').onclick=()=>dlg.close();
  dlg.addEventListener('close',()=>dlg.remove(),{once:true});
  dlg.addEventListener('keydown',e=>e.stopPropagation());
  dlg.showModal();
}
function bindArchive() {
  $('#btnArchive').addEventListener('click', () => { renderArchive(); $('#archive').hidden = false; });
  $('#archive').addEventListener('click', async e => {
    if (e.target.id === 'archive' || e.target.closest('#archClose')) { $('#archive').hidden = true; return; }
    const b = e.target.closest('[data-act]');
    if (!b) return;
    const row = b.closest('.arch-item');
    const key = row.dataset.key, name = row.querySelector('.pn').textContent;
    if (b.dataset.act === 'report') return projectReport(key,name);
    if (b.dataset.act === 'unhide') { const m = meta(key, name); m.hidden = false; delete m.doneAt; }
    else if (b.dataset.act === 'delete') {
      $('#archive').hidden = true;
      if (!(await confirmModal(t('delProjTitle')(name), t('delProjText'), t('delete')))) { $('#archive').hidden = false; return; }
      deleteProject(key);
      $('#archive').hidden = false;
    }
    persist();
    renderProjects();
    renderArchive();
  });
}

function renameProject(key, name) {
  name = cleanName(name);
  const nk = projKey(name);
  if (!nk) return;
  if (!ANDROID && (ambiguousProject(key) || ambiguousProject(nk))) {
    toast(settings.lang==='ru'?'Неоднозначное имя проекта в истории':'Ambiguous project name in history');
    return;
  }
  if (!ANDROID && nk!==key && (Object.hasOwn(projects,nk) || projectRecords(nk).length)) {
    toast(settings.lang==='ru'?'Проект с таким именем уже есть':'A project with this name already exists');
    return;
  }
  if (!ANDROID && series && projKey(series.label)===key) series.label=name;
  sessions.forEach(s => { if (projKey(s.label) === key) s.label = name; });
  const old = projects[key];
  if (old) {
    delete projects[key];
    const target = projects[nk];
    projects[nk] = { ...old, ...(target || {}), name, deadline: (target && target.deadline) || old.deadline };
  } else if (projects[nk]) {
    projects[nk].name = name;
  }
  if (projKey($('#label').value) === key) $('#label').value = name;
  persistNow();
}

// Deleting keeps the time (stats stay right) but drops the project name from its sessions.
function deleteProject(key) {
  sessions.forEach(s => { if (projKey(s.label) === key) s.label = ''; });
  delete projects[key];
  if (projKey($('#label').value) === key) $('#label').value = '';
  persistNow();
  toast(t('projDeleted'));
}

function startRename(row) {
  const key = row.dataset.key;
  const span = row.querySelector('.pn');
  const input = document.createElement('input');
  input.className = 'text-input inline';
  input.value = span.textContent;
  input.maxLength = 120;
  span.replaceWith(input);
  input.focus();
  input.select();
  let done = false;
  const finish = ok => {
    if (done) return;
    done = true;
    const val = input.value;
    input.replaceWith(span);
    if (ok && cleanName(val) && cleanName(val) !== span.textContent) renameProject(key, val);
    renderProjects();
    renderLabelMeta();
  };
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter') finish(true);
    else if (e.key === 'Escape') finish(false);
  });
  input.addEventListener('blur', () => finish(true));
}

async function onProjectClick(e) {
  let btn = e.target.closest('[data-act]');
  if (!CLASSIC && (!btn || btn.dataset.act === 'open')) { // a line opens like a sheet of paper
    const line = e.target.closest('.proj');
    if (!line || e.target.closest('input, .pmore')) return;
    projOpen = projOpen === line.dataset.key ? '' : line.dataset.key;
    renderProjects();
    return;
  }
  if (!btn) return;
  const row = btn.closest('.proj');
  const key = row.dataset.key;
  const name = row.querySelector('.pn') ? row.querySelector('.pn').textContent : key;
  switch (btn.dataset.act) {
    case 'report': return projectReport(key,name);
    case 'done': {
      // the tick draws itself, the card folds away, and the project lands in the archive
      if (row.classList.contains('checking')) return;
      row.style.height = `${row.offsetHeight}px`;
      row.classList.add('checking');
      if (!CLASSIC) MO.bloom(btn, 120);
      setTimeout(() => {
        const m = meta(key, name);
        m.hidden = true;
        m.doneAt = Date.now();
        if (projKey($('#label').value) === key) $('#label').value = '';
        persist();
        row.classList.remove('checking');
        renderProjects();
        renderLabelMeta();
        toast(t('archived'));
      }, 720);
      return;
    }
    case 'work':
      $('#label').value = name;
      persist();
      $$('.tab')[0].click();
      break;
    case 'rename':
      startRename(row);
      return;
    case 'addtime':
      openAddTime(name);
      return;
    case 'hide':
      meta(key, name).hidden = true;
      break;
    case 'unhide':
      meta(key, name).hidden = false;
      break;
    case 'delete':
      if (!(await confirmModal(t('delProjTitle')(name), t('delProjText'), t('delete')))) return;
      deleteProject(key);
      break;
    case 'deadline':
      openCalendar(btn, (projects[key] && projects[key].deadline) || '', v => {
        meta(key, name).deadline = v;
        persist();
        renderProjects();
        renderLabelMeta();
      });
      return;
    case 'cleardl':
      meta(key, name).deadline = '';
      break;
  }
  persist();
  renderProjects();
  renderLabelMeta();
}

function onDeadlineChange() {}

/* ---------- Calendar popover (deadline picker) ---------- */
let calState = null; // {month: Date(1st of month), value: 'YYYY-MM-DD', onPick, anchor}

function isoDay(ts) { return dayKey(ts); }

function renderCalendar() {
  const { month, value } = calState;
  const y = month.getFullYear(), m = month.getMonth();
  const first = new Date(y, m, 1);
  const lead = (first.getDay() + 6) % 7; // Monday first
  const today = isoDay(Date.now());
  const title = settings.lang === 'ru'
    ? `${t('monthsNom')[m]} ${y}`
    : `${t('monthsNom')[m]} ${y}`;
  let days = '';
  for (let i = 0; i < 42; i++) {
    const d = new Date(y, m, 1 - lead + i);
    const iso = isoDay(d.getTime());
    const cls = ['cd'];
    if (d.getMonth() !== m) cls.push('out');
    if (iso === today) cls.push('today');
    if (iso === value) cls.push('sel');
    if (d.getDay() === 0 || d.getDay() === 6) cls.push('we');
    days += `<button class="${cls.join(' ')}" data-d="${iso}">${d.getDate()}</button>`;
  }
  $('#cal').innerHTML = `
    <div class="cal-head">
      <span class="cal-title">${esc(title)}</span>
      <button class="icon-btn sm" data-nav="-1">${ICONS.prev}</button>
      <button class="icon-btn sm" data-nav="1">${ICONS.next}</button>
    </div>
    <div class="cal-wd">${t('daysMon').map(n => `<span>${esc(n)}</span>`).join('')}</div>
    <div class="cal-grid">${days}</div>
    <div class="cal-foot">
      <button class="ghost" data-act="clear">${esc(t('calClear'))}</button>
      <button class="ghost" data-act="today">${esc(t('calToday'))}</button>
    </div>`;
}

function openCalendar(anchor, value, onPick) {
  const base = value ? new Date(parseDay(value)) : new Date();
  calState = { month: new Date(base.getFullYear(), base.getMonth(), 1), value, onPick, anchor };
  renderCalendar();
  const cal = $('#cal');
  cal.hidden = false;
  const r = anchor.getBoundingClientRect();
  const w = cal.offsetWidth, h = cal.offsetHeight;
  let x = Math.min(Math.max(10, r.right - w), window.innerWidth - w - 10);
  let y = r.bottom + 8;
  if (y + h > window.innerHeight - 10) y = Math.max(10, r.top - h - 8);
  cal.style.left = `${x}px`;
  cal.style.top = `${y}px`;
}

function closeCalendar() {
  $('#cal').hidden = true;
  calState = null;
}

function bindCalendar() {
  $('#cal').addEventListener('click', e => {
    if (!calState) return;
    const nav = e.target.closest('[data-nav]');
    if (nav) {
      calState.month = new Date(calState.month.getFullYear(), calState.month.getMonth() + Number(nav.dataset.nav), 1);
      renderCalendar();
      return;
    }
    const day = e.target.closest('[data-d]');
    const act = e.target.closest('[data-act]');
    let v = null;
    if (day) v = day.dataset.d;
    else if (act && act.dataset.act === 'today') v = isoDay(Date.now());
    else if (act && act.dataset.act === 'clear') v = '';
    if (v === null) return;
    const pick = calState.onPick;
    closeCalendar();
    pick(v);
  });
  document.addEventListener('mousedown', e => {
    if (calState && !e.target.closest('#cal') && !e.target.closest('[data-act="deadline"]')) closeCalendar();
  });
  window.addEventListener('resize', () => { if (calState) closeCalendar(); });
  $('main').addEventListener('scroll', () => { if (calState) closeCalendar(); }, { passive: true });
}

/* ---------- Project suggestions under the task field ---------- */
let sugIndex = -1;
let sugItems = [];

// The task field picks a project. The list opens from the chevron (or ↓) and as you type, when it
// shows the projects that match. At its foot, in quiet grey: "Create a new project", or, once you
// have typed a name that is not a project yet, "Create “that name”". A name becomes a project only
// from there (or Enter on it); leaving the field with an unknown name puts back what was there.
let sugOpen = false;
let sugBefore = '';
function renderSuggest() {
  const box = $('#labelSuggest'), wrap = box.parentElement;
  const raw = cleanName($('#label').value), key = projKey(raw);
  const all = projectList().filter(p => !p.hidden);
  const exact = all.some(p => p.key === key);
  const typed = raw && raw !== cleanName(sugBefore) && !exact; // a new name being typed
  sugItems = !sugOpen ? [] : (typed ? all.filter(p => p.name.toLowerCase().includes(raw.toLowerCase())) : all).slice(0, 12);
  wrap.classList.toggle('open', sugOpen);
  if (!sugOpen) { box.hidden = true; return; }
  if (sugIndex >= sugItems.length + (typed ? 1 : 0)) sugIndex = sugItems.length - 1;
  const rows = sugItems.map((p, i) => {
    const dl = deadlineInfo(p.deadline);
    return `<button class="sug${i === sugIndex ? ' on' : ''}${p.key === key ? ' cur' : ''}" data-i="${i}" tabindex="-1">
      <span class="sug-dot"></span>
      <span class="sug-name">${esc(p.name)}</span>
      <span class="sug-meta">${dl ? `<span class="dl-text ${dl.cls}">${esc(dl.when)}</span> · ` : ''}${fmtDur(p.total)}</span>
      <span class="sug-tick">${p.key === key ? '<svg viewBox="0 0 16 16"><path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>' : ''}</span>
    </button>`;
  }).join('');
  const ico = '<span class="sug-plus-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5.5v13M5.5 12h13"/></svg></span>';
  const foot = typed
    ? `<button class="sug-create typed${sugIndex === sugItems.length ? ' on' : ''}" data-act="create" tabindex="-1">${ico}<span>${esc(t('createNamed')(raw))}</span></button>`
    : `<button class="sug-create" data-act="new" tabindex="-1">${ico}<span>${esc(t('newProjBtn'))}</span></button>`;
  box.innerHTML = (rows || (typed ? '' : `<div class="sug-empty">${esc(t('noData'))}</div>`)) + `<div class="sug-foot${rows ? '' : ' alone'}">${foot}</div>`;
  box.hidden = false;
}
function setSuggest(open) {
  sugOpen = open;
  sugIndex = -1;
  renderSuggest();
}

// A typed name becomes a project only when you mean it (the "Create" line in the list)
function commitLabel(create) {
  const name = cleanName($('#label').value);
  if (series) series.label = name;
  if (!name) return;
  const key = projKey(name);
  if (projects[key]) { if (projects[key].hidden) { projects[key].hidden = false; delete projects[key].doneAt; } }
  else if (create && !projectList().some(p => p.key === key)) meta(key, name);
  persist();
}
function createTyped() {
  const name = cleanName($('#label').value);
  if (!name) return;
  commitLabel(true);
  sugBefore = name;
  setSuggest(false);
  renderLabelMeta();
  toast(t('projCreated')(name));
  $('#label').blur();
}

function pickSuggest(i) {
  const p = sugItems[i];
  if (!p) return;
  $('#label').value = p.name;
  sugBefore = p.name;
  setSuggest(false);
  commitLabel(true);
  persist();
  renderLabelMeta();
  $('#label').blur();
}

function bindLabelSuggest() {
  const input = $('#label');
  sugBefore = input.value;
  input.addEventListener('focus', () => { sugBefore = input.value; });
  // typing opens the list with the matching projects and the offer to create
  input.addEventListener('input', () => { sugOpen = true; sugIndex = -1; renderSuggest(); });
  input.addEventListener('blur', () => {
    setTimeout(() => {
      if (document.activeElement === input) return;
      setSuggest(false);
      const name = cleanName(input.value), key = projKey(name);
      if (name && !projectList().some(p => p.key === key && !p.hidden)) input.value = sugBefore; // not created: put back
      commitLabel(false);
      persist();
      renderLabelMeta();
    }, 150);
  });
  input.addEventListener('keydown', e => {
    if (!sugOpen) {
      if (e.key === 'ArrowDown') { e.preventDefault(); setSuggest(true); }
      else if (e.key === 'Enter') { e.preventDefault(); input.blur(); }
      return;
    }
    const typed = !!$('#labelSuggest .sug-create.typed');
    const n = sugItems.length + (typed ? 1 : 0);
    if (e.key === 'ArrowDown' && n) { e.preventDefault(); sugIndex = (sugIndex + 1) % n; renderSuggest(); }
    else if (e.key === 'ArrowUp' && n) { e.preventDefault(); sugIndex = (sugIndex - 1 + n) % n; renderSuggest(); }
    else if (e.key === 'Enter') {
      e.preventDefault();
      if (sugIndex >= 0 && sugIndex < sugItems.length) pickSuggest(sugIndex);
      else if (typed) createTyped(); // the offer is right there: Enter takes it
      else { setSuggest(false); input.blur(); }
    } else if (e.key === 'Escape') { e.preventDefault(); input.value = sugBefore; setSuggest(false); }
  });
  // the chevron opens the whole list
  $('#labelChev').addEventListener('mousedown', e => {
    e.preventDefault();
    if (sugOpen) { setSuggest(false); return; }
    if (document.activeElement !== input && !ANDROID) input.focus();
    setSuggest(true);
  });
  // (composedPath: the pressed row may already be gone from the page when this runs)
  document.addEventListener('mousedown', e => { if (sugOpen && !e.composedPath().some(n => n.classList && n.classList.contains('label-wrap'))) setSuggest(false); });
  $('#labelSuggest').addEventListener('mousedown', e => {
    e.preventDefault(); // the field keeps the focus
    const c = e.target.closest('.sug-create');
    if (c) {
      if (c.dataset.act === 'create') createTyped();
      else { input.value = ''; input.placeholder = t('newProjPh'); input.focus(); sugOpen = true; renderSuggest(); }
      return;
    }
    const b = e.target.closest('.sug');
    if (b) pickSuggest(Number(b.dataset.i));
  });
  input.addEventListener('blur', () => { input.placeholder = t('labelPh'); });
}

/* ---------- Confirm dialog ---------- */
let modalResolve = null, modalPlanId = null;
function confirmModal(title, text, okLabel, opts = {}) {
  modalPlanId = opts.planId || null;
  $('#modalTitle').textContent = title;
  $('#modalText').textContent = text;
  $('#modalOk').textContent = okLabel;
  $('#modalOk').classList.toggle('safe', !!opts.safe);
  // "keep going" is the big, inviting button; giving up stays small and quiet
  $('#modalOk').classList.toggle('quiet', !!opts.keepFirst);
  $('#modalCancel').classList.toggle('keep', !!opts.keepFirst);
  $('#modalCancel').textContent = opts.cancel || t('cancel');
  $('#modalCancel').hidden = !!opts.noCancel;
  $('#modal').hidden = false;
  setTimeout(() => (opts.noCancel ? $('#modalOk') : $('#modalCancel')).focus(), 30);
  return new Promise(res => { modalResolve = res; });
}
function closeModal(ok) {
  $('#modal').hidden = true;
  modalPlanId = null;
  if (modalResolve) { const r = modalResolve; modalResolve = null; r(ok); }
}

/* ---------- Phone: action sheet, alert sound, swipes between tabs ---------- */
let sheetResolve = null;
function actionSheet(title, items) {
  $('#sheetTitle').textContent = title;
  $('#sheetItems').innerHTML = items.map(i =>
    `<button class="sheet-item${i.on ? ' on' : ''}" data-key="${esc(i.key)}">${i.icon || ''}<span>${esc(i.label)}</span></button>`).join('');
  $('#sheet').hidden = false;
  return new Promise(res => { sheetResolve = res; });
}
function closeSheet(key) {
  $('#sheet').hidden = true;
  if (sheetResolve) { const r = sheetResolve; sheetResolve = null; r(key); }
}

const SHEET_ICONS = {
  bell: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/></svg>',
  phone: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M11 18.5h2"/></svg>',
  file: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 17.5V6.2l10-2.2v11.3"/><circle cx="6.6" cy="17.5" r="2.4"/><circle cx="16.6" cy="15.3" r="2.4"/></svg>',
};
async function pickSound() {
  const k = await actionSheet(t('alertSound'), [
    { key: 'default', label: t('soundDefault'), icon: SHEET_ICONS.bell },
    { key: 'system', label: t('soundSystem'), icon: SHEET_ICONS.phone },
    { key: 'file', label: t('soundFile'), icon: SHEET_ICONS.file },
  ]);
  if (!k) return;
  const r = await api.pickSound(k);
  if (!r) return;
  const name = r.name || t('soundDefault');
  $('#soundName').textContent = name;
  toast(t('soundSet')(name));
}

// Phone: the tabs are pages side by side in <main>; the strip follows the finger and settles
// on a page with one transform, so nothing is hidden, redrawn or re-animated on the way.
function pagerTabs() { return $$('.tab').filter(b => b.offsetParent !== null); }
function pagerIndex() { return Math.max(0, pagerTabs().findIndex(b => b.dataset.view === view)); }
function setPager(animate, offset = 0) {
  const main = $('main');
  main.style.transition = animate ? 'transform .4s cubic-bezier(.22, .9, .3, 1)' : 'none';
  main.style.transform = `translate3d(calc(${-pagerIndex() * 100}% + ${offset}px), 0, 0)`;
  drawBlob(pagerIndex() - offset / (main.clientWidth || innerWidth || 1));
}

/* Bouncy tab highlight. The two edges are springs chasing the tab under the finger: the edge
   in front is stiff and overshoots a little, the one behind is soft and catches up late, so
   the drop stretches, squashes and wobbles into place. */
const blob = { l: 0, r: 0, vl: 0, vr: 0, tl: 0, tr: 0, raf: 0, last: 0, ready: false, w0: 80 };
function blobRects() {
  const list = pagerTabs();
  const bar = $('.tabs').getBoundingClientRect();
  return list.map(b => { const r = b.getBoundingClientRect(); return [r.left - bar.left + 4, r.right - bar.left - 4]; });
}
function drawBlob(f) {
  if (!Number.isFinite(f)) f = pagerIndex();
  const el = $('.tab-blob');
  if (!el) return;
  const rects = blobRects(), n = rects.length;
  if (!n) return;
  const fc = Math.max(0, Math.min(n - 1, f));
  const a = Math.min(n - 1, Math.floor(fc)), b = Math.min(n - 1, a + 1), t = fc - a;
  blob.w0 = rects[0][1] - rects[0][0];
  const over = (f - fc) * blob.w0 * 0.3; // pulled past the ends: lean that way
  blob.tl = rects[a][0] + (rects[b][0] - rects[a][0]) * t + over;
  blob.tr = rects[a][1] + (rects[b][1] - rects[a][1]) * t + over;
  if (!blob.ready) { blob.ready = true; blob.l = blob.tl; blob.r = blob.tr; }
  if (!blob.raf) { blob.last = performance.now(); blob.raf = requestAnimationFrame(blobStep); }
}
function animateBlob(to) { drawBlob(to); }
function blobStep(now) {
  const dt = Math.min(0.032, (now - blob.last) / 1000);
  blob.last = now;
  const right = (blob.tl + blob.tr) > (blob.l + blob.r); // moving right: the right edge leads
  const spring = (x, v, target, lead) => {
    const k = lead ? 520 : 210, c = lead ? 24 : 19;
    const acc = k * (target - x) - c * v;
    v += acc * dt;
    return [x + v * dt, v];
  };
  [blob.l, blob.vl] = spring(blob.l, blob.vl, blob.tl, !right);
  [blob.r, blob.vr] = spring(blob.r, blob.vr, blob.tr, right);
  if (blob.r - blob.l < 30) blob.r = blob.l + 30;
  const width = blob.r - blob.l;
  const stretch = width / blob.w0;
  const squash = Math.max(-0.06, Math.min(0.18, (stretch - 1) * 0.16));
  const el = $('.tab-blob');
  el.style.transform = `translate3d(${blob.l.toFixed(2)}px, 0, 0) scale(1, ${(1 - squash).toFixed(3)})`;
  el.style.width = `${width.toFixed(2)}px`;
  // Icons and labels light up as the drop reaches them
  const rects = blobRects(), mid = (blob.l + blob.r) / 2;
  pagerTabs().forEach((tab, k) => {
    const c = (rects[k][0] + rects[k][1]) / 2, w = rects[k][1] - rects[k][0] + 8;
    tab.style.setProperty('--lit', (0.42 + 0.58 * Math.max(0, 1 - Math.abs(mid - c) / w)).toFixed(3));
  });
  const done = Math.abs(blob.tl - blob.l) < 0.3 && Math.abs(blob.tr - blob.r) < 0.3 && Math.abs(blob.vl) < 4 && Math.abs(blob.vr) < 4;
  blob.raf = done ? 0 : requestAnimationFrame(blobStep);
}

// The phone: a quick sideways flick opens the next tab. Whatever moves under the finger itself
// (the day line, the charts, cards, fields) keeps the gesture.
function bindTabSwipe() {
  const own = '.daywave, .chart, .heat, .pv, .stepper, .seg, .swatches, .popover, .suggest, input, .modal, .sheet-wrap';
  let x0 = 0, y0 = 0, at = 0;
  const main = $('main');
  main.addEventListener('touchstart', e => {
    at = e.touches.length === 1 && !e.target.closest(own) ? performance.now() : 0;
    x0 = e.touches[0].clientX; y0 = e.touches[0].clientY;
  }, { passive: true });
  main.addEventListener('touchend', e => {
    const p = e.changedTouches[0], dx = p.clientX - x0, dy = p.clientY - y0;
    if (!at || performance.now() - at > 600 || Math.abs(dx) < 56 || Math.abs(dx) < Math.abs(dy) * 1.8) return;
    const tabs = $$('.tab').filter(b => b.dataset.view !== 'settings' && b.getClientRects().length).sort((a, b) => a.offsetLeft - b.offsetLeft), i = tabs.findIndex(b => b.dataset.view === view);
    if (i >= 0) tabs[i + (dx < 0 ? 1 : -1)]?.click();
  }, { passive: true });
}

function bindSwipe() {
  const main = $('main');
  const el = document.createElement('div');
  el.className = 'tab-blob';
  $('.tabs').prepend(el);
  // Only things that move with the finger themselves keep the gesture
  const noSwipe = '.popover, .suggest, .inline, .modal, .sheet-wrap';
  let x0 = 0, y0 = 0, lastX = 0, lastT = 0, vx = 0, dx = 0, lock = '';
  main.addEventListener('touchstart', e => {
    lock = e.touches.length !== 1 || e.target.closest(noSwipe) ? 'no' : '';
    x0 = lastX = e.touches[0].clientX; y0 = e.touches[0].clientY;
    lastT = performance.now(); vx = 0; dx = 0;
  }, { passive: true });
  main.addEventListener('touchmove', e => {
    if (lock === 'no' || lock === 'y') return;
    const x = e.touches[0].clientX, mx = x - x0, my = e.touches[0].clientY - y0;
    if (!lock) {
      if (Math.abs(mx) < 8 && Math.abs(my) < 8) return;
      lock = Math.abs(mx) > Math.abs(my) ? 'x' : 'y';
      if (lock === 'y') return;
      if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    }
    if (e.cancelable) e.preventDefault();
    const now = performance.now();
    vx = (x - lastX) / Math.max(1, now - lastT) * 0.6 + vx * 0.4; // px per ms, smoothed
    lastX = x; lastT = now;
    const i = pagerIndex(), n = pagerTabs().length;
    dx = mx;
    if ((dx > 0 && i === 0) || (dx < 0 && i === n - 1)) dx = mx / 3; // rubber band at the ends
    setPager(false, dx);
  }, { passive: false });
  const end = () => {
    if (lock !== 'x') { lock = ''; return; }
    lock = '';
    const list = pagerTabs(), i = pagerIndex();
    const w = main.clientWidth || innerWidth;
    let target = i;
    if (dx < -w * 0.2 || vx < -0.35) target = i + 1;
    else if (dx > w * 0.2 || vx > 0.35) target = i - 1;
    target = Math.min(list.length - 1, Math.max(0, target));
    if (target !== i) list[target].click(); // the tab handler moves the strip
    else setPager(true);
  };
  main.addEventListener('touchend', end);
  main.addEventListener('touchcancel', end);
  addEventListener('resize', () => { blob.ready = false; setPager(false); });
}

/* Phase lengths: a small wheel. Pull it down to go up (bigger numbers sit above), like
   scrolling a list; it snaps to a step with a little bounce. */
const WHEEL_ROW = 60;
// The window works like a lens: a number grows and brightens as it rolls into the middle.
// Five numbers per wheel, so this is a handful of style writes per frame.
function wheelPlace(d, dy) {
  d._dy = dy;
  const col = d.querySelector('.wheel-col');
  col.style.transform = `translate3d(0, ${dy.toFixed(2)}px, 0)`;
  col.querySelectorAll('.wr').forEach((r, i) => {
    const dist = Math.abs((i - 2) * WHEEL_ROW + dy) / WHEEL_ROW; // 0 = in the middle of the lens
    const k = Math.max(0, 1 - dist);
    const lens = k * k * (3 - 2 * k); // smooth bulge
    r.style.transform = `scale(${(0.6 + 0.4 * lens).toFixed(3)})`;
    r.style.opacity = (0.22 + 0.78 * lens).toFixed(3);
  });
}
// Let go: the drum springs back to the step with a small bounce.
// A ratchet click per step, like a fishing reel: a very short burst of noise through a narrow
// band, then the pawl's softer second click. Every click is a little different. Silent when
// sounds are off. One shared noise buffer, two tiny nodes per click.
let tickNoise = null;
function tickSound(dir) {
  if (!settings.sound) return;
  try {
    audioCtx = audioCtx || new AudioContext();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    if (!tickNoise) {
      const n = Math.floor(audioCtx.sampleRate * 0.03);
      tickNoise = audioCtx.createBuffer(1, n, audioCtx.sampleRate);
      const ch = tickNoise.getChannelData(0);
      for (let i = 0; i < n; i++) ch[i] = Math.random() * 2 - 1;
    }
    const click = (at, freq, level, len) => {
      const src = audioCtx.createBufferSource();
      src.buffer = tickNoise;
      src.playbackRate.value = 0.9 + Math.random() * 0.2;
      const bp = audioCtx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = freq;
      bp.Q.value = 2.2;
      const g = audioCtx.createGain();
      g.gain.setValueAtTime(0.0001, at);
      g.gain.exponentialRampToValueAtTime(level, at + 0.0008);
      g.gain.exponentialRampToValueAtTime(0.0001, at + len);
      src.connect(bp).connect(g).connect(audioCtx.destination);
      src.start(at, Math.random() * 0.01, len + 0.005);
    };
    const t0 = audioCtx.currentTime + 0.002;
    const base = (dir > 0 ? 1700 : 1500) * (0.95 + Math.random() * 0.1);
    click(t0, base, 0.42, 0.016);               // a soft, muted tok
    click(t0 + 0.004, base * 0.32, 0.22, 0.024); // and its body
  } catch {}
}
// Let go: a flick keeps the drum turning and slowing down (each step clicks), then it
// springs onto the nearest value with a small bounce.
function wheelSettle(d) {
  cancelAnimationFrame(d._raf);
  const key = d.dataset.key, lim = LIMITS[key];
  let x = d._dy || 0, v = d._v || 0, last = performance.now(), gliding = Math.abs(v) > 220;
  const atEnd = dir => (dir > 0 && settings[key] >= lim.max) || (dir < 0 && settings[key] <= lim.min);
  const step = now => {
    const dt = Math.min(0.032, (now - last) / 1000);
    last = now;
    if (gliding) {
      x += v * dt;
      v *= Math.exp(-dt * 3.2); // friction
      while (Math.abs(x) > WHEEL_ROW / 2) {
        const dir = x > 0 ? 1 : -1; // pulled down = bigger
        if (atEnd(dir)) { v = 0; break; }
        changeSetting(key, dir);
        tickSound(dir);
        x -= dir * WHEEL_ROW;
      }
      if (Math.abs(v) < 160 || atEnd(v > 0 ? 1 : -1)) { gliding = false; v *= 0.4; }
    } else {
      v += (-340 * x - 15 * v) * dt;
      x += v * dt;
      if (Math.abs(x) < 0.15 && Math.abs(v) < 3) { wheelPlace(d, 0); d._raf = 0; return; }
    }
    wheelPlace(d, x);
    d._raf = requestAnimationFrame(step);
  };
  d._raf = requestAnimationFrame(step);
}
function bindDials() {
  $$('.dial').forEach(d => {
    const key = d.dataset.key;
    let x0 = 0, y0 = 0, base = 0, id = null, lock = '', lastY = 0, lastT = 0;
    d.addEventListener('pointerdown', e => {
      id = e.pointerId; x0 = e.clientX; y0 = lastY = e.clientY; lastT = performance.now(); base = 0; lock = '';
      cancelAnimationFrame(d._raf);
      base = -(d._dy || 0);
    });
    d.addEventListener('pointermove', e => {
      if (e.pointerId !== id) return;
      const mx = e.clientX - x0, my = e.clientY - y0;
      if (!lock) {
        if (Math.abs(mx) < 6 && Math.abs(my) < 6) return;
        lock = Math.abs(my) > Math.abs(mx) ? 'y' : 'x';
        if (lock === 'y') { try { d.setPointerCapture(id); } catch {} d.classList.add('drag'); }
      }
      if (lock !== 'y') return; // sideways: that is a page swipe
      const now = performance.now();
      d._v = (e.clientY - lastY) / Math.max(1, now - lastT) * 1000;
      lastY = e.clientY; lastT = now;
      let dy = my - base;
      const lim = LIMITS[key];
      while (Math.abs(dy) > WHEEL_ROW / 2) {
        const dir = dy > 0 ? 1 : -1; // finger down = bigger
        if ((dir > 0 && settings[key] >= lim.max) || (dir < 0 && settings[key] <= lim.min)) break;
        changeSetting(key, dir);
        tickSound(dir);
        base += dir * WHEEL_ROW;
        dy -= dir * WHEEL_ROW;
      }
      const atEnd = (dy > 0 && settings[key] >= lim.max) || (dy < 0 && settings[key] <= lim.min);
      wheelPlace(d, atEnd ? dy / 3 : dy);
    });
    const up = e => {
      if (e.pointerId !== id) return;
      id = null; lock = '';
      d.classList.remove('drag');
      d._v = Math.max(-3200, Math.min(3200, d._v || 0));
      wheelSettle(d);
    };
    d.addEventListener('pointerup', up);
    d.addEventListener('pointercancel', up);
  });
}
function renderDials() {
  $$('.dial').forEach(d => {
    const key = d.dataset.key, lim = LIMITS[key], v = settings[key];
    const col = d.querySelector('.wheel-col');
    if (col.dataset.v !== String(v)) {
      col.dataset.v = v;
      col.innerHTML = [2, 1, 0, -1, -2].map(k => {
        const x = v + k * lim.step;
        return `<span class="wr">${x >= lim.min && x <= lim.max ? (key === 'seriesCount' && x === 0 ? '∞' : x) : ''}</span>`;
      }).join('');
      wheelPlace(d, d._dy || 0);
    }
    d.querySelector('.dial-unit').textContent = key === 'work' ? t('work') : key === 'brk' ? t('break') : t('seriesCountL');
  });
}

// Play and pause drawn as two halves with the same points, so CSS can morph one into the other.
const PLAY_PAUSE_SVG = '<svg class="pp" viewBox="0 0 24 24"><defs><linearGradient id="ppG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4f8bff"/><stop offset="1" stop-color="#8a5cff"/></linearGradient></defs><path class="pp-a"/><path class="pp-b"/></svg>';

/* ---------- Time picker (PC popover, phone wheels) — one for every place that asks for a time ----------
   askTime(anchor, {h, m}, onPick, {now}) calls onPick({h, m}), or onPick(null) for "Now" when offered. */
let tpState = null;
function askTime(anchor, init, onPick, opts = {}) {
  if (CLASSIC) { openTimeSheet(init, onPick, opts); return; }
  if (tpState) { closeTimePicker(); return; }
  openTimePicker(anchor, init, onPick, opts);
}
const roundInit = init => {
  const d = new Date(Date.now() + 15 * 60000);
  return init || { h: d.getHours(), m: (Math.ceil(d.getMinutes() / 5) * 5) % 60 };
};
function openTimePicker(anchor, init, onPick, opts = {}) {
  const i = roundInit(init);
  tpState = { h: i.h, m: i.m - (i.m % 5), onPick, now: !!opts.now, nowLabel: opts.nowLabel, extra: opts.extra, okLabel: opts.okLabel, anchor };
  const tp = $('#tp');
  renderTimePicker();
  tp.hidden = false;
  const r = anchor.getBoundingClientRect();
  const w = tp.offsetWidth, h = tp.offsetHeight;
  const x = Math.min(Math.max(10, r.left + r.width / 2 - w / 2), window.innerWidth - w - 10);
  let y = r.bottom + 8;
  if (y + h > window.innerHeight - 10) y = Math.max(10, r.top - h - 8);
  tp.style.left = `${x}px`;
  tp.style.top = `${y}px`;
  tp.querySelectorAll('.tp-c.sel').forEach(b => b.parentElement.scrollTop = b.offsetTop - b.parentElement.clientHeight / 2 + b.offsetHeight / 2);
}
function renderTimePicker() {
  const tp = $('#tp');
  const keep = Array.from(tp.querySelectorAll('.tp-col'), c => c.scrollTop);
  const col = (vals, key, sel) => `<div class="tp-col">${vals.map(v =>
    `<button class="tp-c${v === sel ? ' sel' : ''}" data-${key}="${v}">${pad(v)}</button>`).join('')}</div>`;
  tp.innerHTML = `
    <div class="tp-head">${esc(t('seriesStart'))}</div>
    <div class="tp-cols">${col(Array.from({ length: 24 }, (_, i) => i), 'h', tpState.h)}<span class="tp-sep">:</span>${col(Array.from({ length: 12 }, (_, i) => i * 5), 'm', tpState.m)}</div>
    <div class="cal-foot"><span class="tp-left">${tpState.now ? `<button class="ghost" data-act="now">${esc(tpState.nowLabel || t('seriesNow'))}</button>` : ''}${tpState.extra ? `<button class="ghost tp-extra" data-act="extra">${esc(tpState.extra.label)}</button>` : ''}</span><button class="ghost tp-ok${tpState.okLabel ? ' tp-go' : ''}" data-act="ok">${esc(tpState.okLabel ? tpState.okLabel(tpState.h, tpState.m) : t('done'))}</button></div>`;
  tp.querySelectorAll('.tp-col').forEach((c, i) => { if (keep[i] != null) c.scrollTop = keep[i]; });
}
function closeTimePicker() {
  $('#tp').hidden = true;
  tpState = null;
}
function bindTimePicker() {
  $('#tp').addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b || !tpState) return;
    if (b.dataset.h != null) { tpState.h = Number(b.dataset.h); renderTimePicker(); return; }
    if (b.dataset.m != null) { tpState.m = Number(b.dataset.m); renderTimePicker(); return; }
    const { onPick, h, m, extra } = tpState;
    closeTimePicker();
    if (b.dataset.act === 'extra' && extra) extra.fn();
    else if (b.dataset.act === 'now') onPick(null);
    else if (b.dataset.act === 'ok') onPick({ h, m });
  });
  document.addEventListener('mousedown', e => {
    if (tpState && !e.target.closest('#tp') && !(tpState.anchor && tpState.anchor.contains(e.target))) closeTimePicker();
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && tpState) closeTimePicker(); });
}

/* ---------- Phone: the time on two number wheels (hours, minutes) in a bottom sheet ----------
   Native scrolling with snap does the flick and the inertia; we only add the lens and the click. */
const TS_ROW = 52;
let tsOpen = false, tsPick = null, tsExtra = null, tsOkLabel = null;
function tsFill(col, values, sel) {
  col.innerHTML = '<div class="ts-pad"></div>' + values.map(v => `<div class="ts-item" data-v="${v}">${pad(v)}</div>`).join('') + '<div class="ts-pad"></div>';
  col.scrollTop = Math.max(0, values.indexOf(sel)) * TS_ROW;
  tsLens(col);
}
function tsValue(col) {
  const items = col.querySelectorAll('.ts-item');
  const i = Math.max(0, Math.min(items.length - 1, Math.round(col.scrollTop / TS_ROW)));
  return Number(items[i].dataset.v);
}
function tsLens(col) {
  const mid = col.scrollTop + col.clientHeight / 2;
  col.querySelectorAll('.ts-item').forEach(it => {
    const c = it.offsetTop + TS_ROW / 2;
    const k = Math.max(0, 1 - Math.abs(c - mid) / (TS_ROW * 1.6));
    it.style.transform = `scale(${(0.66 + 0.34 * k).toFixed(3)})`;
    it.style.opacity = (0.25 + 0.75 * k).toFixed(3);
  });
}
function openTimeSheet(init, onPick, opts = {}) {
  const i = roundInit(init);
  tsPick = onPick;
  tsExtra = opts.extra || null;
  tsOkLabel = opts.okLabel || null;
  const ok = $('#tsOk');
  if (!ok.dataset.def) ok.dataset.def = ok.textContent;
  ok.textContent = tsOkLabel ? tsOkLabel(i.h, i.m - (i.m % 5)) : ok.dataset.def;
  ok.classList.toggle('tp-go', !!tsOkLabel);
  $('#tsNow').hidden = !opts.now;
  $('#tsNow').textContent = opts.nowLabel || t('seriesNow');
  $('#tsExtra').hidden = !tsExtra;
  if (tsExtra) $('#tsExtra').textContent = tsExtra.label;
  $('#timeSheet').hidden = false;
  tsOpen = true;
  tsFill($('#tsH'), Array.from({ length: 24 }, (_, k) => k), i.h);
  tsFill($('#tsM'), Array.from({ length: 12 }, (_, k) => k * 5), i.m - (i.m % 5));
}
function closeTimeSheet() {
  $('#timeSheet').hidden = true;
  tsOpen = false;
}
function bindTimeSheet() {
  ['#tsH', '#tsM'].forEach(sel => {
    const col = $(sel);
    let raf = 0, last = null;
    col.addEventListener('scroll', () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        tsLens(col);
        const v = tsValue(col);
        if (last !== null && v !== last) tickSound(v > last ? 1 : -1);
        last = v;
        if (tsOkLabel) $('#tsOk').textContent = tsOkLabel(tsValue($('#tsH')), tsValue($('#tsM')));
      });
    }, { passive: true });
  });
  $('#tsOk').addEventListener('click', () => {
    const v = { h: tsValue($('#tsH')), m: tsValue($('#tsM')) };
    closeTimeSheet();
    if (tsPick) tsPick(v);
  });
  $('#tsNow').addEventListener('click', () => { closeTimeSheet(); if (tsPick) tsPick(null); });
  $('#tsExtra').addEventListener('click', () => { closeTimeSheet(); if (tsExtra) tsExtra.fn(); });
  $('#timeSheet').addEventListener('click', e => { if (e.target.id === 'timeSheet') closeTimeSheet(); });
}

/* ---------- Program activity by day ---------- */
let adExe = null, adRange = 1, adDay = null;
function openAppDetail(exe) {
  if (!appStats.some(a => a.exe === exe)) return;
  adExe = exe;
  adRange = 1;
  adDay = null;
  $('#adDayChart')._activityKey = null;
  renderAppDetail();
  $('#appDetail').hidden = false;
}
function closeAppDetail() { $('#appDetail').hidden = true; adExe = null; }
function renderAppDetail() {
  const app = appStats.find(a => a.exe === adExe);
  if (!app) { closeAppDetail(); return; }
  const editor = $('#adDayChart');
  if (editor._busy) return;
  $('#adIco').innerHTML = avatar(app.name, app.exe, app.icon);
  $('#adName').textContent = app.name;
  $$('#adRange button').forEach(b => b.classList.toggle('on', Number(b.dataset.r) === adRange));


  const today0 = workDay(), days = appDays(app), index = spanIndex(workSpans());
  const editing = adRange === 1 || !!adDay, shown = adDay || dayKey(today0);
  const secs = (open, of) => editing ? of.get(shown)?.sec || 0 : appActive(app, adRange, open), open = openTime();
  swapText($('#adActive'), fmtLong(secs(open, days)));
  const other = fmtLong(secs(!open, editing ? appDays(app, shown, !open) : null)).replace(/ /g, '\u00a0');
  $('#adNote').textContent = open ? waveWord(`Всё время, пока программа открыта, даже в фоне. Активно:\u00a0${other}.`, `All the time it was open, even in the background. Active:\u00a0${other}.`)
    : waveWord(`Только пока вы работаете в её окне. Всего открыта:\u00a0${other}.`, `Only while you work in its window. Open in total:\u00a0${other}.`);
  paintTimeNotes();
  for (const [key, d] of days) d.segs = paintRanges(d.ranges, parseDay(key), index);

  const overview = $('#adChart');
  overview.hidden = editing;
  editor.hidden = !editing;
  $('#adDayHeader').hidden = !adDay;
  if (editing) {
    $('#adDayLabel').textContent = fmtDate(shown);
    renderActivityDay(editor, app, shown, days.get(shown) || { ranges: [], segs: [], sec: 0 });
  } else {
    const first = [...days].reduce((m, [key, d]) => (d.sec > 0 && (!m || key < m) ? key : m), '');
    const span = adRange || Math.max(1, Math.round((today0 - parseDay(first || dayKey(today0))) / 86400000) + 1);
    renderTimeline(overview, { id: adExe, open: openTime(), span, today0, days, onOpen: key => { adDay = key; renderAppDetail(); $('#adDayBack').focus(); } });
  }
}

/* ---------- When and on what: the one picture of working time ----------
   Pieces of time ("segs") are [from, to, project] in clock seconds counted from the midnight the
   workday is named after, so work after midnight simply goes past 86400. The project is its key,
   '' for a session without a name, null for time in a program with no timer running. */
const ACTIVITY_DAY_END = 86400;
function secOfDay(ts, day0) {
  const d = new Date(ts);
  return Math.round((startOfDay(ts) - day0) / 86400000) * 86400 + d.getHours() * 3600 + d.getMinutes() * 60 + d.getSeconds();
}
function workSpans() {
  const out = sessions.map(s => ({ start: s.start, end: Math.max(s.start, s.end || s.start + s.dur * 1000), dur: s.dur, key: projKey(s.label) }));
  const live = liveWorkSec();
  if (live && timer.startedAt) {
    out.push({ start: timer.startedAt, end: timer.running ? Date.now() : timer.startedAt + live * 1000, dur: live, key: projKey($('#label').value) });
  }
  return out.sort((a, b) => a.start - b.start);
}
function spanIndex(spans) {
  const index = new Map();
  for (const s of spans) {
    const day0 = startOfDay(s.start), k = dayKey(day0);
    if (!index.has(k)) index.set(k, []);
    index.get(k).push([secOfDay(s.start, day0), secOfDay(s.end, day0), s.key]);
  }
  return index;
}
// Cuts ranges of program activity by the sessions that were running then
function paintRanges(ranges, day0, index) {
  if (!ranges.length) return [];
  const near = [];
  for (const k of [-1, 0, 1]) for (const [a, b, key] of index.get(dayKey(addDays(day0, k))) || []) near.push([a + k * 86400, b + k * 86400, key]);
  const out = [];
  for (const [a, b] of ranges) {
    let at = a;
    for (const [x, y, key] of near) {
      if (y <= at) continue;
      if (x >= b) break;
      if (x > at) { out.push([at, x, null]); at = x; }
      const to = Math.min(y, b);
      out.push([at, to, key]);
      at = to;
      if (at >= b) break;
    }
    if (at < b) out.push([at, b, null]);
  }
  return out;
}
// Small pauses are not worth a gap in the picture: pieces of one project closer than `gap` read as one block
function joinSegs(segs, gap) {
  const out = [];
  for (const [a, b, key] of segs) {
    const last = out.at(-1);
    if (last && last[2] === key && a - last[1] <= gap) { last[1] = Math.max(last[1], b); last[3] += b - a; }
    else out.push([a, b, key, b - a]);
  }
  return out;
}
/* Two ways to count a program: "active" — its window is in front and you are at the computer,
   "open" — it is running at all. Both are always recorded; settings.appsTime says which one is shown. */
const openTime = () => settings.appsTime === 'open';
// The same picture as dayActivity, for the time the program was open
function dayOpen(d = {}) {
  const act = dayActivity(d), known = Array.isArray(d.open) ? d : openRanges(d.slotsRun, d.hoursRun);
  const open = known.open.filter(r => Array.isArray(r) && r.length === 2 && r.every(Number.isFinite)).map(([a, b]) => [Math.max(0, a), Math.min(ACTIVITY_DAY_END, b)]);
  const ranges = mergeActivity([...act.ranges, ...open]);
  return { ranges, estimated: open.length ? !!known.openRough : ranges.length > 0, unknown: !ranges.length && d.run > 0 };
}
// A program's days re-cut into workdays: night activity moves to the day it belongs to
function appDays(app, from = '', open = openTime()) {
  const raw = new Map((app.recent || []).map(d => [d.day, d]));
  for (const d of app.activityHistory || []) raw.set(d.day, { ...raw.get(d.day), ...d });
  const snapshot = app.activityDay || app.hoursDay || dayKey(Date.now());
  raw.set(snapshot, {
    active: raw.get(snapshot)?.active ?? app.today?.active, run: raw.get(snapshot)?.run ?? app.today?.run,
    open: app.open, openRough: app.openRough, slotsRun: app.slotsRun, hoursRun: app.hoursRun,
    activity: app.activity, activitySince: app.activitySince, slotsActive: app.slotsActive, hoursActive: app.hoursActive,
  });
  const out = new Map();
  const add = (key, ranges, sec, act) => {
    const d = out.get(key) || { ranges: [], sec: 0, estimated: false, unknown: false };
    d.ranges = mergeActivity([...d.ranges, ...ranges]);
    d.sec += sec;
    d.estimated ||= act.estimated && ranges.length > 0;
    d.unknown = !d.ranges.length && d.sec > 0;
    out.set(key, d);
  };
  for (const [key, d] of raw) {
    if (key < from) continue;
    const act = open ? dayOpen(d) : dayActivity(d), total = (open ? Math.max(d.run || 0, d.active || 0) : d.active) || activitySecondsOf(act.ranges);
    if (!total) continue;
    const day0 = parseDay(key), cut = secOfDay(dayBegin(day0), day0);
    const night = [], own = [];
    for (const [a, b] of act.ranges) {
      if (a < cut) night.push([a + 86400, Math.min(b, cut) + 86400]);
      if (b > cut) own.push([Math.max(a, cut), b]);
    }
    const moved = Math.min(total, activitySecondsOf(night));
    if (moved) add(dayKey(addDays(day0, -1)), night, moved, act);
    if (total - moved > 0) add(key, own, total - moved, act);
  }
  return out;
}

/* Colours of projects: each one keeps its own (by the order projects appeared); two that meet in one
   chart with the same colour are told apart by the next free one. Past six the smallest share a grey. */
const PROJECT_COLORS = 6;
function projectColors(totals) {
  const order = new Map();
  for (const s of [...sessions].sort((a, b) => a.start - b.start)) { const k = projKey(s.label); if (k && !order.has(k)) order.set(k, order.size); }
  const keys = [...totals.keys()].filter(Boolean).sort((a, b) => totals.get(b) - totals.get(a));
  const top = keys.slice(0, PROJECT_COLORS).sort((a, b) => (order.get(a) ?? 1e9) - (order.get(b) ?? 1e9));
  const used = new Set(), out = new Map([['', 'pc-none'], [null, 'pc-off']]);
  for (const k of top) {
    let i = (order.get(k) ?? order.size) % PROJECT_COLORS;
    while (used.has(i)) i = (i + 1) % PROJECT_COLORS;
    used.add(i);
    out.set(k, `pc-${i}`);
  }
  for (const k of keys.slice(PROJECT_COLORS)) out.set(k, 'pc-other');
  return out;
}
function projectNamer() {
  const names = new Map();
  for (const s of sessions) if (s.label) names.set(projKey(s.label), cleanName(s.label));
  for (const [k, m] of Object.entries(projects)) if (m.name) names.set(k, m.name);
  const cur = $('#label').value;
  if (cur && !names.has(projKey(cur))) names.set(projKey(cur), cleanName(cur));
  return k => (k === null ? t('pvOff') : k === '' ? t('pvNone') : names.get(k) || k);
}
// How the time splits between projects: one bar and its legend (the numbers never hang on colour alone)
function shareHTML(totals, colors, nameOf) {
  const items = [];
  let other = 0;
  for (const [k, sec] of [...totals].sort((a, b) => (a[0] === null) - (b[0] === null) || b[1] - a[1])) {
    if (sec < 30) continue;
    if (colors.get(k) === 'pc-other') other += sec;
    else items.push([colors.get(k), nameOf(k), sec]);
  }
  if (other) items.push(['pc-other', t('pvOther'), other]);
  const all = items.reduce((n, x) => n + x[2], 0);
  if (!all) return '';
  return `<div class="pv-share" aria-hidden="true">${items.map(([c, , sec]) => `<i class="${c}" style="flex-grow:${(sec / all * 1000).toFixed(1)}"></i>`).join('')}</div>
    <div class="pv-legend">${items.map(([c, name, sec]) => `<span title="${esc(name)}"><i class="${c}"></i><b>${esc(name)}</b><em>${fmtShort(sec)}</em></span>`).join('')}</div>`;
}
const segTotals = list => {
  const m = new Map();
  for (const segs of list) for (const [a, b, k] of segs) m.set(k, (m.get(k) || 0) + b - a);
  return m;
};
// The hours a chart spans: one workday from the hour it begins, wider only if work went beyond it
function dayWindow(list) {
  let from = settings.dayStart * 3600, to = from + 86400;
  for (const segs of list) for (const [a, b] of segs) { from = Math.min(from, Math.floor(a / 3600) * 3600); to = Math.max(to, Math.ceil(b / 3600) * 3600); }
  return { from, to, at: sec => (sec - from) / (to - from) * 100 };
}
function windowMarks(win, step = 6) {
  const out = [];
  for (let h = Math.ceil(win.from / 3600 / step) * step; h * 3600 <= win.to; h += step) out.push([h, win.at(h * 3600)]);
  return out;
}
const axisHTML = win => `<div class="ap-axis" aria-hidden="true"><div>${windowMarks(win, 3).map(([h, x]) =>
  `<span class="${h % 6 ? 'minor' : ''}" style="left:${x.toFixed(2)}%">${pad(h % 24)}</span>`).join('')}</div></div>`;
const gridHTML = win => `<b class="ap-grid">${windowMarks(win).map(([h, x]) => `<i${h === 24 ? ' class="midnight"' : ''} style="left:${x.toFixed(2)}%"></i>`).join('')}</b>`;
const segsHTML = (segs, win, colors) => segs.map(([a, b, k]) =>
  `<i class="${colors.get(k) || 'pc-none'}" style="left:${win.at(a).toFixed(3)}%;width:${((b - a) / (win.to - win.from) * 100).toFixed(3)}%"></i>`).join('');
// What is under the pointer, with a little reach so that thin pieces can be hit
function segAt(segs, sec, reach) {
  let best = null, dist = reach;
  for (const s of segs) { const d = sec < s[0] ? s[0] - sec : sec > s[1] ? sec - s[1] : 0; if (d <= dist) { dist = d; best = s; if (!d) break; } }
  return best;
}
function placeTip(tip, title, sub, x, width) {
  setHTML(tip, `<b>${esc(title)}</b>${sub ? `<span>${esc(sub)}</span>` : ''}`);
  tip.hidden = false;
  tip.style.left = `${Math.max(0, Math.min(x - tip.offsetWidth / 2, width - tip.offsetWidth))}px`;
}

/* A period at a glance: one strip per workday, newest on top, blocks in the colours of projects and the
   day's total on the right. Three months still fit: the strips just get thinner. "All time" folds a week
   into one strip, denser where you worked more often (projects are then in the share bar only).
   o: { id, span (days), today0, days: Map day key -> {segs, sec, unknown}, onOpen } */
const ACTIVITY_PLOT_H = 264; // px the chart may take: a month or three fit without scrolling
function renderTimeline(chart, o) {
  const fmt = f => new Intl.DateTimeFormat(settings.lang, f);
  const byWeek = o.span > 92, rows = [];
  for (let i = 0; i < o.span; i++) {
    const day0 = addDays(o.today0, -i), key = dayKey(day0), d = o.days.get(key) || { segs: [], sec: 0 };
    const row = rows.at(-1);
    if (byWeek && row && !row.closed) { row.keys.push(key); row.sec += d.sec; row.list.push(d.segs); row.day0 = day0; row.worked += d.sec >= 60; }
    else rows.push({ day0, keys: [key], sec: d.sec, list: [d.segs], worked: Number(d.sec >= 60), unknown: !byWeek && d.unknown });
    if (byWeek && new Date(day0).getDay() === 1) rows.at(-1).closed = true; // a week strip runs Monday to Sunday
  }
  // on the computer only the days with work: empty rows say nothing
  if (!CLASSIC && !byWeek) rows.splice(0, rows.length, ...rows.filter(r => r.worked || r.unknown));
  const n = rows.length, rowH = Math.max(2, Math.min(34, Math.floor((CLASSIC ? ACTIVITY_PLOT_H : 300) / n)));
  const roomy = rowH >= 16, gap = !roomy && rowH >= 5, max = Math.max(...rows.map(r => r.sec), 1);
  const lists = rows.flatMap(r => r.list), base = CLASSIC ? dayWindow(lists) : closeWindow(lists), quiet = !CLASSIC && n > 14;
  const zoom = chart._z ||= makeZoom({ full: () => chart._full, paint: () => renderTimeline(chart, chart._o), all: () => waveWord('Все часы', 'All hours') });
  chart._o = o; chart._full = [base.from, base.to];
  zoom.at(`${o.id}|${o.span}|${!!o.open}`);
  const view = zoom.within(chart._full), win = view ? { from: view[0], to: view[1], at: sec => (sec - view[0]) / (view[1] - view[0]) * 100 } : base;
  // closer up, shorter pauses are worth a gap
  const near = view ? (view[1] - view[0]) / (base.to - base.from) : 1, seen = segs => view ? segs.filter(s => s[1] > win.from && s[0] < win.to) : segs;
  const totals = o.totals || segTotals(lists), colors = projectColors(totals), nameOf = projectNamer();
  for (const r of rows) r.blocks = byWeek ? [] : joinSegs(r.list[0], !CLASSIC ? 1200 * near : roomy ? 360 : 900);

  const dayFmt = fmt(roomy && !quiet ? { weekday: 'short', day: 'numeric', month: 'short' } : { day: 'numeric', month: 'short' });
  const monthFmt = fmt({ month: 'short' });
  // thin strips get sparse labels: every Monday (days) or the first week of each month (weeks)
  // (or the 1st of each month when even Mondays would crowd), never closer than a line apart
  const monthly = byWeek || rowH * 7 < 18;
  const candidate = (r, i) => { const d = new Date(r.day0); return (roomy && !quiet) || i === 0 || (!CLASSIC && !byWeek ? newSpan(r, rows[i - 1], monthly) : byWeek ? d.getDate() <= 7 : monthly ? d.getDate() === 1 : d.getDay() === 1); };
  const labels = [], strips = [], sums = [];
  let lastLabel = -99;
  rows.forEach((r, i) => {
    const top = i * rowH;
    if (candidate(r, i) && top - lastLabel >= 16) {
      lastLabel = top;
      labels.push(`<span style="top:${top + rowH / 2}px">${esc((monthly && (i || byWeek) ? monthFmt : dayFmt).format(r.day0))}</span>`);
    }
    const inner = byWeek
      ? r.list.map(segs => seen(joinSegs(segs.map(([a, b]) => [a, b, '']), 900 * near)).map(([a, b]) =>
        `<i class="pc-none" style="left:${win.at(a).toFixed(3)}%;width:${((b - a) / (win.to - win.from) * 100).toFixed(3)}%;opacity:${Math.min(1, 1.6 / r.list.length).toFixed(2)}"></i>`).join('')).join('')
      : segsHTML(seen(r.blocks), win, colors);
    strips.push(`<div class="ap-row${r.unknown ? ' unknown' : ''}" style="top:${top}px;height:${rowH}px">${inner}</div>`);
    sums.push(`<div class="ap-total" style="top:${top}px;height:${rowH}px">${roomy
      ? (r.sec >= 60 ? esc(fmtShort(r.sec)) : !CLASSIC ? '' : '<em>—</em>')
      : `<i style="width:${Math.round(r.sec / max * 100)}%"></i>`}</div>`);
  });

  // the gist in one line: an average working day and the hours you usually work (the middle 80% of it)
  const bins = new Array(Math.ceil((base.to - base.from) / 900)).fill(0);
  for (const segs of lists) for (const [a, b] of segs) {
    for (let k = Math.floor((a - base.from) / 900); base.from + k * 900 < b; k++) bins[k] += Math.min(b, base.from + (k + 1) * 900) - Math.max(a, base.from + k * 900);
  }
  const all = bins.reduce((x, y) => x + y, 0);
  let lo = 0, hi = bins.length, acc = 0;
  for (let k = 0; k < bins.length; k++) { acc += bins[k]; if (acc >= all * 0.1) { lo = k; break; } }
  acc = 0;
  for (let k = bins.length - 1; k >= 0; k--) { acc += bins[k]; if (acc >= all * 0.1) { hi = k + 1; break; } }
  const total = rows.reduce((x, r) => x + r.sec, 0), worked = rows.reduce((x, r) => x + r.worked, 0);
  const usual = all ? `${activityClock(base.from + lo * 900)}–${activityClock(base.from + hi * 900)}` : '', avg = worked && fmtShort(total / worked);
  const sum = !o.open ? (worked ? t('apSummary')(avg, worked, usual) : t('apNone'))
    : !worked ? waveWord('За это время программу не открывали', 'Not opened in this period')
      : waveWord(`В среднем открыта ${avg} в день · ${worked} ${plural(worked, 'день', 'дня', 'дней')}${usual && ' · обычно ' + usual}`, `Open ${avg} a day on average · ${worked} day${worked === 1 ? '' : 's'}${usual && ' · usually ' + usual}`);

  const axis = CLASSIC ? axisHTML(win) : quietAxis(win, quiet, axisStep(chart, win, quiet), n), key = [o.id, o.span, CLASSIC ? 0 : n, settings.lang, rowH, base.from, base.to, !!o.onOpen].join('|');
  if (chart._periodKey !== key) {
    chart._periodKey = key;
    chart._axis = axis;
    chart.innerHTML = `${axis}
      <div class="ap-body${quiet ? ' quiet' : ''}${roomy ? ' roomy' : ''}${gap ? ' gap' : ''}" style="height:${n * rowH}px">
        <div class="ap-labels" aria-hidden="true"></div>
        <div class="ap-plot${byWeek || !o.onOpen ? ' still' : ''}" tabindex="0" role="img"><div class="ap-strips"></div>${CLASSIC ? gridHTML(win) : ''}<i class="ap-hover" hidden></i><div class="ap-tip" hidden></div>${ZOOM_BAR}</div>
        <div class="ap-totals" aria-hidden="true"></div>
      </div>
      ${ZOOM_NOTE}
      <div class="pv-foot"></div>
      <div class="ap-sum"></div>`;
    zoom.attach(chart.querySelector('.ap-plot'), chart.querySelector('.zm-note'));
    const plot = chart.querySelector('.ap-plot'), tip = chart.querySelector('.ap-tip'), hover = chart.querySelector('.ap-hover');
    let at = -1;
    const show = (i, x = -1) => {
      const st = chart._ap, r = st.rows[i];
      at = r ? i : -1;
      if (!r) { hover.hidden = tip.hidden = true; return; }
      hover.hidden = false;
      hover.style.top = `${i * st.rowH}px`;
      hover.style.height = `${st.rowH}px`;
      const w = plot.clientWidth, perPx = (st.win.to - st.win.from) / w;
      const seg = x >= 0 ? segAt(r.blocks, st.win.from + x * perPx, 4 * perPx) : null;
      const day = st.byWeek ? `${fmt({ day: 'numeric', month: 'short' }).format(r.day0)} – ${fmt({ day: 'numeric', month: 'short' }).format(parseDay(r.keys[0]))}` : dayLong(r.day0);
      const dayLine = `${day} · ${r.sec >= 60 ? fmtShort(r.sec) : st.open ? waveWord('не открывалась', 'not opened') : t('apIdle')}`;
      if (seg) placeTip(tip, st.nameOf(seg[2]), `${activityClock(seg[0])}–${activityClock(seg[1])} · ${activityDuration(seg[3])}`, x, w);
      else {
        const ends = r.blocks.length ? `${activityClock(r.blocks[0][0])}–${activityClock(Math.max(...r.blocks.map(b => b[1])))}` : '';
        placeTip(tip, dayLine, ends, x >= 0 ? x : w / 2, w);
      }
      const below = (i + 1) * st.rowH + 6;
      tip.style.top = `${i > 0 && below + tip.offsetHeight > st.rows.length * st.rowH + 40 ? i * st.rowH - tip.offsetHeight - 6 : below}px`;
    };
    const rowAt = e => Math.floor((e.clientY - plot.getBoundingClientRect().top) / chart._ap.rowH);
    plot.addEventListener('pointermove', e => show(rowAt(e), Math.max(0, e.clientX - plot.getBoundingClientRect().left)));
    plot.addEventListener('pointerleave', () => show(-1));
    const open = i => { const st = chart._ap; if (st.rows[i] && !st.byWeek && st.onOpen) st.onOpen(st.rows[i].keys[0]); };
    plot.addEventListener('click', e => open(rowAt(e)));
    plot.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        show(Math.max(0, Math.min(chart._ap.rows.length - 1, at + (e.key === 'ArrowDown' ? 1 : -1))));
      } else if (e.key === 'Enter' && at >= 0) open(at);
    });
    plot.addEventListener('blur', () => show(-1));
  }
  if (chart._axis !== axis) { chart._axis = axis; chart.querySelector('.ap-axis').outerHTML = axis; }
  chart.classList.toggle('zoomed', !!view);
  chart.classList.toggle('empty', !n);
  if (view) chart.querySelector('.ap-tip').hidden = true;
  zoom.tell();
  chart._ap = { open: o.open, rows, rowH, byWeek, win, nameOf, onOpen: o.onOpen };
  chart.querySelector('.ap-plot').setAttribute('aria-label', sum);
  setHTML(chart.querySelector('.ap-labels'), labels.join(''));
  setHTML(chart.querySelector('.ap-strips'), strips.join(''));
  setHTML(chart.querySelector('.ap-totals'), sums.join(''));
  setHTML(chart.querySelector('.pv-foot'), shareHTML(totals, colors, nameOf));
  chart.querySelector('.ap-sum').textContent = sum;
}
// Stats, "By day" in its time-of-day look: every session where it was, in the colour of its project
function renderSessionsTimeline(today0) {
  const days = new Map(), totals = new Map(), from = addDays(today0, 1 - chartRange);
  for (const s of workSpans()) {
    const day0 = workDay(s.start);
    if (day0 < from) continue;
    const key = dayKey(day0), d = days.get(key) || { segs: [], sec: 0 };
    d.segs.push([secOfDay(s.start, day0), secOfDay(s.end, day0), s.key]);
    d.sec += s.dur;
    days.set(key, d);
    totals.set(s.key, (totals.get(s.key) || 0) + s.dur); // pauses inside a session are not work
  }
  renderTimeline($('#timeline'), { id: 'sessions', span: chartRange, today0, days, totals });
}
const activitySecondsOf = ranges => ranges.reduce((n, [a, b]) => n + b - a, 0);
// "5:52" reads faster than "5 ч 52 мин" in a column of numbers
const fmtShort = sec => { const m = Math.round(sec / 60); return m < 60 ? `${m} ${t('min')}` : `${Math.floor(m / 60)}:${pad(m % 60)}`; };

function mergeActivity(ranges) {
  const out = [];
  for (const [start, end] of ranges.filter(r => r[1] > r[0]).sort((a, b) => a[0] - b[0])) {
    const last = out.at(-1);
    if (last && start <= last[1]) last[1] = Math.max(last[1], end);
    else out.push([start, end]);
  }
  return out;
}
function dayActivity(a = {}) {
  const exact = mergeActivity((a.activity || []).filter(r => Array.isArray(r) && r.length === 2 && r.every(Number.isFinite))
    .map(([start, end]) => [Math.max(0, start), Math.min(ACTIVITY_DAY_END, end)]));
  const until = a.activitySince ?? ACTIVITY_DAY_END;
  const fine = a.slotsActive?.some(v => v > 0);
  const counts = (fine ? a.slotsActive : a.hoursActive) || [];
  const step = fine ? 600 : 3600, estimate = [];
  for (let i = 0; i < counts.length && i * step < until; i++) {
    const start = i * step, end = start + step;
    const exactSec = exact.reduce((n, [x, y]) => n + Math.max(0, Math.min(y, end) - Math.max(x, start)), 0);
    const legacy = Math.max(0, Math.min((counts[i] || 0) - exactSec, until - start, step));
    if (legacy) estimate.push([start, start + legacy]);
  }
  const ranges = mergeActivity([...estimate, ...exact]);
  return { ranges, estimated: estimate.length > 0, unknown: !ranges.length && a.active > 0 };
}
function activityClock(seconds) {
  const m = Math.floor(seconds / 60);
  return `${pad(Math.floor(m / 60) % 24)}:${pad(m % 60)}`;
}
function parseActivityClock(text) {
  const m = /^(\d{1,2}):([0-5]\d)(?::([0-5]\d))?$/.exec(text.trim());
  if (!m) return NaN;
  const at = +m[1] * 3600 + +m[2] * 60 + +(m[3] || 0);
  return at <= ACTIVITY_DAY_END ? at : NaN;
}
function activityUnlogged(day, ranges, start, end, history) {
  const d = new Date(parseDay(day));
  const stamp = sec => new Date(d.getFullYear(), d.getMonth(), d.getDate(), Math.floor(sec / 3600),
    Math.floor(sec / 60) % 60, sec % 60).getTime();
  const taken = mergeActivity(history.filter(s => Number.isFinite(s.start) && Number.isFinite(s.end))
    .map(s => [s.start, s.end]));
  const result = [];
  for (const [a, b] of ranges) {
    if (Math.max(a, start) >= Math.min(b, end)) continue;
    let cursor = stamp(Math.max(a, start));
    const stop = stamp(Math.min(b, end));
    for (const [x, y] of taken) {
      if (y <= cursor) continue;
      if (x >= stop) break;
      if (x > cursor) result.push([cursor, x]);
      cursor = Math.max(cursor, y);
    }
    if (cursor < stop) result.push([cursor, stop]);
  }
  return result;
}
const activitySeconds = ranges => ranges.reduce((n, [a, b]) => n + Math.round((b - a) / 1000), 0);
const activityDuration = seconds => seconds < 60 ? `${seconds} ${settings.lang === 'en' ? 's' : 'с'}` : fmtDur(seconds);
/* One day: a graph of how full every half hour was, stacked by project, over a strip with the exact times.
   Dragging over either marks a stretch to add to the history. */
const DAY_BIN = 1800;
function dayBarsHTML(segs, win, colors) {
  const bins = new Map();
  for (const [a, b, k] of segs) {
    for (let i = Math.floor(a / DAY_BIN); i * DAY_BIN < b; i++) {
      const m = bins.get(i) || bins.set(i, new Map()).get(i);
      m.set(k, (m.get(k) || 0) + Math.min(b, (i + 1) * DAY_BIN) - Math.max(a, i * DAY_BIN));
    }
  }
  const w = DAY_BIN / (win.to - win.from) * 100;
  return [...bins].map(([i, m]) => `<span style="left:${win.at(i * DAY_BIN).toFixed(3)}%;width:${w.toFixed(3)}%">${[...m].map(([k, sec]) =>
    `<i class="${colors.get(k)}" style="height:${Math.min(100, sec / DAY_BIN * 100).toFixed(1)}%"></i>`).join('')}</span>`).join('');
}
function renderActivityDay(chart, app, day, activity) {
  if (!CLASSIC) { renderCardWave(chart, app, day, activity); return; }
  const win = dayWindow([activity.segs]), key = `${app.exe}|${day}|${settings.lang}|${win.from}|${win.to}`;
  const totals = segTotals([activity.segs]), colors = projectColors(totals), nameOf = projectNamer();
  chart._activity = activity;
  chart._blocks = joinSegs(activity.segs, 180);
  chart._nameOf = nameOf;
  if (chart._activityKey !== key) {
    chart._activityKey = key;
    chart.innerHTML = `<div class="activity-plot" aria-label="${esc(t('activityRangeHint'))}">
        ${gridHTML(win)}<div class="pv-bars"></div><div class="activity-track on"></div><i class="activity-pick" hidden></i><div class="ap-tip" hidden></div>
      </div>
      ${axisHTML(win)}
      <div class="pv-foot"></div>
      <div class="activity-sum"></div>
      <div class="activity-actions" hidden>
        <input class="activity-start" type="text" placeholder="00:00" maxlength="5" aria-label="${esc(t('activityFrom'))}"><span>–</span><input class="activity-end" type="text" placeholder="24:00" maxlength="5" aria-label="${esc(t('activityTo'))}">
        <span class="activity-note" role="status"></span>
        <button class="activity-add" disabled>${esc(t('adToHist'))}</button>
        <button class="when-x activity-clear" aria-label="×"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M7 7l10 10M17 7 7 17"/></svg></button>
      </div>
      <div class="activity-hint">${esc(t('activityPickHint'))}</div>`;
    const plot = chart.querySelector('.activity-plot');
    const fields = ['.activity-start', '.activity-end'].map(sel => chart.querySelector(sel));
    const add = chart.querySelector('.activity-add'), selection = chart.querySelector('.activity-pick');
    const note = chart.querySelector('.activity-note');
    // the fields show clock time; what is earlier than the chart's first hour is after midnight
    const bounds = () => {
      let [from, to] = fields.map(f => parseActivityClock(f.value));
      if (from < win.from) from += ACTIVITY_DAY_END;
      if (to <= from) to += ACTIVITY_DAY_END;
      return from < win.to && to <= win.to ? [from, to] : [NaN, NaN];
    };
    const upcoming = () => activityUnlogged(day, chart._activity.ranges, ...bounds(), sessions);
    const updateSelection = () => {
      const [from, to] = bounds();
      const valid = to > from, seconds = valid ? activitySeconds(upcoming()) : 0;
      selection.hidden = !valid;
      if (valid) {
        selection.style.left = `${win.at(from)}%`;
        selection.style.width = `${win.at(to) - win.at(from)}%`;
      }
      add.disabled = !seconds;
      const editing = valid || chart.contains(document.activeElement) && fields.includes(document.activeElement);
      chart.querySelector('.activity-actions').hidden = !editing;
      chart.querySelector('.activity-hint').hidden = editing;
      chart.querySelector('.activity-hint').textContent = chart._activity.unknown ? t('activityUnknown') : t('activityPickHint');
      note.textContent = !valid ? '' : seconds ? activityDuration(seconds) : t('activityAlreadyLogged');
    };
    chart.querySelector('.activity-clear').addEventListener('click', () => { fields.forEach(f => { f.value = ''; }); updateSelection(); });
    const select = (start, end) => {
      // whole minutes, outwards: the fields hold no seconds
      fields[0].value = activityClock(start);
      fields[1].value = activityClock(Math.min(win.to, Math.ceil(end / 60) * 60));
      updateSelection();
    };
    fields.forEach(field => field.addEventListener('input', updateSelection));
    const secondAt = e => {
      const r = plot.getBoundingClientRect();
      const part = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
      return Math.round((win.from + part * (win.to - win.from)) / 60) * 60;
    };
    const tip = chart.querySelector('.ap-tip');
    const hint = e => {
      const w = plot.clientWidth, perPx = (win.to - win.from) / w, x = e.clientX - plot.getBoundingClientRect().left;
      const s = drag ? null : segAt(chart._blocks, win.from + x * perPx, 4 * perPx);
      if (!s) { tip.hidden = true; return; }
      placeTip(tip, chart._nameOf(s[2]), `${activityClock(s[0])}–${activityClock(s[1])} · ${activityDuration(s[3])}`, x, w);
    };
    plot.addEventListener('pointerleave', () => { tip.hidden = true; });
    let drag = null;
    plot.addEventListener('pointerdown', e => {
      if (e.button !== 0 || drag) return;
      drag = { id: e.pointerId, start: secondAt(e) };
      chart._busy = true;
      plot.setPointerCapture(e.pointerId);
    });
    plot.addEventListener('pointermove', e => {
      hint(e);
      if (drag?.id !== e.pointerId) return;
      const at = secondAt(e);
      select(Math.min(at, drag.start), Math.max(at, drag.start));
    });
    function endDrag(e) {
      if (drag?.id !== e.pointerId) return;
      const start = drag.start, at = secondAt(e);
      drag = null; chart._busy = false;
      if (e.type === 'pointercancel' || e.type === 'lostpointercapture') return;
      if (at !== start) select(Math.min(at, start), Math.max(at, start));
      else {
        const block = segAt(chart._blocks, start, 240);
        if (block) select(block[0], block[1]);
        else select(Math.min(start, win.to - 60), Math.min(start + 60, win.to));
      }
    }
    for (const e of ['pointerup', 'pointercancel', 'lostpointercapture']) plot.addEventListener(e, endDrag);
    add.addEventListener('click', async () => {
      const [from, to] = bounds();
      const reminders = chart._activity.ranges;
      const unlogged = () => activityUnlogged(day, reminders, from, to, sessions);
      const seconds = activitySeconds(unlogged());
      if (!seconds) return;
      const title = day === workKey(Date.now()) ? app.name : app.name + ' · ' + fmtDate(day);
      const ok = await confirmModal(title, t('adAddQ')(activityDuration(seconds), activityClock(from), activityClock(to)),
        t('adToHist'), { safe: true });
      if (!ok) return;
      const needed = unlogged(), label = cleanName($('#label').value);
      for (const [start, end] of needed) {
        const dur = Math.round((end - start) / 1000);
        if (dur) sessions.push({ id: newId(), start, end, dur, label, full: false, manual: true });
      }
      const added = activitySeconds(needed);
      if (added) {
        sessions.sort((a, b) => a.start - b.start);
        persistNow();
        render();
        renderAppDetail(); // the stretch takes the colour of its project
        toast(t('adAdded')(activityDuration(added)));
      }
      updateSelection();
    });
    chart._updateActivitySelection = updateSelection;
  }
  const active = chart._blocks;
  chart.classList.toggle('unknown', !!activity.unknown);
  setHTML(chart.querySelector('.pv-bars'), dayBarsHTML(activity.segs, win, colors));
  setHTML(chart.querySelector('.activity-track.on'), segsHTML(active, win, colors));
  setHTML(chart.querySelector('.pv-foot'), shareHTML(totals, colors, nameOf));
  // one quiet line under the graph: from the first to the last bit of work, and how to read it
  chart.querySelector('.activity-sum').textContent = active.length
    ? `${activityClock(active[0][0])}–${activityClock(Math.ceil(Math.max(...active.map(s => s[1])) / 60) * 60)}${activity.estimated ? ' · ' + t('activityApprox') : ''}. ${t('pvBarHint')}`
    : activity.unknown ? '' : t('activityNone');
  chart._updateActivitySelection();
}

function bindAppDetail() {
  $('#appDetail').addEventListener('click', e => {
    if (e.target.id === 'appDetail' || e.target.closest('#adClose')) { closeAppDetail(); return; }
    if (e.target.closest('#adUntrack') && adExe) {
      const exe = adExe;
      closeAppDetail();
      removeProgram(exe);
      return;
    }
    const r = e.target.closest('#adRange button');
    if (r) { adRange = Number(r.dataset.r); adDay = null; renderAppDetail(); }
    if (e.target.closest('#adDayBack')) { adDay = null; renderAppDetail(); $('#adChart .ap-plot')?.focus({ preventScroll: true }); }
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && adExe) closeAppDetail(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && scId) closeSeriesCard(); });
}

/* ---------- History: the last few things done (a series counts as one), full list in a card ---------- */
// Sessions newest first; the sessions of one series fold into a single entry.
function historyItems(list) {
  const out = [];
  for (const s of list) {
    const last = out[out.length - 1];
    if (s.series && last && last.series === s.series) {
      last.n++;
      last.start = Math.min(last.start, s.start);
      last.dur += s.dur;
      last.ids.push(s.id);
      if (!last.label && s.label) last.label = s.label;
    } else out.push({ ids: [s.id], series: s.series || '', n: 1, start: s.start, end: s.end, dur: s.dur, label: s.label || '', manual: !!s.manual });
  }
  return out;
}
function renderHistoryShort() {
  const box = $('#history');
  const items = historyItems([...sessions].sort((a, b) => b.start - a.start)).slice(0, 3);
  $('#btnHistAll').style.display = sessions.length ? '' : 'none';
  if (!items.length) { setHTML(box, `<div class="empty-state">${t('noData')}</div>`); renderSeriesCard(); return; }
  // rows keep their elements when the list refreshes (no replayed entrance), a quiet × at the side.
  // The task name gets the whole title line; a series says how many sessions in the line below
  // and opens as a card.
  setHTML(box, items.map(g => {
    const day = workDay(g.start) === workDay() ? '' : `${workTitle(g.start)} · `;
    const title = g.label ? esc(g.label) : `<span class="muted">${t('noLabel')}</span>`;
    const n = g.n > 1 ? `<span class="hs-n">${esc(t('seriesN')(g.n))}</span>` : '';
    return `<div class="hs${g.n > 1 ? ' series' : ''}" data-id="${esc(g.ids.join(','))}"${g.n > 1 ? ` data-series="${esc(g.series)}"` : ''}>
      <span class="hs-ico">${g.n > 1 ? ICONS.repeat : ICONS.dot}</span>
      <span class="hs-main"><span class="hs-title">${title}</span><span class="hs-sub">${n}${g.manual ? `${day}${t('atManual')}` : `${day}${hm(g.start)}–${hm(g.end)}`}</span></span>
      <span class="hs-dur">${fmtDur(g.dur)}</span>
      <button class="hs-del" title="${esc(t('delete'))}">${ICONS.x}</button>
    </div>`;
  }).join(''));
  renderSeriesCard();
}

/* A series opens as a card: every session on its own line, each with its own × */
let scId = null;
function openSeriesCard(id) {
  scId = id;
  $('#seriesCard').hidden = false;
  renderSeriesCard();
}
function closeSeriesCard() { $('#seriesCard').hidden = true; scId = null; }
function renderSeriesCard() {
  if (!scId || $('#seriesCard').hidden) return;
  const parts = sessions.filter(s => s.series === scId).sort((a, b) => a.start - b.start);
  if (!parts.length) { closeSeriesCard(); return; }
  const first = parts[0], last = parts[parts.length - 1];
  const label = (parts.find(s => s.label) || {}).label || '';
  const total = parts.reduce((a, s) => a + s.dur, 0);
  $('#scName').innerHTML = label ? esc(label) : `<span class="muted">${esc(t('noLabel'))}</span>`;
  $('#scTask').innerHTML = `<span>${esc(t('scTaskL'))}:</span> <b>${esc(label || t('noLabel'))}</b> <svg viewBox="0 0 24 24"><path d="M15.5 4.5l4 4L9 19H5v-4z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`;
  $('#scSub').textContent = `${workTitle(first.start)} · ${hm(first.start)}–${hm(last.end)}`;
  $('#scTotal').textContent = fmtDur(total);
  $('#scCount').textContent = t('seriesN')(parts.length);
  setHTML($('#scList'), parts.map((s, i) => `<div class="sc-row" data-id="${esc(s.id)}">
      <span class="hs-num">${i + 1}</span>
      <span class="sc-time">${hm(s.start)}–${hm(s.end)}</span>
      <span class="sc-dur">${fmtDur(s.dur)}</span>
      <button class="hs-del" title="${esc(t('delete'))}">${ICONS.x}</button>
    </div>`).join(''));
}
// Deleting from the short list: gone at once, with an Undo in the toast
function deleteEntries(ids) {
  const set = new Set(ids);
  const removed = sessions.filter(s => set.has(s.id));
  if (!removed.length) return;
  sessions = sessions.filter(s => !set.has(s.id));
  persistNow();
  renderStats();
  renderTimer();
  toast(t('deleted'), t('undo'), () => {
    sessions = [...sessions, ...removed].sort((a, b) => a.start - b.start);
    persistNow();
    renderStats();
    renderTimer();
  });
}
function openHistory() {
  historyLimit = 7;
  $('#histAll').hidden = false;
  renderHistory();
}
function closeHistory() { $('#histAll').hidden = true; }

/* ================= Plan: at the times you set the timer asks, and starts when you say so =================
   A plan is a start time with a number of sessions, either for one date or for days of the week.
   Plans live in the synced settings (settings.plans, a map by id; "v" keeps it from ever being
   empty in the cloud), so every device knows them.
   Nothing starts without you (2.25). From the planned time until the planned end the start is "due":
   the timer page shows "Ready to work?" with Start / Not today. A computer also shows a small window, but
   only once you are at it (keyboard or mouse used within the last minute). The phone puts up a silent
   notification (Host.java). Start begins the run from that moment. Either answer travels through the
   cloud (the running timer, or the skipped day), and the question disappears on the other devices.
   Unanswered, it lapses at the planned end and nothing is counted. */
const PLAN_ENDLESS_MS = 3 * 3600000; // how long an endless plan stays due
const planList = () => Object.values(settings.plans || {}).filter(p => p && typeof p === 'object' && p.id && /^\d\d:\d\d$/.test(p.time || ''))
  .sort((a, b) => a.time.localeCompare(b.time));
const planDow = key => new Date(parseDay(key)).getDay(); // 0 = Sunday
// a day can be skipped once (p.skip), without touching the mark of what was already handled (p.last)
const planOn = (p, key) => (p.date ? p.date === key : Array.isArray(p.days) && p.days.includes(planDow(key)));
const planSkipped = (p, key) => {
  const choice = settings.plans?.choices?.[planSeriesId(p, key)];
  return choice ? choice.skip : (p.skip || []).includes(key);
};
const planOccurs = (p, key) => p.on !== false && planOn(p, key) && !planSkipped(p, key);
function isSkippedRun(id) {
  const choice = settings.plans?.choices?.[id];
  if (choice) return choice.skip;
  const match = /^plan-(.+)-(\d{4}-\d\d-\d\d)$/.exec(id || '');
  const p = match && settings.plans?.[match[1]];
  return !!p && (p.skip || []).includes(match[2]);
}
function recordPlanChoice(id, skip) {
  if (!/^plan-.+-\d{4}-\d\d-\d\d$/.test(id || '')) return;
  const choices = settings.plans?.choices || {};
  const u = Math.max(Date.now(), (choices[id]?.u || 0) + 1);
  settings.plans = { v: 1, ...settings.plans, choices: { ...choices, [id]: { skip, u } } };
  markPlansChanged();
}
function skipDay(p, key, on) {
  const today = dayKey(Date.now());
  const s = (p.skip || []).filter(k => k >= today && k !== key);
  p.skip = on ? [...s, key] : s;
  recordPlanChoice(planSeriesId(p, key), on);
}
function changePlanDay(p, key, skip) {
  skipDay(p, key, skip);
  if (p.date && skip) delete settings.plans[p.id];
  persistNow();
  syncPush();
  renderPlans();
  render();
  armPlan();
}
// Keep the dated acknowledgement even if the remote timer is stopped before
// the next settings snapshot. Do not turn undo-skip (skip:false) into a start.
function rememberStartedPlan(run) {
  if (!run?.ack) return;
  const match = /^plan-([\w-]+)-(\d{4}-\d{2}-\d{2})$/.exec(run.id || '');
  const p = match && settings.plans?.[match[1]];
  if (!p || p.id !== match[1] || (p.last || '') >= match[2]) return;
  p.last = match[2];
  settleReady(run.id);
  savePlans();
}
function reconcilePlanChoices() {
  if (modalPlanId && isSkippedRun(modalPlanId)) closeModal(false);
  const pending = settings.autoPend;
  const id = pending?.id || (series?.auto && !series.ack ? series.id : null);
  if (!id || !isSkippedRun(id)) return;
  settings.autoPend = null;
  if (series?.id === id && series.ack) { persist(); return; }
  sessions = sessions.filter(s => s.series !== id);
  if (series?.id === id && series.auto && !series.ack) {
    series = null;
    seriesPos = '';
    setPhase('work');
    api.closeAlert();
  }
  persist();
}
function planStart(p, key) {
  const [h, m] = p.time.split(':').map(Number);
  const d = new Date(parseDay(key));
  d.setHours(h, m, 0, 0);
  return d.getTime();
}
// started or answered already: that day's mark, the run itself, or the sessions it left
const planHandled = (p, key) => (p.last || '') >= key || series?.id === planSeriesId(p, key) || sessions.some(s => s.series === planSeriesId(p, key));
const planWork = p => (p.work || settings.work) * 60000, planBrk = p => (p.brk || settings.brk) * 60000;
const planCount = p => (Number(p.count) >= 0 ? Number(p.count) : 2);
const planBlock = p => (planCount(p) > 0 ? seriesWorkStart({ start: 0, work: planWork(p), brk: planBrk(p), ...longOf() }, planCount(p) - 1) + planWork(p) : PLAN_ENDLESS_MS);
const planSeriesId = (p, key) => `plan-${p.id}-${key}`;
// when a plan ends (0 = no end): the app works it out, so the plan reads "07:30–09:20"
const planEndAt = (p, at) => (planCount(p) > 0 ? at + planBlock(p) : 0);
function planRange(p, at = planStart(p, dayKey(Date.now()))) {
  const end = planEndAt(p, at);
  return end ? `${hm(at)}–${hm(end)}` : `${hm(at)} →`;
}
function savePlans() {
  settings.plans = settings.plans || {};
  settings.plans.v = 1;
  markPlansChanged();
  persist();
}
function putPlan(p) {
  settings.plans = { v: 1, ...(settings.plans || {}), [p.id]: p };
  savePlans();
  renderPlans();
  render();
}
function dropPlan(id) {
  if (!settings.plans) return;
  delete settings.plans[id];
  savePlans();
  renderPlans();
  render();
}
// The next start still ahead, over the coming week
function nextPlan(now = Date.now()) {
  let best = null;
  for (let d = 0; d < 8; d++) {
    const key = dayKey(addDays(startOfDay(now), d));
    for (const p of planList()) {
      if (!planOccurs(p, key) || planHandled(p, key)) continue;
      const at = planStart(p, key);
      if (at > now && (!best || at < best.at)) best = { p, key, at };
    }
  }
  return best;
}
function planWhenText(n) {
  const day = startOfDay(n.at) === startOfDay() ? '' : startOfDay(n.at) === addDays(startOfDay(), 1) ? `${t('tomorrowL')} ` : `${dayTitle(n.at)}, `;
  return `${day}${t('atTime')(hm(n.at))}`;
}
const planCountText = p => (planCount(p) > 0 ? t('seriesN')(planCount(p)) : t('endlessL'));

// The planned start that waits for an answer now (a late one may have begun before midnight)
function duePlan(now = Date.now()) {
  if (series || !isUntouched() || timer.phase !== 'work') return null;
  let best = null;
  for (const key of [dayKey(addDays(startOfDay(now), -1)), dayKey(now)]) {
    for (const p of planList()) {
      if (!planOccurs(p, key) || planHandled(p, key)) continue;
      const at = planStart(p, key);
      if (at <= now && now < at + planBlock(p) && (!best || at > best.at)) best = { p, key, at, id: planSeriesId(p, key), until: at + planBlock(p) };
    }
  }
  return best;
}
// Called from tick (about every 2 s), at start and after sync
let planChecked = 0, planArmed = 0, planArmedSent = 0;
const waitForPlanSyncUntil = Date.now() + 12000;
function planTick(force) {
  const now = Date.now();
  if (!force && now - planChecked < 2000) return;
  planChecked = now;
  if (account && !syncLoaded && now < waitForPlanSyncUntil) return;
  const today = dayKey(now);
  let changed = false;
  for (const p of planList()) {
    const at = planStart(p, p.date || today);
    // you were working at the planned time anyway, or this very run has begun: nothing to ask today
    if (planOccurs(p, today) && at <= now && now < at + planBlock(p) && (p.last || '') < today && (timer.running || planHandled(p, today))) { p.last = today; changed = true; }
    if (p.date && (now >= at + planBlock(p) || (p.last || '') >= p.date)) { delete settings.plans[p.id]; changed = true; } // a one-off plan has had its time
  }
  if (changed) { savePlans(); renderPlans(); }
  autoWatch();
  askReady();
  armPlan();
}
/* ---------- "Ready to work?" ---------- */
let readyShown = '', readyMissed = '', readyBusy = false, readyRetryAt = 0;
function settleReady(id) {
  if (readyShown === id) { readyShown = ''; api.closeAlert(); }
  if (readyMissed === id) readyMissed = '';
  if (api.closeAsk) api.closeAsk(id);
}
const pageOpened = Date.now();
// Seconds since you last touched this computer (in a browser: this page)
async function awaySeconds() {
  if (api.idleSeconds) { const s = Number(await api.idleSeconds()); return Number.isFinite(s) ? s : Infinity; }
  return document.hidden || !document.hasFocus() ? Infinity : (Date.now() - Math.max(lastInput, pageOpened)) / 1000;
}
function renderReady(d = duePlan()) {
  const box = $('#ready'), was = box.hidden;
  box.hidden = !d;
  if (d) {
    box.dataset.id = d.id;
    $('#readyQ').textContent = t('readyQ');
    $('#readySub').textContent = t('readySub')(hm(d.at), planCountText(d.p), d.p.label || '');
    $('#readyGo').textContent = t('readyGo');
    $('#readyNo').textContent = t('readyNo');
  }
  if (was !== box.hidden) fitTimer();
}
async function askReady() {
  const d = duePlan();
  renderReady(d);
  if (readyShown && readyShown !== d?.id) settleReady(readyShown); // answered here or on another device
  if (!d || ANDROID || readyBusy || Date.now() < readyRetryAt) return; // the phone's host has its own silent notification
  if (settings.readyTold === d.id && readyMissed !== d.id) return;
  readyBusy = true;
  try {
    const away = await awaySeconds();
    if (readyMissed === d.id) { if (away > 600) { readyMissed = ''; settings.readyTold = ''; } return; } // no reply: once more when you are back
    if (away > 60) return; // nobody here: not a sound
    const verified = await checkCloudBeforePlanPrompt(d.id);
    if (!verified) { readyRetryAt = Date.now() + 15000; return; }
    if (duePlan()?.id !== d.id || (await awaySeconds()) > 60) return;
    if (duePlan()?.id !== d.id) return;
    settings.readyTold = readyShown = d.id;
    persist();
    api.showAlert({
      offerId: d.id, next: 'work', title: t('readyQ'), body: t('readySub')(hm(d.at), planCountText(d.p), d.p.label || ''),
      goLabel: t('readyGo'), noLabel: t('readyNo'), okLabel: t('readyLater'), setLabel: t('readySet'),
      sound: settings.sound && Date.now() - d.at < 60000, repeatSec: 0, autoHide: Math.min(d.until - Date.now(), 5 * 60000), theme: effectiveTheme(), lang: settings.lang,
    });
  } catch {} finally { readyBusy = false; }
}
function answerReady(id, choice) {
  if (choice === 'no' || choice === 'start') settleReady(id);
  else if (readyShown === id) readyShown = '';
  if (choice === 'expire') { readyMissed = id; return; }
  if (choice === 'settings') { api.focusWindow(); $('.tab[data-view="plan"]').click(); return; }
  const d = duePlan();
  if (!d || d.id !== id) return; // settled meanwhile
  if (choice === 'start') startPlan(d);
  if (choice === 'no') { changePlanDay(d.p, d.key, true); renderReady(); toast(t('readyOff')); }
}
function startPlan({ p, key, id }) {
  resumeDay();
  // the plan's task, or none yet: yesterday's text in the field is not a guess worth keeping (the app will ask)
  $('#label').value = p.label || '';
  if (p.label) commitLabel(true);
  series = { id, start: Date.now(), count: planCount(p), work: planWork(p), brk: planBrk(p), ...longOf(), logged: 0, pausedAt: 0, label: p.label || '', auto: 1, ack: 1 };
  seriesPos = '';
  p.last = key;
  if (p.date) delete settings.plans[p.id];
  api.closeAlert();
  if (api.closeAsk) api.closeAsk(id);
  applySeries(true);
  savePlans();
  persistNow();
  syncPush();
  render();
  renderPlans();
  renderReady(null);
}
function bindReady() {
  $('#readyGo').addEventListener('click', () => answerReady($('#ready').dataset.id, 'start'));
  $('#readyNo').addEventListener('click', () => answerReady($('#ready').dataset.id, 'no'));
}
// A run some older version pressed Start on by itself, with nobody confirming it: not a run for us
const unattended = s => !!s && !!s.auto && !s.ack;
/* ---------- Left from versions before 2.25: a run that had started by itself ----------
   Its question ("were you there?") is still asked once; "no" takes back what it logged. */
let autoAsking = false;
function autoWatch() {
  const pd = settings.autoPend;
  if (!pd || Date.now() - pd.start <= 3 * 86400e3) return;
  settings.autoPend = null; // too old to ask about
  if (api.closeAsk) api.closeAsk(pd.id);
  persist();
}
// "No": nothing of these runs counts, today's plan is off on every device, the timer stops (it never starts over)
function cancelAutoRuns(ids) {
  const runs = new Set(ids.filter(Boolean));
  if (!runs.size) return;
  sessions = sessions.filter(s => !runs.has(s.series));
  for (const id of runs) recordPlanChoice(id, true);
  if (settings.autoPend && runs.has(settings.autoPend.id)) settings.autoPend = null;
  if (series && runs.has(series.id)) {
    series = null;
    seriesPos = '';
    setPhase('work');
  }
  api.closeAlert();
  for (const id of runs) if (api.closeAsk) api.closeAsk(id);
  persistNow();
  syncPush();
  renderStats();
  renderPlans();
  render();
  toast(t('autoCancelled'));
}
// An answer given in the phone's notification (the page may have been closed then)
function autoAnswer(a) {
  if (!a || !a.id) return;
  const pd = settings.autoPend;
  settleReady(a.id);
  if (a.yes) {
    rememberStartedPlan(a.series);
    // started from the notification: take the run over, or log what it did while the page was closed
    if (validSeries(a.series) && !series && !timer.running && !sessions.some(s => s.series === a.id)) {
      series = { logged: 0, pausedAt: 0, ...a.series, ack: 1 };
      seriesPos = '';
      applySeries(true);
    }
    if (series && series.id === a.id) series.ack = 1;
    planTick(true);
    if (pd && pd.id === a.id) settings.autoPend = null;
    persist();
    render();
    return;
  }
  cancelAutoRuns([a.id, ...(pd && pd.id === a.id ? pd.earlier || [] : [])]);
}
function autoAck() {
  const pd = settings.autoPend;
  settings.autoPend = null;
  if (pd && series && series.id === pd.id) series.ack = 1;
  if (!pd && series && series.auto) series.ack = 1;
  if (api.closeAsk && (pd || series)) api.closeAsk(pd ? pd.id : series.id);
  persist();
}
async function autoPresent() {
  const pd = settings.autoPend;
  if (!pd || autoAsking || isSkippedRun(pd.id) || (account && !syncLoaded && Date.now() < waitForPlanSyncUntil)) return;
  if (Date.now() - pd.start < 5 * 60000 && !pd.earlier) { autoAck(); return; } // here when it started
  autoAsking = true;
  if (!await checkCloudBeforePlanPrompt(pd.id, true)) { autoAsking = false; return; }
  if (isSkippedRun(pd.id) || settings.autoPend?.id !== pd.id) { autoAsking = false; return; }
  const running = series && series.id === pd.id;
  const ok = await confirmModal(t('autoQ')(hm(pd.first || pd.start)), t(running ? 'autoText' : 'autoTextDone'), t('autoYes'),
    { safe: true, cancel: t('autoNo'), planId: pd.id });
  autoAsking = false;
  if (isSkippedRun(pd.id)) return;
  if (ok) { autoAck(); return; }
  cancelAutoRuns([pd.id, ...(pd.earlier || [])]);
}
function bindAuto() {
  if (api.onAutoAnswer) api.onAutoAnswer(autoAnswer);
  const touch = () => { if (settings.autoPend && !autoAsking) setTimeout(autoPresent, 0); };
  document.addEventListener('pointerdown', touch, true);
  document.addEventListener('keydown', touch, true);
}
// Wake-ups for the next start while the timer is idle: the PC host (phase-due) and the phone alarm
function armPlan() {
  if (ANDROID) return; // the phone gets it with the timer state (syncHost → state.plan)
  const idle = !series && !timer.running;
  const n = idle ? nextPlan() : null;
  const at = n ? n.at : 0;
  if (at === planArmed && Date.now() - planArmedSent < 60000) return; // re-sent each minute: a timer may have reset the wake-up
  planArmed = at;
  planArmedSent = Date.now();
  if (idle && api.schedule) api.schedule(at ? Math.max(0, at - Date.now()) : 0);
}
// The phone's host asks by itself while the page is closed: the start due now and the ones of the coming week
function hostPlan() {
  if (series || timer.running) return null;
  const now = Date.now(), due = duePlan(now), items = due ? [due] : [];
  for (let d = 0; d < 8; d++) {
    const key = dayKey(addDays(startOfDay(now), d));
    for (const p of planList()) {
      if (!planOccurs(p, key) || planHandled(p, key)) continue;
      const at = planStart(p, key);
      if (at > now) items.push({ p, key, at, id: planSeriesId(p, key), until: at + planBlock(p) });
    }
  }
  if (!items.length) return null;
  return {
    title: t('readyQ'), yes: settings.lang === 'ru' ? 'Да, начать' : 'Yes, start', no: settings.lang === 'ru' ? 'Нет, не сегодня' : 'Not today',
    items: items.sort((a, b) => a.at - b.at).slice(0, 12).map(({ p, at, id, until }) => ({
      id, at, until, body: t('readySub')(hm(at), planCountText(p), p.label || ''),
      series: { id, start: at, count: planCount(p), work: planWork(p), brk: planBrk(p), ...longOf(), logged: 0, pausedAt: 0, label: p.label || '', auto: 1, ack: 1 },
    })),
  };
}
/* ---------- The Plan tab ---------- */
const DOW_ORDER = [1, 2, 3, 4, 5, 6, 0];
function daysText(p) {
  if (p.date) return p.date === dayKey(Date.now()) ? t('today') : p.date === dayKey(addDays(startOfDay(), 1)) ? t('tomorrowL') : fmtDate(p.date);
  const d = (p.days || []).slice().sort((a, b) => DOW_ORDER.indexOf(a) - DOW_ORDER.indexOf(b));
  if (d.length === 7) return t('everyDay');
  if (d.length === 5 && !d.includes(0) && !d.includes(6)) return t('weekdays');
  if (d.length === 2 && d.includes(0) && d.includes(6)) return t('weekends');
  // runs of days in a row read as a range, like an alarm clock: "Mon–Thu", "Mon–Wed, Sat"
  const pos = d.map(x => DOW_ORDER.indexOf(x)), name = i => t('daysMon')[i];
  const parts = [];
  for (let i = 0; i < pos.length;) {
    let j = i;
    while (j + 1 < pos.length && pos[j + 1] === pos[j] + 1) j++;
    parts.push(j - i >= 2 ? `${name(pos[i])}–${name(pos[j])}` : pos.slice(i, j + 1).map(name).join(', '));
    i = j + 1;
  }
  return parts.join(', ');
}
// the next start of one plan (null when there is none in the coming week)
function nextOf(p, now = Date.now()) {
  for (let d = 0; d < 8; d++) {
    const key = dayKey(addDays(startOfDay(now), d));
    if (!planOccurs(p, key) || p.last === key) continue;
    const at = planStart(p, key);
    if (at > now) return { p, key, at };
  }
  return null;
}
function skipWord(key) {
  const d = startOfDay(parseDay(key));
  return d === startOfDay() ? t('skipToday') : d === addDays(startOfDay(), 1) ? t('skipTomorrow') : t('skipDay')(t('daysMon')[(new Date(d).getDay() + 6) % 7]);
}
function renderPlans() {
  const box = $('#planList');
  if (!box) return;
  const list = planList();
  const n = nextPlan();
  if (!CLASSIC) { planSheet(list, n); return; }
  const today = dayKey(Date.now());
  $('#planNext').innerHTML = n ? `${esc(t('planNextL'))} <b>${esc(planWhenText(n))}–${planEndAt(n.p, n.at) ? hm(planEndAt(n.p, n.at)) : '…'}</b>` : esc(t('planNone'));
  // a card: "07:21 —— 09:11", the days (and task) under it, and one quiet "skip today"
  setHTML(box, list.length ? list.map(p => {
    const st = planStart(p, today), end = planEndAt(p, st);
    const nx = p.on === false ? null : nextOf(p);
    const skippedToday = p.on !== false && !p.date && planSkipped(p, today) && planOn(p, today) && (p.last || '') < today && planStart(p, today) + planBlock(p) > Date.now(); // can still be brought back
    // a one-off plan has nothing to skip: its key removes it
    const act = p.date ? `<button class="plan-skip plan-rm" data-act="skip">${esc(t('planRemove'))}</button>`
      : skippedToday ? `<button class="plan-skip" data-act="unskip">${esc(t('skippedToday'))}</button>`
      : nx ? `<button class="plan-skip" data-act="skip" data-k="${nx.key}">${esc(skipWord(nx.key))}</button>` : '';
    return `<div class="plan${p.on === false ? ' off' : ''}" data-key="${esc(p.id)}">
      <div class="plan-span"><span class="pt">${esc(p.time)}</span><i class="plan-line"></i><span class="pt${end ? '' : ' inf'}">${end ? hm(end) : '∞'}</span></div>
      <button class="toggle${p.on === false ? '' : ' on'}" data-act="onoff" title="${esc(t('planOnOff'))}"></button>
      <div class="plan-info"><span class="plan-days">${esc(daysText(p))}</span>${p.label ? ` · ${esc(p.label)}` : ''}</div>
      <div class="plan-act">${act}</div>
    </div>`;
  }).join('') : `<div class="empty-state">${t('planEmpty')}</div>`);
}

let peState = null; // the plan being edited
function openPlanEdit(p, day = '') {
  const d = new Date(Date.now() + 3600000);
  peState = p ? JSON.parse(JSON.stringify(p)) : {
    id: newId(), time: `${pad(d.getHours())}:00`, days: [1, 2, 3, 4, 5], date: '', count: settings.seriesCount > 0 ? settings.seriesCount : 2,
    work: settings.work, brk: settings.brk, label: '', on: true, // the task is picked on the day, unless you name it here
  };
  peState.isNew = !p;
  peState.mode = peState.date ? 'once' : (Array.isArray(peState.days) && peState.days.length === 7 ? 'daily' : 'days');
  if (day) { peState.mode = 'once'; peState.date = day; if (day !== dayKey(Date.now())) peState.time = '09:00'; }
  if (!peState.date) peState.date = dayKey(addDays(startOfDay(), 1));
  if (!Array.isArray(peState.days) || !peState.days.length) peState.days = [1, 2, 3, 4, 5];
  $('#peProject').value = peState.label || '';
  renderPlanEdit();
  $('#planEdit').hidden = false;
}
function closePlanEdit() { $('#planEdit').hidden = true; peState = null; closeCalendar(); closeTimePicker(); }
function renderPlanEdit() {
  const s = peState;
  $('#peTitle').textContent = s.isNew ? t('planNew') : t('planEditT');
  $('#peTime').textContent = s.time;
  const st = planStart({ time: s.time }, dayKey(Date.now()));
  const end = planEndAt(s, st);
  $('#peEnd').textContent = end ? hm(end) : '∞';
  $('#peEnd').classList.toggle('inf', !end);
  $$('#peRepeat button').forEach(b => b.classList.toggle('on', b.dataset.v === s.mode));
  $('#peDaysRow').hidden = s.mode !== 'days';
  $('#peDateRow').hidden = s.mode !== 'once';
  $('#peDays').innerHTML = DOW_ORDER.map(x => `<button type="button" class="pe-day${s.days.includes(x) ? ' on' : ''}" data-d="${x}">${esc(t('daysMon')[(x + 6) % 7])}</button>`).join('');
  $('#peDate span').textContent = s.date === dayKey(Date.now()) ? t('today') : s.date === dayKey(addDays(startOfDay(), 1)) ? t('tomorrowL') : fmtDate(s.date);
  $('#peCount').textContent = planCountText(s);
  $('#peWork').textContent = `${s.work} ${t('min')}`;
  $('#peBrk').textContent = `${s.brk} ${t('min')}`;
  $('#peBrkRow').hidden = planCount(s) === 1;
  $('#peDelete').hidden = s.isNew;
  const recent = projectList().filter(p => !p.hidden).slice(0, 6);
  const cur = projKey($('#peProject').value);
  // first: no task yet — the timer asks on the day it runs
  $('#peChips').innerHTML = `<button type="button" class="at-chip pe-later${cur ? '' : ' on'}" data-name="">${esc(t('peLater'))}</button>`
    + recent.map(p => `<button type="button" class="at-chip${p.key === cur ? ' on' : ''}" data-name="${esc(p.name)}">${esc(p.name)}</button>`).join('');
  $('#peSave').disabled = s.mode === 'days' && !s.days.length;
}
function savePlanEdit() {
  const s = peState;
  const p = { id: s.id, time: s.time, count: planCount(s), work: s.work, brk: s.brk, label: cleanName($('#peProject').value), on: s.on !== false };
  if (s.mode === 'once') { p.date = s.date; p.days = []; } else { p.days = s.mode === 'daily' ? [0, 1, 2, 3, 4, 5, 6] : s.days.slice().sort(); p.date = ''; }
  // a time that has already passed today does not start backwards right after saving
  const today = dayKey(Date.now());
  if (planOccurs(p, today) && planStart(p, today) <= Date.now()) p.last = today;
  else if (s.last && s.last !== today) p.last = s.last;
  if (p.on && clashStop(p, p.id)) return; // the editor stays open: change the time and save again
  closePlanEdit();
  putPlan(p);
  const n = nextPlan();
  if (n && n.p.id === p.id && !autoTell(n.at)) toast(t('planSaved')(planWhenText(n)));
}
/* ---------- Two runs at once are not allowed ----------
   A plan (or a quick start) whose time meets another plan, or the run going on now. An endless plan
   counts as its first session: after that it can be stopped at any time. */
function planClash(np, selfId) {
  const len = p => (planCount(p) > 0 ? planBlock(p) : planWork(p));
  const now = Date.now();
  for (let d = 0; d < 15; d++) {
    const key = dayKey(addDays(startOfDay(now), d));
    if (!planOccurs(np, key)) continue;
    const a0 = planStart(np, key), a1 = a0 + len(np);
    if (a1 <= now) continue;
    for (const p of planList()) {
      if (p.id === np.id || p.id === selfId || p.on === false) continue;
      for (const dd of [-1, 0, 1]) { // a run late in the evening can reach past midnight
        const k2 = dayKey(addDays(parseDay(key), dd));
        if (!planOccurs(p, k2) || (p.skip || []).includes(k2)) continue;
        const b0 = planStart(p, k2), b1 = b0 + len(p);
        if (b1 > now && a0 < b1 && b0 < a1) return { p, at: b0, end: planCount(p) > 0 ? b1 : 0 };
      }
    }
    if (d === 0 && series && series.count > 0) {
      const end = seriesWorkStart(series, series.count - 1) + series.work;
      if (a0 < end && end > now) return { cur: true, at: series.start, end };
    }
  }
  return null;
}
function clashStop(np, selfId) {
  const c = planClash(np, selfId);
  if (!c) return false;
  const when = c.end ? `${hm(c.at)}–${hm(c.end)}` : `${hm(c.at)} →`;
  const what = c.cur ? t('clashCur')(when) : t('clashPlan')(when, c.p.date ? (c.p.date === dayKey(Date.now()) ? t('today') : dayTitle(planStart(c.p, c.p.date))) : daysText(c.p));
  confirmModal(t('clashQ'), what, t('gotIt'), { noCancel: true, safe: true });
  return true;
}
// The first time a start is set ahead: say plainly that the timer will start by itself
function autoTell(at) {
  if (settings.askTold) return false;
  settings.askTold = 1;
  persist();
  confirmModal(t('autoTellQ')(planWhenText({ at })), t('autoTellText'), t('gotIt'), { noCancel: true, safe: true });
  return true;
}
function bindPlans() {
  $('#btnPlanAdd').addEventListener('click', () => openPlanEdit(null));
  $('#planBox').addEventListener('click', e => { const d = e.target.closest('.pl-day'); if (d) openPlanEdit(null, d.dataset.day); });
  $('#planList').addEventListener('click', e => {
    const row = e.target.closest('.plan');
    if (!row) return;
    const p = (settings.plans || {})[row.dataset.key];
    if (!p) return;
    if (e.target.closest('[data-act="onoff"]')) { p.on = p.on === false; savePlans(); renderPlans(); render(); return; }
    const sk = e.target.closest('[data-act="skip"]');
    if (sk) { changePlanDay(p, p.date || sk.dataset.k, true); return; }
    if (e.target.closest('[data-act="unskip"]')) { changePlanDay(p, dayKey(Date.now()), false); return; }
    openPlanEdit(p);
  });
  const step = (k, d) => {
    const s = peState;
    if (k === 'count') { const v = planCount(s) + d; s.count = v < 0 ? 12 : v > 12 ? 0 : v; }
    if (k === 'work') s.work = Math.min(180, Math.max(5, s.work + d * 5));
    if (k === 'brk') s.brk = Math.min(60, Math.max(5, s.brk + d * 5));
    renderPlanEdit();
  };
  $('#planEdit').addEventListener('click', e => {
    if (e.target.id === 'planEdit') { closePlanEdit(); return; }
    const b = e.target.closest('button');
    if (!b || !peState) return;
    if (b.dataset.step) step(b.dataset.step, Number(b.dataset.d));
    else if (b.closest('#peRepeat')) { peState.mode = b.dataset.v; if (peState.mode === 'days' && peState.days.length === 7) peState.days = [1, 2, 3, 4, 5]; renderPlanEdit(); }
    else if (b.dataset.d != null && b.classList.contains('pe-day')) {
      const x = Number(b.dataset.d);
      peState.days = peState.days.includes(x) ? peState.days.filter(y => y !== x) : [...peState.days, x];
      renderPlanEdit();
    } else if (b.id === 'peTime') {
      const [h, m] = peState.time.split(':').map(Number);
      askTime(b, { h, m }, v => { if (v && peState) { peState.time = `${pad(v.h)}:${pad(v.m)}`; renderPlanEdit(); } });
    } else if (b.id === 'peDate') {
      openCalendar(b, peState.date, v => {
        const today = dayKey(Date.now());
        if (peState) { peState.date = v && v >= today ? v : today; renderPlanEdit(); }
      });
    } else if (b.classList.contains('at-chip')) { $('#peProject').value = b.dataset.name; renderPlanEdit(); }
    else if (b.id === 'peCancel') closePlanEdit();
    else if (b.id === 'peDelete') { const id = peState.id; closePlanEdit(); dropPlan(id); }
  });
  $('#peProject').addEventListener('input', () => { if (peState) renderPlanEdit(); });
  $('#peForm').addEventListener('submit', e => { e.preventDefault(); if (peState) savePlanEdit(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && peState && $('#cal').hidden && !tpState) closePlanEdit(); });
}

/* ---------- "What are you working on?" ----------
   A plan knows when you work, not always on what. When a planned start begins without a task,
   the app asks once (on the device you are looking at, when you look), and the answer goes to
   the whole run, including sessions already logged. The same card names a series afterwards. */
let taResolve = null;
function askTask({ title, sub = '', current = '', laterLabel }) {
  $('#taTitle').textContent = title;
  $('#taSub').textContent = sub;
  $('#taSub').hidden = !sub;
  $('#taInput').value = '';
  $('#taLater').textContent = laterLabel || t('cancel');
  const list = projectList().filter(p => !p.hidden).slice(0, 8);
  const cur = projKey(current);
  $('#taChips').innerHTML = list.map(p => `<button type="button" class="at-chip${p.key === cur ? ' on' : ''}" data-name="${esc(p.name)}">${esc(p.name)}</button>`).join('');
  $('#taskAsk').hidden = false;
  if (!ANDROID) setTimeout(() => $('#taInput').focus(), 40);
  return new Promise(res => { taResolve = res; });
}
function closeTask(v) {
  $('#taskAsk').hidden = true;
  if (taResolve) { const r = taResolve; taResolve = null; r(v); }
}
function bindTask() {
  $('#taskAsk').addEventListener('click', e => {
    if (e.target.id === 'taskAsk' || e.target.closest('#taLater')) { closeTask(null); return; }
    const c = e.target.closest('.at-chip');
    if (c) closeTask(c.dataset.name);
  });
  $('#taForm').addEventListener('submit', e => { e.preventDefault(); const v = cleanName($('#taInput').value); closeTask(v || null); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && taResolve) closeTask(null); });
}
// Gives a whole series one task name: its logged sessions, and the run itself if it is the current one
function nameSeries(id, name) {
  name = cleanName(name);
  if (!name) return;
  const key = projKey(name);
  if (!projectList().some(p => p.key === key)) meta(key, name);
  sessions.forEach(s => { if (s.series === id) s.label = name; });
  if (series && series.id === id) { series.label = name; $('#label').value = name; }
  persistNow();
  render();
  renderLabelMeta();
  if (view === 'stats') renderStats();
}
// Asked once per run and device; "Later" also counts (the run can still be named from the history)
const taskAsked = new Set();
let taskAsking = false;
function maybeAskTask() {
  if (taskAsking || !winVisible || document.hidden || !series || !String(series.id || '').startsWith('plan-')) return;
  if (series.label || $('#label').value.trim() || taskAsked.has(series.id)) return;
  if (!$('#modal').hidden || peState || atState) return;
  const id = series.id;
  taskAsked.add(id);
  taskAsking = true;
  askTask({ title: t('taQ'), sub: t('taSub')(hm(series.start)), laterLabel: t('taLater') }).then(name => {
    taskAsking = false;
    if (name) { nameSeries(id, name); toast(t('taSet')(name)); }
  });
}
/* ---------- "Start later" on the timer page: a one-off plan ---------- */
// Picking a time is all it takes now: it is saved, synced, and starts by itself.
function renderWhen() {
  const el = $('#seriesWhenText');
  if (!el) return;
  const n = nextPlan();
  const txt = n ? hm(n.at) : '';
  $('#seriesWhen').title = n ? `${planWhenText(n)} · ${planCountText(n.p)}` : t('startAt');
  if (el.textContent !== txt) el.textContent = txt;
  $('#seriesWhenX').hidden = true; // skipping lives in the plan panel now
  $('#seriesWhen').classList.toggle('set', !!n);
  // another day: a small mark after the time, "+1" for tomorrow or the weekday
  const later = !!n && startOfDay(n.at) !== startOfDay();
  $('#seriesWhen').classList.toggle('later', later);
  $('#seriesWhen').dataset.day = !later ? '' : startOfDay(n.at) === addDays(startOfDay(), 1) ? '+1' : t('daysMon')[(new Date(n.at).getDay() + 6) % 7];
}
function bindWhen() {
  // The clock is the quick way, as before: pick a time and the timer starts then, once (nothing to
  // edit). The plan (schedules) is a tab of its own, on the PC and on the phone alike.
  $('#seriesWhen').addEventListener('click', e => { e.preventDefault(); quickStart($('#seriesWhen')); });
  $('#view-plan').appendChild($('#planBox'));
  $('#seriesWhenX').addEventListener('click', cancelNext);
  $('#planPanel').addEventListener('click', e => { if (e.target.closest('#planSkip')) { cancelNext(); return; } if (e.target.id === 'planPanel' || e.target.closest('#planClose')) closePlanPanel(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && planOpen && !peState && $('#modal').hidden) closePlanPanel(); });
}
function quickStart(anchor) {
  const quick = planList().find(p => p.quick);
  const init = quick ? { h: Number(quick.time.slice(0, 2)), m: Number(quick.time.slice(3)) } : null;
  askTime(anchor, init, v => {
    if (!v) { if (quick) dropPlan(quick.id); return; }
    const d = new Date();
    d.setHours(v.h, v.m, 0, 0);
    if (d.getTime() <= Date.now() + 30000) d.setDate(d.getDate() + 1);
    const np = {
      id: newId(), quick: true, time: `${pad(v.h)}:${pad(v.m)}`, date: dayKey(d.getTime()), days: [],
      count: settings.simple ? 0 : settings.seriesCount > 0 ? settings.seriesCount : 0, work: settings.work, brk: settings.brk,
      label: $('#label').value.trim(), on: true,
    };
    if (clashStop(np, quick && quick.id)) return; // two runs at once: not saved, the user hears why
    if (quick) delete settings.plans[quick.id]; // one quick start at a time: the new time replaces it
    putPlan(np);
    autoTell(d.getTime()) || toast(t('planSaved')(planWhenText({ at: d.getTime() })));
  }, { now: !!quick, nowLabel: t('quickOff'), extra: { label: t('schedL'), fn: openSchedule }, okLabel: (h, m) => t('startAtGo')(`${pad(h)}:${pad(m)}`) });
}
let planOpen = false;
// The full schedule: its own tab, on the PC and on the phone
function openSchedule() { $('.tab[data-view="plan"]').click(); }
function openPlanPanel() {
  planOpen = true;
  renderPlans();
  $('#planPanel').hidden = false;
}
function closePlanPanel() { planOpen = false; $('#planPanel').hidden = true; }
// × next to the time: a one-off plan goes away, a weekly one skips just this time
function cancelNext() {
  const n = nextPlan();
  if (!n) return;
  changePlanDay(n.p, n.key, true);
  toast(t('planSkipped')(planWhenText(n)));
}
// Little reactions to presses (phone): restart a CSS animation on the pressed thing.
// Theme change: the new theme spreads from the pressed button as a growing circle
function setThemeAnimated(val, e) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!document.startViewTransition || reduce || val === settings.theme) { setValue('theme', val); return; }
  const r0 = e && e.currentTarget ? e.currentTarget.getBoundingClientRect() : null;
  const x = r0 ? r0.left + r0.width / 2 : innerWidth / 2, y = r0 ? r0.top + r0.height / 2 : innerHeight / 2;
  const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const tr = document.startViewTransition(() => setValue('theme', val));
  tr.ready.then(() => document.documentElement.animate(
    { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
    { duration: 560, easing: 'cubic-bezier(.4, 0, .2, 1)', pseudoElement: '::view-transition-new(root)' }
  )).catch(() => {});
}
// A finished work session, like a planted tree: "+50 min" rises from the ring and the ring glows once
function celebrate(ms) {
  if (!winVisible) return;
  // phone: over the ring; PC in the simple mode: over the day bar, which then fills
  const face = CLASSIC ? $('#face') : $('#simpleDay');
  const chip = document.createElement('span');
  chip.className = 'plus-chip';
  chip.textContent = '+' + fmtDur(Math.round(ms / 1000));
  face.appendChild(chip);
  setTimeout(() => chip.remove(), 1900);
  kick(face, 'done-pulse');
  if (!CLASSIC) { MO.jolt(1.3); if (view === 'timer') MO.bloom($('#btnStart'), 420); }
}
// Text that changes softly: the old value fades out and the new one rises in
function swapText(el, txt) {
  if (!el || el.textContent === txt) return;
  const first = !el.textContent;
  el.textContent = txt;
  if (!first) kick(el, 'swap');
}
function roll(el, up) {
  if (!el) return;
  el.classList.remove('roll-up', 'roll-down');
  void el.offsetWidth;
  el.classList.add(up ? 'roll-up' : 'roll-down');
}
// Puts new markup into a list without rebuilding what did not change: same elements stay, only
// changed text and attributes are touched. Rebuilding replayed hover fades and entrance animations
// every time a list refreshed itself under the cursor.
function setHTML(el, html) {
  if (!el) return;
  if (el._html === html) return;
  el._html = html;
  const tpl = document.createElement('template');
  tpl.innerHTML = html;
  morphChildren(el, tpl.content);
}
function morphChildren(to, from) {
  const a = Array.from(to.childNodes), b = Array.from(from.childNodes);
  for (let i = 0; i < b.length; i++) {
    const nb = b[i], na = a[i];
    if (!na) { to.appendChild(nb); continue; }
    const key = n => (n.nodeType === 1 ? n.tagName + '|' + (n.dataset.key || n.dataset.exe || n.dataset.id || '') : '#' + n.nodeType);
    if (key(na) !== key(nb)) { to.replaceChild(nb, na); continue; }
    if (na.nodeType === 3 || na.nodeType === 8) { if (na.nodeValue !== nb.nodeValue) na.nodeValue = nb.nodeValue; continue; }
    if (na.nodeType !== 1) continue;
    for (const at of Array.from(na.attributes)) if (!nb.hasAttribute(at.name)) na.removeAttribute(at.name);
    for (const at of Array.from(nb.attributes)) if (na.getAttribute(at.name) !== at.value) na.setAttribute(at.name, at.value);
    if (na.tagName === 'INPUT' || na.tagName === 'svg' || na.tagName === 'SVG') { if (na.outerHTML !== nb.outerHTML) to.replaceChild(nb, na); continue; }
    morphChildren(na, nb);
  }
  for (let i = a.length - 1; i >= b.length; i--) if (a[i].parentNode === to) to.removeChild(a[i]);
}
function kick(el, cls) {
  if (!el) return;
  el.classList.remove(cls);
  void el.offsetWidth;
  el.classList.add(cls);
}

/* ---------- Add time by hand: work done without the timer, from memory ---------- */
let atState = null;
// The same card adds time by hand and edits an entry of the history (its name, length and day).
function openAddTime(label, editId) {
  const ed = editId ? sessions.find(x => x.id === editId) : null;
  const m = ed ? Math.round(ed.dur / 60) : 60;
  atState = { h: Math.floor(m / 60), m: m % 60, day: workKey(ed ? ed.start : Date.now()), edit: ed ? ed.id : '' };
  $('#atProject').value = ed ? (ed.label || '') : label != null ? label : $('#label').value.trim();
  $('#atForm h3').textContent = ed ? t('editEntry') : t('atTitle');
  $('#atSave').textContent = ed ? t('saveL') : t('atSave');
  renderAddTime();
  $('#addTime').hidden = false;
  if (!ANDROID && label == null) setTimeout(() => $('#atProject').focus(), 30);
}
function closeAddTime() {
  $('#addTime').hidden = true;
  closeCalendar();
  atState = null;
}
function renderAddTime() {
  const s = atState;
  $('#atH').textContent = `${s.h} ${t('h')}`;
  $('#atM').textContent = `${s.m} ${t('min')}`;
  $('#atDay').querySelector('span').textContent = s.day === workKey(Date.now()) ? t('today') : fmtDate(s.day);
  const recent = projectList().filter(p => !p.hidden).sort((a, b) => (b.last || 0) - (a.last || 0)).slice(0, 6);
  const cur = projKey($('#atProject').value);
  $('#atChips').innerHTML = recent.map(p =>
    `<button type="button" class="at-chip${p.key === cur ? ' on' : ''}" data-name="${esc(p.name)}">${esc(p.name)}</button>`).join('');
  $$('#atQuick button').forEach(b => {
    const v = Number(b.dataset.min);
    b.textContent = v < 60 ? `${v} ${t('min')}` : `${v / 60} ${t('h')}`;
    b.classList.toggle('on', v === s.h * 60 + s.m);
  });
  $('#atSave').disabled = s.h * 60 + s.m < 1;
}
function saveAddTime() {
  const s = atState;
  const dur = (s.h * 60 + s.m) * 60;
  if (dur < 60) return;
  const now = Date.now();
  // Today: it just ended. Another day: it ends at 20:00 that day (never in the future).
  const lastEnd = s.day === workKey(now) ? now : Math.min(now, parseDay(s.day) + 20 * 3600000);
  // a long entry must not reach back into the day before
  const begin = Math.max(lastEnd - dur * 1000, dayBegin(parseDay(s.day))), end = begin + dur * 1000;
  const label = cleanName($('#atProject').value);
  if (s.edit) {
    const x = sessions.find(y => y.id === s.edit);
    closeAddTime();
    if (!x) return;
    // same time of day, on the chosen day; the length and the name as set
    x.start = addDays(x.start, Math.round((parseDay(s.day) - workDay(x.start)) / 86400000));
    x.dur = dur;
    x.end = x.start + dur * 1000;
    x.label = label;
    sessions.sort((a, b) => a.start - b.start);
    persistNow();
    render();
    if (view === 'stats') renderStats();
    if (view === 'projects') renderProjects();
    toast(t('edited'));
    return;
  }
  sessions.push({ id: newId(), start: begin, end, dur, label, full: false, manual: true });
  sessions.sort((a, b) => a.start - b.start);
  closeAddTime();
  persistNow();
  render();
  renderLabelMeta();
  if (view === 'stats') renderStats();
  if (view === 'projects') renderProjects();
  toast(t('atAdded')(fmtDur(dur)));
}
function bindAddTime() {
  const step = (k, d) => {
    if (k === 'h') atState.h = Math.min(16, Math.max(0, atState.h + d));
    else {
      atState.m += d * 5;
      if (atState.m >= 60) { atState.m = 0; atState.h = Math.min(16, atState.h + 1); }
      if (atState.m < 0) { atState.m = atState.h > 0 ? 55 : 0; if (atState.h > 0) atState.h--; }
    }
    renderAddTime();
  };
  $('#addTime').addEventListener('click', e => {
    if (e.target.id === 'addTime') { closeAddTime(); return; }
    const b = e.target.closest('button');
    if (!b || !atState) return;
    if (b.dataset.step) step(b.dataset.step, Number(b.dataset.d));
    else if (b.dataset.min) { const v = Number(b.dataset.min); atState.h = Math.floor(v / 60); atState.m = v % 60; renderAddTime(); }
    else if (b.dataset.name != null && b.classList.contains('at-chip')) { $('#atProject').value = b.dataset.name; renderAddTime(); }
    else if (b.id === 'atDay') {
      openCalendar(b, atState.day, v => {
        const today = workKey(Date.now());
        atState.day = v && v <= today ? v : today; // no future days
        renderAddTime();
      });
    } else if (b.id === 'atCancel') closeAddTime();
  });
  $('#atProject').addEventListener('input', () => { if (atState) renderAddTime(); });
  $('#atForm').addEventListener('submit', e => { e.preventDefault(); if (atState) saveAddTime(); });
  $('#btnAddTime').addEventListener('click', () => openAddTime());
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && atState && $('#cal').hidden) closeAddTime(); });
}

/* ---------- CSV import (our own export format, RU ";" or EN ",") ---------- */
function parseCsvLine(line, sep) {
  const out = [];
  let cur = '', q = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (q) {
      if (c === '"' && line[i + 1] === '"') { cur += '"'; i++; }
      else if (c === '"') q = false;
      else cur += c;
    } else if (c === '"') q = true;
    else if (c === sep) { out.push(cur); cur = ''; }
    else cur += c;
  }
  out.push(cur);
  return out;
}

const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
// Same start minute and same task = the same session (lengths may differ by CSV rounding).
// The same work = the same key. A series session is identified by its series and start alone:
// two devices running one series may have different task names typed in (that logged it twice).
const sessionKey = s => (s.series ? `${s.series}|${Math.round(s.start / 60000)}` : `${Math.round(s.start / 60000)}|${projKey(s.label)}`);
// Drops twins already in the history; the earliest logged (smaller id) stays, as in sync.
function dedupeSessions() {
  const best = new Map();
  for (const s of sessions) { const k = sessionKey(s), b = best.get(k); if (!b || String(s.id) < String(b.id)) best.set(k, s); }
  if (best.size === sessions.length) return false;
  const keep = new Set(best.values());
  sessions = sessions.filter(s => keep.has(s));
  return true;
}

// Our own CSV export (RU ";" or EN ","): Date, Start, End, Minutes, Task.
function sessionsFromCsv(text) {
  const lines = text.split(/\r?\n/).filter(l => l.trim());
  if (!lines.length) return null;
  const sep = (lines[0].match(/;/g) || []).length >= (lines[0].match(/,/g) || []).length ? ';' : ',';
  const out = [];
  for (const line of lines) {
    const [date, from, to, mins, task] = parseCsvLine(line, sep);
    const dm = /^(\d{4})-(\d{2})-(\d{2})$/.exec((date || '').trim());
    const fm = /^(\d{1,2}):(\d{2})$/.exec((from || '').trim());
    const tm = /^(\d{1,2}):(\d{2})$/.exec((to || '').trim());
    const minutes = parseFloat(String(mins || '').replace(',', '.'));
    if (!dm || !fm || !(minutes > 0)) continue; // header or junk
    const start = new Date(+dm[1], +dm[2] - 1, +dm[3], +fm[1], +fm[2]).getTime();
    const dur = Math.round(minutes * 60);
    let end = start + dur * 1000;
    if (tm) {
      let e2 = new Date(+dm[1], +dm[2] - 1, +dm[3], +tm[1], +tm[2]).getTime();
      if (e2 < start) e2 += 86400000; // crossed midnight
      end = e2;
    }
    out.push({ start, end, dur, label: cleanName(task || '') });
  }
  return out;
}

// CSV import; duplicates (same start minute and task) are skipped, so re-importing never doubles.
async function importFile(file) {
  let text;
  try { text = (await file.text()).replace(/^﻿/, ''); } catch { toast(t('importBad')); return; }
  const found = sessionsFromCsv(text);
  if (!found) { toast(t('importBad')); return; }
  const seen = new Set(sessions.map(sessionKey));
  let added = 0;
  for (const s of found) {
    const k = sessionKey(s);
    if (seen.has(k)) continue;
    seen.add(k);
    sessions.push({ id: newId(), ...s, full: s.dur >= settings.work * 60 });
    added++;
  }
  if (!added) { toast(t('importNone')); return; }
  sessions.sort((a, b) => a.start - b.start);
  await persistNow();
  render();
  renderLabelMeta();
  if (view === 'stats') renderStats();
  if (view === 'projects') renderProjects();
  toast(t('imported')(added));
}

/* ---------- Responsive timer view ----------
   When the window is too short, parts disappear in a fixed order (least important first).
   Each step is decided from the full layout, so shrinking never brings a hidden part back;
   only growing the window can. Works at any zoom: WebView2 zoom changes CSS px itself. */
const FIT_STEPS = ['test', 'meta', 'when', 'series', 'today', 't-md', 'brk', 'work', 'label', 't-sm', 'phase'];
let fitLevel = -1;

function fitTimer() {
  if (CLASSIC) return;
  const v = $('#view-timer');
  if (!v.classList.contains('active')) return;
  const main = $('main');
  let level = 0;
  const apply = n => {
    FIT_STEPS.forEach((s, i) => v.classList.toggle(`fit-${s}`, i < n));
  };
  apply(0);
  while (level < FIT_STEPS.length && v.offsetHeight > main.clientHeight + 1) {
    level++;
    apply(level);
  }
  if (level !== fitLevel) fitLevel = level;
}

/* ================= Apps (time in programs) ================= */
let appStats = [];
let appCands = [];

function fmtLong(sec) {
  const h = sec / 3600;
  if (h >= 10) {
    const s = (Math.round(h * 10) / 10).toString();
    return `${settings.lang === 'ru' ? s.replace('.', ',') : s} ${t('h')}`;
  }
  return fmtDur(sec);
}
// The program's own icon when Windows gives one, otherwise a coloured letter.
function avatar(name, exe, icon) {
  if (icon && icon.startsWith('data:image/png;base64,')) return `<div class="app-ico has-img"><img src="${icon}" alt="" draggable="false"></div>`;
  let hsh = 0;
  for (const c of exe) hsh = (hsh * 31 + c.charCodeAt(0)) >>> 0;
  const letter = (name.trim()[0] || '?').toUpperCase();
  return `<div class="app-ico" style="--h:${hsh % 360}">${esc(letter)}</div>`;
}


/* ---------- Working in a tracked program with no timer: offer to start it ----------
   After five minutes of active work in one of your programs (short pauses don't count) while the
   timer stands, a small window asks whether to start it. Once per stretch of work: no reply or
   "Not now" waits until you leave that program for a while. */
let appOffer = null, appOfferChecking = false, offerPrograms = [];
const appOfferEligible = () => settings.appOffer !== false && !series && !timer.running &&
  isUntouched() && timer.phase === 'work';
const mutedOffers = () => settings.appOfferMuted || {};
const offerMuted = exe => Object.hasOwn(mutedOffers(), exe);
function setOfferMuted(exe, name, muted) {
  const programs = { ...mutedOffers() };
  if (muted) Object.defineProperty(programs, exe, { value: name, enumerable: true });
  else delete programs[exe];
  settings.appOfferMuted = programs;
  persistNow();
  renderAppOfferPrograms();
}
function renderAppOfferPrograms() {
  const programs = new Map(Object.entries(mutedOffers()));
  for (const a of offerPrograms) programs.set(a.exe, a.name || a.exe);
  const rows = [...programs].sort((a, b) => a[1].localeCompare(b[1], settings.lang));
  setHTML($('#offerProgramList'), rows.length ? rows.map(([exe, name]) =>
    `<label class="set offer-program"><span>${esc(name)}</span><input type="checkbox" data-offer-exe="${esc(exe)}"
       aria-label="${esc(t('offerPrograms') + ' · ' + name)}"${offerMuted(exe) ? '' : ' checked'}></label>`).join('')
    : `<div class="set-desc">${esc(t('offerNoPrograms'))}</div>`);
}
function bindAppOffers() {
  if (ANDROID || api.web) return;
  $('#offerPrograms').addEventListener('toggle', async e => {
    if (!e.currentTarget.open) return;
    try { offerPrograms = (await api.appsStats()) || []; } catch {}
    renderAppOfferPrograms();
  });
  $('#offerProgramList').addEventListener('change', e => {
    const exe = e.target.dataset.offerExe;
    if (!exe) return;
    const name = offerPrograms.find(p => p.exe === exe)?.name || mutedOffers()[exe] || exe;
    setOfferMuted(exe, name, !e.target.checked);
  });
}
async function checkAppOffer() {
  if (ANDROID || api.web || !api.appsNow || !appOfferEligible() || appOffer || appOfferChecking || readyShown) return;
  appOfferChecking = true;
  try {
    const n = await api.appsNow();
    if (!appOfferEligible() || appOffer || !n?.exe || !(n.streak >= 300) || offerMuted(n.exe)) return;
    const day = dayKey(Date.now());
    const dayRecord = settings.appOfferShown;
    const shown = dayRecord?.day === day && Array.isArray(dayRecord.exes) ? dayRecord.exes : [];
    if (shown.includes(n.exe)) return;
    const id = newId();
    const offer = { id, exe: n.exe, name: n.name || n.exe };
    appOffer = offer;
    settings.appOfferShown = { day, exes: [...shown, n.exe] };
    persistNow();
    setTimeout(() => { if (appOffer === offer) appOffer = null; }, 125000);
    api.showAlert({
      offerId: id, setLabel: t('offerSetHere'), next: 'work', title: t('offerTitle')(offer.name), body: t('offerBody'),
      goLabel: t('offerGo'), okLabel: t('offerTodayOff'), sound: false, repeatSec: 0,
      theme: effectiveTheme(), lang: settings.lang,
    });
  } catch {} finally { appOfferChecking = false; }
}
function handleAppOffer(action) {
  if (typeof action !== 'string' || !action.startsWith('offer:')) return false;
  const [, id, choice] = action.split(':');
  if (id.startsWith('plan-')) { answerReady(id, choice === 'dismiss' ? 'later' : choice); return true; }
  if (id === 'focus') { if (choice === 'settings') { api.focusWindow(); $('.tab[data-view="focus"]').click(); } return true; }
  if (!appOffer || appOffer.id !== id) return true;
  const { exe, name } = appOffer;
  appOffer = null;
  if (choice === 'mute') setOfferMuted(exe, name, true);
  if (choice === 'settings') openOfferSettings(exe);
  if (choice === 'start' && appOfferEligible()) toggle();
  return true;
}
// The gear on the offer: the main window opens on the list of programs, this one lit up
async function openOfferSettings(exe) {
  api.focusWindow();
  const box = $('#offerPrograms');
  goSettingsAt('#appOfferRow');
  try { offerPrograms = (await api.appsStats()) || []; } catch {}
  box.open = true;
  renderAppOfferPrograms();
  setTimeout(() => {
    const row = box.querySelector(`[data-offer-exe="${CSS.escape(exe)}"]`)?.closest('.set');
    if (!row) return;
    row.scrollIntoView({ block: 'center', behavior: 'smooth' });
    row.classList.remove('hint-flash'); void row.offsetWidth; row.classList.add('hint-flash');
  }, 400);
}
async function loadApps() {
  // a phone does not count programs: it shows what the computers sent through sync
  await refreshPrograms();
  syncApps();
}
// Period shown in the programs list: 1 = today, 7, 30, 90 days, 0 = all time (same codes as the card)
const APP_RANGES = [1, 7, 30, 90, 0];
const rangeLabel = r => t({ 1: 'adToday', 7: 'ad7', 30: 'ad30', 90: 'ad90', 0: 'adAll' }[r]);
// Seconds over the last r workdays, active or open (the host counts by calendar days, so they are re-cut here)
function appActive(a, r, open = openTime()) {
  if (!r) return (open ? Math.max(a.total?.run || 0, a.total?.active || 0) : a.total?.active) || 0;
  const from = dayKey(addDays(workDay(), 1 - r));
  let sec = 0;
  for (const [key, d] of appDays(a, from, open)) if (key >= from) sec += d.sec;
  return sec;
}
function renderApps() {
  const r = APP_RANGES.includes(settings.appsRange) ? settings.appsRange : 1;
  const secs = new Map(appStats.map(a => [a, appActive(a, r)]));
  const act = a => secs.get(a);
  const list = [...appStats].sort((a, b) => (act(b) - act(a)) || (b.total.active - a.total.active));
  const btn = $('#appsRange span');
  if (btn) btn.textContent = rangeLabel(r);
  $('#appsRange').hidden = !list.length;
  setHTML($('#appList'), list.length ? list.map(a => `<div class="app" data-exe="${esc(a.exe)}">
      ${avatar(a.name, a.exe, a.icon)}
      <div class="app-main">
        <div class="app-name"><span>${esc(a.name)}</span>${a.running ? `<span class="dot" title="${esc(t('running'))}"></span>` : ''}</div>
      </div>
      <div class="app-total${act(a) >= 60 ? '' : ' none'}">${act(a) >= 60 ? fmtLong(act(a)) : '—'}</div>
    </div>`).join('') : `<div class="empty-state">${t(!account ? 'appsNoneOut' : ANDROID || api.web ? 'appsNoneA' : 'appsNone')}${account ? '' : `<div><button class="ghost" type="button" data-signin>${esc(t('signIn'))}</button></div>`}</div>`);
  if (adExe) renderAppDetail();
  if (!CLASSIC) renderWave();
  $('#appsNote').hidden = !list.length;
  paintTimeNotes();
}

/* ---------- Active or open time: one quiet word with a menu, the same next to every number it changes ---------- */
const timeWord = open => open ? waveWord('Открытое время', 'Open time') : waveWord('Активное время', 'Active time');
const timeRule = open => open ? waveWord('Всё время, пока программа открыта, даже в фоне', 'All the time a program is open, even in the background')
  : waveWord('Только пока вы работаете в окне программы', 'Only while you work in the program’s window');
function paintTimeNotes() {
  const open = openTime();
  $$('.time-pick').forEach(b => { b.querySelector('span').textContent = timeWord(open); b.title = timeRule(open); });
  // how to change it is said until it was changed once
  const hint = settings.timeUsed ? '' : ' ' + (open ? waveWord('Можно переключить на активное.', 'You can switch to active time.') : waveWord('Можно переключить на всё открытое время.', 'You can switch to all open time.'));
  $('#appsNote span:last-child').textContent = `${timeRule(open)}.${hint}`;
}
function pickTime(anchor) {
  if (menuState) { closeMenu(); return; }
  openMenu(anchor, [false, true].map(v => ({ value: v ? 'open' : 'active', label: timeWord(v), sub: timeRule(v), on: v === openTime() })), v => {
    settings.appsTime = v;
    settings.timeUsed = true;
    persist();
    renderApps();
  });
}

/* ---------- Small quiet menu (period of the programs list) ---------- */
let menuState = null;
function openMenu(anchor, items, onPick) {
  const m = $('#menu');
  m.innerHTML = items.map(i => `<button class="menu-i${i.on ? ' on' : ''}" data-v="${esc(String(i.value))}">${i.sub ? `<span>${esc(i.label)}<small>${esc(i.sub)}</small></span>` : esc(i.label)}${i.on ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>' : ''}</button>`).join('');
  m.hidden = false;
  menuState = { onPick, anchor };
  anchor.classList.add('open');
  const r = anchor.getBoundingClientRect();
  const w = m.offsetWidth, h = m.offsetHeight;
  const x = Math.min(Math.max(10, r.left < innerWidth / 3 ? r.left : r.right - w), innerWidth - w - 10);
  let y = r.bottom + 6;
  if (y + h > innerHeight - 10) y = Math.max(10, r.top - h - 6);
  m.style.left = `${x}px`;
  m.style.top = `${y}px`;
}
function closeMenu() {
  if (!menuState) return;
  menuState.anchor.classList.remove('open');
  $('#menu').hidden = true;
  menuState = null;
}
function bindMenu() {
  $('#menu').addEventListener('click', e => {
    const b = e.target.closest('.menu-i');
    if (!b || !menuState) return;
    const pick = menuState.onPick;
    closeMenu();
    pick(b.dataset.v);
  });
  document.addEventListener('mousedown', e => { if (menuState && !e.target.closest('#menu') && !e.target.closest('.range-pick')) closeMenu(); });
  // over a card, Escape closes the menu first and the card with the next press
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && menuState) { e.stopImmediatePropagation(); closeMenu(); } }, true);
  document.addEventListener('click', e => { const b = e.target.closest('.time-pick'); if (b) pickTime(b); });
  $('.ad-card').addEventListener('scroll', closeMenu, { passive: true });
  addEventListener('resize', closeMenu);
  $('main').addEventListener('scroll', closeMenu, { passive: true });
  $('#appsRange').addEventListener('click', e => {
    if (menuState) { closeMenu(); return; }
    const cur = APP_RANGES.includes(settings.appsRange) ? settings.appsRange : 1;
    openMenu(e.currentTarget, APP_RANGES.map(v => ({ value: v, label: rangeLabel(v), on: v === cur })), v => {
      settings.appsRange = Number(v);
      persist();
      renderApps();
    });
  });
}

let appInstalled = [];
let pickItems = [];

/* A name typed in Russian finds the program too ("премьер", "фотошоп", "дискорд"): both sides are
   reduced to how their consonants sound. */
const CYR = { а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'e', ж: 'zh', з: 'z', и: 'i', й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'h', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'sh', ы: 'y', э: 'e', ю: 'yu', я: 'ya' };
const soundWords = s => s.toLowerCase().replace(/[а-яё]/g, c => CYR[c] || '').split(/[^a-z0-9]+/)
  .map(w => w.replace(/ph/g, 'f').replace(/ch/g, 'h').replace(/c(?=[eiy])/g, 's').replace(/[cq]/g, 'k').replace(/x/g, 'ks').replace(/w/g, 'v')
    .replace(/[aeiouy]/g, '').replace(/(.)\1+/g, '$1')).filter(Boolean);
function soundsLike(q, name) {
  const want = soundWords(q), have = soundWords(name);
  return want.join('').length > 1 && want.every(w => have.some(h => h.startsWith(w)));
}

function renderCandidates() {
  if (pickerBusy) return; // still looking: what you typed is used when the list comes
  const q = $('#appSearch').value.trim().toLowerCase();
  const here = trackedHere(), tracked = { has: exe => here.has(exe) };
  const russian = /[а-яё]/.test(q);
  const match = c => !q || c.name.toLowerCase().includes(q) || c.exe.includes(q) || russian && soundsLike(q, `${c.name} ${c.exe}`);
  const running = appCands.filter(c => !tracked.has(family(c.exe, c.name).exe) && match(c));
  const runSet = new Set(running.map(c => c.exe));
  const rest = appInstalled.filter(c => !tracked.has(family(c.exe, c.name).exe) && !runSet.has(c.exe) && match(c));
  pickItems = [];
  const block = (title, list) => {
    if (!list.length) return '';
    const rows = list.map(c => {
      pickItems.push(c);
      return `<button class="cand" data-i="${pickItems.length - 1}">${avatar(c.name, c.exe, c.icon)}<span class="cand-text"><span class="cand-name">${esc(c.name)}</span><span class="cand-exe">${esc(c.exe)}</span></span><span class="cand-add">+</span></button>`;
    }).join('');
    return `<div class="cand-group">${esc(title)}</div>${rows}`;
  };
  const html = block(t('appsPick'), running) + block(q ? t('appsFound') : t('appsAll'), rest);
  $('#appCandidates').innerHTML = html || `<div class="empty-state">${q ? t('appsNothing') : t('appsNoCand')}</div>`;
}

async function openPicker() {
  $('#appPicker').hidden = false;
  $('#btnAddApp').style.display = 'none';
  $('#appSearch').value = '';
  pickerBusy = true;
  pickerWait();
  setTimeout(() => $('#appSearch').focus(), 60);
  const [run, all] = await Promise.all([api.appsCandidates(), api.appsInstalled()]);
  appCands = run || [];
  appInstalled = all || [];
  pickerBusy = false;
  renderCandidates();
  pickerIcons();
  // the list sits at the very bottom of Stats and opens below the fold
  if (!$('#appPicker').hidden) $('#appPicker').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}

async function addApp(c) {
  if (!c) return;
  await addProgram(c);
  renderCandidates();
  toast(t('appsAdded')(c.name));
}
function closePicker() {
  $('#appPicker').hidden = true;
  $('#btnAddApp').style.display = '';
}

/* ================= Launch with Windows ================= */
let autostartOn = false;
function renderAutostart() { $('#autostartToggle').classList.toggle('on', autostartOn); }


/* ---------- Undo / redo: Ctrl+Z, Ctrl+Shift+Z or Ctrl+Y ----------
   Every save compares settings, history and projects with the last saved state. A change made right
   after a click or a key press is a step that can be undone; changes that come on their own (a session
   logged by the timer, sync) only move the baseline, so undo never eats them. A step stores only
   what changed (settings keys, sessions by id, projects by name) and undo puts back just that. */
const UNDO_SKIP = new Set(['look4', 'u', 'uk', 'waveUsed', 'autoPend', 'autoTold', 'askTold', 'readyTold', 'appsGone', 'simpleStats', 'statsDays', 'hints', 'modeAsked', 'endlessDefault', 'endless3', 'appsRange', 'appsTime', 'timeUsed', 'heatRange', 'chartMode']);
let lastPush = 0, undoBase = null, undoStack = [], redoStack = [], undoBusy = false, lastInput = 0;
function undoState() {
  const st = {}, ss = new Map(), pr = {};
  for (const k of Object.keys(settings)) if (!UNDO_SKIP.has(k)) st[k] = JSON.stringify(settings[k]);
  for (const s of sessions) ss.set(String(s.id), JSON.stringify(s));
  for (const k of Object.keys(projects || {})) pr[k] = JSON.stringify(projects[k]);
  return { st, ss, pr };
}
function undoDiff(a, b) {
  const d = { st: {}, ss: {}, pr: {} };
  let n = 0;
  for (const k of new Set([...Object.keys(a.st), ...Object.keys(b.st)])) if (a.st[k] !== b.st[k]) { d.st[k] = [a.st[k], b.st[k]]; n++; }
  for (const [id, v] of b.ss) if (a.ss.get(id) !== v) { d.ss[id] = [a.ss.get(id), v]; n++; }
  for (const [id, v] of a.ss) if (!b.ss.has(id)) { d.ss[id] = [v, undefined]; n++; }
  for (const k of new Set([...Object.keys(a.pr), ...Object.keys(b.pr)])) if (a.pr[k] !== b.pr[k]) { d.pr[k] = [a.pr[k], b.pr[k]]; n++; }
  return n ? d : null;
}
function undoMerge(a, b) {
  for (const part of ['st', 'ss', 'pr']) for (const k of Object.keys(b[part])) a[part][k] = k in a[part] ? [a[part][k][0], b[part][k][1]] : b[part][k];
}
function undoTrack() {
  if (undoBusy) return;
  const cur = undoState();
  if (undoBase) {
    const d = undoDiff(undoBase, cur);
    if (d && Date.now() - lastInput < 2500) {
      const top = undoStack[undoStack.length - 1];
      if (top && lastPush === lastInput) undoMerge(top, d); // one click, several saves: one step
      else undoStack.push(d);
      lastPush = lastInput;
      if (undoStack.length > 60) undoStack.shift();
      redoStack = [];
    }
  }
  undoBase = cur;
}
// side = 0 puts back the "before" values (undo), 1 the "after" ones (redo)
function undoApply(d, side) {
  const val = v => (v === undefined ? undefined : JSON.parse(v));
  const changed = Object.keys(d.st);
  for (const k of changed) { const v = val(d.st[k][side]); if (v === undefined) delete settings[k]; else settings[k] = v; }
  const ids = Object.keys(d.ss);
  if (ids.length) {
    const map = new Map(sessions.map(s => [String(s.id), s]));
    for (const id of ids) { const v = val(d.ss[id][side]); if (v === undefined) map.delete(id); else map.set(id, v); }
    sessions = [...map.values()].sort((a, b) => a.start - b.start);
  }
  for (const k of Object.keys(d.pr)) { const v = val(d.pr[k][side]); if (v === undefined) delete projects[k]; else projects[k] = v; }
  if (changed.includes('lang')) { applyI18n(); renderLabelMeta(); }
  if (['theme', 'accent', 'tint'].some(k => changed.includes(k))) applyTheme();
  if (changed.includes('simple')) applyMode();
  if (changed.includes('alwaysOnTop')) api.alwaysOnTop(settings.alwaysOnTop);
  if (changed.includes('zoom')) applyZoom();
  if ((changed.includes('work') && timer.phase === 'work') || (changed.includes('brk') && timer.phase === 'break')) { if (isUntouched()) setPhase(timer.phase); }
  undoBusy = true;
  persistNow();
  undoBusy = false;
  undoBase = undoState();
  renderPlans(); renderStats(); renderApps(); if (view === 'projects') renderProjects(); render();
}
function undoStep(redo) {
  const from = redo ? redoStack : undoStack, to = redo ? undoStack : redoStack;
  undoTrack(); // a change still waiting to be saved becomes a step first
  const d = from.pop();
  if (!d) { toast(t(redo ? 'redoNone' : 'undoNone')); return; }
  undoApply(d, redo ? 1 : 0);
  to.push(d);
  toast(t(redo ? 'redone' : 'undone'));
}
function bindUndo() {
  const mark = () => { lastInput = Date.now(); };
  ['pointerdown', 'change', 'input'].forEach(ev => document.addEventListener(ev, mark, true));
  document.addEventListener('keydown', e => {
    const k = e.key.toLowerCase(), mod = e.ctrlKey || e.metaKey;
    const isUndo = mod && !e.altKey && (k === 'z' || k === 'я' || k === 'y' || k === 'н');
    if (!isUndo) { mark(); return; }
    // inside a text field the field keeps its own undo
    const el = document.activeElement;
    if (el && (el.isContentEditable || (el.tagName === 'INPUT' && !/^(button|checkbox|radio|range)$/.test(el.type)) || el.tagName === 'TEXTAREA')) return;
    e.preventDefault();
    undoStep(k === 'y' || k === 'н' || e.shiftKey);
  }, true);
}

/* ---------- Gentle hints: the app notices a habit and shows a faster way, once ----------
   Each hint shows only once, at most one a day, and only at the moment it is about. */
const hintsData = () => settings.hints || (settings.hints = {});
function hintCount(id) { const h = hintsData(); h[`n_${id}`] = (h[`n_${id}`] || 0) + 1; persist(); checkHints(id); }
function goSettingsAt(sel) {
  $('.tab[data-view="settings"]').click();
  setTimeout(() => {
    const row = $(sel) && $(sel).closest('.set');
    if (!row) return;
    row.scrollIntoView({ block: 'center', behavior: 'smooth' });
    row.classList.remove('hint-flash'); void row.offsetWidth; row.classList.add('hint-flash');
  }, 250);
}
const HINTS = {
  // changes the break by hand again and again: a long break may be what they want
  longBreak: { on: 'brk', when: h => !settings.longOn && (h.n_brk || 0) >= 5, text: 'hintLong', act: 'hintLongAct', go: () => goSettingsAt('.toggle[data-key="longOn"]') },
  // keeps looking at a program's chart: the chart can log forgotten work
  appRange: { on: 'appDetail', when: h => (h.n_appDetail || 0) >= 3, text: 'hintRange' },
  // nothing tracked yet on the PC: pick the programs you work in
  trackApps: { on: 'boot', when: h => !ANDROID && !api.web && !appStats.length && (h.n_boot || 0) >= 3, text: 'hintTrack', act: 'hintTrackAct',
    go: () => { $('.tab[data-view="stats"]').click(); setTimeout(() => $('#btnAddApp').click(), 300); } },
  // a long break after it is on: where it lives (none needed)
};
function checkHints(on) {
  const h = hintsData();
  if (!winVisible || settings.simple && on !== 'brk') return;
  if (Date.now() - (h.last || 0) < 20 * 3600e3) return;
  for (const [id, x] of Object.entries(HINTS)) {
    if (x.on !== on || h[`s_${id}`] || !x.when(h)) continue;
    h[`s_${id}`] = h.last = Date.now();
    persist();
    showHint(t(x.text), x.act && t(x.act), x.go);
    return;
  }
}
let hintT = null;
function showHint(text, act, go) {
  let el = $('#hintCard');
  if (!el) {
    el = document.createElement('div');
    el.id = 'hintCard';
    el.className = 'hint-card';
    el.innerHTML = '<span class="hc-ico">💡</span><span class="hc-t"></span><button class="hc-go"></button><button class="hc-x" aria-label="×">×</button>';
    document.body.appendChild(el);
    el.querySelector('.hc-x').addEventListener('click', () => hideHint());
  }
  el.querySelector('.hc-t').textContent = text;
  const b = el.querySelector('.hc-go');
  b.hidden = !act;
  b.textContent = act || '';
  b.onclick = () => { hideHint(); go && go(); };
  el.classList.remove('out');
  el.hidden = false;
  clearTimeout(hintT);
  hintT = setTimeout(hideHint, 16000);
}
function hideHint() {
  const el = $('#hintCard');
  if (!el || el.hidden) return;
  el.classList.add('out');
  setTimeout(() => { el.hidden = true; }, 260);
}
/* ================= Settings changes ================= */
function changeSetting(key, dir) {
  if (key === 'zoom') { setZoom(settings.zoom + dir * ZOOM.step); return; }
  const lim = LIMITS[key];
  if (key === 'seriesCount') {
    // − / + on an endless run brings back the last count; a count never goes below one (∞ is its own switch)
    settings.seriesCount = settings.seriesCount > 0 ? Math.min(lim.max, Math.max(1, settings.seriesCount + dir)) : (settings.seriesLast || 2);
    settings.seriesLast = settings.seriesCount;
    persist(); render(); return;
  }
  const v = Math.round((settings[key] + dir * lim.step) * 10) / 10;
  settings[key] = Math.min(lim.max, Math.max(lim.min, v));
  if (key === 'brk') hintCount('brk');
  if ((key === 'work' && timer.phase === 'work') || (key === 'brk' && timer.phase === 'break')) {
    if (isUntouched()) setPhase(timer.phase);
  }
  persist();
  render();
}
function setEndless(on) {
  if (settings.seriesCount > 0) settings.seriesLast = settings.seriesCount;
  settings.seriesCount = on ? 0 : (settings.seriesLast || 2);
  persist();
  render();
}

function setValue(key, val) {
  settings[key] = val;
  if (key === 'lang') { applyI18n(); renderSync(); renderLabelMeta(); renderApps(); if (view === 'projects') renderProjects(); }
  if (key === 'theme' || key === 'accent' || key === 'tint') applyTheme();
  if (key === 'simple') { applyMode(); if (!CLASSIC) MO.page(view); }
  if (key === 'alwaysOnTop') api.alwaysOnTop(val);
  persist();
  render();
}

let animT = null;
function animateView() {
  if (CLASSIC) return;
  const v = $(`#view-${view}`);
  $$('.view.anim').forEach(x => x.classList.remove('anim'));
  v.classList.add('anim');
  clearTimeout(animT);
  animT = setTimeout(() => v.classList.remove('anim'), 1100);
}

// Zoom is done by WebView2 itself, so CSS px, media queries and the responsive layout follow it.
function applyZoom() {
  api.zoom(settings.zoom);
}
function setZoom(z) {
  z = Math.round(Math.min(ZOOM.max, Math.max(ZOOM.min, z)) * 10) / 10;
  if (z === settings.zoom) return;
  if (api.growWindow) api.growWindow(z / settings.zoom); // the window grows with the interface
  settings.zoom = z;
  applyZoom();
  renderSteppers();
  toast(`${t('scale')} ${Math.round(z * 100)}%`);
  persist();
  if (view === 'stats') renderStats();
}

/* ================= Toast ================= */
let toastT = null;
function toast(msg, action, onAction) {
  const el = $('#toast');
  el.querySelector('span').textContent = msg;
  const b = el.querySelector('button');
  b.hidden = !action;
  b.textContent = action || '';
  b.onclick = action ? () => { el.classList.remove('show', 'act'); onAction(); } : null;
  el.classList.toggle('act', !!action);
  el.classList.add('show');
  clearTimeout(toastT);
  toastT = setTimeout(() => el.classList.remove('show', 'act'), action ? 4500 : 1800);
}

/* ================= CSV ================= */
async function exportCsv() {
  const ru = settings.lang === 'ru';
  const sep = ru ? ';' : ',';
  const q = s => `"${String(s).replace(/"/g, '""')}"`;
  const lines = [t('csvHead')];
  [...sessions].sort((a, b) => a.start - b.start).forEach(s => {
    const mins = (s.dur / 60).toFixed(1);
    lines.push([dayKey(s.start), hm(s.start), hm(s.end), ru ? mins.replace('.', ',') : mins, q(s.label || '')].join(sep));
  });
  const ok = await api.exportCsv(lines.join('\r\n'), `yaytsa-timer-${dayKey(Date.now())}.csv`);
  if (ok) toast(t('exported'));
}

/* ================= Focus: sites and apps closed while you work =================
   One synced object, settings.focus: what to close (presets + your own sites), when (the work
   phases, the whole series, by a schedule, or by hand for a while) and how firm it is (lift at
   once, after a pause, or not at all). Every device works out "closed now?" on its own from the
   same settings and the same synced timer, so the PC and the phone close and open together.
   The lists each device needs (hosts names, tab titles, Android packages, PC programs) are kept
   in the object too (d, k, a, x), so the phone's background service needs no copy of the presets. */
// main: always on the panel; the rest is found by the search under it (q: other spellings to find them by)
const FOCUS_SITES = [
  { id: 'youtube', main: true, name: 'YouTube', q: ['ютуб', 'ютюб', 'yt'], d: ['youtube.com', 'www.youtube.com', 'm.youtube.com', 'music.youtube.com', 'youtu.be'], k: ['youtube'], a: ['com.google.android.youtube', 'app.revanced.android.youtube'] },
  { id: 'instagram', main: true, name: 'Instagram', q: ['инстаграм', 'инста', 'insta'], d: ['instagram.com', 'www.instagram.com'], k: ['instagram'], a: ['com.instagram.android'] },
  { id: 'telegram', main: true, name: 'Telegram', q: ['телеграм', 'телега', 'тг', 'tg'], d: ['web.telegram.org', 'webk.telegram.org', 'webz.telegram.org'], k: ['telegram web'], a: ['org.telegram.messenger', 'org.telegram.messenger.web', 'org.thunderdog.challegram', 'org.telegram.plus', 'tw.nekomimi.nekogram', 'com.exteragram.messenger', 'com.radolyn.ayugram'], x: ['telegram.exe', 'ayugram.exe', 'kotatogram.exe', '64gram.exe', 'materialgram.exe', 'unigram.exe', 'telegramdesktop.exe'] },
  { id: 'tiktok', name: 'TikTok', q: ['тикток', 'тик ток', 'tik tok'], d: ['tiktok.com', 'www.tiktok.com', 'm.tiktok.com', 'vm.tiktok.com'], k: ['tiktok'], a: ['com.zhiliaoapp.musically', 'com.ss.android.ugc.trill'] },
  { id: 'vk', name: 'VK', q: ['вк', 'вконтакте', 'vkontakte', 'вк видео'], d: ['vk.com', 'www.vk.com', 'm.vk.com', 'vk.ru', 'www.vk.ru', 'm.vk.ru', 'vkvideo.ru', 'www.vkvideo.ru'], k: ['вконтакте', 'vk видео', 'vk video'], a: ['com.vkontakte.android', 'com.vk.vkvideo'] },
  { id: 'x', name: 'X', q: ['twitter', 'твиттер', 'икс'], d: ['x.com', 'www.x.com', 'twitter.com', 'www.twitter.com', 'mobile.twitter.com'], k: [' / x', 'twitter'], a: ['com.twitter.android'] },
  { id: 'facebook', name: 'Facebook', q: ['фейсбук', 'fb'], d: ['facebook.com', 'www.facebook.com', 'm.facebook.com'], k: ['facebook'], a: ['com.facebook.katana', 'com.facebook.lite'] },
  { id: 'reddit', name: 'Reddit', q: ['реддит'], d: ['reddit.com', 'www.reddit.com', 'old.reddit.com'], k: ['reddit'], a: ['com.reddit.frontpage'] },
  { id: 'twitch', name: 'Twitch', q: ['твич'], d: ['twitch.tv', 'www.twitch.tv', 'm.twitch.tv'], k: ['twitch'], a: ['tv.twitch.android.app'] },
  { id: 'pinterest', name: 'Pinterest', q: ['пинтерест'], d: ['pinterest.com', 'www.pinterest.com', 'ru.pinterest.com'], k: ['pinterest'], a: ['com.pinterest'] },
  { id: 'threads', name: 'Threads', q: ['тредс'], d: ['threads.net', 'www.threads.net', 'threads.com', 'www.threads.com'], k: ['threads'], a: ['com.instagram.barcelona'] },
  { id: 'discord', name: 'Discord', q: ['дискорд'], d: ['discord.com', 'www.discord.com'], k: ['discord'], a: ['com.discord'], x: ['discord.exe'] },
];
// small marks of the services (white on their colour), drawn here so nothing is fetched
const FOCUS_ICONS = {
  youtube: ['#ff0033', '<path fill="#fff" d="M9.6 7.8v8.4l7-4.2z"/>'],
  instagram: ['linear-gradient(45deg,#f9a03a,#e8336d 55%,#8a3ab9)', '<rect x="6" y="6" width="12" height="12" rx="3.6" fill="none" stroke="#fff" stroke-width="1.8"/><circle cx="12" cy="12" r="2.9" fill="none" stroke="#fff" stroke-width="1.8"/><circle cx="15.6" cy="8.4" r="1" fill="#fff"/>'],
  tiktok: ['#111', '<path d="M13.6 5.5v8.6a2.9 2.9 0 1 1-2.9-2.9" fill="none" stroke="#25f4ee" stroke-width="2" stroke-linecap="round" transform="translate(-.6 -.4)"/><path d="M13.6 5.5c.4 1.9 1.8 3.2 3.8 3.3" fill="none" stroke="#25f4ee" stroke-width="2" stroke-linecap="round" transform="translate(-.6 -.4)"/><path d="M13.6 5.5v8.6a2.9 2.9 0 1 1-2.9-2.9M13.6 5.5c.4 1.9 1.8 3.2 3.8 3.3" fill="none" stroke="#fe2c55" stroke-width="2" stroke-linecap="round" transform="translate(.6 .4)"/><path d="M13.6 5.5v8.6a2.9 2.9 0 1 1-2.9-2.9M13.6 5.5c.4 1.9 1.8 3.2 3.8 3.3" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>'],
  vk: ['#0077ff', '<path fill="#fff" d="M12.9 16.6c-4.8 0-7.6-3.3-7.7-8.8h2.4c.1 4 1.9 5.7 3.3 6V7.8h2.3v3.5c1.4-.2 2.8-1.7 3.3-3.5h2.2a6.6 6.6 0 0 1-3 4.3 6.9 6.9 0 0 1 3.5 4.5h-2.5a4.4 4.4 0 0 0-3.5-3.2v3.2z"/>'],
  telegram: ['#229ed9', '<path fill="#fff" d="M5.6 11.6 16.9 7.2c.6-.2 1.1.1.9.9l-1.9 9c-.1.6-.6.8-1.1.5l-3.1-2.3-1.5 1.5c-.2.2-.3.3-.6.3l.2-3.2 5.8-5.2c.3-.2-.1-.4-.4-.2l-7.1 4.5-3.1-1c-.7-.2-.7-.7.1-1z"/>'],
  x: ['#111', '<path fill="#fff" d="M15.9 6h2.2l-4.8 5.4L19 18h-4.4l-3.4-4.5L7.3 18H5.1l5.1-5.8L5 6h4.5l3.1 4.1zm-.8 10.8h1.2L8.9 7.2H7.6z"/>'],
  facebook: ['#1877f2', '<path fill="#fff" d="M13.3 19v-6.1h2.1l.3-2.4h-2.4V9c0-.7.2-1.2 1.2-1.2h1.3V5.7a17 17 0 0 0-1.9-.1c-1.9 0-3.1 1.1-3.1 3.2v1.7H8.7v2.4h2.1V19z"/>'],
  reddit: ['#ff4500', '<ellipse cx="12" cy="13.6" rx="5.6" ry="3.9" fill="#fff"/><circle cx="16.9" cy="10.6" r="1.2" fill="#fff"/><circle cx="7.1" cy="10.6" r="1.2" fill="#fff"/><path d="M12 9.7l.9-3.6 2.8.7" fill="none" stroke="#fff" stroke-width="1.1" stroke-linecap="round"/><circle cx="16.3" cy="6.9" r="1" fill="#fff"/><circle cx="10" cy="13.2" r="1" fill="#ff4500"/><circle cx="14" cy="13.2" r="1" fill="#ff4500"/><path d="M10.2 15.3c1.1.7 2.5.7 3.6 0" fill="none" stroke="#ff4500" stroke-width=".9" stroke-linecap="round"/>'],
  twitch: ['#9146ff', '<path fill="#fff" d="M7.4 5.5 6.3 8.3v9.1h3.1v1.7h1.7l1.7-1.7h2.6l3.3-3.4V5.5zm9.8 8-2 2h-3.1l-1.7 1.7v-1.7H7.8V6.7h9.4z"/><path fill="#fff" d="M11.3 8.6h1.3v3.8h-1.3zM14.6 8.6h1.3v3.8h-1.3z"/>'],
  pinterest: ['#e60023', '<path fill="#fff" d="M12.2 5C8.5 5 6.5 7.6 6.5 9.8c0 1.3.5 2.5 1.6 3 .2.1.3 0 .4-.2l.2-.7c0-.2 0-.3-.1-.4a2.7 2.7 0 0 1-.6-1.8c0-2.4 1.8-4.5 4.6-4.5 2.5 0 3.9 1.5 3.9 3.6 0 2.7-1.2 5-3 5-1 0-1.7-.8-1.5-1.8.3-1.2.8-2.5.8-3.3 0-.8-.4-1.4-1.3-1.4-1 0-1.9 1.1-1.9 2.5 0 .9.3 1.5.3 1.5l-1.2 5.3c-.3 1.4-.1 3-.1 3.2l.2.1c.1-.1 1.2-1.4 1.5-2.7l.6-2.2c.3.6 1.1 1 2 1 2.7 0 4.5-2.4 4.5-5.7C17.8 7.3 15.5 5 12.2 5z"/>'],
  threads: ['#111', '<path d="M15.3 11.3c-.2-2.2-1.6-3.3-3.6-3.3-1.6 0-2.7.8-3.2 1.8M15.4 11.4c-3.1-.6-5.7.2-5.6 2.2.1 1.4 1.5 2 2.9 1.9 1.9-.1 2.9-1.5 2.9-3.9 0-3.5-2.1-5.6-5.3-5.6-3.6 0-5.4 2.6-5.4 6s1.9 6 5.6 6c2.4 0 4.4-1 5.2-3" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>'],
  discord: ['#5865f2', '<path fill="#fff" d="M16.9 7.6a12.8 12.8 0 0 0-3.2-1l-.4.8a11.8 11.8 0 0 0-2.6 0l-.4-.8a12.8 12.8 0 0 0-3.2 1C5 10.6 4.5 13.5 4.7 16.4a13 13 0 0 0 3.9 2l.8-1.3a8.3 8.3 0 0 1-1.3-.6l.3-.2a9.3 9.3 0 0 0 7.9 0l.3.2-1.3.6.8 1.3a13 13 0 0 0 3.9-2c.3-3.4-.6-6.3-2.1-8.8zM9.6 14.6c-.8 0-1.4-.7-1.4-1.6s.6-1.6 1.4-1.6 1.4.7 1.4 1.6-.6 1.6-1.4 1.6zm4.8 0c-.8 0-1.4-.7-1.4-1.6s.6-1.6 1.4-1.6 1.4.7 1.4 1.6-.6 1.6-1.4 1.6z"/>'],
};
const FZ_GLOBE = ['var(--hover)', '<g fill="none" stroke="var(--text-2)" stroke-width="1.6"><circle cx="12" cy="12" r="7"/><path d="M5 12h14M12 5c2 2.2 2.8 4.5 2.8 7s-.8 4.8-2.8 7c-2-2.2-2.8-4.5-2.8-7s.8-4.8 2.8-7z"/></g>'];
const siteIcon = id => { const i = FOCUS_ICONS[id] || FZ_GLOBE; return `<span class="fz-ico${FOCUS_ICONS[id] ? '' : ' site'}" style="background:${i[0]}"><svg viewBox="3.5 3.5 17 17" aria-hidden="true">${i[1]}</svg></span>`; };
const FOCUS_DEFAULT = { on: false, sites: { youtube: true, instagram: true, telegram: true }, custom: [], when: 'work', sched: [], until: 0, strict: 'wait', release: 0, lockUntil: 0 };
const focusCfg = () => focusDerive({ ...FOCUS_DEFAULT, ...(settings.focus || {}) });
const cleanDomain = s => String(s || '').trim().toLowerCase().replace(/^[a-z]+:\/\//, '').replace(/^www\./, '').split(/[/?#:]/)[0];
const isDomain = d => /^([a-z0-9-]+\.)+[a-z]{2,}$/.test(d) && d.length <= 253;
// the device lists (d, k, a, x) follow the sites; called after every change of the list
function focusDerive(f) {
  const d = new Set(), k = new Set(), a = new Set(), x = new Set();
  for (const s of FOCUS_SITES) if (f.sites?.[s.id]) { s.d.forEach(v => d.add(v)); s.k.forEach(v => k.add(v)); s.a.forEach(v => a.add(v)); (s.x || []).forEach(v => x.add(v)); }
  for (const c of f.custom || []) { d.add(c); d.add('www.' + c); d.add('m.' + c); const l = c.split('.')[0]; if (l.length >= 4) k.add(l); }
  return { ...f, d: [...d], k: [...k], a: [...a], x: [...x] };
}
function saveFocus(f) {
  settings.focus = { ...focusDerive(f), u: Date.now() };
  persistNow();
  if (typeof syncPush === 'function') syncPush();
  focusTick(true);
  renderFocus();
}
const focusEmpty = f => !(f.d?.length || f.a?.length || f.x?.length);

// The block the timer gives, if any: {until, why}; until = Infinity while it is open-ended (paused)
function focusTimerBlock(f, now) {
  if (f.when !== 'work' && f.when !== 'series') return null;
  if (series) {
    const p = seriesAt(series, series.pausedAt || now);
    if (p.waiting || p.done) return null;
    if (f.when === 'series') {
      const end = series.count > 0 ? seriesWorkStart(series, series.count - 1) + series.work : 0;
      return { until: series.pausedAt || !end ? Infinity : end, why: 'series' };
    }
    return p.phase === 'work' ? { until: series.pausedAt ? Infinity : p.end, why: 'work' } : null;
  }
  if (timer.phase === 'work' && (timer.running || !isUntouched())) return { until: timer.running ? timer.endAt : Infinity, why: 'work' };
  return null;
}
const hmMin = s => { const [h, m] = String(s || '').split(':').map(Number); return h * 60 + m; };
// A schedule window open now: {until, why: 'sched'}. Windows may run past midnight (22:00–02:00).
function focusSchedBlock(f, now) {
  const d = new Date(now), m = d.getHours() * 60 + d.getMinutes(), dow = d.getDay();
  let best = null;
  for (const w of f.sched || []) {
    if (w.on === false || !Array.isArray(w.days)) continue;
    const a = hmMin(w.from), b = hmMin(w.to);
    if (!(a >= 0) || !(b >= 0) || a === b) continue;
    let end = null;
    if (a < b && w.days.includes(dow) && m >= a && m < b) end = new Date(d).setHours(0, b, 0, 0);
    if (a > b && w.days.includes(dow) && m >= a) end = addDays(startOfDay(now), 1) + b * 60000;
    if (a > b && w.days.includes((dow + 6) % 7) && m < b) end = startOfDay(now) + b * 60000;
    if (end && (!best || end > best.until)) best = { until: end, why: 'sched' };
  }
  return best;
}
// Closed now? {active, until, why} — the same rules as Focus.java on the phone
// the phone's own switch (widget, quick tile): until, Infinity while open-ended, 0 when off
const fzPhoneUntil = (now = Date.now()) => { const u = ANDROID && fzPhone ? Number(fzPhone.phoneUntil) || 0 : 0; return u > 1e15 ? Infinity : u > now ? u : 0; };
function focusState(now = Date.now(), withPhone = true) {
  const f = focusCfg();
  if (focusEmpty(f)) return { active: false, empty: true };
  const blocks = [];
  const ph = withPhone ? fzPhoneUntil(now) : 0;
  if (ph) blocks.push({ until: ph, why: 'phone' });
  if (f.until > now) blocks.push({ until: f.until, why: 'manual' });
  // the timer and the schedule only once focus is switched on (nothing closes by itself after an update)
  const tb = f.on && focusTimerBlock(f, now);
  if (tb) blocks.push(tb);
  const sb = f.on && focusSchedBlock(f, now);
  if (sb) blocks.push(sb);
  const locked = f.lockUntil > now;
  if (locked) blocks.push({ until: f.lockUntil, why: 'lock' });
  if (!blocks.length) return { active: false };
  if (f.release > now && !locked) return ph ? { active: true, until: ph, why: 'phone', locked: false } : { active: false, released: f.release };
  return { active: true, until: Math.max(...blocks.map(b => b.until)), why: blocks[0].why, locked };
}

// About once a second: strict mode holds the block to its planned end; the PC gets the list.
let focusSent = '', focusPc = null, focusNow = { active: false }, fzPhone = null;
function focusTick(force) {
  if (!settings.focus && !focusSent && !force) { if (api.focusBlock && !focusSent) { focusSent = 'off'; api.focusBlock({ on: false, domains: [], titles: [], exes: [] }); } return; }
  const f = focusCfg(), st = focusState();
  // the strict lock follows the synced block only: the phone's own switch must not lock the PC
  const sst = focusState(Date.now(), false);
  if (sst.active && f.strict === 'lock' && Number.isFinite(sst.until) && sst.until > (f.lockUntil || 0) + 1000) {
    settings.focus = { ...settings.focus, lockUntil: sst.until, u: Date.now() };
    persist();
    if (typeof syncSchedule === 'function') syncSchedule();
  }
  const changed = st.active !== focusNow.active || st.until !== focusNow.until;
  focusNow = st;
  if (changed && view === 'focus') renderFocus();
  if (changed) $('.tab[data-view="focus"]')?.classList.toggle('on', !!st.active);
  if (!api.focusBlock) return;
  const req = { on: !!st.active, keep: f.strict === 'lock', domains: f.d || [], titles: f.k || [], exes: f.x || [] };
  if(api.mac && st.active && Number.isFinite(st.until))req.until=st.until;
  const g = JSON.stringify(req);
  if (g === focusSent && !force) return;
  focusSent = g;
  Promise.resolve(api.focusBlock(req)).then(r => { focusPc = r || null; if (view === 'focus') renderFocusDevices(); }).catch(() => {});
}
function focusUntilText(st) {
  if (!Number.isFinite(st.until)) return t(st.why === 'phone' ? 'fzUntilOff' : 'fzWhileWork');
  const sameDay = startOfDay(st.until) === startOfDay();
  return t('fzUntil')((sameDay ? '' : dayTitle(st.until) + ', ') + hm(st.until));
}
// Lifting the block early: at once, after a ten-second pause, or not at all (strict)
let focusLiftT = null, focusLiftAt = 0;
function focusLift() {
  const f = focusCfg(), st = focusState();
  if (!st.active || st.locked || f.strict === 'lock') return;
  if (f.strict === 'wait' && !(focusLiftAt && Date.now() >= focusLiftAt)) {
    if (focusLiftAt) return; // counting already
    focusLiftAt = Date.now() + 10000;
    clearInterval(focusLiftT);
    focusLiftT = setInterval(() => { renderFocusHero(); if (Date.now() > focusLiftAt + 8000) { focusLiftAt = 0; clearInterval(focusLiftT); renderFocusHero(); } }, 250);
    renderFocusHero();
    return;
  }
  focusLiftAt = 0;
  clearInterval(focusLiftT);
  if (fzPhoneUntil()) { api.focusSetup && api.focusSetup('phoneOff'); fzPhone.phoneUntil = 0; }
  const synced = focusState(Date.now(), false);
  if (synced.active) saveFocus({ ...f, until: 0, release: Number.isFinite(synced.until) ? synced.until : Date.now() + 30 * 60000 });
  else { focusTick(true); renderFocus(); }
  toast(t('fzLifted'));
}
function focusFor(min) {
  const f = focusCfg();
  saveFocus({ ...f, until: Math.max(f.until || 0, Date.now()) + min * 60000, release: 0 });
}

/* ---------- the Focus tab ---------- */
const FZ_ICON = {
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.2 5 6v5.6c0 4.3 2.9 7.9 7 9.2 4.1-1.3 7-4.9 7-9.2V6z"/></svg>',
  shieldOn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.2 5 6v5.6c0 4.3 2.9 7.9 7 9.2 4.1-1.3 7-4.9 7-9.2V6z"/><path d="m9 12 2.2 2.2L15.5 10"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5.5v13M5.5 12h13"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M7 7l10 10M17 7 7 17"/></svg>',
  work: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="7.5" width="17" height="12" rx="2.6"/><path d="M9 7.5V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5M3.5 12.5h17"/></svg>',
  series: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 11a7 7 0 0 1 12-4.9L19 8M19 4v4h-4M19 13a7 7 0 0 1-12 4.9L5 16M5 20v-4h4"/></svg>',
  hand: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V12M11 11V4.5a1.5 1.5 0 0 1 3 0V12M14 11.5v-5a1.5 1.5 0 0 1 3 0V14a6.5 6.5 0 0 1-6.5 6.5h-.3a6 6 0 0 1-4.7-2.3L3.8 15.6a1.5 1.5 0 0 1 2.3-1.9L8 15.5"/></svg>',
  cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
  pc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="4.5" width="17" height="12" rx="2.5"/><path d="M9 20h6M12 16.5V20"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6.5" y="2.5" width="11" height="19" rx="2.8"/><path d="M11 18.5h2"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5.5 12.5 4 4 9-9"/></svg>',
  bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 1.5H5zM10 20.5h4"/><path d="M4 4l16 16"/></svg>',
  widget: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="17" height="7" rx="2"/></svg>',
};
let fzSchedEdit = null; // the schedule row being edited: {id, days, from, to}
function renderFocus() {
  if (!$('#view-focus')) return;
  renderFocusHero();
  const f = focusCfg(), st = focusNow, locked = st.active && (st.locked || f.strict === 'lock');
  $('#view-focus').classList.toggle('fz-locked', !!locked);
  // what to close: the three main ones always (on or off), whatever else you added after them
  const rm = (attr, val) => locked ? '' : `<button class="fz-x" ${attr}="${esc(val)}" aria-label="${esc(t('fzRemove'))}" title="${esc(t('fzRemove'))}">${FZ_ICON.x}</button>`;
  setHTML($('#fzSites'), FOCUS_SITES.filter(s => s.main).map(s => `<button class="fz-chip${f.sites?.[s.id] ? ' on' : ''}" data-fz-site="${s.id}" aria-pressed="${!!f.sites?.[s.id]}"${locked ? ' disabled' : ''}>
      ${siteIcon(s.id)}<span>${esc(s.name)}</span></button>`).join('') +
    FOCUS_SITES.filter(s => !s.main && f.sites?.[s.id]).map(s => `<span class="fz-chip on extra">${siteIcon(s.id)}<span>${esc(s.name)}</span>${rm('data-fz-unsite', s.id)}</span>`).join('') +
    (f.custom || []).map(c => `<span class="fz-chip on extra">${siteIcon('')}<span>${esc(c)}</span>${rm('data-fz-del', c)}</span>`).join(''));
  $('#fzFind').hidden = !!locked;
  if (locked) fzSuggest(false);
  // when: three plain choices; the schedule is an extra on top of any of them
  const opt = (id, ico) => `<button class="fz-opt${f.when === id ? ' on' : ''}" data-fz-when="${id}"${locked ? ' disabled' : ''}>
      <span class="fz-oi">${FZ_ICON[ico]}</span><span class="fz-ot"><b>${esc(t('fzWhen_' + id))}</b><small>${esc(t('fzWhenD_' + id))}</small></span><span class="fz-radio"></span></button>`;
  setHTML($('#fzWhen'), opt('work', 'work') + opt('series', 'series') + opt('off', 'hand'));
  const dn = DOW_ORDER.map(d => t('days')[d]);
  setHTML($('#fzSched'), (f.sched || []).map(w => fzSchedEdit && fzSchedEdit.id === w.id ? '' : `<div class="fz-win">
      <span class="fz-oi">${FZ_ICON.cal}</span><span class="fz-wt">${esc(fzDaysText(w.days))} · ${esc(w.from)}–${esc(w.to)}</span>
      ${locked ? '' : `<button class="fz-x" data-fz-edit="${esc(w.id)}" aria-label="${esc(t('fzEdit'))}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z"/></svg></button><button class="fz-x" data-fz-unsched="${esc(w.id)}" aria-label="×">${FZ_ICON.x}</button>`}</div>`).join('') +
    (fzSchedEdit ? `<div class="fz-win edit">
      <div class="fz-days">${DOW_ORDER.map((d, i) => `<button class="fz-day${fzSchedEdit.days.includes(d) ? ' on' : ''}" data-fz-day="${d}">${esc(dn[i])}</button>`).join('')}</div>
      <div class="fz-times"><input type="time" id="fzFrom" value="${esc(fzSchedEdit.from)}"><span>–</span><input type="time" id="fzTo" value="${esc(fzSchedEdit.to)}">
      <button class="ghost" id="fzSchedCancel">${esc(t('cancel'))}</button><button class="fz-save" id="fzSchedSave">${esc(t('done'))}</button></div></div>`
      : locked ? '' : `<button class="fz-addwin" id="fzAddWin">${FZ_ICON.plus}<span>${esc(t('fzAddWin'))}</span></button>`));
  $$('#fzStrict button').forEach(b => { b.classList.toggle('on', b.dataset.val === f.strict); b.disabled = !!locked; });
  renderFocusDevices();
}
function fzDaysText(days) {
  const d = [...(days || [])].sort((a, b) => DOW_ORDER.indexOf(a) - DOW_ORDER.indexOf(b));
  if (d.length === 7) return t('everyDay');
  if (d.length === 5 && !d.includes(0) && !d.includes(6)) return t('weekdays');
  return d.map(x => t('days')[x]).join(', ');
}
const FZ_SPROUT = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M11.3 14C5.8 14 3.3 10.8 3.3 6.3c5.3 0 8 2.9 8 7.7z"/><path d="M12.7 11.3c0-4.8 2.7-7.5 8-7.5 0 4.7-2.7 7.5-8 7.5z"/><rect x="11" y="10" width="2" height="10.5" rx="1"/></svg>'; // computer
function renderFocusHero() {
  const box = $('#fzHero');
  if (!box) return;
  const f = focusCfg(), st = focusNow;
  const names = [...FOCUS_SITES.filter(s => f.sites?.[s.id]).map(s => s.name), ...(f.custom || [])];
  const list = names.length ? (names.length > 3 ? `${names.slice(0, 3).join(', ')} ${t('fzMore')(names.length - 3)}` : names.join(', ')) : '';
  box.classList.toggle('on', !!st.active);
  let title, sub, acts = '';
  if (focusEmpty(f)) { title = t('fzOffTitle'); sub = t('fzPick'); }
  else if (st.active) {
    title = api.mac ? (settings.lang==='ru'?'Период фокуса':'Focus period') : t('fzOnTitle');
    sub = `${list} · ${focusUntilText(st)}`;
    if (st.locked || f.strict === 'lock') acts = `<span class="fz-note">${FZ_ICON.lock}${esc(t('fzLockedNote'))}</span>`;
    else {
      const left = focusLiftAt ? Math.ceil((focusLiftAt - Date.now()) / 1000) : 0;
      acts = `<button class="fz-lift${left <= 0 && focusLiftAt ? ' ready' : ''}" id="fzLift">${esc(focusLiftAt ? left > 0 ? t('fzLiftIn')(left) : t('fzLiftNow') : t('fzLift'))}</button>`;
    }
    if (f.until > Date.now() && !(st.locked || f.strict === 'lock')) acts += `<button class="fz-q" data-fz-for="25">+25 ${esc(t('min'))}</button>`;
  } else {
    title = t(f.on ? 'fzReadyTitle' : 'fzOffTitle2');
    sub = f.on ? `${list} · ${t(st.released ? 'fzReleased' : 'fzWhenSub_' + f.when)}` : t('fzOffSub')(list);
    acts = `<button class="fz-power${f.on ? '' : ' go'}" id="fzPower">${esc(t(f.on ? 'fzTurnOff' : 'fzTurnOn'))}</button>` +
      `<span class="fz-qL">${esc(t('fzNowFor'))}</span>` +
      [25, 60, 120].map(m => `<button class="fz-q" data-fz-for="${m}">${esc(m < 60 ? `${m} ${t('min')}` : `${m / 60} ${t('h')}`)}</button>`).join('');
  }
  setHTML(box, `<span class="fz-badge">${!CLASSIC ? FZ_SPROUT : st.active ? FZ_ICON.shieldOn : FZ_ICON.shield}</span>
    <div class="fz-title">${esc(title)}</div><div class="fz-sub">${esc(sub)}</div><div class="fz-acts">${acts}</div>`);
}
function renderFocusDevices() {
  const box = $('#fzDevices');
  if (!box) return;
  const row = (ico, name, desc, right) => `<div class="set fz-dev"><span class="set-ico">${FZ_ICON[ico]}</span><div class="set-text"><div class="set-name">${esc(name)}</div><div class="set-desc">${esc(desc)}</div></div>${right}</div>`;
  const ok = `<span class="fz-ok">${FZ_ICON.check}</span>`;
  let html = '';
  if(api.mac){macFocusPanel();html+=row('pc','Mac',settings.lang==='ru'?'Статус и разрешения вверху страницы':'See status and permissions above','')} else if (api.focusBlock) {
    const can = !focusPc || focusPc.writable;
    html += row('pc', t('fzPcName'), t(can ? 'fzPcOk' : 'fzPcAsk'), can ? ok : `<button class="ghost" id="fzGrant">${esc(t('fzAllow'))}</button>`);
  } else if (ANDROID) {
    const s = fzPhone || {};
    if (s.a11y && s.running === false && s.stopped) {
      html += row('phone', t('fzPhoneName'), t('fzPhoneStopped'), `<button class="ghost" id="fzA11y">${esc(t('fzReopen'))}</button>`);
    } else if (s.a11y) {
      html += row('phone', t('fzPhoneName'), t('fzPhoneOk'), ok);
      if (s.miui && !s.autostart) html += row('phone', t('fzAutoTitle'), t('fzAutoDesc'), `<button class="ghost" id="fzAuto">${esc(t('fzAutoGo'))}</button>`);
      html += row('bell', t('fzNotifyName'), t(s.notify ? 'fzNotifyOk' : 'fzNotifyAsk'), s.notify ? ok : `<button class="ghost" id="fzNotify">${esc(t('fzAllow'))}</button>`);
      html += row('widget', t('fzWidgetName'), t('fzWidgetDesc'), '');
    } else {
      html += row('phone', t('fzPhoneName'), t('fzPhoneOff'), '');
      const steps = [t('fzStepOpen'), t(s.miui ? 'fzStepMiui' : 'fzStepAny'), t('fzStepSwitch')];
      html += `<div class="fz-guide"><ol>${steps.map(x => `<li>${esc(x)}</li>`).join('')}</ol>` +
        (s.sdk >= 33 ? `<div class="set-desc">${esc(t('fzStepRestricted'))}</div>` : '') +
        `<div class="fz-guide-acts"><button class="fz-power go" id="fzA11y">${esc(t('fzOpenSettings'))}</button>` +
        (s.sdk >= 33 ? `<button class="fz-q" id="fzAppInfo">${esc(t('fzAppInfo'))}</button>` : '') + `</div></div>`;
    }
  } else html += row('pc', t('fzWebName'), t('fzWebDesc'), '');
  html += `<div class="set-desc fz-devnote">${esc(t(ANDROID ? 'fzNoteAndroid' : api.focusBlock ? 'fzNotePc' : 'fzNoteWeb'))}${typeof focusDenied !== 'undefined' && focusDenied ? ' ' + esc(t('fzSyncWait')) : ''}</div>`;
  setHTML(box, html);
}
/* ---------- the search: every other app and site, and your own sites ---------- */
const fzNorm = s => String(s || '').toLowerCase().replace(/ё/g, 'е').trim();
// presets not on the panel yet that match the words typed (all of them for an empty field)
function fzMatches(q) {
  const f = focusCfg(), n = fzNorm(q);
  return FOCUS_SITES.filter(s => !s.main && !f.sites?.[s.id]).filter(s => !n ||
    [s.name, s.id, ...(s.q || []), ...s.d].some(w => fzNorm(w).includes(n) || (n.length >= 3 && n.includes(fzNorm(w)) && w.length >= 3)));
}
let fzSugIdx = 0;
function fzSuggest(show) {
  const box = $('#fzSug'), input = $('#fzFindIn');
  if (!box || !input) return;
  if (!show) { box.hidden = true; return; }
  const q = input.value, list = fzMatches(q), d = cleanDomain(q), f = focusCfg();
  const items = list.map(s => ({ key: s.id, html: `${siteIcon(s.id)}<span>${esc(s.name)}</span>` }));
  if (!list.length && isDomain(d) && !(f.custom || []).includes(d)) items.push({ key: 'site:' + d, html: `${siteIcon('')}<span>${esc(t('fzFindSite')(d))}</span>` });
  fzSugIdx = Math.min(fzSugIdx, Math.max(0, items.length - 1));
  setHTML(box, (q.trim() ? '' : `<div class="fz-sug-t">${esc(t('fzFindAll'))}</div>`) +
    (items.length ? items.map((it, i) => `<button type="button" class="fz-sug-i${i === fzSugIdx ? ' on' : ''}" data-fz-pick="${esc(it.key)}">${it.html}${FZ_ICON.plus}</button>`).join('')
      : `<div class="fz-sug-none">${esc(t('fzFindNone'))}</div>`));
  box.hidden = false;
}
function fzPick(key) {
  const f = focusCfg();
  if (key.startsWith('site:')) {
    const d = key.slice(5);
    const s = FOCUS_SITES.find(x => x.d.includes(d) || x.d.includes('www.' + d));
    if (s) saveFocus({ ...f, sites: { ...f.sites, [s.id]: true } });
    else if (!(f.custom || []).includes(d)) saveFocus({ ...f, custom: [...(f.custom || []), d] });
  } else saveFocus({ ...f, sites: { ...f.sites, [key]: true } });
  const input = $('#fzFindIn');
  input.value = '';
  fzSugIdx = 0;
  if (document.activeElement === input) fzSuggest(true); else fzSuggest(false);
}
function bindFocusFind() {
  const input = $('#fzFindIn'), box = $('#fzSug');
  if (!input || !box) return;
  input.placeholder = t('fzFindPh');
  input.addEventListener('focus', () => { fzSugIdx = 0; fzSuggest(true); });
  input.addEventListener('input', () => { fzSugIdx = 0; fzSuggest(true); });
  input.addEventListener('blur', () => setTimeout(() => { if (document.activeElement !== input) fzSuggest(false); }, 150));
  box.addEventListener('mousedown', e => e.preventDefault()); // a click on a suggestion keeps the field
  input.addEventListener('keydown', e => {
    const items = $$('#fzSug [data-fz-pick]');
    if (e.key === 'Escape') { input.value = ''; fzSuggest(false); input.blur(); return; }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!items.length) return;
      fzSugIdx = (fzSugIdx + (e.key === 'ArrowDown' ? 1 : items.length - 1)) % items.length;
      items.forEach((b, i) => b.classList.toggle('on', i === fzSugIdx));
      return;
    }
    if (e.key === 'Enter') {
      e.preventDefault();
      if (items[fzSugIdx]) { fzPick(items[fzSugIdx].dataset.fzPick); return; }
      const d = cleanDomain(input.value);
      if (input.value.trim() && !isDomain(d)) toast(t('fzBadSite'));
      else if (d) fzPick('site:' + d);
    }
  });
}
function focusHit(what) {
  const st = focusState();
  if (!st.active) return;
  const site = FOCUS_SITES.find(s => s.k.includes(what) || (s.x || []).includes(what));
  const name = site ? site.name : (focusCfg().custom || []).find(c => c.startsWith(what)) || what;
  api.showAlert({
    offerId: 'focus', setLabel: t('tabFocus'), next: 'work', title: t('fzHitTitle')(name), body: focusUntilText(st),
    goLabel: '', hideGo: true, okLabel: t('gotIt'), sound: false, repeatSec: 0, autoHide: 4500,
    theme: effectiveTheme(), lang: settings.lang,
  });
}
function bindFocus() {
  const v = $('#view-focus');
  if (!v) return;
  v.addEventListener('click', e => {
    const f = focusCfg();
    const site = e.target.closest('[data-fz-site]');
    if (site && !site.disabled) { saveFocus({ ...f, sites: { ...f.sites, [site.dataset.fzSite]: !f.sites?.[site.dataset.fzSite] } }); return; }
    const unsite = e.target.closest('[data-fz-unsite]');
    if (unsite) { saveFocus({ ...f, sites: { ...f.sites, [unsite.dataset.fzUnsite]: false } }); return; }
    const sug = e.target.closest('[data-fz-pick]');
    if (sug) { fzPick(sug.dataset.fzPick); return; }
    const del = e.target.closest('[data-fz-del]');
    if (del) { saveFocus({ ...f, custom: (f.custom || []).filter(c => c !== del.dataset.fzDel) }); return; }
    const when = e.target.closest('[data-fz-when]');
    if (when && !when.disabled) { saveFocus({ ...f, when: when.dataset.fzWhen, release: 0 }); return; }
    const forMin = e.target.closest('[data-fz-for]');
    if (forMin) { focusFor(Number(forMin.dataset.fzFor)); return; }
    if (e.target.closest('#fzLift')) { focusLift(); return; }
    if (e.target.closest('#fzPower')) { saveFocus({ ...f, on: !f.on, release: 0 }); return; }
    if (e.target.closest('#fzGrant')) { api.focusGrant(); return; }
    if (e.target.closest('#fzA11y')) { api.focusSetup && api.focusSetup('a11y'); return; }
    if (e.target.closest('#fzNotify')) { api.focusSetup && api.focusSetup('notify'); return; }
    if (e.target.closest('#fzAppInfo')) { api.focusSetup && api.focusSetup('appinfo'); return; }
    if (e.target.closest('#fzAuto')) { api.focusSetup && api.focusSetup('autostart'); if (fzPhone) fzPhone.autostart = true; renderFocusDevices(); return; }
    if (e.target.closest('#fzAddWin')) { fzSchedEdit = { id: newId(), days: [1, 2, 3, 4, 5], from: '09:00', to: '13:00', fresh: true }; renderFocus(); return; }
    const ed = e.target.closest('[data-fz-edit]');
    if (ed) { const w = (f.sched || []).find(x => x.id === ed.dataset.fzEdit); if (w) { fzSchedEdit = { ...w, days: [...w.days] }; renderFocus(); } return; }
    const un = e.target.closest('[data-fz-unsched]');
    if (un) { saveFocus({ ...f, sched: (f.sched || []).filter(x => x.id !== un.dataset.fzUnsched) }); return; }
    const day = e.target.closest('[data-fz-day]');
    if (day && fzSchedEdit) {
      const d = Number(day.dataset.fzDay);
      fzSchedEdit.days = fzSchedEdit.days.includes(d) ? fzSchedEdit.days.filter(x => x !== d) : [...fzSchedEdit.days, d];
      day.classList.toggle('on', fzSchedEdit.days.includes(d));
      return;
    }
    if (e.target.closest('#fzSchedCancel')) { fzSchedEdit = null; renderFocus(); return; }
    if (e.target.closest('#fzSchedSave') && fzSchedEdit) {
      const from = $('#fzFrom').value, to = $('#fzTo').value;
      if (!fzSchedEdit.days.length || !from || !to || from === to) { toast(t('fzSchedBad')); return; }
      const w = { id: fzSchedEdit.id, days: fzSchedEdit.days, from, to };
      fzSchedEdit = null;
      saveFocus({ ...f, sched: [...(f.sched || []).filter(x => x.id !== w.id), w] });
      return;
    }
    const strict = e.target.closest('#fzStrict button');
    if (strict && !strict.disabled) saveFocus({ ...f, strict: strict.dataset.val });
  });
  bindFocusFind();
  if (api.onFocusPerm) api.onFocusPerm(ok => { if (focusPc) focusPc.writable = !!ok; focusSent = ''; focusTick(true); renderFocusDevices(); if(!api.mac)toast(t(ok ? 'fzPermOk' : 'fzPermNo')); });
  if (api.onFocusHit) api.onFocusHit(focusHit);
  if (ANDROID && api.focusStatus) {
    // "on but not running" only counts if it holds a moment later (the system may still be binding it)
    const look = (again) => api.focusStatus().then(s => {
      if (s && s.a11y && s.running === false && !again) { setTimeout(() => look(true), 1500); }
      if (s && again) s.stopped = true;
      fzPhone = s || null;
      focusTick(true);
      if (view === 'focus') renderFocus();
    });
    look();
    api.onWindowVisible(vis => { if (vis) look(); });
  }
}

/* ================= Events ================= */
function bind() {
  $$('.tab').forEach(b => b.addEventListener('click', () => {
    const was = view;
    if (!CLASSIC && b.dataset.view === 'settings' && was === 'settings' && !settings.simple) { $('.tab[data-view="timer"]').click(); return; } // the key at the top opens and closes
    view = b.dataset.view;
    $$('.tab').forEach(x => x.classList.toggle('active', x === b));
    $$('.view').forEach(v => v.classList.toggle('active', v.id === `view-${view}`));
    animateView();
    if (view === 'stats') { historyLimit = 7; renderStats(); closePicker(); loadApps(); nudgeFull(); }
    if (view === 'projects') renderProjects();
    if (view === 'plan') renderPlans();
    if (view === 'focus') renderFocus();
    if (view === 'timer') fitTimer();
    if (CLASSIC) setPager(true);
    closeCalendar();
    renderTimer();
    $('main').scrollTop = 0;
    if (!CLASSIC) { MO.page(view); if (was !== view) MO.enter(view, was); }
  }));

  $('#btnStart').addEventListener('click', toggle);
  if (CLASSIC) $('#btnStart').addEventListener('click', () => kick($('#btnStart'), 'press'));
  $('#btnReset').addEventListener('click', () => {
    if (series && !seriesPos.startsWith('wait')) { askEndSeries(); return; }
    if (series) reset(); else stopEarly();
  });
  $('#btnSkip').addEventListener('click', skip);
  $('#label').addEventListener('input', () => { if (series) series.label = $('#label').value.trim(); persist(); renderLabelMeta(); });

  // Projects
  $('#projAdd').addEventListener('submit', e => {
    e.preventDefault();
    const name = cleanName($('#projName').value);
    if (!name) return;
    meta(projKey(name), name).hidden = false;
    $('#projName').value = '';
    persist();
    renderProjects();
  });
  $('#projList').addEventListener('click', onProjectClick);

  // Apps
  $('#btnAddApp').addEventListener('click', openPicker);
  $('#btnPickClose').addEventListener('click', closePicker);
  $('#appCandidates').addEventListener('click', e => {
    const b = e.target.closest('.cand');
    if (b) addApp(pickItems[Number(b.dataset.i)]);
  });
  $('#appSearch').addEventListener('input', renderCandidates);
  $('#appSearch').addEventListener('keydown', e => {
    if (e.key === 'Enter' && pickItems.length === 1) addApp(pickItems[0]);
    if (e.key === 'Escape') closePicker();
  });
  $('#btnBrowse').addEventListener('click', async () => addApp(await api.appsBrowse(t('appsBrowseTitle'))));
  $('#appList').addEventListener('click', e => {
    const row = e.target.closest('.app');
    if (row) openAppDetail(row.dataset.exe);
  });
  setInterval(() => { if (view === 'stats' && winVisible && !settings.simple) loadApps(); }, 10000);
  $$('.day-end').forEach(b => b.addEventListener('click', finishDay));
  setInterval(checkAppOffer, 20000);
  bindAppOffers();
  bindFocus();

  // Launch with Windows
  $('#autostartToggle').addEventListener('click', async () => {
    const want = !autostartOn;
    if (await api.setAutostart(want)) autostartOn = want;
    renderAutostart();
  });
  $('#label').addEventListener('keydown', e => { if (e.key === 'Enter') e.target.blur(); });

  $$('.toggle[data-key]').forEach(el => el.addEventListener('click', () => setValue(el.dataset.key, !settings[el.dataset.key])));
  $$('.seg[data-key] button').forEach(b => b.addEventListener('click', e => {
    const key = b.closest('.seg').dataset.key;
    if (key === 'theme') setThemeAnimated(b.dataset.val, e);
    else setValue(key, b.dataset.val);
  }));
  $$('#chartRange button').forEach(b => b.addEventListener('click', () => { chartRange = Number(b.dataset.range); renderControls(); renderStats(); }));
  $$('#heatRange button').forEach(b => b.addEventListener('click', () => { settings.heatRange = Number(b.dataset.range); persist(); animateView(); renderControls(); renderStats(); }));
  $$('#chartMode button').forEach(b => b.addEventListener('click', () => { settings.chartMode = b.dataset.mode; persist(); animateView(); renderControls(); renderStats(); }));
  initHeatTip();
  let resizeT = null;
  window.addEventListener('resize', () => { clearTimeout(resizeT); resizeT = setTimeout(() => { if (view === 'stats') renderStats(); }, 120); });

  $('#btnHistAll').addEventListener('click', openHistory);
  $('#history').addEventListener('click', e => {
    const b = e.target.closest('.hs-del');
    if (b) { deleteEntries(b.closest('.hs').dataset.id.split(',')); return; }
    const row = e.target.closest('.hs.series');
    if (row) { openSeriesCard(row.dataset.series); return; }
    const one = e.target.closest('.hs');
    if (one) openAddTime(null, one.dataset.id); // a single entry opens for editing
  });
  $('#seriesCard').addEventListener('click', e => {
    if (e.target.closest('#scTask') && scId) {
      const id = scId, cur = (sessions.find(s => s.series === id && s.label) || {}).label || '';
      askTask({ title: t('scNameQ'), sub: t('scNameSub'), current: cur }).then(name => { if (name) { nameSeries(id, name); renderSeriesCard(); renderHistory(); } });
      return;
    }
    if (e.target.id === 'seriesCard' || e.target.closest('#scClose')) { closeSeriesCard(); return; }
    const b = e.target.closest('.hs-del');
    if (b) deleteEntries([b.closest('.sc-row').dataset.id]);
  });
  $('#histAll').addEventListener('click', e => { if (e.target.id === 'histAll' || e.target.closest('#histClose')) closeHistory(); });
  $('#historyFull').addEventListener('click', e => {
    const btn = e.target.closest('.del');
    if (!btn) { const row = e.target.closest('.row[data-id]'); if (row) openAddTime(null, row.dataset.id); return; }
    sessions = sessions.filter(s => s.id !== btn.dataset.id);
    persistNow();
    renderStats();
    renderTimer();
    toast(t('deleted'));
  });
  $('#btnMore').addEventListener('click', () => { historyLimit += 14; renderHistory(); });
  $('#btnExport').addEventListener('click', exportCsv);
  $('#btnExport2').addEventListener('click', exportCsv);
  $('#btnFolder').addEventListener('click', () => api.openDataFolder());

  // Interface scale: Ctrl + / Ctrl − / Ctrl 0 and Ctrl + wheel
  document.addEventListener('keydown', e => {
    if (!e.ctrlKey || e.altKey) return;
    if (e.code === 'Equal' || e.code === 'NumpadAdd') { e.preventDefault(); setZoom(settings.zoom + ZOOM.step); }
    else if (e.code === 'Minus' || e.code === 'NumpadSubtract') { e.preventDefault(); setZoom(settings.zoom - ZOOM.step); }
    else if (e.code === 'Digit0' || e.code === 'Numpad0') { e.preventDefault(); setZoom(1); }
  });
  window.addEventListener('wheel', e => {
    if (!e.ctrlKey || (api.mac && e.defaultPrevented)) return;
    e.preventDefault();
    setZoom(settings.zoom + (e.deltaY < 0 ? ZOOM.step : -ZOOM.step));
  }, { passive: false });

  api.onPhaseDue(() => tick());
  api.onWindowVisible(v => { winVisible = v; if (v) { render(); fitTimer(); } });

  if (!ANDROID && !api.web) document.addEventListener(api.mac?'pointerdown':'mousedown', desktopPress);
  $('#titlebar').addEventListener('dblclick', e => { if (!e.target.closest('.win-btn')) api.winMax(); });
  $('#winMin').addEventListener('click', () => api.winMin());
  $('#winMax').addEventListener('click', () => api.winMax());
  $('#winClose').addEventListener('click', () => api.winClose());
  api.onMaximized(m => document.documentElement.classList.toggle('maxed', !!m));

  bindLabelSuggest();
  bindCalendar();
  $('#modalCancel').addEventListener('click', () => closeModal(false));
  $('#modalOk').addEventListener('click', () => closeModal(true));
  $('#modal').addEventListener('mousedown', e => { if (e.target.id === 'modal') closeModal(false); });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (!$('#modal').hidden) closeModal(false);
    else if (!$('#cal').hidden) closeCalendar();
  });

  // CSV import
  const pickCsv = () => { $('#csvFile').value = ''; $('#csvFile').click(); };
  $('#btnImport').addEventListener('click', pickCsv);
  $('#btnImport2').addEventListener('click', pickCsv);
  $('#csvFile').addEventListener('change', e => { const f = e.target.files[0]; if (f) importFile(f); });

  // Responsive timer view
  let fitT = null;
  window.addEventListener('resize', () => { cancelAnimationFrame(fitT); fitT = requestAnimationFrame(() => { fitTimer(); fitTabs(); }); });

  $('#appList').addEventListener('click', e => { if (e.target.closest('[data-signin]')) goSettingsAt('#syncBox'); });
  api.onAlertAction(action => {
    if (handleAppOffer(action)) return;
    if (alertIsTest) { alertIsTest = false; return; }
    if (action !== 'start') return;
    tick(); // a phase that ran out while the app slept is completed first
    if (!timer.running) start();
  });
  let updAsked = false;
  api.onUpdateReady(v => {
    const el = $('#update');
    el.querySelector('span').textContent = t('updReady')(v);
    el.querySelector('button').textContent = t('updNow');
    el.hidden = false;
    // On the phone ask right away, once per launch
    if (ANDROID && !updAsked && $('#modal').hidden) {
      updAsked = true;
      confirmModal(t('updTitle')(v), t('updText'), t('updInstall'), { safe: true, cancel: t('updLater') })
        .then(ok => { if (ok) api.installUpdate(); });
    }
  });
  $('#update button').addEventListener('click', () => api.installUpdate());
  api.onTrayAction(a => {
    if (a === 'toggle') toggle();
    else if (a === 'test') runTest();
  });
  $('#btnTest').addEventListener('click', runTest);
  $('#btnTest2').addEventListener('click', runTest);
  window.addEventListener('error', e => api.log(String(e.message)));

  if (ANDROID) {
    api.onTimerState(s => { if (applyHostTimer(s)) { lastHostState = ''; render(); } });
    // System back: close what is open, then go back to the timer; false lets the app go to background
    window.__back = () => {
      if (menuState) { closeMenu(); return true; }
      if (!$('#sheet').hidden) { closeSheet(null); return true; }
      if (tsOpen) { closeTimeSheet(); return true; }
      if (tpState) { closeTimePicker(); return true; }
      if (chipKey) { closeChip(); return true; }
      if (sugOpen) { setSuggest(false); $('#label').blur(); return true; }
      if (taResolve) { closeTask(null); return true; }
      if (peState) { closePlanEdit(); return true; }
      if (planOpen) { closePlanPanel(); return true; }
      if (scId) { closeSeriesCard(); return true; }
      if (adExe) { closeAppDetail(); return true; }
      if (!$('#histAll').hidden) { closeHistory(); return true; }
      if (!$('#cal').hidden) { closeCalendar(); return true; }
      if (!$('#addTime').hidden) { closeAddTime(); return true; }
      if (!$('#modal').hidden) { closeModal(false); return true; }
      if (!$('#cal').hidden) { closeCalendar(); return true; }
      if (view !== 'timer') { $('.tab[data-view="timer"]').click(); return true; }
      return false;
    };
  }
  if (ANDROID) {
    api.onBgHelp(() => {
      const ask = () => confirmModal(t('bgTitle'), t('bgText'), t('bgGo'), { safe: true, cancel: t('bgLater') })
        .then(ok => { if (ok) api.fixBackground(); });
      if ($('#modal').hidden) ask(); else setTimeout(ask, 4000);
    });
    if (CLASSIC) { bindSwipe(); bindDials(); } else bindTabSwipe();
    if (CLASSIC) {
    $('#btnReset').addEventListener('click', () => kick($('#btnReset'), 'spin'));
    $('#btnSkip').addEventListener('click', () => kick($('#btnSkip'), 'nudge'));
    $$('.seg[data-key="theme"] button').forEach(b => b.addEventListener('click', () => kick(b, 'swing')));
    $$('.tab').forEach(b => b.addEventListener('click', () => kick(b, 'pop')));
    $$('.toggle').forEach(b => b.addEventListener('click', () => kick(b, 'press')));
    }
    $('#btnSound').addEventListener('click', pickSound);
    $('#sheetCancel').addEventListener('click', () => closeSheet(null));
    $('#sheet').addEventListener('click', e => {
      if (e.target.id === 'sheet') closeSheet(null);
      const it = e.target.closest('.sheet-item');
      if (it) closeSheet(it.dataset.key);
    });
    api.soundInfo().then(r => { $('#soundName').textContent = (r && r.name) || t('soundDefault'); });
  }
  api.onSystemTheme(dark => { systemDark = dark; if (settings.theme === 'system') applyTheme(); });

  // Called by the host right before quitting
  // Quitting does not end a session any more: the timer is saved (and in the cloud) and goes on
  window.__beforeQuit = () => { api.saveSync(snapshot()); };
  window.addEventListener('beforeunload', () => { api.saveSync(snapshot()); });

  // Refresh stats around midnight / while visible
  setInterval(() => {
    if (view === 'stats') renderStats();
    if (view === 'projects' && !document.querySelector('.proj .inline')) renderProjects();
    renderLabelMeta();
  }, 15000);
}

/* ================= 4.0: motion on the computer =================
   Everything that moves is a weight on a spring. One loop drives them all; it runs only while
   something moves and stops completely when all is still, so it costs nothing at rest. */
const PAGE_AT = { projects: 0, stats: 1, timer: 2, plan: 3, focus: 4, settings: 5 };
const MO = CLASSIC ? null : (() => {
  const moving = new Set(), after = new Set();
  let beat = 0, beatAt = 0;
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const rnd = (a, b) => a + Math.random() * (b - a), f2 = n => n.toFixed(2);
  const weight = (k, c, fn, x = 0, eps = .05) => ({ x, v: 0, t: x, k, c, fn, eps });
  const flush = () => { after.forEach(f => f()); after.clear(); };
  function pull(s, to, push = 0) {
    s.t = to; s.v += push;
    if (calm.matches || !winVisible) { s.x = to; s.v = 0; s.fn(to); flush(); return; }
    moving.add(s);
    if (!beat) { beatAt = performance.now(); beat = requestAnimationFrame(step); }
  }
  function step(now) {
    const dt = Math.min(.04, Math.max(0, now - beatAt) / 1000); beatAt = now;
    for (const s of moving) {
      for (let r = dt; r > 0; r -= 1 / 240) { const h = Math.min(r, 1 / 240); s.v += (s.k * (s.t - s.x) - s.c * s.v) * h; s.x += s.v * h; }
      if (Math.abs(s.v) < s.eps * 6 && Math.abs(s.t - s.x) < s.eps) { s.x = s.t; s.v = 0; moving.delete(s); }
      s.fn(s.x);
    }
    flush();
    beat = moving.size ? requestAnimationFrame(step) : 0;
  }

  /* ---- the start key: a fried egg. The white is a soft blob, the yolk slides in it a little later
     and flows between a triangle, two bars and a square ---- */
  const later = f => () => after.add(f);
  const de = later(drawEgg), db = later(drawBar);
  const E = { a: weight(480, 21, de, 0, .0006), b: weight(560, 22, de, 0, .0006), s: weight(520, 34, de, 1, .0006), x: weight(280, 23, de), y: weight(280, 23, de), m: weight(420, 35, de, 1, .0006), phi: 0 };
  const SIGN = {
    play: [[-10, -15, 2.5, -7.5, 2.5, 7.5, -10, 15], [2.5, -7.5, 15, 0, 15, 0, 2.5, 7.5]],
    pause: [[-10.5, -13.5, -9, -13.5, -9, 13.5, -10.5, 13.5], [9, -13.5, 10.5, -13.5, 10.5, 13.5, 9, 13.5]],
    stop: [[-10, -10, 0, -10, 0, 10, -10, 10], [0, -10, 10, -10, 10, 10, 0, 10]],
  };
  let sign = 'play', from = SIGN.play;
  // One smooth outline at every moment: the outer corners never cross (the spring swings a little past the
  // new sign, and crossed corners made a knob on the tip), and the inner ones always lie on the line between them.
  const shape = () => {
    const [l, r] = from.map((p, i) => p.map((v, j) => v + (SIGN[sign][i][j] - v) * E.m.x));
    if (r[3] > r[5]) r[3] = r[5] = (r[3] + r[5]) / 2;
    const w = r[2] - l[0] || 1, top = x => l[1] + (r[3] - l[1]) * (x - l[0]) / w, low = x => l[7] + (r[5] - l[7]) * (x - l[0]) / w;
    l[3] = top(l[2]); r[1] = top(r[0]); l[5] = low(l[4]); r[7] = low(r[6]);
    return [l, r];
  };
  function drawEgg() {
    const w = $('#eggW');
    if (!w) return;
    const N = 20, P = [];
    for (let i = 0; i < N; i++) { const q = i / N * 2 * Math.PI, r = 52 * E.s.x * (1 - E.a.x * Math.cos(2 * (q - E.phi)) + E.b.x * Math.cos(3 * (q - E.phi))); P.push([Math.cos(q) * r, Math.sin(q) * r]); }
    let d = `M${f2(P[0][0])} ${f2(P[0][1])}`;
    for (let i = 0; i < N; i++) { const a = P[(i + N - 1) % N], b = P[i], c = P[(i + 1) % N], e = P[(i + 2) % N]; d += `C${f2(b[0] + (c[0] - a[0]) / 6)} ${f2(b[1] + (c[1] - a[1]) / 6)} ${f2(c[0] - (e[0] - b[0]) / 6)} ${f2(c[1] - (e[1] - b[1]) / 6)} ${f2(c[0])} ${f2(c[1])}`; }
    w.setAttribute('d', d + 'Z');
    shape().forEach((p, i) => $(`#eggY${i}`).setAttribute('d', `M${f2(p[0])} ${f2(p[1])}L${f2(p[2])} ${f2(p[3])}L${f2(p[4])} ${f2(p[5])}L${f2(p[6])} ${f2(p[7])}Z`));
    const deg = E.phi * 57.3;
    $('#eggY').setAttribute('transform', `translate(${f2(E.x.x)} ${f2(E.y.x)}) rotate(${f2(deg)}) scale(${f2(E.s.x * (1 - E.a.x * .8))} ${f2(E.s.x * (1 + E.a.x * .8))}) rotate(${f2(-deg)})`);
  }
  function setSign(s) {
    if (s === sign) return;
    from = shape(); sign = s; E.m.x = 0; E.m.v = 0; pull(E.m, 1);
  }
  function jolt(k = 1) {
    if (!E.a.x) E.phi = Math.PI / 2;
    pull(E.a, 0, rnd(-.75, -.55) * k); pull(E.b, 0, rnd(.2, .35) * (Math.random() < .5 ? -k : k));
    pull(E.y, E.y.t, rnd(-34, -24) * k); pull(E.x, E.x.t, rnd(-10, 10) * k);
  }
  function bindEgg() {
    const key = $('#btnStart');
    key.innerHTML = '<svg viewBox="-60 -60 120 120" aria-hidden="true"><defs><radialGradient id="egWhite" cx=".42" cy=".34" r=".72"><stop offset=".5" stop-color="#fff"/><stop offset="1" stop-color="#f8f4ec"/></radialGradient><linearGradient id="egYolk" gradientUnits="userSpaceOnUse" x1="-10" y1="-20" x2="8" y2="22"><stop stop-color="#fbc65a"/><stop offset="1" stop-color="#f4ab33"/></linearGradient></defs><path id="eggW" fill="url(#egWhite)"/><g id="eggY" fill="url(#egYolk)" stroke="url(#egYolk)" stroke-width="10" stroke-linejoin="round"><path id="eggY0"/><path id="eggY1"/></g></svg>';
    const at = e => { const r = key.getBoundingClientRect(); return [(e.clientX - r.left - r.width / 2) / r.width * 104, (e.clientY - r.top - r.height / 2) / r.height * 104]; };
    key.addEventListener('pointermove', e => { const [x, y] = at(e), h = key.matches(':active') ? -.06 : .05; pull(E.x, x * h); pull(E.y, y * h); });
    key.addEventListener('pointerenter', () => pull(E.s, 1.02));
    key.addEventListener('pointerleave', () => { pull(E.x, 0); pull(E.y, 0); pull(E.s, 1); pull(E.a, 0); });
    key.addEventListener('pointerdown', e => { const [x, y] = at(e); E.phi = Math.hypot(x, y) < 9 ? Math.PI / 2 : Math.atan2(y, x); pull(E.a, .03); pull(E.s, .965); pull(E.x, -x * .06); pull(E.y, -y * .06); });
    addEventListener('pointerup', () => { if (E.a.t) pull(E.a, 0); if (E.s.t < 1) pull(E.s, key.matches(':hover') ? 1.02 : 1); });
    key.addEventListener('click', () => { jolt(); splash(timer.running ? 34 : -24); });
    drawEgg();
  }

  /* ---- progress of this session: liquid with a front that sloshes ---- */
  const B = { x: weight(150, 24, db, 0, .4), s: weight(150, 11, db) };
  function drawBar() {
    const p = $('#progFill');
    if (!p) return;
    const x = Math.max(7, B.x.x - 6), a = Math.max(2, x + B.s.x), b = Math.max(2, x - B.s.x);
    p.setAttribute('d', `M-2 -1H${f2(a)}C${f2(a + 8)} 2 ${f2(b + 8)} 10 ${f2(b)} 13H-2Z`);
  }
  const splash = v => pull(B.s, 0, v);
  function fill(p) {
    const w = p * 330, gap = w - B.x.t;
    if (Math.abs(gap) < 2.5 && !moving.has(B.x)) { if (gap) { B.x.x = B.x.t = w; drawBar(); } }
    else if (gap) { pull(B.x, w); if (Math.abs(gap) > 12) splash(Math.sign(gap) * 40); }
  }

  /* ---- the clock: every digit in its own cell, so nothing shakes while the seconds run ---- */
  function measure() {
    const el = $('#time'), cs = getComputedStyle(el), c = document.createElement('canvas').getContext('2d'), st = el.style;
    c.font = `${cs.fontWeight} 100px ${cs.fontFamily}`;
    const w = d => c.measureText(d).width / 100;
    st.setProperty('--dw', `${Math.max(...'0123456789'.split('').map(w)) - .028}em`);
    st.setProperty('--cw', `${w(':')}em`);
    for (const d of '0123456789') st.setProperty(`--d${d}`, `${w(d) - .012}em`);
    const a = c.measureText(':'), z = c.measureText('0');
    st.setProperty('--cy', `${-((z.actualBoundingBoxAscent - z.actualBoundingBoxDescent) - (a.actualBoundingBoxAscent - a.actualBoundingBoxDescent)) / 200}em`);
  }
  let clockTxt = '';
  function clock(txt, live) {
    if (txt === clockTxt) return;
    const el = $('#time'), same = clockTxt.length === txt.length;
    clockTxt = txt;
    if (!same) el.innerHTML = [...txt].map(c => `<span${c === ':' ? ' class="c"' : ''}></span>`).join('');
    [...txt].forEach((c, i) => {
      const e = el.children[i], was = e.textContent, big = i < txt.length - 3;
      if (was === c) return;
      e.textContent = c;
      if (big) e.style.width = `var(--d${c})`;
      if (was && same && (!live || big)) hop(e, c > was ? 1 : -1, i);
    });
  }
  function hop(e, dir, i) {
    const h = e._hop = e._hop || weight(460, 37, y => { e.style.translate = y ? `0 ${f2(y)}px` : ''; });
    h.x = dir * 9; pull(h, 0);
  }

  /* ---- pages: lists slide in from their side, the timer rises from its key, settings drop from the top.
     Every line is its own weight, the later ones a little lazier ---- */
  const LISTS = '#projList, #planBox, #planList, .plan-scroll, .pl-week, #history, #statApps, #fzSites, #fzWhen';
  const parts = v => {
    const out = [], walk = el => [...el.children].forEach(c => { if (c.matches(LISTS)) walk(c); else if (!c.hidden && c.offsetParent && !c.matches('.ready')) out.push(c); });
    walk(v);
    const end = innerHeight + 40;
    return out.map(e => [e, e.getBoundingClientRect()]).filter(([, r]) => r.height && r.top < end).sort((a, b) => a[1].top - b[1].top || a[1].left - b[1].left).slice(0, 26).map(x => x[0]);
  };
  function enter(name, was) {
    const v = $(`#view-${name}`), all = parts(v);
    const way = name === 'timer' ? 'up' : name === 'settings' && !settings.simple ? 'down' : PAGE_AT[name] > PAGE_AT[was] ? 'right' : 'left';
    all.forEach((e, i) => {
      const w = e._in = e._in || weight(1, 1, () => {}), late = Math.min(10, way === 'up' ? all.length - 1 - i : i);
      w.k = 460 / (1 + late * .08); w.c = 2 * Math.sqrt(w.k) * .9;
      w.fn = x => { e.style.translate = !x ? '' : way === 'up' || way === 'down' ? `0 ${f2(x)}px` : `${f2(x)}px 0`; };
      w.v = 0; w.x = way === 'up' ? 14 + late * 3 : way === 'down' ? -10 - late * 2 : (way === 'right' ? 1 : -1) * (16 + late * 3);
      w.fn(w.x); pull(w, 0);
    });
    if (name === 'timer') splash(PAGE_AT[was] > 2 ? -30 : 30);
  }

  /* ---- icons: each answers in its own way when the liquid arrives. A real damped swing, slow and bouncy ---- */
  function swing(el, ms, delay, origin, at) {
    if (!el || calm.matches) return;
    const n = 48;
    el.style.transformBox = 'fill-box'; el.style.transformOrigin = origin;
    el.animate(Array.from({ length: n + 1 }, (_, i) => ({ transform: at(i / n * ms / 1000, 1 - (i / n) ** 3) })), { duration: ms * .5, delay: delay * .5, easing: 'linear' });
  }
  const wave = (s, hz, fade) => Math.sin(2 * Math.PI * hz * s) * Math.exp(-fade * s);
  function greet(tab, dir) {
    const name = tab.dataset.view, svg = [...tab.querySelectorAll('svg')].find(x => x.getClientRects().length);
    if (!svg) return;
    if (name === 'projects') swing(svg, 1900, 0, '50% 92%', (s, z) => { const w = wave(s, 1.25, 1.9) * z * dir; return `translateX(${f2(w * 1.5)}px) skewX(${f2(-w * 10)}deg)`; });
    if (name === 'stats') (dir > 0 ? [...svg.children] : [...svg.children].reverse()).forEach((e, i) => swing(e, 1800, i * 130, '50% 100%', (s, z) => `scaleY(${f2(1 - wave(s, 1.35, 1.8) * z * .3)})`));
    if (name === 'timer') swing(svg, 2100, 0, '50% 12%', (s, z) => `rotate(${f2(wave(s, 1.3, 1.6) * z * dir * -15)}deg)`);
    if (name === 'plan') swing(svg, 1800, 0, '50% 100%', (s, z) => {
      // a ball: three lower and lower jumps, and a soft squash at every landing
      const hops = [[0, .62, 5], [.62, .46, 2.4], [1.08, .34, 1]], j = hops.find(([a, l]) => s >= a && s < a + l);
      if (!j) return `scale(${f2(1 + wave(s - 1.42, 1.6, 4) * .04 * z)}, 1)`;
      const u = (s - j[0]) / j[1], y = 4 * u * (1 - u), q = (1 - y) ** 6 * j[2] / 5 * .09;
      return `translateY(${f2(-y * j[2])}px) scale(${f2(1 + q)}, ${f2(1 - q + y * .05)})`;
    });
    if (name === 'focus') [...svg.children].forEach((e, i) => i < 2 && swing(e, 2300, i * 110, i ? '0% 100%' : '100% 100%', (s, z) => `rotate(${f2(wave(s, 1.05, 1.35) * z * (i ? -13 : 13))}deg)`));
    if (name === 'settings') [...svg.querySelectorAll('circle')].forEach((e, i) => swing(e, 1900, i * 120, '50% 50%', (s, z) => `translateX(${f2(wave(s, 1.1, 1.7) * z * (i ? -3.5 : 3.5))}px)`));
  }

  /* ---- the liquid behind the chosen icon. Its two edges are separate springs: the front one is quicker,
     so it stretches like a drop; "q" is how thin the middle is and swings past zero at the end ---- */
  const L = { l: 0, r: 0, vl: 0, vr: 0, q: 0, vq: 0, tl: 0, tr: 0, dir: 0, on: false, raf: 0 };
  function flow(tab) {
    const svg = $('#liquid');
    if (!svg) return;
    svg.style.opacity = tab ? 1 : 0;
    if (!tab) { L.on = false; return; }
    const l = tab.offsetLeft, r = l + tab.offsetWidth;
    if (L.on && l === L.tl && r === L.tr) return;
    const same = L.btn === tab;
    L.tl = l; L.tr = r; L.btn = tab;
    if (!L.on || same || calm.matches) Object.assign(L, { l, r, vl: 0, vr: 0, q: L.on ? 0 : .4, vq: 0, dir: 0, on: true });
    else L.dir = l + r > L.l + L.r ? 1 : -1;
    L.hit = false; L.last = performance.now(); cancelAnimationFrame(L.raf); liquid(L.last);
  }
  function liquid(now) {
    let s = Math.min(.05, Math.max(0, now - L.last) / 1000); L.last = now;
    for (const h = 1 / 240; s > 0; s -= h) {
      const fast = [420, 35], slow = [210, 25], [kl, cl] = L.dir > 0 ? slow : fast, [kr, cr] = L.dir > 0 ? fast : slow;
      L.vl += (kl * (L.tl - L.l) - cl * L.vl) * h; L.l += L.vl * h; L.vr += (kr * (L.tr - L.r) - cr * L.vr) * h; L.r += L.vr * h;
      const stretch = Math.max(0, (L.r - L.l) / (L.tr - L.tl) - 1);
      L.vq += (420 * (1 - 1 / (1 + stretch * .6) - L.q) - 18 * L.vq) * h; L.q += L.vq * h;
    }
    if (!L.hit && L.dir && Math.abs(L.dir > 0 ? L.r - L.tr : L.tl - L.l) < 16) { L.hit = true; greet(L.btn, L.dir); }
    const cy = 38, m = Math.min(1, Math.abs(L.q) * 2.4), w = L.r - L.l, H = 26, q = Math.max(0, L.q);
    const lead = H * (1 - .3 * q), back = H * (1 - .78 * q), hl = L.dir > 0 ? back : lead, hr = L.dir > 0 ? lead : back, hm = Math.min(30, Math.max(7, H * (1 - 1.05 * L.q)));
    const c = h => Math.min(w / 2, 17 + (h - 17) * m), a = c(hl), z = c(hr), x = (L.l + L.r) / 2, A = L.l + a, Z = L.r - z, p = (u, v) => `${f2(u)} ${f2(v)}`;
    $('#blob').setAttribute('d', `M${p(A, cy - hl)}C${p((A + x) / 2, cy - hl)} ${p((A + x) / 2, cy - hm)} ${p(x, cy - hm)}C${p((x + Z) / 2, cy - hm)} ${p((x + Z) / 2, cy - hr)} ${p(Z, cy - hr)}`
      + `C${p(Z + z * .56, cy - hr)} ${p(L.r, cy - hr + z * .44)} ${p(L.r, cy - hr + z)}V${f2(cy + hr - z)}C${p(L.r, cy + hr - z * .44)} ${p(Z + z * .56, cy + hr)} ${p(Z, cy + hr)}`
      + `C${p((x + Z) / 2, cy + hr)} ${p((x + Z) / 2, cy + hm)} ${p(x, cy + hm)}C${p((A + x) / 2, cy + hm)} ${p((A + x) / 2, cy + hl)} ${p(A, cy + hl)}`
      + `C${p(A - a * .56, cy + hl)} ${p(L.l, cy + hl - a * .44)} ${p(L.l, cy + hl - a)}V${f2(cy - hl + a)}C${p(L.l, cy - hl + a * .44)} ${p(A - a * .56, cy - hl)} ${p(A, cy - hl)}Z`);
    const still = Math.abs(L.vl) + Math.abs(L.vr) + Math.abs(L.vq) * 20 < 1 && Math.abs(L.tl - L.l) + Math.abs(L.tr - L.r) < .3 && Math.abs(L.q) < .004;
    if (!still) L.raf = requestAnimationFrame(liquid);
  }
  function bindNav() {
    const bar = $('.tabs');
    bar.insertAdjacentHTML('afterbegin', '<svg class="liquid" id="liquid" aria-hidden="true"><path id="blob"/></svg>');
    $('.tab[data-view="timer"]').insertAdjacentHTML('beforeend', '<b class="nt" id="navTime"></b>');
    addEventListener('resize', () => page(view));
  }
  // the bottom row follows the page: the liquid under a plain icon, the coloured key for the timer
  function page(name) {
    const bar = $('.tabs');
    bar.classList.toggle('tm', name === 'timer');
    const tab = $(`.tab[data-view="${name}"]`), fresh = !L.on && L.btn;
    flow(name === 'settings' && !settings.simple ? null : tab);
    if (fresh && L.on) greet(tab, 1); // back from the settings: no liquid travels, the icon still answers
    if (name === 'settings' && !settings.simple) greet($('.tab[data-view="settings"]'), 1);
  }

  /* ---- something is finished: a warm light spreads behind it and fades ---- */
  function bloom(el, size = 300) {
    if (!el || calm.matches || !winVisible) return;
    const r = el.getBoundingClientRect(), d = document.createElement('i');
    d.className = 'bloom';
    d.style.cssText = `left:${r.left + r.width / 2 - size / 2}px;top:${r.top + r.height / 2 - size / 2}px;width:${size}px;height:${size}px`;
    document.body.append(d);
    d.animate([{ transform: 'scale(.4)', opacity: 0 }, { opacity: 1, offset: .3 }, { transform: 'scale(1)', opacity: 0 }], { duration: 900, easing: 'cubic-bezier(.25, .7, .3, 1)', fill: 'forwards' }).onfinish = () => d.remove();
  }
  // settings: how it looks comes first, the theme at the very top
  function lookFirst() {
    const page = $("#view-settings"), first = page.querySelector(".group-title"), head = page.querySelector("[data-i18n=gLook]"), rows = [];
    for (let e = head.nextElementSibling; e && !e.matches(".group-title"); e = e.nextElementSibling) rows.push(e);
    const order = ["theme", "accent", "tint", "zoom", "lang", "simple"], at = r => order.indexOf(r.querySelector("#accentRow") ? "accent" : r.querySelector("[data-key]").dataset.key);
    first.before(head, ...rows.sort((a, b) => at(a) - at(b)));
  }
  function init() {
    lookFirst(); bindNav(); bindEgg();
    measure(); drawBar();
    if (document.fonts) document.fonts.ready.then(measure);
    document.fonts?.addEventListener?.('loadingdone', measure);
  }
  return { init, page, enter, clock, fill, splash, jolt, setSign, bloom, state: () => ({ moving: moving.size, beat }) };
})();

/* ---------- your colour (computer): one accent, everything else is worked out from it ---------- */
const PALETTE = ['#f2b13e', '#4c86e0', '#3fa585', '#9d85dc', '#e27489', '#e58a50', '#8a8f98'];
function applyAccent() {
  if (CLASSIC) return;
  const root = document.documentElement, c = /^#[0-9a-f]{6}$/i.test(settings.accent || '') ? settings.accent : PALETTE[0];
  root.style.setProperty('--pick', c);
  root.classList.toggle('tinted', !!settings.tint);
  // the sign on a coloured key is white or dark, whichever is easier to read
  const probe = document.createElement('i'), cx = Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d', { willReadFrequently: true });
  probe.style.cssText = 'display:none;color:var(--accent)';
  document.body.append(probe);
  cx.fillStyle = getComputedStyle(probe).color; cx.fillRect(0, 0, 1, 1);
  probe.remove();
  const l = [...cx.getImageData(0, 0, 1, 1).data].slice(0, 3).map(v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4).reduce((a, v, i) => a + v * [.2126, .7152, .0722][i], 0);
  root.style.setProperty('--on', 1.05 / (l + .05) >= 3.4 ? '#fff' : '#17150f');
  $$('#accentRow button').forEach(b => b.classList.toggle('on', b.dataset.c === c.toLowerCase()));
  const any = $('#accentRow label');
  if (any) { any.classList.toggle('on', !PALETTE.includes(c.toLowerCase())); any.querySelector('input').value = c; }
}
function bindAccent() {
  if (CLASSIC) return;
  const row = $('#accentRow');
  row.innerHTML = PALETTE.map(c => `<button type="button" data-c="${c}" style="--s:${c}" aria-label="${c}"></button>`).join('') + `<label title="${esc(t('anyColour'))}"><input type="color" aria-label="${esc(t('anyColour'))}"></label>`;
  row.addEventListener('click', e => { const b = e.target.closest('button'); if (b) setValue('accent', b.dataset.c); });
  row.querySelector('input').addEventListener('input', e => { settings.accent = e.target.value; applyAccent(); });
  row.querySelector('input').addEventListener('change', e => setValue('accent', e.target.value));
}

/* ---------- Projects (computer): a calm list; a line opens like a sheet of paper ---------- */
let projOpen = '';
function projSheet(p) {
  const dl = deadlineInfo(p.deadline), open = projOpen === p.key;
  const act = (a, icon, text, cls = '') => `<button class="pbtn${cls}" data-act="${a}" title="${esc(text)}">${icon}<span>${esc(text)}</span></button>`;
  const num = (l, v) => `<span class="pnum"><b>${v}</b><i>${esc(l)}</i></span>`;
  return `<div class="proj${p.current ? ' current' : ''}${open ? ' open' : ''}" data-key="${esc(p.key)}">
    <div class="proj-top">
      <button class="pcheck" data-act="done" title="${esc(t('markDone'))}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path pathLength="1" d="M6.5 12.5l3.6 3.6 7.4-7.6"/></svg></button>
      <div class="proj-name"><span class="project-caption"><span class="pn" title="${esc(p.name)}">${esc(p.name)}</span>${p.current ? '<i class="current-dot" aria-hidden="true"></i>' : ''}</span>${dl ? `<small class="dl-text ${dl.cls}">${esc(dl.text)}</small>` : ''}</div>
      <div class="proj-total">${fmtDur(p.total)}</div>
      ${projectStatsButton()}<button class="popen" data-act="open" aria-expanded="${open}" aria-label="${esc(p.name)}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 10l5 5 5-5"/></svg></button>
    </div>
    <div class="pmore"><div>
      <div class="pnums">${num(t('pTodayL'), fmtDur(p.today))}${num(t('pWeekL7'), fmtDur(p.week))}${num(t('sessionsL'), p.count)}</div>
      <div class="pacts">${act('work', ICONS.play, t('workOn'), ' main')}${act('addtime', ICONS.clockPlus, t('addTimeS'))}${act('deadline', ICONS.cal, dl ? t('deadlineL') : t('addDeadline').replace('+ ', ''))}${dl ? act('cleardl', ICONS.x, t('clearDeadline'), ' ic') : ''}${act('rename', ICONS.edit, t('rename'), ' ic')}</div>
    </div></div>
  </div>`;
}

/* ---------- Plan (computer): the next start in big, the week ahead, then the times themselves ---------- */
const sleepyEgg = () => '<svg class="sleepy" viewBox="0 0 120 92" aria-hidden="true"><path class="w" d="M58 6C84 2 113 17 113 44C113 71 88 88 59 87C29 86 7 70 8 45C9 22 32 10 58 6Z"/><circle class="y" cx="60" cy="45" r="23"/><path class="f" d="M47 45q4.5 4 9 0M64 45q4.5 4 9 0M57 53q3 2.4 6 0"/><text x="88" y="24">z</text><text x="98" y="13">z</text></svg>';
function planSheet(list, n) {
  const today = dayKey(Date.now()), end = n && planEndAt(n.p, n.at);
  const gapMin = n ? Math.max(1, Math.round((n.at - Date.now()) / 60000)) : 0;
  const gap = gapMin >= 1440 ? '' : ` · ${t('inTime')(gapMin >= 60 ? `${Math.floor(gapMin / 60)} ${t('h')}${gapMin % 60 ? ` ${gapMin % 60} ${t('min')}` : ''}` : `${gapMin} ${t('min')}`)}`;
  const day = n ? (startOfDay(n.at) === startOfDay() ? t('today') : startOfDay(n.at) === addDays(startOfDay(), 1) ? t('tomorrowL') : dayTitle(n.at)) : '';
  setHTML($('#planNext'), n
    ? `<div class="pl-cap">${esc(t('planNextL').replace(':', ''))}</div><div class="pl-big">${hm(n.at)}</div><div class="pl-sub">${esc(day.charAt(0).toUpperCase() + day.slice(1))}${esc(gap)}${n.p.label ? ` · ${esc(n.p.label)}` : ''}${end ? '' : ` · ${esc(t('endlessL'))}`}</div>`
    : `<div class="pl-rest">${sleepyEgg()}<b>${esc(t('planNone'))}</b><span>${esc(t('planEmpty'))}</span></div>`);
  const week = Array.from({ length: 7 }, (_, i) => {
    const ts = addDays(startOfDay(), i), key = dayKey(ts), d = new Date(ts);
    const on = list.filter(p => planOccurs(p, key) && !(i === 0 && p.last === key)).sort((a, b) => a.time.localeCompare(b.time));
    return `<button type="button" class="pl-day${i ? '' : ' today'}${on.length ? ' has' : ''}" data-day="${key}" title="${esc(on.length ? on.map(p => p.time).join(', ') : t('planAdd').replace('+ ', ''))}"><i>${esc(t('daysMon')[(d.getDay() + 6) % 7])}</i><b>${d.getDate()}</b><span>${on.slice(0, 3).map(() => '<u></u>').join('')}</span></button>`;
  }).join('');
  if (!$('.pl-week')) $('#planNext').insertAdjacentHTML('afterend', '<div class="pl-week"></div>');
  setHTML($('.pl-week'), week);
  setHTML($('#planList'), list.map(p => {
    const till = planEndAt(p, planStart(p, today)), nx = p.on === false ? null : nextOf(p);
    const skipped = p.on !== false && !p.date && planSkipped(p, today) && planOn(p, today) && (p.last || '') < today && planStart(p, today) + planBlock(p) > Date.now();
    const act = p.date ? `<button class="plan-skip plan-rm" data-act="skip">${esc(t('planRemove'))}</button>`
      : skipped ? `<button class="plan-skip keep" data-act="unskip">${esc(t('skippedToday'))}</button>`
      : nx ? `<button class="plan-skip" data-act="skip" data-k="${nx.key}">${esc(skipWord(nx.key))}</button>` : '';
    return `<div class="plan${p.on === false ? ' off' : ''}" data-key="${esc(p.id)}">
      <div class="pl-main"><span class="pl-time">${esc(p.time)}</span><span class="pl-till">${till ? `– ${hm(till)}` : '– ∞'}</span></div>
      <div class="pl-info"><span>${esc(daysText(p))}</span>${p.label ? `<span>${esc(p.label)}</span>` : ''}</div>
      <div class="plan-act">${act}</div>
      <button class="toggle${p.on === false ? '' : ' on'}" data-act="onoff" title="${esc(t('planOnOff'))}"></button>
    </div>`;
  }).join(''));
}

/* ================= 4.3: graphs with hours zoom and move like a timeline in a video editor =================
   Alt+scroll zooms at the cursor and Shift+scroll pans after zooming; two fingers
   do both on a phone. A thin bar shows which part is on screen and can be dragged.
   o: { full() -> [from, to] in seconds, paint(), all() -> the words of the way back, start() when two fingers come down } */
const ZOOM_LEAST = 900; // the closest look: a quarter of an hour
const zoomHint = () => ANDROID || document.documentElement.classList.contains('phone') ? waveWord('Двумя пальцами: масштаб и сдвиг', 'Two fingers: zoom and move')
  : api.mac ? waveWord('⌥ + прокрутка — масштаб · Shift + прокрутка — сдвиг после увеличения', 'Option + scroll to zoom · Shift + scroll to pan after zooming')
  : waveWord('Alt + прокрутка — масштаб · Shift + прокрутка — сдвиг после увеличения', 'Alt + scroll to zoom · Shift + scroll to pan after zooming');
const ZOOM_BAR = '<div class="zm-bar" aria-hidden="true"><i></i></div>', ZOOM_NOTE = '<div class="zm-note"><span></span><button type="button"></button></div>';
function makeZoom(o) {
  const z = { view: null }, calm = matchMedia('(prefers-reduced-motion: reduce)');
  let name, goal = null, raf = 0, bar = null, note = null;
  const now = () => goal || o.full();
  const step = () => {
    raf = 0;
    const g = now(), v = z.view || o.full(), d = [g[0] - v[0], g[1] - v[1]];
    if (calm.matches || document.hidden || Math.max(Math.abs(d[0]), Math.abs(d[1])) < (g[1] - g[0]) * .004) z.view = goal;
    else { z.view = [v[0] + d[0] * .42, v[1] + d[1] * .42]; raf = requestAnimationFrame(step); }
    o.paint();
  };
  const go = (a, w) => {
    const [f, t] = o.full();
    w = Math.min(t - f, Math.max(Math.min(ZOOM_LEAST, t - f), w));
    a = Math.min(t - w, Math.max(f, a));
    goal = w > (t - f) * .985 ? null : [a, a + w];
    if (document.hidden) { cancelAnimationFrame(raf); step(); } else raf ||= requestAnimationFrame(step);
  };
  const zoomAt = (share, k) => {
    const [a, b] = now(), [f, t] = o.full(), w = Math.min(t - f, Math.max(Math.min(ZOOM_LEAST, t - f), (b - a) * k));
    go(a + (b - a) * share - w * share, w);
  };
  z.whole = () => { const [f, t] = o.full(); go(f, t - f); };
  // another day or program starts whole; the same one keeps its place when fresh numbers come
  z.at = n => { if (n !== name) { name = n; goal = z.view = null; cancelAnimationFrame(raf); raf = 0; } };
  z.within = ([f, t]) => { if (z.view && (z.view[0] < f - 1 || z.view[1] > t + 1)) { goal = z.view = null; } return z.view; };
  z.tell = () => {
    if (!bar) return;
    const [f, t] = o.full(), v = z.view;
    bar.classList.toggle('on', !!v);
    if (v) { bar.firstElementChild.style.left = `${(v[0] - f) / (t - f) * 100}%`; bar.firstElementChild.style.width = `${(v[1] - v[0]) / (t - f) * 100}%`; }
    const [text, back] = note.children, words = zoomHint(), all = o.all();
    if (text.textContent !== words) text.textContent = words;
    if (back.textContent !== all) back.textContent = all;
    note.classList.toggle('on', !!v);
  };
  z.attach = (plot, noteEl) => {
    bar = plot.querySelector('.zm-bar'); note = noteEl;
    const share = x => { const r = plot.getBoundingClientRect(); return Math.min(1, Math.max(0, (x - r.left) / r.width)); };
    // WKWebView sends a cumulative scale for a trackpad pinch. Some devices
    // instead send Ctrl+wheel. Consume only gestures that started on the plot.
    let gestureScale = 0;
    if (api.mac) {
      plot.addEventListener('gesturestart', e => {
        e.preventDefault();
        gestureScale = e.altKey ? 1 : 0;
      }, { passive: false });
      plot.addEventListener('gesturechange', e => {
        e.preventDefault();
        if (!e.altKey) gestureScale = 0;
        if (!gestureScale || !(e.scale > 0)) return;
        zoomAt(share(e.clientX), gestureScale / e.scale);
        gestureScale = e.scale;
      }, { passive: false });
      plot.addEventListener('gestureend', e => {
        e.preventDefault();
        gestureScale = 0;
      }, { passive: false });
    }
    plot.addEventListener('wheel', e => {
      if (!e.altKey && !e.shiftKey) {
        // A Mac pinch may arrive as Ctrl+wheel. Keep the global page zoom out of it.
        if (api.mac && e.ctrlKey) e.preventDefault();
        return;
      }
      if (e.ctrlKey && !api.mac) return;
      if (gestureScale && e.ctrlKey) { e.preventDefault(); return; }
      const horizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY);
      const px = (horizontal ? e.deltaX : e.deltaY) * (e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? 300 : 1);
      if (!px) return;
      if (e.altKey) {
        e.preventDefault();
        zoomAt(share(e.clientX), 2 ** (Math.max(-300, Math.min(300, px)) / 260));
        return;
      }
      if (!goal || !plot.clientWidth) return;
      e.preventDefault();
      const [a,b] = goal;
      go(a + px / plot.clientWidth * (b - a) * .8, b - a);
    }, { passive: false });
    // two fingers: the hour under each stays under it
    let pinch = null;
    const two = e => { const [p, q] = [share(e.touches[0].clientX), share(e.touches[1].clientX)].sort((x, y) => x - y); return [p, Math.max(q, p + .04)]; };
    plot.addEventListener('touchstart', e => {
      if (e.touches.length !== 2 || (!ANDROID && !api.web && !e.altKey)) { pinch = null; return; }
      e.preventDefault(); o.start?.();
      const [a, b] = now(), [p, q] = two(e);
      pinch = [a + (b - a) * p, a + (b - a) * q];
    }, { passive: false });
    plot.addEventListener('touchmove', e => {
      if (!pinch || e.touches.length !== 2) return;
      e.preventDefault();
      const [p, q] = two(e), w = (pinch[1] - pinch[0]) / (q - p);
      go(pinch[0] - w * p, w);
    }, { passive: false });
    for (const n of ['touchend', 'touchcancel']) plot.addEventListener(n, () => { pinch = null; });
    plot.addEventListener('keydown', e => {
      if (e.ctrlKey || e.altKey || e.metaKey) return;
      if (e.key === '+' || e.key === '=') zoomAt(.5, .7); else if (e.key === '-') zoomAt(.5, 1 / .7); else if (e.key === '0') z.whole(); else return;
      e.preventDefault();
    });
    let hold = null;
    const drag = e => { const [f, t] = o.full(), [a, b] = now(); go(f + share(e.clientX) * (t - f) - hold * (b - a), b - a); };
    bar.addEventListener('pointerdown', e => {
      e.stopPropagation();
      if (e.button !== 0 || !goal) return;
      const [f, t] = o.full(), [a, b] = goal, at = (f + share(e.clientX) * (t - f) - a) / (b - a);
      hold = at >= 0 && at <= 1 ? at : .5;
      bar.setPointerCapture(e.pointerId);
      drag(e);
    });
    bar.addEventListener('pointermove', e => { if (hold !== null) { e.stopPropagation(); drag(e); } });
    for (const n of ['pointerup', 'pointercancel']) bar.addEventListener(n, e => { hold = null; e.stopPropagation(); });
    bar.addEventListener('click', e => e.stopPropagation());
    note.querySelector('button').addEventListener('click', z.whole);
  };
  return z;
}
// Hours under a graph: round times, never closer to each other than `most` marks allow
const ZOOM_STEPS = [120, 300, 600, 900, 1800, 3600, 7200, 10800, 14400, 21600, 28800, 43200];
const zoomStep = (span, most) => ZOOM_STEPS.find(s => span / s <= most) || 43200;
const markShift = x => x > 94 ? ';transform:translateX(-100%)' : x < 5 ? ';transform:none' : '';

/* ================= 4.0: the day as one soft line =================
   Which program you were in, and when. The line swells where you were busy and takes the colour of
   the program; the cursor names it. One shape and one gradient, drawn again only when the data changes. */
const WAVE = { w: 408, h: 76, bins: 170 };
let waveDay = '', waveDays = null, waveSrc = null, waveSrcDay = 0, waveOpen = false, waveKey = '';
const waveWord = (ru, en) => settings.lang === 'en' ? en : ru;
function waveData() {
  const today = workDay(), open = openTime();
  if (waveSrc === appStats && waveSrcDay === today && waveOpen === open) return waveDays;
  waveSrc = appStats; waveSrcDay = today; waveOpen = open; waveDays = new Map();
  const put = (a, list, to) => {
    for (const [key, d] of list) {
      if (!d.ranges.length) continue;
      const day = waveDays.get(key) || { segs: [], open: open ? [] : null, rough: false };
      for (const [x, y] of d.ranges) day[to].push([x, y, a.exe]);
      if (to === 'open' || !open) day.rough ||= d.estimated;
      waveDays.set(key, day);
    }
  };
  for (const a of appStats) { put(a, appDays(a, '', false), 'segs'); if (open) put(a, appDays(a, '', true), 'open'); }
  return waveDays;
}
/* Open time on the one line: many programs are open at once, so a moment belongs to the one you are in;
   with none in front, to the last one you were in while it stays open, else to the one open longest that day. */
function waveFill(active, open) {
  const secs = new Map(), out = [];
  for (const [a, b, e] of open) secs.set(e, (secs.get(e) || 0) + b - a);
  let now = '', at = Math.min(...open.map(r => r[0]), ...active.map(r => r[0]));
  const push = (a, b, e) => { const last = out.at(-1); if (last && last[2] === e && last[1] === a) last[1] = b; else out.push([a, b, e]); now = e; };
  const fill = to => {
    const cuts = [...new Set(open.flatMap(r => [r[0], r[1]]).filter(x => x > at && x < to))].sort((a, b) => a - b);
    for (const end of [...cuts, to]) {
      const on = open.filter(([a, b]) => a <= at && b >= end).map(r => r[2]);
      if (on.length) push(at, end, on.includes(now) ? now : on.reduce((x, y) => secs.get(y) > secs.get(x) ? y : x));
      at = end;
    }
  };
  for (const [a, b, e] of [...active].sort((x, y) => x[0] - y[0])) {
    if (a > at) fill(a);
    if (b > at) { push(at, b, e); at = b; }
  }
  const end = Math.max(...open.map(r => r[1]));
  if (end > at) fill(end);
  return out;
}
// Six most used programs keep a colour of their own on every day; the rest share a grey
function waveColors() {
  const top = [...appStats].sort((a, b) => (b.total?.active || 0) - (a.total?.active || 0)).slice(0, PROJECT_COLORS);
  top.sort((a, b) => (a.added || 0) - (b.added || 0) || a.exe.localeCompare(b.exe));
  return new Map(top.map((a, i) => [a.exe, `var(--pc-${i})`]));
}
// view: [from, to] of the part to draw, null for the whole day
function waveShape(day, zoom = null) {
  // one thing at a time: a piece that starts under another one begins where that one ends
  const segs = [];
  let end = -1;
  for (const [a, b, exe] of [...day.segs].sort((x, y) => x[0] - y[0])) {
    const from = Math.max(a, end), to = day.rough ? from + b - a : b;
    if (to > from) { segs.push([from, to, exe]); end = to; }
  }
  let from = Math.floor(segs[0][0] / 3600) * 3600, to = Math.ceil(end / 3600) * 3600;
  if (to - from < 4 * 3600) to = from + 4 * 3600;
  const full = [from, to], view = zoom?.within(full);
  // a part is drawn with a little beyond its edges, so what goes on there does not look cut
  const pad = view ? 20 : 0, n = WAVE.bins + 2 * pad, per = new Map();
  if (view) { const s = (view[1] - view[0]) / WAVE.bins; from = view[0] - pad * s; to = view[1] + pad * s; }
  const step = (to - from) / n;
  for (const [a, b, exe] of segs) {
    const row = per.get(exe) || per.set(exe, new Float32Array(n)).get(exe);
    for (let i = Math.max(0, Math.floor((a - from) / step)); i < n && from + i * step < b; i++) row[i] += (Math.min(b, from + (i + 1) * step) - Math.max(a, from + i * step)) / step;
  }
  const K = [.06, .12, .2, .24, .2, .12, .06]; // a light blur: seconds of switching do not become spikes
  const sum = new Float32Array(n), lead = new Array(n).fill(''), best = new Float32Array(n);
  for (const [exe, row] of per) for (let i = 0; i < n; i++) {
    let v = 0;
    for (let k = -3; k <= 3; k++) v += (row[i + k] || 0) * K[k + 3];
    sum[i] += v;
    if (v > best[i]) { best[i] = v; lead[i] = exe; }
  }
  const runs = [];
  for (let i = 0; i < n; i++) {
    const exe = sum[i] > .04 ? lead[i] : '', last = runs.at(-1);
    if (last && last.exe === exe) last.to = i + 1; else runs.push({ exe, from: i, to: i + 1 });
  }
  // every stretch is a pebble of its own: full in the middle, narrow where one program gives way to another
  const ease = v => v * v * (3 - 2 * v), form = new Float32Array(n);
  for (const r of runs) {
    const len = r.to - r.from, edge = Math.max(2, Math.min(17, len / 2));
    for (let i = r.from; i < r.to; i++) {
      const p = (i - r.from + .5), near = ease(Math.min(1, Math.min(p, len - p) / edge)), round = 1 - .24 * Math.abs(2 * p / len - 1) ** 2;
      form[i] = Math.min(1, sum[i]) * (.3 + .7 * near) * round * Math.min(1, .5 + len / 26);
    }
  }
  let shape = form;
  if (view) {
    shape = form.slice(pad, n - pad); [from, to] = view;
    for (const r of runs) { r.from = Math.max(0, r.from - pad); r.to = Math.min(WAVE.bins, r.to - pad); }
    runs.splice(0, runs.length, ...runs.filter(r => r.to > r.from));
  }
  // the exact times of a run come from the records, not from the drawing
  for (const r of runs) {
    if (!r.exe) continue;
    const a = from + r.from * step, b = from + r.to * step;
    r.a = Infinity; r.b = 0; r.sec = 0;
    for (const [x, y, exe] of segs) if (exe === r.exe && y > a && x < b) { const p = Math.max(x, a), q = Math.min(y, b); r.a = Math.min(r.a, p); r.b = Math.max(r.b, q); r.sec += q - p; }
  }
  return { segs, from, to, full, view, step, sum: shape, runs: runs.filter(r => !r.exe || r.sec >= 1), sec: segs.reduce((x, s) => x + s[1] - s[0], 0) };
}
function wavePath(sum) {
  const n = sum.length, dx = WAVE.w / n, mid = WAVE.h / 2, half = mid - 2, up = [], down = [];
  for (let i = 0; i < n; i++) {
    const v = Math.min(1, sum[i]), y = v < .02 ? 0 : 2 + (half - 2) * v ** .8, x = ((i + .5) * dx).toFixed(1);
    up.push([x, (mid - y).toFixed(1)]); down.push([x, (mid + y).toFixed(1)]);
  }
  const line = p => p.map(([x, y], i) => i + 1 < p.length ? `Q${x} ${y} ${((+x + +p[i + 1][0]) / 2).toFixed(1)} ${((+y + +p[i + 1][1]) / 2).toFixed(1)}` : `L${x} ${y}`).join('');
  return `M0 ${mid}${line(up)}L${WAVE.w} ${mid}${line(down.reverse())}Z`;
}
function renderWave() {
  const box = $('#dayWave');
  if (!box) return;
  const days = waveData(), today = dayKey(workDay());
  box.hidden = !days.size;
  if (box.hidden) return;
  const list = [...new Set([...days.keys(), today])].filter(k => k <= today).sort();
  if (!list.includes(waveDay) || !waveDay) waveDay = days.has(today) ? today : list.at(-2) || today;
  const at = list.indexOf(waveDay), day = days.get(waveDay);
  if (day?.open) { day.segs = waveFill(day.segs, day.open); day.open = null; }
  const key = [innerWidth < 460, openTime(), waveDay, settings.lang, at, list.length, day ? day.segs.length + ':' + Math.round(activitySecondsOf(day.segs) / 60) : 0, appStats.length].join('|');
  box._list = list;
  if (key === waveKey) return;
  waveKey = key;
  if (!box.firstChild) buildWave(box);
  box._z.at(waveDay);
  box._day = day;
  const st = day ? waveShape(day, box._z) : null, name = waveDay === today ? t('adToday') : dayLong(parseDay(waveDay));
  const colors = waveColors(), apps = new Map(appStats.map(a => [a.exe, a]));
  box.querySelector('.dw-prev').disabled = at <= 0;
  box.querySelector('.dw-next').disabled = at >= list.length - 1;
  paintWave(box, st, {
    day: waveDay, ranges: day ? mergeActivity(day.segs.map(([a, b]) => [a, b])) : [],
    rest: [name, st ? `${day.rough ? '≈ ' : ''}${fmtDur(st.sec)} ${openTime() ? waveWord('с программами', 'with apps open') : waveWord('в программах', 'in apps')}` : waveWord('Пока пусто', 'Nothing yet')],
    empty: openTime() ? waveWord('Программы закрыты', 'Your apps were closed') : waveWord('Ничего из ваших программ', 'None of your apps'),
    color: exe => colors.get(exe) || 'var(--pc-other)', own: exe => colors.has(exe),
    name: exe => apps.get(exe)?.name || exe,
    ico: exe => { const a = apps.get(exe); return a ? avatar(a.name, a.exe, a.icon) : ''; },
  });
}
// The same line inside a program's card: one day in that program, in the colours of the projects
function renderCardWave(chart, app, day, activity) {
  let box = chart.firstElementChild;
  if (!box || !box.classList.contains('daywave')) {
    chart.innerHTML = '<div class="daywave in-card"></div>';
    buildWave(box = chart.firstElementChild);
    chart._activityKey = null;
  }
  chart._activityKey ??= (box._sel = null, box._key = '', 'wave');
  const totals = segTotals([activity.segs]), colors = projectColors(totals), nameOf = projectNamer();
  // the shape wants a word for every piece: "p" and the project, or "n" while no timer was running
  const code = k => k === null ? 'n' : 'p' + k, back = c => c === 'n' ? null : c.slice(1);
  const segs = activity.segs.map(([a, b, k]) => [a, b, code(k)]);
  const key = [app.exe, day, openTime(), settings.lang, innerWidth < 460, segs.length, Math.round(activitySecondsOf(segs) / 60), [...totals].map(([k, v]) => k + Math.round(v / 60))].join('|');
  if (box._key === key) return;
  if (box._info?.day !== day) box._sel = null;
  box._key = key;
  box._z.at(app.exe + day);
  box._day = segs.length ? { segs, rough: activity.estimated } : null;
  const st = box._day ? waveShape(box._day, box._z) : null;
  paintWave(box, st, {
    day, ranges: activity.ranges,
    rest: st ? [`${activity.estimated ? '≈ ' : ''}${activityClock(st.segs[0][0])}–${activityClock(Math.ceil(st.segs.at(-1)[1] / 60) * 60)}`, waveHint()]
      : [openTime() ? waveWord('В этот день не открывали', 'Not opened this day') : t('activityNone'), activity.unknown ? t('activityUnknown') : ''],
    empty: openTime() ? waveWord('программа закрыта', 'closed') : t('apIdle'), minutes: true,
    color: c => `var(--${colors.get(back(c)) || 'pc-other'})`, own: c => colors.get(back(c)) !== 'pc-other',
    name: c => nameOf(back(c)), ico: () => '',
  });
}
const waveHint = () => waveWord('Выделите часть линии, чтобы добавить её в историю', 'Select a part of the line to add it to your history');

function paintWave(box, st, info) {
  box._w = st; box._info = info; box._rest = info.rest;
  const plot = box.querySelector('.dw-plot'), { color, name } = info;
  if (st) {
    const pct = i => (i / WAVE.bins * 100), solid = st.runs.filter(r => r.exe), stops = [];
    solid.forEach((r, i) => {
      const prev = solid[i - 1], next = solid[i + 1], soft = (x, y) => x && y && y.from - x.to < 2 ? .5 : 0;
      stops.push([pct(r.from) + soft(prev, r), r.exe], [pct(r.to) - soft(r, next), r.exe]);
    });
    box.querySelector('linearGradient').innerHTML = stops.map(([p, exe]) => `<stop offset="${p.toFixed(2)}%" style="stop-color:${color(exe)}"/>`).join('');
    const d = wavePath(st.sum);
    plot.querySelectorAll('path').forEach(p => p.setAttribute('d', d));
    const span = st.to - st.from, every = zoomStep(span, innerWidth < 460 ? 4 : 6), marks = [];
    for (let s = st.view ? Math.ceil(st.from / every) * every : st.from; s <= st.to; s += every) { const x = (s - st.from) / span * 100; marks.push(`<span style="left:${x.toFixed(2)}%${markShift(x)}">${activityClock(s)}</span>`); }
    box.querySelector('.dw-hours').innerHTML = marks.join('');
    const secs = new Map();
    for (const [a, b, exe] of st.segs) secs.set(exe, (secs.get(exe) || 0) + b - a);
    if (!st.view || !box._seen) box._seen = new Set((st.view ? waveShape(box._day) : st).runs.map(r => r.exe)); // the legend is about the whole day at any zoom
    const seen = box._seen, rows = [...secs].filter(([e]) => seen.has(e)).sort((a, b) => b[1] - a[1]), own = rows.filter(([e]) => info.own(e)), rest = rows.length - own.length;
    box.querySelector('.dw-key').innerHTML = own.map(([e, s]) => `<span><i style="background:${color(e)}"></i><b>${esc(name(e))}</b>${info.minutes ? `<em>${fmtDur(s)}</em>` : ''}</span>`).join('') + (rest ? `<span><i style="background:var(--pc-other)"></i>${waveWord('Другие', 'Others')}</span>` : '');
    plot.setAttribute('aria-label', `${box._rest.join(', ')}. ${rows.map(([e, s]) => `${name(e)} ${fmtDur(s)}`).join(', ')}`);
  } else {
    box._sel = null;
    plot.querySelectorAll('path').forEach(p => p.setAttribute('d', ''));
    box.querySelector('.dw-hours').innerHTML = box.querySelector('.dw-key').innerHTML = '';
  }
  box.classList.toggle('empty', !st);
  if (st) box._z.tell();
  paintPick(box);
}
function waveSay(box, title, sub) {
  const h = box.querySelector('.dw-title'), s = box.querySelector('.dw-sub');
  if (h.textContent !== title) h.textContent = title;
  if (s.textContent !== sub) s.textContent = sub;
}
// The cursor at a share of the width (0..1); -1 puts the day itself back
function waveAt(x, box = $('#dayWave')) {
  const st = box._w, on = !!st && x >= 0;
  box.classList.toggle('on', on);
  let [title, sub] = box._rest;
  if (on) {
    x = Math.min(1, Math.max(0, x));
    const plot = box.querySelector('.dw-plot'), i = Math.min(WAVE.bins - 1, Math.floor(x * WAVE.bins)), sec = st.from + x * (st.to - st.from);
    const r = waveRun(st, i), px = x * plot.clientWidth, cur = box.querySelector('.dw-cur');
    box.classList.toggle('hit', !!r);
    cur.style.transform = `translateX(${px.toFixed(1)}px)`;
    const clock = box.querySelector('.dw-time');
    clock.textContent = activityClock(sec);
    clock.style.transform = `translateX(${Math.min(plot.clientWidth - 22, Math.max(22, px)).toFixed(1)}px)`;
    if (r) {
      if (cur.dataset.exe !== r.exe) { cur.dataset.exe = r.exe; cur.firstElementChild.innerHTML = box._info.ico(r.exe); }
      box.querySelector('.dw-lit').style.clipPath = `inset(0 ${(100 - r.to / WAVE.bins * 100).toFixed(2)}% 0 ${(r.from / WAVE.bins * 100).toFixed(2)}%)`;
      title = box._info.name(r.exe);
      sub = `${activityClock(r.a)}–${activityClock(r.b)} · ${activityDuration(Math.round(r.sec))}`;
    } else { title = activityClock(sec); sub = box._info.empty; }
  }
  box._x = on ? x : -1;
  waveSay(box, title, sub);
}
// a narrow piece is easier to catch: one step beside it still counts
const waveRun = (st, i) => st.runs.find(q => q.exe && i >= q.from && i < q.to) || st.runs.find(q => q.exe && i >= q.from - 1 && i < q.to + 1);

/* ---- a part of the line picked for the history ----
   What is in the history already is left out by itself. Pieces with short pauses between them make one session. */
const WAVE_PAUSE = 15 * 60000;
function wavePieces(info, [from, to]) {
  const out = [];
  for (const [a, b] of activityUnlogged(info.day, info.ranges, from, to, sessions)) {
    const last = out.at(-1);
    if (last && a - last.end <= WAVE_PAUSE && !sessions.some(s => s.start < a && s.end > last.end)) { last.end = b; last.dur += b - a; }
    else out.push({ start: a, end: b, dur: b - a });
  }
  return out.map(p => ({ ...p, dur: Math.round(p.dur / 1000) })).filter(p => p.dur > 0);
}
function paintPick(box) {
  const st = box._w, sel = st && box._sel;
  if (sel) { sel[0] = Math.max(st.full[0], sel[0]); sel[1] = Math.min(st.full[1], sel[1]); }
  box.classList.toggle('picked', !!sel);
  const mark = box.querySelector('.dw-sel'), tell = box.querySelector('.dw-hint'); // said until it was used once
  tell.hidden = !st || !!sel || !!settings.waveUsed;
  tell.textContent = waveHint();
  mark.hidden = !sel;
  if (!sel) { waveAt(box._still ? box._x : -1, box); return; } // zooming keeps the cursor where it is
  box.classList.remove('on', 'hit');
  const at = s => Math.min(100, Math.max(0, (s - st.from) / (st.to - st.from) * 100)), sec = wavePieces(box._info, sel).reduce((n, p) => n + p.dur, 0);
  mark.hidden = sel[1] <= st.from || sel[0] >= st.to; // the picked part may be off the screen
  mark.querySelectorAll('.dw-grip').forEach((g, i) => { g.hidden = sel[i] < st.from || sel[i] > st.to; });
  mark.style.left = `${at(sel[0])}%`; mark.style.width = `${at(sel[1]) - at(sel[0])}%`;
  box.querySelector('.dw-lit').style.clipPath = `inset(0 ${(100 - at(sel[1])).toFixed(2)}% 0 ${at(sel[0]).toFixed(2)}%)`;
  const label = cleanName($('#label').value) || t('pvNone'), add = box.querySelector('.dw-add');
  waveSay(box, `${activityClock(sel[0])}–${activityClock(sel[1])}`, sec ? `${activityDuration(sec)} · ${label}` : t('activityAlreadyLogged'));
  add.textContent = innerWidth < 460 ? waveWord('Добавить', 'Add') : waveWord('Добавить в историю', 'Add to history');
  add.hidden = !sec;
  box.querySelector('.dw-drop').textContent = waveWord('Отмена', 'Cancel');
}
function addPick(box) {
  const st = box._w, sel = box._sel;
  if (!st || !sel) return;
  const pieces = wavePieces(box._info, sel), label = cleanName($('#label').value), sec = pieces.reduce((n, p) => n + p.dur, 0);
  if (!sec) return;
  for (const p of pieces) sessions.push({ id: newId(), ...p, label, full: false, manual: true });
  sessions.sort((a, b) => a.start - b.start);
  box._sel = null;
  settings.waveUsed = true;
  persistNow();
  render();
  if (adExe) renderAppDetail(); // the stretch takes the colour of its project
  if (view === 'stats') renderStats();
  paintPick(box);
  toast(t('adAdded')(activityDuration(sec)));
}

let waveIds = 0;
function buildWave(box) {
  const arrow = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
  const svg = cls => `<svg class="${cls}" viewBox="0 0 ${WAVE.w} ${WAVE.h}" preserveAspectRatio="none" aria-hidden="true">`, id = `dwGrad${++waveIds}`;
  box.innerHTML = `<div class="dw-head"><div class="dw-text" aria-live="polite"><div class="dw-title"></div><div class="dw-sub"></div></div>
      ${box.id === 'dayWave' ? '<button class="range-pick time-pick" type="button"><span></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 10l5 5 5-5"/></svg></button>' : ''}
      <button class="dw-nav dw-prev" type="button" aria-label="←">${arrow('M14.5 6l-6 6 6 6')}</button><button class="dw-nav dw-next" type="button" aria-label="→">${arrow('M9.5 6l6 6-6 6')}</button></div>
    <div class="dw-plot" tabindex="0" role="img"><i class="dw-thread"></i>
      <div class="dw-sel" hidden><button class="dw-grip" type="button" data-e="0" aria-label="${esc(t('activityFrom'))}"></button><button class="dw-grip" type="button" data-e="1" aria-label="${esc(t('activityTo'))}"></button></div>
      ${svg('dw-all')}<defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" x2="${WAVE.w}" y1="0" y2="0"></linearGradient></defs><path fill="url(#${id})"/></svg>
      ${svg('dw-lit')}<path fill="url(#${id})"/></svg>
      <div class="dw-cur"><span class="dw-ico"></span></div>${ZOOM_BAR}</div>
    <div class="dw-axis" aria-hidden="true"><div class="dw-hours"></div><span class="dw-time"></span></div>
    <div class="dw-foot"><div class="dw-key"></div><div class="dw-act"><button class="dw-add" type="button"></button><button class="dw-drop" type="button"></button></div></div><div class="dw-hint" hidden></div>${ZOOM_NOTE}`;
  const plot = box.querySelector('.dw-plot'), card = box.closest('#adDayChart');
  let drag = null;
  const share = e => { const r = plot.getBoundingClientRect(); return Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)); };
  const secOf = x => { const st = box._w; return Math.round((st.from + x * (st.to - st.from)) / 60) * 60; };
  const pick = (a, b) => { box._sel = [Math.min(a, b), Math.max(a, b)]; paintPick(box); };
  const drop = () => { box._sel = null; paintPick(box); };
  const pickRun = x => {
    const r = box._w && waveRun(box._w, Math.min(WAVE.bins - 1, Math.floor(x * WAVE.bins)));
    if (r) pick(Math.floor(r.a / 60) * 60, Math.ceil(r.b / 60) * 60);
    return !!r;
  };
  box._z = makeZoom({
    full: () => box._w?.full || [0, 86400], all: () => waveWord('Весь день', 'Whole day'),
    paint: () => { if (!box._day) return; box._still = true; paintWave(box, waveShape(box._day, box._z), box._info); box._still = false; },
    start: () => { if (drag) { drag = null; if (card) card._busy = false; box._sel = null; } },
  });
  box._z.attach(plot, box.querySelector('.zm-note'));
  plot.addEventListener('dblclick', () => { if (box._z.view) { drop(); box._z.whole(); } });
  plot.addEventListener('pointerdown', e => {
    if (e.button !== 0 || drag || !box._w) return;
    const g = e.target.closest('.dw-grip');
    drag = { id: e.pointerId, x: e.clientX, from: g ? box._sel[1 - g.dataset.e] : secOf(share(e)), moved: !!g };
    if (card) card._busy = true;
    plot.setPointerCapture(e.pointerId);
  });
  plot.addEventListener('pointermove', e => {
    if (drag) {
      if (!drag.moved && Math.abs(e.clientX - drag.x) < 4) return;
      drag.moved = true;
      const at = secOf(share(e));
      if (at !== drag.from) pick(drag.from, at);
    } else if (!box._sel) waveAt(share(e), box);
  });
  const end = e => {
    if (!drag || drag.id !== e.pointerId) return;
    const { moved } = drag;
    drag = null;
    if (card) card._busy = false;
    if (e.type !== 'pointerup' || moved) return;
    // a plain click takes the whole piece under it; a click elsewhere lets the selection go
    if (box._sel) drop(); else pickRun(share(e));
  };
  for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) plot.addEventListener(n, end);
  plot.addEventListener('pointerleave', () => { if (!drag && !box._sel) waveAt(-1, box); });
  plot.addEventListener('blur', () => { if (!drag && !box._sel) waveAt(-1, box); });
  box.addEventListener('keydown', e => {
    const to = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0, st = box._w, g = e.target.closest('.dw-grip');
    if (e.key === 'Escape') { if (box._sel) { e.stopPropagation(); drop(); } else waveAt(-1, box); return; }
    if (!st) return;
    if (g && to) {
      e.preventDefault();
      const s = [...box._sel], i = +g.dataset.e, v = s[i] + to * (e.shiftKey ? 300 : 60);
      if (i ? v > s[0] && v <= st.full[1] : v < s[1] && v >= st.full[0]) { s[i] = v; pick(...s); }
      return;
    }
    if (e.target !== plot || box._sel) return;
    if (e.key === 'Enter' && box._x >= 0) { pickRun(box._x); return; }
    if (!to) return;
    e.preventDefault();
    const mid = r => (r.from + r.to) / 2 / WAVE.bins, solid = st.runs.filter(r => r.exe), x = box._x ?? -1;
    const next = to > 0 ? solid.find(r => mid(r) > x + .001) : x < 0 ? solid.at(-1) : solid.findLast(r => mid(r) < x - .001);
    if (next) waveAt(mid(next), box);
  });
  box.querySelector('.dw-add').addEventListener('click', () => addPick(box));
  box.querySelector('.dw-drop').addEventListener('click', drop);
  box.querySelectorAll('.dw-nav').forEach(b => b.addEventListener('click', () => {
    const l = box._list, i = l.indexOf(waveDay) + (b.classList.contains('dw-next') ? 1 : -1);
    if (!l[i]) return;
    waveDay = l[i];
    box._sel = null;
    renderWave();
    plot.animate?.([{ opacity: .2, transform: `translateX(${b.classList.contains('dw-next') ? 10 : -10}px)` }, { opacity: 1, transform: 'none' }], { duration: 170, easing: 'cubic-bezier(.2,.8,.2,1)' });
  }));
}

/* ---- adding a program: the list first, the icons after it, a word while it looks ---- */
let pickerBusy = false;
function pickerWait() {
  $('#appCandidates').innerHTML = `<div class="cand-wait" role="status"><i class="spin"></i><span>${waveWord('Ищу программы на компьютере…', 'Looking for programs on this PC…')}</span></div>`
    + '<div class="cand-ghost" aria-hidden="true"><i></i><b></b></div>'.repeat(4);
}
async function pickerIcons() {
  if (!api.appsIcons) return;
  const need = [...appCands, ...appInstalled].filter(c => !c.icon && c.path);
  for (let i = 0; i < need.length && !$('#appPicker').hidden; i += 16) {
    const part = need.slice(i, i + 16), icons = await api.appsIcons(part.map(c => c.path)) || {};
    for (const c of part) if (icons[c.path]) c.icon = icons[c.path];
    // only the pictures change: the rows stay where they are
    $$('#appCandidates .cand').forEach(row => {
      const c = pickItems[row.dataset.i], ico = row.querySelector('.app-ico');
      if (c?.icon && ico && !ico.classList.contains('has-img')) ico.outerHTML = avatar(c.name, c.exe, c.icon);
    });
  }
}

/* The hours the period chart shows on the computer: only those you work in, so the page is not half empty */
function closeWindow(list) {
  let a = Infinity, b = -Infinity;
  for (const segs of list) for (const [x, y] of segs) { a = Math.min(a, x); b = Math.max(b, y); }
  if (a > b) { a = 9 * 3600; b = 18 * 3600; }
  let from = Math.floor(a / 3600), to = Math.ceil(b / 3600);
  while (to - from < 8) { to++; if (to - from < 8) from--; }
  from *= 3600; to *= 3600;
  return { from, to, at: sec => (sec - from) / (to - from) * 100 };
}
// a few hours above it, no lines; never closer to each other than the words need
function axisStep(chart, win, quiet) {
  const w = (chart.clientWidth || 388) - (quiet ? 68 : 142), hours = (win.to - win.from) / 3600;
  return ZOOM_STEPS.find(s => w / hours * s / 3600 >= 62) || 43200;
}
function quietAxis(win, quiet, step, n) {
  if (!n) return '';
  return `<div class="ap-axis${quiet ? ' quiet' : ''}" aria-hidden="true"><div>${Array.from({ length: Math.max(0, Math.floor(win.to / step) - Math.ceil(win.from / step) + 1) }, (_, i) => (Math.ceil(win.from / step) + i) * step).map(s => [s, win.at(s)]).map(([s, x]) =>
    `<span style="left:${x.toFixed(2)}%${markShift(x)}">${activityClock(s)}</span>`).join('')}</div></div>`;
}
// many rows: a date only where a new week (or month) begins
function newSpan(r, before, monthly) {
  const of = x => { const d = new Date(x.day0); return monthly ? d.getMonth() : addDays(x.day0, -((d.getDay() + 6) % 7)); };
  return !before || of(r) !== of(before);
}
/* ================= Boot ================= */
// The last run ended unexpectedly (the host saw its "running" mark still there): say so, and what was kept
function showCrashNote(c, bootLogged) {
  if (!c || !c.alive) return;
  const lines = [t('crashAt')(hm(c.alive))];
  const touched = !isUntouched();
  const done = Math.max(0, Math.floor((timer.total - currentRemaining()) / 1000));
  if (bootLogged) lines.push(t('crashLogged')(fmtDur(bootLogged)));
  else if (series && !seriesPos.startsWith('wait')) lines.push(t('crashGoes')($('#cycleInfo').textContent));
  else if (timer.phase === 'work' && touched) lines.push((timer.running ? t('crashRun') : t('crashPaused'))(fmtDur(done), fmtDur(Math.round(timer.total / 1000))));
  lines.push(t('crashToday')(fmtDur(todaySec())));
  if (c.saved) lines.push(t('crashSaved')(startOfDay(c.saved) === startOfDay() ? hm(c.saved) : `${dayTitle(c.saved)}, ${hm(c.saved)}`));
  confirmModal(t('crashTitle'), lines.join('\n'), t('gotIt'), { safe: true, noCancel: true });
}
(async function boot() {
  if (ANDROID) {
    Object.values(I18N).forEach(l => { l.popup = l.popupA; l.popupDesc = l.popupDescA; l.dataDesc = l.dataDescA; l.workLen = l.work; l.breakLen = l.break; });
    I18N.ru.trayTest = 'Проверка сигнала'; I18N.en.trayTest = 'Test the alert'; // shorter labels on the phone
  }
  const data = (await api.load()) || {};
  settings = { ...DEFAULTS, ...(data.settings || {}) };
  // 2.17: the endless timer is the new default — once, for everyone
  if (!settings.endlessDefault) { settings.seriesCount = 0; settings.endlessDefault = 1; }
  // 2.19.3: endless once more for everyone (the count got its own ∞ switch); a long break needs a length
  if (!settings.endless3) { if (settings.seriesCount > 0) settings.seriesLast = settings.seriesCount; settings.seriesCount = 0; settings.endless3 = 1; }
  if (!(settings.longBrk >= 5)) settings.longBrk = 15;
  sessions = Array.isArray(data.sessions) ? data.sessions : [];
  dedupeSessions(); // twins logged by two devices before 2.17.1
  projects = data.projects && typeof data.projects === 'object' ? data.projects : {};
  systemDark = await api.systemDark();
  autostartOn = !!(await api.autostart());
  if (data.current && data.current.label) $('#label').value = data.current.label;

  applyTheme();
  applyZoom();
  applyI18n();
  applyMode();
  setPhase('work');
  if (ANDROID) applyHostTimer(data.timer);
  let bootLogged = 0; // a session that ran out while the app was closed, logged just now
  const savedSeries = ANDROID && data.timer && data.timer.series ? data.timer.series : (data.current && data.current.series);
  if (unattended(savedSeries)) setPhase('work');
  else if (validSeries(savedSeries)) { series = { logged: 0, pausedAt: 0, ...savedSeries }; applySeries(true); }
  else if (!ANDROID && data.current && data.current.timer) {
    applyHostTimer(data.current.timer); // the timer kept going while the app was closed
    if (timer.running && Date.now() > timer.endAt + 120000) {
      // it ran out long ago: log it with its real end, quietly, and move to the next phase
      if (timer.phase === 'work') { logWork(true); bootLogged = Math.round(timer.total / 1000); }
      setPhase(timer.phase === 'work' ? 'break' : 'work');
    }
  }
  if (settings.theme !== 'light' && settings.theme !== 'dark') settings.theme = systemDark ? 'dark' : 'light'; // light and dark only now
  bind();
  bindWhen();
  bindAppDetail();
  bindTimeSheet();
  bindAddTime();
  bindTimePicker();
  bindMenu();
  bindArchive();
  bindPlans();
  bindTask();
  bindChips();
  bindUndo();
  bindAuto();
  bindReady();
  undoBase = undoState();
  setTimeout(() => hintCount('boot'), 9000);
  initInfo();
  if (!CLASSIC) { bindAccent(); applyAccent(); MO.init(); const sa = api.showAlert; api.showAlert = d => sa({ ...d, accent: settings.accent }); }
  syncInit(data);
  render();
  if (!CLASSIC) {
    MO.page(view);
    // 4.0 needs a little more room: a small window from before grows once
    if (!settings.look4) { settings.look4 = 1; const k = Math.max(500 / innerWidth, 700 / innerHeight); if (k > 1.02 && api.growWindow) api.growWindow(k); persist(); }
  }
  renderAutostart();
  updateDatalist();
  renderLabelMeta();
  setInterval(tick, 250);
  if (CLASSIC) { renderProjects(); renderStats(); setPager(false); } // neighbour pages are visible while swiping
  openEgg();
  planTick(true);
  renderPlans();
  maybeAskMode();
  if (data.crash) setTimeout(() => showCrashNote(data.crash, bootLogged), 400);
  if (api.ready) { tick(); api.ready(); }
})();

/* The phone's opening: the egg is drawn by CSS from the first frame; when its dial has gone round, it moves
   onto the start key, wherever that is on this screen, and the key takes over */
function openEgg() {
  const sp = $('#splash'); if (!sp) return;
  if (!ANDROID) { sp.remove(); return; }
  setTimeout(() => {
    const key = $('#btnStart').getBoundingClientRect(), pic = sp.querySelector('svg'), from = pic.getBoundingClientRect();
    if (key.width) pic.style.transform = `translate(${key.left + key.width / 2 - from.left - from.width / 2}px, ${key.top + key.height / 2 - from.top - from.height / 2}px) scale(${key.width * 136 / 108 / (from.width * 136 / 160)})`;
    sp.classList.add('go');
    setTimeout(() => sp.remove(), 480);
  }, Math.max(0, 840 - performance.now()));
}
