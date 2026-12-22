// Complete country and territory snapshot from countries.dev.
// Source: https://countries.dev/docs/api/countries
var data = [
  {
    "name": {
      "common": "Afghanistan",
      "official": "Afghanistan"
    },
    "capital": "Kabul",
    "subregion": "Southern Asia",
    "region": "Asia",
    "population": 40218234,
    "flags": {
      "png": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Flag_of_the_Taliban.svg/320px-Flag_of_the_Taliban.svg.png",
      "svg": "https://upload.wikimedia.org/wikipedia/commons/5/5c/Flag_of_the_Taliban.svg"
    },
    "currencies": [
      {
        "code": "AFN",
        "name": "Afghan afghani",
        "symbol": "؋"
      }
    ],
    "languages": [
      {
        "name": "Pashto",
        "iso639_1": "ps",
        "iso639_2": "pus",
        "nativeName": "پښتو"
      },
      {
        "name": "Uzbek",
        "iso639_1": "uz",
        "iso639_2": "uzb",
        "nativeName": "Oʻzbek"
      },
      {
        "name": "Turkmen",
        "iso639_1": "tk",
        "iso639_2": "tuk",
        "nativeName": "Türkmen"
      }
    ]
  },
  {
    "name": {
      "common": "Åland Islands",
      "official": "Åland Islands"
    },
    "capital": "Mariehamn",
    "subregion": "Northern Europe",
    "region": "Europe",
    "population": 28875,
    "flags": {
      "png": "https://flagcdn.com/w320/ax.png",
      "svg": "https://flagcdn.com/ax.svg"
    },
    "currencies": [
      {
        "code": "EUR",
        "name": "Euro",
        "symbol": "€"
      }
    ],
    "languages": [
      {
        "name": "Swedish",
        "iso639_1": "sv",
        "iso639_2": "swe",
        "nativeName": "svenska"
      }
    ]
  },
  {
    "name": {
      "common": "Albania",
      "official": "Albania"
    },
    "capital": "Tirana",
    "subregion": "Southern Europe",
    "region": "Europe",
    "population": 2837743,
    "flags": {
      "png": "https://flagcdn.com/w320/al.png",
      "svg": "https://flagcdn.com/al.svg"
    },
    "currencies": [
      {
        "code": "ALL",
        "name": "Albanian lek",
        "symbol": "L"
      }
    ],
    "languages": [
      {
        "name": "Albanian",
        "iso639_1": "sq",
        "iso639_2": "sqi",
        "nativeName": "Shqip"
      }
    ]
  },
  {
    "name": {
      "common": "Algeria",
      "official": "Algeria"
    },
    "capital": "Algiers",
    "subregion": "Northern Africa",
    "region": "Africa",
    "population": 44700000,
    "flags": {
      "png": "https://flagcdn.com/w320/dz.png",
      "svg": "https://flagcdn.com/dz.svg"
    },
    "currencies": [
      {
        "code": "DZD",
        "name": "Algerian dinar",
        "symbol": "د.ج"
      }
    ],
    "languages": [
      {
        "name": "Arabic",
        "iso639_1": "ar",
        "iso639_2": "ara",
        "nativeName": "العربية"
      }
    ]
  },
  {
    "name": {
      "common": "American Samoa",
      "official": "American Samoa"
    },
    "capital": "Pago Pago",
    "subregion": "Polynesia",
    "region": "Oceania",
    "population": 55197,
    "flags": {
      "png": "https://flagcdn.com/w320/as.png",
      "svg": "https://flagcdn.com/as.svg"
    },
    "currencies": [
      {
        "code": "USD",
        "name": "United States Dollar",
        "symbol": "$"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      },
      {
        "name": "Samoan",
        "iso639_1": "sm",
        "iso639_2": "smo",
        "nativeName": "gagana fa'a Samoa"
      }
    ]
  },
  {
    "name": {
      "common": "Andorra",
      "official": "Andorra"
    },
    "capital": "Andorra la Vella",
    "subregion": "Southern Europe",
    "region": "Europe",
    "population": 77265,
    "flags": {
      "png": "https://flagcdn.com/w320/ad.png",
      "svg": "https://flagcdn.com/ad.svg"
    },
    "currencies": [
      {
        "code": "EUR",
        "name": "Euro",
        "symbol": "€"
      }
    ],
    "languages": [
      {
        "name": "Catalan",
        "iso639_1": "ca",
        "iso639_2": "cat",
        "nativeName": "català"
      }
    ]
  },
  {
    "name": {
      "common": "Angola",
      "official": "Angola"
    },
    "capital": "Luanda",
    "subregion": "Middle Africa",
    "region": "Africa",
    "population": 32866268,
    "flags": {
      "png": "https://flagcdn.com/w320/ao.png",
      "svg": "https://flagcdn.com/ao.svg"
    },
    "currencies": [
      {
        "code": "AOA",
        "name": "Angolan kwanza",
        "symbol": "Kz"
      }
    ],
    "languages": [
      {
        "name": "Portuguese",
        "iso639_1": "pt",
        "iso639_2": "por",
        "nativeName": "Português"
      }
    ]
  },
  {
    "name": {
      "common": "Anguilla",
      "official": "Anguilla"
    },
    "capital": "The Valley",
    "subregion": "Caribbean",
    "region": "Americas",
    "population": 13452,
    "flags": {
      "png": "https://flagcdn.com/w320/ai.png",
      "svg": "https://flagcdn.com/ai.svg"
    },
    "currencies": [
      {
        "code": "XCD",
        "name": "East Caribbean dollar",
        "symbol": "$"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      }
    ]
  },
  {
    "name": {
      "common": "Antarctica",
      "official": "Antarctica"
    },
    "capital": "N/A",
    "subregion": "Antarctica",
    "region": "Antarctic",
    "population": 1000,
    "flags": {
      "png": "https://flagcdn.com/w320/aq.png",
      "svg": "https://flagcdn.com/aq.svg"
    },
    "currencies": [],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      },
      {
        "name": "Russian",
        "iso639_1": "ru",
        "iso639_2": "rus",
        "nativeName": "Русский"
      }
    ]
  },
  {
    "name": {
      "common": "Antigua and Barbuda",
      "official": "Antigua and Barbuda"
    },
    "capital": "Saint John's",
    "subregion": "Caribbean",
    "region": "Americas",
    "population": 97928,
    "flags": {
      "png": "https://flagcdn.com/w320/ag.png",
      "svg": "https://flagcdn.com/ag.svg"
    },
    "currencies": [
      {
        "code": "XCD",
        "name": "East Caribbean dollar",
        "symbol": "$"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      }
    ]
  },
  {
    "name": {
      "common": "Argentina",
      "official": "Argentina"
    },
    "capital": "Buenos Aires",
    "subregion": "South America",
    "region": "Americas",
    "population": 45376763,
    "flags": {
      "png": "https://flagcdn.com/w320/ar.png",
      "svg": "https://flagcdn.com/ar.svg"
    },
    "currencies": [
      {
        "code": "ARS",
        "name": "Argentine peso",
        "symbol": "$"
      }
    ],
    "languages": [
      {
        "name": "Spanish",
        "iso639_1": "es",
        "iso639_2": "spa",
        "nativeName": "Español"
      },
      {
        "name": "Guaraní",
        "iso639_1": "gn",
        "iso639_2": "grn",
        "nativeName": "Avañe'ẽ"
      }
    ]
  },
  {
    "name": {
      "common": "Armenia",
      "official": "Armenia"
    },
    "capital": "Yerevan",
    "subregion": "Western Asia",
    "region": "Asia",
    "population": 2963234,
    "flags": {
      "png": "https://flagcdn.com/w320/am.png",
      "svg": "https://flagcdn.com/am.svg"
    },
    "currencies": [
      {
        "code": "AMD",
        "name": "Armenian dram",
        "symbol": "֏"
      }
    ],
    "languages": [
      {
        "name": "Armenian",
        "iso639_1": "hy",
        "iso639_2": "hye",
        "nativeName": "Հայերեն"
      }
    ]
  },
  {
    "name": {
      "common": "Aruba",
      "official": "Aruba"
    },
    "capital": "Oranjestad",
    "subregion": "Caribbean",
    "region": "Americas",
    "population": 106766,
    "flags": {
      "png": "https://flagcdn.com/w320/aw.png",
      "svg": "https://flagcdn.com/aw.svg"
    },
    "currencies": [
      {
        "code": "AWG",
        "name": "Aruban florin",
        "symbol": "ƒ"
      }
    ],
    "languages": [
      {
        "name": "Dutch",
        "iso639_1": "nl",
        "iso639_2": "nld",
        "nativeName": "Nederlands"
      },
      {
        "name": "(Eastern) Punjabi",
        "iso639_1": "pa",
        "iso639_2": "pan",
        "nativeName": "ਪੰਜਾਬੀ"
      }
    ]
  },
  {
    "name": {
      "common": "Australia",
      "official": "Australia"
    },
    "capital": "Canberra",
    "subregion": "Australia and New Zealand",
    "region": "Oceania",
    "population": 25687041,
    "flags": {
      "png": "https://flagcdn.com/w320/au.png",
      "svg": "https://flagcdn.com/au.svg"
    },
    "currencies": [
      {
        "code": "AUD",
        "name": "Australian dollar",
        "symbol": "$"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      }
    ]
  },
  {
    "name": {
      "common": "Austria",
      "official": "Austria"
    },
    "capital": "Vienna",
    "subregion": "Central Europe",
    "region": "Europe",
    "population": 8917205,
    "flags": {
      "png": "https://flagcdn.com/w320/at.png",
      "svg": "https://flagcdn.com/at.svg"
    },
    "currencies": [
      {
        "code": "EUR",
        "name": "Euro",
        "symbol": "€"
      }
    ],
    "languages": [
      {
        "name": "German",
        "iso639_1": "de",
        "iso639_2": "deu",
        "nativeName": "Deutsch"
      }
    ]
  },
  {
    "name": {
      "common": "Azerbaijan",
      "official": "Azerbaijan"
    },
    "capital": "Baku",
    "subregion": "Western Asia",
    "region": "Asia",
    "population": 10110116,
    "flags": {
      "png": "https://flagcdn.com/w320/az.png",
      "svg": "https://flagcdn.com/az.svg"
    },
    "currencies": [
      {
        "code": "AZN",
        "name": "Azerbaijani manat",
        "symbol": "₼"
      }
    ],
    "languages": [
      {
        "name": "Azerbaijani",
        "iso639_1": "az",
        "iso639_2": "aze",
        "nativeName": "azərbaycan dili"
      }
    ]
  },
  {
    "name": {
      "common": "Bahamas",
      "official": "Bahamas"
    },
    "capital": "Nassau",
    "subregion": "Caribbean",
    "region": "Americas",
    "population": 393248,
    "flags": {
      "png": "https://flagcdn.com/w320/bs.png",
      "svg": "https://flagcdn.com/bs.svg"
    },
    "currencies": [
      {
        "code": "BSD",
        "name": "Bahamian dollar",
        "symbol": "$"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      }
    ]
  },
  {
    "name": {
      "common": "Bahrain",
      "official": "Bahrain"
    },
    "capital": "Manama",
    "subregion": "Western Asia",
    "region": "Asia",
    "population": 1701583,
    "flags": {
      "png": "https://flagcdn.com/w320/bh.png",
      "svg": "https://flagcdn.com/bh.svg"
    },
    "currencies": [
      {
        "code": "BHD",
        "name": "Bahraini dinar",
        "symbol": ".د.ب"
      }
    ],
    "languages": [
      {
        "name": "Arabic",
        "iso639_1": "ar",
        "iso639_2": "ara",
        "nativeName": "العربية"
      }
    ]
  },
  {
    "name": {
      "common": "Bangladesh",
      "official": "Bangladesh"
    },
    "capital": "Dhaka",
    "subregion": "Southern Asia",
    "region": "Asia",
    "population": 164689383,
    "flags": {
      "png": "https://flagcdn.com/w320/bd.png",
      "svg": "https://flagcdn.com/bd.svg"
    },
    "currencies": [
      {
        "code": "BDT",
        "name": "Bangladeshi taka",
        "symbol": "৳"
      }
    ],
    "languages": [
      {
        "name": "Bengali",
        "iso639_1": "bn",
        "iso639_2": "ben",
        "nativeName": "বাংলা"
      }
    ]
  },
  {
    "name": {
      "common": "Barbados",
      "official": "Barbados"
    },
    "capital": "Bridgetown",
    "subregion": "Caribbean",
    "region": "Americas",
    "population": 287371,
    "flags": {
      "png": "https://flagcdn.com/w320/bb.png",
      "svg": "https://flagcdn.com/bb.svg"
    },
    "currencies": [
      {
        "code": "BBD",
        "name": "Barbadian dollar",
        "symbol": "$"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      }
    ]
  },
  {
    "name": {
      "common": "Belarus",
      "official": "Belarus"
    },
    "capital": "Minsk",
    "subregion": "Eastern Europe",
    "region": "Europe",
    "population": 9398861,
    "flags": {
      "png": "https://flagcdn.com/w320/by.png",
      "svg": "https://flagcdn.com/by.svg"
    },
    "currencies": [
      {
        "code": "BYN",
        "name": "New Belarusian ruble",
        "symbol": "Br"
      },
      {
        "code": "BYR",
        "name": "Old Belarusian ruble",
        "symbol": "Br"
      }
    ],
    "languages": [
      {
        "name": "Belarusian",
        "iso639_1": "be",
        "iso639_2": "bel",
        "nativeName": "беларуская мова"
      },
      {
        "name": "Russian",
        "iso639_1": "ru",
        "iso639_2": "rus",
        "nativeName": "Русский"
      }
    ]
  },
  {
    "name": {
      "common": "Belgium",
      "official": "Belgium"
    },
    "capital": "Brussels",
    "subregion": "Western Europe",
    "region": "Europe",
    "population": 11555997,
    "flags": {
      "png": "https://flagcdn.com/w320/be.png",
      "svg": "https://flagcdn.com/be.svg"
    },
    "currencies": [
      {
        "code": "EUR",
        "name": "Euro",
        "symbol": "€"
      }
    ],
    "languages": [
      {
        "name": "Dutch",
        "iso639_1": "nl",
        "iso639_2": "nld",
        "nativeName": "Nederlands"
      },
      {
        "name": "French",
        "iso639_1": "fr",
        "iso639_2": "fra",
        "nativeName": "français"
      },
      {
        "name": "German",
        "iso639_1": "de",
        "iso639_2": "deu",
        "nativeName": "Deutsch"
      }
    ]
  },
  {
    "name": {
      "common": "Belize",
      "official": "Belize"
    },
    "capital": "Belmopan",
    "subregion": "Central America",
    "region": "Americas",
    "population": 397621,
    "flags": {
      "png": "https://flagcdn.com/w320/bz.png",
      "svg": "https://flagcdn.com/bz.svg"
    },
    "currencies": [
      {
        "code": "BZD",
        "name": "Belize dollar",
        "symbol": "$"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      },
      {
        "name": "Spanish",
        "iso639_1": "es",
        "iso639_2": "spa",
        "nativeName": "Español"
      }
    ]
  },
  {
    "name": {
      "common": "Benin",
      "official": "Benin"
    },
    "capital": "Porto-Novo",
    "subregion": "Western Africa",
    "region": "Africa",
    "population": 12123198,
    "flags": {
      "png": "https://flagcdn.com/w320/bj.png",
      "svg": "https://flagcdn.com/bj.svg"
    },
    "currencies": [
      {
        "code": "XOF",
        "name": "West African CFA franc",
        "symbol": "Fr"
      }
    ],
    "languages": [
      {
        "name": "French",
        "iso639_1": "fr",
        "iso639_2": "fra",
        "nativeName": "français"
      }
    ]
  },
  {
    "name": {
      "common": "Bermuda",
      "official": "Bermuda"
    },
    "capital": "Hamilton",
    "subregion": "Northern America",
    "region": "Americas",
    "population": 63903,
    "flags": {
      "png": "https://flagcdn.com/w320/bm.png",
      "svg": "https://flagcdn.com/bm.svg"
    },
    "currencies": [
      {
        "code": "BMD",
        "name": "Bermudian dollar",
        "symbol": "$"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      }
    ]
  },
  {
    "name": {
      "common": "Bhutan",
      "official": "Bhutan"
    },
    "capital": "Thimphu",
    "subregion": "Southern Asia",
    "region": "Asia",
    "population": 771612,
    "flags": {
      "png": "https://flagcdn.com/w320/bt.png",
      "svg": "https://flagcdn.com/bt.svg"
    },
    "currencies": [
      {
        "code": "BTN",
        "name": "Bhutanese ngultrum",
        "symbol": "Nu."
      },
      {
        "code": "INR",
        "name": "Indian rupee",
        "symbol": "₹"
      }
    ],
    "languages": [
      {
        "name": "Dzongkha",
        "iso639_1": "dz",
        "iso639_2": "dzo",
        "nativeName": "རྫོང་ཁ"
      }
    ]
  },
  {
    "name": {
      "common": "Bolivia (Plurinational State of)",
      "official": "Bolivia (Plurinational State of)"
    },
    "capital": "Sucre",
    "subregion": "South America",
    "region": "Americas",
    "population": 11673029,
    "flags": {
      "png": "https://flagcdn.com/w320/bo.png",
      "svg": "https://flagcdn.com/bo.svg"
    },
    "currencies": [
      {
        "code": "BOB",
        "name": "Bolivian boliviano",
        "symbol": "Bs."
      }
    ],
    "languages": [
      {
        "name": "Spanish",
        "iso639_1": "es",
        "iso639_2": "spa",
        "nativeName": "Español"
      },
      {
        "name": "Aymara",
        "iso639_1": "ay",
        "iso639_2": "aym",
        "nativeName": "aymar aru"
      },
      {
        "name": "Quechua",
        "iso639_1": "qu",
        "iso639_2": "que",
        "nativeName": "Runa Simi"
      }
    ]
  },
  {
    "name": {
      "common": "Bonaire, Sint Eustatius and Saba",
      "official": "Bonaire, Sint Eustatius and Saba"
    },
    "capital": "Kralendijk",
    "subregion": "Caribbean",
    "region": "Americas",
    "population": 17408,
    "flags": {
      "png": "https://flagcdn.com/w320/bq.png",
      "svg": "https://flagcdn.com/bq.svg"
    },
    "currencies": [
      {
        "code": "USD",
        "name": "United States dollar",
        "symbol": "$"
      }
    ],
    "languages": [
      {
        "name": "Dutch",
        "iso639_1": "nl",
        "iso639_2": "nld",
        "nativeName": "Nederlands"
      }
    ]
  },
  {
    "name": {
      "common": "Bosnia and Herzegovina",
      "official": "Bosnia and Herzegovina"
    },
    "capital": "Sarajevo",
    "subregion": "Southern Europe",
    "region": "Europe",
    "population": 3280815,
    "flags": {
      "png": "https://flagcdn.com/w320/ba.png",
      "svg": "https://flagcdn.com/ba.svg"
    },
    "currencies": [
      {
        "code": "BAM",
        "name": "Bosnia and Herzegovina convertible mark",
        "symbol": "KM"
      }
    ],
    "languages": [
      {
        "name": "Bosnian",
        "iso639_1": "bs",
        "iso639_2": "bos",
        "nativeName": "bosanski jezik"
      },
      {
        "name": "Croatian",
        "iso639_1": "hr",
        "iso639_2": "hrv",
        "nativeName": "hrvatski jezik"
      },
      {
        "name": "Serbian",
        "iso639_1": "sr",
        "iso639_2": "srp",
        "nativeName": "српски језик"
      }
    ]
  },
  {
    "name": {
      "common": "Botswana",
      "official": "Botswana"
    },
    "capital": "Gaborone",
    "subregion": "Southern Africa",
    "region": "Africa",
    "population": 2351625,
    "flags": {
      "png": "https://flagcdn.com/w320/bw.png",
      "svg": "https://flagcdn.com/bw.svg"
    },
    "currencies": [
      {
        "code": "BWP",
        "name": "Botswana pula",
        "symbol": "P"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      },
      {
        "name": "Tswana",
        "iso639_1": "tn",
        "iso639_2": "tsn",
        "nativeName": "Setswana"
      }
    ]
  },
  {
    "name": {
      "common": "Bouvet Island",
      "official": "Bouvet Island"
    },
    "capital": "N/A",
    "subregion": "South Antarctic Ocean",
    "region": "Antarctic Ocean",
    "population": 0,
    "flags": {
      "png": "https://flagcdn.com/w320/bv.png",
      "svg": "https://flagcdn.com/bv.svg"
    },
    "currencies": [
      {
        "code": "NOK",
        "name": "Norwegian krone",
        "symbol": "kr"
      }
    ],
    "languages": [
      {
        "name": "Norwegian",
        "iso639_1": "no",
        "iso639_2": "nor",
        "nativeName": "Norsk"
      },
      {
        "name": "Norwegian Bokmål",
        "iso639_1": "nb",
        "iso639_2": "nob",
        "nativeName": "Norsk bokmål"
      },
      {
        "name": "Norwegian Nynorsk",
        "iso639_1": "nn",
        "iso639_2": "nno",
        "nativeName": "Norsk nynorsk"
      }
    ]
  },
  {
    "name": {
      "common": "Brazil",
      "official": "Brazil"
    },
    "capital": "Brasília",
    "subregion": "South America",
    "region": "Americas",
    "population": 212559409,
    "flags": {
      "png": "https://flagcdn.com/w320/br.png",
      "svg": "https://flagcdn.com/br.svg"
    },
    "currencies": [
      {
        "code": "BRL",
        "name": "Brazilian real",
        "symbol": "R$"
      }
    ],
    "languages": [
      {
        "name": "Portuguese",
        "iso639_1": "pt",
        "iso639_2": "por",
        "nativeName": "Português"
      }
    ]
  },
  {
    "name": {
      "common": "British Indian Ocean Territory",
      "official": "British Indian Ocean Territory"
    },
    "capital": "Diego Garcia",
    "subregion": "Eastern Africa",
    "region": "Africa",
    "population": 3000,
    "flags": {
      "png": "https://flagcdn.com/w320/io.png",
      "svg": "https://flagcdn.com/io.svg"
    },
    "currencies": [
      {
        "code": "USD",
        "name": "United States dollar",
        "symbol": "$"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      }
    ]
  },
  {
    "name": {
      "common": "Brunei Darussalam",
      "official": "Brunei Darussalam"
    },
    "capital": "Bandar Seri Begawan",
    "subregion": "South-Eastern Asia",
    "region": "Asia",
    "population": 437483,
    "flags": {
      "png": "https://flagcdn.com/w320/bn.png",
      "svg": "https://flagcdn.com/bn.svg"
    },
    "currencies": [
      {
        "code": "BND",
        "name": "Brunei dollar",
        "symbol": "$"
      },
      {
        "code": "SGD",
        "name": "Singapore dollar",
        "symbol": "$"
      }
    ],
    "languages": [
      {
        "name": "Malay",
        "iso639_1": "ms",
        "iso639_2": "msa",
        "nativeName": "bahasa Melayu"
      }
    ]
  },
  {
    "name": {
      "common": "Bulgaria",
      "official": "Bulgaria"
    },
    "capital": "Sofia",
    "subregion": "Eastern Europe",
    "region": "Europe",
    "population": 6927288,
    "flags": {
      "png": "https://flagcdn.com/w320/bg.png",
      "svg": "https://flagcdn.com/bg.svg"
    },
    "currencies": [
      {
        "code": "BGN",
        "name": "Bulgarian lev",
        "symbol": "лв"
      }
    ],
    "languages": [
      {
        "name": "Bulgarian",
        "iso639_1": "bg",
        "iso639_2": "bul",
        "nativeName": "български език"
      }
    ]
  },
  {
    "name": {
      "common": "Burkina Faso",
      "official": "Burkina Faso"
    },
    "capital": "Ouagadougou",
    "subregion": "Western Africa",
    "region": "Africa",
    "population": 20903278,
    "flags": {
      "png": "https://flagcdn.com/w320/bf.png",
      "svg": "https://flagcdn.com/bf.svg"
    },
    "currencies": [
      {
        "code": "XOF",
        "name": "West African CFA franc",
        "symbol": "Fr"
      }
    ],
    "languages": [
      {
        "name": "French",
        "iso639_1": "fr",
        "iso639_2": "fra",
        "nativeName": "français"
      },
      {
        "name": "Fula",
        "iso639_1": "ff",
        "iso639_2": "ful",
        "nativeName": "Fulfulde"
      }
    ]
  },
  {
    "name": {
      "common": "Burundi",
      "official": "Burundi"
    },
    "capital": "Gitega",
    "subregion": "Eastern Africa",
    "region": "Africa",
    "population": 11890781,
    "flags": {
      "png": "https://flagcdn.com/w320/bi.png",
      "svg": "https://flagcdn.com/bi.svg"
    },
    "currencies": [
      {
        "code": "BIF",
        "name": "Burundian franc",
        "symbol": "Fr"
      }
    ],
    "languages": [
      {
        "name": "French",
        "iso639_1": "fr",
        "iso639_2": "fra",
        "nativeName": "français"
      },
      {
        "name": "Kirundi",
        "iso639_1": "rn",
        "iso639_2": "run",
        "nativeName": "Ikirundi"
      }
    ]
  },
  {
    "name": {
      "common": "Cabo Verde",
      "official": "Cabo Verde"
    },
    "capital": "Praia",
    "subregion": "Western Africa",
    "region": "Africa",
    "population": 555988,
    "flags": {
      "png": "https://flagcdn.com/w320/cv.png",
      "svg": "https://flagcdn.com/cv.svg"
    },
    "currencies": [
      {
        "code": "CVE",
        "name": "Cape Verdean escudo",
        "symbol": "Esc"
      }
    ],
    "languages": [
      {
        "name": "Portuguese",
        "iso639_1": "pt",
        "iso639_2": "por",
        "nativeName": "Português"
      }
    ]
  },
  {
    "name": {
      "common": "Cambodia",
      "official": "Cambodia"
    },
    "capital": "Phnom Penh",
    "subregion": "South-Eastern Asia",
    "region": "Asia",
    "population": 16718971,
    "flags": {
      "png": "https://flagcdn.com/w320/kh.png",
      "svg": "https://flagcdn.com/kh.svg"
    },
    "currencies": [
      {
        "code": "KHR",
        "name": "Cambodian riel",
        "symbol": "៛"
      },
      {
        "code": "USD",
        "name": "United States dollar",
        "symbol": "$"
      }
    ],
    "languages": [
      {
        "name": "Khmer",
        "iso639_1": "km",
        "iso639_2": "khm",
        "nativeName": "ខ្មែរ"
      }
    ]
  },
  {
    "name": {
      "common": "Cameroon",
      "official": "Cameroon"
    },
    "capital": "Yaoundé",
    "subregion": "Middle Africa",
    "region": "Africa",
    "population": 26545864,
    "flags": {
      "png": "https://flagcdn.com/w320/cm.png",
      "svg": "https://flagcdn.com/cm.svg"
    },
    "currencies": [
      {
        "code": "XAF",
        "name": "Central African CFA franc",
        "symbol": "Fr"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      },
      {
        "name": "French",
        "iso639_1": "fr",
        "iso639_2": "fra",
        "nativeName": "français"
      }
    ]
  },
  {
    "name": {
      "common": "Canada",
      "official": "Canada"
    },
    "capital": "Ottawa",
    "subregion": "Northern America",
    "region": "Americas",
    "population": 38005238,
    "flags": {
      "png": "https://flagcdn.com/w320/ca.png",
      "svg": "https://flagcdn.com/ca.svg"
    },
    "currencies": [
      {
        "code": "CAD",
        "name": "Canadian dollar",
        "symbol": "$"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      },
      {
        "name": "French",
        "iso639_1": "fr",
        "iso639_2": "fra",
        "nativeName": "français"
      }
    ]
  },
  {
    "name": {
      "common": "Cayman Islands",
      "official": "Cayman Islands"
    },
    "capital": "George Town",
    "subregion": "Caribbean",
    "region": "Americas",
    "population": 65720,
    "flags": {
      "png": "https://flagcdn.com/w320/ky.png",
      "svg": "https://flagcdn.com/ky.svg"
    },
    "currencies": [
      {
        "code": "KYD",
        "name": "Cayman Islands dollar",
        "symbol": "$"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      }
    ]
  },
  {
    "name": {
      "common": "Central African Republic",
      "official": "Central African Republic"
    },
    "capital": "Bangui",
    "subregion": "Middle Africa",
    "region": "Africa",
    "population": 4829764,
    "flags": {
      "png": "https://flagcdn.com/w320/cf.png",
      "svg": "https://flagcdn.com/cf.svg"
    },
    "currencies": [
      {
        "code": "XAF",
        "name": "Central African CFA franc",
        "symbol": "Fr"
      }
    ],
    "languages": [
      {
        "name": "French",
        "iso639_1": "fr",
        "iso639_2": "fra",
        "nativeName": "français"
      },
      {
        "name": "Sango",
        "iso639_1": "sg",
        "iso639_2": "sag",
        "nativeName": "yângâ tî sängö"
      }
    ]
  },
  {
    "name": {
      "common": "Chad",
      "official": "Chad"
    },
    "capital": "N'Djamena",
    "subregion": "Middle Africa",
    "region": "Africa",
    "population": 16425859,
    "flags": {
      "png": "https://flagcdn.com/w320/td.png",
      "svg": "https://flagcdn.com/td.svg"
    },
    "currencies": [
      {
        "code": "XAF",
        "name": "Central African CFA franc",
        "symbol": "Fr"
      }
    ],
    "languages": [
      {
        "name": "French",
        "iso639_1": "fr",
        "iso639_2": "fra",
        "nativeName": "français"
      },
      {
        "name": "Arabic",
        "iso639_1": "ar",
        "iso639_2": "ara",
        "nativeName": "العربية"
      }
    ]
  },
  {
    "name": {
      "common": "Chile",
      "official": "Chile"
    },
    "capital": "Santiago",
    "subregion": "South America",
    "region": "Americas",
    "population": 19116209,
    "flags": {
      "png": "https://flagcdn.com/w320/cl.png",
      "svg": "https://flagcdn.com/cl.svg"
    },
    "currencies": [
      {
        "code": "CLP",
        "name": "Chilean peso",
        "symbol": "$"
      }
    ],
    "languages": [
      {
        "name": "Spanish",
        "iso639_1": "es",
        "iso639_2": "spa",
        "nativeName": "Español"
      }
    ]
  },
  {
    "name": {
      "common": "China",
      "official": "China"
    },
    "capital": "Beijing",
    "subregion": "Eastern Asia",
    "region": "Asia",
    "population": 1402112000,
    "flags": {
      "png": "https://flagcdn.com/w320/cn.png",
      "svg": "https://flagcdn.com/cn.svg"
    },
    "currencies": [
      {
        "code": "CNY",
        "name": "Chinese yuan",
        "symbol": "¥"
      }
    ],
    "languages": [
      {
        "name": "Chinese",
        "iso639_1": "zh",
        "iso639_2": "zho",
        "nativeName": "中文 (Zhōngwén)"
      }
    ]
  },
  {
    "name": {
      "common": "Christmas Island",
      "official": "Christmas Island"
    },
    "capital": "Flying Fish Cove",
    "subregion": "Australia and New Zealand",
    "region": "Oceania",
    "population": 2072,
    "flags": {
      "png": "https://flagcdn.com/w320/cx.png",
      "svg": "https://flagcdn.com/cx.svg"
    },
    "currencies": [
      {
        "code": "AUD",
        "name": "Australian dollar",
        "symbol": "$"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      }
    ]
  },
  {
    "name": {
      "common": "Cocos (Keeling) Islands",
      "official": "Cocos (Keeling) Islands"
    },
    "capital": "West Island",
    "subregion": "Australia and New Zealand",
    "region": "Oceania",
    "population": 550,
    "flags": {
      "png": "https://flagcdn.com/w320/cc.png",
      "svg": "https://flagcdn.com/cc.svg"
    },
    "currencies": [
      {
        "code": "AUD",
        "name": "Australian dollar",
        "symbol": "$"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      }
    ]
  },
  {
    "name": {
      "common": "Colombia",
      "official": "Colombia"
    },
    "capital": "Bogotá",
    "subregion": "South America",
    "region": "Americas",
    "population": 50882884,
    "flags": {
      "png": "https://flagcdn.com/w320/co.png",
      "svg": "https://flagcdn.com/co.svg"
    },
    "currencies": [
      {
        "code": "COP",
        "name": "Colombian peso",
        "symbol": "$"
      }
    ],
    "languages": [
      {
        "name": "Spanish",
        "iso639_1": "es",
        "iso639_2": "spa",
        "nativeName": "Español"
      }
    ]
  },
  {
    "name": {
      "common": "Comoros",
      "official": "Comoros"
    },
    "capital": "Moroni",
    "subregion": "Eastern Africa",
    "region": "Africa",
    "population": 869595,
    "flags": {
      "png": "https://flagcdn.com/w320/km.png",
      "svg": "https://flagcdn.com/km.svg"
    },
    "currencies": [
      {
        "code": "KMF",
        "name": "Comorian franc",
        "symbol": "Fr"
      }
    ],
    "languages": [
      {
        "name": "Arabic",
        "iso639_1": "ar",
        "iso639_2": "ara",
        "nativeName": "العربية"
      },
      {
        "name": "French",
        "iso639_1": "fr",
        "iso639_2": "fra",
        "nativeName": "français"
      }
    ]
  },
  {
    "name": {
      "common": "Congo",
      "official": "Congo"
    },
    "capital": "Brazzaville",
    "subregion": "Middle Africa",
    "region": "Africa",
    "population": 5518092,
    "flags": {
      "png": "https://flagcdn.com/w320/cg.png",
      "svg": "https://flagcdn.com/cg.svg"
    },
    "currencies": [
      {
        "code": "XAF",
        "name": "Central African CFA franc",
        "symbol": "Fr"
      }
    ],
    "languages": [
      {
        "name": "French",
        "iso639_1": "fr",
        "iso639_2": "fra",
        "nativeName": "français"
      },
      {
        "name": "Lingala",
        "iso639_1": "ln",
        "iso639_2": "lin",
        "nativeName": "Lingála"
      }
    ]
  },
  {
    "name": {
      "common": "Congo (Democratic Republic of the)",
      "official": "Congo (Democratic Republic of the)"
    },
    "capital": "Kinshasa",
    "subregion": "Middle Africa",
    "region": "Africa",
    "population": 89561404,
    "flags": {
      "png": "https://flagcdn.com/w320/cd.png",
      "svg": "https://flagcdn.com/cd.svg"
    },
    "currencies": [
      {
        "code": "CDF",
        "name": "Congolese franc",
        "symbol": "Fr"
      }
    ],
    "languages": [
      {
        "name": "French",
        "iso639_1": "fr",
        "iso639_2": "fra",
        "nativeName": "français"
      },
      {
        "name": "Lingala",
        "iso639_1": "ln",
        "iso639_2": "lin",
        "nativeName": "Lingála"
      },
      {
        "name": "Kongo",
        "iso639_1": "kg",
        "iso639_2": "kon",
        "nativeName": "Kikongo"
      },
      {
        "name": "Swahili",
        "iso639_1": "sw",
        "iso639_2": "swa",
        "nativeName": "Kiswahili"
      },
      {
        "name": "Luba-Katanga",
        "iso639_1": "lu",
        "iso639_2": "lub",
        "nativeName": "Tshiluba"
      }
    ]
  },
  {
    "name": {
      "common": "Cook Islands",
      "official": "Cook Islands"
    },
    "capital": "Avarua",
    "subregion": "Polynesia",
    "region": "Oceania",
    "population": 18100,
    "flags": {
      "png": "https://flagcdn.com/w320/ck.png",
      "svg": "https://flagcdn.com/ck.svg"
    },
    "currencies": [
      {
        "code": "NZD",
        "name": "New Zealand dollar",
        "symbol": "$"
      },
      {
        "code": "CKD",
        "name": "Cook Islands dollar",
        "symbol": "$"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      },
      {
        "name": "Cook Islands Māori",
        "iso639_2": "rar",
        "nativeName": "Māori"
      }
    ]
  },
  {
    "name": {
      "common": "Costa Rica",
      "official": "Costa Rica"
    },
    "capital": "San José",
    "subregion": "Central America",
    "region": "Americas",
    "population": 5094114,
    "flags": {
      "png": "https://flagcdn.com/w320/cr.png",
      "svg": "https://flagcdn.com/cr.svg"
    },
    "currencies": [
      {
        "code": "CRC",
        "name": "Costa Rican colón",
        "symbol": "₡"
      }
    ],
    "languages": [
      {
        "name": "Spanish",
        "iso639_1": "es",
        "iso639_2": "spa",
        "nativeName": "Español"
      }
    ]
  },
  {
    "name": {
      "common": "Croatia",
      "official": "Croatia"
    },
    "capital": "Zagreb",
    "subregion": "Southern Europe",
    "region": "Europe",
    "population": 4047200,
    "flags": {
      "png": "https://flagcdn.com/w320/hr.png",
      "svg": "https://flagcdn.com/hr.svg"
    },
    "currencies": [
      {
        "code": "EUR",
        "name": "Euro",
        "symbol": "€"
      }
    ],
    "languages": [
      {
        "name": "Croatian",
        "iso639_1": "hr",
        "iso639_2": "hrv",
        "nativeName": "hrvatski jezik"
      }
    ]
  },
  {
    "name": {
      "common": "Cuba",
      "official": "Cuba"
    },
    "capital": "Havana",
    "subregion": "Caribbean",
    "region": "Americas",
    "population": 11326616,
    "flags": {
      "png": "https://flagcdn.com/w320/cu.png",
      "svg": "https://flagcdn.com/cu.svg"
    },
    "currencies": [
      {
        "code": "CUC",
        "name": "Cuban convertible peso",
        "symbol": "$"
      },
      {
        "code": "CUP",
        "name": "Cuban peso",
        "symbol": "$"
      }
    ],
    "languages": [
      {
        "name": "Spanish",
        "iso639_1": "es",
        "iso639_2": "spa",
        "nativeName": "Español"
      }
    ]
  },
  {
    "name": {
      "common": "Curaçao",
      "official": "Curaçao"
    },
    "capital": "Willemstad",
    "subregion": "Caribbean",
    "region": "Americas",
    "population": 155014,
    "flags": {
      "png": "https://flagcdn.com/w320/cw.png",
      "svg": "https://flagcdn.com/cw.svg"
    },
    "currencies": [
      {
        "code": "ANG",
        "name": "Netherlands Antillean guilder",
        "symbol": "ƒ"
      }
    ],
    "languages": [
      {
        "name": "Dutch",
        "iso639_1": "nl",
        "iso639_2": "nld",
        "nativeName": "Nederlands"
      },
      {
        "name": "(Eastern) Punjabi",
        "iso639_1": "pa",
        "iso639_2": "pan",
        "nativeName": "ਪੰਜਾਬੀ"
      },
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      }
    ]
  },
  {
    "name": {
      "common": "Cyprus",
      "official": "Cyprus"
    },
    "capital": "Nicosia",
    "subregion": "Southern Europe",
    "region": "Europe",
    "population": 1207361,
    "flags": {
      "png": "https://flagcdn.com/w320/cy.png",
      "svg": "https://flagcdn.com/cy.svg"
    },
    "currencies": [
      {
        "code": "EUR",
        "name": "Euro",
        "symbol": "€"
      }
    ],
    "languages": [
      {
        "name": "Greek (modern)",
        "iso639_1": "el",
        "iso639_2": "ell",
        "nativeName": "ελληνικά"
      },
      {
        "name": "Turkish",
        "iso639_1": "tr",
        "iso639_2": "tur",
        "nativeName": "Türkçe"
      },
      {
        "name": "Armenian",
        "iso639_1": "hy",
        "iso639_2": "hye",
        "nativeName": "Հայերեն"
      }
    ]
  },
  {
    "name": {
      "common": "Czech Republic",
      "official": "Czech Republic"
    },
    "capital": "Prague",
    "subregion": "Central Europe",
    "region": "Europe",
    "population": 10698896,
    "flags": {
      "png": "https://flagcdn.com/w320/cz.png",
      "svg": "https://flagcdn.com/cz.svg"
    },
    "currencies": [
      {
        "code": "CZK",
        "name": "Czech koruna",
        "symbol": "Kč"
      }
    ],
    "languages": [
      {
        "name": "Czech",
        "iso639_1": "cs",
        "iso639_2": "ces",
        "nativeName": "čeština"
      },
      {
        "name": "Slovak",
        "iso639_1": "sk",
        "iso639_2": "slk",
        "nativeName": "slovenčina"
      }
    ]
  },
  {
    "name": {
      "common": "Denmark",
      "official": "Denmark"
    },
    "capital": "Copenhagen",
    "subregion": "Northern Europe",
    "region": "Europe",
    "population": 5831404,
    "flags": {
      "png": "https://flagcdn.com/w320/dk.png",
      "svg": "https://flagcdn.com/dk.svg"
    },
    "currencies": [
      {
        "code": "DKK",
        "name": "Danish krone",
        "symbol": "kr"
      }
    ],
    "languages": [
      {
        "name": "Danish",
        "iso639_1": "da",
        "iso639_2": "dan",
        "nativeName": "dansk"
      }
    ]
  },
  {
    "name": {
      "common": "Djibouti",
      "official": "Djibouti"
    },
    "capital": "Djibouti",
    "subregion": "Eastern Africa",
    "region": "Africa",
    "population": 988002,
    "flags": {
      "png": "https://flagcdn.com/w320/dj.png",
      "svg": "https://flagcdn.com/dj.svg"
    },
    "currencies": [
      {
        "code": "DJF",
        "name": "Djiboutian franc",
        "symbol": "Fr"
      }
    ],
    "languages": [
      {
        "name": "French",
        "iso639_1": "fr",
        "iso639_2": "fra",
        "nativeName": "français"
      },
      {
        "name": "Arabic",
        "iso639_1": "ar",
        "iso639_2": "ara",
        "nativeName": "العربية"
      }
    ]
  },
  {
    "name": {
      "common": "Dominica",
      "official": "Dominica"
    },
    "capital": "Roseau",
    "subregion": "Caribbean",
    "region": "Americas",
    "population": 71991,
    "flags": {
      "png": "https://flagcdn.com/w320/dm.png",
      "svg": "https://flagcdn.com/dm.svg"
    },
    "currencies": [
      {
        "code": "XCD",
        "name": "East Caribbean dollar",
        "symbol": "$"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      }
    ]
  },
  {
    "name": {
      "common": "Dominican Republic",
      "official": "Dominican Republic"
    },
    "capital": "Santo Domingo",
    "subregion": "Caribbean",
    "region": "Americas",
    "population": 10847904,
    "flags": {
      "png": "https://flagcdn.com/w320/do.png",
      "svg": "https://flagcdn.com/do.svg"
    },
    "currencies": [
      {
        "code": "DOP",
        "name": "Dominican peso",
        "symbol": "$"
      }
    ],
    "languages": [
      {
        "name": "Spanish",
        "iso639_1": "es",
        "iso639_2": "spa",
        "nativeName": "Español"
      }
    ]
  },
  {
    "name": {
      "common": "Ecuador",
      "official": "Ecuador"
    },
    "capital": "Quito",
    "subregion": "South America",
    "region": "Americas",
    "population": 17643060,
    "flags": {
      "png": "https://flagcdn.com/w320/ec.png",
      "svg": "https://flagcdn.com/ec.svg"
    },
    "currencies": [
      {
        "code": "USD",
        "name": "United States dollar",
        "symbol": "$"
      }
    ],
    "languages": [
      {
        "name": "Spanish",
        "iso639_1": "es",
        "iso639_2": "spa",
        "nativeName": "Español"
      }
    ]
  },
  {
    "name": {
      "common": "Egypt",
      "official": "Egypt"
    },
    "capital": "Cairo",
    "subregion": "Northern Africa",
    "region": "Africa",
    "population": 102334403,
    "flags": {
      "png": "https://flagcdn.com/w320/eg.png",
      "svg": "https://flagcdn.com/eg.svg"
    },
    "currencies": [
      {
        "code": "EGP",
        "name": "Egyptian pound",
        "symbol": "£"
      }
    ],
    "languages": [
      {
        "name": "Arabic",
        "iso639_1": "ar",
        "iso639_2": "ara",
        "nativeName": "العربية"
      }
    ]
  },
  {
    "name": {
      "common": "El Salvador",
      "official": "El Salvador"
    },
    "capital": "San Salvador",
    "subregion": "Central America",
    "region": "Americas",
    "population": 6486201,
    "flags": {
      "png": "https://flagcdn.com/w320/sv.png",
      "svg": "https://flagcdn.com/sv.svg"
    },
    "currencies": [
      {
        "code": "USD",
        "name": "United States dollar",
        "symbol": "$"
      }
    ],
    "languages": [
      {
        "name": "Spanish",
        "iso639_1": "es",
        "iso639_2": "spa",
        "nativeName": "Español"
      }
    ]
  },
  {
    "name": {
      "common": "Equatorial Guinea",
      "official": "Equatorial Guinea"
    },
    "capital": "Malabo",
    "subregion": "Middle Africa",
    "region": "Africa",
    "population": 1402985,
    "flags": {
      "png": "https://flagcdn.com/w320/gq.png",
      "svg": "https://flagcdn.com/gq.svg"
    },
    "currencies": [
      {
        "code": "XAF",
        "name": "Central African CFA franc",
        "symbol": "Fr"
      }
    ],
    "languages": [
      {
        "name": "Spanish",
        "iso639_1": "es",
        "iso639_2": "spa",
        "nativeName": "Español"
      },
      {
        "name": "French",
        "iso639_1": "fr",
        "iso639_2": "fra",
        "nativeName": "français"
      },
      {
        "name": "Portuguese",
        "iso639_1": "pt",
        "iso639_2": "por",
        "nativeName": "Português"
      },
      {
        "name": "Fang",
        "iso639_2": "fan",
        "nativeName": "Fang"
      }
    ]
  },
  {
    "name": {
      "common": "Eritrea",
      "official": "Eritrea"
    },
    "capital": "Asmara",
    "subregion": "Eastern Africa",
    "region": "Africa",
    "population": 5352000,
    "flags": {
      "png": "https://flagcdn.com/w320/er.png",
      "svg": "https://flagcdn.com/er.svg"
    },
    "currencies": [
      {
        "code": "ERN",
        "name": "Eritrean nakfa",
        "symbol": "Nfk"
      }
    ],
    "languages": [
      {
        "name": "Tigrinya",
        "iso639_1": "ti",
        "iso639_2": "tir",
        "nativeName": "ትግርኛ"
      },
      {
        "name": "Arabic",
        "iso639_1": "ar",
        "iso639_2": "ara",
        "nativeName": "العربية"
      },
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      },
      {
        "name": "Tigre",
        "iso639_2": "tig",
        "nativeName": "ትግረ"
      },
      {
        "name": "Kunama",
        "iso639_2": "kun",
        "nativeName": "Kunama"
      },
      {
        "name": "Saho",
        "iso639_2": "ssy",
        "nativeName": "Saho"
      },
      {
        "name": "Bilen",
        "iso639_2": "byn",
        "nativeName": "ብሊና"
      },
      {
        "name": "Nara",
        "iso639_2": "nrb",
        "nativeName": "Nara"
      },
      {
        "name": "Afar",
        "iso639_1": "aa",
        "iso639_2": "aar",
        "nativeName": "Afar"
      }
    ]
  },
  {
    "name": {
      "common": "Estonia",
      "official": "Estonia"
    },
    "capital": "Tallinn",
    "subregion": "Northern Europe",
    "region": "Europe",
    "population": 1331057,
    "flags": {
      "png": "https://flagcdn.com/w320/ee.png",
      "svg": "https://flagcdn.com/ee.svg"
    },
    "currencies": [
      {
        "code": "EUR",
        "name": "Euro",
        "symbol": "€"
      }
    ],
    "languages": [
      {
        "name": "Estonian",
        "iso639_1": "et",
        "iso639_2": "est",
        "nativeName": "eesti"
      }
    ]
  },
  {
    "name": {
      "common": "Ethiopia",
      "official": "Ethiopia"
    },
    "capital": "Addis Ababa",
    "subregion": "Eastern Africa",
    "region": "Africa",
    "population": 114963583,
    "flags": {
      "png": "https://flagcdn.com/w320/et.png",
      "svg": "https://flagcdn.com/et.svg"
    },
    "currencies": [
      {
        "code": "ETB",
        "name": "Ethiopian birr",
        "symbol": "Br"
      }
    ],
    "languages": [
      {
        "name": "Amharic",
        "iso639_1": "am",
        "iso639_2": "amh",
        "nativeName": "አማርኛ"
      }
    ]
  },
  {
    "name": {
      "common": "Falkland Islands (Malvinas)",
      "official": "Falkland Islands (Malvinas)"
    },
    "capital": "Stanley",
    "subregion": "South America",
    "region": "Americas",
    "population": 2563,
    "flags": {
      "png": "https://flagcdn.com/w320/fk.png",
      "svg": "https://flagcdn.com/fk.svg"
    },
    "currencies": [
      {
        "code": "FKP",
        "name": "Falkland Islands pound",
        "symbol": "£"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      }
    ]
  },
  {
    "name": {
      "common": "Faroe Islands",
      "official": "Faroe Islands"
    },
    "capital": "Tórshavn",
    "subregion": "Northern Europe",
    "region": "Europe",
    "population": 48865,
    "flags": {
      "png": "https://flagcdn.com/w320/fo.png",
      "svg": "https://flagcdn.com/fo.svg"
    },
    "currencies": [
      {
        "code": "DKK",
        "name": "Danish krone",
        "symbol": "kr"
      },
      {
        "code": "FOK",
        "name": "Faroese króna",
        "symbol": "kr"
      }
    ],
    "languages": [
      {
        "name": "Faroese",
        "iso639_1": "fo",
        "iso639_2": "fao",
        "nativeName": "føroyskt"
      }
    ]
  },
  {
    "name": {
      "common": "Fiji",
      "official": "Fiji"
    },
    "capital": "Suva",
    "subregion": "Melanesia",
    "region": "Oceania",
    "population": 896444,
    "flags": {
      "png": "https://flagcdn.com/w320/fj.png",
      "svg": "https://flagcdn.com/fj.svg"
    },
    "currencies": [
      {
        "code": "FJD",
        "name": "Fijian dollar",
        "symbol": "$"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      },
      {
        "name": "Fijian",
        "iso639_1": "fj",
        "iso639_2": "fij",
        "nativeName": "vosa Vakaviti"
      },
      {
        "name": "Fiji Hindi",
        "iso639_2": "hif",
        "nativeName": "फ़िजी बात"
      },
      {
        "name": "Rotuman",
        "iso639_2": "rtm",
        "nativeName": "Fäeag Rotuma"
      }
    ]
  },
  {
    "name": {
      "common": "Finland",
      "official": "Finland"
    },
    "capital": "Helsinki",
    "subregion": "Northern Europe",
    "region": "Europe",
    "population": 5530719,
    "flags": {
      "png": "https://flagcdn.com/w320/fi.png",
      "svg": "https://flagcdn.com/fi.svg"
    },
    "currencies": [
      {
        "code": "EUR",
        "name": "Euro",
        "symbol": "€"
      }
    ],
    "languages": [
      {
        "name": "Finnish",
        "iso639_1": "fi",
        "iso639_2": "fin",
        "nativeName": "suomi"
      },
      {
        "name": "Swedish",
        "iso639_1": "sv",
        "iso639_2": "swe",
        "nativeName": "svenska"
      }
    ]
  },
  {
    "name": {
      "common": "France",
      "official": "France"
    },
    "capital": "Paris",
    "subregion": "Western Europe",
    "region": "Europe",
    "population": 67391582,
    "flags": {
      "png": "https://flagcdn.com/w320/fr.png",
      "svg": "https://flagcdn.com/fr.svg"
    },
    "currencies": [
      {
        "code": "EUR",
        "name": "Euro",
        "symbol": "€"
      }
    ],
    "languages": [
      {
        "name": "French",
        "iso639_1": "fr",
        "iso639_2": "fra",
        "nativeName": "français"
      }
    ]
  },
  {
    "name": {
      "common": "French Guiana",
      "official": "French Guiana"
    },
    "capital": "Cayenne",
    "subregion": "South America",
    "region": "Americas",
    "population": 254541,
    "flags": {
      "png": "https://flagcdn.com/w320/gf.png",
      "svg": "https://flagcdn.com/gf.svg"
    },
    "currencies": [
      {
        "code": "EUR",
        "name": "Euro",
        "symbol": "€"
      }
    ],
    "languages": [
      {
        "name": "French",
        "iso639_1": "fr",
        "iso639_2": "fra",
        "nativeName": "français"
      }
    ]
  },
  {
    "name": {
      "common": "French Polynesia",
      "official": "French Polynesia"
    },
    "capital": "Papeetē",
    "subregion": "Polynesia",
    "region": "Oceania",
    "population": 280904,
    "flags": {
      "png": "https://flagcdn.com/w320/pf.png",
      "svg": "https://flagcdn.com/pf.svg"
    },
    "currencies": [
      {
        "code": "XPF",
        "name": "CFP franc",
        "symbol": "Fr"
      }
    ],
    "languages": [
      {
        "name": "French",
        "iso639_1": "fr",
        "iso639_2": "fra",
        "nativeName": "français"
      }
    ]
  },
  {
    "name": {
      "common": "French Southern Territories",
      "official": "French Southern Territories"
    },
    "capital": "Port-aux-Français",
    "subregion": "Southern Africa",
    "region": "Africa",
    "population": 140,
    "flags": {
      "png": "https://flagcdn.com/w320/tf.png",
      "svg": "https://flagcdn.com/tf.svg"
    },
    "currencies": [
      {
        "code": "EUR",
        "name": "Euro",
        "symbol": "€"
      }
    ],
    "languages": [
      {
        "name": "French",
        "iso639_1": "fr",
        "iso639_2": "fra",
        "nativeName": "français"
      }
    ]
  },
  {
    "name": {
      "common": "Gabon",
      "official": "Gabon"
    },
    "capital": "Libreville",
    "subregion": "Middle Africa",
    "region": "Africa",
    "population": 2225728,
    "flags": {
      "png": "https://flagcdn.com/w320/ga.png",
      "svg": "https://flagcdn.com/ga.svg"
    },
    "currencies": [
      {
        "code": "XAF",
        "name": "Central African CFA franc",
        "symbol": "Fr"
      }
    ],
    "languages": [
      {
        "name": "French",
        "iso639_1": "fr",
        "iso639_2": "fra",
        "nativeName": "français"
      }
    ]
  },
  {
    "name": {
      "common": "Gambia",
      "official": "Gambia"
    },
    "capital": "Banjul",
    "subregion": "Western Africa",
    "region": "Africa",
    "population": 2416664,
    "flags": {
      "png": "https://flagcdn.com/w320/gm.png",
      "svg": "https://flagcdn.com/gm.svg"
    },
    "currencies": [
      {
        "code": "GMD",
        "name": "Gambian dalasi",
        "symbol": "D"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      }
    ]
  },
  {
    "name": {
      "common": "Georgia",
      "official": "Georgia"
    },
    "capital": "Tbilisi",
    "subregion": "Western Asia",
    "region": "Asia",
    "population": 3714000,
    "flags": {
      "png": "https://flagcdn.com/w320/ge.png",
      "svg": "https://flagcdn.com/ge.svg"
    },
    "currencies": [
      {
        "code": "GEL",
        "name": "Georgian Lari",
        "symbol": "ლ"
      }
    ],
    "languages": [
      {
        "name": "Georgian",
        "iso639_1": "ka",
        "iso639_2": "kat",
        "nativeName": "ქართული"
      }
    ]
  },
  {
    "name": {
      "common": "Germany",
      "official": "Germany"
    },
    "capital": "Berlin",
    "subregion": "Central Europe",
    "region": "Europe",
    "population": 83240525,
    "flags": {
      "png": "https://flagcdn.com/w320/de.png",
      "svg": "https://flagcdn.com/de.svg"
    },
    "currencies": [
      {
        "code": "EUR",
        "name": "Euro",
        "symbol": "€"
      }
    ],
    "languages": [
      {
        "name": "German",
        "iso639_1": "de",
        "iso639_2": "deu",
        "nativeName": "Deutsch"
      }
    ]
  },
  {
    "name": {
      "common": "Ghana",
      "official": "Ghana"
    },
    "capital": "Accra",
    "subregion": "Western Africa",
    "region": "Africa",
    "population": 31072945,
    "flags": {
      "png": "https://flagcdn.com/w320/gh.png",
      "svg": "https://flagcdn.com/gh.svg"
    },
    "currencies": [
      {
        "code": "GHS",
        "name": "Ghanaian cedi",
        "symbol": "₵"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      }
    ]
  },
  {
    "name": {
      "common": "Gibraltar",
      "official": "Gibraltar"
    },
    "capital": "Gibraltar",
    "subregion": "Southern Europe",
    "region": "Europe",
    "population": 33691,
    "flags": {
      "png": "https://flagcdn.com/w320/gi.png",
      "svg": "https://flagcdn.com/gi.svg"
    },
    "currencies": [
      {
        "code": "GIP",
        "name": "Gibraltar pound",
        "symbol": "£"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      }
    ]
  },
  {
    "name": {
      "common": "Greece",
      "official": "Greece"
    },
    "capital": "Athens",
    "subregion": "Southern Europe",
    "region": "Europe",
    "population": 10715549,
    "flags": {
      "png": "https://flagcdn.com/w320/gr.png",
      "svg": "https://flagcdn.com/gr.svg"
    },
    "currencies": [
      {
        "code": "EUR",
        "name": "Euro",
        "symbol": "€"
      }
    ],
    "languages": [
      {
        "name": "Greek (modern)",
        "iso639_1": "el",
        "iso639_2": "ell",
        "nativeName": "ελληνικά"
      }
    ]
  },
  {
    "name": {
      "common": "Greenland",
      "official": "Greenland"
    },
    "capital": "Nuuk",
    "subregion": "Northern America",
    "region": "Americas",
    "population": 56367,
    "flags": {
      "png": "https://flagcdn.com/w320/gl.png",
      "svg": "https://flagcdn.com/gl.svg"
    },
    "currencies": [
      {
        "code": "DKK",
        "name": "Danish krone",
        "symbol": "kr"
      }
    ],
    "languages": [
      {
        "name": "Kalaallisut",
        "iso639_1": "kl",
        "iso639_2": "kal",
        "nativeName": "kalaallisut"
      }
    ]
  },
  {
    "name": {
      "common": "Grenada",
      "official": "Grenada"
    },
    "capital": "St. George's",
    "subregion": "Caribbean",
    "region": "Americas",
    "population": 112519,
    "flags": {
      "png": "https://flagcdn.com/w320/gd.png",
      "svg": "https://flagcdn.com/gd.svg"
    },
    "currencies": [
      {
        "code": "XCD",
        "name": "East Caribbean dollar",
        "symbol": "$"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      }
    ]
  },
  {
    "name": {
      "common": "Guadeloupe",
      "official": "Guadeloupe"
    },
    "capital": "Basse-Terre",
    "subregion": "Caribbean",
    "region": "Americas",
    "population": 400132,
    "flags": {
      "png": "https://flagcdn.com/w320/gp.png",
      "svg": "https://flagcdn.com/gp.svg"
    },
    "currencies": [
      {
        "code": "EUR",
        "name": "Euro",
        "symbol": "€"
      }
    ],
    "languages": [
      {
        "name": "French",
        "iso639_1": "fr",
        "iso639_2": "fra",
        "nativeName": "français"
      }
    ]
  },
  {
    "name": {
      "common": "Guam",
      "official": "Guam"
    },
    "capital": "Hagåtña",
    "subregion": "Micronesia",
    "region": "Oceania",
    "population": 168783,
    "flags": {
      "png": "https://flagcdn.com/w320/gu.png",
      "svg": "https://flagcdn.com/gu.svg"
    },
    "currencies": [
      {
        "code": "USD",
        "name": "United States dollar",
        "symbol": "$"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      },
      {
        "name": "Chamorro",
        "iso639_1": "ch",
        "iso639_2": "cha",
        "nativeName": "Chamoru"
      },
      {
        "name": "Spanish",
        "iso639_1": "es",
        "iso639_2": "spa",
        "nativeName": "Español"
      }
    ]
  },
  {
    "name": {
      "common": "Guatemala",
      "official": "Guatemala"
    },
    "capital": "Guatemala City",
    "subregion": "Central America",
    "region": "Americas",
    "population": 16858333,
    "flags": {
      "png": "https://flagcdn.com/w320/gt.png",
      "svg": "https://flagcdn.com/gt.svg"
    },
    "currencies": [
      {
        "code": "GTQ",
        "name": "Guatemalan quetzal",
        "symbol": "Q"
      }
    ],
    "languages": [
      {
        "name": "Spanish",
        "iso639_1": "es",
        "iso639_2": "spa",
        "nativeName": "Español"
      }
    ]
  },
  {
    "name": {
      "common": "Guernsey",
      "official": "Guernsey"
    },
    "capital": "St. Peter Port",
    "subregion": "Northern Europe",
    "region": "Europe",
    "population": 62999,
    "flags": {
      "png": "https://flagcdn.com/w320/gg.png",
      "svg": "https://flagcdn.com/gg.svg"
    },
    "currencies": [
      {
        "code": "GBP",
        "name": "British pound",
        "symbol": "£"
      },
      {
        "code": "GGP",
        "name": "Guernsey pound",
        "symbol": "£"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      },
      {
        "name": "French",
        "iso639_1": "fr",
        "iso639_2": "fra",
        "nativeName": "français"
      }
    ]
  },
  {
    "name": {
      "common": "Guinea",
      "official": "Guinea"
    },
    "capital": "Conakry",
    "subregion": "Western Africa",
    "region": "Africa",
    "population": 13132792,
    "flags": {
      "png": "https://flagcdn.com/w320/gn.png",
      "svg": "https://flagcdn.com/gn.svg"
    },
    "currencies": [
      {
        "code": "GNF",
        "name": "Guinean franc",
        "symbol": "Fr"
      }
    ],
    "languages": [
      {
        "name": "French",
        "iso639_1": "fr",
        "iso639_2": "fra",
        "nativeName": "français"
      },
      {
        "name": "Fula",
        "iso639_1": "ff",
        "iso639_2": "ful",
        "nativeName": "Fulfulde"
      }
    ]
  },
  {
    "name": {
      "common": "Guinea-Bissau",
      "official": "Guinea-Bissau"
    },
    "capital": "Bissau",
    "subregion": "Western Africa",
    "region": "Africa",
    "population": 1967998,
    "flags": {
      "png": "https://flagcdn.com/w320/gw.png",
      "svg": "https://flagcdn.com/gw.svg"
    },
    "currencies": [
      {
        "code": "XOF",
        "name": "West African CFA franc",
        "symbol": "Fr"
      }
    ],
    "languages": [
      {
        "name": "Portuguese",
        "iso639_1": "pt",
        "iso639_2": "por",
        "nativeName": "Português"
      }
    ]
  },
  {
    "name": {
      "common": "Guyana",
      "official": "Guyana"
    },
    "capital": "Georgetown",
    "subregion": "South America",
    "region": "Americas",
    "population": 786559,
    "flags": {
      "png": "https://flagcdn.com/w320/gy.png",
      "svg": "https://flagcdn.com/gy.svg"
    },
    "currencies": [
      {
        "code": "GYD",
        "name": "Guyanese dollar",
        "symbol": "$"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      }
    ]
  },
  {
    "name": {
      "common": "Haiti",
      "official": "Haiti"
    },
    "capital": "Port-au-Prince",
    "subregion": "Caribbean",
    "region": "Americas",
    "population": 11402533,
    "flags": {
      "png": "https://flagcdn.com/w320/ht.png",
      "svg": "https://flagcdn.com/ht.svg"
    },
    "currencies": [
      {
        "code": "HTG",
        "name": "Haitian gourde",
        "symbol": "G"
      }
    ],
    "languages": [
      {
        "name": "French",
        "iso639_1": "fr",
        "iso639_2": "fra",
        "nativeName": "français"
      },
      {
        "name": "Haitian",
        "iso639_1": "ht",
        "iso639_2": "hat",
        "nativeName": "Kreyòl ayisyen"
      }
    ]
  },
  {
    "name": {
      "common": "Heard Island and McDonald Islands",
      "official": "Heard Island and McDonald Islands"
    },
    "capital": "N/A",
    "subregion": "Antarctic",
    "region": "Antarctic",
    "population": 0,
    "flags": {
      "png": "https://flagcdn.com/w320/hm.png",
      "svg": "https://flagcdn.com/hm.svg"
    },
    "currencies": [
      {
        "code": "AUD",
        "name": "Australian dollar",
        "symbol": "$"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      }
    ]
  },
  {
    "name": {
      "common": "Honduras",
      "official": "Honduras"
    },
    "capital": "Tegucigalpa",
    "subregion": "Central America",
    "region": "Americas",
    "population": 9904608,
    "flags": {
      "png": "https://flagcdn.com/w320/hn.png",
      "svg": "https://flagcdn.com/hn.svg"
    },
    "currencies": [
      {
        "code": "HNL",
        "name": "Honduran lempira",
        "symbol": "L"
      }
    ],
    "languages": [
      {
        "name": "Spanish",
        "iso639_1": "es",
        "iso639_2": "spa",
        "nativeName": "Español"
      }
    ]
  },
  {
    "name": {
      "common": "Hong Kong",
      "official": "Hong Kong"
    },
    "capital": "City of Victoria",
    "subregion": "Eastern Asia",
    "region": "Asia",
    "population": 7481800,
    "flags": {
      "png": "https://flagcdn.com/w320/hk.png",
      "svg": "https://flagcdn.com/hk.svg"
    },
    "currencies": [
      {
        "code": "HKD",
        "name": "Hong Kong dollar",
        "symbol": "$"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      },
      {
        "name": "Chinese",
        "iso639_1": "zh",
        "iso639_2": "zho",
        "nativeName": "中文 (Zhōngwén)"
      }
    ]
  },
  {
    "name": {
      "common": "Hungary",
      "official": "Hungary"
    },
    "capital": "Budapest",
    "subregion": "Central Europe",
    "region": "Europe",
    "population": 9749763,
    "flags": {
      "png": "https://flagcdn.com/w320/hu.png",
      "svg": "https://flagcdn.com/hu.svg"
    },
    "currencies": [
      {
        "code": "HUF",
        "name": "Hungarian forint",
        "symbol": "Ft"
      }
    ],
    "languages": [
      {
        "name": "Hungarian",
        "iso639_1": "hu",
        "iso639_2": "hun",
        "nativeName": "magyar"
      }
    ]
  },
  {
    "name": {
      "common": "Iceland",
      "official": "Iceland"
    },
    "capital": "Reykjavík",
    "subregion": "Northern Europe",
    "region": "Europe",
    "population": 366425,
    "flags": {
      "png": "https://flagcdn.com/w320/is.png",
      "svg": "https://flagcdn.com/is.svg"
    },
    "currencies": [
      {
        "code": "ISK",
        "name": "Icelandic króna",
        "symbol": "kr"
      }
    ],
    "languages": [
      {
        "name": "Icelandic",
        "iso639_1": "is",
        "iso639_2": "isl",
        "nativeName": "Íslenska"
      }
    ]
  },
  {
    "name": {
      "common": "India",
      "official": "India"
    },
    "capital": "New Delhi",
    "subregion": "Southern Asia",
    "region": "Asia",
    "population": 1380004385,
    "flags": {
      "png": "https://flagcdn.com/w320/in.png",
      "svg": "https://flagcdn.com/in.svg"
    },
    "currencies": [
      {
        "code": "INR",
        "name": "Indian rupee",
        "symbol": "₹"
      }
    ],
    "languages": [
      {
        "name": "Hindi",
        "iso639_1": "hi",
        "iso639_2": "hin",
        "nativeName": "हिन्दी"
      },
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      }
    ]
  },
  {
    "name": {
      "common": "Indonesia",
      "official": "Indonesia"
    },
    "capital": "Jakarta",
    "subregion": "South-Eastern Asia",
    "region": "Asia",
    "population": 273523621,
    "flags": {
      "png": "https://flagcdn.com/w320/id.png",
      "svg": "https://flagcdn.com/id.svg"
    },
    "currencies": [
      {
        "code": "IDR",
        "name": "Indonesian rupiah",
        "symbol": "Rp"
      }
    ],
    "languages": [
      {
        "name": "Indonesian",
        "iso639_1": "id",
        "iso639_2": "ind",
        "nativeName": "Bahasa Indonesia"
      }
    ]
  },
  {
    "name": {
      "common": "Iran (Islamic Republic of)",
      "official": "Iran (Islamic Republic of)"
    },
    "capital": "Tehran",
    "subregion": "Southern Asia",
    "region": "Asia",
    "population": 83992953,
    "flags": {
      "png": "https://flagcdn.com/w320/ir.png",
      "svg": "https://flagcdn.com/ir.svg"
    },
    "currencies": [
      {
        "code": "IRR",
        "name": "Iranian rial",
        "symbol": "﷼"
      }
    ],
    "languages": [
      {
        "name": "Persian (Farsi)",
        "iso639_1": "fa",
        "iso639_2": "fas",
        "nativeName": "فارسی"
      }
    ]
  },
  {
    "name": {
      "common": "Iraq",
      "official": "Iraq"
    },
    "capital": "Baghdad",
    "subregion": "Western Asia",
    "region": "Asia",
    "population": 40222503,
    "flags": {
      "png": "https://flagcdn.com/w320/iq.png",
      "svg": "https://flagcdn.com/iq.svg"
    },
    "currencies": [
      {
        "code": "IQD",
        "name": "Iraqi dinar",
        "symbol": "ع.د"
      }
    ],
    "languages": [
      {
        "name": "Arabic",
        "iso639_1": "ar",
        "iso639_2": "ara",
        "nativeName": "العربية"
      },
      {
        "name": "Kurdish",
        "iso639_1": "ku",
        "iso639_2": "kur",
        "nativeName": "Kurdî"
      }
    ]
  },
  {
    "name": {
      "common": "Ireland",
      "official": "Ireland"
    },
    "capital": "Dublin",
    "subregion": "Northern Europe",
    "region": "Europe",
    "population": 4994724,
    "flags": {
      "png": "https://flagcdn.com/w320/ie.png",
      "svg": "https://flagcdn.com/ie.svg"
    },
    "currencies": [
      {
        "code": "EUR",
        "name": "Euro",
        "symbol": "€"
      }
    ],
    "languages": [
      {
        "name": "Irish",
        "iso639_1": "ga",
        "iso639_2": "gle",
        "nativeName": "Gaeilge"
      },
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      }
    ]
  },
  {
    "name": {
      "common": "Isle of Man",
      "official": "Isle of Man"
    },
    "capital": "Douglas",
    "subregion": "Northern Europe",
    "region": "Europe",
    "population": 85032,
    "flags": {
      "png": "https://flagcdn.com/w320/im.png",
      "svg": "https://flagcdn.com/im.svg"
    },
    "currencies": [
      {
        "code": "GBP",
        "name": "British pound",
        "symbol": "£"
      },
      {
        "code": "IMP[G]",
        "name": "Manx pound",
        "symbol": "£"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      },
      {
        "name": "Manx",
        "iso639_1": "gv",
        "iso639_2": "glv",
        "nativeName": "Gaelg"
      }
    ]
  },
  {
    "name": {
      "common": "Israel",
      "official": "Israel"
    },
    "capital": "Jerusalem",
    "subregion": "Western Asia",
    "region": "Asia",
    "population": 9216900,
    "flags": {
      "png": "https://flagcdn.com/w320/il.png",
      "svg": "https://flagcdn.com/il.svg"
    },
    "currencies": [
      {
        "code": "ILS",
        "name": "Israeli new shekel",
        "symbol": "₪"
      }
    ],
    "languages": [
      {
        "name": "Hebrew (modern)",
        "iso639_1": "he",
        "iso639_2": "heb",
        "nativeName": "עברית"
      },
      {
        "name": "Arabic",
        "iso639_1": "ar",
        "iso639_2": "ara",
        "nativeName": "العربية"
      }
    ]
  },
  {
    "name": {
      "common": "Italy",
      "official": "Italy"
    },
    "capital": "Rome",
    "subregion": "Southern Europe",
    "region": "Europe",
    "population": 59554023,
    "flags": {
      "png": "https://flagcdn.com/w320/it.png",
      "svg": "https://flagcdn.com/it.svg"
    },
    "currencies": [
      {
        "code": "EUR",
        "name": "Euro",
        "symbol": "€"
      }
    ],
    "languages": [
      {
        "name": "Italian",
        "iso639_1": "it",
        "iso639_2": "ita",
        "nativeName": "Italiano"
      }
    ]
  },
  {
    "name": {
      "common": "Ivory Coast",
      "official": "Ivory Coast"
    },
    "capital": "Yamoussoukro",
    "subregion": "Western Africa",
    "region": "Africa",
    "population": 26378275,
    "flags": {
      "png": "https://flagcdn.com/w320/ci.png",
      "svg": "https://flagcdn.com/ci.svg"
    },
    "currencies": [
      {
        "code": "XOF",
        "name": "West African CFA franc",
        "symbol": "Fr"
      }
    ],
    "languages": [
      {
        "name": "French",
        "iso639_1": "fr",
        "iso639_2": "fra",
        "nativeName": "français"
      }
    ]
  },
  {
    "name": {
      "common": "Jamaica",
      "official": "Jamaica"
    },
    "capital": "Kingston",
    "subregion": "Caribbean",
    "region": "Americas",
    "population": 2961161,
    "flags": {
      "png": "https://flagcdn.com/w320/jm.png",
      "svg": "https://flagcdn.com/jm.svg"
    },
    "currencies": [
      {
        "code": "JMD",
        "name": "Jamaican dollar",
        "symbol": "$"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      }
    ]
  },
  {
    "name": {
      "common": "Japan",
      "official": "Japan"
    },
    "capital": "Tokyo",
    "subregion": "Eastern Asia",
    "region": "Asia",
    "population": 125836021,
    "flags": {
      "png": "https://flagcdn.com/w320/jp.png",
      "svg": "https://flagcdn.com/jp.svg"
    },
    "currencies": [
      {
        "code": "JPY",
        "name": "Japanese yen",
        "symbol": "¥"
      }
    ],
    "languages": [
      {
        "name": "Japanese",
        "iso639_1": "ja",
        "iso639_2": "jpn",
        "nativeName": "日本語 (にほんご)"
      }
    ]
  },
  {
    "name": {
      "common": "Jersey",
      "official": "Jersey"
    },
    "capital": "Saint Helier",
    "subregion": "Northern Europe",
    "region": "Europe",
    "population": 100800,
    "flags": {
      "png": "https://flagcdn.com/w320/je.png",
      "svg": "https://flagcdn.com/je.svg"
    },
    "currencies": [
      {
        "code": "GBP",
        "name": "British pound",
        "symbol": "£"
      },
      {
        "code": "JEP[G]",
        "name": "Jersey pound",
        "symbol": "£"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      },
      {
        "name": "French",
        "iso639_1": "fr",
        "iso639_2": "fra",
        "nativeName": "français"
      }
    ]
  },
  {
    "name": {
      "common": "Jordan",
      "official": "Jordan"
    },
    "capital": "Amman",
    "subregion": "Western Asia",
    "region": "Asia",
    "population": 10203140,
    "flags": {
      "png": "https://flagcdn.com/w320/jo.png",
      "svg": "https://flagcdn.com/jo.svg"
    },
    "currencies": [
      {
        "code": "JOD",
        "name": "Jordanian dinar",
        "symbol": "د.ا"
      }
    ],
    "languages": [
      {
        "name": "Arabic",
        "iso639_1": "ar",
        "iso639_2": "ara",
        "nativeName": "العربية"
      }
    ]
  },
  {
    "name": {
      "common": "Kazakhstan",
      "official": "Kazakhstan"
    },
    "capital": "Nur-Sultan",
    "subregion": "Central Asia",
    "region": "Asia",
    "population": 18754440,
    "flags": {
      "png": "https://flagcdn.com/w320/kz.png",
      "svg": "https://flagcdn.com/kz.svg"
    },
    "currencies": [
      {
        "code": "KZT",
        "name": "Kazakhstani tenge",
        "symbol": "₸"
      }
    ],
    "languages": [
      {
        "name": "Kazakh",
        "iso639_1": "kk",
        "iso639_2": "kaz",
        "nativeName": "қазақ тілі"
      },
      {
        "name": "Russian",
        "iso639_1": "ru",
        "iso639_2": "rus",
        "nativeName": "Русский"
      }
    ]
  },
  {
    "name": {
      "common": "Kenya",
      "official": "Kenya"
    },
    "capital": "Nairobi",
    "subregion": "Eastern Africa",
    "region": "Africa",
    "population": 53771300,
    "flags": {
      "png": "https://flagcdn.com/w320/ke.png",
      "svg": "https://flagcdn.com/ke.svg"
    },
    "currencies": [
      {
        "code": "KES",
        "name": "Kenyan shilling",
        "symbol": "Sh"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      },
      {
        "name": "Swahili",
        "iso639_1": "sw",
        "iso639_2": "swa",
        "nativeName": "Kiswahili"
      }
    ]
  },
  {
    "name": {
      "common": "Kiribati",
      "official": "Kiribati"
    },
    "capital": "South Tarawa",
    "subregion": "Micronesia",
    "region": "Oceania",
    "population": 119446,
    "flags": {
      "png": "https://flagcdn.com/w320/ki.png",
      "svg": "https://flagcdn.com/ki.svg"
    },
    "currencies": [
      {
        "code": "AUD",
        "name": "Australian dollar",
        "symbol": "$"
      },
      {
        "code": "KID",
        "name": "Kiribati dollar",
        "symbol": "$"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      }
    ]
  },
  {
    "name": {
      "common": "Korea (Democratic People's Republic of)",
      "official": "Korea (Democratic People's Republic of)"
    },
    "capital": "Pyongyang",
    "subregion": "Eastern Asia",
    "region": "Asia",
    "population": 25778815,
    "flags": {
      "png": "https://flagcdn.com/w320/kp.png",
      "svg": "https://flagcdn.com/kp.svg"
    },
    "currencies": [
      {
        "code": "KPW",
        "name": "North Korean won",
        "symbol": "₩"
      }
    ],
    "languages": [
      {
        "name": "Korean",
        "iso639_1": "ko",
        "iso639_2": "kor",
        "nativeName": "한국어"
      }
    ]
  },
  {
    "name": {
      "common": "Korea (Republic of)",
      "official": "Korea (Republic of)"
    },
    "capital": "Seoul",
    "subregion": "Eastern Asia",
    "region": "Asia",
    "population": 51780579,
    "flags": {
      "png": "https://flagcdn.com/w320/kr.png",
      "svg": "https://flagcdn.com/kr.svg"
    },
    "currencies": [
      {
        "code": "KRW",
        "name": "South Korean won",
        "symbol": "₩"
      }
    ],
    "languages": [
      {
        "name": "Korean",
        "iso639_1": "ko",
        "iso639_2": "kor",
        "nativeName": "한국어"
      }
    ]
  },
  {
    "name": {
      "common": "Kuwait",
      "official": "Kuwait"
    },
    "capital": "Kuwait City",
    "subregion": "Western Asia",
    "region": "Asia",
    "population": 4270563,
    "flags": {
      "png": "https://flagcdn.com/w320/kw.png",
      "svg": "https://flagcdn.com/kw.svg"
    },
    "currencies": [
      {
        "code": "KWD",
        "name": "Kuwaiti dinar",
        "symbol": "د.ك"
      }
    ],
    "languages": [
      {
        "name": "Arabic",
        "iso639_1": "ar",
        "iso639_2": "ara",
        "nativeName": "العربية"
      }
    ]
  },
  {
    "name": {
      "common": "Kyrgyzstan",
      "official": "Kyrgyzstan"
    },
    "capital": "Bishkek",
    "subregion": "Central Asia",
    "region": "Asia",
    "population": 6591600,
    "flags": {
      "png": "https://flagcdn.com/w320/kg.png",
      "svg": "https://flagcdn.com/kg.svg"
    },
    "currencies": [
      {
        "code": "KGS",
        "name": "Kyrgyzstani som",
        "symbol": "с"
      }
    ],
    "languages": [
      {
        "name": "Kyrgyz",
        "iso639_1": "ky",
        "iso639_2": "kir",
        "nativeName": "Кыргызча"
      },
      {
        "name": "Russian",
        "iso639_1": "ru",
        "iso639_2": "rus",
        "nativeName": "Русский"
      }
    ]
  },
  {
    "name": {
      "common": "Lao People's Democratic Republic",
      "official": "Lao People's Democratic Republic"
    },
    "capital": "Vientiane",
    "subregion": "South-Eastern Asia",
    "region": "Asia",
    "population": 7275556,
    "flags": {
      "png": "https://flagcdn.com/w320/la.png",
      "svg": "https://flagcdn.com/la.svg"
    },
    "currencies": [
      {
        "code": "LAK",
        "name": "Lao kip",
        "symbol": "₭"
      }
    ],
    "languages": [
      {
        "name": "Lao",
        "iso639_1": "lo",
        "iso639_2": "lao",
        "nativeName": "ພາສາລາວ"
      }
    ]
  },
  {
    "name": {
      "common": "Latvia",
      "official": "Latvia"
    },
    "capital": "Riga",
    "subregion": "Northern Europe",
    "region": "Europe",
    "population": 1901548,
    "flags": {
      "png": "https://flagcdn.com/w320/lv.png",
      "svg": "https://flagcdn.com/lv.svg"
    },
    "currencies": [
      {
        "code": "EUR",
        "name": "Euro",
        "symbol": "€"
      }
    ],
    "languages": [
      {
        "name": "Latvian",
        "iso639_1": "lv",
        "iso639_2": "lav",
        "nativeName": "latviešu valoda"
      }
    ]
  },
  {
    "name": {
      "common": "Lebanon",
      "official": "Lebanon"
    },
    "capital": "Beirut",
    "subregion": "Western Asia",
    "region": "Asia",
    "population": 6825442,
    "flags": {
      "png": "https://flagcdn.com/w320/lb.png",
      "svg": "https://flagcdn.com/lb.svg"
    },
    "currencies": [
      {
        "code": "LBP",
        "name": "Lebanese pound",
        "symbol": "ل.ل"
      }
    ],
    "languages": [
      {
        "name": "Arabic",
        "iso639_1": "ar",
        "iso639_2": "ara",
        "nativeName": "العربية"
      },
      {
        "name": "French",
        "iso639_1": "fr",
        "iso639_2": "fra",
        "nativeName": "français"
      }
    ]
  },
  {
    "name": {
      "common": "Lesotho",
      "official": "Lesotho"
    },
    "capital": "Maseru",
    "subregion": "Southern Africa",
    "region": "Africa",
    "population": 2142252,
    "flags": {
      "png": "https://flagcdn.com/w320/ls.png",
      "svg": "https://flagcdn.com/ls.svg"
    },
    "currencies": [
      {
        "code": "LSL",
        "name": "Lesotho loti",
        "symbol": "L"
      },
      {
        "code": "ZAR",
        "name": "South African rand",
        "symbol": "R"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      },
      {
        "name": "Southern Sotho",
        "iso639_1": "st",
        "iso639_2": "sot",
        "nativeName": "Sesotho"
      }
    ]
  },
  {
    "name": {
      "common": "Liberia",
      "official": "Liberia"
    },
    "capital": "Monrovia",
    "subregion": "Western Africa",
    "region": "Africa",
    "population": 5057677,
    "flags": {
      "png": "https://flagcdn.com/w320/lr.png",
      "svg": "https://flagcdn.com/lr.svg"
    },
    "currencies": [
      {
        "code": "LRD",
        "name": "Liberian dollar",
        "symbol": "$"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      }
    ]
  },
  {
    "name": {
      "common": "Libya",
      "official": "Libya"
    },
    "capital": "Tripoli",
    "subregion": "Northern Africa",
    "region": "Africa",
    "population": 6871287,
    "flags": {
      "png": "https://flagcdn.com/w320/ly.png",
      "svg": "https://flagcdn.com/ly.svg"
    },
    "currencies": [
      {
        "code": "LYD",
        "name": "Libyan dinar",
        "symbol": "ل.د"
      }
    ],
    "languages": [
      {
        "name": "Arabic",
        "iso639_1": "ar",
        "iso639_2": "ara",
        "nativeName": "العربية"
      }
    ]
  },
  {
    "name": {
      "common": "Liechtenstein",
      "official": "Liechtenstein"
    },
    "capital": "Vaduz",
    "subregion": "Central Europe",
    "region": "Europe",
    "population": 38137,
    "flags": {
      "png": "https://flagcdn.com/w320/li.png",
      "svg": "https://flagcdn.com/li.svg"
    },
    "currencies": [
      {
        "code": "CHF",
        "name": "Swiss franc",
        "symbol": "Fr"
      }
    ],
    "languages": [
      {
        "name": "German",
        "iso639_1": "de",
        "iso639_2": "deu",
        "nativeName": "Deutsch"
      }
    ]
  },
  {
    "name": {
      "common": "Lithuania",
      "official": "Lithuania"
    },
    "capital": "Vilnius",
    "subregion": "Northern Europe",
    "region": "Europe",
    "population": 2794700,
    "flags": {
      "png": "https://flagcdn.com/w320/lt.png",
      "svg": "https://flagcdn.com/lt.svg"
    },
    "currencies": [
      {
        "code": "EUR",
        "name": "Euro",
        "symbol": "€"
      }
    ],
    "languages": [
      {
        "name": "Lithuanian",
        "iso639_1": "lt",
        "iso639_2": "lit",
        "nativeName": "lietuvių kalba"
      }
    ]
  },
  {
    "name": {
      "common": "Luxembourg",
      "official": "Luxembourg"
    },
    "capital": "Luxembourg",
    "subregion": "Western Europe",
    "region": "Europe",
    "population": 632275,
    "flags": {
      "png": "https://flagcdn.com/w320/lu.png",
      "svg": "https://flagcdn.com/lu.svg"
    },
    "currencies": [
      {
        "code": "EUR",
        "name": "Euro",
        "symbol": "€"
      }
    ],
    "languages": [
      {
        "name": "French",
        "iso639_1": "fr",
        "iso639_2": "fra",
        "nativeName": "français"
      },
      {
        "name": "German",
        "iso639_1": "de",
        "iso639_2": "deu",
        "nativeName": "Deutsch"
      },
      {
        "name": "Luxembourgish",
        "iso639_1": "lb",
        "iso639_2": "ltz",
        "nativeName": "Lëtzebuergesch"
      }
    ]
  },
  {
    "name": {
      "common": "Macao",
      "official": "Macao"
    },
    "capital": "N/A",
    "subregion": "Eastern Asia",
    "region": "Asia",
    "population": 649342,
    "flags": {
      "png": "https://flagcdn.com/w320/mo.png",
      "svg": "https://flagcdn.com/mo.svg"
    },
    "currencies": [
      {
        "code": "MOP",
        "name": "Macanese pataca",
        "symbol": "P"
      }
    ],
    "languages": [
      {
        "name": "Chinese",
        "iso639_1": "zh",
        "iso639_2": "zho",
        "nativeName": "中文 (Zhōngwén)"
      },
      {
        "name": "Portuguese",
        "iso639_1": "pt",
        "iso639_2": "por",
        "nativeName": "Português"
      }
    ]
  },
  {
    "name": {
      "common": "Madagascar",
      "official": "Madagascar"
    },
    "capital": "Antananarivo",
    "subregion": "Eastern Africa",
    "region": "Africa",
    "population": 27691019,
    "flags": {
      "png": "https://flagcdn.com/w320/mg.png",
      "svg": "https://flagcdn.com/mg.svg"
    },
    "currencies": [
      {
        "code": "MGA",
        "name": "Malagasy ariary",
        "symbol": "Ar"
      }
    ],
    "languages": [
      {
        "name": "French",
        "iso639_1": "fr",
        "iso639_2": "fra",
        "nativeName": "français"
      },
      {
        "name": "Malagasy",
        "iso639_1": "mg",
        "iso639_2": "mlg",
        "nativeName": "fiteny malagasy"
      }
    ]
  },
  {
    "name": {
      "common": "Malawi",
      "official": "Malawi"
    },
    "capital": "Lilongwe",
    "subregion": "Eastern Africa",
    "region": "Africa",
    "population": 19129955,
    "flags": {
      "png": "https://flagcdn.com/w320/mw.png",
      "svg": "https://flagcdn.com/mw.svg"
    },
    "currencies": [
      {
        "code": "MWK",
        "name": "Malawian kwacha",
        "symbol": "MK"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      },
      {
        "name": "Chichewa",
        "iso639_1": "ny",
        "iso639_2": "nya",
        "nativeName": "chiCheŵa"
      }
    ]
  },
  {
    "name": {
      "common": "Malaysia",
      "official": "Malaysia"
    },
    "capital": "Kuala Lumpur",
    "subregion": "South-Eastern Asia",
    "region": "Asia",
    "population": 32365998,
    "flags": {
      "png": "https://flagcdn.com/w320/my.png",
      "svg": "https://flagcdn.com/my.svg"
    },
    "currencies": [
      {
        "code": "MYR",
        "name": "Malaysian ringgit",
        "symbol": "RM"
      }
    ],
    "languages": [
      {
        "name": "Malaysian",
        "iso639_1": "ms",
        "iso639_2": "zsm",
        "nativeName": "بهاس مليسيا"
      }
    ]
  },
  {
    "name": {
      "common": "Maldives",
      "official": "Maldives"
    },
    "capital": "Malé",
    "subregion": "Southern Asia",
    "region": "Asia",
    "population": 540542,
    "flags": {
      "png": "https://flagcdn.com/w320/mv.png",
      "svg": "https://flagcdn.com/mv.svg"
    },
    "currencies": [
      {
        "code": "MVR",
        "name": "Maldivian rufiyaa",
        "symbol": ".ރ"
      }
    ],
    "languages": [
      {
        "name": "Divehi",
        "iso639_1": "dv",
        "iso639_2": "div",
        "nativeName": "ދިވެހި"
      }
    ]
  },
  {
    "name": {
      "common": "Mali",
      "official": "Mali"
    },
    "capital": "Bamako",
    "subregion": "Western Africa",
    "region": "Africa",
    "population": 20250834,
    "flags": {
      "png": "https://flagcdn.com/w320/ml.png",
      "svg": "https://flagcdn.com/ml.svg"
    },
    "currencies": [
      {
        "code": "XOF",
        "name": "West African CFA franc",
        "symbol": "Fr"
      }
    ],
    "languages": [
      {
        "name": "French",
        "iso639_1": "fr",
        "iso639_2": "fra",
        "nativeName": "français"
      }
    ]
  },
  {
    "name": {
      "common": "Malta",
      "official": "Malta"
    },
    "capital": "Valletta",
    "subregion": "Southern Europe",
    "region": "Europe",
    "population": 525285,
    "flags": {
      "png": "https://flagcdn.com/w320/mt.png",
      "svg": "https://flagcdn.com/mt.svg"
    },
    "currencies": [
      {
        "code": "EUR",
        "name": "Euro",
        "symbol": "€"
      }
    ],
    "languages": [
      {
        "name": "Maltese",
        "iso639_1": "mt",
        "iso639_2": "mlt",
        "nativeName": "Malti"
      },
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      }
    ]
  },
  {
    "name": {
      "common": "Marshall Islands",
      "official": "Marshall Islands"
    },
    "capital": "Majuro",
    "subregion": "Micronesia",
    "region": "Oceania",
    "population": 59194,
    "flags": {
      "png": "https://flagcdn.com/w320/mh.png",
      "svg": "https://flagcdn.com/mh.svg"
    },
    "currencies": [
      {
        "code": "USD",
        "name": "United States dollar",
        "symbol": "$"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      },
      {
        "name": "Marshallese",
        "iso639_1": "mh",
        "iso639_2": "mah",
        "nativeName": "Kajin M̧ajeļ"
      }
    ]
  },
  {
    "name": {
      "common": "Martinique",
      "official": "Martinique"
    },
    "capital": "Fort-de-France",
    "subregion": "Caribbean",
    "region": "Americas",
    "population": 378243,
    "flags": {
      "png": "https://flagcdn.com/w320/mq.png",
      "svg": "https://flagcdn.com/mq.svg"
    },
    "currencies": [
      {
        "code": "EUR",
        "name": "Euro",
        "symbol": "€"
      }
    ],
    "languages": [
      {
        "name": "French",
        "iso639_1": "fr",
        "iso639_2": "fra",
        "nativeName": "français"
      }
    ]
  },
  {
    "name": {
      "common": "Mauritania",
      "official": "Mauritania"
    },
    "capital": "Nouakchott",
    "subregion": "Western Africa",
    "region": "Africa",
    "population": 4649660,
    "flags": {
      "png": "https://flagcdn.com/w320/mr.png",
      "svg": "https://flagcdn.com/mr.svg"
    },
    "currencies": [
      {
        "code": "MRO",
        "name": "Mauritanian ouguiya",
        "symbol": "UM"
      }
    ],
    "languages": [
      {
        "name": "Arabic",
        "iso639_1": "ar",
        "iso639_2": "ara",
        "nativeName": "العربية"
      }
    ]
  },
  {
    "name": {
      "common": "Mauritius",
      "official": "Mauritius"
    },
    "capital": "Port Louis",
    "subregion": "Eastern Africa",
    "region": "Africa",
    "population": 1265740,
    "flags": {
      "png": "https://flagcdn.com/w320/mu.png",
      "svg": "https://flagcdn.com/mu.svg"
    },
    "currencies": [
      {
        "code": "MUR",
        "name": "Mauritian rupee",
        "symbol": "₨"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      }
    ]
  },
  {
    "name": {
      "common": "Mayotte",
      "official": "Mayotte"
    },
    "capital": "Mamoudzou",
    "subregion": "Eastern Africa",
    "region": "Africa",
    "population": 226915,
    "flags": {
      "png": "https://flagcdn.com/w320/yt.png",
      "svg": "https://flagcdn.com/yt.svg"
    },
    "currencies": [
      {
        "code": "EUR",
        "name": "Euro",
        "symbol": "€"
      }
    ],
    "languages": [
      {
        "name": "French",
        "iso639_1": "fr",
        "iso639_2": "fra",
        "nativeName": "français"
      }
    ]
  },
  {
    "name": {
      "common": "Mexico",
      "official": "Mexico"
    },
    "capital": "Mexico City",
    "subregion": "North America",
    "region": "Americas",
    "population": 128932753,
    "flags": {
      "png": "https://flagcdn.com/w320/mx.png",
      "svg": "https://flagcdn.com/mx.svg"
    },
    "currencies": [
      {
        "code": "MXN",
        "name": "Mexican peso",
        "symbol": "$"
      }
    ],
    "languages": [
      {
        "name": "Spanish",
        "iso639_1": "es",
        "iso639_2": "spa",
        "nativeName": "Español"
      }
    ]
  },
  {
    "name": {
      "common": "Micronesia (Federated States of)",
      "official": "Micronesia (Federated States of)"
    },
    "capital": "Palikir",
    "subregion": "Micronesia",
    "region": "Oceania",
    "population": 115021,
    "flags": {
      "png": "https://flagcdn.com/w320/fm.png",
      "svg": "https://flagcdn.com/fm.svg"
    },
    "currencies": [
      {
        "code": "USD",
        "name": "United States dollar",
        "symbol": "$"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      }
    ]
  },
  {
    "name": {
      "common": "Moldova (Republic of)",
      "official": "Moldova (Republic of)"
    },
    "capital": "Chișinău",
    "subregion": "Eastern Europe",
    "region": "Europe",
    "population": 2617820,
    "flags": {
      "png": "https://flagcdn.com/w320/md.png",
      "svg": "https://flagcdn.com/md.svg"
    },
    "currencies": [
      {
        "code": "MDL",
        "name": "Moldovan leu",
        "symbol": "L"
      }
    ],
    "languages": [
      {
        "name": "Romanian",
        "iso639_1": "ro",
        "iso639_2": "ron",
        "nativeName": "Română"
      }
    ]
  },
  {
    "name": {
      "common": "Monaco",
      "official": "Monaco"
    },
    "capital": "Monaco",
    "subregion": "Western Europe",
    "region": "Europe",
    "population": 39244,
    "flags": {
      "png": "https://flagcdn.com/w320/mc.png",
      "svg": "https://flagcdn.com/mc.svg"
    },
    "currencies": [
      {
        "code": "EUR",
        "name": "Euro",
        "symbol": "€"
      }
    ],
    "languages": [
      {
        "name": "French",
        "iso639_1": "fr",
        "iso639_2": "fra",
        "nativeName": "français"
      }
    ]
  },
  {
    "name": {
      "common": "Mongolia",
      "official": "Mongolia"
    },
    "capital": "Ulan Bator",
    "subregion": "Eastern Asia",
    "region": "Asia",
    "population": 3278292,
    "flags": {
      "png": "https://flagcdn.com/w320/mn.png",
      "svg": "https://flagcdn.com/mn.svg"
    },
    "currencies": [
      {
        "code": "MNT",
        "name": "Mongolian tögrög",
        "symbol": "₮"
      }
    ],
    "languages": [
      {
        "name": "Mongolian",
        "iso639_1": "mn",
        "iso639_2": "mon",
        "nativeName": "Монгол хэл"
      }
    ]
  },
  {
    "name": {
      "common": "Montenegro",
      "official": "Montenegro"
    },
    "capital": "Podgorica",
    "subregion": "Southern Europe",
    "region": "Europe",
    "population": 621718,
    "flags": {
      "png": "https://flagcdn.com/w320/me.png",
      "svg": "https://flagcdn.com/me.svg"
    },
    "currencies": [
      {
        "code": "EUR",
        "name": "Euro",
        "symbol": "€"
      }
    ],
    "languages": [
      {
        "name": "Serbian",
        "iso639_1": "sr",
        "iso639_2": "srp",
        "nativeName": "српски језик"
      },
      {
        "name": "Bosnian",
        "iso639_1": "bs",
        "iso639_2": "bos",
        "nativeName": "bosanski jezik"
      },
      {
        "name": "Albanian",
        "iso639_1": "sq",
        "iso639_2": "sqi",
        "nativeName": "Shqip"
      },
      {
        "name": "Croatian",
        "iso639_1": "hr",
        "iso639_2": "hrv",
        "nativeName": "hrvatski jezik"
      }
    ]
  },
  {
    "name": {
      "common": "Montserrat",
      "official": "Montserrat"
    },
    "capital": "Plymouth",
    "subregion": "Caribbean",
    "region": "Americas",
    "population": 4922,
    "flags": {
      "png": "https://flagcdn.com/w320/ms.png",
      "svg": "https://flagcdn.com/ms.svg"
    },
    "currencies": [
      {
        "code": "XCD",
        "name": "East Caribbean dollar",
        "symbol": "$"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      }
    ]
  },
  {
    "name": {
      "common": "Morocco",
      "official": "Morocco"
    },
    "capital": "Rabat",
    "subregion": "Northern Africa",
    "region": "Africa",
    "population": 36910558,
    "flags": {
      "png": "https://flagcdn.com/w320/ma.png",
      "svg": "https://flagcdn.com/ma.svg"
    },
    "currencies": [
      {
        "code": "MAD",
        "name": "Moroccan dirham",
        "symbol": "د.م."
      }
    ],
    "languages": [
      {
        "name": "Arabic",
        "iso639_1": "ar",
        "iso639_2": "ara",
        "nativeName": "العربية"
      }
    ]
  },
  {
    "name": {
      "common": "Mozambique",
      "official": "Mozambique"
    },
    "capital": "Maputo",
    "subregion": "Eastern Africa",
    "region": "Africa",
    "population": 31255435,
    "flags": {
      "png": "https://flagcdn.com/w320/mz.png",
      "svg": "https://flagcdn.com/mz.svg"
    },
    "currencies": [
      {
        "code": "MZN",
        "name": "Mozambican metical",
        "symbol": "MT"
      }
    ],
    "languages": [
      {
        "name": "Portuguese",
        "iso639_1": "pt",
        "iso639_2": "por",
        "nativeName": "Português"
      }
    ]
  },
  {
    "name": {
      "common": "Myanmar",
      "official": "Myanmar"
    },
    "capital": "Naypyidaw",
    "subregion": "South-Eastern Asia",
    "region": "Asia",
    "population": 54409794,
    "flags": {
      "png": "https://flagcdn.com/w320/mm.png",
      "svg": "https://flagcdn.com/mm.svg"
    },
    "currencies": [
      {
        "code": "MMK",
        "name": "Burmese kyat",
        "symbol": "Ks"
      }
    ],
    "languages": [
      {
        "name": "Burmese",
        "iso639_1": "my",
        "iso639_2": "mya",
        "nativeName": "ဗမာစာ"
      }
    ]
  },
  {
    "name": {
      "common": "Namibia",
      "official": "Namibia"
    },
    "capital": "Windhoek",
    "subregion": "Southern Africa",
    "region": "Africa",
    "population": 2540916,
    "flags": {
      "png": "https://flagcdn.com/w320/na.png",
      "svg": "https://flagcdn.com/na.svg"
    },
    "currencies": [
      {
        "code": "NAD",
        "name": "Namibian dollar",
        "symbol": "$"
      },
      {
        "code": "ZAR",
        "name": "South African rand",
        "symbol": "R"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      },
      {
        "name": "Afrikaans",
        "iso639_1": "af",
        "iso639_2": "afr",
        "nativeName": "Afrikaans"
      }
    ]
  },
  {
    "name": {
      "common": "Nauru",
      "official": "Nauru"
    },
    "capital": "Yaren",
    "subregion": "Micronesia",
    "region": "Oceania",
    "population": 10834,
    "flags": {
      "png": "https://flagcdn.com/w320/nr.png",
      "svg": "https://flagcdn.com/nr.svg"
    },
    "currencies": [
      {
        "code": "AUD",
        "name": "Australian dollar",
        "symbol": "$"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      },
      {
        "name": "Nauruan",
        "iso639_1": "na",
        "iso639_2": "nau",
        "nativeName": "Dorerin Naoero"
      }
    ]
  },
  {
    "name": {
      "common": "Nepal",
      "official": "Nepal"
    },
    "capital": "Kathmandu",
    "subregion": "Southern Asia",
    "region": "Asia",
    "population": 29136808,
    "flags": {
      "png": "https://flagcdn.com/w320/np.png",
      "svg": "https://flagcdn.com/np.svg"
    },
    "currencies": [
      {
        "code": "NPR",
        "name": "Nepalese rupee",
        "symbol": "₨"
      }
    ],
    "languages": [
      {
        "name": "Nepali",
        "iso639_1": "ne",
        "iso639_2": "nep",
        "nativeName": "नेपाली"
      }
    ]
  },
  {
    "name": {
      "common": "Netherlands",
      "official": "Netherlands"
    },
    "capital": "Amsterdam",
    "subregion": "Western Europe",
    "region": "Europe",
    "population": 17441139,
    "flags": {
      "png": "https://flagcdn.com/w320/nl.png",
      "svg": "https://flagcdn.com/nl.svg"
    },
    "currencies": [
      {
        "code": "EUR",
        "name": "Euro",
        "symbol": "€"
      }
    ],
    "languages": [
      {
        "name": "Dutch",
        "iso639_1": "nl",
        "iso639_2": "nld",
        "nativeName": "Nederlands"
      }
    ]
  },
  {
    "name": {
      "common": "New Caledonia",
      "official": "New Caledonia"
    },
    "capital": "Nouméa",
    "subregion": "Melanesia",
    "region": "Oceania",
    "population": 271960,
    "flags": {
      "png": "https://flagcdn.com/w320/nc.png",
      "svg": "https://flagcdn.com/nc.svg"
    },
    "currencies": [
      {
        "code": "XPF",
        "name": "CFP franc",
        "symbol": "Fr"
      }
    ],
    "languages": [
      {
        "name": "French",
        "iso639_1": "fr",
        "iso639_2": "fra",
        "nativeName": "français"
      }
    ]
  },
  {
    "name": {
      "common": "New Zealand",
      "official": "New Zealand"
    },
    "capital": "Wellington",
    "subregion": "Australia and New Zealand",
    "region": "Oceania",
    "population": 5084300,
    "flags": {
      "png": "https://flagcdn.com/w320/nz.png",
      "svg": "https://flagcdn.com/nz.svg"
    },
    "currencies": [
      {
        "code": "NZD",
        "name": "New Zealand dollar",
        "symbol": "$"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      },
      {
        "name": "Māori",
        "iso639_1": "mi",
        "iso639_2": "mri",
        "nativeName": "te reo Māori"
      }
    ]
  },
  {
    "name": {
      "common": "Nicaragua",
      "official": "Nicaragua"
    },
    "capital": "Managua",
    "subregion": "Central America",
    "region": "Americas",
    "population": 6624554,
    "flags": {
      "png": "https://flagcdn.com/w320/ni.png",
      "svg": "https://flagcdn.com/ni.svg"
    },
    "currencies": [
      {
        "code": "NIO",
        "name": "Nicaraguan córdoba",
        "symbol": "C$"
      }
    ],
    "languages": [
      {
        "name": "Spanish",
        "iso639_1": "es",
        "iso639_2": "spa",
        "nativeName": "Español"
      }
    ]
  },
  {
    "name": {
      "common": "Niger",
      "official": "Niger"
    },
    "capital": "Niamey",
    "subregion": "Western Africa",
    "region": "Africa",
    "population": 24206636,
    "flags": {
      "png": "https://flagcdn.com/w320/ne.png",
      "svg": "https://flagcdn.com/ne.svg"
    },
    "currencies": [
      {
        "code": "XOF",
        "name": "West African CFA franc",
        "symbol": "Fr"
      }
    ],
    "languages": [
      {
        "name": "French",
        "iso639_1": "fr",
        "iso639_2": "fra",
        "nativeName": "français"
      }
    ]
  },
  {
    "name": {
      "common": "Nigeria",
      "official": "Nigeria"
    },
    "capital": "Abuja",
    "subregion": "Western Africa",
    "region": "Africa",
    "population": 206139587,
    "flags": {
      "png": "https://flagcdn.com/w320/ng.png",
      "svg": "https://flagcdn.com/ng.svg"
    },
    "currencies": [
      {
        "code": "NGN",
        "name": "Nigerian naira",
        "symbol": "₦"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      }
    ]
  },
  {
    "name": {
      "common": "Niue",
      "official": "Niue"
    },
    "capital": "Alofi",
    "subregion": "Polynesia",
    "region": "Oceania",
    "population": 1470,
    "flags": {
      "png": "https://flagcdn.com/w320/nu.png",
      "svg": "https://flagcdn.com/nu.svg"
    },
    "currencies": [
      {
        "code": "NZD",
        "name": "New Zealand dollar",
        "symbol": "$"
      },
      {
        "code": "NZD",
        "name": "Niue dollar",
        "symbol": "$"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      }
    ]
  },
  {
    "name": {
      "common": "Norfolk Island",
      "official": "Norfolk Island"
    },
    "capital": "Kingston",
    "subregion": "Australia and New Zealand",
    "region": "Oceania",
    "population": 2302,
    "flags": {
      "png": "https://flagcdn.com/w320/nf.png",
      "svg": "https://flagcdn.com/nf.svg"
    },
    "currencies": [
      {
        "code": "AUD",
        "name": "Australian dollar",
        "symbol": "$"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      }
    ]
  },
  {
    "name": {
      "common": "North Macedonia",
      "official": "North Macedonia"
    },
    "capital": "Skopje",
    "subregion": "Southern Europe",
    "region": "Europe",
    "population": 2083380,
    "flags": {
      "png": "https://flagcdn.com/w320/mk.png",
      "svg": "https://flagcdn.com/mk.svg"
    },
    "currencies": [
      {
        "code": "MKD",
        "name": "Macedonian denar",
        "symbol": "ден"
      }
    ],
    "languages": [
      {
        "name": "Macedonian",
        "iso639_1": "mk",
        "iso639_2": "mkd",
        "nativeName": "македонски јазик"
      }
    ]
  },
  {
    "name": {
      "common": "Northern Mariana Islands",
      "official": "Northern Mariana Islands"
    },
    "capital": "Saipan",
    "subregion": "Micronesia",
    "region": "Oceania",
    "population": 57557,
    "flags": {
      "png": "https://flagcdn.com/w320/mp.png",
      "svg": "https://flagcdn.com/mp.svg"
    },
    "currencies": [
      {
        "code": "USD",
        "name": "United States dollar",
        "symbol": "$"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      },
      {
        "name": "Chamorro",
        "iso639_1": "ch",
        "iso639_2": "cha",
        "nativeName": "Chamoru"
      }
    ]
  },
  {
    "name": {
      "common": "Norway",
      "official": "Norway"
    },
    "capital": "Oslo",
    "subregion": "Northern Europe",
    "region": "Europe",
    "population": 5379475,
    "flags": {
      "png": "https://flagcdn.com/w320/no.png",
      "svg": "https://flagcdn.com/no.svg"
    },
    "currencies": [
      {
        "code": "NOK",
        "name": "Norwegian krone",
        "symbol": "kr"
      }
    ],
    "languages": [
      {
        "name": "Norwegian",
        "iso639_1": "no",
        "iso639_2": "nor",
        "nativeName": "Norsk"
      },
      {
        "name": "Norwegian Bokmål",
        "iso639_1": "nb",
        "iso639_2": "nob",
        "nativeName": "Norsk bokmål"
      },
      {
        "name": "Norwegian Nynorsk",
        "iso639_1": "nn",
        "iso639_2": "nno",
        "nativeName": "Norsk nynorsk"
      }
    ]
  },
  {
    "name": {
      "common": "Oman",
      "official": "Oman"
    },
    "capital": "Muscat",
    "subregion": "Western Asia",
    "region": "Asia",
    "population": 5106622,
    "flags": {
      "png": "https://flagcdn.com/w320/om.png",
      "svg": "https://flagcdn.com/om.svg"
    },
    "currencies": [
      {
        "code": "OMR",
        "name": "Omani rial",
        "symbol": "ر.ع."
      }
    ],
    "languages": [
      {
        "name": "Arabic",
        "iso639_1": "ar",
        "iso639_2": "ara",
        "nativeName": "العربية"
      }
    ]
  },
  {
    "name": {
      "common": "Pakistan",
      "official": "Pakistan"
    },
    "capital": "Islamabad",
    "subregion": "Southern Asia",
    "region": "Asia",
    "population": 220892331,
    "flags": {
      "png": "https://flagcdn.com/w320/pk.png",
      "svg": "https://flagcdn.com/pk.svg"
    },
    "currencies": [
      {
        "code": "PKR",
        "name": "Pakistani rupee",
        "symbol": "₨"
      }
    ],
    "languages": [
      {
        "name": "Urdu",
        "iso639_1": "ur",
        "iso639_2": "urd",
        "nativeName": "اردو"
      },
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      }
    ]
  },
  {
    "name": {
      "common": "Palau",
      "official": "Palau"
    },
    "capital": "Ngerulmud",
    "subregion": "Micronesia",
    "region": "Oceania",
    "population": 18092,
    "flags": {
      "png": "https://flagcdn.com/w320/pw.png",
      "svg": "https://flagcdn.com/pw.svg"
    },
    "currencies": [
      {
        "code": "USD",
        "name": "United States dollar",
        "symbol": "$"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      }
    ]
  },
  {
    "name": {
      "common": "Palestine, State of",
      "official": "Palestine, State of"
    },
    "capital": "Ramallah",
    "subregion": "Western Asia",
    "region": "Asia",
    "population": 4803269,
    "flags": {
      "png": "https://flagcdn.com/w320/ps.png",
      "svg": "https://flagcdn.com/ps.svg"
    },
    "currencies": [
      {
        "code": "EGP",
        "name": "Egyptian pound",
        "symbol": "E£"
      },
      {
        "code": "ILS",
        "name": "Israeli new shekel",
        "symbol": "₪"
      },
      {
        "code": "JOD",
        "name": "Jordanian dinar",
        "symbol": "د.أ"
      }
    ],
    "languages": [
      {
        "name": "Arabic",
        "iso639_1": "ar",
        "iso639_2": "ara",
        "nativeName": "العربية"
      }
    ]
  },
  {
    "name": {
      "common": "Panama",
      "official": "Panama"
    },
    "capital": "Panama City",
    "subregion": "Central America",
    "region": "Americas",
    "population": 4314768,
    "flags": {
      "png": "https://flagcdn.com/w320/pa.png",
      "svg": "https://flagcdn.com/pa.svg"
    },
    "currencies": [
      {
        "code": "PAB",
        "name": "Panamanian balboa",
        "symbol": "B/."
      },
      {
        "code": "USD",
        "name": "United States dollar",
        "symbol": "$"
      }
    ],
    "languages": [
      {
        "name": "Spanish",
        "iso639_1": "es",
        "iso639_2": "spa",
        "nativeName": "Español"
      }
    ]
  },
  {
    "name": {
      "common": "Papua New Guinea",
      "official": "Papua New Guinea"
    },
    "capital": "Port Moresby",
    "subregion": "Melanesia",
    "region": "Oceania",
    "population": 8947027,
    "flags": {
      "png": "https://flagcdn.com/w320/pg.png",
      "svg": "https://flagcdn.com/pg.svg"
    },
    "currencies": [
      {
        "code": "PGK",
        "name": "Papua New Guinean kina",
        "symbol": "K"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      }
    ]
  },
  {
    "name": {
      "common": "Paraguay",
      "official": "Paraguay"
    },
    "capital": "Asunción",
    "subregion": "South America",
    "region": "Americas",
    "population": 7132530,
    "flags": {
      "png": "https://flagcdn.com/w320/py.png",
      "svg": "https://flagcdn.com/py.svg"
    },
    "currencies": [
      {
        "code": "PYG",
        "name": "Paraguayan guaraní",
        "symbol": "₲"
      }
    ],
    "languages": [
      {
        "name": "Spanish",
        "iso639_1": "es",
        "iso639_2": "spa",
        "nativeName": "Español"
      },
      {
        "name": "Guaraní",
        "iso639_1": "gn",
        "iso639_2": "grn",
        "nativeName": "Avañe'ẽ"
      }
    ]
  },
  {
    "name": {
      "common": "Peru",
      "official": "Peru"
    },
    "capital": "Lima",
    "subregion": "South America",
    "region": "Americas",
    "population": 32971846,
    "flags": {
      "png": "https://flagcdn.com/w320/pe.png",
      "svg": "https://flagcdn.com/pe.svg"
    },
    "currencies": [
      {
        "code": "PEN",
        "name": "Peruvian sol",
        "symbol": "S/."
      }
    ],
    "languages": [
      {
        "name": "Spanish",
        "iso639_1": "es",
        "iso639_2": "spa",
        "nativeName": "Español"
      }
    ]
  },
  {
    "name": {
      "common": "Philippines",
      "official": "Philippines"
    },
    "capital": "Manila",
    "subregion": "South-Eastern Asia",
    "region": "Asia",
    "population": 109581085,
    "flags": {
      "png": "https://flagcdn.com/w320/ph.png",
      "svg": "https://flagcdn.com/ph.svg"
    },
    "currencies": [
      {
        "code": "PHP",
        "name": "Philippine peso",
        "symbol": "₱"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      }
    ]
  },
  {
    "name": {
      "common": "Pitcairn",
      "official": "Pitcairn"
    },
    "capital": "Adamstown",
    "subregion": "Polynesia",
    "region": "Oceania",
    "population": 56,
    "flags": {
      "png": "https://flagcdn.com/w320/pn.png",
      "svg": "https://flagcdn.com/pn.svg"
    },
    "currencies": [
      {
        "code": "NZD",
        "name": "New Zealand dollar",
        "symbol": "$"
      },
      {
        "code": "PND",
        "name": "Pitcairn Islands dollar",
        "symbol": "$"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      }
    ]
  },
  {
    "name": {
      "common": "Poland",
      "official": "Poland"
    },
    "capital": "Warsaw",
    "subregion": "Central Europe",
    "region": "Europe",
    "population": 37950802,
    "flags": {
      "png": "https://flagcdn.com/w320/pl.png",
      "svg": "https://flagcdn.com/pl.svg"
    },
    "currencies": [
      {
        "code": "PLN",
        "name": "Polish złoty",
        "symbol": "zł"
      }
    ],
    "languages": [
      {
        "name": "Polish",
        "iso639_1": "pl",
        "iso639_2": "pol",
        "nativeName": "język polski"
      }
    ]
  },
  {
    "name": {
      "common": "Portugal",
      "official": "Portugal"
    },
    "capital": "Lisbon",
    "subregion": "Southern Europe",
    "region": "Europe",
    "population": 10305564,
    "flags": {
      "png": "https://flagcdn.com/w320/pt.png",
      "svg": "https://flagcdn.com/pt.svg"
    },
    "currencies": [
      {
        "code": "EUR",
        "name": "Euro",
        "symbol": "€"
      }
    ],
    "languages": [
      {
        "name": "Portuguese",
        "iso639_1": "pt",
        "iso639_2": "por",
        "nativeName": "Português"
      }
    ]
  },
  {
    "name": {
      "common": "Puerto Rico",
      "official": "Puerto Rico"
    },
    "capital": "San Juan",
    "subregion": "Caribbean",
    "region": "Americas",
    "population": 3194034,
    "flags": {
      "png": "https://flagcdn.com/w320/pr.png",
      "svg": "https://flagcdn.com/pr.svg"
    },
    "currencies": [
      {
        "code": "USD",
        "name": "United States dollar",
        "symbol": "$"
      }
    ],
    "languages": [
      {
        "name": "Spanish",
        "iso639_1": "es",
        "iso639_2": "spa",
        "nativeName": "Español"
      },
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      }
    ]
  },
  {
    "name": {
      "common": "Qatar",
      "official": "Qatar"
    },
    "capital": "Doha",
    "subregion": "Western Asia",
    "region": "Asia",
    "population": 2881060,
    "flags": {
      "png": "https://flagcdn.com/w320/qa.png",
      "svg": "https://flagcdn.com/qa.svg"
    },
    "currencies": [
      {
        "code": "QAR",
        "name": "Qatari riyal",
        "symbol": "ر.ق"
      }
    ],
    "languages": [
      {
        "name": "Arabic",
        "iso639_1": "ar",
        "iso639_2": "ara",
        "nativeName": "العربية"
      }
    ]
  },
  {
    "name": {
      "common": "Republic of Kosovo",
      "official": "Republic of Kosovo"
    },
    "capital": "Pristina",
    "subregion": "Eastern Europe",
    "region": "Europe",
    "population": 1775378,
    "flags": {
      "png": "https://flagcdn.com/w320/xk.png",
      "svg": "https://flagcdn.com/xk.svg"
    },
    "currencies": [
      {
        "code": "EUR",
        "name": "Euro",
        "symbol": "€"
      }
    ],
    "languages": [
      {
        "name": "Albanian",
        "iso639_1": "sq",
        "iso639_2": "sqi",
        "nativeName": "Shqip"
      },
      {
        "name": "Serbian",
        "iso639_1": "sr",
        "iso639_2": "srp",
        "nativeName": "српски језик"
      }
    ]
  },
  {
    "name": {
      "common": "Réunion",
      "official": "Réunion"
    },
    "capital": "Saint-Denis",
    "subregion": "Eastern Africa",
    "region": "Africa",
    "population": 840974,
    "flags": {
      "png": "https://flagcdn.com/w320/re.png",
      "svg": "https://flagcdn.com/re.svg"
    },
    "currencies": [
      {
        "code": "EUR",
        "name": "Euro",
        "symbol": "€"
      }
    ],
    "languages": [
      {
        "name": "French",
        "iso639_1": "fr",
        "iso639_2": "fra",
        "nativeName": "français"
      }
    ]
  },
  {
    "name": {
      "common": "Romania",
      "official": "Romania"
    },
    "capital": "Bucharest",
    "subregion": "Eastern Europe",
    "region": "Europe",
    "population": 19286123,
    "flags": {
      "png": "https://flagcdn.com/w320/ro.png",
      "svg": "https://flagcdn.com/ro.svg"
    },
    "currencies": [
      {
        "code": "RON",
        "name": "Romanian leu",
        "symbol": "lei"
      }
    ],
    "languages": [
      {
        "name": "Romanian",
        "iso639_1": "ro",
        "iso639_2": "ron",
        "nativeName": "Română"
      }
    ]
  },
  {
    "name": {
      "common": "Russian Federation",
      "official": "Russian Federation"
    },
    "capital": "Moscow",
    "subregion": "Eastern Europe",
    "region": "Europe",
    "population": 144104080,
    "flags": {
      "png": "https://flagcdn.com/w320/ru.png",
      "svg": "https://flagcdn.com/ru.svg"
    },
    "currencies": [
      {
        "code": "RUB",
        "name": "Russian ruble",
        "symbol": "₽"
      }
    ],
    "languages": [
      {
        "name": "Russian",
        "iso639_1": "ru",
        "iso639_2": "rus",
        "nativeName": "Русский"
      }
    ]
  },
  {
    "name": {
      "common": "Rwanda",
      "official": "Rwanda"
    },
    "capital": "Kigali",
    "subregion": "Eastern Africa",
    "region": "Africa",
    "population": 12952209,
    "flags": {
      "png": "https://flagcdn.com/w320/rw.png",
      "svg": "https://flagcdn.com/rw.svg"
    },
    "currencies": [
      {
        "code": "RWF",
        "name": "Rwandan franc",
        "symbol": "Fr"
      }
    ],
    "languages": [
      {
        "name": "Kinyarwanda",
        "iso639_1": "rw",
        "iso639_2": "kin",
        "nativeName": "Ikinyarwanda"
      },
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      },
      {
        "name": "French",
        "iso639_1": "fr",
        "iso639_2": "fra",
        "nativeName": "français"
      }
    ]
  },
  {
    "name": {
      "common": "Saint Barthélemy",
      "official": "Saint Barthélemy"
    },
    "capital": "Gustavia",
    "subregion": "Caribbean",
    "region": "Americas",
    "population": 9417,
    "flags": {
      "png": "https://flagcdn.com/w320/bl.png",
      "svg": "https://flagcdn.com/bl.svg"
    },
    "currencies": [
      {
        "code": "EUR",
        "name": "Euro",
        "symbol": "€"
      }
    ],
    "languages": [
      {
        "name": "French",
        "iso639_1": "fr",
        "iso639_2": "fra",
        "nativeName": "français"
      }
    ]
  },
  {
    "name": {
      "common": "Saint Helena, Ascension and Tristan da Cunha",
      "official": "Saint Helena, Ascension and Tristan da Cunha"
    },
    "capital": "Jamestown",
    "subregion": "Western Africa",
    "region": "Africa",
    "population": 4255,
    "flags": {
      "png": "https://flagcdn.com/w320/sh.png",
      "svg": "https://flagcdn.com/sh.svg"
    },
    "currencies": [
      {
        "code": "SHP",
        "name": "Saint Helena pound",
        "symbol": "£"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      }
    ]
  },
  {
    "name": {
      "common": "Saint Kitts and Nevis",
      "official": "Saint Kitts and Nevis"
    },
    "capital": "Basseterre",
    "subregion": "Caribbean",
    "region": "Americas",
    "population": 53192,
    "flags": {
      "png": "https://flagcdn.com/w320/kn.png",
      "svg": "https://flagcdn.com/kn.svg"
    },
    "currencies": [
      {
        "code": "XCD",
        "name": "East Caribbean dollar",
        "symbol": "$"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      }
    ]
  },
  {
    "name": {
      "common": "Saint Lucia",
      "official": "Saint Lucia"
    },
    "capital": "Castries",
    "subregion": "Caribbean",
    "region": "Americas",
    "population": 183629,
    "flags": {
      "png": "https://flagcdn.com/w320/lc.png",
      "svg": "https://flagcdn.com/lc.svg"
    },
    "currencies": [
      {
        "code": "XCD",
        "name": "East Caribbean dollar",
        "symbol": "$"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      }
    ]
  },
  {
    "name": {
      "common": "Saint Martin (French part)",
      "official": "Saint Martin (French part)"
    },
    "capital": "Marigot",
    "subregion": "Caribbean",
    "region": "Americas",
    "population": 38659,
    "flags": {
      "png": "https://flagcdn.com/w320/mf.png",
      "svg": "https://flagcdn.com/mf.svg"
    },
    "currencies": [
      {
        "code": "EUR",
        "name": "Euro",
        "symbol": "€"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      },
      {
        "name": "French",
        "iso639_1": "fr",
        "iso639_2": "fra",
        "nativeName": "français"
      },
      {
        "name": "Dutch",
        "iso639_1": "nl",
        "iso639_2": "nld",
        "nativeName": "Nederlands"
      }
    ]
  },
  {
    "name": {
      "common": "Saint Pierre and Miquelon",
      "official": "Saint Pierre and Miquelon"
    },
    "capital": "Saint-Pierre",
    "subregion": "Northern America",
    "region": "Americas",
    "population": 6069,
    "flags": {
      "png": "https://flagcdn.com/w320/pm.png",
      "svg": "https://flagcdn.com/pm.svg"
    },
    "currencies": [
      {
        "code": "EUR",
        "name": "Euro",
        "symbol": "€"
      }
    ],
    "languages": [
      {
        "name": "French",
        "iso639_1": "fr",
        "iso639_2": "fra",
        "nativeName": "français"
      }
    ]
  },
  {
    "name": {
      "common": "Saint Vincent and the Grenadines",
      "official": "Saint Vincent and the Grenadines"
    },
    "capital": "Kingstown",
    "subregion": "Caribbean",
    "region": "Americas",
    "population": 110947,
    "flags": {
      "png": "https://flagcdn.com/w320/vc.png",
      "svg": "https://flagcdn.com/vc.svg"
    },
    "currencies": [
      {
        "code": "XCD",
        "name": "East Caribbean dollar",
        "symbol": "$"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      }
    ]
  },
  {
    "name": {
      "common": "Samoa",
      "official": "Samoa"
    },
    "capital": "Apia",
    "subregion": "Polynesia",
    "region": "Oceania",
    "population": 198410,
    "flags": {
      "png": "https://flagcdn.com/w320/ws.png",
      "svg": "https://flagcdn.com/ws.svg"
    },
    "currencies": [
      {
        "code": "WST",
        "name": "Samoan tālā",
        "symbol": "T"
      }
    ],
    "languages": [
      {
        "name": "Samoan",
        "iso639_1": "sm",
        "iso639_2": "smo",
        "nativeName": "gagana fa'a Samoa"
      },
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      }
    ]
  },
  {
    "name": {
      "common": "San Marino",
      "official": "San Marino"
    },
    "capital": "City of San Marino",
    "subregion": "Southern Europe",
    "region": "Europe",
    "population": 33938,
    "flags": {
      "png": "https://flagcdn.com/w320/sm.png",
      "svg": "https://flagcdn.com/sm.svg"
    },
    "currencies": [
      {
        "code": "EUR",
        "name": "Euro",
        "symbol": "€"
      }
    ],
    "languages": [
      {
        "name": "Italian",
        "iso639_1": "it",
        "iso639_2": "ita",
        "nativeName": "Italiano"
      }
    ]
  },
  {
    "name": {
      "common": "Sao Tome and Principe",
      "official": "Sao Tome and Principe"
    },
    "capital": "São Tomé",
    "subregion": "Middle Africa",
    "region": "Africa",
    "population": 219161,
    "flags": {
      "png": "https://flagcdn.com/w320/st.png",
      "svg": "https://flagcdn.com/st.svg"
    },
    "currencies": [
      {
        "code": "STD",
        "name": "São Tomé and Príncipe dobra",
        "symbol": "Db"
      }
    ],
    "languages": [
      {
        "name": "Portuguese",
        "iso639_1": "pt",
        "iso639_2": "por",
        "nativeName": "Português"
      }
    ]
  },
  {
    "name": {
      "common": "Saudi Arabia",
      "official": "Saudi Arabia"
    },
    "capital": "Riyadh",
    "subregion": "Western Asia",
    "region": "Asia",
    "population": 34813867,
    "flags": {
      "png": "https://flagcdn.com/w320/sa.png",
      "svg": "https://flagcdn.com/sa.svg"
    },
    "currencies": [
      {
        "code": "SAR",
        "name": "Saudi riyal",
        "symbol": "ر.س"
      }
    ],
    "languages": [
      {
        "name": "Arabic",
        "iso639_1": "ar",
        "iso639_2": "ara",
        "nativeName": "العربية"
      }
    ]
  },
  {
    "name": {
      "common": "Senegal",
      "official": "Senegal"
    },
    "capital": "Dakar",
    "subregion": "Western Africa",
    "region": "Africa",
    "population": 16743930,
    "flags": {
      "png": "https://flagcdn.com/w320/sn.png",
      "svg": "https://flagcdn.com/sn.svg"
    },
    "currencies": [
      {
        "code": "XOF",
        "name": "West African CFA franc",
        "symbol": "Fr"
      }
    ],
    "languages": [
      {
        "name": "French",
        "iso639_1": "fr",
        "iso639_2": "fra",
        "nativeName": "français"
      }
    ]
  },
  {
    "name": {
      "common": "Serbia",
      "official": "Serbia"
    },
    "capital": "Belgrade",
    "subregion": "Southern Europe",
    "region": "Europe",
    "population": 6908224,
    "flags": {
      "png": "https://flagcdn.com/w320/rs.png",
      "svg": "https://flagcdn.com/rs.svg"
    },
    "currencies": [
      {
        "code": "RSD",
        "name": "Serbian dinar",
        "symbol": "дин."
      }
    ],
    "languages": [
      {
        "name": "Serbian",
        "iso639_1": "sr",
        "iso639_2": "srp",
        "nativeName": "српски језик"
      }
    ]
  },
  {
    "name": {
      "common": "Seychelles",
      "official": "Seychelles"
    },
    "capital": "Victoria",
    "subregion": "Eastern Africa",
    "region": "Africa",
    "population": 98462,
    "flags": {
      "png": "https://flagcdn.com/w320/sc.png",
      "svg": "https://flagcdn.com/sc.svg"
    },
    "currencies": [
      {
        "code": "SCR",
        "name": "Seychellois rupee",
        "symbol": "₨"
      }
    ],
    "languages": [
      {
        "name": "French",
        "iso639_1": "fr",
        "iso639_2": "fra",
        "nativeName": "français"
      },
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      }
    ]
  },
  {
    "name": {
      "common": "Sierra Leone",
      "official": "Sierra Leone"
    },
    "capital": "Freetown",
    "subregion": "Western Africa",
    "region": "Africa",
    "population": 7976985,
    "flags": {
      "png": "https://flagcdn.com/w320/sl.png",
      "svg": "https://flagcdn.com/sl.svg"
    },
    "currencies": [
      {
        "code": "SLL",
        "name": "Sierra Leonean leone",
        "symbol": "Le"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      }
    ]
  },
  {
    "name": {
      "common": "Singapore",
      "official": "Singapore"
    },
    "capital": "Singapore",
    "subregion": "South-Eastern Asia",
    "region": "Asia",
    "population": 5685807,
    "flags": {
      "png": "https://flagcdn.com/w320/sg.png",
      "svg": "https://flagcdn.com/sg.svg"
    },
    "currencies": [
      {
        "code": "SGD",
        "name": "Singapore dollar",
        "symbol": "$"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      },
      {
        "name": "Malay",
        "iso639_1": "ms",
        "iso639_2": "msa",
        "nativeName": "bahasa Melayu"
      },
      {
        "name": "Tamil",
        "iso639_1": "ta",
        "iso639_2": "tam",
        "nativeName": "தமிழ்"
      },
      {
        "name": "Chinese",
        "iso639_1": "zh",
        "iso639_2": "zho",
        "nativeName": "中文 (Zhōngwén)"
      }
    ]
  },
  {
    "name": {
      "common": "Sint Maarten (Dutch part)",
      "official": "Sint Maarten (Dutch part)"
    },
    "capital": "Philipsburg",
    "subregion": "Caribbean",
    "region": "Americas",
    "population": 40812,
    "flags": {
      "png": "https://flagcdn.com/w320/sx.png",
      "svg": "https://flagcdn.com/sx.svg"
    },
    "currencies": [
      {
        "code": "ANG",
        "name": "Netherlands Antillean guilder",
        "symbol": "ƒ"
      }
    ],
    "languages": [
      {
        "name": "Dutch",
        "iso639_1": "nl",
        "iso639_2": "nld",
        "nativeName": "Nederlands"
      },
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      }
    ]
  },
  {
    "name": {
      "common": "Slovakia",
      "official": "Slovakia"
    },
    "capital": "Bratislava",
    "subregion": "Central Europe",
    "region": "Europe",
    "population": 5458827,
    "flags": {
      "png": "https://flagcdn.com/w320/sk.png",
      "svg": "https://flagcdn.com/sk.svg"
    },
    "currencies": [
      {
        "code": "EUR",
        "name": "Euro",
        "symbol": "€"
      }
    ],
    "languages": [
      {
        "name": "Slovak",
        "iso639_1": "sk",
        "iso639_2": "slk",
        "nativeName": "slovenčina"
      }
    ]
  },
  {
    "name": {
      "common": "Slovenia",
      "official": "Slovenia"
    },
    "capital": "Ljubljana",
    "subregion": "Southern Europe",
    "region": "Europe",
    "population": 2100126,
    "flags": {
      "png": "https://flagcdn.com/w320/si.png",
      "svg": "https://flagcdn.com/si.svg"
    },
    "currencies": [
      {
        "code": "EUR",
        "name": "Euro",
        "symbol": "€"
      }
    ],
    "languages": [
      {
        "name": "Slovene",
        "iso639_1": "sl",
        "iso639_2": "slv",
        "nativeName": "slovenski jezik"
      }
    ]
  },
  {
    "name": {
      "common": "Solomon Islands",
      "official": "Solomon Islands"
    },
    "capital": "Honiara",
    "subregion": "Melanesia",
    "region": "Oceania",
    "population": 686878,
    "flags": {
      "png": "https://flagcdn.com/w320/sb.png",
      "svg": "https://flagcdn.com/sb.svg"
    },
    "currencies": [
      {
        "code": "SBD",
        "name": "Solomon Islands dollar",
        "symbol": "$"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      }
    ]
  },
  {
    "name": {
      "common": "Somalia",
      "official": "Somalia"
    },
    "capital": "Mogadishu",
    "subregion": "Eastern Africa",
    "region": "Africa",
    "population": 15893219,
    "flags": {
      "png": "https://flagcdn.com/w320/so.png",
      "svg": "https://flagcdn.com/so.svg"
    },
    "currencies": [
      {
        "code": "SOS",
        "name": "Somali shilling",
        "symbol": "Sh"
      }
    ],
    "languages": [
      {
        "name": "Somali",
        "iso639_1": "so",
        "iso639_2": "som",
        "nativeName": "Soomaaliga"
      },
      {
        "name": "Arabic",
        "iso639_1": "ar",
        "iso639_2": "ara",
        "nativeName": "العربية"
      }
    ]
  },
  {
    "name": {
      "common": "South Africa",
      "official": "South Africa"
    },
    "capital": "Pretoria",
    "subregion": "Southern Africa",
    "region": "Africa",
    "population": 59308690,
    "flags": {
      "png": "https://flagcdn.com/w320/za.png",
      "svg": "https://flagcdn.com/za.svg"
    },
    "currencies": [
      {
        "code": "ZAR",
        "name": "South African rand",
        "symbol": "R"
      }
    ],
    "languages": [
      {
        "name": "Afrikaans",
        "iso639_1": "af",
        "iso639_2": "afr",
        "nativeName": "Afrikaans"
      },
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      },
      {
        "name": "Southern Ndebele",
        "iso639_1": "nr",
        "iso639_2": "nbl",
        "nativeName": "isiNdebele"
      },
      {
        "name": "Southern Sotho",
        "iso639_1": "st",
        "iso639_2": "sot",
        "nativeName": "Sesotho"
      },
      {
        "name": "Swati",
        "iso639_1": "ss",
        "iso639_2": "ssw",
        "nativeName": "SiSwati"
      },
      {
        "name": "Tswana",
        "iso639_1": "tn",
        "iso639_2": "tsn",
        "nativeName": "Setswana"
      },
      {
        "name": "Tsonga",
        "iso639_1": "ts",
        "iso639_2": "tso",
        "nativeName": "Xitsonga"
      },
      {
        "name": "Venda",
        "iso639_1": "ve",
        "iso639_2": "ven",
        "nativeName": "Tshivenḓa"
      },
      {
        "name": "Xhosa",
        "iso639_1": "xh",
        "iso639_2": "xho",
        "nativeName": "isiXhosa"
      },
      {
        "name": "Zulu",
        "iso639_1": "zu",
        "iso639_2": "zul",
        "nativeName": "isiZulu"
      }
    ]
  },
  {
    "name": {
      "common": "South Georgia and the South Sandwich Islands",
      "official": "South Georgia and the South Sandwich Islands"
    },
    "capital": "King Edward Point",
    "subregion": "South America",
    "region": "Americas",
    "population": 30,
    "flags": {
      "png": "https://flagcdn.com/w320/gs.png",
      "svg": "https://flagcdn.com/gs.svg"
    },
    "currencies": [
      {
        "code": "FKP",
        "name": "Falkland Islands Pound",
        "symbol": "£"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      }
    ]
  },
  {
    "name": {
      "common": "South Sudan",
      "official": "South Sudan"
    },
    "capital": "Juba",
    "subregion": "Middle Africa",
    "region": "Africa",
    "population": 11193729,
    "flags": {
      "png": "https://flagcdn.com/w320/ss.png",
      "svg": "https://flagcdn.com/ss.svg"
    },
    "currencies": [
      {
        "code": "SSP",
        "name": "South Sudanese pound",
        "symbol": "£"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      }
    ]
  },
  {
    "name": {
      "common": "Spain",
      "official": "Spain"
    },
    "capital": "Madrid",
    "subregion": "Southern Europe",
    "region": "Europe",
    "population": 47351567,
    "flags": {
      "png": "https://flagcdn.com/w320/es.png",
      "svg": "https://flagcdn.com/es.svg"
    },
    "currencies": [
      {
        "code": "EUR",
        "name": "Euro",
        "symbol": "€"
      }
    ],
    "languages": [
      {
        "name": "Spanish",
        "iso639_1": "es",
        "iso639_2": "spa",
        "nativeName": "Español"
      }
    ]
  },
  {
    "name": {
      "common": "Sri Lanka",
      "official": "Sri Lanka"
    },
    "capital": "Sri Jayawardenepura Kotte",
    "subregion": "Southern Asia",
    "region": "Asia",
    "population": 21919000,
    "flags": {
      "png": "https://flagcdn.com/w320/lk.png",
      "svg": "https://flagcdn.com/lk.svg"
    },
    "currencies": [
      {
        "code": "LKR",
        "name": "Sri Lankan rupee",
        "symbol": "Rs"
      }
    ],
    "languages": [
      {
        "name": "Sinhalese",
        "iso639_1": "si",
        "iso639_2": "sin",
        "nativeName": "සිංහල"
      },
      {
        "name": "Tamil",
        "iso639_1": "ta",
        "iso639_2": "tam",
        "nativeName": "தமிழ்"
      }
    ]
  },
  {
    "name": {
      "common": "Sudan",
      "official": "Sudan"
    },
    "capital": "Khartoum",
    "subregion": "Northern Africa",
    "region": "Africa",
    "population": 43849269,
    "flags": {
      "png": "https://flagcdn.com/w320/sd.png",
      "svg": "https://flagcdn.com/sd.svg"
    },
    "currencies": [
      {
        "code": "SDG",
        "name": "Sudanese pound",
        "symbol": "ج.س."
      }
    ],
    "languages": [
      {
        "name": "Arabic",
        "iso639_1": "ar",
        "iso639_2": "ara",
        "nativeName": "العربية"
      },
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      }
    ]
  },
  {
    "name": {
      "common": "Suriname",
      "official": "Suriname"
    },
    "capital": "Paramaribo",
    "subregion": "South America",
    "region": "Americas",
    "population": 586634,
    "flags": {
      "png": "https://flagcdn.com/w320/sr.png",
      "svg": "https://flagcdn.com/sr.svg"
    },
    "currencies": [
      {
        "code": "SRD",
        "name": "Surinamese dollar",
        "symbol": "$"
      }
    ],
    "languages": [
      {
        "name": "Dutch",
        "iso639_1": "nl",
        "iso639_2": "nld",
        "nativeName": "Nederlands"
      }
    ]
  },
  {
    "name": {
      "common": "Svalbard and Jan Mayen",
      "official": "Svalbard and Jan Mayen"
    },
    "capital": "Longyearbyen",
    "subregion": "Northern Europe",
    "region": "Europe",
    "population": 2562,
    "flags": {
      "png": "https://flagcdn.com/w320/sj.png",
      "svg": "https://flagcdn.com/sj.svg"
    },
    "currencies": [
      {
        "code": "NOK",
        "name": "Norwegian krone",
        "symbol": "kr"
      }
    ],
    "languages": [
      {
        "name": "Norwegian",
        "iso639_1": "no",
        "iso639_2": "nor",
        "nativeName": "Norsk"
      }
    ]
  },
  {
    "name": {
      "common": "Swaziland",
      "official": "Swaziland"
    },
    "capital": "Mbabane",
    "subregion": "Southern Africa",
    "region": "Africa",
    "population": 1160164,
    "flags": {
      "png": "https://flagcdn.com/w320/sz.png",
      "svg": "https://flagcdn.com/sz.svg"
    },
    "currencies": [
      {
        "code": "SZL",
        "name": "Swazi lilangeni",
        "symbol": "L"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      },
      {
        "name": "Swati",
        "iso639_1": "ss",
        "iso639_2": "ssw",
        "nativeName": "SiSwati"
      }
    ]
  },
  {
    "name": {
      "common": "Sweden",
      "official": "Sweden"
    },
    "capital": "Stockholm",
    "subregion": "Northern Europe",
    "region": "Europe",
    "population": 10353442,
    "flags": {
      "png": "https://flagcdn.com/w320/se.png",
      "svg": "https://flagcdn.com/se.svg"
    },
    "currencies": [
      {
        "code": "SEK",
        "name": "Swedish krona",
        "symbol": "kr"
      }
    ],
    "languages": [
      {
        "name": "Swedish",
        "iso639_1": "sv",
        "iso639_2": "swe",
        "nativeName": "svenska"
      }
    ]
  },
  {
    "name": {
      "common": "Switzerland",
      "official": "Switzerland"
    },
    "capital": "Bern",
    "subregion": "Central Europe",
    "region": "Europe",
    "population": 8636896,
    "flags": {
      "png": "https://flagcdn.com/w320/ch.png",
      "svg": "https://flagcdn.com/ch.svg"
    },
    "currencies": [
      {
        "code": "CHF",
        "name": "Swiss franc",
        "symbol": "Fr"
      }
    ],
    "languages": [
      {
        "name": "German",
        "iso639_1": "de",
        "iso639_2": "deu",
        "nativeName": "Deutsch"
      },
      {
        "name": "French",
        "iso639_1": "fr",
        "iso639_2": "fra",
        "nativeName": "français"
      },
      {
        "name": "Italian",
        "iso639_1": "it",
        "iso639_2": "ita",
        "nativeName": "Italiano"
      },
      {
        "name": "Romansh",
        "iso639_2": "roh"
      }
    ]
  },
  {
    "name": {
      "common": "Syrian Arab Republic",
      "official": "Syrian Arab Republic"
    },
    "capital": "Damascus",
    "subregion": "Western Asia",
    "region": "Asia",
    "population": 17500657,
    "flags": {
      "png": "https://flagcdn.com/w320/sy.png",
      "svg": "https://flagcdn.com/sy.svg"
    },
    "currencies": [
      {
        "code": "SYP",
        "name": "Syrian pound",
        "symbol": "£"
      }
    ],
    "languages": [
      {
        "name": "Arabic",
        "iso639_1": "ar",
        "iso639_2": "ara",
        "nativeName": "العربية"
      }
    ]
  },
  {
    "name": {
      "common": "Taiwan",
      "official": "Taiwan"
    },
    "capital": "Taipei",
    "subregion": "Eastern Asia",
    "region": "Asia",
    "population": 23503349,
    "flags": {
      "png": "https://flagcdn.com/w320/tw.png",
      "svg": "https://flagcdn.com/tw.svg"
    },
    "currencies": [
      {
        "code": "TWD",
        "name": "New Taiwan dollar",
        "symbol": "$"
      }
    ],
    "languages": [
      {
        "name": "Chinese",
        "iso639_1": "zh",
        "iso639_2": "zho",
        "nativeName": "中文 (Zhōngwén)"
      }
    ]
  },
  {
    "name": {
      "common": "Tajikistan",
      "official": "Tajikistan"
    },
    "capital": "Dushanbe",
    "subregion": "Central Asia",
    "region": "Asia",
    "population": 9537642,
    "flags": {
      "png": "https://flagcdn.com/w320/tj.png",
      "svg": "https://flagcdn.com/tj.svg"
    },
    "currencies": [
      {
        "code": "TJS",
        "name": "Tajikistani somoni",
        "symbol": "ЅМ"
      }
    ],
    "languages": [
      {
        "name": "Tajik",
        "iso639_1": "tg",
        "iso639_2": "tgk",
        "nativeName": "тоҷикӣ"
      },
      {
        "name": "Russian",
        "iso639_1": "ru",
        "iso639_2": "rus",
        "nativeName": "Русский"
      }
    ]
  },
  {
    "name": {
      "common": "Tanzania, United Republic of",
      "official": "Tanzania, United Republic of"
    },
    "capital": "Dodoma",
    "subregion": "Eastern Africa",
    "region": "Africa",
    "population": 59734213,
    "flags": {
      "png": "https://flagcdn.com/w320/tz.png",
      "svg": "https://flagcdn.com/tz.svg"
    },
    "currencies": [
      {
        "code": "TZS",
        "name": "Tanzanian shilling",
        "symbol": "Sh"
      }
    ],
    "languages": [
      {
        "name": "Swahili",
        "iso639_1": "sw",
        "iso639_2": "swa",
        "nativeName": "Kiswahili"
      },
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      }
    ]
  },
  {
    "name": {
      "common": "Thailand",
      "official": "Thailand"
    },
    "capital": "Bangkok",
    "subregion": "South-Eastern Asia",
    "region": "Asia",
    "population": 69799978,
    "flags": {
      "png": "https://flagcdn.com/w320/th.png",
      "svg": "https://flagcdn.com/th.svg"
    },
    "currencies": [
      {
        "code": "THB",
        "name": "Thai baht",
        "symbol": "฿"
      }
    ],
    "languages": [
      {
        "name": "Thai",
        "iso639_1": "th",
        "iso639_2": "tha",
        "nativeName": "ไทย"
      }
    ]
  },
  {
    "name": {
      "common": "Timor-Leste",
      "official": "Timor-Leste"
    },
    "capital": "Dili",
    "subregion": "South-Eastern Asia",
    "region": "Asia",
    "population": 1318442,
    "flags": {
      "png": "https://flagcdn.com/w320/tl.png",
      "svg": "https://flagcdn.com/tl.svg"
    },
    "currencies": [
      {
        "code": "USD",
        "name": "United States Dollar",
        "symbol": "$"
      }
    ],
    "languages": [
      {
        "name": "Portuguese",
        "iso639_1": "pt",
        "iso639_2": "por",
        "nativeName": "Português"
      }
    ]
  },
  {
    "name": {
      "common": "Togo",
      "official": "Togo"
    },
    "capital": "Lomé",
    "subregion": "Western Africa",
    "region": "Africa",
    "population": 8278737,
    "flags": {
      "png": "https://flagcdn.com/w320/tg.png",
      "svg": "https://flagcdn.com/tg.svg"
    },
    "currencies": [
      {
        "code": "XOF",
        "name": "West African CFA franc",
        "symbol": "Fr"
      }
    ],
    "languages": [
      {
        "name": "French",
        "iso639_1": "fr",
        "iso639_2": "fra",
        "nativeName": "français"
      }
    ]
  },
  {
    "name": {
      "common": "Tokelau",
      "official": "Tokelau"
    },
    "capital": "Fakaofo",
    "subregion": "Polynesia",
    "region": "Oceania",
    "population": 1411,
    "flags": {
      "png": "https://flagcdn.com/w320/tk.png",
      "svg": "https://flagcdn.com/tk.svg"
    },
    "currencies": [
      {
        "code": "NZD",
        "name": "New Zealand dollar",
        "symbol": "$"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      }
    ]
  },
  {
    "name": {
      "common": "Tonga",
      "official": "Tonga"
    },
    "capital": "Nuku'alofa",
    "subregion": "Polynesia",
    "region": "Oceania",
    "population": 105697,
    "flags": {
      "png": "https://flagcdn.com/w320/to.png",
      "svg": "https://flagcdn.com/to.svg"
    },
    "currencies": [
      {
        "code": "TOP",
        "name": "Tongan paʻanga",
        "symbol": "T$"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      },
      {
        "name": "Tonga (Tonga Islands)",
        "iso639_1": "to",
        "iso639_2": "ton",
        "nativeName": "faka Tonga"
      }
    ]
  },
  {
    "name": {
      "common": "Trinidad and Tobago",
      "official": "Trinidad and Tobago"
    },
    "capital": "Port of Spain",
    "subregion": "Caribbean",
    "region": "Americas",
    "population": 1399491,
    "flags": {
      "png": "https://flagcdn.com/w320/tt.png",
      "svg": "https://flagcdn.com/tt.svg"
    },
    "currencies": [
      {
        "code": "TTD",
        "name": "Trinidad and Tobago dollar",
        "symbol": "$"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      }
    ]
  },
  {
    "name": {
      "common": "Tunisia",
      "official": "Tunisia"
    },
    "capital": "Tunis",
    "subregion": "Northern Africa",
    "region": "Africa",
    "population": 11818618,
    "flags": {
      "png": "https://flagcdn.com/w320/tn.png",
      "svg": "https://flagcdn.com/tn.svg"
    },
    "currencies": [
      {
        "code": "TND",
        "name": "Tunisian dinar",
        "symbol": "د.ت"
      }
    ],
    "languages": [
      {
        "name": "Arabic",
        "iso639_1": "ar",
        "iso639_2": "ara",
        "nativeName": "العربية"
      }
    ]
  },
  {
    "name": {
      "common": "Turkey",
      "official": "Turkey"
    },
    "capital": "Ankara",
    "subregion": "Western Asia",
    "region": "Asia",
    "population": 84339067,
    "flags": {
      "png": "https://flagcdn.com/w320/tr.png",
      "svg": "https://flagcdn.com/tr.svg"
    },
    "currencies": [
      {
        "code": "TRY",
        "name": "Turkish lira",
        "symbol": "₺"
      }
    ],
    "languages": [
      {
        "name": "Turkish",
        "iso639_1": "tr",
        "iso639_2": "tur",
        "nativeName": "Türkçe"
      }
    ]
  },
  {
    "name": {
      "common": "Turkmenistan",
      "official": "Turkmenistan"
    },
    "capital": "Ashgabat",
    "subregion": "Central Asia",
    "region": "Asia",
    "population": 6031187,
    "flags": {
      "png": "https://flagcdn.com/w320/tm.png",
      "svg": "https://flagcdn.com/tm.svg"
    },
    "currencies": [
      {
        "code": "TMT",
        "name": "Turkmenistan manat",
        "symbol": "m"
      }
    ],
    "languages": [
      {
        "name": "Turkmen",
        "iso639_1": "tk",
        "iso639_2": "tuk",
        "nativeName": "Türkmen"
      },
      {
        "name": "Russian",
        "iso639_1": "ru",
        "iso639_2": "rus",
        "nativeName": "Русский"
      }
    ]
  },
  {
    "name": {
      "common": "Turks and Caicos Islands",
      "official": "Turks and Caicos Islands"
    },
    "capital": "Cockburn Town",
    "subregion": "Caribbean",
    "region": "Americas",
    "population": 38718,
    "flags": {
      "png": "https://flagcdn.com/w320/tc.png",
      "svg": "https://flagcdn.com/tc.svg"
    },
    "currencies": [
      {
        "code": "USD",
        "name": "United States dollar",
        "symbol": "$"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      }
    ]
  },
  {
    "name": {
      "common": "Tuvalu",
      "official": "Tuvalu"
    },
    "capital": "Funafuti",
    "subregion": "Polynesia",
    "region": "Oceania",
    "population": 11792,
    "flags": {
      "png": "https://flagcdn.com/w320/tv.png",
      "svg": "https://flagcdn.com/tv.svg"
    },
    "currencies": [
      {
        "code": "AUD",
        "name": "Australian dollar",
        "symbol": "$"
      },
      {
        "code": "TVD[G]",
        "name": "Tuvaluan dollar",
        "symbol": "$"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      }
    ]
  },
  {
    "name": {
      "common": "Uganda",
      "official": "Uganda"
    },
    "capital": "Kampala",
    "subregion": "Eastern Africa",
    "region": "Africa",
    "population": 45741000,
    "flags": {
      "png": "https://flagcdn.com/w320/ug.png",
      "svg": "https://flagcdn.com/ug.svg"
    },
    "currencies": [
      {
        "code": "UGX",
        "name": "Ugandan shilling",
        "symbol": "Sh"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      },
      {
        "name": "Swahili",
        "iso639_1": "sw",
        "iso639_2": "swa",
        "nativeName": "Kiswahili"
      }
    ]
  },
  {
    "name": {
      "common": "Ukraine",
      "official": "Ukraine"
    },
    "capital": "Kyiv",
    "subregion": "Eastern Europe",
    "region": "Europe",
    "population": 44134693,
    "flags": {
      "png": "https://flagcdn.com/w320/ua.png",
      "svg": "https://flagcdn.com/ua.svg"
    },
    "currencies": [
      {
        "code": "UAH",
        "name": "Ukrainian hryvnia",
        "symbol": "₴"
      }
    ],
    "languages": [
      {
        "name": "Ukrainian",
        "iso639_1": "uk",
        "iso639_2": "ukr",
        "nativeName": "Українська"
      }
    ]
  },
  {
    "name": {
      "common": "United Arab Emirates",
      "official": "United Arab Emirates"
    },
    "capital": "Abu Dhabi",
    "subregion": "Western Asia",
    "region": "Asia",
    "population": 9890400,
    "flags": {
      "png": "https://flagcdn.com/w320/ae.png",
      "svg": "https://flagcdn.com/ae.svg"
    },
    "currencies": [
      {
        "code": "AED",
        "name": "United Arab Emirates dirham",
        "symbol": "د.إ"
      }
    ],
    "languages": [
      {
        "name": "Arabic",
        "iso639_1": "ar",
        "iso639_2": "ara",
        "nativeName": "العربية"
      }
    ]
  },
  {
    "name": {
      "common": "United Kingdom of Great Britain and Northern Ireland",
      "official": "United Kingdom of Great Britain and Northern Ireland"
    },
    "capital": "London",
    "subregion": "Northern Europe",
    "region": "Europe",
    "population": 67215293,
    "flags": {
      "png": "https://flagcdn.com/w320/gb.png",
      "svg": "https://flagcdn.com/gb.svg"
    },
    "currencies": [
      {
        "code": "GBP",
        "name": "British pound",
        "symbol": "£"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      }
    ]
  },
  {
    "name": {
      "common": "United States Minor Outlying Islands",
      "official": "United States Minor Outlying Islands"
    },
    "capital": "N/A",
    "subregion": "Northern America",
    "region": "Americas",
    "population": 300,
    "flags": {
      "png": "https://flagcdn.com/w320/um.png",
      "svg": "https://flagcdn.com/um.svg"
    },
    "currencies": [
      {
        "code": "GBP",
        "name": "British pound",
        "symbol": "£"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      }
    ]
  },
  {
    "name": {
      "common": "United States of America",
      "official": "United States of America"
    },
    "capital": "Washington, D.C.",
    "subregion": "Northern America",
    "region": "Americas",
    "population": 329484123,
    "flags": {
      "png": "https://flagcdn.com/w320/us.png",
      "svg": "https://flagcdn.com/us.svg"
    },
    "currencies": [
      {
        "code": "USD",
        "name": "United States dollar",
        "symbol": "$"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      }
    ]
  },
  {
    "name": {
      "common": "Uruguay",
      "official": "Uruguay"
    },
    "capital": "Montevideo",
    "subregion": "South America",
    "region": "Americas",
    "population": 3473727,
    "flags": {
      "png": "https://flagcdn.com/w320/uy.png",
      "svg": "https://flagcdn.com/uy.svg"
    },
    "currencies": [
      {
        "code": "UYU",
        "name": "Uruguayan peso",
        "symbol": "$"
      }
    ],
    "languages": [
      {
        "name": "Spanish",
        "iso639_1": "es",
        "iso639_2": "spa",
        "nativeName": "Español"
      }
    ]
  },
  {
    "name": {
      "common": "Uzbekistan",
      "official": "Uzbekistan"
    },
    "capital": "Tashkent",
    "subregion": "Central Asia",
    "region": "Asia",
    "population": 34232050,
    "flags": {
      "png": "https://flagcdn.com/w320/uz.png",
      "svg": "https://flagcdn.com/uz.svg"
    },
    "currencies": [
      {
        "code": "UZS",
        "name": "Uzbekistani so'm",
        "symbol": "so'm"
      }
    ],
    "languages": [
      {
        "name": "Uzbek",
        "iso639_1": "uz",
        "iso639_2": "uzb",
        "nativeName": "Oʻzbek"
      },
      {
        "name": "Russian",
        "iso639_1": "ru",
        "iso639_2": "rus",
        "nativeName": "Русский"
      }
    ]
  },
  {
    "name": {
      "common": "Vanuatu",
      "official": "Vanuatu"
    },
    "capital": "Port Vila",
    "subregion": "Melanesia",
    "region": "Oceania",
    "population": 307150,
    "flags": {
      "png": "https://flagcdn.com/w320/vu.png",
      "svg": "https://flagcdn.com/vu.svg"
    },
    "currencies": [
      {
        "code": "VUV",
        "name": "Vanuatu vatu",
        "symbol": "Vt"
      }
    ],
    "languages": [
      {
        "name": "Bislama",
        "iso639_1": "bi",
        "iso639_2": "bis",
        "nativeName": "Bislama"
      },
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      },
      {
        "name": "French",
        "iso639_1": "fr",
        "iso639_2": "fra",
        "nativeName": "français"
      }
    ]
  },
  {
    "name": {
      "common": "Vatican City",
      "official": "Vatican City"
    },
    "capital": "Vatican City",
    "subregion": "Southern Europe",
    "region": "Europe",
    "population": 451,
    "flags": {
      "png": "https://flagcdn.com/w320/va.png",
      "svg": "https://flagcdn.com/va.svg"
    },
    "currencies": [
      {
        "code": "EUR",
        "name": "Euro",
        "symbol": "€"
      }
    ],
    "languages": [
      {
        "name": "Latin",
        "iso639_1": "la",
        "iso639_2": "lat",
        "nativeName": "latine"
      },
      {
        "name": "Italian",
        "iso639_1": "it",
        "iso639_2": "ita",
        "nativeName": "Italiano"
      },
      {
        "name": "French",
        "iso639_1": "fr",
        "iso639_2": "fra",
        "nativeName": "Français"
      },
      {
        "name": "German",
        "iso639_1": "de",
        "iso639_2": "deu",
        "nativeName": "Deutsch"
      }
    ]
  },
  {
    "name": {
      "common": "Venezuela (Bolivarian Republic of)",
      "official": "Venezuela (Bolivarian Republic of)"
    },
    "capital": "Caracas",
    "subregion": "South America",
    "region": "Americas",
    "population": 28435943,
    "flags": {
      "png": "https://flagcdn.com/w320/ve.png",
      "svg": "https://flagcdn.com/ve.svg"
    },
    "currencies": [
      {
        "code": "VEF",
        "name": "Venezuelan bolívar",
        "symbol": "Bs S"
      }
    ],
    "languages": [
      {
        "name": "Spanish",
        "iso639_1": "es",
        "iso639_2": "spa",
        "nativeName": "Español"
      }
    ]
  },
  {
    "name": {
      "common": "Vietnam",
      "official": "Vietnam"
    },
    "capital": "Hanoi",
    "subregion": "South-Eastern Asia",
    "region": "Asia",
    "population": 97338583,
    "flags": {
      "png": "https://flagcdn.com/w320/vn.png",
      "svg": "https://flagcdn.com/vn.svg"
    },
    "currencies": [
      {
        "code": "VND",
        "name": "Vietnamese đồng",
        "symbol": "₫"
      }
    ],
    "languages": [
      {
        "name": "Vietnamese",
        "iso639_1": "vi",
        "iso639_2": "vie",
        "nativeName": "Tiếng Việt"
      }
    ]
  },
  {
    "name": {
      "common": "Virgin Islands (British)",
      "official": "Virgin Islands (British)"
    },
    "capital": "Road Town",
    "subregion": "Caribbean",
    "region": "Americas",
    "population": 30237,
    "flags": {
      "png": "https://flagcdn.com/w320/vg.png",
      "svg": "https://flagcdn.com/vg.svg"
    },
    "currencies": [
      {
        "code": "USD",
        "name": "United States dollar",
        "symbol": "$"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      }
    ]
  },
  {
    "name": {
      "common": "Virgin Islands (U.S.)",
      "official": "Virgin Islands (U.S.)"
    },
    "capital": "Charlotte Amalie",
    "subregion": "Caribbean",
    "region": "Americas",
    "population": 106290,
    "flags": {
      "png": "https://flagcdn.com/w320/vi.png",
      "svg": "https://flagcdn.com/vi.svg"
    },
    "currencies": [
      {
        "code": "USD",
        "name": "United States dollar",
        "symbol": "$"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      }
    ]
  },
  {
    "name": {
      "common": "Wallis and Futuna",
      "official": "Wallis and Futuna"
    },
    "capital": "Mata-Utu",
    "subregion": "Polynesia",
    "region": "Oceania",
    "population": 11750,
    "flags": {
      "png": "https://flagcdn.com/w320/wf.png",
      "svg": "https://flagcdn.com/wf.svg"
    },
    "currencies": [
      {
        "code": "XPF",
        "name": "CFP franc",
        "symbol": "Fr"
      }
    ],
    "languages": [
      {
        "name": "French",
        "iso639_1": "fr",
        "iso639_2": "fra",
        "nativeName": "français"
      }
    ]
  },
  {
    "name": {
      "common": "Western Sahara",
      "official": "Western Sahara"
    },
    "capital": "El Aaiún",
    "subregion": "Northern Africa",
    "region": "Africa",
    "population": 510713,
    "flags": {
      "png": "https://flagcdn.com/w320/eh.png",
      "svg": "https://flagcdn.com/eh.svg"
    },
    "currencies": [
      {
        "code": "MAD",
        "name": "Moroccan dirham",
        "symbol": "د.م."
      },
      {
        "code": "DZD",
        "name": "Algerian dinar",
        "symbol": "د.ج"
      }
    ],
    "languages": [
      {
        "name": "Spanish",
        "iso639_1": "es",
        "iso639_2": "spa",
        "nativeName": "Español"
      }
    ]
  },
  {
    "name": {
      "common": "Yemen",
      "official": "Yemen"
    },
    "capital": "Sana'a",
    "subregion": "Western Asia",
    "region": "Asia",
    "population": 29825968,
    "flags": {
      "png": "https://flagcdn.com/w320/ye.png",
      "svg": "https://flagcdn.com/ye.svg"
    },
    "currencies": [
      {
        "code": "YER",
        "name": "Yemeni rial",
        "symbol": "﷼"
      }
    ],
    "languages": [
      {
        "name": "Arabic",
        "iso639_1": "ar",
        "iso639_2": "ara",
        "nativeName": "العربية"
      }
    ]
  },
  {
    "name": {
      "common": "Zambia",
      "official": "Zambia"
    },
    "capital": "Lusaka",
    "subregion": "Eastern Africa",
    "region": "Africa",
    "population": 18383956,
    "flags": {
      "png": "https://flagcdn.com/w320/zm.png",
      "svg": "https://flagcdn.com/zm.svg"
    },
    "currencies": [
      {
        "code": "ZMW",
        "name": "Zambian kwacha",
        "symbol": "ZK"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      }
    ]
  },
  {
    "name": {
      "common": "Zimbabwe",
      "official": "Zimbabwe"
    },
    "capital": "Harare",
    "subregion": "Southern Africa",
    "region": "Africa",
    "population": 14862927,
    "flags": {
      "png": "https://flagcdn.com/w320/zw.png",
      "svg": "https://flagcdn.com/zw.svg"
    },
    "currencies": [
      {
        "code": "ZMW",
        "name": "Zambian kwacha",
        "symbol": "K"
      }
    ],
    "languages": [
      {
        "name": "English",
        "iso639_1": "en",
        "iso639_2": "eng",
        "nativeName": "English"
      },
      {
        "name": "Shona",
        "iso639_1": "sn",
        "iso639_2": "sna",
        "nativeName": "chiShona"
      },
      {
        "name": "Northern Ndebele",
        "iso639_1": "nd",
        "iso639_2": "nde",
        "nativeName": "isiNdebele"
      }
    ]
  }
];

module.exports = data;
