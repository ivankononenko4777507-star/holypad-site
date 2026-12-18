const siteAddress = 'https://ivankononenko4777507-star.github.io/holypad-site/';
const repo = 'ivankononenko4777507-star/HolyPad';
const phoneApp = 'https://ivankononenko4777507-star.github.io/holybook/';
// Frozen on migration. Keep the original release IDs, download counts and dates.
const originalReleases = [
 {
  "id": 484841079,
  "v": "v1.10.11",
  "date": "2026-12-16T13:30:43Z",
  "name": "HolyPad 1.10.11",
  "files": [
   [
    "HolyPad-1.10.11.apk",
    1,
    267436
   ],
   [
    "HolyPad.dmg",
    0,
    2043314
   ],
   [
    "HolyPad.exe",
    1,
    13222785
   ],
   [
    "HolyPadArm.exe",
    1,
    13391813
   ]
  ]
 },
 {
  "id": 480783955,
  "v": "v1.10.10",
  "date": "2026-12-14T07:23:37Z",
  "name": "HolyPad 1.10.10",
  "files": [
   [
    "HolyPad-1.10.10.apk",
    5,
    267436
   ],
   [
    "HolyPad.exe",
    3,
    13172487
   ],
   [
    "HolyPadArm.exe",
    3,
    13389807
   ]
  ]
 },
 {
  "id": 480289345,
  "v": "v1.10.09",
  "date": "2026-12-13T10:16:59Z",
  "name": "HolyPad 1.10.09",
  "files": [
   [
    "HolyPad-1.10.09.apk",
    4,
    267436
   ],
   [
    "HolyPad.exe",
    2,
    13172549
   ],
   [
    "HolyPadArm.exe",
    2,
    13387896
   ]
  ]
 },
 {
  "id": 479244970,
  "v": "v1.10.08",
  "date": "2026-12-12T07:10:26Z",
  "name": "HolyPad 1.10.08",
  "files": [
   [
    "HolyPad-1.10.08.apk",
    6,
    263340
   ],
   [
    "HolyPad.exe",
    2,
    13170242
   ],
   [
    "HolyPadArm.exe",
    2,
    13385952
   ]
  ]
 },
 {
  "id": 479183609,
  "v": "v1.10.07",
  "date": "2026-12-12T05:16:29Z",
  "name": "HolyPad 1.10.07",
  "files": [
   [
    "HolyPad-1.10.07.apk",
    3,
    259180
   ],
   [
    "HolyPad.exe",
    3,
    13157374
   ],
   [
    "HolyPadArm.exe",
    2,
    13370425
   ]
  ]
 },
 {
  "id": 478728560,
  "v": "v1.10.06",
  "date": "2026-12-11T19:18:45Z",
  "name": "HolyPad 1.10.06",
  "files": [
   [
    "HolyPad-1.10.06.apk",
    1,
    255084
   ],
   [
    "HolyPad.exe",
    3,
    13139313
   ],
   [
    "HolyPadArm.exe",
    3,
    13354858
   ]
  ]
 },
 {
  "id": 478707610,
  "v": "v1.10.05",
  "date": "2026-12-11T19:00:05Z",
  "name": "HolyPad 1.10.05",
  "files": [
   [
    "HolyPad-1.10.05.apk",
    1,
    255084
   ],
   [
    "HolyPad.exe",
    2,
    12840609
   ],
   [
    "HolyPadArm.exe",
    2,
    13014522
   ]
  ]
 },
 {
  "id": 477861359,
  "v": "v1.10.04",
  "date": "2026-12-11T08:14:59Z",
  "name": "HolyPad 1.10.04",
  "files": [
   [
    "HolyPad-1.10.04.apk",
    1,
    255084
   ],
   [
    "HolyPad.exe",
    1,
    12836786
   ],
   [
    "HolyPadArm.exe",
    1,
    13009990
   ]
  ]
 },
 {
  "id": 475873151,
  "v": "v1.10.03",
  "date": "2026-12-09T21:53:14Z",
  "name": "HolyPad 1.10.03",
  "files": [
   [
    "HolyPad-1.10.03.apk",
    1,
    250920
   ],
   [
    "HolyPad.exe",
    1,
    12857262
   ],
   [
    "HolyPadArm.exe",
    1,
    13028841
   ]
  ]
 }
];
const releaseSnapshot = originalReleases;
const exampleSongs = {
  "ru": {
    "title": "Свет надежды",
    "names": [
      "Благодарю Тебя",
      "В Твоих руках",
      "Голос тишины",
      "Дыхание жизни",
      "За горизонт",
      "Навстречу свету",
      "Небеса поют",
      "Песнь рассвета",
      "Свет надежды",
      "Твоё присутствие",
      "Тихая молитва",
      "Ты всегда со мной"
    ],
    "list": "Воскресное служение",
    "body": "Куплет 1\nG             D\nУтро над землёй встаёт,\nEm              C\nСердце вновь Тебе поёт.\nG               D\nСквозь ненастье и туман\nEm             C\nТы укажешь путь мне Сам.\n\nПрипев\nG               D\nСвет надежды, свет любви,\nEm              C\nЗа Собою нас веди.\nG               D\nВ каждом звуке, в тишине\nEm             C\nСлышу голос Твой во мне."
  },
  "en": {
    "title": "Light of Hope",
    "names": [
      "All My Days",
      "Breath of Life",
      "By Your Side",
      "Daybreak",
      "Hearts Awake",
      "In Your Hands",
      "Light of Hope",
      "Morning Song",
      "Our Prayer",
      "Still Waters",
      "The Quiet Road",
      "Under Your Wings"
    ],
    "list": "Sunday service",
    "body": "Verse 1\nG             D\nMorning breaks across the sky,\nEm                C\nHear the song of hearts alive.\nG                D\nWhen the road is hard to see,\nEm              C\nYou are walking here with me.\n\nChorus\nG                D\nLight of hope and light of love,\nEm                C\nLead us home to You above.\nG             D\nIn the song or in the still,\nEm               C\nLet my voice follow Your will."
  }
};
