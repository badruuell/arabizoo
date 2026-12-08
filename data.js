const ZONES = [
  {
    "id": "predator",
    "title": "Safari Predator",
    "subtitle": "حَيَوَانَاتٌ مُفْتَرِسَةٌ",
    "desc": "Kenali hewan-hewan pemangsa yang kuat dan menakjubkan.",
    "icon": "🦁",
    "color": "sunset",
    "items": [
      [
        "🦁",
        "أَسَدٌ",
        "Asadun",
        "Singa",
        "Daging",
        "لَحْمٌ"
      ],
      [
        "🐯",
        "نَمِرٌ",
        "Namirun",
        "Harimau",
        "Daging",
        "لَحْمٌ"
      ],
      [
        "🐊",
        "تِمْسَاحٌ",
        "Timsāḥun",
        "Buaya",
        "Daging dan ikan",
        "لَحْمٌ وَسَمَكٌ"
      ],
      [
        "🐺",
        "ذِئْبٌ",
        "Dhi’bun",
        "Serigala",
        "Daging",
        "لَحْمٌ"
      ],
      [
        "🐆",
        "فَهْدٌ",
        "Fahdun",
        "Citah",
        "Daging",
        "لَحْمٌ"
      ],
      [
        "🐻",
        "دُبٌّ",
        "Dubbun",
        "Beruang",
        "Buah dan ikan",
        "فَاكِهَةٌ وَسَمَكٌ"
      ],
      [
        "🦊",
        "ثَعْلَبٌ",
        "Tha’labun",
        "Rubah",
        "Tikus dan buah",
        "فَأْرٌ وَفَاكِهَةٌ"
      ],
      [
        "🐍",
        "أَفْعَى",
        "Af’ā",
        "Ular berbisa",
        "Tikus",
        "فَأْرٌ"
      ],
      [
        "🦅",
        "نَسْرٌ",
        "Nasrun",
        "Burung nasar",
        "Bangkai hewan",
        "جِيَفٌ"
      ],
      [
        "🐕",
        "ضَبُعٌ",
        "Ḍabu’un",
        "Hiena",
        "Daging dan bangkai",
        "لَحْمٌ وَجِيَفٌ"
      ],
      [
        "🐆",
        "نَمِرٌ مُرَقَّطٌ",
        "Namirun muraqqaṭun",
        "Macan tutul",
        "Daging",
        "لَحْمٌ"
      ],
      [
        "🐕",
        "اِبْنُ آوَى",
        "Ibnu āwā",
        "Jakhal",
        "Hewan kecil dan buah",
        "حَيَوَانَاتٌ صَغِيرَةٌ وَفَاكِهَةٌ"
      ],
      [
        "🐕‍🦺",
        "كَلْبٌ بَرِّيٌّ",
        "Kalbun barriyyun",
        "Anjing liar Afrika",
        "Daging",
        "لَحْمٌ"
      ],
      [
        "🐆",
        "نَمِرٌ ثَلْجِيٌّ",
        "Namirun thaljiyyun",
        "Macan tutul salju",
        "Daging",
        "لَحْمٌ"
      ],
      [
        "🐈‍⬛",
        "فَهْدٌ أَسْوَدُ",
        "Fahdun aswadu",
        "Macan kumbang hitam",
        "Daging",
        "لَحْمٌ"
      ],
      [
        "🐈",
        "أَسَدٌ جَبَلِيٌّ",
        "Asadun jabaliyyun",
        "Puma",
        "Daging",
        "لَحْمٌ"
      ],
      [
        "🐈",
        "وَشَقٌّ",
        "Washaqqun",
        "Lynx",
        "Kelinci dan burung",
        "أَرَانِبُ وَطُيُورٌ"
      ],
      [
        "🐗",
        "خِنْزِيرٌ بَرِّيٌّ",
        "Khinzīrun barriyyun",
        "Babi hutan",
        "Akar dan buah",
        "جُذُورٌ وَفَاكِهَةٌ"
      ]
    ]
  },
  {
    "id": "mammal",
    "title": "Safari Mamalia",
    "subtitle": "الثَّدْيِيَّاتُ",
    "desc": "Jelajahi mamalia besar dengan bentuk dan keunikan berbeda.",
    "icon": "🐘",
    "color": "leaf",
    "items": [
      [
        "🐘",
        "فِيلٌ",
        "Fīlun",
        "Gajah",
        "Rumput dan buah",
        "عُشْبٌ وَفَاكِهَةٌ"
      ],
      [
        "🦒",
        "زَرَافَةٌ",
        "Zarāfatun",
        "Jerapah",
        "Daun",
        "أَوْرَاقٌ"
      ],
      [
        "🦓",
        "حِمَارٌ وَحْشِيٌّ",
        "Ḥimārun waḥshiyyun",
        "Zebra",
        "Rumput",
        "عُشْبٌ"
      ],
      [
        "🦛",
        "فَرَسُ النَّهْرِ",
        "Farasun-nahri",
        "Kuda nil",
        "Rumput",
        "عُشْبٌ"
      ],
      [
        "🦏",
        "وَحِيدُ الْقَرْنِ",
        "Waḥīdul-qarn",
        "Badak",
        "Rumput dan daun",
        "عُشْبٌ وَأَوْرَاقٌ"
      ],
      [
        "🐒",
        "قِرْدٌ",
        "Qirdun",
        "Monyet",
        "Pisang dan buah",
        "مَوْزٌ وَفَاكِهَةٌ"
      ],
      [
        "🦍",
        "غُورِيلَّا",
        "Ghūrīllā",
        "Gorila",
        "Daun dan buah",
        "أَوْرَاقٌ وَفَاكِهَةٌ"
      ],
      [
        "🦘",
        "كَنْغَرٌ",
        "Kangharun",
        "Kanguru",
        "Rumput",
        "عُشْبٌ"
      ],
      [
        "🐪",
        "جَمَلٌ",
        "Jamalun",
        "Unta",
        "Rumput dan daun",
        "عُشْبٌ وَأَوْرَاقٌ"
      ],
      [
        "🦌",
        "غَزَالٌ",
        "Ghazālun",
        "Rusa",
        "Rumput",
        "عُشْبٌ"
      ],
      [
        "🐎",
        "حِصَانٌ",
        "Ḥiṣānun",
        "Kuda",
        "Rumput dan jerami",
        "عُشْبٌ وَتِبْنٌ"
      ],
      [
        "🐄",
        "بَقَرَةٌ",
        "Baqaratun",
        "Sapi",
        "Rumput",
        "عُشْبٌ"
      ],
      [
        "🐐",
        "مَاعِزٌ",
        "Mā‘izun",
        "Kambing",
        "Daun dan rumput",
        "أَوْرَاقٌ وَعُشْبٌ"
      ],
      [
        "🐑",
        "خَرُوفٌ",
        "Kharūfun",
        "Domba",
        "Rumput",
        "عُشْبٌ"
      ],
      [
        "🫏",
        "حِمَارٌ",
        "Ḥimārun",
        "Keledai",
        "Rumput dan jerami",
        "عُشْبٌ وَتِبْنٌ"
      ],
      [
        "🐃",
        "جَامُوسٌ",
        "Jāmūsu",
        "Kerbau",
        "Rumput",
        "عُشْبٌ"
      ],
      [
        "🦬",
        "بَيْسُونٌ",
        "Baysūnun",
        "Bison",
        "Rumput",
        "عُشْبٌ"
      ],
      [
        "🫎",
        "مُوسٌ",
        "Mūsu",
        "Moose",
        "Daun dan ranting",
        "أَوْرَاقٌ وَأَغْصَانٌ"
      ],
      [
        "🦙",
        "أَلْبَاكَا",
        "Albākā",
        "Alpaka",
        "Rumput",
        "عُشْبٌ"
      ],
      [
        "🦙",
        "لَامَا",
        "Lāmā",
        "Llama",
        "Rumput",
        "عُشْبٌ"
      ],
      [
        "🐵",
        "شِمْبَانْزِيٌّ",
        "Shīmbānzīyyun",
        "Simpanse",
        "Buah dan daun",
        "فَاكِهَةٌ وَأَوْرَاقٌ"
      ],
      [
        "🦧",
        "إِنْسَانُ الْغَابِ",
        "Insānul-ghābi",
        "Orangutan",
        "Buah dan daun",
        "فَاكِهَةٌ وَأَوْرَاقٌ"
      ],
      [
        "🐒",
        "رِبَاحٌ",
        "Ribāḥun",
        "Babun",
        "Buah dan biji",
        "فَاكِهَةٌ وَبُذُورٌ"
      ],
      [
        "🦦",
        "سُرِيكَاتٌ",
        "Surīkātun",
        "Surikat",
        "Serangga",
        "حَشَرَاتٌ"
      ],
      [
        "🦫",
        "وَمْبَاتٌ",
        "Wambātun",
        "Wombat",
        "Rumput dan akar",
        "عُشْبٌ وَجُذُورٌ"
      ]
    ]
  },
  {
    "id": "cute",
    "title": "Safari Hewan Menggemaskan",
    "subtitle": "حَيَوَانَاتٌ لَطِيفَةٌ",
    "desc": "Temui hewan-hewan menggemaskan yang dikenal sebagai hewan peliharaan maupun satwa unik.",
    "icon": "🐰",
    "color": "pink",
    "items": [
      [
        "🐰",
        "أَرْنَبٌ",
        "Arnabun",
        "Kelinci",
        "Wortel dan sayuran",
        "جَزَرٌ وَخُضْرَوَاتٌ"
      ],
      [
        "🐼",
        "بَانْدَا",
        "Bāndā",
        "Panda",
        "Bambu",
        "خَيْزُرَانٌ"
      ],
      [
        "🐨",
        "كُوالَا",
        "Kuwālā",
        "Koala",
        "Daun eukaliptus",
        "أَوْرَاقُ الْكَالِبْتُوسِ"
      ],
      [
        "🐱",
        "قِطٌّ",
        "Qiṭṭun",
        "Kucing",
        "Ikan dan makanan kucing",
        "سَمَكٌ وَطَعَامُ الْقِطَطِ"
      ],
      [
        "🐹",
        "هَامْسْتَرٌ",
        "Hāmistarun",
        "Hamster",
        "Biji-bijian",
        "بُذُورٌ"
      ],
      [
        "🦦",
        "قُضَاعَةٌ",
        "Quḍā‘atun",
        "Berang-berang",
        "Ikan",
        "سَمَكٌ"
      ],
      [
        "🦥",
        "كَسْلَانٌ",
        "Kaslānu",
        "Kungkang",
        "Daun",
        "أَوْرَاقٌ"
      ],
      [
        "🦔",
        "قُنْفُذٌ",
        "Qunfudhun",
        "Landak",
        "Serangga",
        "حَشَرَاتٌ"
      ],
      [
        "🐿️",
        "سِنْجَابٌ",
        "Sinjābun",
        "Tupai",
        "Kacang dan biji",
        "مُكَسَّرَاتٌ وَبُذُورٌ"
      ],
      [
        "🐶",
        "كَلْبٌ",
        "Kalbun",
        "Anjing",
        "Daging dan makanan anjing",
        "لَحْمٌ وَطَعَامُ الْكِلَابِ"
      ],
      [
        "🐹",
        "خِنْزِيرٌ غِينِيٌّ",
        "Khinzīrun ghīniyyun",
        "Marmut",
        "Rumput dan sayuran",
        "عُشْبٌ وَخُضْرَوَاتٌ"
      ],
      [
        "🐭",
        "فَأْرٌ",
        "Fa’run",
        "Tikus kecil",
        "Biji-bijian",
        "بُذُورٌ"
      ],
      [
        "🐀",
        "جُرَذٌ",
        "Juradhun",
        "Tikus besar",
        "Biji-bijian dan sisa makanan",
        "بُذُورٌ وَبَقَايَا الطَّعَامِ"
      ],
      [
        "🐭",
        "شِنْشِلَّا",
        "Shīnshillā",
        "Chinchilla",
        "Jerami dan rumput kering",
        "تِبْنٌ وَعُشْبٌ يَابِسٌ"
      ],
      [
        "🦦",
        "نِمْسٌ",
        "Nimsun",
        "Ferret",
        "Daging",
        "لَحْمٌ"
      ],
      [
        "🐿️",
        "سِنْجَابٌ طَائِرٌ",
        "Sinjābun ṭā’irun",
        "Tupai terbang",
        "Buah dan biji",
        "فَاكِهَةٌ وَبُذُورٌ"
      ],
      [
        "🐕",
        "كَلْبُ الْمَرْجِ",
        "Kalbul-marji",
        "Anjing padang rumput",
        "Rumput dan akar",
        "عُشْبٌ وَجُذُورٌ"
      ]
    ]
  },
  {
    "id": "birds",
    "title": "Safari Burung",
    "subtitle": "الطُّيُورُ",
    "desc": "Dengarkan kicauan dan kenali burung dari berbagai habitat.",
    "icon": "🦜",
    "color": "sky",
    "items": [
      [
        "🦜",
        "بَبَّغَاءٌ",
        "Babbaghā’un",
        "Burung beo",
        "Buah dan biji",
        "فَاكِهَةٌ وَبُذُورٌ"
      ],
      [
        "🦚",
        "طَاوُوسٌ",
        "Ṭāwūsu",
        "Merak",
        "Biji-bijian",
        "بُذُورٌ"
      ],
      [
        "🦅",
        "عُقَابٌ",
        "‘Uqābun",
        "Elang",
        "Ikan dan daging",
        "سَمَكٌ وَلَحْمٌ"
      ],
      [
        "🦉",
        "بُومَةٌ",
        "Būmatun",
        "Burung hantu",
        "Tikus",
        "فَأْرٌ"
      ],
      [
        "🦩",
        "نَحَامَةٌ",
        "Naḥāmatun",
        "Flamingo",
        "Udang kecil",
        "رُوبِيَانٌ صَغِيرٌ"
      ],
      [
        "🦆",
        "بَطَّةٌ",
        "Baṭṭatun",
        "Bebek",
        "Biji-bijian",
        "بُذُورٌ"
      ],
      [
        "🐧",
        "بَطْرِيقٌ",
        "Baṭrīqun",
        "Penguin",
        "Ikan",
        "سَمَكٌ"
      ],
      [
        "🦢",
        "بَجَعَةٌ",
        "Baja‘atun",
        "Angsa",
        "Tumbuhan air",
        "نَبَاتَاتٌ مَائِيَّةٌ"
      ],
      [
        "🐓",
        "دِيكٌ",
        "Dīkun",
        "Ayam jantan",
        "Biji-bijian",
        "بُذُورٌ"
      ],
      [
        "🕊️",
        "حَمَامَةٌ",
        "Ḥamāmatun",
        "Merpati",
        "Biji-bijian",
        "بُذُورٌ"
      ],
      [
        "🦤",
        "نَعَامَةٌ",
        "Na‘āmatun",
        "Burung unta",
        "Daun dan biji",
        "أَوْرَاقٌ وَبُذُورٌ"
      ],
      [
        "🐦",
        "عُصْفُورٌ",
        "‘Uṣfūrun",
        "Burung pipit",
        "Biji-bijian",
        "بُذُورٌ"
      ],
      [
        "🐦‍⬛",
        "غُرَابٌ",
        "Ghurābun",
        "Gagak",
        "Biji dan hewan kecil",
        "بُذُورٌ وَحَيَوَانَاتٌ صَغِيرَةٌ"
      ],
      [
        "🦅",
        "صَقْرٌ",
        "Ṣaqrun",
        "Burung alap-alap",
        "Hewan kecil",
        "حَيَوَانَاتٌ صَغِيرَةٌ"
      ],
      [
        "🐦",
        "لَقْلَقٌ",
        "Laqlaqun",
        "Bangau",
        "Ikan dan katak",
        "سَمَكٌ وَضَفَادِعُ"
      ],
      [
        "🦃",
        "دِيكٌ رُومِيٌّ",
        "Dīkun rūmiyyun",
        "Kalkun",
        "Biji-bijian",
        "بُذُورٌ"
      ],
      [
        "🐦",
        "نَوْرَسٌ",
        "Nawrasun",
        "Camar",
        "Ikan",
        "سَمَكٌ"
      ],
      [
        "🐦",
        "نَقَّارُ الْخَشَبِ",
        "Naqqārul-khashabi",
        "Burung pelatuk",
        "Serangga",
        "حَشَرَاتٌ"
      ],
      [
        "🐦",
        "مَالِكُ الْحَزِينِ",
        "Mālikul-ḥazīni",
        "Kuntul",
        "Ikan dan katak",
        "سَمَكٌ وَضَفَادِعُ"
      ],
      [
        "🐦",
        "كُرْكِيٌّ",
        "Kurkīyyun",
        "Burung jenjang",
        "Biji dan tumbuhan air",
        "بُذُورٌ وَنَبَاتَاتٌ مَائِيَّةٌ"
      ]
    ]
  },
  {
    "id": "reptile",
    "title": "Safari Reptil",
    "subtitle": "الزَّوَاحِفُ",
    "desc": "Kenali reptil bersisik yang hidup di darat maupun air.",
    "icon": "🐢",
    "color": "lime",
    "items": [
      [
        "🐢",
        "سُلَحْفَاةٌ",
        "Sulḥafātun",
        "Kura-kura",
        "Sayuran",
        "خُضْرَوَاتٌ"
      ],
      [
        "🦎",
        "سِحْلِيَّةٌ",
        "Siḥliyyatun",
        "Kadal",
        "Serangga",
        "حَشَرَاتٌ"
      ],
      [
        "🐍",
        "ثُعْبَانٌ",
        "Thu‘bānun",
        "Ular",
        "Tikus",
        "فَأْرٌ"
      ],
      [
        "🦎",
        "حِرْبَاءٌ",
        "Ḥirbā’un",
        "Bunglon",
        "Serangga",
        "حَشَرَاتٌ"
      ],
      [
        "🐊",
        "تِمْسَاحٌ",
        "Timsāḥun",
        "Buaya",
        "Ikan dan daging",
        "سَمَكٌ وَلَحْمٌ"
      ],
      [
        "🦎",
        "تِنِّينُ كُومُودُو",
        "Tinnīnu Kōmōdō",
        "Komodo",
        "Daging",
        "لَحْمٌ"
      ],
      [
        "🐊",
        "قَاطُورٌ",
        "Qāṭūrun",
        "Aligator",
        "Ikan dan hewan kecil",
        "سَمَكٌ وَحَيَوَانَاتٌ صَغِيرَةٌ"
      ],
      [
        "🐍",
        "أَصَلَةٌ",
        "Aṣalatun",
        "Ular piton",
        "Mamalia kecil",
        "ثَدْيِيَّاتٌ صَغِيرَةٌ"
      ],
      [
        "🐍",
        "كُوبْرَا",
        "Kūbrā",
        "Ular kobra",
        "Tikus",
        "فَأْرٌ"
      ],
      [
        "🦎",
        "وَزَغٌ",
        "Wazaghun",
        "Cicak",
        "Serangga",
        "حَشَرَاتٌ"
      ],
      [
        "🦎",
        "إِغْوَانَةٌ",
        "Ighwānatun",
        "Iguana",
        "Daun dan buah",
        "أَوْرَاقٌ وَفَاكِهَةٌ"
      ],
      [
        "🐢",
        "سُلَحْفَاةٌ بَحْرِيَّةٌ",
        "Sulḥafātun baḥriyyatun",
        "Penyu",
        "Rumput laut dan ubur-ubur",
        "أَعْشَابٌ بَحْرِيَّةٌ وَقِنْدِيلُ الْبَحْرِ"
      ],
      [
        "🐢",
        "سُلَحْفَاةٌ بَرِّيَّةٌ",
        "Sulḥafātun barriyyatun",
        "Kura-kura darat",
        "Daun dan sayuran",
        "أَوْرَاقٌ وَخُضْرَوَاتٌ"
      ],
      [
        "🦎",
        "وَرَلٌ",
        "Waralun",
        "Biawak",
        "Serangga dan hewan kecil",
        "حَشَرَاتٌ وَحَيَوَانَاتٌ صَغِيرَةٌ"
      ],
      [
        "🦎",
        "سِقَنْقُورٌ",
        "Siqanqūrun",
        "Kadal skink",
        "Serangga",
        "حَشَرَاتٌ"
      ]
    ]
  },
  {
    "id": "aquatic",
    "title": "Safari Dunia Air",
    "subtitle": "حَيَوَانَاتٌ مَائِيَّةٌ",
    "desc": "Bertemu penghuni sungai dan lautan yang luar biasa.",
    "icon": "🐬",
    "color": "ocean",
    "items": [
      [
        "🐬",
        "دُلْفِينٌ",
        "Dulfīnun",
        "Lumba-lumba",
        "Ikan",
        "سَمَكٌ"
      ],
      [
        "🦈",
        "قِرْشٌ",
        "Qirshun",
        "Hiu",
        "Ikan dan hewan laut",
        "سَمَكٌ وَحَيَوَانَاتٌ بَحْرِيَّةٌ"
      ],
      [
        "🐋",
        "حُوتٌ",
        "Ḥūtun",
        "Paus",
        "Plankton",
        "عَوَالِقُ"
      ],
      [
        "🐙",
        "أُخْطُبُوطٌ",
        "Ukhtubūṭun",
        "Gurita",
        "Kepiting dan ikan",
        "سَرَطَانٌ وَسَمَكٌ"
      ],
      [
        "🦀",
        "سَرَطَانُ الْبَحْرِ",
        "Saraṭānul-baḥri",
        "Kepiting",
        "Ganggang dan hewan kecil",
        "طُحْلُبٌ وَحَيَوَانَاتٌ صَغِيرَةٌ"
      ],
      [
        "🦑",
        "حَبَّارٌ",
        "Ḥabbārun",
        "Cumi-cumi",
        "Ikan kecil",
        "سَمَكٌ صَغِيرٌ"
      ],
      [
        "🐠",
        "سَمَكَةٌ",
        "Samakatun",
        "Ikan",
        "Plankton",
        "عَوَالِقُ"
      ],
      [
        "🦭",
        "فُقْمَةٌ",
        "Fuqmatun",
        "Anjing laut",
        "Ikan",
        "سَمَكٌ"
      ],
      [
        "🪼",
        "قِنْدِيلُ الْبَحْرِ",
        "Qindīlul-baḥri",
        "Ubur-ubur",
        "Plankton",
        "عَوَالِقُ"
      ],
      [
        "🐴",
        "حِصَانُ الْبَحْرِ",
        "Ḥiṣānul-baḥri",
        "Kuda laut",
        "Udang kecil",
        "رُوبِيَانٌ صَغِيرٌ"
      ],
      [
        "⭐",
        "نَجْمَةُ الْبَحْرِ",
        "Najmatul-baḥri",
        "Bintang laut",
        "Kerang kecil",
        "مَحَارٌ صَغِيرٌ"
      ],
      [
        "🦐",
        "رُوبِيَانٌ",
        "Rūbiyānun",
        "Udang",
        "Plankton dan sisa organik",
        "عَوَالِقُ وَبَقَايَا عُضْوِيَّةٌ"
      ],
      [
        "🦞",
        "كَرَكَنْدٌ",
        "Karakandun",
        "Lobster",
        "Kerang dan ikan kecil",
        "مَحَارٌ وَسَمَكٌ صَغِيرٌ"
      ],
      [
        "🦪",
        "مَحَارٌ",
        "Maḥārun",
        "Tiram",
        "Plankton",
        "عَوَالِقُ"
      ],
      [
        "🐍",
        "ثُعْبَانُ الْبَحْرِ",
        "Thu‘bānul-baḥri",
        "Belut laut",
        "Ikan kecil",
        "سَمَكٌ صَغِيرٌ"
      ],
      [
        "🐟",
        "سَلْمُونٌ",
        "Salmūnun",
        "Ikan salmon",
        "Udang dan ikan kecil",
        "رُوبِيَانٌ وَسَمَكٌ صَغِيرٌ"
      ],
      [
        "🐟",
        "سَمَكُ السَّيْفِ",
        "Samakus-saifi",
        "Ikan todak",
        "Ikan dan cumi-cumi",
        "سَمَكٌ وَحَبَّارٌ"
      ],
      [
        "🦈",
        "سَمَكُ الشَّفَنِينِ",
        "Samakush-shafanīni",
        "Ikan pari",
        "Kerang dan udang",
        "مَحَارٌ وَرُوبِيَانٌ"
      ],
      [
        "🦭",
        "أَسَدُ الْبَحْرِ",
        "Asadul-baḥri",
        "Singa laut",
        "Ikan dan cumi-cumi",
        "سَمَكٌ وَحَبَّارٌ"
      ],
      [
        "🦛",
        "خَرُوفُ الْبَحْرِ",
        "Kharūful-baḥri",
        "Duyung (manatee)",
        "Tumbuhan air",
        "نَبَاتَاتٌ مَائِيَّةٌ"
      ]
    ]
  },
  {
    "id": "insects",
    "title": "Safari Serangga",
    "subtitle": "الْحَشَرَاتُ",
    "desc": "Amati makhluk kecil yang punya peran penting di alam.",
    "icon": "🦋",
    "color": "flower",
    "items": [
      [
        "🦋",
        "فَرَاشَةٌ",
        "Farāshatun",
        "Kupu-kupu",
        "Nektar bunga",
        "رَحِيقُ الْأَزْهَارِ"
      ],
      [
        "🐝",
        "نَحْلَةٌ",
        "Naḥlatun",
        "Lebah",
        "Nektar bunga",
        "رَحِيقُ الْأَزْهَارِ"
      ],
      [
        "🐜",
        "نَمْلَةٌ",
        "Namlatun",
        "Semut",
        "Sisa makanan dan biji",
        "بَقَايَا الطَّعَامِ وَبُذُورٌ"
      ],
      [
        "🦗",
        "جُنْدُبٌ",
        "Jundubun",
        "Belalang",
        "Daun",
        "أَوْرَاقٌ"
      ],
      [
        "🐞",
        "دُعْسُوقَةٌ",
        "Du‘sūqatun",
        "Kepik",
        "Kutu daun",
        "مَنُّ النَّبَاتِ"
      ],
      [
        "🪲",
        "خُنْفُسَاءُ",
        "Khunfusā’u",
        "Kumbang",
        "Tumbuhan dan bahan organik",
        "نَبَاتَاتٌ وَمَوَادُّ عُضْوِيَّةٌ"
      ],
      [
        "🦟",
        "بَعُوضَةٌ",
        "Ba‘ūḍatun",
        "Nyamuk",
        "Nektar (dewasa)",
        "رَحِيقٌ"
      ],
      [
        "🪰",
        "ذُبَابَةٌ",
        "Dhubābatun",
        "Lalat",
        "Sari buah dan sisa organik",
        "عَصِيرُ الْفَوَاكِهِ وَبَقَايَا عُضْوِيَّةٌ"
      ],
      [
        "🪳",
        "صُرْصُورٌ",
        "Ṣurṣūrun",
        "Kecoak",
        "Sisa makanan",
        "بَقَايَا الطَّعَامِ"
      ],
      [
        "🪰",
        "يَعْسُوبٌ",
        "Ya‘sūbun",
        "Capung",
        "Serangga kecil",
        "حَشَرَاتٌ صَغِيرَةٌ"
      ],
      [
        "🐜",
        "أَرَضَةٌ",
        "Araḍatun",
        "Rayap",
        "Kayu dan selulosa",
        "خَشَبٌ وَسِيلُولُوزٌ"
      ],
      [
        "✨",
        "يَرَاعَةٌ",
        "Yarā‘atun",
        "Kunang-kunang",
        "Siput kecil dan cacing",
        "حَلَزُونَاتٌ صَغِيرَةٌ وَدِيدَانٌ"
      ],
      [
        "🐝",
        "دَبُّورٌ",
        "Dabbūrun",
        "Tawon",
        "Nektar dan serangga kecil",
        "رَحِيقٌ وَحَشَرَاتٌ صَغِيرَةٌ"
      ],
      [
        "🪰",
        "زِيزٌ",
        "Zīzun",
        "Tonggeret",
        "Cairan tumbuhan",
        "عُصَارَةُ النَّبَاتَاتِ"
      ],
      [
        "🦗",
        "صَرَّارٌ",
        "Ṣarrārun",
        "Jangkrik",
        "Daun dan biji",
        "أَوْرَاقٌ وَبُذُورٌ"
      ],
      [
        "🐛",
        "يَرَقَةٌ",
        "Yaraqatun",
        "Ulat",
        "Daun",
        "أَوْرَاقٌ"
      ],
      [
        "🐛",
        "دُودَةُ الْقَزِّ",
        "Dūdatul-qazzi",
        "Ulat sutra",
        "Daun murbei",
        "أَوْرَاقُ التُّوتِ"
      ],
      [
        "🦗",
        "فَرَسُ النَّبِيِّ",
        "Farasun-nabiyyi",
        "Belalang sembah",
        "Serangga kecil",
        "حَشَرَاتٌ صَغِيرَةٌ"
      ],
      [
        "🦟",
        "بُرْغُوثٌ",
        "Burghūthun",
        "Kutu loncat",
        "Darah hewan",
        "دَمُ الْحَيَوَانَاتِ"
      ],
      [
        "🦗",
        "جَرَادَةٌ",
        "Jarādatun",
        "Belalang juta",
        "Daun dan tanaman",
        "أَوْرَاقٌ وَنَبَاتَاتٌ"
      ]
    ]
  },
  {
    "id": "night",
    "title": "Safari Malam",
    "subtitle": "حَيَوَانَاتُ اللَّيْلِ",
    "desc": "Temukan hewan yang aktif saat matahari terbenam.",
    "icon": "🌙",
    "color": "night",
    "items": [
      [
        "🦇",
        "خُفَّاشٌ",
        "Khuffāshun",
        "Kelelawar",
        "Serangga dan buah",
        "حَشَرَاتٌ وَفَاكِهَةٌ"
      ],
      [
        "🦉",
        "بُومَةٌ",
        "Būmatun",
        "Burung hantu",
        "Tikus",
        "فَأْرٌ"
      ],
      [
        "🦔",
        "قُنْفُذٌ",
        "Qunfudhun",
        "Landak",
        "Serangga",
        "حَشَرَاتٌ"
      ],
      [
        "🦝",
        "رَاكُونٌ",
        "Rākūnun",
        "Rakuna",
        "Buah dan serangga",
        "فَاكِهَةٌ وَحَشَرَاتٌ"
      ],
      [
        "🐺",
        "ذِئْبٌ",
        "Dhi’bun",
        "Serigala",
        "Daging",
        "لَحْمٌ"
      ],
      [
        "🦊",
        "ثَعْلَبٌ",
        "Tha‘labun",
        "Rubah",
        "Tikus dan buah",
        "فَأْرٌ وَفَاكِهَةٌ"
      ],
      [
        "🐾",
        "زَبَادٌ",
        "Zabādun",
        "Musang luwak",
        "Buah dan serangga",
        "فَاكِهَةٌ وَحَشَرَاتٌ"
      ],
      [
        "🦔",
        "نِيصٌ",
        "Nīṣun",
        "Landak raya",
        "Akar dan buah",
        "جُذُورٌ وَفَاكِهَةٌ"
      ],
      [
        "🦡",
        "غُرَيْرٌ",
        "Ghurayrun",
        "Luak",
        "Serangga dan hewan kecil",
        "حَشَرَاتٌ وَحَيَوَانَاتٌ صَغِيرَةٌ"
      ],
      [
        "🦊",
        "ثَعْلَبُ الصَّحْرَاءِ",
        "Tha‘labuṣ-ṣaḥrā’i",
        "Rubah fennec",
        "Serangga dan hewan kecil",
        "حَشَرَاتٌ وَحَيَوَانَاتٌ صَغِيرَةٌ"
      ],
      [
        "🐒",
        "تَرْسِيَرٌ",
        "Tarsīrun",
        "Tarsius",
        "Serangga",
        "حَشَرَاتٌ"
      ],
      [
        "🐾",
        "آكِلُ النَّمْلِ الْحَرْشَفِيُّ",
        "Ākilun-namlil-ḥarshafiyyu",
        "Trenggiling",
        "Semut dan rayap",
        "نَمْلٌ وَأَرَضَةٌ"
      ],
      [
        "🐾",
        "أَبُو فُصَيْصَةٍ",
        "Abū Fuṣayṣatin",
        "Oposum",
        "Buah dan serangga",
        "فَاكِهَةٌ وَحَشَرَاتٌ"
      ],
      [
        "🐒",
        "آي آي",
        "Āy Āy",
        "Aye-aye",
        "Larva dan buah",
        "يَرَقَاتٌ وَفَاكِهَةٌ"
      ],
      [
        "🪽",
        "سَبَدٌ",
        "Sabadun",
        "Burung cabak",
        "Serangga malam",
        "حَشَرَاتٌ لَيْلِيَّةٌ"
      ]
    ]
  }
];

const FACILITIES = [
["🎟️","شُبَّاكُ التَّذَاكِرِ","syubbaakut-tadzaakiri","Loket tiket"],["🚪","بَوَّابَةٌ","bawwaabatun","Gerbang"],["🗺️","خَرِيطَةٌ","khariithatun","Peta"],["🧑‍🏫","مُرْشِدٌ","mursyidun","Pemandu"],["🚙","سَيَّارَةٌ","sayyaaratun","Mobil"],["🚌","حَافِلَةٌ","haafilatun","Bus"],["🚂","قِطَارٌ","qithaarun","Kereta"],["🍽️","مَطْعَمٌ","math'amun","Restoran"],["🚻","مِرْحَاضٌ","mirhaadhun","Toilet"],["🛍️","مَتْجَرُ الهَدَايَا","matjarul hadaayaa","Toko suvenir"],["🅿️","مَوْقِفُ السَّيَّارَاتِ","mawqifus-sayyaaraati","Tempat parkir"],["🏥","عِيَادَةٌ","iyaadatun","Klinik"],["🚰","مَاءٌ","maa'un","Air"],["📸","كَامِيرَا","kaamiiraa","Kamera"],["🧺","سَلَّةٌ","sallatun","Keranjang"],["🧭","بُوصَلَةٌ","buushalatun","Kompas"]
];