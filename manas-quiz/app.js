const APP_VERSION = '20261216-05';
const LANGUAGE_KEY = 'manas-quiz-language';
const USER_KEY = 'manas-quiz-user';
const SPLASH_SEEN_KEY = 'manas-quiz-splash-seen';
const KY_UI = {
  'Главная': 'Башкы бет', 'Библиотека': 'Окуу', 'Обучение': 'Окуу', 'Достижения': 'Жетишкендиктер', 'Статистика': 'Статистика', 'Профиль': 'Жеке маалымат',
  'Открыть профиль': 'Профилди ачуу', 'План обучения': 'Окуу планы', 'Выполнение дневной цели': 'Күндүк максаттын аткарылышы',
  'Викторина': 'Викторина', 'Ответь на каждый вопрос из библиотеки.': 'Китепканадагы бардык суроого жооп бер.',
  'Привет, ': 'Салам, ', 'Привет, Асман': 'Салам, Асман', 'ТВОЙ ПЛАН': 'БҮГҮНКҮ ПЛАН', 'Занятие на сегодня': 'Бүгүнкү сабак',
  'Повтори то, что уже изучал, и добавь в память новые вопросы.': 'Өткөн суроолорду кайталап, жаңы суроолорду үйрөн.',
  'Начать занятие': 'Сабакты баштоо', 'Ошибки возвращаются раньше. Верные ответы повторяются через 1, 3, 7, 14 и 30 дней.': 'Ката кеткен суроолор эртерээк кайталанат. Туура жооптор 1, 3, 7, 14 жана 30 күндөн кийин кайталанат.',
  'ТВОЙ ПРОГРЕСС': 'БИЛИМИҢДИН ӨСҮШҮ', 'Память строится постепенно': 'Билим акырындап бекемделет',
  'Здесь только твои ответы на этом устройстве.': 'Жоопторуң ушул түзмөктө гана сакталат.', 'Серия дней': 'Күндүк серия',
  'Изучено вопросов': 'Үйрөнүлгөн суроолор', 'На повторение': 'Кайталоого', 'Усвоено': 'Өздөштүрүлгөн',
  'Пройдено вопросов': 'Жооп берилген суроолор', 'ВЫБЕРИ СВОЙ ТЕМП': 'ӨЗҮҢӨ ЫҢГАЙЛУУ ЫЛДАМДЫКТЫ ТАНДА',
  'Другие занятия': 'Башка машыгуулар', 'Короткий раунд': 'Кыска машыгуу', 'Случайная подборка из всей базы.': 'Бардык базадан тандалган суроолор.',
  'Изучить новое': 'Жаңы суроолор', 'Только вопросы, на которые ты ещё не отвечал.': 'Мурда жооп бербеген суроолор.',
  'Повторить сложное': 'Кыйын суроолорду кайталоо', 'Ошибки и вопросы, которым пора вернуться.': 'Ката кеткен жана кайталоо убагы келген суроолор.',
  'Вся база': 'Толук сынак', 'Большой раунд по всем вопросам о Манасе.': 'Манас тууралуу бардык суроолордон чоң раунд.',
  'Как устроено повторение': 'Кайталоо кандай иштейт',
  'Каждый ответ меняет расписание следующего занятия. Незнакомые и сложные вопросы возвращаются чаще, освоенные — реже.': 'Ар бир жооп кийинки сабактын тартибин өзгөртөт. Жаңы жана кыйын суроолор тезирээк, өздөштүрүлгөндөр сейрек кайталанат.',
  'Не удалось загрузить базу': 'Суроолор базасын жүктөө мүмкүн болгон жок', 'Загружаем вопросы…': 'Суроолор жүктөлүүдө…',
  'Цель выполнена': 'Максат аткарылды', 'до дневной цели': 'күндүк максатка чейин', 'Повторить загрузку': 'Кайра жүктөө',
  'Продолжить: ': 'Улантуу: ', 'Практика по уроку': 'Сабак боюнча машыгуу', 'Закрепить результат': 'Билимди бекемдөө',
  'новый вопрос': 'жаңы суроо', 'новых вопроса': 'жаңы суроо', 'новых вопросов': 'жаңы суроо', '0 новых': '0 жаңы',
  'вопрос к повторению': 'кайталануучу суроо', 'вопроса к повторению': 'кайталануучу суроо', 'вопросов к повторению': 'кайталануучу суроо',
  ' вопросов': ' суроо', 'вопросов': 'суроо', 'Продолжить · ': 'Улантуу · ',
  'Добавить в закладки': 'Сакталганга кошуу', 'Убрать из закладок': 'Сакталгандардан алып салуу',
  'Вопрос сохранён.': 'Суроо сакталды.', 'Вопрос удалён из закладок.': 'Суроо сакталгандардан өчүрүлдү.',
  'Библиотека вопросов': 'Суроолор китепканасы', ' вопросов и ответов по эпосу «Манас»': ' «Манас» эпосу боюнча суроо жана жооп',
  '0 к повторению': '0 суроо кайталоого',
  'Найти вопрос или ответ': 'Суроону же жоопту издөө', 'Поиск по вопросам и ответам': 'Суроо жана жоопторду издөө',
  'Все вопросы': 'Бардык суроолор', 'Закладки': 'Сакталган суроолор',
  'Закладок пока нет. Нажми ☆ у вопроса, чтобы сохранить его для изучения.': 'Азырынча сакталган суроолор жок. Үйрөнүү үчүн суроонун жанындагы ☆ бас.',
  'По этому запросу ничего не найдено.': 'Бул издөө боюнча эч нерсе табылган жок.',
  'Первое занятие': 'Биринчи сабак', 'Заверши свой первый раунд.': 'Биринчи машыгууну бүтүр.',
  'Первые десять': 'Алгачкы он суроо', 'Ответь на десять разных вопросов.': 'Он башка суроого жооп бер.',
  'Ритм учёбы': 'Окуу ыргагы', 'Выполняй дневную цель три дня подряд.': 'Күндүк максатты үч күн катары менен аткар.',
  'Точная память': 'Так эс тутум', 'Получи 80% или выше хотя бы в одном раунде.': 'Бир машыгууда 80% же андан жогору жыйынтыкка жет.',
  'Уверенное знание': 'Бекем билим', 'Усвой десять вопросов: трижды ответь верно с интервалами.': 'Он суроону өздөштүр: ар бирине тыныгуулар менен үч жолу туура жооп бер.',
  'Личная подборка': 'Жеке топтом', 'Сохрани десять вопросов в закладки.': 'Он суроону сакталганга кош.',
  'ТВОИ ВЕХИ': 'ЖЕТИШКЕНДИКТЕР', 'Учёба складывается из маленьких побед': 'Окуу чакан жеңиштерден куралат',
  'достижений открыто': 'жетишкендик ачылды', 'Открыто': 'Ачылды', 'Впереди': 'Алдыда',
  'Последние результаты': 'Акыркы жыйынтыктар', 'Здесь появится история завершённых занятий.': 'Бул жерде бүткөн сабактардын жыйынтыгы көрсөтүлөт.',
  'Занятие': 'Сабак', 'Дата не указана': 'Күнү көрсөтүлгөн эмес',
  'Вопросов пройдено': 'Жооп берилген суроолор', 'из ': 'ичинен ', 'верно с интервалами': 'аралык менен туура жооп берилди',
  'Точность': 'Тактык', ' верных ответов': ' туура жооп',
  'ПОСЛЕДНИЕ 7 ДНЕЙ': 'АКЫРКЫ 7 КҮН', 'Ритм занятий': 'Окуу ыргагы', 'Количество вопросов, на которые ты ответил за день.': 'Күн сайын жооп берилген суроолордун саны.',
  'Измеримый прогресс по ответам, повторам и дневной цели.': 'Жооптор, кайталоо жана күндүк максат боюнча жыйынтык.',
  'Количество ответов за последние семь дней': 'Акыркы жети күндөгү жооптордун саны', 'СОСТОЯНИЕ БАЗЫ': 'БАЗАНЫН АБАЛЫ',
  'Что учить дальше': 'Кийинки үйрөнө турган суроолор', 'Новые вопросы': 'Жаңы суроолор',
  'В процессе усвоения': 'Өздөштүрүлүп жатат', 'Завершённые занятия': 'Бүткөн сабактар',
  'Настройки обучения и перенос локального прогресса.': 'Окуу жөндөөлөрү жана жетишкендиктерди көчүрүү.', 'УЧАСТНИК': 'КАТЫШУУЧУ',
  'Прогресс хранится в этом браузере. Резервная копия поможет перенести его на другое устройство.': 'Жетишкендиктер ушул браузерде сакталат. Камдык көчүрмө аларды башка түзмөккө өткөрүүгө жардам берет.',
  'РИТМ': 'ЫРГАК', 'Дневная цель': 'Күндүк максат', 'Сколько вопросов включать в адаптивное занятие.': 'Күнүмдүк сабакта канча суроо болсун.',
  ' вопросов': ' суроо', 'ДАННЫЕ': 'МААЛЫМАТ', 'Резервная копия': 'Камдык көчүрмө',
  'Файл содержит ответы, интервалы повторения, закладки, результаты и прогресс курса. Он не отправляется на сервер.': 'Файлда жооптор, кайталоо аралыктары, сакталган суроолор, жыйынтыктар жана курс боюнча жетишкендиктер бар. Ал серверге жөнөтүлбөйт.',
  'Скачать копию': 'Камдык көчүрмөнү жүктөп алуу', 'Восстановить из файла': 'Файлдан калыбына келтирүү',
  'Прогресс восстановлен.': 'Жетишкендиктер калыбына келтирилди.', 'Не удалось прочитать эту резервную копию.': 'Камдык көчүрмөнү окуу мүмкүн болгон жок.',
  'Сбросить данные обучения': 'Окуу маалыматын тазалоо', 'Удалить прогресс, историю и закладки в этом браузере?': 'Бул браузердеги жетишкендиктерди, тарыхты жана сакталган суроолорду өчүрөсүзбү?',
  'Локальный прогресс сброшен.': 'Бул түзмөктөгү жетишкендиктер тазаланды.',
  'Сбросить прогресс и начать заново': 'Жетишкендиктерди тазалап, кайра баштоо',
  'Удалятся прогресс, история, закладки, имя и язык. После перезагрузки снова появится заставка и настройка имени.': 'Жетишкендиктер, тарых, сакталган суроолор, атың жана тил жөндөөсү өчүрүлөт. Кайра жүктөлгөндө заставка жана атты жөндөө кайра чыгат.',
  'Загрузка библиотеки': 'Суроолор жүктөлүүдө', 'Подготавливаем вопросы и сохранённый прогресс.': 'Суроолор жана сакталган жетишкендиктер даярдалууда.',
  'Не удалось загрузить базу. Перезагрузи страницу, чтобы повторить попытку.': 'Суроолор базасын жүктөө мүмкүн болгон жок. Кайра аракет кылуу үчүн баракты жаңырт.',
  'Загрузка вопросов…': 'Суроолор жүктөлүүдө…', 'База вопросов пока недоступна.': 'Суроолор базасы азыр жеткиликсиз.',
  'Новые вопросы закончились. Запусти повторение.': 'Жаңы суроолор түгөндү. Кайталоону башта.',
  'Сейчас нет вопросов для этого режима.': 'Бул машыгууда азырынча суроо жок.',
  'План на сегодня': 'Бүгүнкү план', 'Короткий раунд': 'Кыска машыгуу', 'Новые вопросы': 'Жаңы суроолор',
  'Повторение': 'Кайталоо', 'Вся база': 'Толук сынак',
  'Следующее повторение — через ': 'Кийинки кайталоо ', ' дн.': ' күндөн кийин', 'Вопрос попадёт в очередь повторения.': 'Бул суроо кайталоо тизмесине кошулат.',
  'Туура жооп! ': 'Туура жооп! ', 'Туура жооп: ': 'Туура жооп: ', 'Правильно. ': 'Туура. ', 'Правильный ответ: ': 'Туура жооп: ',
  'Завершить занятие →': 'Сабакты бүтүрүү →', 'К следующему вопросу →': 'Кийинки суроого →',
  'Отличный результат!': 'Мыкты жыйынтык!', 'Хорошая работа!': 'Жакшы аракет!', 'Продолжай учиться': 'Үйрөнүүнү уланта бер',
  ' вопросов · ': ' суроо · ', ' правильных · ': ' туура · ', '%. Сложные вопросы появятся в повторении.': '%. Кыйын суроолор кайталоодо чыгат.',
  'Назад': 'Артка', 'Выйти из теста': 'Сабактан чыгуу', 'Переключить язык на русский': 'Тилди орусчага которуу',
  'Переключить язык на кыргызский': 'Тилди кыргызчага которуу', 'Манас таануу · Викторина': 'Манас таануу · Викторина',
  'Добро пожаловать': 'Кош келиңиз', 'Как тебя зовут?': 'Атың ким?', 'Твоё имя': 'Атың',
  'Имя сохраняется только в этом браузере.': 'Атың ушул браузерде гана сакталат.', 'Продолжить': 'Улантуу',
  'Выбери язык': 'Тилди танда', 'Имя нужно указать, чтобы начать.': 'Баштоо үчүн атыңды жаз.',
  'Например, Асман': 'Мисалы, Асман', 'Настройка профиля': 'Профилди жөндөө',
  'Изменить профиль': 'Профилди өзгөртүү', 'Фотография профиля': 'Профиль сүрөтү', 'УЧАСТНИК': 'КОЛДОНУУЧУ',
  'Фото обрезается до квадрата 1:1 и хранится только в этом браузере.': 'Сүрөт 1:1 квадрат кылып кесилет жана ушул браузерде гана сакталат.',
  'Выбрать изображение': 'Сүрөт тандоо', 'Изменить аватар': 'Аватарды өзгөртүү', 'Удалить аватар': 'Аватарды өчүрүү', 'Имя': 'Аты',
  'Имя профиля': 'Атың', 'Изменить имя': 'Атын өзгөртүү', 'Сохранить имя': 'Атын сактоо',
  'Масштаб': 'Чоңойтуу', 'Перетащи изображение, чтобы выбрать область.': 'Керектүү бөлүгүн тандоо үчүн сүрөттү жылдыр.',
  'Обрезка аватара': 'Аватарды кесүү', 'Сохранить аватар': 'Аватарды сактоо', 'Отменить': 'Жокко чыгаруу',
  'Закрыть обрезку': 'Кесүүнү жабуу', 'Изображение слишком большое. Выбери файл до 15 МБ.': 'Сүрөт өтө чоң. 15 МБдан кичине файл танда.',
  'Не удалось открыть изображение. Выбери другой файл.': 'Сүрөттү ачуу мүмкүн болгон жок. Башка файл танда.',
  'Не удалось сохранить аватар. Освободи место в хранилище браузера и попробуй ещё раз.': 'Аватарды сактоо мүмкүн болгон жок. Браузердин сактагычынан орун бошотуп, кайра аракет кыл.',
  'Не удалось сохранить имя.': 'Атты сактоо мүмкүн болгон жок.', 'Имя обновлено.': 'Атың жаңыртылды.',
  'Имя не может быть пустым.': 'Аты бош болбошу керек.',
  'Аватар обновлён.': 'Аватар жаңыртылды.', 'Аватар удалён.': 'Аватар өчүрүлдү.',
  'Не удалось удалить аватар.': 'Аватарды өчүрүү мүмкүн болгон жок.',
  'Фото и имя хранятся только в этом браузере.': 'Сүрөт менен атың ушул браузерде гана сакталат.',
  'Аватар обрезается до квадрата 1:1. Имя и фото хранятся только в этом браузере.': 'Аватар 1:1 квадрат кылып кесилет. Атың менен сүрөтүң ушул браузерде гана сакталат.',
};
const COURSE_LABELS = {
  title: { ru: 'Путь по эпосу', ky: 'Эпос боюнча жол' },
  courseKicker: { ru: 'Курс по книге', ky: 'Китеп боюнча курс' },
  tabsProgram: { ru: 'Программа', ky: 'Программа' },
  tabsLibrary: { ru: 'Вопросы', ky: 'Суроолор' },
  progress: { ru: 'Прогресс курса', ky: 'Курстун жүрүшү' },
  done: { ru: 'завершено', ky: 'аяктады' },
  nextLesson: { ru: 'К следующему уроку', ky: 'Кийинки сабакка' },
  continue: { ru: 'Продолжить обучение', ky: 'Окууну улантуу' },
  start: { ru: 'Начать курс', ky: 'Курсту баштоо' },
  courseComplete: { ru: 'Курс завершён', ky: 'Курс аяктады' },
  reviewCourse: { ru: 'Вернуться к программе', ky: 'Программага кайтуу' },
  intro: { ru: 'Перед чтением', ky: 'Окуудан мурда' },
  stage: { ru: 'Раздел', ky: 'Бөлүм' },
  lesson: { ru: 'Урок', ky: 'Сабак' },
  reading: { ru: 'Прочитай в книге', ky: 'Китептен оку' },
  recall: { ru: 'Проверь себя по памяти', ky: 'Эстеп текшер' },
  showAnswer: { ru: 'Показать ответ', ky: 'Жоопту көрсөтүү' },
  hideAnswer: { ru: 'Скрыть ответ', ky: 'Жоопту жашыруу' },
  completeLesson: { ru: 'Отметить урок завершённым', ky: 'Сабакты аяктады деп белгилөө' },
  lessonCompleted: { ru: 'Урок завершён', ky: 'Сабак аяктады' },
  next: { ru: 'К следующему уроку', ky: 'Кийинки сабакка' },
  back: { ru: 'К программе', ky: 'Программага' },
  practice: { ru: 'Проверить знания по теме', ky: 'Тема боюнча билимиңди текшер' },
  noQuestions: { ru: 'В базе пока нет вопросов по этим страницам. Пройди проверку по памяти выше.', ky: 'Бул беттер боюнча базада азырынча суроо жок. Жогорудагы эстеп текшерүүнү аткар.' },
  courseQuiz: { ru: 'Практика по уроку', ky: 'Сабак боюнча машыгуу' },
  repeatQuiz: { ru: 'Повторить вопросы', ky: 'Суроолорду кайра аткаруу' },
  returnLesson: { ru: 'К уроку', ky: 'Сабакка кайтуу' },
  loading: { ru: 'Загружаем программу…', ky: 'Программа жүктөлүүдө…' },
  unavailable: { ru: 'Не удалось загрузить программу обучения.', ky: 'Окуу программасын жүктөө мүмкүн болгон жок.' },
  unlockNote: { ru: 'Уроки открываются по порядку. Пройденные уроки можно повторять.', ky: 'Сабактар ирети менен ачылат. Өткөн сабактарды кайра окусаң болот.' },
  finishRecall: { ru: 'Сначала ответь на вопрос и открой ответ, затем заверши урок.', ky: 'Адегенде суроого жооп берип, жоопту ач; андан кийин сабакты аякта.' },
  orientation: { ru: 'Вводный урок', ky: 'Киришүү сабагы' },
  libraryTitle: { ru: 'Библиотека вопросов', ky: 'Суроолор китепканасы' },
  todayLesson: { ru: 'Сегодняшний урок', ky: 'Бүгүнкү сабак' },
  lessonNumber: { ru: 'Урок', ky: 'Сабак' },
  notPassed: { ru: 'Не пройден', ky: 'Өтүлө элек' },
  passedToday: { ru: 'Пройден сегодня', ky: 'Бүгүн өтүлдү' },
  courseFinished: { ru: 'Все уроки пройдены', ky: 'Бардык сабактар өтүлдү' },
  startLesson: { ru: 'Начать урок', ky: 'Сабакты баштоо' },
  continueLesson: { ru: 'Продолжить урок', ky: 'Сабакты улантуу' },
  mapTitle: { ru: 'Карта уровней', ky: 'Деңгээлдер картасы' },
  level: { ru: 'Уровень', ky: 'Деңгээл' },
  locked: { ru: 'Закрыт', ky: 'Жабык' },
  currentLevel: { ru: 'Текущий', ky: 'Учурдагы' },
  levelComplete: { ru: 'Пройден', ky: 'Өтүлдү' },
  streakTitle: { ru: 'Твоя серия', ky: 'Сенин серияң' },
  daysInRow: { ru: 'дней подряд', ky: 'күн катары менен' },
  weeklyActivity: { ru: 'На этой неделе', ky: 'Бул аптада' },
  testSection: { ru: 'Тематические тесты', ky: 'Тематикалык тесттер' },
  testSectionDescription: { ru: 'Смешанные тесты по уже пройденным темам. Новый открывается через каждые пять уроков.', ky: 'Өтүлгөн темалар боюнча аралаш тесттер. Ар беш сабактан кийин жаңысы ачылат.' },
  recommendedTest: { ru: 'Рекомендуемый тест', ky: 'Сунушталган тест' },
  testLockedUntil: { ru: 'Откроется после прохождения урока', ky: 'Сабак өтүлгөндөн кийин ачылат' },
  finalUnlock: { ru: 'Откроется после завершения курса', ky: 'Курс аяктаганда ачылат' },
  testUnlockLesson: { ru: 'Откроется после прохождения урока', ky: 'Сабак өтүлгөндөн кийин ачылат' },
  testReady: { ru: 'Доступен', ky: 'Жеткиликтүү' },
  testPassed: { ru: 'Сдан', ky: 'Өттү' },
  testRetry: { ru: 'Попробовать ещё раз', ky: 'Кайра тапшыруу' },
  startTest: { ru: 'Начать тест', ky: 'Тестти баштоо' },
  testQuestions: { ru: 'вопросов', ky: 'суроо' },
  testThreshold: { ru: 'для зачёта', ky: 'өтүү үчүн' },
  miniQuiz: { ru: 'Мини-викторина по теме', ky: 'Тема боюнча мини-викторина' },
  miniQuizPassed: { ru: 'Тема пройдена', ky: 'Тема өтүлдү' },
  miniQuizFailed: { ru: 'Тема пока не пройдена', ky: 'Тема азырынча өтүлгөн жок' },
  miniQuizThreshold: { ru: 'Нужно ответить верно минимум на', ky: 'Туура жооптордун саны кеминде' },
  stageMastery: { ru: 'Освоение тем', ky: 'Темаларды өздөштүрүү' },
  topic: { ru: 'Тема', ky: 'Тема' },
  lessonsPassed: { ru: 'Уроки пройдены', ky: 'Сабактар өтүлдү' },
  bestTest: { ru: 'Лучший тест', ky: 'Мыкты тест' },
  mastery: { ru: 'Освоение', ky: 'Өздөштүрүү' },
  noAttempts: { ru: 'Пока нет', ky: 'Азырынча жок' },
  returnTests: { ru: 'К тестам', ky: 'Тесттерге кайтуу' },
  progressChart: { ru: 'Пройдено уроков по уровням', ky: 'Деңгээлдер боюнча өткөн сабактар' },
  correctAnswers: { ru: 'верных', ky: 'туура' },
  testPassedTitle: { ru: 'Тест сдан!', ky: 'Тест тапшырылды!' },
  testFailedTitle: { ru: 'Тест пока не сдан', ky: 'Тест азырынча тапшырылган жок' },
  passed: { ru: 'Пройден', ky: 'Өтүлдү' },
  goalMet: { ru: 'Цель выполнена', ky: 'Максат аткарылды' },
  goalNotMet: { ru: 'Цель не выполнена', ky: 'Максат аткарыла элек' },
  lessonsLabel: { ru: 'уроков', ky: 'сабак' },
  testUnlockAfter: { ru: 'Сдай уровень', ky: 'Деңгээлди аякта' },
  notEnoughQuestions: { ru: 'Вопросов пока недостаточно', ky: 'Суроолор азырынча жетишсиз' },
  masteryEmpty: { ru: 'Пройди уроки, чтобы увидеть освоение тем.', ky: 'Темаларды өздөштүрүүнү көрүү үчүн сабактарды өт.' },
};
function courseLabel(key) { return COURSE_LABELS[key]?.[currentLanguage] || COURSE_LABELS[key]?.ru || key; }
function localized(value) { return value?.[currentLanguage] ?? value?.ru ?? ''; }
function readLanguage() { try { return localStorage.getItem(LANGUAGE_KEY) === 'ru' ? 'ru' : 'ky'; } catch { return 'ky'; } }
let currentLanguage = readLanguage();
function readUserProfile() {
  try {
    const user = JSON.parse(localStorage.getItem(USER_KEY) || 'null');
    return {
      name: typeof user?.name === 'string' ? user.name.trim().slice(0, 24) : '',
      avatarDataUrl: typeof user?.avatarDataUrl === 'string' && user.avatarDataUrl.startsWith('data:image/') ? user.avatarDataUrl : '',
    };
  } catch { return { name: '', avatarDataUrl: '' }; }
}
function readDisplayName() { return readUserProfile().name; }
function saveUserProfile(profile) {
  try {
    localStorage.setItem(USER_KEY, JSON.stringify({
      name: String(profile.name || '').trim().replace(/\s+/g, ' ').slice(0, 24),
      avatarDataUrl: typeof profile.avatarDataUrl === 'string' && profile.avatarDataUrl.startsWith('data:image/') ? profile.avatarDataUrl : '',
    }));
    return true;
  } catch { return false; }
}
function saveDisplayName(name) { return saveUserProfile({ ...readUserProfile(), name }); }
function updateLanguageMetadata() {
  document.documentElement.lang = currentLanguage;
  const meta = document.querySelector('meta[name="description"]');
  if (!meta) return;
  meta.content = currentLanguage === 'ky'
    ? '«Манас» эпосу боюнча окуу курсу жана викторина. Окуяларды үйрөн, билимиңди текшер.'
    : 'Курс чтения по эпосу «Манас» и викторина. Изучай события и проверяй знания.';
}
function tr(text) {
  const value = String(text ?? '');
  if (currentLanguage === 'ru' || !value) return value;
  if (Object.prototype.hasOwnProperty.call(KY_UI, value)) return KY_UI[value];
  const patterns = [
    [/^(\d+) вопросов и ответов по эпосу «Манас»$/, (_, n) => `${n} суроо жана жооп «Манас» эпосу боюнча`],
    [/^(\d+) вопросов$/, (_, n) => `${n} суроо`],
    [/^(\d+) (?:вопрос|вопроса|вопросов)$/, (_, n) => `${n} суроо`],
    [/^(\d+) \/ (\d+) (?:вопрос|вопроса|вопросов)$/, (_, a, b) => `${a} / ${b} суроо`],
    [/^(\d+) (?:новый вопрос|новых вопроса|новых вопросов)$/, (_, n) => `${n} жаңы суроо`],
    [/^(\d+) (?:вопрос к повторению|вопроса к повторению|вопросов к повторению)$/, (_, n) => `${n} суроо кайталоого`],
    [/^(\d+) верных ответов$/, (_, n) => `${n} туура жооп`],
    [/^лучший результат — (.+)$/, (_, result) => `Эң жакшы жыйынтык — ${result}`],
    [/^из (\d+)$/, (_, n) => `${n} суроонун ичинен`],
    [/^(\d+) до дневной цели$/, (_, n) => `Күндүк максатка чейин: ${n}`],
    [/^Продолжить: (.+)$/, (_, mode) => `Улантуу: ${tr(mode)}`],
    [/^Продолжить · (\d+) \/ (\d+)$/, (_, a, b) => `Улантуу · ${a} / ${b}`],
    [/^(\d+) из (\d+) достижений открыто$/, (_, a, b) => `${a} / ${b} жетишкендик ачылды`],
    [/^\d+ вопросов и ответов по эпосу «Манас»$/, value => value.replace('вопросов и ответов по эпосу «Манас»', 'суроо жана жооп «Манас» эпосу боюнча')],
  ];
  for (const [pattern, replace] of patterns) { const match = value.match(pattern); if (match) return replace(...match); }
  return value;
}
function uiLocale() { return currentLanguage === 'ky' ? 'ky-KG' : 'ru-RU'; }
function languageDisplayCode() { return currentLanguage === 'ky' ? 'KG' : 'RU'; }
function switchLanguage() { setLanguage(currentLanguage === 'ky' ? 'ru' : 'ky'); }
function languageIcon() {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 24 24'); svg.setAttribute('aria-hidden', 'true');
  const circle = document.createElementNS(svg.namespaceURI, 'circle');
  circle.setAttribute('cx', '12'); circle.setAttribute('cy', '12'); circle.setAttribute('r', '9');
  const path = document.createElementNS(svg.namespaceURI, 'path');
  path.setAttribute('d', 'M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18');
  svg.append(circle, path); return svg;
}
function makeLanguageToggle(extraClass = '') {
  const button = makeElement('button', `language-toggle ${extraClass}`.trim());
  button.type = 'button'; button.append(languageIcon(), makeElement('span', 'language-code', languageDisplayCode()));
  button.setAttribute('aria-label', tr(currentLanguage === 'ky' ? 'Переключить язык на русский' : 'Переключить язык на кыргызский'));
  button.title = button.getAttribute('aria-label'); button.addEventListener('click', switchLanguage); return button;
}
function updateLanguageToggle(button) {
  if (!button) return;
  const code = button.querySelector('.language-code'); if (code) code.textContent = languageDisplayCode();
  const label = currentLanguage === 'ky' ? 'Переключить язык на русский' : 'Переключить язык на кыргызский';
  button.setAttribute('aria-label', tr(label)); button.title = tr(label);
}
const versionedUrl = (path) => {
  const url = new URL(path, location.href);
  url.searchParams.set('v', APP_VERSION);
  return url.href;
};
const assetPath = (godotPath) => {
  let value = String(godotPath || '').replace(/^res:\/\//, './');
  value = value.replace(/^\.\/assets\/Icon\.png$/, './assets/icon.png');
  value = value.replace(/^\.\/fonts\/zero-cool\/ZeroCool\.otf$/i, './assets/fonts/ZeroCool.otf');
  return value;
};
const get = (object, key, fallback) => object?.[key] ?? fallback;
const px = (value) => `${Number(value) || 0}px`;
const vector = (value, fallback = { x: 0, y: 0 }) => value?.$type?.startsWith('Vector2') ? value : fallback;
const color = (value) => value?.$type === 'Color'
  ? `rgba(${Math.round(value.r * 255)},${Math.round(value.g * 255)},${Math.round(value.b * 255)},${value.a})`
  : null;

class GodotSceneRenderer {
  constructor(host, model, supplemental = {}) {
    this.host = host;
    this.model = model;
    this.supplemental = supplemental;
    this.nodeElements = new Map();
    this.resourceMap = new Map();
    for (const resource of [...(model.external_resources || []), ...(model.sub_resources || []), ...(supplemental.external_resources || []), ...(supplemental.sub_resources || [])]) {
      if (resource.id) this.resourceMap.set(resource.id, resource);
    }
    if (supplemental.resource?.properties) {
      const sourceName = supplemental.source?.toLowerCase();
      const linkedStyle = (model.external_resources || []).find(resource => resource.type === 'StyleBox' && resource.path?.toLowerCase().endsWith(sourceName || ''));
      if (linkedStyle) this.resourceMap.set(linkedStyle.id, supplemental.resource);
    }
    this.containerTypes = new Set(['VBoxContainer', 'HBoxContainer', 'HFlowContainer', 'ScrollContainer', 'MarginContainer']);
  }

  resource(reference) {
    if (!reference?.$type) return null;
    return this.resourceMap.get(reference.value) || null;
  }

  build() {
    if (!this.model.root) throw new Error(`No root node in ${this.model.source}`);
    const root = this.createNode(this.model.root);
    root.classList.add('godot-root');
    this.host.replaceChildren(root);
    this.observeContainers(root);
    return root;
  }

  createNode(node, parentElement = null, parentNode = null) {
    const dom = this.createElement(node);
    dom.classList.add('godot-node', `godot-${node.type}`);
    dom.dataset.godotType = node.type;
    dom.dataset.godotName = node.name || '';
    dom.dataset.nodePath = node.path || '';
    dom.dataset.nodeUid = node.unique_id || '';
    dom.dataset.godotProperties = JSON.stringify(node.properties || {});
    if (node.type === 'AnimationPlayer') dom.classList.add('godot-animation-player');
    this.nodeElements.set(node.path, dom);
    this.applyInspectorProperties(node, dom, parentNode);
    if (parentElement && node.type !== 'AnimationPlayer') parentElement.append(dom);
    for (const child of node.children || []) this.createNode(child, dom, node);
    this.applyNodeEvents(node, dom);
    return dom;
  }

  createElement(node) {
    if (node.type === 'Label') {
      const el = document.createElement('div');
      el.textContent = get(node.properties, 'text', '');
      return el;
    }
    if (node.type === 'Button') {
      const el = document.createElement('button');
      el.type = 'button';
      el.textContent = get(node.properties, 'text', '');
      return el;
    }
    if (node.type === 'TextureButton') {
      const el = document.createElement('button');
      el.type = 'button';
      const image = document.createElement('img');
      const normal = this.resource(get(node.properties, 'texture_normal'));
      const pressed = this.resource(get(node.properties, 'texture_pressed'));
      image.src = assetPath(normal?.path);
      image.alt = '';
      image.dataset.normalSrc = assetPath(normal?.path);
      image.dataset.pressedSrc = assetPath(pressed?.path || normal?.path);
      el.append(image);
      const label = String(node.name || '').replace(/-Button$/, '');
      const labels = { Home: 'Главная', Glossary: 'Обучение', Rating: 'Достижения', Statistic: 'Статистика', Profile: 'Профиль' };
      el.setAttribute('aria-label', tr(labels[label] || label.replace('-', ' ')));
      return el;
    }
    if (node.type === 'TextureRect') {
      const el = document.createElement('img');
      const texture = this.resource(get(node.properties, 'texture'));
      el.src = assetPath(texture?.path);
      el.alt = '';
      return el;
    }
    if (node.type === 'ProgressBar') {
      const el = document.createElement('div');
      el.setAttribute('role', 'progressbar');
      const fill = document.createElement('span'); fill.className = 'progress-fill';
      const text = document.createElement('span'); text.className = 'progress-text';
      el.append(fill, text);
      return el;
    }
    return document.createElement('div');
  }

  applyInspectorProperties(node, element, parentNode) {
    const p = node.properties || {}, style = element.style;
    element.dataset.layoutMode = String(get(p, 'layout_mode', 0));
    element.dataset.horizontalSizeFlags = String(get(p, 'size_flags_horizontal', 0));
    element.dataset.verticalSizeFlags = String(get(p, 'size_flags_vertical', 0));
    const minimum = vector(get(p, 'custom_minimum_size'));
    if (minimum.x > 0) style.minWidth = px(minimum.x);
    if (minimum.y > 0) style.minHeight = px(minimum.y);
    const zIndex = get(p, 'z_index'); if (zIndex !== undefined) style.zIndex = String(zIndex);
    if (get(p, 'visible') === false) style.display = 'none';
    const modulate = color(get(p, 'modulate')); if (modulate) style.opacity = String(get(p, 'modulate').a);
    const rotation = Number(get(p, 'rotation', 0)); if (rotation) style.rotate = `${rotation}rad`;
    const tooltip = get(p, 'tooltip_text'); if (tooltip) element.title = String(tooltip);
    if (Number(get(p, 'mouse_filter', 0)) === 2) style.pointerEvents = 'none';
    if (get(p, 'clip_contents', false)) style.overflow = 'hidden';
    const offset = vector(get(p, 'offset_transform_position'));
    if (offset.x || offset.y) style.translate = `${px(offset.x)} ${px(offset.y)}`;
    const scale = vector(get(p, 'offset_transform_scale'));
    if (scale.x !== 0 || scale.y !== 0) style.scale = `${scale.x} ${scale.y}`;
    this.applyAnchorLayout(node, element, parentNode);
    this.applyFlexFlags(node, element, parentNode);
    this.applyTheme(node, element);

    if (node.type === 'ColorRect') {
      const fill = color(get(p, 'color'));
      if (fill) style.backgroundColor = fill;
    }
    if (node.type === 'PanelContainer' || node.type === 'Panel') {
      this.applyPanelStyle(get(p, 'theme_override_styles/panel'), element);
    }
    if (node.type === 'Button') {
      this.applyButtonStyle(node, element);
    }
    if (node.type === 'ProgressBar') this.applyProgressBar(node, element);
    if (node.type === 'TextureRect') this.applyTextureRect(node, element);
    if (node.type === 'TextureButton') this.applyTextureButton(node, element);
    if (node.type === 'HBoxContainer' || node.type === 'VBoxContainer' || node.type === 'HFlowContainer') this.applyContainer(node, element);
    if (node.type === 'ScrollContainer') this.applyScrollContainer(node, element);
    if (node.type === 'MarginContainer') this.applyMargins(node, element);
  }

  applyAnchorLayout(node, element, parentNode) {
    const p = node.properties || {}, style = element.style;
    if (node.type === 'CanvasLayer') {
      Object.assign(style, { position: 'absolute', inset: '0', width: '100%', height: '100%' });
      return;
    }
    const layoutMode = get(p, 'layout_mode', p.anchors_preset !== undefined ? 1 : 0);
    if (parentNode && layoutMode !== 1 && node.type !== 'BGColor') style.position = 'relative';
    if (!parentNode || layoutMode === 1 || node.type === 'BGColor') {
      style.position = 'absolute';
      const preset = get(p, 'anchors_preset', 0);
      const left = get(p, 'anchor_left', preset === 15 || preset === 0 ? 0 : preset === 6 ? 1 : preset === 8 ? .5 : 0);
      const top = get(p, 'anchor_top', preset === 15 || preset === 0 ? 0 : preset === 6 ? .5 : preset === 8 ? .5 : 0);
      const right = get(p, 'anchor_right', preset === 15 ? 1 : left);
      const bottom = get(p, 'anchor_bottom', preset === 15 ? 1 : top);
      const ol = Number(get(p, 'offset_left', 0));
      const ot = Number(get(p, 'offset_top', 0));
      const or = Number(get(p, 'offset_right', 0));
      const ob = Number(get(p, 'offset_bottom', 0));
      style.left = `calc(${left * 100}% + ${px(ol)})`;
      style.top = `calc(${top * 100}% + ${px(ot)})`;
      style.right = 'auto'; style.bottom = 'auto';
      if (right !== left || ol !== 0 || or !== 0) style.width = `calc(${(right - left) * 100}% + ${px(or - ol)})`;
      if (bottom !== top || ot !== 0 || ob !== 0) style.height = `calc(${(bottom - top) * 100}% + ${px(ob - ot)})`;
      if (preset === 15 || node.name === 'VBoxContainer' && !parentNode) {
        style.inset = '0'; style.width = '100%'; style.height = '100%';
      }
    }
    if (node.type === 'BGColor') { style.inset = '0'; style.width = '100%'; style.height = '100%'; }
  }

  applyFlexFlags(node, element, parentNode) {
    if (parentNode?.type === 'PanelContainer') {
      Object.assign(element.style, { position: 'absolute', inset: '0', width: '100%', height: '100%' });
      return;
    }
    if (!parentNode || !this.containerTypes.has(parentNode.type)) return;
    const p = node.properties || {}, horizontal = parentNode.type === 'HBoxContainer' || parentNode.type === 'HFlowContainer';
    const flags = Number(get(p, horizontal ? 'size_flags_horizontal' : 'size_flags_vertical', 0));
    const ratio = Number(get(p, 'size_flags_stretch_ratio', 1)) || 1;
    element.style.flexGrow = (flags & 2) ? String(ratio) : '0';
    element.style.flexShrink = '1';
    if (horizontal && parentNode.type === 'HFlowContainer') {
      element.style.flexBasis = get(p, 'custom_minimum_size')?.x > 0 ? px(get(p, 'custom_minimum_size').x) : 'auto';
      element.style.alignSelf = 'stretch';
    } else if (!horizontal && (flags & 1)) {
      element.style.width = '100%';
    }
    if (horizontal && (flags & 1)) element.style.alignSelf = 'stretch';
  }

  applyContainer(node, element) {
    const p = node.properties || {};
    let gap = 4;
    if (node.type === 'HFlowContainer') gap = 8;
    gap = Number(get(p, 'theme_override_constants/separation', get(p, 'theme_override_constants/h_separation', gap)));
    element.style.gap = px(gap);
    if (node.type === 'HFlowContainer') {
      const alignment = Number(get(p, 'alignment', 0));
      element.style.justifyContent = alignment === 1 ? 'center' : alignment === 2 ? 'flex-end' : 'flex-start';
    }
  }

  applyMargins(node, element) {
    const p = node.properties || {};
    const margin = (key) => Number(get(p, `theme_override_constants/${key}`, 0));
    element.style.padding = `${px(margin('margin_top'))} ${px(margin('margin_right'))} ${px(margin('margin_bottom'))} ${px(margin('margin_left'))}`;
  }

  applyScrollContainer(node, element) {
    element.style.overflowX = Number(get(node.properties, 'horizontal_scroll_mode', 0)) === 0 ? 'hidden' : 'auto';
    element.style.overflowY = 'auto';
    element.style.minHeight = '0';
    element.style.overscrollBehavior = 'contain';
    const step = 140, speed = 14;
    let target = 0, position = 0, lastTime = 0, frame = 0;
    element.addEventListener('wheel', (event) => {
      if (Math.abs(event.deltaY) < 40) return;
      event.preventDefault();
      if (!frame) { position = target = element.scrollTop; }
      const direction = Math.sign(event.deltaY);
      target = Math.max(0, Math.min(element.scrollHeight - element.clientHeight, target + direction * step));
      if (frame) return;
      lastTime = performance.now();
      const animate = (now) => {
        const delta = (now - lastTime) / 1000; lastTime = now;
        position += (target - position) * (1 - Math.exp(-speed * delta));
        if (Math.abs(position - target) < .5) { position = target; element.scrollTop = Math.round(position); frame = 0; return; }
        element.scrollTop = Math.round(position); frame = requestAnimationFrame(animate);
      };
      frame = requestAnimationFrame(animate);
    }, { passive: false });
  }

  applyTheme(node, element) {
    const p = node.properties || {}, style = element.style;
    for (const [property, cssProperty] of [['theme_override_font_sizes/font_size','fontSize']]) {
      const value = get(p, property); if (value !== undefined) style[cssProperty] = px(value);
    }
    const fontColor = color(get(p, 'theme_override_colors/font_color')); if (fontColor) style.color = fontColor;
    const font = this.resource(get(p, 'theme_override_fonts/font'));
    if (font?.path) { const name = font.path.toLowerCase().endsWith('zerocool.otf') ? './assets/fonts/ZeroCool.otf' : assetPath(font.path); style.fontFamily = `'ZeroCool', Georgia, serif`; style.setProperty('--node-font-src', `url('${name}')`); }
    const focus = get(p, 'vertical_alignment');
    if (node.type === 'Label' && focus === 1) { style.display = 'flex'; style.alignItems = 'center'; }
    const horizontal = get(p, 'horizontal_alignment');
    if (node.type === 'Label' && horizontal !== undefined) style.textAlign = ['left','center','right','justify'][horizontal] || 'left';
  }

  applyPanelStyle(reference, element) {
    const style = this.resource(reference); if (!style) return;
    const p = style.properties || {}, bg = color(get(p, 'bg_color')); if (bg) element.style.backgroundColor = bg;
    const corners = ['top_left','top_right','bottom_right','bottom_left'].map(name => Number(get(p, `corner_radius_${name}`, 0)));
    element.style.borderRadius = corners.map(px).join(' ');
  }

  applyButtonStyle(node, element) {
    const p = node.properties || {};
    const normal = this.resource(get(p, 'theme_override_styles/normal'));
    const normalColor = color(normal?.properties?.bg_color); if (normalColor) element.style.backgroundColor = normalColor;
    const normalRadii = ['top_left','top_right','bottom_right','bottom_left'].map(name => Number(get(normal?.properties, `corner_radius_${name}`, 20)));
    element.style.borderRadius = normalRadii.map(px).join(' ');
    const colorValue = color(get(p, 'theme_override_colors/font_color')); if (colorValue) element.style.color = colorValue;
    const pressed = this.resource(get(p, 'theme_override_styles/pressed'));
    const hover = this.resource(get(p, 'theme_override_styles/hover'));
    if (pressed?.properties?.bg_color) element.style.setProperty('--godot-pressed-color', color(pressed.properties.bg_color));
    if (hover?.properties?.bg_color) element.style.setProperty('--godot-hover-color', color(hover.properties.bg_color));
  }

  applyProgressBar(node, element) {
    const p = node.properties || {}, min = Number(get(p, 'min_value', 0)), max = Number(get(p, 'max_value', 100)), value = Number(get(p, 'value', 0));
    const bg = this.resource(get(p, 'theme_override_styles/background'));
    const fill = this.resource(get(p, 'theme_override_styles/fill'));
    const bgColor = color(bg?.properties?.bg_color), fillColor = color(fill?.properties?.bg_color);
    if (bgColor) element.style.backgroundColor = bgColor;
    const outline = Number(get(p, 'theme_override_constants/outline_size', 0));
    element.style.minHeight = `calc(1em + ${px(outline * 2)})`;
    const corners = ['top_left','top_right','bottom_right','bottom_left'].map(name => Number(get(bg?.properties, `corner_radius_${name}`, 0)));
    element.style.borderRadius = corners.map(px).join(' ');
    element.setAttribute('aria-valuemin', String(min)); element.setAttribute('aria-valuemax', String(max)); element.setAttribute('aria-valuenow', String(value));
    const fillElement = element.querySelector('.progress-fill');
    fillElement.style.width = `${max === min ? 0 : Math.max(0, Math.min(100, ((value-min)/(max-min))*100))}%`;
    if (fillColor) fillElement.style.backgroundColor = fillColor;
    const text = element.querySelector('.progress-text'); text.textContent = `${Math.round(value)}%`;
    const fontSize = get(p, 'theme_override_font_sizes/font_size'); if (fontSize) { element.style.fontSize = px(fontSize); text.style.fontSize = px(fontSize); }
  }

  applyTextureRect(node, element) {
    const mode = Number(get(node.properties, 'stretch_mode', 0));
    element.style.objectFit = mode === 4 ? 'cover' : 'contain';
  }

  applyTextureButton(node, element) {
    const p = node.properties || {}, image = element.querySelector('img');
    const isPressed = get(p, 'button_pressed', false);
    if (get(p, 'toggle_mode', false)) element.setAttribute('aria-pressed', String(isPressed));
    if (isPressed) image.src = image.dataset.pressedSrc;
    const ignoreTexture = get(p, 'ignore_texture_size', false);
    if (ignoreTexture) { image.style.width = '100%'; image.style.height = '100%'; }
  }

  applyNodeEvents(node, element) {
    if (node.type === 'TextureButton' && get(node.properties, 'toggle_mode', false)) {
      element.addEventListener('click', () => {
        this.selectTab(element);
        window.dispatchEvent(new CustomEvent('manas-tab-change', { detail: String(node.name || '').replace(/-Button$/, '') }));
      });
    } else if (node.type === 'TextureButton' && node.name === 'Profile-Button') {
      element.addEventListener('click',()=>{
        const profileTab=this.nodeElements.get('VBoxContainer/Nav-Bar/HBoxContainer/Profile-Button');
        if(profileTab)this.selectTab(profileTab);
        window.dispatchEvent(new CustomEvent('manas-tab-change',{detail:'Profile'}));
      });
    }

  }

  selectTab(selected) {
    const row = this.nodeElements.get('VBoxContainer/Nav-Bar/HBoxContainer');
    const indicator = this.nodeElements.get('VBoxContainer/Nav-Bar/IndicatorLine');
    const tabs = [...(row?.children || [])].filter(child => child.matches('button'));
    const index = tabs.indexOf(selected); if (index < 0) return;
    const active = tabs.findIndex(tab => tab.getAttribute('aria-pressed') === 'true');
    if (index === active) return;
    for (const [i, tab] of tabs.entries()) {
      const image = tab.querySelector('img');
      const active = i === index;
      tab.setAttribute('aria-pressed', String(active));
      image.src = active ? image.dataset.pressedSrc : image.dataset.normalSrc;
    }
    const slotLeft = row.offsetLeft + selected.offsetLeft;
    indicator.style.transition = 'left 250ms cubic-bezier(0.215,0.61,0.355,1), width 250ms cubic-bezier(0.215,0.61,0.355,1)';
    indicator.style.left = px(slotLeft);
    indicator.style.width = px(Math.max(4, selected.offsetWidth));
  }

  observeContainers(root) {
    const row = this.nodeElements.get('VBoxContainer/Nav-Bar/HBoxContainer');
    const indicator = this.nodeElements.get('VBoxContainer/Nav-Bar/IndicatorLine');
    if (!row || !indicator) return;
    const place = () => {
      const tab = [...row.children].find(child => child.matches('button[aria-pressed="true"]')) || row.firstElementChild;
      if (!tab) return;
      const slotLeft = row.offsetLeft + tab.offsetLeft;
      indicator.style.transition = 'none';
      indicator.style.left = px(slotLeft);
      indicator.style.width = px(tab.offsetWidth);
      requestAnimationFrame(() => { indicator.style.transition = 'left 250ms cubic-bezier(0.215,0.61,0.355,1), width 250ms cubic-bezier(0.215,0.61,0.355,1)'; });
    };
    new ResizeObserver(place).observe(row); requestAnimationFrame(place);
  }

  playAutoplay(onFinished) {
    for (const node of this.model.nodes.filter(item => item.type === 'AnimationPlayer')) {
      const name = get(node.properties, 'autoplay'); if (!name) continue;
      const libraryRef = get(node.properties, 'libraries/');
      const libraryId = libraryRef?.value;
      const animationId = this.model.animation_libraries?.[libraryId]?.[name];
      const animation = this.model.sub_resources.find(item => item.id === animationId);
      if (!animation) continue;
      this.playAnimation(animation, node);
      const duration = animationDuration(animation);
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
        if (name === 'SplashAnimation') {
          for (const path of ['VBoxContainer/SplashLogo', 'VBoxContainer/Label']) {
            const element = this.nodeElements.get(path);
            if (element) { element.style.opacity = '1'; element.style.translate = '0 0'; }
          }
          setTimeout(() => onFinished?.(name), 1200);
        } else onFinished?.(name);
      }
      else setTimeout(() => onFinished?.(name), duration * 1000);
    }
  }

  playAnimation(animation, playerNode) {
    const duration = animationDuration(animation);
    const playerPath = playerNode?.path || '';
    const animationBase = playerPath.includes('/') ? playerPath.slice(0, playerPath.lastIndexOf('/')) : '';
    for (const track of animation.tracks || []) {
      if (!track.enabled || track.type !== 'value') continue;
      const route = track.path?.value || '';
      const separator = route.lastIndexOf(':');
      const nodePath = separator >= 0 ? route.slice(0, separator) : route;
      const property = separator >= 0 ? route.slice(separator + 1) : '';
      const targetPath = [animationBase, nodePath].filter(Boolean).join('/');
      const element = this.nodeElements.get(targetPath); if (!element || !track.keys) continue;
      const times = track.keys.times?.values || [], values = track.keys.values || [], transitions = track.keys.transitions?.values || [];
      if (!times.length || !values.length) continue;
      const frames = times.map((time, index) => {
        const frame = { offset: Math.max(0, Math.min(1, Number(time) / duration)) };
        const value = values[index];
        if (property === 'offset_transform_position' && value?.$type === 'Vector2') frame.translate = `${px(value.x)} ${px(value.y)}`;
        else if (property === 'modulate' && value?.$type === 'Color') frame.opacity = value.a;
        if (index < transitions.length) frame.easing = easingFor(transitions[index]);
        return frame;
      });
      if (frames[0].offset > 0) frames.unshift({ ...frames[0], offset: 0 });
      if (frames.at(-1).offset < 1) frames.push({ ...frames.at(-1), offset: 1 });
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const last = frames.at(-1);
        if (last.translate) element.style.translate = last.translate;
        if (last.opacity !== undefined) element.style.opacity = String(last.opacity);
      } else if (element.animate) element.animate(frames, { duration: duration * 1000, fill: 'both' });
      else for (const frame of frames) { if (frame.translate) element.style.translate = frame.translate; if (frame.opacity !== undefined) element.style.opacity = frame.opacity; }
    }
  }
}

function easingFor(value) {
  if (Number(value) === 1) return 'linear';
  return Number(value) < 1 ? 'cubic-bezier(0.33,1,0.68,1)' : 'cubic-bezier(0.42,0,1,1)';
}

function animationDuration(animation) {
  const configured = Number(get(animation.properties, 'length', 0));
  if (configured > 0) return configured;
  return Math.max(0, ...(animation.tracks || []).flatMap(track => track.keys?.times?.values || []));
}

const DAILY_GOAL_DEFAULT = 10;
const DAY_MS = 24 * 60 * 60 * 1000;
const REVIEW_INTERVAL_DAYS = [1, 3, 7, 14, 30];
const MODE_LABELS = {
  daily: 'Повторение вопросов',
  quick: 'Тематический тест',
  new: 'Новые вопросы',
  review: 'Повторение',
  marathon: 'Вся база',
  course: 'Практика по уроку',
};
const TEST_QUESTION_LIMIT = 10;
const FINAL_TEST_QUESTION_LIMIT = 20;
const STAGE_ACCENTS = ['#E5A448', '#D56B45', '#C78670', '#E6C27A', '#E5A448', '#D56B45', '#C78670', '#E6C27A'];
function displayQuizMode(mode) {
  if (typeof mode === 'string' && mode.startsWith('lesson:')) {
    const lesson = courseLessonById(mode.slice('lesson:'.length));
    return lesson ? `${courseLabel('miniQuiz')} · ${localized(lesson.title)}` : courseLabel('miniQuiz');
  }
  if (typeof mode === 'string' && mode.startsWith('test:')) {
    const test = courseTestDefinitions().find(item => item.id === mode.slice(5));
    return test ? localized(test.title) : tr('Тематический тест');
  }
  return tr(MODE_LABELS[typeof mode === 'string' && mode.startsWith('lesson:') ? 'course' : mode] || MODE_LABELS.daily);
}
let currentRenderer;
let currentTab = 'Home';
let questionBank = [];
let questionBankReady = false;
let questionBankError = false;
let lessonsData = null;
let lessonQuizDistractors = {};
let lessonsReady = false;
let lessonsError = false;
let courseViewState = { screen: 'program', lessonId: null, answerRevealed: false };
let quizRound = [];
let quizMode = 'daily';
let questionIndex = 0;
let correctCount = 0;
let locked = false;
let selectedAnswer = null;
let quizOptions = [];
let memoryProgress = {};
let homeParticleCleanup = null;

function dayKey(date = new Date()) {
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');
}
const KY_MONTHS = ['январь', 'февраль', 'март', 'апрель', 'май', 'июнь', 'июль', 'август', 'сентябрь', 'октябрь', 'ноябрь', 'декабрь'];
const KY_WEEKDAYS = ['жекшемби', 'дүйшөмбү', 'шейшемби', 'шаршемби', 'бейшемби', 'жума', 'ишемби'];
const KY_WEEKDAYS_SHORT = ['Жк', 'Дш', 'Шш', 'Шр', 'Бш', 'Жм', 'Иш'];
function formatHomeDate(date) {
  if (currentLanguage === 'ky') return `${KY_WEEKDAYS[date.getDay()]}, ${date.getDate()}-${KY_MONTHS[date.getMonth()]}`.toLocaleUpperCase('ky-KG');
  return new Intl.DateTimeFormat('ru-RU', { weekday: 'long', day: 'numeric', month: 'long' }).format(date).toLocaleUpperCase('ru-RU');
}
function formatShortDate(date) {
  if (currentLanguage === 'ky') return `${date.getDate()} ${KY_MONTHS[date.getMonth()]} ${date.getFullYear()}`;
  return new Intl.DateTimeFormat('ru-RU', { dateStyle: 'medium' }).format(date);
}
function formatShortWeekday(date) {
  if (currentLanguage === 'ky') return KY_WEEKDAYS_SHORT[date.getDay()];
  return new Intl.DateTimeFormat('ru-RU', { weekday: 'short' }).format(date).replace('.', '');
}
function russianPlural(value, one, few, many) {
  const number = Math.abs(Number(value)) % 100;
  const last = number % 10;
  if (number > 10 && number < 20) return many;
  if (last > 1 && last < 5) return few;
  if (last === 1) return one;
  return many;
}
function questionWord(value) {
  if (currentLanguage === 'ky') return 'суроо';
  return russianPlural(value, 'вопрос', 'вопроса', 'вопросов');
}
function readProgress() {
  let progress = memoryProgress;
  try {
    const value = JSON.parse(localStorage.getItem('manas-quiz-progress') || 'null');
    if (value && typeof value === 'object') progress = value;
  } catch { /* Keep this tab playable when browser storage is unavailable. */ }
  if (!progress.roundSessions || typeof progress.roundSessions !== 'object') progress.roundSessions = {};
  if (!progress.questionProgress || typeof progress.questionProgress !== 'object') progress.questionProgress = {};
  if (!progress.dailyActivity || typeof progress.dailyActivity !== 'object') progress.dailyActivity = {};
  if (!Array.isArray(progress.bookmarks)) progress.bookmarks = [];
  if (!progress.courseProgress || typeof progress.courseProgress !== 'object' || Array.isArray(progress.courseProgress)) progress.courseProgress = {};
  if (!Array.isArray(progress.courseProgress.completed)) progress.courseProgress.completed = [];
  if (!progress.courseProgress.completedAt || typeof progress.courseProgress.completedAt !== 'object') progress.courseProgress.completedAt = {};
  if (!progress.courseProgress.quizResults || typeof progress.courseProgress.quizResults !== 'object') progress.courseProgress.quizResults = {};
  if (!progress.testResults || typeof progress.testResults !== 'object') progress.testResults = {};
  if (![5, 10, 15].includes(Number(progress.dailyGoal))) progress.dailyGoal = DAILY_GOAL_DEFAULT;
  const legacy = validSession(progress.session) ? progress.session : null;
  if (legacy) {
    const inferred = legacy.mode || (legacy.round.length === 10 ? 'quick' : legacy.round.length === 160 ? 'marathon' : 'quick');
    legacy.mode = inferred;
    progress.roundSessions[inferred] ||= legacy;
  }
  for (const [key, value] of Object.entries(progress.roundSessions)) {
    if (!validSession(value)) continue;
    const inferred = key === '10' ? 'quick' : key === '160' ? 'marathon' : key === '20' ? 'quick' : key;
    if (inferred !== key && !progress.roundSessions[inferred]) {
      value.mode = inferred;
      progress.roundSessions[inferred] = value;
    }
  }
  memoryProgress = progress;
  return progress;
}
function writeProgress(progress) {
  memoryProgress = progress;
  try { localStorage.setItem('manas-quiz-progress', JSON.stringify(progress)); } catch { /* Playable without persistence. */ }
}
function courseLessons() {
  return lessonsData ? [lessonsData.orientation, ...lessonsData.stages.flatMap(stage => stage.lessons)] : [];
}
function coursePathLessons() {
  return lessonsData ? lessonsData.stages.flatMap(stage => stage.lessons) : [];
}
function courseLessonById(id) { return courseLessons().find(lesson => lesson.id === id) || null; }
function courseStageForLesson(id) { return lessonsData?.stages.find(stage => stage.lessons.some(lesson => lesson.id === id)) || null; }
function completedCourseLessons(progress = readProgress()) {
  return new Set(progress.courseProgress.completed.filter(id => courseLessons().some(lesson => lesson.id === id)));
}
function courseProgressSummary(progress = readProgress()) {
  const completed = completedCourseLessons(progress);
  const pathLessons = coursePathLessons();
  const completedPath = pathLessons.filter(lesson => completed.has(lesson.id)).length;
  const total = pathLessons.length;
  return { completed: completedPath, total, percent: total ? Math.round(completedPath / total * 100) : 0 };
}
function nextCourseLesson(progress = readProgress()) {
  const completed = completedCourseLessons(progress);
  return coursePathLessons().find(lesson => !completed.has(lesson.id)) || null;
}
function courseLessonUnlocked(id, progress = readProgress()) {
  if (id === 'intro') return true;
  const all = courseLessons();
  const path = coursePathLessons();
  const index = path.findIndex(lesson => lesson.id === id);
  if (index < 0) return false;
  const completed = completedCourseLessons(progress);
  return path.slice(0, index).every(lesson => completed.has(lesson.id));
}
function courseLessonOrdinal(id) { return id === 'intro' ? 0 : coursePathLessons().findIndex(lesson => lesson.id === id) + 1; }
function courseTestDefinitions() {
  if (!lessonsData) return [];
  const total = coursePathLessons().length;
  const checkpoints = [];
  for (let end = 5; end < total; end += 5) {
    checkpoints.push({
      id: `checkpoint-${end}`,
      lessonCount: end,
      title: { ru: `Проверка тем 01–${String(end).padStart(2, '0')}`, ky: `01–${String(end).padStart(2, '0')}-сабактар боюнча тест` },
      description: { ru: `Смешанный тест по всем темам первых ${end} пройденных уроков.`, ky: `Өтүлгөн алгачкы ${end} сабактын бардык темалары боюнча аралаш тест.` },
    });
  }
  checkpoints.push({
    id: 'final', lessonCount: total,
    title: { ru: 'Итоговый тест по эпосу', ky: 'Эпос боюнча жыйынтык тест' },
    description: { ru: 'Большая смешанная проверка по всем пройденным темам.', ky: 'Өтүлгөн бардык темалар боюнча чоң аралаш текшерүү.' },
    final: true,
  });
  return checkpoints;
}
function courseTestUnlocked(test, progress = readProgress()) {
  if (!test || !lessonsData) return false;
  const completed = completedCourseLessons(progress);
  return coursePathLessons().slice(0, test.lessonCount).every(lesson => completed.has(lesson.id));
}
function courseLevelCompleted(stageIndex, progress = readProgress()) {
  const completed = completedCourseLessons(progress);
  return lessonsData.stages.slice(0, stageIndex + 1).every(stage => stage.lessons.every(lesson => completed.has(lesson.id)));
}
function courseLevelProgress(stageIndex, progress = readProgress()) {
  const lessons = lessonsData?.stages.slice(0, stageIndex + 1).flatMap(stage => stage.lessons) || [];
  const completed = completedCourseLessons(progress);
  return { done: lessons.filter(lesson => completed.has(lesson.id)).length, total: lessons.length };
}
function courseTestQuestions(lessonCount, progress = readProgress()) {
  if (!lessonsData) return [];
  const lessons = coursePathLessons().slice(0, lessonCount);
  const pool = [];
  for (const lesson of lessons) {
    pool.push(makeCourseRecallQuestion(lesson));
    if (questionBankReady) pool.push(...courseLessonQuestions(lesson));
  }
  return uniqueQuestions(pool.filter(Boolean));
}
function makeCourseRecallQuestion(lesson) {
  if (!lesson) return null;
  const recall = lesson.recall[currentLanguage] || lesson.recall.ru;
  const distractors = lessonQuizDistractors[lesson.id]?.[currentLanguage] || [];
  if (distractors.length !== 3 || new Set([recall.answer, ...distractors]).size !== 4) return null;
  return {
    question: recall.prompt,
    answer: recall.answer,
    quiz_answer: recall.answer,
    distractors,
    sourcePage: null,
  };
}
function courseQuizRound(lesson) {
  const recallQuestion = makeCourseRecallQuestion(lesson);
  const matched = shuffle(courseLessonQuestions(lesson)).slice(0, 2);
  return [recallQuestion, ...matched].filter(Boolean);
}
function quizPassThreshold(total) { return Math.max(1, Math.ceil(total * 2 / 3)); }
function courseQuestionCountText(count) {
  return currentLanguage === 'ky' ? `${count} суроо` : `${count} ${russianPlural(count, 'вопрос', 'вопроса', 'вопросов')}`;
}
function courseProgressText(done, total) {
  return currentLanguage === 'ky' ? `${done} / ${total} сабак ${courseLabel('done')}` : `${done} / ${total} ${russianPlural(total, 'урок', 'урока', 'уроков')} ${courseLabel('done')}`;
}
function coursePageText(pages) {
  if (!Array.isArray(pages) || pages.length !== 2) return '';
  return currentLanguage === 'ky' ? `${courseLabel('reading')}: ${pages[0]}–${pages[1]}-беттер` : `${courseLabel('reading')}: с. ${pages[0]}–${pages[1]}`;
}
function courseLessonQuestions(lesson) {
  if (!lesson) return [];
  const [from, to] = lesson.pages;
  return questionBank.filter(item => Number(item.sourcePage) >= from && Number(item.sourcePage) <= to);
}
function validSession(session) {
  const options = session?.options;
  const currentAnswer = session?.round?.[session?.index] ? answerForQuiz(session.round[session.index]) : null;
  const validOptions = Array.isArray(options) && options.length > 0 && options.includes(currentAnswer) && new Set(options).size === options.length;
  return Array.isArray(session?.round) && session.round.length > 0 &&
    session.round.every(item => typeof item?.question === 'string' && typeof item?.answer === 'string') &&
    Number.isInteger(session.index) && session.index >= 0 && session.index < session.round.length &&
    Number.isInteger(session.correct) && session.correct >= 0 && session.correct <= session.index + (typeof session.selectedAnswer === 'string' ? 1 : 0) &&
    session.optionsVersion === 2 && validOptions && (session.selectedAnswer === null || options.includes(session.selectedAnswer));
}
function roundSession(mode, progress = readProgress()) {
  const saved = progress.roundSessions?.[mode];
  if (validSession(saved)) return saved;
  const current = progress.session;
  return validSession(current) && (current.mode === mode || (!current.mode && mode === 'quick')) ? current : null;
}
function latestSession(progress = readProgress()) {
  const sessions = Object.entries(progress.roundSessions || {})
    .filter(([, session]) => validSession(session))
    .sort((a, b) => Number(b[1].updatedAt) - Number(a[1].updatedAt));
  if (validSession(progress.session)) return progress.session;
  return sessions[0]?.[1] || null;
}function questionRecord(item, progress = readProgress()) {
  return progress.questionProgress[item.question] || {};
}
function unseenQuestions(progress = readProgress()) {
  return questionBank.filter(item => !questionRecord(item, progress).seen);
}
function dueQuestions(progress = readProgress(), now = Date.now()) {
  return questionBank.filter(item => {
    const record = questionRecord(item, progress);
    return record.seen && Number(record.dueAt) <= now;
  }).sort((a, b) => Number(questionRecord(a, progress).dueAt) - Number(questionRecord(b, progress).dueAt));
}
function errorQuestions(progress = readProgress()) {
  return questionBank.filter(item => questionRecord(item, progress).lastCorrect === false);
}
function reviewQuestions(progress = readProgress()) {
  const included = new Set();
  return [...dueQuestions(progress), ...errorQuestions(progress)].filter(item => {
    if (included.has(item.question)) return false;
    included.add(item.question);
    return true;
  });
}
function uniqueQuestions(items) {
  const seen = new Set();
  return items.filter(item => {
    if (seen.has(item.question)) return false;
    seen.add(item.question);
    return true;
  });
}
function buildRound(mode, progress = readProgress()) {
  const all = [...questionBank];
  const unseen = shuffle(unseenQuestions(progress));
  const due = dueQuestions(progress);
  const reviews = reviewQuestions(progress);
  const test = typeof mode === 'string' && mode.startsWith('test:')
    ? courseTestDefinitions().find(item => item.id === mode.slice(5)) : null;
  const weak = all.filter(item => questionRecord(item, progress).seen)
    .sort((a, b) => (Number(questionRecord(a, progress).mastery) - Number(questionRecord(b, progress).mastery)) ||
      (Number(questionRecord(a, progress).dueAt) - Number(questionRecord(b, progress).dueAt)));
  let pool;
  if (test) pool = shuffle(courseTestQuestions(test.lessonCount, progress));
  else if (mode.startsWith('lesson:')) pool = courseQuizRound(courseLessonById(mode.slice('lesson:'.length)));
  else if (mode === 'new') pool = unseen;
  else if (mode === 'review') pool = shuffle(reviews);
  else if (mode === 'marathon') pool = shuffle(all);
  else if (mode === 'quick') pool = shuffle(all);
  else pool = uniqueQuestions([...due, ...unseen, ...shuffle(weak), ...shuffle(all)]);
  const goal = Number(progress.dailyGoal) || DAILY_GOAL_DEFAULT;
  const size = test ? Math.min(test.final ? FINAL_TEST_QUESTION_LIMIT : TEST_QUESTION_LIMIT, pool.length)
    : mode.startsWith('lesson:') ? pool.length
      : mode === 'marathon' ? pool.length : mode === 'quick' ? Math.min(10, pool.length) : Math.min(goal, pool.length);
  return pool.slice(0, size);
}
function todayActivity(progress = readProgress()) {
  const key = dayKey();
  if (!progress.dailyActivity[key]) progress.dailyActivity[key] = { answered: 0, correct: 0, sessions: 0 };
  return progress.dailyActivity[key];
}
function completedStreak(progress = readProgress()) {
  const goal = Number(progress.dailyGoal) || DAILY_GOAL_DEFAULT;
  let cursor = new Date();
  if ((Number(progress.dailyActivity[dayKey(cursor)]?.answered) || 0) < goal) cursor.setDate(cursor.getDate() - 1);
  let streak = 0;
  while ((Number(progress.dailyActivity[dayKey(cursor)]?.answered) || 0) >= goal) {
    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}
function bestStreak(progress = readProgress()) {
  const goal = Number(progress.dailyGoal) || DAILY_GOAL_DEFAULT;
  const dates = Object.keys(progress.dailyActivity).filter(key => Number(progress.dailyActivity[key]?.answered) >= goal).sort();
  let best = 0, run = 0, previous = null;
  for (const key of dates) {
    const date = new Date(key + 'T12:00:00');
    const expected = previous ? new Date(previous + 'T12:00:00') : null;
    if (expected && Math.round((date - expected) / DAY_MS) === 1) run++;
    else run = 1;
    best = Math.max(best, run);
    previous = key;
  }
  return best;
}
function masteryCount(progress = readProgress()) {
  return questionBank.filter(item => Number(questionRecord(item, progress).mastery) >= 3).length;
}
function questionBankSeenCount(progress = readProgress()) {
  return questionBank.filter(item => questionRecord(item, progress).seen).length;
}
function updateHomeProgress() {
  const scroll = currentRenderer?.nodeElements.get('VBoxContainer/ScrollContainer');
  const dashboard = scroll?.querySelector(':scope > .home-dashboard');
  if (dashboard) refreshHomeDashboard(dashboard);
}
function saveSession() {
  if (!quizRound.length) return;
  const progress = readProgress();
  const session = { mode: quizMode, round: quizRound, index: questionIndex, correct: correctCount, selectedAnswer, options: quizOptions, optionsVersion: 2, updatedAt: Date.now() };
  progress.roundSessions[quizMode] = session;
  progress.session = session;
  progress.lastMode = quizMode;
  writeProgress(progress);
  updateHomeProgress();
}
function saveProgress(roundSize, score) {
  const progress = readProgress();
  progress.rounds = (Number(progress.rounds) || 0) + 1;
  progress.total = (Number(progress.total) || 0) + roundSize;
  progress.correct = (Number(progress.correct) || 0) + score;
  const percent = Math.round(score / roundSize * 100);
  progress.best = Math.max(Number(progress.best) || 0, percent);
  progress.attempts = [{ mode: quizMode, score, total: roundSize, percent, completedAt: new Date().toISOString() },
    ...(Array.isArray(progress.attempts) ? progress.attempts : [])].slice(0, 50);
  delete progress.roundSessions[quizMode];
  progress.session = null;
  progress.lastCompletedMode = quizMode;
  const activity = todayActivity(progress);
  activity.sessions = (Number(activity.sessions) || 0) + 1;
  writeProgress(progress);
  updateHomeProgress();
}
function shuffle(items) {
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}
function recordAnswer(item, isCorrect) {
  const progress = readProgress();
  const now = Date.now();
  const record = progress.questionProgress[item.question] || { seen: false, mastery: 0, asked: 0, correct: 0, wrong: 0 };
  const canAdvance = !record.seen || !Number(record.dueAt) || Number(record.dueAt) <= now || record.lastCorrect === false;
  record.seen = true;
  record.asked = (Number(record.asked) || 0) + 1;
  record.lastAnsweredAt = now;
  record.lastCorrect = isCorrect;
  if (isCorrect) {
    record.correct = (Number(record.correct) || 0) + 1;
    const level = Number(record.mastery) || 0;
    if (canAdvance) {
      record.mastery = Math.min(REVIEW_INTERVAL_DAYS.length, level + 1);
      record.intervalDays = REVIEW_INTERVAL_DAYS[record.mastery - 1];
      record.dueAt = now + record.intervalDays * DAY_MS;
    } else record.intervalDays = REVIEW_INTERVAL_DAYS[Math.max(0, level - 1)] || 1;
  } else {
    record.wrong = (Number(record.wrong) || 0) + 1;
    record.mastery = 0;
    record.intervalDays = 0;
    record.dueAt = now + 15 * 60 * 1000;
  }
  progress.questionProgress[item.question] = record;
  const activity = todayActivity(progress);
  activity.answered = (Number(activity.answered) || 0) + 1;
  if (isCorrect) activity.correct = (Number(activity.correct) || 0) + 1;
  writeProgress(progress);
  return record;
}
function stripSourcePages(value) {
  return String(value || '')
    .replace(/\s*\(?\s*\d{1,4}\s*[-–]?\s*б(?:ет)?(?![\p{L}\p{N}])\.?\s*\)?/giu, '')
    .replace(/\s*\(?\s*бет\s*\d{1,4}\s*\)?/giu, '')
    .replace(/\\/g, '')
    .replace(/\s{2,}/g, ' ').replace(/\s+([,.;:])/g, '$1').trim();
}
function questionSourcePage(item) {
  const match = String(item?.answer || '').match(/(\d{1,4})\s*[-–]\s*б(?:ет)?(?![\p{L}\p{N}])/iu);
  return match ? Number(match[1]) : null;
}
function answerForQuiz(item) { return stripSourcePages(item.quiz_answer || item.answer); }
function createQuizOptions(item) {
  const answer = answerForQuiz(item);
  const distractors = Array.isArray(item.distractors) ? item.distractors.map(stripSourcePages) : [];
  const unique = [...new Set(distractors.filter(value => value && value !== answer))];
  if (unique.length !== 3) {
    console.error('Question needs exactly three distinct authored distractors:', item.question);
    return [answer];
  }
  return shuffle([answer, ...unique]);
}
function renderQuestion() {
  const item = quizRound[questionIndex];
  const answer = answerForQuiz(item);
  if (!Array.isArray(quizOptions) || quizOptions.length !== 4 || !quizOptions.includes(answer) ||
      new Set(quizOptions).size !== 4 || quizOptions.some(option => option !== answer && !item.distractors?.map(stripSourcePages).includes(option))) {
    quizOptions = createQuizOptions(item);
  }
  locked = typeof selectedAnswer === 'string';
  document.querySelector('#quizModeLabel').textContent = displayQuizMode(quizMode);
  document.querySelector('#quizCounter').textContent = currentLanguage === 'ky'
    ? 'СУРОО ' + (questionIndex + 1) + ' / ' + quizRound.length
    : 'ВОПРОС ' + (questionIndex + 1) + ' / ' + quizRound.length;
  document.querySelector('#quizScore').textContent = currentLanguage === 'ky' ? correctCount + ' туура' : correctCount + ' верных';
  document.querySelector('#quizProgress').style.width = ((questionIndex + (locked ? 1 : 0)) / quizRound.length * 100) + '%';
  document.querySelector('#question').textContent = stripSourcePages(item.question);
  const answers = document.querySelector('#answers');
  answers.replaceChildren();
  quizOptions.forEach((answer, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'answer-option';
    const key = document.createElement('span');
    key.className = 'answer-key';
    key.textContent = String.fromCharCode(65 + index);
    const text = document.createElement('span');
    text.textContent = answer;
    button.append(key, text);
    if (locked) {
      button.disabled = true;
      if (answer === answerForQuiz(item)) button.classList.add('correct');
      if (answer === selectedAnswer && answer !== answerForQuiz(item)) button.classList.add('wrong');
    } else button.addEventListener('click', () => chooseAnswer(button, answer === answerForQuiz(item), answerForQuiz(item)));
    answers.append(button);
  });
  const feedback = document.querySelector('#feedback');
  if (locked) {
    const record = questionRecord(item);
    const followUp = selectedAnswer === answerForQuiz(item)
      ? tr('Следующее повторение — через ') + record.intervalDays + tr(' дн.')
      : tr('Вопрос попадёт в очередь повторения.');
    feedback.textContent = (selectedAnswer === answerForQuiz(item) ? tr('Туура жооп! ') : tr('Туура жооп: ') + answerForQuiz(item) + '. ') + followUp;
  } else feedback.textContent = '';
  feedback.classList.toggle('show', locked);
  const next = document.querySelector('#nextQuestion');
  next.hidden = !locked;
  if (locked) next.textContent = tr(questionIndex === quizRound.length - 1 ? 'Завершить занятие →' : 'К следующему вопросу →');
  saveSession();
}
function chooseAnswer(button, isCorrect, rightAnswer) {
  if (locked) return;
  locked = true;
  selectedAnswer = button.querySelector('span:last-child').textContent;
  const buttons = [...document.querySelectorAll('.answer-option')];
  buttons.forEach(item => { item.disabled = true; });
  button.classList.add(isCorrect ? 'correct' : 'wrong');
  if (isCorrect) correctCount++;
  else for (const item of buttons) if (item.textContent.trim().slice(1).trim() === rightAnswer) item.classList.add('correct');
  const item = quizRound[questionIndex];
  const record = recordAnswer(item, isCorrect);
  const feedback = document.querySelector('#feedback');
  const schedule = isCorrect ? tr('Следующее повторение — через ') + record.intervalDays + tr(' дн.') : tr('Вопрос попадёт в очередь повторения.');
  feedback.textContent = (isCorrect ? tr('Правильно. ') : tr('Правильный ответ: ') + rightAnswer + '. ') + schedule;
  feedback.classList.add('show');
  document.querySelector('#quizScore').textContent = currentLanguage === 'ky' ? correctCount + ' туура' : correctCount + ' верных';
  document.querySelector('#quizProgress').style.width = ((questionIndex + 1) / quizRound.length * 100) + '%';
  const next = document.querySelector('#nextQuestion');
  next.hidden = false;
  next.textContent = tr(questionIndex === quizRound.length - 1 ? 'Завершить занятие →' : 'К следующему вопросу →');
  saveSession();
}
function startQuiz(mode = 'daily', resume = true) {
  const customQuiz = typeof mode === 'string' && (mode.startsWith('lesson:') || mode.startsWith('test:'));
  if (!questionBankReady && !customQuiz) {
    loadQuestionBank().then(() => { if (questionBankReady) startQuiz(mode, resume); });
    return;
  }
  if (!questionBank.length && !customQuiz) { showToast('База вопросов пока недоступна.'); return; }
  const lessonId = typeof mode === 'string' && mode.startsWith('lesson:') ? mode.slice('lesson:'.length) : '';
  const courseLesson = lessonId ? courseLessonById(lessonId) : null;
  const testId = typeof mode === 'string' && mode.startsWith('test:') ? mode.slice('test:'.length) : '';
  const courseTest = testId ? courseTestDefinitions().find(item => item.id === testId) : null;
  if (courseLesson && !courseLessonUnlocked(lessonId)) { showToast('Урок пока закрыт.'); return; }
  if (courseTest && !courseTestUnlocked(courseTest)) { showToast(courseLabel('testLockedUntil')); return; }
  quizMode = courseLesson ? mode : courseTest ? mode : MODE_LABELS[mode] ? mode : 'daily';
  const saved = resume ? roundSession(quizMode) : null;
  if (saved) {
    quizRound = saved.round;
    questionIndex = saved.index;
    correctCount = saved.correct;
    selectedAnswer = typeof saved.selectedAnswer === 'string' ? saved.selectedAnswer : null;
    quizOptions = Array.isArray(saved.options) ? saved.options : [];
  } else {
    quizRound = courseLesson ? courseQuizRound(courseLesson) : buildRound(quizMode);
    questionIndex = 0;
    correctCount = 0;
    selectedAnswer = null;
    quizOptions = [];
  }
  if (!quizRound.length) {
    showToast(quizMode === 'new' ? 'Новые вопросы закончились. Запусти повторение.' : courseLesson ? courseLabel('noQuestions') : courseTest ? courseLabel('unavailable') : 'Сейчас нет вопросов для этого режима.');
    return;
  }
  document.querySelector('#quizCard').hidden = false;
  document.querySelector('#quizResult').hidden = true;
  document.querySelector('#quizProgress').style.width = '0%';
  document.querySelector('#quizScreen').hidden = false;
  document.querySelector('#quizScreen').scrollTop = 0;
  updateLanguageToggle(document.querySelector('#quizLanguage'));
  document.querySelector('#exitQuiz').setAttribute('aria-label', tr('Назад'));
  renderQuestion();
}
function finishQuiz() {
  saveProgress(quizRound.length, correctCount);
  const finishedProgress = readProgress();
  delete finishedProgress.roundSessions[quizMode];
  if (finishedProgress.session?.mode === quizMode) finishedProgress.session = null;
  writeProgress(finishedProgress);
  const passed = correctCount >= quizPassThreshold(quizRound.length);
  if (quizMode.startsWith('lesson:')) {
    const lessonId = quizMode.slice('lesson:'.length);
    const progress = readProgress();
    progress.courseProgress.quizResults[lessonId] = { score: correctCount, total: quizRound.length, passed, completedAt: new Date().toISOString() };
    writeProgress(progress);
    if (passed) completeCourseLesson(lessonId);
  } else if (quizMode.startsWith('test:')) {
    const testId = quizMode.slice('test:'.length);
    const progress = readProgress();
    const previous = progress.testResults[testId];
    const percent = Math.round(correctCount / quizRound.length * 100);
    const bestPercent = Number(previous?.bestPercent) || 0;
    const bestScore = percent >= bestPercent ? correctCount : Number(previous?.bestScore ?? previous?.score) || 0;
    const bestTotal = percent >= bestPercent ? quizRound.length : Number(previous?.bestTotal ?? previous?.total) || quizRound.length;
    progress.testResults[testId] = {
      score: correctCount, total: quizRound.length, passed: passed || Boolean(previous?.passed),
      bestPercent: Math.max(bestPercent, percent), bestScore, bestTotal,
      completedAt: new Date().toISOString(),
    };
    writeProgress(progress);
  }
  document.querySelector('#quizCard').hidden = true;
  document.querySelector('#quizResult').hidden = false;
  renderQuizResult();
}
function renderQuizResult() {
  const percent = Math.round(correctCount / quizRound.length * 100);
  const required = quizPassThreshold(quizRound.length);
  const passed = correctCount >= required;
  document.querySelector('#resultMedal').textContent = percent >= 80 ? '🏆' : percent >= 50 ? '🥇' : '📖';
  if (quizMode.startsWith('lesson:')) {
    document.querySelector('#resultTitle').textContent = courseLabel(passed ? 'miniQuizPassed' : 'miniQuizFailed');
    document.querySelector('#resultText').textContent = currentLanguage === 'ky'
      ? `${correctCount} / ${quizRound.length} туура · өтүү үчүн ${required} туура жооп керек.`
      : `${correctCount} / ${quizRound.length} верно · для зачёта нужно ${required} правильных ответа.`;
  } else if (quizMode.startsWith('test:')) {
    document.querySelector('#resultTitle').textContent = courseLabel(passed ? 'testPassedTitle' : 'testFailedTitle');
    document.querySelector('#resultText').textContent = currentLanguage === 'ky'
      ? `${correctCount} / ${quizRound.length} туура · өтүү үчүн ${required} туура жооп керек.`
      : `${correctCount} / ${quizRound.length} верно · для зачёта нужно ${required} правильных ответа.`;
  } else {
    document.querySelector('#resultTitle').textContent = tr(percent >= 80 ? 'Отличный результат!' : percent >= 50 ? 'Хорошая работа!' : 'Продолжай учиться');
    document.querySelector('#resultText').textContent = currentLanguage === 'ky'
      ? `${quizRound.length} суроо · ${correctCount} туура · ${percent}%. Кыйын суроолор кайталоодо чыгат.`
      : `${quizRound.length} вопросов · ${correctCount} правильных · ${percent}%. Сложные вопросы появятся в повторении.`;
  }
  document.querySelector('#playAgain').textContent = quizMode.startsWith('lesson:') || quizMode.startsWith('test:')
    ? courseLabel('testRetry') : currentLanguage === 'ky' ? 'Дагы ойноо →' : 'Сыграть ещё →';
  document.querySelector('#returnHome').textContent = quizMode.startsWith('lesson:')
    ? courseLabel(passed ? nextCourseLesson() ? 'next' : 'reviewCourse' : 'returnLesson')
    : quizMode.startsWith('test:') ? courseLabel('returnTests') : currentLanguage === 'ky' ? 'Башкы бетке' : 'На главную';
}
function showToast(message) {
  let toast = document.querySelector('.app-toast');
  if (!toast) {
    toast = makeElement('div', 'app-toast');
    toast.setAttribute('role', 'status');
    document.body.append(toast);
  }
  toast.textContent = tr(message);
  toast.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove('show'), 2800);
}
function closeQuiz() {
  saveSession();
  document.querySelector('#quizScreen').hidden = true;
  showAppTab(currentTab);
}
document.querySelector('#nextQuestion').addEventListener('click', () => {
  questionIndex++;
  if (questionIndex >= quizRound.length) finishQuiz();
  else { selectedAnswer = null; quizOptions = []; renderQuestion(); }
});
document.querySelector('#exitQuiz').addEventListener('click', closeQuiz);
document.querySelector('#quizLanguage').addEventListener('click', switchLanguage);
updateLanguageToggle(document.querySelector('#quizLanguage'));
document.documentElement.lang = currentLanguage;
document.querySelector('#returnHome').addEventListener('click', () => {
  document.querySelector('#quizScreen').hidden = true;
  if (quizMode.startsWith('lesson:')) {
    const lessonId = quizMode.slice('lesson:'.length);
    const passed = Boolean(readProgress().courseProgress.quizResults[lessonId]?.passed);
    const next = passed ? nextCourseLesson() : null;
    if (next) openCourseLesson(next.id);
    else if (passed) openCourseProgram();
    else { courseViewState = { ...courseViewState, screen: 'lesson', lessonId, answerRevealed: true }; showAppTab('Glossary'); }
  }
  else if (quizMode.startsWith('test:')) navigateToTab('Home');
  else navigateToTab('Home');
});
document.querySelector('#playAgain').addEventListener('click', () => startQuiz(quizMode, false));
window.addEventListener('manas-start-quiz', event => startQuiz(event.detail?.mode || 'daily', true));
function makeElement(tag, className, text) {
  const element=document.createElement(tag);
  if(className)element.className=className;
  if(text!==undefined)element.textContent=tr(text);
  return element;
}
function addViewHeading(view,title,description) {
  const header = makeElement('header', 'view-header');
  const copy = makeElement('div', 'view-heading-copy');
  copy.append(makeElement('h1','app-view-title',title));
  if(description)copy.append(makeElement('p','app-view-description',description));
  header.append(copy, makeLanguageToggle());
  view.append(header);
}
function goalProgress(progress = readProgress()) {
  const activity = progress.dailyActivity[dayKey()] || {};
  const goal = Number(progress.dailyGoal) || DAILY_GOAL_DEFAULT;
  const answered = Number(activity.answered) || 0;
  return { goal, answered, percent: Math.min(100, Math.round(answered / goal * 100)) };
}
function modeButton(mode, title, description, countText, index) {
  const button = makeElement('button', 'mode-card mode-card-' + mode);
  button.type = 'button';
  button.dataset.startMode = mode;
  button.dataset.labelTitle = title;
  button.dataset.labelDescription = description;
  button.setAttribute('aria-label', `${tr(title)}. ${tr(description)} ${tr(countText)}`);
  const copy = makeElement('span', 'mode-copy');
  copy.append(makeElement('strong', 'mode-title', title),
    makeElement('span', 'mode-description', description),
    makeElement('span', 'mode-count', countText));
  button.append(makeElement('span', 'mode-index', String(index).padStart(2, '0')),
    copy, makeElement('span', 'mode-arrow', '→'));
  button.addEventListener('click', () => startQuiz(mode, true));
  return button;
}
function todayCourseTarget(progress = readProgress()) {
  const lastId = progress.courseProgress.lastLessonId;
  const lastAt = progress.courseProgress.lastLessonCompletedAt;
  const lastLesson = lastId ? courseLessonById(lastId) : null;
  const completedToday = lastLesson && lastId !== 'intro' && typeof lastAt === 'string' && dayKey(new Date(lastAt)) === dayKey();
  if (completedToday) return { lesson: lastLesson, completed: true, next: nextCourseLesson(progress) };
  const next = nextCourseLesson(progress);
  if (next) return { lesson: next, completed: false, next };
  const lastPathLesson = coursePathLessons().at(-1) || null;
  return { lesson: lastPathLesson, completed: true, next: null };
}
function makeHomeCourseCard() {
  const card = makeElement('section', 'home-course-card today-lesson-card');
  const heading = makeElement('div', 'today-lesson-heading');
  const copy = makeElement('div', 'home-course-copy');
  copy.append(makeElement('p', 'section-eyebrow', courseLabel('todayLesson')));
  const courseNumber = makeElement('span', 'today-lesson-number');
  courseNumber.dataset.courseNumber = '';
  heading.append(copy, courseNumber);
  const title = makeElement('h2', 'home-course-title');
  title.dataset.courseTitle = '';
  const stage = makeElement('p', 'home-course-stage');
  stage.dataset.courseStage = '';
  const status = makeElement('span', 'today-lesson-status');
  status.dataset.courseStatus = '';
  const lessonMeta = makeElement('div', 'today-lesson-meta');
  lessonMeta.append(stage, status);
  const body = makeElement('div', 'today-lesson-body');
  body.append(title, lessonMeta);
  const progressArea = makeElement('div', 'home-course-progress');
  const track = makeElement('div', 'course-progress-track');
  track.setAttribute('role', 'progressbar');
  track.setAttribute('aria-label', courseLabel('progress'));
  track.setAttribute('aria-valuemin', '0');
  track.setAttribute('aria-valuemax', '100');
  const fill = makeElement('span', 'course-progress-fill');
  fill.dataset.courseFill = '';
  track.append(fill);
  const meta = makeElement('div', 'home-course-meta');
  meta.dataset.courseMeta = '';
  progressArea.append(track, meta);
  const action = makeElement('button', 'home-course-action');
  action.type = 'button';
  action.addEventListener('click', () => {
    const target = todayCourseTarget();
    if (target.completed && target.next) openCourseLesson(target.next.id);
    else if (target.lesson) openCourseLesson(target.lesson.id);
    else openCourseProgram();
  });
  const programLink = makeElement('button', 'today-program-link', courseLabel('tabsProgram'));
  programLink.type = 'button';
  programLink.addEventListener('click', openCourseProgram);
  card.append(heading, body, progressArea, action, programLink);
  refreshHomeCourseCard(card);
  return card;
}
function refreshHomeCourseCard(card = document.querySelector('#scene-host .home-course-card')) {
  if (!card) return;
  const title = card.querySelector('[data-course-title]');
  const stageLine = card.querySelector('[data-course-stage]');
  const fill = card.querySelector('[data-course-fill]');
  const meta = card.querySelector('[data-course-meta]');
  const number = card.querySelector('[data-course-number]');
  const status = card.querySelector('[data-course-status]');
  const action = card.querySelector('.home-course-action');
  if (!lessonsReady) {
    if (title) title.textContent = courseLabel(lessonsError ? 'unavailable' : 'loading');
    if (stageLine) stageLine.textContent = '';
    if (meta) meta.textContent = '';
    if (action) { action.textContent = courseLabel('start'); action.disabled = true; }
    return;
  }
  const summary = courseProgressSummary();
  const target = todayCourseTarget();
  const lesson = target.lesson;
  const stage = lesson ? courseStageForLesson(lesson.id) : null;
  if (title) title.textContent = lesson ? localized(lesson.title) : courseLabel('courseComplete');
  if (number) number.textContent = lesson
    ? `${courseLabel('lessonNumber')} ${String(courseLessonOrdinal(lesson.id)).padStart(2, '0')} / ${coursePathLessons().length}`
    : `${summary.completed} / ${summary.total}`;
  if (stageLine) stageLine.textContent = lesson
    ? `${stage ? localized(stage.title) : courseLabel('orientation')} · ${coursePageText(lesson.pages)}`
    : localized(lessonsData.book.title);
  if (status) {
    status.textContent = courseLabel(lesson ? target.completed ? 'passedToday' : 'notPassed' : 'courseFinished');
    status.classList.toggle('is-complete', target.completed);
  }
  if (fill) fill.style.width = summary.percent + '%';
  const track = card.querySelector('.course-progress-track');
  if (track) track.setAttribute('aria-valuenow', String(summary.percent));
  if (meta) {
    const stageProgress = stage ? courseLevelProgress(lessonsData.stages.indexOf(stage)) : summary;
    meta.textContent = `${courseProgressText(summary.completed, summary.total)}${stage ? ` · ${stageProgress.done} / ${stage.lessons.length} ${courseLabel('stage')}` : ''}`;
  }
  if (action) {
    action.textContent = target.completed && target.next ? courseLabel('nextLesson') : target.lesson ? courseLabel(summary.completed ? 'continueLesson' : 'startLesson') : courseLabel('reviewCourse');
    action.disabled = false;
  }
}
function makeStreakCard() {
  const card = makeElement('aside', 'streak-card');
  const heading = makeElement('div', 'streak-heading');
  const flame = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  flame.setAttribute('viewBox', '0 0 48 56');
  flame.setAttribute('aria-hidden', 'true');
  flame.classList.add('streak-flame');
  flame.innerHTML = '<defs><linearGradient id="streakFlameOuter" x1="8" y1="2" x2="40" y2="54" gradientUnits="userSpaceOnUse"><stop stop-color="#F6D57A"/><stop offset=".48" stop-color="#F39B45"/><stop offset="1" stop-color="#D95D3F"/></linearGradient><linearGradient id="streakFlameInner" x1="18" y1="26" x2="33" y2="51" gradientUnits="userSpaceOnUse"><stop stop-color="#FFF1B3"/><stop offset="1" stop-color="#F7BC55"/></linearGradient></defs><path d="M26.7 2.8c1.9 10.9-2.1 16.7-6.5 22.4-3.6 4.7-6.4 9-6.4 15.1 0 8.2 5.4 13.9 12.3 13.9 8.1 0 13.4-6.3 13.4-15.2 0-8.5-4.5-17.1-13.7-25.7.1 5-1.1 8.6-3.5 11.3-.2-8.5-2.8-15.5-7.9-21.1 4.6 1.1 8.7.9 12.3-.7Z" fill="url(#streakFlameOuter)"/><path d="M26.1 30.5c-4.8 5.5-7.1 9.1-7.1 13.1 0 4.3 2.9 7.4 6.8 7.4 4.3 0 7.1-3.4 7.1-7.8 0-4.1-2.1-8.1-6.8-12.7Z" fill="url(#streakFlameInner)"/></svg>';
  const title = makeElement('h2', 'streak-title', courseLabel('streakTitle'));
  heading.append(flame, title);
  const number = makeElement('strong', 'streak-count', '0');
  number.dataset.streakCount = '';
  const unit = makeElement('span', 'streak-unit', courseLabel('daysInRow'));
  const total = makeElement('div', 'streak-total');
  total.append(number, unit);
  const weekTitle = makeElement('p', 'streak-week-title', courseLabel('weeklyActivity'));
  const week = makeElement('div', 'streak-week');
  week.dataset.streakWeek = '';
  card.append(heading, total, weekTitle, week);
  refreshStreakCard(card);
  return card;
}
function refreshStreakCard(card = document.querySelector('#scene-host .streak-card')) {
  if (!card) return;
  const progress = readProgress();
  const count = card.querySelector('[data-streak-count]');
  if (count) count.textContent = String(completedStreak(progress));
  const week = card.querySelector('[data-streak-week]');
  if (!week) return;
  const today = new Date();
  const mondayOffset = (today.getDay() + 6) % 7;
  const monday = new Date(today);
  monday.setDate(today.getDate() - mondayOffset);
  week.replaceChildren();
  for (let offset = 0; offset < 7; offset++) {
    const date = new Date(monday);
    date.setDate(monday.getDate() + offset);
    const key = dayKey(date);
    const metGoal = Number(progress.dailyActivity[key]?.answered || 0) >= (Number(progress.dailyGoal) || DAILY_GOAL_DEFAULT);
    const future = date > new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const day = makeElement('div', 'streak-day' + (metGoal ? ' is-complete' : '') + (key === dayKey() ? ' is-today' : '') + (future ? ' is-future' : ''));
    day.setAttribute('aria-label', `${formatShortWeekday(date)}: ${metGoal ? courseLabel('levelComplete') : future ? courseLabel('locked') : courseLabel('notPassed')}`);
    const mark = makeElement('span', 'streak-day-mark', metGoal ? '✓' : future ? '·' : '');
    mark.setAttribute('aria-hidden', 'true');
    day.append(mark, makeElement('span', 'streak-day-label', formatShortWeekday(date)));
    week.append(day);
  }
}
function makeHomeLevelMap() {
  const card = makeElement('aside', 'home-level-map');
  const heading = makeElement('div', 'level-map-heading');
  heading.append(makeElement('div', 'level-map-header', courseLabel('mapTitle')));
  const falcon = document.createElement('img');
  falcon.className = 'level-map-falcon';
  falcon.src = './assets/Ak-Shoomkar-Silhouette.svg';
  falcon.alt = '';
  falcon.setAttribute('aria-hidden', 'true');
  heading.append(falcon);
  const route = makeElement('div', 'level-map-route');
  route.dataset.levelRoute = '';
  card.append(heading, route);
  refreshHomeLevelMap(card);
  return card;
}
function refreshHomeLevelMap(card = document.querySelector('#scene-host .home-level-map')) {
  if (!card) return;
  const route = card.querySelector('[data-level-route]');
  if (!route) return;
  route.replaceChildren();
  if (!lessonsReady) return;
  const progress = readProgress();
  const next = nextCourseLesson(progress);
  const width = 320;
  const stepY = 78;
  const points = lessonsData.stages.map((_, index) => ({ x: [160, 222, 160, 98, 160, 222, 160, 98][index % 8], y: 36 + index * stepY }));
  const height = points.at(-1).y + 38;
  const routeArt = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  routeArt.classList.add('level-map-art');
  routeArt.setAttribute('viewBox', `0 0 ${width} ${height}`);
  routeArt.setAttribute('preserveAspectRatio', 'none');
  routeArt.setAttribute('aria-hidden', 'true');
  const completed = completedCourseLessons(progress);
  for (let index = 0; index < points.length - 1; index++) {
    const a = points[index], b = points[index + 1];
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    const bend = Math.max(24, Math.abs(b.x - a.x) * .58);
    const direction = Math.sign(b.x - a.x) || (index % 2 ? -1 : 1);
    path.setAttribute('d', `M ${a.x} ${a.y} C ${a.x + direction * bend} ${a.y + 26}, ${b.x - direction * bend} ${b.y - 26}, ${b.x} ${b.y}`);
    path.setAttribute('class', 'level-map-link' + (completed.has(lessonsData.stages[index].lessons.at(-1).id) ? ' is-travelled' : ''));
    routeArt.append(path);
  }
  routeArt.style.height = `${height}px`;
  route.append(routeArt);
  route.style.height = `${height}px`;
  lessonsData.stages.forEach((stage, index) => {
    const stageLessons = stage.lessons;
    const completed = completedCourseLessons(progress);
    const done = stageLessons.filter(lesson => completed.has(lesson.id)).length;
    const unlocked = courseLessonUnlocked(stageLessons[0].id, progress);
    const current = stageLessons.some(lesson => lesson.id === next?.id);
    const passed = done === stageLessons.length;
    const point = points[index];
    const leftLabel = point.x > width * .58 || (point.x === width * .5 && index % 2 === 0);
    const item = makeElement('button', 'level-map-step' + (passed ? ' is-complete' : current ? ' is-current' : !unlocked ? ' is-locked' : '') + (leftLabel ? ' is-label-left' : ''));
    item.type = 'button';
    item.disabled = !unlocked;
    item.style.setProperty('--map-x', `${point.x / width * 100}%`);
    item.style.setProperty('--map-y', `${point.y}px`);
    item.style.setProperty('--stage-accent', STAGE_ACCENTS[index % STAGE_ACCENTS.length]);
    item.setAttribute('aria-label', `${courseLabel('level')} ${index + 1}: ${localized(stage.title)} · ${done} / ${stageLessons.length}`);
    const node = makeElement('span', 'level-map-node', passed ? '✓' : String(index + 1).padStart(2, '0'));
    const copy = makeElement('span', 'level-map-copy');
    const stateText = passed ? courseLabel('levelComplete') : current ? courseLabel('currentLevel') : !unlocked ? courseLabel('locked') : courseLabel('stage');
    copy.append(makeElement('strong', 'level-map-title', localized(stage.title)), makeElement('span', 'level-map-count', `${done} / ${stageLessons.length} · ${stateText}`));
    item.append(node, copy);
    if (unlocked) item.addEventListener('click', () => openCourseStage(stage.id));
    route.append(item);
  });
}
function renderHomeTests() {
  const section = makeElement('section', 'tests-section');
  const heading = makeElement('header', 'tests-heading');
  const copy = makeElement('div', 'tests-heading-copy');
  copy.append(makeElement('h2', 'section-title', courseLabel('testSection')),
    makeElement('p', 'tests-section-description', courseLabel('testSectionDescription')));
  heading.append(copy);
  const grid = makeElement('div', 'test-grid');
  grid.dataset.testGrid = '';
  section.append(heading, grid);
  refreshHomeTests(section);
  return section;
}
function refreshHomeTests(section = document.querySelector('#scene-host .tests-section')) {
  const grid = section?.querySelector('[data-test-grid]');
  if (!grid) return;
  grid.replaceChildren();
  if (!lessonsReady) {
    grid.append(makeElement('p', 'tests-loading', courseLabel(lessonsError ? 'unavailable' : 'loading')));
    return;
  }
  const tests = courseTestDefinitions();
  const progress = readProgress();
  const recommended = tests.find(test => courseTestUnlocked(test, progress) && !progress.testResults[test.id]?.passed) || null;
  tests.forEach((test, index) => {
    const unlocked = courseTestUnlocked(test, progress);
    const testPool = courseTestQuestions(test.lessonCount, progress);
    const questionCount = Math.min(test.final ? FINAL_TEST_QUESTION_LIMIT : TEST_QUESTION_LIMIT, testPool.length);
    const result = progress.testResults[test.id];
    const card = makeElement('button', 'home-test-card' + (recommended?.id === test.id ? ' is-recommended' : '') + (unlocked ? '' : ' is-locked') + (result?.passed ? ' is-passed' : ''));
    card.type = 'button';
    card.disabled = !unlocked || questionCount === 0;
    card.style.setProperty('--test-accent', STAGE_ACCENTS[index % STAGE_ACCENTS.length]);
    card.dataset.testId = test.id;
    if (recommended?.id === test.id) card.append(makeElement('span', 'test-recommend-badge', courseLabel('recommendedTest')));
    const instrument = document.createElement('img');
    instrument.className = 'test-card-instrument';
    instrument.src = ['./assets/Komuz-Silhouette.svg', './assets/Horse-Silhouette.svg', './assets/Ak-Shoomkar-Silhouette.svg'][index % 3];
    instrument.alt = '';
    const top = makeElement('span', 'test-card-top');
    top.append(makeElement('span', 'test-card-number', test.final ? '★' : String(index + 1).padStart(2, '0')),
      makeElement('span', 'test-card-state', result?.passed ? `${courseLabel('testPassed')} · ${result.bestScore ?? result.score}/${result.bestTotal ?? result.total}` : unlocked ? courseLabel('testReady') : courseLabel('locked')));
    const title = localized(test.title);
    const details = localized(test.description);
    const countText = currentLanguage === 'ky' ? `${questionCount} суроо` : `${questionCount} ${russianPlural(questionCount, 'вопрос', 'вопроса', 'вопросов')}`;
    const threshold = quizPassThreshold(questionCount);
    const thresholdText = currentLanguage === 'ky' ? `${threshold} туура жооп керек` : `Зачёт от ${threshold} правильных`;
    const bottom = makeElement('span', 'test-card-bottom');
    const lockDescription = test.final ? courseLabel('finalUnlock') : `${courseLabel('testUnlockLesson')} ${test.lessonCount}`;
    bottom.append(makeElement('span', 'test-card-count', `${countText} · ${thresholdText}`),
      makeElement('span', 'test-card-action', result?.passed ? courseLabel('testRetry') : unlocked ? courseLabel('startTest') : lockDescription));
    card.append(instrument, top, makeElement('strong', 'test-card-title', title), makeElement('span', 'test-card-description', details), bottom);
    if (unlocked && questionCount) card.addEventListener('click', () => startQuiz(`test:${test.id}`, true));
    grid.append(card);
  });
}
function mountHomeParticles(root) {
  homeParticleCleanup?.();
  homeParticleCleanup = null;
  if (!root || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const canvas = document.createElement('canvas');
  canvas.className = 'home-particle-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  const context = canvas.getContext('2d');
  if (!context) return;
  root.prepend(canvas);
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  const pointer = { x: -1000, y: -1000, active: false };
  const particles = Array.from({ length: 30 }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    vx: (Math.random() - .5) * .22,
    vy: (Math.random() - .5) * .22,
    radius: 1 + Math.random() * 1.6,
    tone: Math.random() > .48 ? '230,161,92' : '213,107,69',
  }));
  let frame = 0;
  let disposed = false;
  const resize = () => {
    canvas.width = Math.round(window.innerWidth * dpr);
    canvas.height = Math.round(window.innerHeight * dpr);
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  const onPointerMove = event => { pointer.x = event.clientX; pointer.y = event.clientY; pointer.active = true; };
  const onPointerLeave = event => { if (!event.relatedTarget) pointer.active = false; };
  const draw = () => {
    if (disposed) return;
    context.clearRect(0, 0, window.innerWidth, window.innerHeight);
    const width = window.innerWidth, height = window.innerHeight;
    for (const particle of particles) {
      if (pointer.active) {
        const dx = particle.x - pointer.x, dy = particle.y - pointer.y;
        const distance = Math.hypot(dx, dy);
        if (distance < 120 && distance > 0) {
          const force = (1 - distance / 120) * .018;
          particle.vx += dx / distance * force;
          particle.vy += dy / distance * force;
        }
      }
      particle.vx *= .992;
      particle.vy *= .992;
      particle.x = (particle.x + particle.vx + width) % width;
      particle.y = (particle.y + particle.vy + height) % height;
      context.beginPath();
      context.fillStyle = `rgba(${particle.tone},.42)`;
      context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      context.fill();
    }
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const a = particles[i], b = particles[j];
        const distance = Math.hypot(a.x - b.x, a.y - b.y);
        if (distance > 92) continue;
        context.beginPath();
        context.strokeStyle = `rgba(196,169,155,${(1 - distance / 92) * .12})`;
        context.lineWidth = .7;
        context.moveTo(a.x, a.y);
        context.lineTo(b.x, b.y);
        context.stroke();
      }
    }
    if (pointer.active) {
      for (const particle of particles) {
        const distance = Math.hypot(particle.x - pointer.x, particle.y - pointer.y);
        if (distance > 140) continue;
        context.beginPath();
        context.strokeStyle = `rgba(230,161,92,${(1 - distance / 140) * .22})`;
        context.lineWidth = .8;
        context.moveTo(particle.x, particle.y);
        context.lineTo(pointer.x, pointer.y);
        context.stroke();
      }
    }
    frame = requestAnimationFrame(draw);
  };
  resize();
  const onVisibility = () => {
    if (document.hidden) cancelAnimationFrame(frame);
    else if (!disposed) frame = requestAnimationFrame(draw);
  };
  const onResize = () => resize();
  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('pointerdown', onPointerMove, { passive: true });
  window.addEventListener('pointerout', onPointerLeave, { passive: true });
  window.addEventListener('resize', onResize, { passive: true });
  document.addEventListener('visibilitychange', onVisibility);
  frame = requestAnimationFrame(draw);
  homeParticleCleanup = () => {
    disposed = true;
    cancelAnimationFrame(frame);
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('pointerdown', onPointerMove);
    window.removeEventListener('pointerout', onPointerLeave);
    window.removeEventListener('resize', onResize);
    document.removeEventListener('visibilitychange', onVisibility);
    canvas.remove();
  };
}
function renderHomeDashboard(animate = true) {
  const scroll = currentRenderer?.nodeElements.get('VBoxContainer/ScrollContainer');
  if (!scroll) return;
  homeParticleCleanup?.();
  homeParticleCleanup = null;
  const dashboard = makeElement('main', 'home-dashboard');
  dashboard.setAttribute('aria-labelledby', 'homeTitle');
  const header = makeElement('header', 'home-header');
  const identity = makeElement('div', 'home-identity');
  const homeTitle = makeElement('h1', 'home-title');
  homeTitle.textContent = tr('Привет, ') + (readDisplayName() || 'Асман');
  homeTitle.id = 'homeTitle';
  identity.append(makeElement('p', 'home-kicker', 'МАНАС ТААНУУ'), homeTitle);
  const profile = makeElement('button', 'home-profile-button');
  profile.type = 'button';
  profile.setAttribute('aria-label', tr('Открыть профиль'));
  const avatar = document.createElement('img');
  avatar.src = readUserProfile().avatarDataUrl || './assets/icon.png';
  avatar.alt = '';
  profile.append(avatar);
  profile.addEventListener('click', () => navigateToTab('Profile'));
  const headerActions = makeElement('div', 'home-header-actions');
  headerActions.append(makeLanguageToggle(), profile);
  header.append(identity, headerActions);
  dashboard.append(header);
  const learningGrid = makeElement('section', 'home-learning-grid');
  learningGrid.setAttribute('aria-label', courseLabel('todayLesson'));
  const sidebar = makeElement('div', 'home-sidebar');
  sidebar.append(makeStreakCard(), makeHomeLevelMap());
  learningGrid.append(makeHomeCourseCard(), sidebar);
  dashboard.append(learningGrid, renderHomeTests());
  scroll.replaceChildren(dashboard);
  refreshHomeDashboard(dashboard);
  mountHomeParticles(dashboard);
  if (animate) animateDashboardIntro(dashboard);
}
function animateDashboardIntro(root) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || typeof Element.prototype.animate !== 'function') return;
  const groups = [
    { selector: '.home-header', yStart: 0, yEnd: .3, fadeStart: 0, fadeEnd: .2, fadeEasing: 'linear' },
    { selector: '.today-lesson-card', yStart: .08, yEnd: .35, fadeStart: .08, fadeEnd: .3, fadeEasing: easingFor(.5) },
    { selector: '.streak-card', yStart: .16, yEnd: .42, fadeStart: .16, fadeEnd: .36, fadeEasing: easingFor(.5) },
    { selector: '.home-level-map', yStart: .22, yEnd: .5, fadeStart: .22, fadeEnd: .42, fadeEasing: 'linear' },
    { selector: '.test-grid', yStart: .34, yEnd: .58, fadeStart: .34, fadeEnd: .55, fadeEasing: 'linear' },
  ];
  for (const group of groups) {
    const { selector, yStart, yEnd, fadeStart, fadeEnd, fadeEasing } = group;
    const element = root.querySelector(selector);
    if (!element) continue;
    element.getAnimations().forEach(animation => animation.cancel());
    const tracks = [
      element.animate([{ transform: 'translateY(-20px)' }, { transform: 'translateY(0)' }], {
        duration: (yEnd - yStart) * 1000, delay: yStart * 1000, easing: easingFor(.5), fill: 'both',
      }),
      element.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: (fadeEnd - fadeStart) * 1000, delay: fadeStart * 1000, easing: fadeEasing, fill: 'both',
      }),
    ];
    for (const animation of tracks) animation.finished.then(() => animation.cancel()).catch(() => {});
  }
}
function setLanguage(language) {
  if (!['ky', 'ru'].includes(language) || language === currentLanguage) return;
  currentLanguage = language;
  try { localStorage.setItem(LANGUAGE_KEY, currentLanguage); } catch { /* The language remains available for this visit. */ }
  updateLanguageMetadata();
  document.querySelectorAll('.language-toggle').forEach(updateLanguageToggle);
  for (const [tab, label] of Object.entries({ Home: 'Главная', Glossary: 'Обучение', Rating: 'Достижения', Statistic: 'Статистика', Profile: 'Профиль' })) {
    const button = currentRenderer?.nodeElements.get(`VBoxContainer/Nav-Bar/HBoxContainer/${tab}-Button`);
    if (button) button.setAttribute('aria-label', tr(label));
  }
  const scroll = currentRenderer?.nodeElements.get('VBoxContainer/ScrollContainer');
  const previousScroll = scroll?.scrollTop || 0;
  if (currentRenderer) {
    if (currentTab === 'Home') renderHomeDashboard(false);
    else showAppTab(currentTab);
    if (scroll) scroll.scrollTop = previousScroll;
  }
  const quiz = document.querySelector('#quizScreen');
  if (quiz && !quiz.hidden) {
    updateLanguageToggle(document.querySelector('#quizLanguage'));
    if (document.querySelector('#quizResult').hidden) renderQuestion();
    else renderQuizResult();
  }
  const exit = document.querySelector('#exitQuiz');
  if (exit) exit.setAttribute('aria-label', tr('Назад'));
}
function refreshHomeDashboard(root = document.querySelector('#scene-host .home-dashboard')) {
  if (!root) return;
  const dayLabel = formatHomeDate(new Date());
  const date = root.querySelector('.home-kicker');
  if (date) date.textContent = dayLabel.toLocaleUpperCase(uiLocale());
  refreshHomeCourseCard(root.querySelector('.home-course-card'));
  refreshStreakCard(root.querySelector('.streak-card'));
  refreshHomeLevelMap(root.querySelector('.home-level-map'));
  refreshHomeTests(root.querySelector('.tests-section'));
}
function navigateToTab(tab) {
  const path = 'VBoxContainer/Nav-Bar/HBoxContainer/' + tab + '-Button';
  const button = currentRenderer?.nodeElements.get(path);
  if (button) currentRenderer.selectTab(button);
  window.dispatchEvent(new CustomEvent('manas-tab-change', { detail: tab }));
}
function addSectionHeading(parent, kicker, title, description) {
  const heading = makeElement('div', 'section-heading');
  const copy = makeElement('div', '');
  if (kicker) copy.append(makeElement('p', 'section-eyebrow', kicker));
  copy.append(makeElement('h2', 'section-title', title));
  if (description) copy.append(makeElement('p', 'app-view-description', description));
  heading.append(copy);
  parent.append(heading);
}
function toggleBookmark(question, button) {
  const progress = readProgress();
  const index = progress.bookmarks.indexOf(question);
  const saved = index < 0;
  if (saved) progress.bookmarks.push(question);
  else progress.bookmarks.splice(index, 1);
  writeProgress(progress);
  button.textContent = saved ? '★' : '☆';
  button.setAttribute('aria-pressed', String(saved));
  button.setAttribute('aria-label', tr(saved ? 'Убрать из закладок' : 'Добавить в закладки'));
  showToast(saved ? 'Вопрос сохранён.' : 'Вопрос удалён из закладок.');
}
function openCourseProgram() {
  courseViewState = { screen: 'program', lessonId: null, answerRevealed: false, expandedStageId: null };
  if (currentTab === 'Glossary') showAppTab('Glossary');
  else navigateToTab('Glossary');
}
function openCourseStage(stageId) {
  courseViewState = { screen: 'program', lessonId: null, answerRevealed: false, expandedStageId: stageId };
  if (currentTab === 'Glossary') showAppTab('Glossary');
  else navigateToTab('Glossary');
}
function openCourseLibrary() {
  courseViewState = { screen: 'library', lessonId: null, answerRevealed: false };
  if (currentTab === 'Glossary') showAppTab('Glossary');
  else navigateToTab('Glossary');
}
function openCourseLesson(id) {
  if (!courseLessonById(id) || !courseLessonUnlocked(id)) return;
  courseViewState = { screen: 'lesson', lessonId: id, answerRevealed: false };
  if (currentTab === 'Glossary') showAppTab('Glossary');
  else navigateToTab('Glossary');
}
function courseViewSwitch(active) {
  const nav = makeElement('div', 'course-view-switch');
  nav.setAttribute('role', 'tablist');
  nav.setAttribute('aria-label', courseLabel('title'));
  for (const [key, label, callback] of [
    ['program', courseLabel('tabsProgram'), openCourseProgram],
    ['library', courseLabel('tabsLibrary'), openCourseLibrary],
  ]) {
    const button = makeElement('button', 'course-view-tab' + (active === key ? ' is-active' : ''), label);
    button.type = 'button';
    button.setAttribute('role', 'tab');
    button.setAttribute('aria-selected', String(active === key));
    button.addEventListener('click', callback);
    nav.append(button);
  }
  return nav;
}
function renderGlossary(page) {
  if (courseViewState.screen === 'lesson') {
    const lesson = courseLessonById(courseViewState.lessonId);
    if (lesson) renderCourseLesson(page, lesson);
    else { courseViewState = { screen: 'program', lessonId: null, answerRevealed: false }; renderGlossary(page); }
    return;
  }
  if (courseViewState.screen === 'library') {
    addViewHeading(page, courseLabel('libraryTitle'), questionBank.length + ' вопросов и ответов по эпосу «Манас»');
    page.append(courseViewSwitch('library'));
    renderQuestionLibrary(page);
    return;
  }
  addViewHeading(page, courseLabel('title'), lessonsReady ? localized(lessonsData.book.description) : courseLabel(lessonsError ? 'unavailable' : 'loading'));
  page.append(courseViewSwitch('program'));
  renderCourseProgram(page);
}
function renderCourseProgram(page) {
  if (!lessonsReady) {
    page.append(makeElement('p', 'app-empty-state', courseLabel(lessonsError ? 'unavailable' : 'loading')));
    return;
  }
  const progress = courseProgressSummary();
  const overview = makeElement('section', 'course-overview');
  const intro = makeElement('div', 'course-overview-copy');
  intro.append(makeElement('p', 'section-eyebrow', courseLabel('progress')),
    makeElement('h2', 'course-overview-title', localized(lessonsData.book.title)),
    makeElement('p', 'course-overview-description', localized(lessonsData.book.method)));
  const track = makeElement('div', 'course-progress-track');
  track.setAttribute('role', 'progressbar');
  track.setAttribute('aria-label', courseLabel('progress'));
  track.setAttribute('aria-valuemin', '0');
  track.setAttribute('aria-valuemax', String(progress.total));
  track.setAttribute('aria-valuenow', String(progress.completed));
  const fill = makeElement('span', 'course-progress-fill');
  fill.style.width = progress.percent + '%';
  track.append(fill);
  const meta = makeElement('div', 'course-overview-meta');
  meta.append(makeElement('strong', '', courseProgressText(progress.completed, progress.total)),
    makeElement('span', '', courseLabel('unlockNote')));
  overview.append(intro, track, meta);
  page.append(overview);

  const next = nextCourseLesson();
  const orientation = lessonsData.orientation;
  const introRow = courseLessonRow(orientation, true, 0);
  const introSection = makeElement('section', 'course-orientation');
  introSection.append(makeElement('p', 'section-eyebrow', courseLabel('intro')), introRow);
  page.append(introSection);

  const completed = completedCourseLessons();
  const stageContainer = makeElement('div', 'course-stages');
  lessonsData.stages.forEach((stage, stageIndex) => {
    const details = document.createElement('details');
    details.className = 'course-stage';
    details.style.setProperty('--stage-accent', STAGE_ACCENTS[stageIndex % STAGE_ACCENTS.length]);
    const stageDone = stage.lessons.filter(lesson => completed.has(lesson.id)).length;
    const stageNext = stage.lessons.some(lesson => lesson.id === next?.id);
    details.dataset.stageId = stage.id;
    details.open = stageNext || courseViewState.expandedStageId === stage.id;
    const summary = document.createElement('summary');
    summary.className = 'course-stage-summary';
    summary.append(makeElement('span', 'course-stage-number', String(stageIndex + 1).padStart(2, '0')));
    const titleWrap = makeElement('span', 'course-stage-copy');
    titleWrap.append(makeElement('strong', 'course-stage-title', localized(stage.title)),
      makeElement('span', 'course-stage-description', localized(stage.summary)));
    summary.append(titleWrap, makeElement('span', 'course-stage-count', `${stageDone} / ${stage.lessons.length}`));
    details.append(summary);
    const list = makeElement('div', 'course-lesson-list');
    stage.lessons.forEach(lesson => list.append(courseLessonRow(lesson, courseLessonUnlocked(lesson.id), courseLessonOrdinal(lesson.id))));
    details.append(list);
    stageContainer.append(details);
  });
  page.append(stageContainer);
  if (!next) page.append(makeElement('p', 'course-complete-note', courseLabel('courseComplete')));
}
function courseLessonRow(lesson, unlocked, ordinal) {
  const completed = completedCourseLessons().has(lesson.id);
    const button = makeElement('button', 'course-lesson-row' + (completed ? ' is-complete' : '') + (!unlocked ? ' is-locked' : ''));
  button.type = 'button';
  button.disabled = !unlocked;
  const stateLabel = completed ? currentLanguage === 'ky' ? 'Аяктады' : 'Завершён'
    : unlocked ? currentLanguage === 'ky' ? 'Ачык' : 'Доступен'
      : currentLanguage === 'ky' ? 'Жабык' : 'Закрыт';
  button.setAttribute('aria-label', `${courseLabel('lesson')} ${ordinal === 0 ? '00' : String(ordinal).padStart(2, '0')}: ${localized(lesson.title)}. ${stateLabel}`);
  const index = makeElement('span', 'course-lesson-index', ordinal === 0 ? '00' : String(ordinal).padStart(2, '0'));
  const copy = makeElement('span', 'course-lesson-copy');
  const questionCount = courseLessonQuestions(lesson).length;
  const detail = coursePageText(lesson.pages) + (questionCount ? ` · ${courseQuestionCountText(questionCount)}` : '');
  copy.append(makeElement('strong', 'course-lesson-title', localized(lesson.title)),
    makeElement('span', 'course-lesson-pages', detail));
  const status = makeElement('span', 'course-lesson-status', completed ? '✓' : unlocked ? '→' : '•');
  button.append(index, copy, status);
  if (unlocked) button.addEventListener('click', () => openCourseLesson(lesson.id));
  return button;
}
function completeCourseLesson(id) {
  const lesson = courseLessonById(id);
  if (!lesson || !courseLessonUnlocked(id)) return;
  const progress = readProgress();
  const completed = new Set(progress.courseProgress.completed);
  completed.add(id);
  progress.courseProgress.completed = [...completed];
  progress.courseProgress.completedAt[id] = new Date().toISOString();
  progress.courseProgress.lastLessonId = id;
  progress.courseProgress.lastLessonCompletedAt = new Date().toISOString();
  writeProgress(progress);
  courseViewState.answerRevealed = true;
  showAppTab('Glossary');
  refreshHomeDashboard();
}
function renderCourseLesson(page, lesson) {
  if (!courseLessonUnlocked(lesson.id)) { courseViewState = { screen: 'program', lessonId: null, answerRevealed: false }; renderGlossary(page); return; }
  const ordinal = courseLessonOrdinal(lesson.id);
  const stage = courseStageForLesson(lesson.id);
  const context = lesson.id === 'intro' ? courseLabel('orientation')
    : `${courseLabel('stage')} ${lessonsData.stages.indexOf(stage) + 1} / ${lessonsData.stages.length}`;
  addViewHeading(page, localized(lesson.title), lesson.id === 'intro' ? context : `${courseLabel('lesson')} ${String(ordinal).padStart(2, '0')} / ${coursePathLessons().length} · ${context}`);
  const back = makeElement('button', 'course-back-button', '← ' + courseLabel('back'));
  back.type = 'button';
  back.addEventListener('click', openCourseProgram);
  page.append(back);

  const reading = makeElement('section', 'course-reading-card');
  reading.append(makeElement('p', 'course-reading-pages', coursePageText(lesson.pages)),
    makeElement('p', 'course-reading-copy', localized(lesson.text)));
  page.append(reading);

  const recall = makeElement('section', 'course-recall-card');
  const recallData = lesson.recall[currentLanguage] || lesson.recall.ru;
  recall.append(makeElement('p', 'section-eyebrow', courseLabel('recall')),
    makeElement('h2', 'course-recall-question', recallData.prompt));
  const answer = makeElement('p', 'course-recall-answer', recallData.answer);
  answer.hidden = !courseViewState.answerRevealed;
  const reveal = makeElement('button', 'app-secondary-action course-reveal-answer', courseLabel(courseViewState.answerRevealed ? 'hideAnswer' : 'showAnswer'));
  reveal.type = 'button';
  reveal.setAttribute('aria-expanded', String(courseViewState.answerRevealed));
  reveal.addEventListener('click', () => {
    courseViewState.answerRevealed = !courseViewState.answerRevealed;
    showAppTab('Glossary');
  });
  recall.append(answer, reveal);
  page.append(recall);

  const actions = makeElement('div', 'course-lesson-actions');
  const completed = completedCourseLessons().has(lesson.id);
  const quizCount = courseQuizRound(lesson).length;
  const quizAction = makeElement('button', 'app-primary-action course-practice-action', `${courseLabel('miniQuiz')} · ${courseQuestionCountText(quizCount)}`);
  quizAction.type = 'button';
  quizAction.addEventListener('click', () => startQuiz(`lesson:${lesson.id}`, true));
  if (completed) {
    actions.append(makeElement('p', 'course-completed-status', '✓ ' + courseLabel('lessonCompleted')));
    actions.append(quizAction);
    const next = nextCourseLesson();
    const nextButton = makeElement('button', 'app-primary-action course-next-action', next ? courseLabel('next') : courseLabel('reviewCourse'));
    nextButton.type = 'button';
    nextButton.addEventListener('click', () => next ? openCourseLesson(next.id) : openCourseProgram());
    actions.append(nextButton);
  } else {
    const lastResult = readProgress().courseProgress.quizResults[lesson.id];
    const required = quizPassThreshold(quizCount);
    const requirement = currentLanguage === 'ky'
      ? `Өтүү үчүн ${required} / ${quizCount} суроого туура жооп бер.`
      : `Для зачёта правильно ответь минимум на ${required} ${russianPlural(required, 'вопрос', 'вопроса', 'вопросов')} из ${quizCount}.`;
    const hintText = lastResult && !lastResult.passed
      ? `${courseLabel('miniQuizFailed')}: ${lastResult.score} / ${lastResult.total}. ${requirement} ${courseLabel('testRetry')}.`
      : currentLanguage === 'ky'
        ? `${requirement} Тестти каалаган учурда жаап, кийин улантсаң болот.`
        : `${requirement} Викторину можно закрыть в любой момент и продолжить позже.`;
    actions.append(makeElement('p', 'course-completion-hint', hintText), quizAction);
  }
  page.append(actions);
}
function renderQuestionLibrary(page) {
  const controls = makeElement('div', 'library-controls');
  const search = makeElement('input', 'app-search');
  search.type = 'search';
  search.id = 'questionSearch';
  search.placeholder = tr('Найти вопрос или ответ');
  search.autocomplete = 'off';
  search.setAttribute('aria-label', tr('Поиск по вопросам и ответам'));
  const filters = makeElement('div', 'library-filters');
  const allButton = makeElement('button', 'library-filter is-active', 'Все вопросы');
  const savedButton = makeElement('button', 'library-filter', 'Закладки');
  allButton.type = savedButton.type = 'button';
  filters.append(allButton, savedButton);
  controls.append(search, filters);
  const count = makeElement('p', 'app-view-count');
  const list = makeElement('div', 'app-question-list');
  page.append(controls, count, list);
  let savedOnly = false;
  const renderList = () => {
    const query = search.value.trim().toLocaleLowerCase();
    const bookmarks = readProgress().bookmarks;
    const matches = questionBank.filter(item =>
      (!savedOnly || bookmarks.includes(item.question)) &&
      (!query || (item.question + ' ' + item.answer).toLocaleLowerCase().includes(query)));
    count.textContent = matches.length + ' ' + questionWord(matches.length);
    list.replaceChildren();
    if (!matches.length) {
      list.append(makeElement('p', 'app-empty-state', savedOnly ? 'Закладок пока нет. Нажми ☆ у вопроса, чтобы сохранить его для изучения.' : 'По этому запросу ничего не найдено.'));
      return;
    }
    for (const item of matches) {
      const entry = makeElement('article', 'app-question-entry');
      const head = makeElement('div', 'question-entry-head');
      const toggle = makeElement('button', 'question-toggle', item.question);
      toggle.type = 'button';
      toggle.setAttribute('aria-expanded', 'false');
      const answer = makeElement('div', 'app-question-answer', item.answer);
      answer.hidden = true;
      toggle.addEventListener('click', () => {
        answer.hidden = !answer.hidden;
        toggle.setAttribute('aria-expanded', String(!answer.hidden));
      });
      const bookmark = makeElement('button', 'bookmark-toggle', readProgress().bookmarks.includes(item.question) ? '★' : '☆');
      bookmark.type = 'button';
      const saved = readProgress().bookmarks.includes(item.question);
      bookmark.setAttribute('aria-pressed', String(saved));
      bookmark.setAttribute('aria-label', tr(saved ? 'Убрать из закладок' : 'Добавить в закладки'));
      bookmark.addEventListener('click', () => {
        toggleBookmark(item.question, bookmark);
        if (savedOnly && !readProgress().bookmarks.includes(item.question)) renderList();
      });
      head.append(toggle, bookmark);
      entry.append(head, answer);
      list.append(entry);
    }
  };
  allButton.addEventListener('click', () => {
    savedOnly = false;
    allButton.classList.add('is-active');
    savedButton.classList.remove('is-active');
    renderList();
  });
  savedButton.addEventListener('click', () => {
    savedOnly = true;
    savedButton.classList.add('is-active');
    allButton.classList.remove('is-active');
    renderList();
  });
  search.addEventListener('input', renderList);
  renderList();
}
function addStatCard(parent, label, value, note = '') {
  const card = makeElement('article', 'app-stat-card');
  card.append(makeElement('span', 'app-stat-label', label), makeElement('strong', 'app-stat-value', String(value)));
  if (note) card.append(makeElement('span', 'app-stat-note', note));
  parent.append(card);
}
function renderAchievements(page, progress) {
  const attempts = Array.isArray(progress.attempts) ? progress.attempts : [];
  const seen = Object.values(progress.questionProgress).filter(record => record.seen).length;
  const learned = masteryCount(progress);
  const definitions = [
    ['first-round', 'Первое занятие', 'Заверши свой первый раунд.', (Number(progress.rounds) || 0) >= 1],
    ['ten-questions', 'Первые десять', 'Ответь на десять разных вопросов.', seen >= 10],
    ['steady-week', 'Ритм учёбы', 'Выполняй дневную цель три дня подряд.', bestStreak(progress) >= 3],
    ['sharp-memory', 'Точная память', 'Получи 80% или выше хотя бы в одном раунде.', attempts.some(item => Number(item.percent) >= 80)],
    ['mastered', 'Уверенное знание', 'Усвой десять вопросов: трижды ответь верно с интервалами.', learned >= 10],
    ['collector', 'Вся база', 'Ответь на каждый вопрос из библиотеки.', questionBank.length > 0 && unseenQuestions(progress).length === 0],
    ['bookmarks', 'Личная подборка', 'Сохрани десять вопросов в закладки.', progress.bookmarks.length >= 10],
  ];
  const unlocked = definitions.filter(item => item[3]).length;
  const intro = makeElement('section', 'achievement-overview');
  intro.append(makeElement('p', 'section-eyebrow', 'ТВОИ ВЕХИ'),
    makeElement('h2', 'section-title', 'Учёба складывается из маленьких побед'),
    makeElement('p', 'app-view-description', unlocked + ' из ' + definitions.length + ' достижений открыто'));
  const list = makeElement('div', 'achievement-grid');
  for (const [id, title, detail, earned] of definitions) {
    const badge = makeElement('article', 'achievement-card' + (earned ? ' is-earned' : ''));
    badge.dataset.achievement = id;
    badge.append(makeElement('span', 'achievement-mark', earned ? '✓' : '·'),
      makeElement('strong', 'achievement-title', title),
      makeElement('span', 'achievement-detail', detail),
      makeElement('span', 'achievement-state', earned ? 'Открыто' : 'Впереди'));
    list.append(badge);
  }
  page.append(intro, list);
  const historyTitle = makeElement('h2', 'section-title history-title', 'Последние результаты');
  page.append(historyTitle);
  if (!attempts.length) {
    page.append(makeElement('p', 'app-empty-state', 'Здесь появится история завершённых занятий.'));
    const action = makeElement('button', 'app-primary-action', 'Начать занятие');
    action.type = 'button';
    action.addEventListener('click', () => startQuiz('daily', true));
    page.append(action);
    return;
  }
  const history = makeElement('ol', 'app-attempt-list');
  attempts.slice(0, 10).forEach((attempt, index) => {
    const row = makeElement('li', 'app-attempt');
    const date = attempt.completedAt ? new Date(attempt.completedAt) : null;
    const dateLabel = date && !Number.isNaN(date.valueOf()) ? formatShortDate(date) : tr('Дата не указана');
    const mode = attempt.mode?.startsWith('lesson:') ? displayQuizMode(attempt.mode) : tr(MODE_LABELS[attempt.mode] || 'Занятие');
    row.append(makeElement('span', 'app-attempt-rank', String(index + 1).padStart(2, '0')),
      makeElement('span', 'app-attempt-date', dateLabel + ' · ' + mode),
      makeElement('strong', 'app-attempt-score', attempt.score + ' / ' + attempt.total + ' · ' + attempt.percent + '%'));
    history.append(row);
  });
  page.append(history);
}
function renderStatistics(page, progress) {
  const activity = progress.dailyActivity || {};
  const seen = questionBankSeenCount(progress);
  const learned = masteryCount(progress);
  const due = reviewQuestions(progress).length;
  const newCount = unseenQuestions(progress).length;
  const total = Number(progress.total) || 0;
  const correct = Number(progress.correct) || 0;
  const accuracy = total ? Math.round(correct / total * 100) : 0;
  addViewHeading(page, 'Статистика', 'Измеримый прогресс по ответам, повторам и дневной цели.');
  const summary = makeElement('div', 'app-stats-grid');
  addStatCard(summary, 'Вопросов пройдено', seen, 'из ' + questionBank.length);
  addStatCard(summary, 'Усвоено', learned, 'верно с интервалами');
  addStatCard(summary, 'Точность', accuracy + '%', correct + ' верных ответов');
  addStatCard(summary, 'Серия дней', completedStreak(progress), 'лучший результат — ' + bestStreak(progress));
  page.append(summary);
  addSectionHeading(page, 'ПОСЛЕДНИЕ 7 ДНЕЙ', 'Ритм занятий', 'Количество вопросов, на которые ты ответил за день.');
  const chart = makeElement('div', 'activity-chart');
  chart.setAttribute('role', 'img');
  chart.setAttribute('aria-label', tr('Количество ответов за последние семь дней'));
  const bars = makeElement('div', 'activity-bars');
  const days = [];
  for (let offset = 6; offset >= 0; offset--) {
    const date = new Date();
    date.setDate(date.getDate() - offset);
    days.push({ key: dayKey(date), date });
  }
  const max = Math.max(1, ...days.map(item => Number(activity[item.key]?.answered) || 0));
  for (const item of days) {
    const count = Number(activity[item.key]?.answered) || 0;
    const column = makeElement('div', 'activity-day');
    const value = makeElement('span', 'activity-value', String(count));
    const bar = makeElement('div', 'activity-track');
    const fill = makeElement('span', 'activity-fill');
    fill.style.height = Math.max(count ? 8 : 0, count / max * 100) + '%';
    bar.append(fill);
    const label = makeElement('span', 'activity-label', formatShortWeekday(item.date));
    column.append(value, bar, label);
    bars.append(column);
  }
  chart.append(bars);
  page.append(chart);
  addSectionHeading(page, 'КУРС ПО УРОВНЯМ', courseLabel('stageMastery'), courseLabel('progressChart'));
  if (!lessonsReady) {
    page.append(makeElement('p', 'app-empty-state', courseLabel(lessonsError ? 'unavailable' : 'loading')));
  } else {
    const completedLessons = completedCourseLessons(progress);
    const stageChart = makeElement('div', 'mastery-stage-chart');
    stageChart.setAttribute('role', 'img');
    stageChart.setAttribute('aria-label', courseLabel('progressChart'));
    const tableWrap = makeElement('div', 'mastery-table-wrap');
    const table = document.createElement('table');
    table.className = 'mastery-table';
    const head = document.createElement('thead');
    const headerRow = document.createElement('tr');
    [courseLabel('topic'), courseLabel('lessonsPassed'), courseLabel('mastery'), courseLabel('bestTest')].forEach(label => {
      const cell = document.createElement('th');
      cell.scope = 'col';
      cell.textContent = label;
      headerRow.append(cell);
    });
    head.append(headerRow);
    const body = document.createElement('tbody');
    let courseLessonsThroughStage = 0;
    const tests = courseTestDefinitions();
    lessonsData.stages.forEach((stage, index) => {
      const done = stage.lessons.filter(lesson => completedLessons.has(lesson.id)).length;
      const percent = Math.round(done / stage.lessons.length * 100);
      courseLessonsThroughStage += stage.lessons.length;
      const testDefinition = tests.filter(item => item.lessonCount <= courseLessonsThroughStage).at(-1);
      const test = testDefinition ? progress.testResults[testDefinition.id] : null;
      const chartRow = makeElement('div', 'mastery-stage-row');
      chartRow.style.setProperty('--stage-accent', STAGE_ACCENTS[index % STAGE_ACCENTS.length]);
      chartRow.append(makeElement('span', 'mastery-stage-name', `${String(index + 1).padStart(2, '0')} · ${localized(stage.title)}`));
      const chartTrack = makeElement('span', 'mastery-stage-track');
      const chartFill = makeElement('span', 'mastery-stage-fill');
      chartFill.style.width = `${percent}%`;
      chartTrack.append(chartFill);
      chartRow.append(chartTrack, makeElement('span', 'mastery-stage-count', `${done} / ${stage.lessons.length}`));
      stageChart.append(chartRow);

      const row = document.createElement('tr');
      const topic = makeElement('td', 'mastery-topic', localized(stage.title));
      const lessonCount = document.createElement('td');
      lessonCount.textContent = `${done} / ${stage.lessons.length}`;
      const masteryCell = document.createElement('td');
      const meter = makeElement('div', 'mastery-meter');
      meter.setAttribute('role', 'img');
      meter.setAttribute('aria-label', `${courseLabel('mastery')}: ${percent}%`);
      const meterTrack = makeElement('span', 'mastery-meter-track');
      const meterFill = makeElement('span', 'mastery-meter-fill');
      meterFill.style.width = `${percent}%`;
      meterTrack.append(meterFill);
      meter.append(meterTrack, makeElement('span', 'mastery-meter-value', `${percent}%`));
      masteryCell.append(meter);
      const testCell = document.createElement('td');
      testCell.textContent = test ? `${test.bestPercent ?? Math.round(test.score / test.total * 100)}% · ${test.passed ? courseLabel('passed') : courseLabel('testFailedTitle')}` : courseLabel('noAttempts');
      row.append(topic, lessonCount, masteryCell, testCell);
      body.append(row);
    });
    table.append(head, body);
    tableWrap.append(table);
    page.append(stageChart, tableWrap);
  }
  addSectionHeading(page, 'СОСТОЯНИЕ БАЗЫ', 'Что учить дальше');
  const next = makeElement('div', 'learning-queue');
  [['Новые вопросы', newCount], ['На повторение', due], ['В процессе усвоения', Math.max(0, seen - learned)], ['Завершённые занятия', Number(progress.rounds) || 0]].forEach(([label, value]) => {
    const row = makeElement('div', 'learning-queue-row');
    row.append(makeElement('span', '', label), makeElement('strong', '', String(value)));
    next.append(row);
  });
  page.append(next);
}
function exportProgress() {
  const payload = { format: 'manas-quiz-progress', version: 1, exportedAt: new Date().toISOString(), progress: readProgress() };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'manas-quiz-progress.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
function refreshUserIdentity() {
  const profile = readUserProfile();
  const title = document.querySelector('#scene-host .home-title');
  if (title) title.textContent = tr('Привет, ') + (profile.name || 'Асман');
  const avatar = document.querySelector('#scene-host .home-profile-button img');
  if (avatar) avatar.src = profile.avatarDataUrl || './assets/icon.png';
}
function openAvatarCrop(file) {
  if (!file) return;
  if (file.size > 15 * 1024 * 1024) { showToast('Изображение слишком большое. Выбери файл до 15 МБ.'); return; }
  if (!file.type.startsWith('image/') || file.type === 'image/svg+xml') { showToast('Не удалось открыть изображение. Выбери другой файл.'); return; }
  const objectUrl = URL.createObjectURL(file);
  const image = new Image();
  image.onload = () => {
    URL.revokeObjectURL(objectUrl);
    if (!image.naturalWidth || !image.naturalHeight) { showToast('Не удалось открыть изображение. Выбери другой файл.'); return; }

    const previousFocus = document.querySelector('.profile-avatar-column .app-secondary-action') || document.activeElement;
    const backdrop = makeElement('div', 'avatar-crop-backdrop');
    const dialog = document.createElement('section');
    dialog.className = 'avatar-crop-dialog';
    dialog.setAttribute('role', 'dialog');
    dialog.setAttribute('aria-modal', 'true');
    dialog.setAttribute('aria-labelledby', 'avatarCropTitle');
    const heading = makeElement('div', 'avatar-crop-heading');
    const title = makeElement('h2', '', 'Обрезка аватара');
    title.id = 'avatarCropTitle';
    const closeButton = makeElement('button', 'avatar-crop-close', '×');
    closeButton.type = 'button';
    closeButton.setAttribute('aria-label', tr('Закрыть обрезку'));
    heading.append(title, closeButton);
    const canvas = document.createElement('canvas');
    canvas.className = 'avatar-crop-canvas';
    canvas.width = 512;
    canvas.height = 512;
    canvas.tabIndex = 0;
    canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label', tr('Перетащи изображение, чтобы выбрать область.'));
    const hint = makeElement('p', 'avatar-crop-hint', 'Перетащи изображение, чтобы выбрать область.');
    const zoomLabel = document.createElement('label');
    zoomLabel.className = 'avatar-crop-zoom-label';
    zoomLabel.htmlFor = 'avatarCropZoom';
    zoomLabel.textContent = tr('Масштаб');
    const zoom = document.createElement('input');
    zoom.type = 'range';
    zoom.id = 'avatarCropZoom';
    zoom.className = 'avatar-crop-zoom';
    zoom.min = '1';
    zoom.max = '3';
    zoom.step = '0.01';
    zoom.value = '1';
    zoom.setAttribute('aria-label', tr('Масштаб'));
    const actions = makeElement('div', 'avatar-crop-actions');
    const cancel = makeElement('button', 'app-secondary-action avatar-crop-cancel', 'Отменить');
    cancel.type = 'button';
    const confirm = makeElement('button', 'app-primary-action avatar-crop-confirm', 'Сохранить аватар');
    confirm.type = 'button';
    actions.append(cancel, confirm);
    dialog.append(heading, canvas, hint, zoomLabel, zoom, actions);
    backdrop.append(dialog);
    document.body.append(backdrop);
    document.body.classList.add('has-avatar-modal');

    const context = canvas.getContext('2d');
    const size = canvas.width;
    let scaleFactor = 1;
    let offsetX = 0;
    let offsetY = 0;
    let activePointer = null;
    let closed = false;
    function clamp(value, min, max) { return Math.min(max, Math.max(min, value)); }
    function drawCrop() {
      const scale = Math.max(size / image.naturalWidth, size / image.naturalHeight) * scaleFactor;
      const drawWidth = image.naturalWidth * scale;
      const drawHeight = image.naturalHeight * scale;
      const maxX = Math.max(0, (drawWidth - size) / 2);
      const maxY = Math.max(0, (drawHeight - size) / 2);
      offsetX = clamp(offsetX, -maxX, maxX);
      offsetY = clamp(offsetY, -maxY, maxY);
      context.clearRect(0, 0, size, size);
      context.imageSmoothingEnabled = true;
      context.imageSmoothingQuality = 'high';
      context.drawImage(image, (size - drawWidth) / 2 + offsetX, (size - drawHeight) / 2 + offsetY, drawWidth, drawHeight);
    }
    function closeCrop() {
      if (closed) return;
      closed = true;
      backdrop.removeEventListener('keydown', onDialogKeydown);
      backdrop.remove();
      document.body.classList.remove('has-avatar-modal');
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) previousFocus.focus({ preventScroll: true });
    }
    function onDialogKeydown(event) {
      if (event.key === 'Escape') { event.preventDefault(); closeCrop(); return; }
      if (event.key === 'Tab') {
        const focusable = [...dialog.querySelectorAll('button:not(:disabled),input:not(:disabled),canvas[tabindex]')];
        const first = focusable[0], last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    }
    canvas.addEventListener('pointerdown', event => {
      event.preventDefault();
      activePointer = { id: event.pointerId, x: event.clientX, y: event.clientY };
      canvas.classList.add('is-dragging');
      canvas.setPointerCapture(event.pointerId);
    });
    canvas.addEventListener('pointermove', event => {
      if (!activePointer || activePointer.id !== event.pointerId) return;
      const rect = canvas.getBoundingClientRect();
      const ratioX = size / Math.max(1, rect.width);
      const ratioY = size / Math.max(1, rect.height);
      offsetX += (event.clientX - activePointer.x) * ratioX;
      offsetY += (event.clientY - activePointer.y) * ratioY;
      activePointer.x = event.clientX;
      activePointer.y = event.clientY;
      drawCrop();
    });
    const endPointer = event => {
      if (activePointer?.id !== event.pointerId) return;
      activePointer = null;
      canvas.classList.remove('is-dragging');
    };
    canvas.addEventListener('pointerup', endPointer);
    canvas.addEventListener('pointercancel', endPointer);
    canvas.addEventListener('keydown', event => {
      const step = event.shiftKey ? 20 : 5;
      if (event.key === 'ArrowLeft') offsetX -= step;
      else if (event.key === 'ArrowRight') offsetX += step;
      else if (event.key === 'ArrowUp') offsetY -= step;
      else if (event.key === 'ArrowDown') offsetY += step;
      else return;
      event.preventDefault();
      drawCrop();
    });
    zoom.addEventListener('input', () => { scaleFactor = Number(zoom.value); drawCrop(); });
    closeButton.addEventListener('click', closeCrop);
    cancel.addEventListener('click', closeCrop);
    backdrop.addEventListener('click', event => { if (event.target === backdrop) closeCrop(); });
    confirm.addEventListener('click', async () => {
      confirm.disabled = true;
      try {
        const editingName = !document.querySelector('.profile-edit-form')?.hidden;
        const nameDraft = document.querySelector('#profileDisplayName')?.value;
        const blob = await new Promise((resolve, reject) => {
          canvas.toBlob(value => value ? resolve(value) : reject(new Error('Avatar encoding failed')), 'image/jpeg', .9);
        });
        const avatarDataUrl = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.onerror = () => reject(new Error('Avatar read failed'));
          reader.readAsDataURL(blob);
        });
        if (!saveUserProfile({ ...readUserProfile(), avatarDataUrl })) throw new Error('Avatar storage failed');
        closeCrop();
        refreshUserIdentity();
        showAppTab('Profile');
        restoreProfileNameEditor(editingName, nameDraft);
        showToast('Аватар обновлён.');
      } catch {
        confirm.disabled = false;
        showToast('Не удалось сохранить аватар. Освободи место в хранилище браузера и попробуй ещё раз.');
      }
    });
    backdrop.addEventListener('keydown', onDialogKeydown);
    drawCrop();
    document.querySelector('.avatar-crop-close')?.focus({ preventScroll: true });
  };
  image.onerror = () => { URL.revokeObjectURL(objectUrl); showToast('Не удалось открыть изображение. Выбери другой файл.'); };
  image.src = objectUrl;
}
function renderProfileEditor(page) {
  const profile = readUserProfile();
  const card = makeElement('section', 'app-profile-card profile-editor-card');
  card.append(makeElement('p', 'section-eyebrow', 'УЧАСТНИК'));
  const layout = makeElement('div', 'profile-editor-layout');
  const avatarColumn = makeElement('div', 'profile-avatar-column');
  const avatar = document.createElement('img');
  avatar.className = 'profile-avatar-image';
  avatar.src = profile.avatarDataUrl || './assets/icon.png';
  avatar.alt = '';
  const avatarInput = document.createElement('input');
  avatarInput.type = 'file';
  avatarInput.accept = 'image/*';
  avatarInput.hidden = true;
  avatarInput.addEventListener('change', () => {
    const file = avatarInput.files?.[0];
    avatarInput.value = '';
    if (file) openAvatarCrop(file);
  });
  const chooseAvatar = makeElement('button', 'app-secondary-action', profile.avatarDataUrl ? 'Изменить аватар' : 'Выбрать изображение');
  chooseAvatar.type = 'button';
  chooseAvatar.addEventListener('click', () => avatarInput.click());
  avatarColumn.append(avatar, chooseAvatar, avatarInput);
  if (profile.avatarDataUrl) {
    const removeAvatar = makeElement('button', 'profile-remove-avatar', 'Удалить аватар');
    removeAvatar.type = 'button';
    removeAvatar.addEventListener('click', () => {
      const editingName = !document.querySelector('.profile-edit-form')?.hidden;
      const nameDraft = document.querySelector('#profileDisplayName')?.value;
      if (!saveUserProfile({ ...readUserProfile(), avatarDataUrl: '' })) { showToast('Не удалось удалить аватар.'); return; }
      refreshUserIdentity();
      showAppTab('Profile');
      restoreProfileNameEditor(editingName, nameDraft);
      showToast('Аватар удалён.');
    });
    avatarColumn.append(removeAvatar);
  }
  const nameColumn = makeElement('div', 'profile-name-column');
  const nameView = makeElement('div', 'profile-name-view');
  const nameLabel = makeElement('span', 'profile-name-label', 'Имя профиля');
  const nameValue = makeElement('strong', 'profile-name-value', profile.name || 'Асман');
  nameView.append(nameLabel, nameValue);
  const editName = makeElement('button', 'app-secondary-action profile-edit-name', 'Изменить имя');
  editName.type = 'button';
  const form = document.createElement('form');
  form.className = 'profile-edit-form';
  form.hidden = true;
  const label = makeElement('label', 'profile-name-label', 'Имя');
  label.htmlFor = 'profileDisplayName';
  const nameInput = document.createElement('input');
  nameInput.className = 'profile-name-input';
  nameInput.id = 'profileDisplayName';
  nameInput.name = 'name';
  nameInput.type = 'text';
  nameInput.maxLength = 24;
  nameInput.autocomplete = 'given-name';
  nameInput.required = true;
  nameInput.value = profile.name;
  nameInput.placeholder = tr('Например, Асман');
  const saveName = makeElement('button', 'app-primary-action profile-save-name', 'Сохранить имя');
  saveName.type = 'submit';
  const cancelName = makeElement('button', 'app-secondary-action profile-cancel-name', 'Отменить');
  cancelName.type = 'button';
  const nameActions = makeElement('div', 'profile-name-actions');
  nameActions.append(saveName, cancelName);
  form.append(label, nameInput, nameActions);
  editName.addEventListener('click', () => {
    nameView.hidden = true;
    editName.hidden = true;
    form.hidden = false;
    nameInput.value = readUserProfile().name || 'Асман';
    nameInput.focus({ preventScroll: true });
  });
  cancelName.addEventListener('click', () => {
    nameInput.value = readUserProfile().name || 'Асман';
    form.hidden = true;
    nameView.hidden = false;
    editName.hidden = false;
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const name = nameInput.value.trim().replace(/\s+/g, ' ').slice(0, 24);
    if (!name) { nameInput.focus(); showToast('Имя не может быть пустым.'); return; }
    if (!saveDisplayName(name)) { showToast('Не удалось сохранить имя.'); return; }
    refreshUserIdentity();
    showAppTab('Profile');
    showToast('Имя обновлено.');
  });
  nameColumn.append(nameView, editName, form);
  layout.append(avatarColumn, nameColumn);
  card.append(layout, makeElement('p', 'profile-storage-note', 'Аватар обрезается до квадрата 1:1. Имя и фото хранятся только в этом браузере.'));
  page.append(card);
}
function restoreProfileNameEditor(editing, draft) {
  if (!editing) return;
  const form = document.querySelector('.profile-edit-form');
  const view = document.querySelector('.profile-name-view');
  const editButton = document.querySelector('.profile-edit-name');
  const input = document.querySelector('#profileDisplayName');
  if (!form || !view || !editButton || !input) return;
  form.hidden = false;
  view.hidden = true;
  editButton.hidden = true;
  if (draft !== undefined) input.value = draft;
}
function renderProfile(page, progress) {
  addViewHeading(page, 'Профиль', 'Настройки обучения и перенос локального прогресса.');
  renderProfileEditor(page);
  addSectionHeading(page, 'РИТМ', 'Дневная цель', 'Сколько вопросов включать в адаптивное занятие.');
  const goals = makeElement('div', 'goal-options');
  for (const value of [5, 10, 15]) {
    const button = makeElement('button', 'goal-option' + (Number(progress.dailyGoal) === value ? ' is-selected' : ''), value + ' вопросов');
    button.type = 'button';
    button.setAttribute('aria-pressed', String(Number(progress.dailyGoal) === value));
    button.addEventListener('click', () => {
      const latest = readProgress();
      latest.dailyGoal = value;
      writeProgress(latest);
      showAppTab('Profile');
    });
    goals.append(button);
  }
  page.append(goals);
  addSectionHeading(page, 'ДАННЫЕ', 'Резервная копия');
  const backup = makeElement('section', 'backup-panel');
  backup.append(makeElement('p', '', 'Файл содержит ответы, интервалы повторения, закладки и результаты. Он не отправляется на сервер.'));
  const actions = makeElement('div', 'backup-actions');
  const exportButton = makeElement('button', 'app-primary-action', 'Скачать копию');
  exportButton.type = 'button';
  exportButton.addEventListener('click', exportProgress);
  const importLabel = makeElement('label', 'app-secondary-action', 'Восстановить из файла');
  const importInput = document.createElement('input');
  importInput.type = 'file';
  importInput.accept = 'application/json,.json';
  importInput.className = 'backup-file-input';
  importInput.addEventListener('change', async () => {
    const file = importInput.files?.[0];
    if (!file) return;
    try {
      const payload = JSON.parse(await file.text());
      const candidate = payload.format === 'manas-quiz-progress' ? payload.progress : null;
      if (!candidate || typeof candidate !== 'object' || !candidate.dailyActivity || !candidate.rounds && !candidate.questionProgress) {
        throw new Error('Invalid backup');
      }
      writeProgress(candidate);
      showToast('Прогресс восстановлен.');
      showAppTab('Profile');
    } catch {
      showToast('Не удалось прочитать эту резервную копию.');
    }
    importInput.value = '';
  });
  importLabel.append(importInput);
  actions.append(exportButton, importLabel);
  backup.append(actions);
  page.append(backup);
  const reset = makeElement('button', 'reset-progress-button', 'Сбросить прогресс и начать заново');
  reset.type = 'button';
  reset.addEventListener('click', () => {
    if (!window.confirm(tr('Удалятся прогресс, история, закладки, имя и язык. После перезагрузки снова появится заставка и настройка имени.'))) return;
    try {
      localStorage.removeItem('manas-quiz-progress');
      localStorage.removeItem(USER_KEY);
      localStorage.removeItem(LANGUAGE_KEY);
      localStorage.removeItem(SPLASH_SEEN_KEY);
    } catch { /* Ignore unavailable storage. */ }
    memoryProgress = {};
    window.location.reload();
  });
  page.append(reset);
}
function showAppTab(tab) {
  if (!currentRenderer) return;
  const scroll = currentRenderer.nodeElements.get('VBoxContainer/ScrollContainer');
  if (!scroll) return;
  currentTab = tab;
  let home = scroll.querySelector(':scope > .home-dashboard');
  let page = scroll.querySelector(':scope > .app-tab-view');
  if (tab === 'Home') {
    if (page) page.remove();
    if (!home) renderHomeDashboard();
    else { home.hidden = false; refreshHomeDashboard(home); if (!homeParticleCleanup) mountHomeParticles(home); }
    scroll.scrollTop = 0;
    return;
  }
  homeParticleCleanup?.();
  homeParticleCleanup = null;
  if (home) home.hidden = true;
  if (!page) {
    page = makeElement('main', 'app-tab-view');
    page.tabIndex = -1;
    scroll.append(page);
  }
  page.dataset.tab = tab;
  page.replaceChildren();
  const progress = readProgress();
  const courseScreenCanRender = tab === 'Glossary' && courseViewState.screen !== 'library';
  if (courseScreenCanRender) renderGlossary(page);
  else if (!questionBankReady) {
    addViewHeading(page, 'Загрузка библиотеки', 'Подготавливаем вопросы и сохранённый прогресс.');
    page.append(makeElement('p', 'app-empty-state', questionBankError ? 'Не удалось загрузить базу. Перезагрузи страницу, чтобы повторить попытку.' : 'Загрузка вопросов…'));
  } else if (tab === 'Glossary') renderGlossary(page);
  else if (tab === 'Rating') renderAchievements(page, progress);
  else if (tab === 'Statistic') renderStatistics(page, progress);
  else if (tab === 'Profile') renderProfile(page, progress);
  scroll.scrollTop = 0;
  page.focus({ preventScroll: true });
}
window.addEventListener('manas-tab-change',(event)=>showAppTab(event.detail));

function showFirstRun(host = document.querySelector('#splash-host'), previousName = '') {
  if (!host) return;
  host.hidden = false;
  host.setAttribute('aria-label', tr('Настройка профиля'));
  host.replaceChildren();

  const screen = makeElement('main', 'first-run-screen');
  const panel = makeElement('section', 'first-run-panel');
  const language = makeElement('div', 'first-run-language');
  const languageHeading = makeElement('div', 'first-run-language-heading');
  const icon = languageIcon();
  icon.classList.add('first-run-language-icon');
  languageHeading.append(icon, makeElement('span', '', tr('Выбери язык')));
  const choices = makeElement('div', 'first-run-language-choices');
  for (const [code, label] of [['ru', 'Русский'], ['ky', 'Кыргызча']]) {
    const button = makeElement('button', 'first-run-language-choice', label);
    button.type = 'button';
    button.setAttribute('aria-pressed', String(currentLanguage === code));
    if (currentLanguage === code) button.classList.add('is-selected');
    button.addEventListener('click', () => {
      const name = panel.querySelector('#firstRunName')?.value || previousName;
      setLanguage(code);
      showFirstRun(host, name);
    });
    choices.append(button);
  }
  language.append(languageHeading, choices);

  const title = makeElement('h1', 'first-run-title', tr('Добро пожаловать'));
  const prompt = makeElement('p', 'first-run-prompt', tr('Как тебя зовут?'));
  const form = document.createElement('form');
  form.className = 'first-run-form';
  const label = makeElement('label', 'first-run-label', tr('Твоё имя'));
  label.htmlFor = 'firstRunName';
  const input = document.createElement('input');
  input.className = 'first-run-input';
  input.id = 'firstRunName';
  input.name = 'name';
  input.type = 'text';
  input.autocomplete = 'given-name';
  input.maxLength = 24;
  input.required = true;
  input.value = previousName;
  input.placeholder = tr('Например, Асман');
  const note = makeElement('p', 'first-run-note', tr('Имя сохраняется только в этом браузере.'));
  const submit = makeElement('button', 'first-run-submit', tr('Продолжить'));
  submit.type = 'submit';
  form.append(label, input, note, submit);
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const name = input.value.trim().replace(/\s+/g, ' ').slice(0, 24);
    if (!name) { input.focus(); return; }
    submit.disabled = true;
    saveDisplayName(name);
    host.hidden = true;
    host.replaceChildren();
    host.removeAttribute('aria-label');
    await loadScene('./scenes/main-menu.json', './styles/panel-bg-style.json');
    updateHomeProgress();
  });

  panel.append(language, title, prompt, form);
  screen.append(panel);
  host.append(screen);
}

async function loadScene(file, supplementalFile = null, transition = null) {
  const [model, supplemental] = await Promise.all([
    fetch(versionedUrl(file)).then(response=>{if(!response.ok)throw new Error(`${file}: ${response.status}`);return response.json()}),
    supplementalFile ? fetch(versionedUrl(supplementalFile)).then(response=>response.ok?response.json():null) : Promise.resolve(null),
  ]);
  const host=file.includes('splash-screen')?document.querySelector('#splash-host'):document.querySelector('#scene-host');
  const renderer=new GodotSceneRenderer(host,model,supplemental||{});renderer.build();currentRenderer=renderer;
  if(file.includes('main-menu'))renderHomeDashboard();
  let splashTransitioned = false;
  renderer.playAutoplay((animationName)=>{
    const finishedConnection=(model.connections||[]).find(connection=>connection.signal==='animation_finished'&&connection.method==='_on_animation_player_animation_finished');
    if(finishedConnection&&file.includes('splash-screen')&&animationName==='SplashAnimation'&&!splashTransitioned){
      splashTransitioned = true;
      try { localStorage.setItem(SPLASH_SEEN_KEY, '1'); } catch { /* Without storage, show the splash again on the next visit. */ }
      if (!readDisplayName()) showFirstRun(host);
      else {
        host.hidden=true;
        loadScene('./scenes/main-menu.json','./styles/panel-bg-style.json').then(updateHomeProgress);
      }
    }
  });
  return renderer;
}

async function boot() {
  updateLanguageMetadata();
  const questions=loadQuestionBank();
  const course=loadCourseProgram();
  let splashSeen = false;
  try { splashSeen = localStorage.getItem(SPLASH_SEEN_KEY) === '1'; } catch { /* Treat blocked storage as a fresh visit. */ }
  if (!splashSeen) {
    await loadScene('./scenes/splash-screen.json');
  } else if (!readDisplayName()) showFirstRun();
  else {
    document.querySelector('#splash-host').hidden = true;
    await loadScene('./scenes/main-menu.json', './styles/panel-bg-style.json');
  }
  await Promise.all([questions, course]);
  updateHomeProgress();
  if('serviceWorker' in navigator && location.protocol.startsWith('http')){
    navigator.serviceWorker.register('./sw.js').catch(()=>{});
  }
}
async function loadCourseProgram() {
  lessonsReady = false;
  lessonsError = false;
  try {
    const [response, distractorsResponse] = await Promise.all([
      fetch(versionedUrl('./lessons.json')),
      fetch(versionedUrl('./lesson-quiz-distractors.json')),
    ]);
    if (!response.ok) throw new Error(`lessons.json: ${response.status}`);
    if (!distractorsResponse.ok) throw new Error(`lesson-quiz-distractors.json: ${distractorsResponse.status}`);
    const [data, distractors] = await Promise.all([response.json(), distractorsResponse.json()]);
    if (!data?.orientation || !Array.isArray(data.stages) || !data.stages.length || !data.book?.description) throw new Error('Invalid course structure');
    const all = [data.orientation, ...data.stages.flatMap(stage => {
      if (!Array.isArray(stage.lessons) || !stage.lessons.length || !stage.title?.ru || !stage.title?.ky) throw new Error(`Invalid course stage: ${stage.id}`);
      return stage.lessons;
    })];
    const ids = new Set();
    for (const lesson of all) {
      if (!lesson.id || ids.has(lesson.id) || !Array.isArray(lesson.pages) || lesson.pages.length !== 2 ||
          !Number.isInteger(lesson.pages[0]) || !Number.isInteger(lesson.pages[1]) || lesson.pages[0] > lesson.pages[1] ||
          !lesson.title?.ru || !lesson.title?.ky || !lesson.text?.ru || !lesson.text?.ky ||
          !lesson.recall?.ru?.prompt || !lesson.recall?.ru?.answer || !lesson.recall?.ky?.prompt || !lesson.recall?.ky?.answer) {
        throw new Error(`Invalid course lesson: ${lesson.id || 'unknown'}`);
      }
      ids.add(lesson.id);
    }
    for (const lesson of all) {
      for (const language of ['ru', 'ky']) {
        const choices = distractors?.[lesson.id]?.[language];
        const answer = stripSourcePages(lesson.recall[language].answer);
        const cleanChoices = Array.isArray(choices) ? choices.map(stripSourcePages) : [];
        if (cleanChoices.length !== 3 || cleanChoices.some(choice => !choice) || new Set([answer, ...cleanChoices]).size !== 4) {
          throw new Error(`Lesson ${lesson.id} needs three distinct ${language} distractors`);
        }
      }
    }
    for (let i = 1; i < all.length; i++) {
      if (all[i].pages[0] !== all[i - 1].pages[1] + 1) throw new Error(`Course reading ranges do not join at ${all[i].id}`);
    }
    lessonsData = data;
    lessonQuizDistractors = distractors;
    lessonsReady = true;
  } catch (error) {
    lessonsError = true;
    console.error('Course data could not be loaded', error);
  }
  refreshHomeDashboard();
  if (currentRenderer && currentTab === 'Glossary') showAppTab('Glossary');
}
async function loadQuestionBank() {
  questionBankReady=false;questionBankError=false;updateHomeProgress();
  try{
    const [response, distractorsResponse, overridesResponse] = await Promise.all([
      fetch(versionedUrl('./questions.json')),
      fetch(versionedUrl('./question-distractors.json')),
      fetch(versionedUrl('./question-answer-overrides.json')),
    ]);
    if(!response.ok)throw new Error(`questions.json: ${response.status}`);
    if(!distractorsResponse.ok)throw new Error(`question-distractors.json: ${distractorsResponse.status}`);
    if(!overridesResponse.ok)throw new Error(`question-answer-overrides.json: ${overridesResponse.status}`);
    const [data, distractors, overrides] = await Promise.all([response.json(), distractorsResponse.json(), overridesResponse.json()]);
    const questions=Array.isArray(data)?data:[data];
    if(questions.length!==distractors.length)throw new Error('Question and distractor counts do not match');
    questionBank=questions.map((item,index)=>{
      const choices=distractors[index];
      const override=overrides[String(index)]||{};
      const correct=stripSourcePages(override.quiz_answer||override.answer||item.answer);
      const cleanChoices=Array.isArray(choices)?choices.map(stripSourcePages):[];
      if(cleanChoices.length!==3||new Set([correct,...cleanChoices]).size!==4||cleanChoices.includes(correct))throw new Error(`Question ${index+1} must have one answer and three distinct distractors`);
      return {...item, sourcePage: questionSourcePage(item), ...(override.answer?{answer:override.answer}:{}), ...(override.quiz_answer?{quiz_answer:override.quiz_answer}:{}), distractors:choices};
    });
    questionBankReady=true;
  }catch(error){questionBankError=true;console.error('Question data could not be loaded',error);}
  updateHomeProgress();
  if (currentRenderer && currentTab === 'Glossary' && courseViewState.screen !== 'library') showAppTab('Glossary');
}
boot().catch(error=>{console.error(error);document.querySelector('#splash-host').hidden=true;document.querySelector('#scene-host').textContent=tr('Не удалось загрузить сцену Godot.')});
