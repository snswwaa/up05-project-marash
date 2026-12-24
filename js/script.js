/* СНЕГ */
(function(){
  const snow = document.getElementById('snow');
  const count = window.matchMedia('(prefers-reduced-motion:reduce)').matches ? 0 : 36;
  for(let i=0;i<count;i++){
    const f = document.createElement('span');
    f.className='flake';
    f.textContent = '❄︎';
    f.style.left = Math.random()*100+'%';
    f.style.animationDuration = (10+Math.random()*14)+'s';
    f.style.animationDelay = (-Math.random()*18)+'s';
    f.style.fontSize = (18+Math.random()*12)+'px';
    f.style.opacity = (0.25+Math.random()*0.45).toFixed(2);
    snow.appendChild(f);
  }
})();

/* МЕРОПРИЯТИЯ */
const events = [
  {
    "id": 0,
    "title": "Открытие «Горки-Парка»",
    "place": "Парк имени 30-летия ВЛКСМ",
    "time": "16:00",
    "desc": "Пора доставать ледянки! В парке открывают комплекс горок.",
    "type": "ice",
    "img": "image/muzteatr.webp",
    "dateStart": "2026-12-18",
    "dateEnd": "2026-12-18"
  },
  {
    "id": 16,
    "title": "Горки-Парк",
    "place": "Парк имени 30-летия ВЛКСМ",
    "time": "Часы работы уточняйте у парка",
    "desc": "Комплекс горок для зимних прогулок. Даты и часы работы уточняйте у администрации парка: они могут зависеть от погоды.",
    "type": "ice",
    "dateStart": "2026-12-19",
    "dateEnd": "2027-01-31"
  },
  {
    "id": 1,
    "title": "Открытие главной ёлки",
    "place": "Омская крепость, ул. Партизанская, 5а",
    "time": "17:30 — поздравление Деда Мороза · начало программы уточняется",
    "desc": "В Омской крепости выступят ансамбли «Русь», «Иртыш» и «Метелица». В финале — «Включи чудо на максимум!»",
    "type": "town",
    "img": "image/sobornploshad.webp",
    "dateStart": "2026-12-25",
    "dateEnd": "2026-12-25"
  },
  {
    "id": 2,
    "title": "Открытие «Зимнего Любинского»",
    "place": "Любинский проспект",
    "time": "Время уточняется",
    "desc": "Открытие зимнего сезона пешеходных прогулок по Любинскому.",
    "type": "town",
    "img": "image/lubinski.webp",
    "dateStart": "2026-12-25",
    "dateEnd": "2026-12-25"
  },
  {
    "id": 3,
    "title": "Стартуй в Новый год!",
    "place": "Парк «Советский»",
    "time": "12:00–14:00",
    "desc": "Приходите поддержать участников лыжных гонок на призы Деда Мороза.",
    "type": "ice",
    "img": "image/omsk1.webp",
    "dateStart": "2026-12-30",
    "dateEnd": "2026-12-30"
  },
  {
    "id": 4,
    "title": "Новый год в крепости",
    "place": "Омская крепость",
    "time": "31 декабря, 22:00 — 1 января, 02:00",
    "desc": "Встречайте полночь под открытым небом в историческом центре.",
    "type": "town",
    "img": "image/UspenskiSobor.webp",
    "dateStart": "2026-12-31",
    "dateEnd": "2027-01-01"
  },
  {
    "id": 5,
    "title": "Новогодняя ночь в парке",
    "place": "Парк имени 30-летия ВЛКСМ",
    "time": "Время уточняется",
    "desc": "В публикациях указаны разные часы: 23:00–02:00 и 23:30–03:00. Перед выходом сверьтесь с афишей парка.",
    "type": "town",
    "img": "image/sobornploshad.webp",
    "dateStart": "2026-12-31",
    "dateEnd": "2027-01-01"
  },
  {
    "id": 6,
    "title": "Новый год в парке",
    "place": "Парк имени 30-летия ВЛКСМ",
    "time": "С 15:00",
    "desc": "Концерты у ёлки. В календаре отмечены даты, указанные в обоих анонсах. Уточните у администрации парка, когда закончится концерт: в 17:00 или в 18:00. Концерты 10 и 11 января пока не подтверждены.",
    "type": "concert",
    "img": "image/sobornploshad.webp",
    "dateStart": "2027-01-02",
    "dateEnd": "2027-01-09"
  },
  {
    "id": 7,
    "title": "Рождественский полумарафон",
    "place": "Соборная площадь",
    "time": "Открытие в 12:45 · предварительно",
    "desc": "12:00 — открытие стартового городка. Старты: 3 км — 13:00, 21,1 км — 13:10, 10 км — 13:20. Награждение — в 14:30, закрытие трассы — в 16:00.",
    "type": "ice",
    "img": "image/omsk1.webp",
    "dateStart": "2027-01-07",
    "dateEnd": "2027-01-07"
  },
  {
    "id": 8,
    "title": "Рождество Христово в парке",
    "place": "Парк имени 30-летия ВЛКСМ",
    "time": "15:00–17:00 · по раннему анонсу",
    "desc": "Специальная рождественская программа у ёлки. Подробности уточните у администрации парка.",
    "type": "concert",
    "img": "image/sobornploshad.webp",
    "dateStart": "2027-01-07",
    "dateEnd": "2027-01-07"
  },
  {
    "id": 9,
    "title": "Каток «Юность»",
    "place": "ул. Богдана Хмельницкого, 221",
    "dateStart": "2026-12-11",
    "dateEnd": "2027-01-31",
    "time": "Вт–пт: 17:00–22:00 · сб–вс: 14:00–22:00",
    "desc": "Сезон открыт 11 декабря. Понедельник — выходной. Перед поездкой уточните часы работы в праздники.",
    "type": "rink",
    "img": "image/omsk1.webp"
  },
  {
    "id": 10,
    "title": "Каток «Красная звезда»",
    "place": "ул. Масленникова, 142/1",
    "dateStart": "2026-12-19",
    "dateEnd": "2027-01-31",
    "time": "Вт–пт: 18:00–22:00 · выходные и праздники: 15:00–18:00 и 19:00–22:00",
    "desc": "С 19 декабря. Понедельник — выходной. В праздники перед выходом уточните время сеанса.",
    "type": "rink",
    "img": "image/omsk1.webp"
  },
  {
    "id": 11,
    "title": "Каток «Пушистый»",
    "place": "Парк «Вокруг света», Старозагородная Роща, 10/1",
    "dateStart": "2026-12-19",
    "dateEnd": "2026-12-19",
    "time": "18:00",
    "desc": "В парке «Зелёный остров» сыграют в хоккей в валенках и споют у очага.",
    "type": "rink",
    "img": "image/omsk1.webp"
  },
  {
    "id": 12,
    "title": "Ёлочные базары Ленинского округа",
    "place": "ул. Серова, 13",
    "dateStart": "2026-12-16",
    "dateEnd": "2026-12-31",
    "time": "До 31 декабря · часы работы зависят от торговой точки",
    "desc": "К 16 декабря торговля уже началась. Ещё семь адресов: Д. Бедного, 69; Жуковского, 31/3; Сибирский проспект, 7; 6-я Станционная, 2/3 и 31; Гашека, 5/2; Карбышева, 9.",
    "type": "fair",
    "img": "image/omsk1.webp"
  },
  {
    "id": 13,
    "title": "Пешеходный Любинский",
    "place": "ул. Ленина (от площади Победы до ул. Партизанской)",
    "dateStart": "2026-12-30",
    "dateEnd": "2027-01-10",
    "time": "30 декабря, 20:00 — 10 января, 20:00",
    "desc": "Это время действия пешеходной зоны, а не расписание концертов или ярмарки.",
    "type": "town",
    "img": "image/lubinski.webp"
  },
  {
    "id": 14,
    "title": "Ёлочные базары Кировского округа",
    "place": "Бульвар Архитекторов, 7/1 и ещё 9 адресов",
    "dateStart": "2026-12-01",
    "dateEnd": "2026-12-31",
    "time": "Период разрешённой торговли · у каждой точки свой график",
    "desc": "Точки открываются постепенно. Адреса: 12 Декабря, 64; 70 лет Октября, 14/1, 20 и 9; Бетховена, 18; Ватутина, 7в; Комкова, 2; Мельничная, 126а; Степанца, 2.",
    "type": "fair",
    "img": "image/lubinski.webp"
  },
  {
    "id": 15,
    "title": "Ёлочные базары Октябрьского округа",
    "place": "Кирова, 10 и 16/3 · Космический проспект, 14А, 26А, 52 и 17Б · 75-й Гвардейской Бригады, 18 и 1Г · Масленникова, 179",
    "dateStart": "2026-12-01",
    "dateEnd": "2026-12-31",
    "time": "Период разрешённой торговли · у каждой точки свой график",
    "desc": "Точки открываются постепенно. Даты начала продаж у каждого продавца свои.",
    "type": "fair",
    "img": "image/lubinski.webp"
  }
];

// Праздничные события в помещениях; отдельная запись на каждую дату показа.
events.push(...[
  {
    "id": 100,
    "title": "Как Иван, крестьянский сын, Новый год искал",
    "place": "Дворец детского творчества, ул. Красный Путь, 155",
    "desc": "Новогодний мюзикл. 0+. Стоимость билета — от 450 ₽; наличие мест уточняйте в кассе.",
    "time": "19:00",
    "type": "indoor",
    "dateStart": "2026-12-21",
    "dateEnd": "2026-12-21"
  },
  {
    "id": 101,
    "title": "Как новогодняя игрушка искала чудо",
    "place": "ГУГОЛ_BOOM!, просп. Комарова, 6, корп. 1, ТРК «Маяк Молл», 3-й этаж",
    "desc": "Интерактивная праздничная программа для детей. 0+. Стоимость билета — 1900 ₽; наличие мест уточняйте у организаторов.",
    "time": "11:00",
    "type": "indoor",
    "dateStart": "2026-12-22",
    "dateEnd": "2026-12-22"
  },
  {
    "id": 102,
    "title": "Как новогодняя игрушка искала чудо",
    "place": "ГУГОЛ_BOOM!, просп. Комарова, 6, корп. 1, ТРК «Маяк Молл», 3-й этаж",
    "desc": "Интерактивная праздничная программа для детей. 0+. Стоимость билета — 1900 ₽; наличие мест уточняйте у организаторов.",
    "time": "11:00",
    "type": "indoor",
    "dateStart": "2026-12-23",
    "dateEnd": "2026-12-23"
  },
  {
    "id": 103,
    "title": "Как новогодняя игрушка искала чудо",
    "place": "ГУГОЛ_BOOM!, просп. Комарова, 6, корп. 1, ТРК «Маяк Молл», 3-й этаж",
    "desc": "Интерактивная праздничная программа для детей. 0+. Стоимость билета — 1900 ₽; наличие мест уточняйте у организаторов.",
    "time": "11:00",
    "type": "indoor",
    "dateStart": "2026-12-24",
    "dateEnd": "2026-12-24"
  },
  {
    "id": 104,
    "title": "Как новогодняя игрушка искала чудо",
    "place": "ГУГОЛ_BOOM!, просп. Комарова, 6, корп. 1, ТРК «Маяк Молл», 3-й этаж",
    "desc": "Интерактивная праздничная программа для детей. 0+. Стоимость билета — 1900 ₽; наличие мест уточняйте у организаторов.",
    "time": "11:00",
    "type": "indoor",
    "dateStart": "2026-12-25",
    "dateEnd": "2026-12-25"
  },
  {
    "id": 105,
    "title": "Как новогодняя игрушка искала чудо",
    "place": "ГУГОЛ_BOOM!, просп. Комарова, 6, корп. 1, ТРК «Маяк Молл», 3-й этаж",
    "desc": "Интерактивная праздничная программа для детей. 0+. Стоимость билета — 1900 ₽; наличие мест уточняйте у организаторов.",
    "time": "11:00",
    "type": "indoor",
    "dateStart": "2026-12-26",
    "dateEnd": "2026-12-26"
  },
  {
    "id": 106,
    "title": "Как новогодняя игрушка искала чудо",
    "place": "ГУГОЛ_BOOM!, просп. Комарова, 6, корп. 1, ТРК «Маяк Молл», 3-й этаж",
    "desc": "Интерактивная праздничная программа для детей. 0+. Стоимость билета — 1900 ₽; наличие мест уточняйте у организаторов.",
    "time": "11:00",
    "type": "indoor",
    "dateStart": "2026-12-27",
    "dateEnd": "2026-12-27"
  },
  {
    "id": 107,
    "title": "Как новогодняя игрушка искала чудо",
    "place": "ГУГОЛ_BOOM!, просп. Комарова, 6, корп. 1, ТРК «Маяк Молл», 3-й этаж",
    "desc": "Интерактивная праздничная программа для детей. 0+. Стоимость билета — 1900 ₽; наличие мест уточняйте у организаторов.",
    "time": "11:00",
    "type": "indoor",
    "dateStart": "2026-12-28",
    "dateEnd": "2026-12-28"
  },
  {
    "id": 108,
    "title": "Как новогодняя игрушка искала чудо",
    "place": "ГУГОЛ_BOOM!, просп. Комарова, 6, корп. 1, ТРК «Маяк Молл», 3-й этаж",
    "desc": "Интерактивная праздничная программа для детей. 0+. Стоимость билета — 1900 ₽; наличие мест уточняйте у организаторов.",
    "time": "11:00",
    "type": "indoor",
    "dateStart": "2026-12-29",
    "dateEnd": "2026-12-29"
  },
  {
    "id": 109,
    "title": "Как новогодняя игрушка искала чудо",
    "place": "ГУГОЛ_BOOM!, просп. Комарова, 6, корп. 1, ТРК «Маяк Молл», 3-й этаж",
    "desc": "Интерактивная праздничная программа для детей. 0+. Стоимость билета — 1900 ₽; наличие мест уточняйте у организаторов.",
    "time": "11:00",
    "type": "indoor",
    "dateStart": "2026-12-30",
    "dateEnd": "2026-12-30"
  },
  {
    "id": 110,
    "title": "Как новогодняя игрушка искала чудо",
    "place": "ГУГОЛ_BOOM!, просп. Комарова, 6, корп. 1, ТРК «Маяк Молл», 3-й этаж",
    "desc": "Интерактивная праздничная программа для детей. 0+. Стоимость билета — 1900 ₽; наличие мест уточняйте у организаторов.",
    "time": "11:00",
    "type": "indoor",
    "dateStart": "2027-01-02",
    "dateEnd": "2027-01-02"
  },
  {
    "id": 111,
    "title": "Как новогодняя игрушка искала чудо",
    "place": "ГУГОЛ_BOOM!, просп. Комарова, 6, корп. 1, ТРК «Маяк Молл», 3-й этаж",
    "desc": "Интерактивная праздничная программа для детей. 0+. Стоимость билета — 1900 ₽; наличие мест уточняйте у организаторов.",
    "time": "11:00",
    "type": "indoor",
    "dateStart": "2027-01-03",
    "dateEnd": "2027-01-03"
  },
  {
    "id": 112,
    "title": "Как новогодняя игрушка искала чудо",
    "place": "ГУГОЛ_BOOM!, просп. Комарова, 6, корп. 1, ТРК «Маяк Молл», 3-й этаж",
    "desc": "Интерактивная праздничная программа для детей. 0+. Стоимость билета — 1900 ₽; наличие мест уточняйте у организаторов.",
    "time": "11:00",
    "type": "indoor",
    "dateStart": "2027-01-04",
    "dateEnd": "2027-01-04"
  },
  {
    "id": 113,
    "title": "Как новогодняя игрушка искала чудо",
    "place": "ГУГОЛ_BOOM!, просп. Комарова, 6, корп. 1, ТРК «Маяк Молл», 3-й этаж",
    "desc": "Интерактивная праздничная программа для детей. 0+. Стоимость билета — 1900 ₽; наличие мест уточняйте у организаторов.",
    "time": "11:00",
    "type": "indoor",
    "dateStart": "2027-01-05",
    "dateEnd": "2027-01-05"
  },
  {
    "id": 114,
    "title": "Как новогодняя игрушка искала чудо",
    "place": "ГУГОЛ_BOOM!, просп. Комарова, 6, корп. 1, ТРК «Маяк Молл», 3-й этаж",
    "desc": "Интерактивная праздничная программа для детей. 0+. Стоимость билета — 1900 ₽; наличие мест уточняйте у организаторов.",
    "time": "11:00",
    "type": "indoor",
    "dateStart": "2027-01-06",
    "dateEnd": "2027-01-06"
  },
  {
    "id": 115,
    "title": "Кондитерская Деда Мороза",
    "place": "Органный зал филармонии, ул. Партизанская, 4",
    "desc": "Новогодняя музыкальная сказка. 6+. Стоимость билетов — 800–900 ₽; наличие мест уточняйте в кассе.",
    "time": "11:00",
    "type": "indoor",
    "dateStart": "2026-12-22",
    "dateEnd": "2026-12-22"
  },
  {
    "id": 116,
    "title": "Кондитерская Деда Мороза",
    "place": "Органный зал филармонии, ул. Партизанская, 4",
    "desc": "Новогодняя музыкальная сказка. 6+. Стоимость билетов — 800–900 ₽; наличие мест уточняйте в кассе.",
    "time": "11:00 и 14:00",
    "type": "indoor",
    "dateStart": "2026-12-24",
    "dateEnd": "2026-12-24"
  },
  {
    "id": 117,
    "title": "Кондитерская Деда Мороза",
    "place": "Органный зал филармонии, ул. Партизанская, 4",
    "desc": "Новогодняя музыкальная сказка. 6+. Стоимость билетов — 800–900 ₽; наличие мест уточняйте в кассе.",
    "time": "11:00 и 14:00",
    "type": "indoor",
    "dateStart": "2026-12-25",
    "dateEnd": "2026-12-25"
  },
  {
    "id": 118,
    "title": "Кондитерская Деда Мороза",
    "place": "Органный зал филармонии, ул. Партизанская, 4",
    "desc": "Новогодняя музыкальная сказка. 6+. Стоимость билетов — 800–900 ₽; наличие мест уточняйте в кассе.",
    "time": "11:00 и 14:00",
    "type": "indoor",
    "dateStart": "2026-12-26",
    "dateEnd": "2026-12-26"
  },
  {
    "id": 119,
    "title": "Кондитерская Деда Мороза",
    "place": "Органный зал филармонии, ул. Партизанская, 4",
    "desc": "Новогодняя музыкальная сказка. 6+. Стоимость билетов — 800–900 ₽; наличие мест уточняйте в кассе.",
    "time": "11:00 и 14:00",
    "type": "indoor",
    "dateStart": "2026-12-27",
    "dateEnd": "2026-12-27"
  },
  {
    "id": 120,
    "title": "Кондитерская Деда Мороза",
    "place": "Органный зал филармонии, ул. Партизанская, 4",
    "desc": "Новогодняя музыкальная сказка. 6+. Стоимость билетов — 800–900 ₽; наличие мест уточняйте в кассе.",
    "time": "11:00 и 14:00",
    "type": "indoor",
    "dateStart": "2027-01-03",
    "dateEnd": "2027-01-03"
  },
  {
    "id": 121,
    "title": "Кондитерская Деда Мороза",
    "place": "Органный зал филармонии, ул. Партизанская, 4",
    "desc": "Новогодняя музыкальная сказка. 6+. Стоимость билетов — 800–900 ₽; наличие мест уточняйте в кассе.",
    "time": "11:00 и 14:00",
    "type": "indoor",
    "dateStart": "2027-01-04",
    "dateEnd": "2027-01-04"
  },
  {
    "id": 122,
    "title": "Кондитерская Деда Мороза",
    "place": "Органный зал филармонии, ул. Партизанская, 4",
    "desc": "Новогодняя музыкальная сказка. 6+. Стоимость билетов — 800–900 ₽; наличие мест уточняйте в кассе.",
    "time": "11:00 и 14:00",
    "type": "indoor",
    "dateStart": "2027-01-05",
    "dateEnd": "2027-01-05"
  },
  {
    "id": 123,
    "title": "Кондитерская Деда Мороза",
    "place": "Органный зал филармонии, ул. Партизанская, 4",
    "desc": "Новогодняя музыкальная сказка. 6+. Стоимость билетов — 800–900 ₽; наличие мест уточняйте в кассе.",
    "time": "14:00",
    "type": "indoor",
    "dateStart": "2027-01-06",
    "dateEnd": "2027-01-06"
  },
  {
    "id": 124,
    "title": "Щелкунчик",
    "place": "Концертный зал филармонии, ул. Ленина, 27а",
    "desc": "Новогодний мюзикл. 6+. Стоимость билетов — 450–900 ₽; наличие мест уточняйте в кассе.",
    "time": "17:00",
    "type": "indoor",
    "dateStart": "2026-12-25",
    "dateEnd": "2026-12-25"
  },
  {
    "id": 125,
    "title": "Щелкунчик",
    "place": "Концертный зал филармонии, ул. Ленина, 27а",
    "desc": "Новогодний мюзикл. 6+. Стоимость билетов — 450–900 ₽; наличие мест уточняйте в кассе.",
    "time": "11:00, 14:00 и 17:00",
    "type": "indoor",
    "dateStart": "2026-12-26",
    "dateEnd": "2026-12-26"
  },
  {
    "id": 126,
    "title": "Щелкунчик",
    "place": "Концертный зал филармонии, ул. Ленина, 27а",
    "desc": "Новогодний мюзикл. 6+. Стоимость билетов — 450–900 ₽; наличие мест уточняйте в кассе.",
    "time": "11:00 и 14:00",
    "type": "indoor",
    "dateStart": "2026-12-27",
    "dateEnd": "2026-12-27"
  },
  {
    "id": 127,
    "title": "Щелкунчик",
    "place": "Концертный зал филармонии, ул. Ленина, 27а",
    "desc": "Новогодний мюзикл. 6+. Стоимость билетов — 450–900 ₽; наличие мест уточняйте в кассе.",
    "time": "14:00 и 17:00",
    "type": "indoor",
    "dateStart": "2027-01-03",
    "dateEnd": "2027-01-03"
  },
  {
    "id": 128,
    "title": "Щелкунчик",
    "place": "Концертный зал филармонии, ул. Ленина, 27а",
    "desc": "Новогодний мюзикл. 6+. Стоимость билетов — 450–900 ₽; наличие мест уточняйте в кассе.",
    "time": "11:00 и 14:00",
    "type": "indoor",
    "dateStart": "2027-01-04",
    "dateEnd": "2027-01-04"
  },
  {
    "id": 129,
    "title": "Щелкунчик",
    "place": "Концертный зал филармонии, ул. Ленина, 27а",
    "desc": "Новогодний мюзикл. 6+. Стоимость билетов — 450–900 ₽; наличие мест уточняйте в кассе.",
    "time": "11:00, 14:00 и 17:00",
    "type": "indoor",
    "dateStart": "2027-01-05",
    "dateEnd": "2027-01-05"
  },
  {
    "id": 130,
    "title": "Новогодний концерт",
    "place": "Омский ТЮЗ, просп. Карла Маркса, 4в",
    "desc": "Праздничный концерт. 16+. Стоимость билетов — 2000–3000 ₽; наличие мест уточняйте в кассе.",
    "time": "19:00",
    "type": "indoor",
    "dateStart": "2026-12-31",
    "dateEnd": "2026-12-31"
  },
  {
    "id": 131,
    "title": "Новогодний концерт",
    "place": "Омский ТЮЗ, просп. Карла Маркса, 4в",
    "desc": "Праздничный концерт. 16+. Стоимость билетов — 2000–3000 ₽; наличие мест уточняйте в кассе.",
    "time": "19:00",
    "type": "indoor",
    "dateStart": "2027-01-07",
    "dateEnd": "2027-01-07"
  }
]);

let activeType = 'all';
let currentMonth = 11;
let currentYear = 2026;
let selectedDate = '2026-12-19';

const monthNames = [
  'Январь','Февраль','Март','Апрель','Май','Июнь',
  'Июль','Август','Сентябрь','Октябрь','Ноябрь','Декабрь'
];

function pad(n){ return String(n).padStart(2,'0'); }
function toISO(y,m,d){ return `${y}-${pad(m+1)}-${pad(d)}`; }

function eventsForDate(iso){
  return events.filter(e=>{
    if(activeType !== 'all' && e.type !== activeType) return false;
    if([9,10].includes(e.id)&&new Date(iso+'T12:00:00').getDay()===1)return false;
    if(e.id===6 && iso==='2027-01-07')return false;return iso >= e.dateStart && iso <= e.dateEnd;
  });
}

function showMonth(m){
 currentMonth=m;currentYear=m?2026:2027;
 const days=Array.from({length:31},(_,i)=>toISO(currentYear,m,i+1));
 selectedDate=days.find(d=>eventsForDate(d).length)||days[0];priority=-1;
 renderCalendar();renderDayPanel();
}
function renderCalendar(){
 document.querySelectorAll('.switcher button').forEach((b,i)=>b.setAttribute('aria-pressed',i===(currentMonth===11?0:1)));
 const months=document.querySelector('#months');
 const fragment=document.createDocumentFragment();for(const [y,m] of [[currentYear,currentMonth]]){
 const shell=document.createElement('section');shell.className='cal-shell';
 shell.innerHTML=`<h3 class="cal-title">${monthNames[m]} <small>${y}</small></h3><div class="cal-weekdays">${['Пн','Вт','Ср','Чт','Пт','Сб','Вс'].map(d=>`<span>${d}</span>`).join('')}</div><div class="cal-grid"></div>`;
 fragment.append(shell);const grid=shell.lastElementChild;
 for(let d=1;d<=31;d++){
 const iso=toISO(y,m,d),n=eventsForDate(iso).length,cell=document.createElement('button');
 cell.className='cal-day'+(n?' has-event':'')+(selectedDate===iso?' selected':'');
 if(d===1)cell.style.gridColumnStart=new Date(y,m,1).getDay()||7;
 cell.setAttribute('aria-pressed',iso===selectedDate);cell.setAttribute('aria-label',new Date(y,m,d).toLocaleDateString('ru',{dateStyle:'full'})+', событий: '+n);
 cell.textContent=d;cell.onclick=()=>{selectedDate=iso;renderCalendar();renderDayPanel();document.querySelector('.cal-day.selected').focus({preventScroll:true});if(innerWidth<761)document.querySelector('#dayPanel').scrollIntoView({block:'nearest'})};grid.append(cell);
 }
 }
months.replaceChildren(fragment);
}

 
function renderDayPanel(){
  const panel=document.getElementById('dayPanel');
  const dayEvents=eventsForDate(selectedDate).sort((a,b)=>['fair','rink'].indexOf(a.type)-['fair','rink'].indexOf(b.type)||Number(b.id===priority)-Number(a.id===priority));
  const dt=new Date(selectedDate+'T00:00:00');
  const label=dt.toLocaleDateString('ru-RU',{day:'numeric',month:'long',year:'numeric'});
  let html=`<h3>${label}</h3>`;
  if(!dayEvents.length)html+=`<div class="day-empty">На эту дату событий нет. Попробуйте другой день, смените месяц или выберите «Все».</div>`;
  dayEvents.forEach(e=>{
    const [intro,extra]=e.desc.split(/ (?:Ещё семь адресов|Адреса): /);
    const places=extra?[e.place.replace(' и ещё 9 адресов',''),...extra.slice(0,-1).split('; ')]:e.place.split(' · ');
    html+=`<div class="day-event ${e.id>=9?"plain-event":""}">
      <div><h4>${e.type==='rink' && selectedDate===e.dateStart ? e.title.replace(/^Каток /,'Открытие катка ') : e.title}</h4>
      <p>${intro}</p>
      <span class="time">${e.id===9?([0,6].includes(dt.getDay())?'14:00–22:00':'17:00–22:00'):e.id===10?([0,6].includes(dt.getDay())?'15:00–18:00 и 19:00–22:00':e.time):e.time}</span>
      ${places.length>1?`<details class="places-more"><summary><b>Подробнее</b><b>Свернуть</b></summary><ul>${places.map(a=>`<li>${a}</li>`).join('')}</ul></details>`:`<span class="place">${e.place}</span>`}</div></div>`;
  });panel.innerHTML=html;panel.scrollTop=0;
}

function filterMap(type, btn){
  activeType = type;
  if(type==='fair' && currentMonth===0){currentMonth=11;currentYear=2026;}
  if(!eventsForDate(selectedDate).length)showMonth(currentMonth);
  document.querySelectorAll('.map-filters .chip').forEach(c=>c.classList.remove('active'));
  btn.classList.add('active');
  renderCalendar();
  renderDayPanel();
}

function selectEvent(id){
  const e = events.find(x=>x.id===id);
  if(!e) return;

  priority=id;filterMap('all',document.querySelector('.chip'));selectedDate = e.dateStart;
  const dt = new Date(e.dateStart + 'T00:00:00');
  currentYear = dt.getFullYear();
  currentMonth = dt.getMonth();

  document.getElementById('calendar').scrollIntoView({behavior:'smooth'});
  renderCalendar();
  renderDayPanel();
}

function toggleFaq(btn){
  const item=btn.closest('.faq-item');
  const open=item.classList.contains('open');
  document.querySelectorAll('.faq-item').forEach(i=>i.classList.remove('open'));
  if(!open) item.classList.add('open');
  document.querySelectorAll('.faq-q').forEach(q=>q.setAttribute('aria-expanded',q.closest('.faq-item').classList.contains('open')));
}

let priority=-1;
const toggle=document.querySelector('#menu'),nav=document.querySelector('.site .nav');
function expand(v){nav.classList.toggle('visible',v);toggle.setAttribute('aria-expanded',v)}
toggle.onclick=()=>expand(!nav.classList.contains('visible'));nav.onclick=()=>expand(false);document.addEventListener('keydown',e=>{if(e.key==='Escape')expand(false)});
document.querySelectorAll('.main-card').forEach(c=>{c.tabIndex=0;c.setAttribute('role','button');c.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();c.click()}}});
renderCalendar();renderDayPanel();
const popup=document.querySelector('#modal'),trigger=document.querySelector('#details'),form=document.querySelector('#subForm'),view=document.querySelector('#formView'),thanks=document.querySelector('#doneView');
trigger.onclick=()=>{view.hidden=false;thanks.style.display='none';popup.classList.add('show');document.body.style.overflow='hidden';form.elements[0].focus()};
function closeModal(){popup.classList.remove('show');document.body.style.overflow='';trigger.focus()}
popup.onclick=e=>{if(e.target===popup)closeModal()};
popup.onkeydown=e=>{if(e.key==='Escape')closeModal();if(e.key==='Tab'){const list=[...popup.querySelectorAll('button,input,a')].filter(el=>el.offsetWidth);if(document.activeElement===(e.shiftKey?list[0]:list.at(-1))){e.preventDefault();(e.shiftKey?list.at(-1):list[0]).focus()}}};
form.onsubmit=e=>{e.preventDefault();view.hidden=true;thanks.style.display='block';form.reset();thanks.querySelector('a').focus()};
(()=>{const row=document.querySelector('#locations .locations'),cards=[...row.children],buttons=document.querySelectorAll('.walk-nav button');let page=0;const mobile=matchMedia('(max-width:720px)'),dots=document.createElement('div');dots.className='walk-pages';row.after(dots);let pages;
function mark(n){page=n;[...dots.children].forEach((b,i)=>b.setAttribute('aria-current',String(i===page)))}
function init(){pages=Math.ceil(cards.length/(mobile.matches?2:3));page=0;dots.replaceChildren();
for(let i=0;i<pages;i++){const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',`Группа мест ${i+1} из ${pages}`);b.onclick=()=>move(i-page);dots.append(b)}
if(mobile.matches){row.replaceChildren(...cards);row.scrollLeft=0;mark(0)}else move(0)}
mobile.addEventListener('change',init);window.addEventListener('resize',()=>{if(pages!==Math.ceil(cards.length/(mobile.matches?2:3)))init()});
row.addEventListener('scroll',()=>{if(!mobile.matches)return;const n=Math.round(row.scrollLeft/(cards[0].offsetWidth+12));const next=Math.round(n/2);if(next!==page)mark(next)},{passive:true});
function move(step){page=(page+step+pages)%pages;if(mobile.matches){row.scrollTo({left:page*2*(cards[0].offsetWidth+12),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});return}const first=Math.min(page*3,cards.length-3);row.replaceChildren(...cards.slice(first,first+3));mark(page);const layout=[[[-6,4],[0,-4],[7,4]],[[-8,2],[2,-5],[5,5]],[[-4,5],[-2,-3],[8,1]],[[-7,1],[1,-5],[6,5]]][page];
[...row.children].forEach((card,i)=>{card.style.setProperty('--album-angle',layout[i][0]+'deg');card.style.setProperty('--album-y',layout[i][1]+'%')});
if(step&&!matchMedia('(prefers-reduced-motion: reduce)').matches)[...row.children].forEach((c,i)=>c.animate([{opacity:0},{opacity:1,transform:'none'}],{duration:360,delay:i*50,fill:'backwards'}))}buttons[0].onclick=()=>move(-1);buttons[1].onclick=()=>move(1);init()})();
;(()=>{
const canvas=document.querySelector('#garland'),ctx=canvas.getContext('2d');if(!ctx)return;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');let W,H,lights,wire,frame,visible=true,prev=-100;
const hero=canvas.closest('.hero');let px=-999,py=-999;
function point(e){const box=canvas.getBoundingClientRect();px=e.clientX-box.left;py=e.clientY-box.top}
function clearPoint(){px=py=-999}
hero.addEventListener('pointermove',point);hero.addEventListener('pointerdown',point);hero.addEventListener('pointerleave',clearPoint);hero.addEventListener('pointercancel',clearPoint);hero.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')clearPoint()});window.addEventListener('scroll',clearPoint,{passive:true});
function size(){W=canvas.clientWidth;H=canvas.clientHeight;const scale=Math.min(devicePixelRatio||1,2);canvas.width=W*scale;canvas.height=H*scale;ctx.scale(scale,scale);lights=[];wire=new Path2D();const loops=Math.max(2,Math.round(W/355)),spacing=W/loops,n=Math.max(6,Math.round(spacing/32));
for(let j=0;j<loops;j++){const depth=H*(j%2?.38:.49),left=j*spacing;wire.moveTo(left,-3);wire.quadraticCurveTo(left+spacing/2,2*depth-3,left+spacing,-3);for(let k=0;k<n;k++){let u=(k+.5)/n,i=j*n+k;lights.push({x:left+spacing*u,y:4*depth*u*(1-u)-3,len:8+(i*13%17),i})}}
paint(performance.now())}
function paint(ms){const t=reduced.matches?0:ms/1000;ctx.clearRect(0,0,W,H);ctx.strokeStyle='#423c34';ctx.lineWidth=2;ctx.stroke(wire);ctx.strokeStyle='#d9ba7877';ctx.lineWidth=.7;ctx.stroke(wire);
for(const light of lights){const {x,y,len,i}=light;const near=Math.exp(-((x-px)**2/4200+(y+len-py)**2/1900));const old=light.swing||0;light.swing=old+(near-old)*(near>old?.32:.065);const swing=reduced.matches?0:.16*Math.sin(i*.54+t*1.85)+light.swing*.68*Math.sin(t*7.6-i*.42);let wave=Math.cos(6.283*(x/W-t/7)),power=.52+.19*Math.sin(2*t+i*1.7)+.65*Math.pow((wave+1)/2,10);ctx.save();ctx.translate(x,y);ctx.rotate(swing);ctx.fillStyle='#847050';ctx.fillRect(-.6,0,1.2,len);ctx.translate(0,len+5);ctx.fillStyle='#96754b';ctx.fillRect(-2.6,-8,5.2,6);let c=i%4?'255,182,67':'255,229,177';let r=14+power*14,g=ctx.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,`rgba(${c},.92)`);g.addColorStop(.38,`rgba(${c},.27)`);g.addColorStop(1,`rgba(${c},0)`);ctx.globalAlpha=Math.min(1,power);ctx.fillStyle=g;ctx.fillRect(-r,-r,2*r,2*r);ctx.translate(0,4);ctx.beginPath();for(let k=0;k<10;k++){const angle=k*Math.PI/5-Math.PI/2,radius=k%2?4.3:9.5;ctx.lineTo(Math.cos(angle)*radius,Math.sin(angle)*radius)}ctx.closePath();ctx.globalAlpha=Math.min(1,.55+power*.6);ctx.fillStyle=i%4?'#ffda83':'#fff3ce';ctx.fill();ctx.strokeStyle='#fff7d6';ctx.lineWidth=.9;ctx.stroke();ctx.restore()}}
function tick(t){if(t-prev>33){paint(t);prev=t}frame=requestAnimationFrame(tick)}function start(){cancelAnimationFrame(frame);if(visible&&!reduced.matches)frame=requestAnimationFrame(tick);else paint(0)}size();new ResizeObserver(size).observe(canvas);new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;start()}).observe(canvas);reduced.addEventListener('change',start);start()})();
;(()=>{const links=[...nav.querySelectorAll('a[href^="#"]')].filter(a=>a.hash&&document.getElementById(a.hash.slice(1)));let preferred=location.hash;function mark(){let active,top=-Infinity;for(const a of links){const y=document.querySelector(a.hash).getBoundingClientRect().top;if(y<innerHeight*.38&&(y>top||y===top&&a.hash===preferred)){top=y;active=a}}for(const a of links)if(a===active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')}
nav.addEventListener('click',e=>{const link=e.target.closest('a');if(link && links.includes(link)){preferred=link.hash;mark()}});addEventListener('scroll',mark,{passive:true});addEventListener('resize',mark);addEventListener('hashchange',()=>{preferred=location.hash;mark()});mark()})();
;(()=>{const up=document.getElementById('toTop');function sync(){up.hidden=scrollY<320}addEventListener('scroll',sync,{passive:true});sync();up.onclick=()=>{document.querySelector('header .logo').focus({preventScroll:true});window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})}})();
;document.querySelectorAll('.bauble').forEach(ball=>{ball.addEventListener('pointerenter',()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const cord=ball.firstElementChild;cord.style.animation='none';void cord.offsetWidth;cord.style.animation='swingBall 1.45s ease-in-out'})});
;(()=>{const nav=document.querySelector('.walk-nav'),dots=document.querySelector('.walk-pages');const count=document.createElement('span');count.className='walk-count';count.setAttribute('aria-hidden','true');nav.firstElementChild.after(count);nav.querySelectorAll('button').forEach((b,i)=>b.innerHTML=`<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path transform="rotate(${i?0:180} 12 12)" d="M3 12H21M14 5L21 12 14 19"/></svg>`);function sync(){const n=[...dots.children].findIndex(b=>b.getAttribute('aria-current')==='true')+1;count.innerHTML=`0${n}<small>/ 0${dots.childElementCount}</small>`}sync();new MutationObserver(sync).observe(dots,{attributes:true,subtree:true,attributeFilter:['aria-current']})})();
;(()=>{const row=document.querySelector('#locations .locations'),stage=document.createElement('div');stage.className='walk-stage';row.before(stage);stage.append(row,document.querySelector('.walk-nav'))})();
;(()=>{
const trail=document.querySelector('#faq .trail'),svg=trail.querySelector('svg'),path=svg.querySelector('path'),cards=[...trail.querySelectorAll('.faq-item')];
const thread=path.cloneNode(false);thread.setAttribute('class','thread');path.before(thread);
function draw(){
 const w=trail.clientWidth,h=trail.clientHeight;if(!w)return;
 svg.setAttribute('viewBox',`0 0 ${w} ${h}`);
 const base=trail.getBoundingClientRect();
 const pts=cards.map(card=>{const r=card.querySelector('.pin-anchor').getBoundingClientRect();return [r.left-base.left,r.top-base.top]});
 const cols=getComputedStyle(trail).gridTemplateColumns.split(' ').length;
 let d='';
 for(let i=0;i<pts.length;i+=cols){
   const row=pts.slice(i,i+cols).sort((a,b)=>a[0]-b[0]);
   const [x,y]=row[0];
   d+=`M -4 ${y-18} Q ${x*.5} ${y+8} ${x} ${y}`;
   for(let j=1;j<row.length;j++){
     const [a,b]=row[j-1],[c,e]=row[j];
     d+=` Q ${(a+c)/2} ${Math.max(b,e)+36} ${c} ${e}`;
   }
   const [last,level]=row.at(-1);
   d+=` Q ${(last+w)/2} ${level+8} ${w+4} ${level-18} `;
 }
 path.setAttribute('d',d);thread.setAttribute('d',d)
}
let frame;function follow(){cancelAnimationFrame(frame);const until=performance.now()+650;function tick(){draw();if(performance.now()<until)frame=requestAnimationFrame(tick)}tick()}
const ro=new ResizeObserver(draw);cards.forEach(c=>{const p=document.createElement('i');p.className='pin-anchor';c.append(p);ro.observe(c);c.addEventListener('transitionrun',follow)});ro.observe(trail);window.addEventListener('resize',draw);draw();})();
