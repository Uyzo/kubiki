// Города: GeoNames (geonames.org), лицензия CC BY 4.0. Собрано tools/cities.py.
// Строка: название;по-русски;по-арабски;другие названия;широта;долгота;страна;пояс (по убыванию населения)
window.CITIES={cc:["AE", "AF", "AL", "AM", "AO", "AR", "AT", "AU", "AZ", "BA", "BB", "BD", "BE", "BF", "BG", "BH", "BI", "BJ", "BN", "BO", "BR", "BS", "BT", "BW", "BY", "BZ", "CA", "CD", "CF", "CG", "CH", "CI", "CL", "CM", "CN", "CO", "CR", "CU", "CV", "CW", "CY", "CZ", "DE", "DJ", "DK", "DO", "DZ", "EC", "EE", "EG", "EH", "ER", "ES", "ET", "FI", "FJ", "FR", "GA", "GB", "GE", "GF", "GH", "GM", "GN", "GQ", "GR", "GT", "GW", "GY", "HK", "HN", "HR", "HT", "HU", "ID", "IE", "IL", "IN", "IQ", "IR", "IS", "IT", "JM", "JO", "JP", "KE", "KG", "KH", "KM", "KP", "KR", "KW", "KZ", "LA", "LB", "LK", "LR", "LS", "LT", "LU", "LV", "LY", "MA", "MD", "ME", "MG", "MK", "ML", "MM", "MN", "MO", "MQ", "MR", "MU", "MV", "MW", "MX", "MY", "MZ", "NA", "NC", "NE", "NG", "NI", "NL", "NO", "NP", "NZ", "OM", "PA", "PE", "PG", "PH", "PK", "PL", "PR", "PS", "PT", "PY", "QA", "RE", "RO", "RS", "RU", "RW", "SA", "SD", "SE", "SG", "SI", "SK", "SL", "SN", "SO", "SR", "SS", "SV", "SY", "SZ", "TD", "TG", "TH", "TJ", "TL", "TM", "TN", "TR", "TT", "TW", "TZ", "UA", "UG", "US", "UY", "UZ", "VE", "VN", "XK", "YE", "ZA", "ZM", "ZW"],tz:["Asia/Dubai", "Asia/Kabul", "Europe/Tirane", "Asia/Yerevan", "Africa/Luanda", "America/Argentina/Buenos_Aires", "America/Argentina/Cordoba", "America/Argentina/Catamarca", "America/Argentina/Salta", "America/Argentina/San_Juan", "America/Argentina/Jujuy", "America/Argentina/Mendoza", "America/Argentina/Tucuman", "America/Argentina/San_Luis", "America/Argentina/Rio_Gallegos", "America/Argentina/La_Rioja", "Europe/Vienna", "Australia/Perth", "Australia/Darwin", "Australia/Adelaide", "Australia/Sydney", "Australia/Brisbane", "Australia/Melbourne", "Australia/Hobart", "Asia/Baku", "Europe/Sarajevo", "America/Barbados", "Asia/Dhaka", "Europe/Brussels", "Africa/Ouagadougou", "Europe/Sofia", "Asia/Bahrain", "Africa/Bujumbura", "Africa/Porto-Novo", "Asia/Brunei", "America/La_Paz", "America/Recife", "America/Maceio", "America/Belem", "America/Fortaleza", "America/Santarem", "America/Bahia", "America/Manaus", "America/Araguaina", "America/Sao_Paulo", "America/Cuiaba", "America/Campo_Grande", "America/Rio_Branco", "America/Porto_Velho", "America/Boa_Vista", "America/Nassau", "Asia/Thimphu", "Africa/Gaborone", "Europe/Minsk", "America/Belize", "America/Vancouver", "America/Toronto", "America/Edmonton", "America/Halifax", "America/Moncton", "America/Regina", "America/Winnipeg", "America/St_Johns", "America/Glace_Bay", "Africa/Lubumbashi", "Africa/Kinshasa", "Africa/Bangui", "Africa/Brazzaville", "Europe/Zurich", "Africa/Abidjan", "America/Santiago", "America/Punta_Arenas", "Africa/Douala", "Asia/Shanghai", "Asia/Urumqi", "Asia/Macau", "America/Bogota", "America/Costa_Rica", "America/Havana", "Atlantic/Cape_Verde", "America/Curacao", "Asia/Nicosia", "Europe/Prague", "Europe/Berlin", "Africa/Djibouti", "Europe/Copenhagen", "America/Santo_Domingo", "Africa/Algiers", "America/Guayaquil", "Europe/Tallinn", "Africa/Cairo", "Africa/El_Aaiun", "Africa/Asmara", "Europe/Madrid", "Atlantic/Canary", "Africa/Ceuta", "Africa/Addis_Ababa", "Europe/Helsinki", "Pacific/Fiji", "Europe/Paris", "Africa/Libreville", "Europe/London", "Asia/Tbilisi", "Europe/Moscow", "America/Cayenne", "Africa/Accra", "Africa/Banjul", "Africa/Conakry", "Africa/Malabo", "Europe/Athens", "America/Guatemala", "Africa/Bissau", "America/Guyana", "Asia/Hong_Kong", "America/Tegucigalpa", "Europe/Zagreb", "America/Port-au-Prince", "Europe/Budapest", "Asia/Jakarta", "Asia/Makassar", "Asia/Jayapura", "Asia/Pontianak", "Asia/Ho_Chi_Minh", "Europe/Dublin", "Asia/Jerusalem", "Asia/Kolkata", "Asia/Baghdad", "Asia/Tehran", "Atlantic/Reykjavik", "Europe/Rome", "America/Jamaica", "Asia/Amman", "Asia/Tokyo", "Africa/Nairobi", "Asia/Bishkek", "Asia/Phnom_Penh", "Indian/Comoro", "Asia/Pyongyang", "Asia/Seoul", "Asia/Kuwait", "Asia/Oral", "Asia/Aqtau", "Asia/Aqtobe", "Asia/Atyrau", "Asia/Almaty", "Asia/Qyzylorda", "Asia/Qostanay", "Asia/Vientiane", "Asia/Beirut", "Asia/Colombo", "Africa/Monrovia", "Africa/Maseru", "Europe/Vilnius", "Europe/Luxembourg", "Europe/Riga", "Africa/Tripoli", "Africa/Casablanca", "Europe/Chisinau", "Europe/Podgorica", "Indian/Antananarivo", "Europe/Skopje", "Africa/Bamako", "Asia/Yangon", "Asia/Ulaanbaatar", "America/Martinique", "Africa/Nouakchott", "Indian/Mauritius", "Indian/Maldives", "Africa/Blantyre", "America/Mexico_City", "America/Merida", "America/Monterrey", "America/Matamoros", "America/Cancun", "America/Tijuana", "America/Mazatlan", "America/Hermosillo", "America/Chihuahua", "America/Ciudad_Juarez", "Asia/Kuala_Lumpur", "Asia/Kuching", "Africa/Maputo", "Africa/Windhoek", "Pacific/Noumea", "Africa/Niamey", "Africa/Lagos", "America/Managua", "Europe/Amsterdam", "Europe/Oslo", "Asia/Kathmandu", "Pacific/Auckland", "Asia/Muscat", "America/Panama", "America/Lima", "Pacific/Port_Moresby", "Asia/Manila", "Asia/Karachi", "Europe/Warsaw", "America/Puerto_Rico", "Asia/Gaza", "Asia/Hebron", "Europe/Lisbon", "Atlantic/Madeira", "America/Asuncion", "Asia/Qatar", "Indian/Reunion", "Europe/Bucharest", "Europe/Belgrade", "Asia/Yekaterinburg", "Europe/Volgograd", "Europe/Samara", "Europe/Kaliningrad", "Europe/Saratov", "Europe/Kirov", "Europe/Ulyanovsk", "Europe/Astrakhan", "Asia/Barnaul", "Asia/Novokuznetsk", "Asia/Krasnoyarsk", "Asia/Tomsk", "Asia/Novosibirsk", "Asia/Irkutsk", "Asia/Omsk", "Asia/Yakutsk", "Asia/Vladivostok", "Asia/Chita", "Asia/Kamchatka", "Asia/Sakhalin", "Asia/Magadan", "Asia/Anadyr", "Africa/Kigali", "Asia/Riyadh", "Africa/Khartoum", "Europe/Stockholm", "Asia/Singapore", "Europe/Ljubljana", "Europe/Bratislava", "Africa/Freetown", "Africa/Dakar", "Africa/Mogadishu", "America/Paramaribo", "Africa/Juba", "America/El_Salvador", "Asia/Damascus", "Africa/Mbabane", "Africa/Ndjamena", "Africa/Lome", "Asia/Bangkok", "Asia/Dushanbe", "Asia/Dili", "Asia/Ashgabat", "Africa/Tunis", "Europe/Istanbul", "America/Port_of_Spain", "Asia/Taipei", "Africa/Dar_es_Salaam", "Europe/Kyiv", "Europe/Simferopol", "Africa/Kampala", "America/Chicago", "America/New_York", "America/Indiana/Indianapolis", "America/Kentucky/Louisville", "America/Detroit", "America/Phoenix", "America/Los_Angeles", "America/Denver", "America/Boise", "Pacific/Honolulu", "America/Anchorage", "America/Montevideo", "Asia/Samarkand", "Asia/Tashkent", "America/Caracas", "Asia/Aden", "Africa/Johannesburg", "Africa/Lusaka", "Africa/Harare"],rows:`Shanghai;Шанхай;;Gaa Ding|Ka Ting|SHA|شانغهاي;31.222;121.458;34;73
Beijing;Пекин;;BJS|Bac Kinh|Baek-ging|بكين;39.907;116.397;34;73
Shenzhen;Шэньчжэнь;;Bao'an|Chhum-chun-su|Pao-an|شينزين;22.546;114.068;34;73
Guangzhou;Гуанчжоу;;CAN|Cantao|Canton|غوانزو;23.117;113.25;34;73
Kinshasa;Киншаса;;FIH|Kincasa|Kinchasa|كينشاسا;-4.328;15.314;27;65
Istanbul;Стамбул;;Bizanc|Byuzandion|Byzance|استانبول;41.014;28.95;166;252
Lagos;Лагос;;Eko|LOS|Lacupolis|لاجوس;6.454;3.395;122;185
Ho Chi Minh City;Хошимин;;Cathair Ho Chi Minh|Cidade de Ho Chi Minh|Ciudad Ho Chi Minh|مدينة هو تشي مينه;10.823;106.63;176;122
Chengdu;Чэнду;;CTU|Ccheng-tu|Cendu|تشنغدو;30.667;104.067;34;73
Lahore;Лахор;;LHE|Lachori|Lahaur|لاهور;31.558;74.351;133;196
Mumbai;Мумбаи;;Asumumbay|BOM|Bombai|بومباي;19.073;72.883;77;125
São Paulo;Сан-Паулу;;SAO|Sampa|San Paolo|ساو باولو;-23.547;-46.636;20;44
Mexico City;Мехико;;Cdmx|Cidade de Mexico|Cidade do Mexico|مدينة مكسيكو;19.428;-99.128;116;169
Karachi;Карачи;;Carachi|KHI|Karaaji|كاراتشى;24.861;67.01;133;196
Tianjin;Тяньцзинь;;T'ien-chin|T'ien-ching|T'ien-ching-shih|تيانجين;39.142;117.177;34;73
Delhi;Дели;;DEL|Daehli|Dehli|دلهي;28.652;77.231;77;125
Wuhan;Ухань;;Bu-han-chhi|Gouchan|Owhan|وهان;30.583;114.267;34;73
Moscow;Москва;;MOW|Maeskuy|Maskav|موسكو;55.752;37.618;143;103
Dhaka;Дакка;;DAC|Daaka|Daca|داكا;23.71;90.407;11;27
Seoul;Сеул;;Hanyang|SEL|Seoel|سئول;37.566;126.978;90;138
Tokyo;Токио;;Edo|TYO|Tochiu|توكيو;35.69;139.692;84;132
Dongguan;Дунгуань;;Deng-uang|Dongguan City|دونغقوان;23.018;113.749;34;73
Cairo;Каир;القاهرة;Al Qahirah|CAI|Caire;30.063;31.25;49;90
Xi’an;Сиань;;Ch'ang-an|Ch'ang-an-hsien|Ch’ang-an|شيآن;34.258;108.929;34;73
Johannesburg;Йоханнесбург;;EGoli|Giochanesmpournk|IGoli|جوهانسبرج;-26.202;28.044;179;275
Nanjing;Нанкин;;NKG|Nam Kinh|Nam-kin-su|نانجينغ;32.062;118.778;34;73
Hangzhou;Ханчжоу;;Chan'nktsoou|Chang-cou|HGH|هانغتشو;30.294;120.161;34;73
Foshan;Фошань;;FUO|Fachan|Fak San|فوشان;23.027;113.131;34;73
London;Лондон;;ILondon|LON|Lakana|لأندأن;51.509;-0.126;58;101
New York City;Нью-Йорк;;Aebura|Bandar Raya New York|Big Apple|نيويورك;40.714;-74.006;172;260
Jakarta;Джакарта;;Batavia|Big Durian|Cakarta|جاكارتا;-6.215;106.845;74;118
Bengaluru;Бангалор;;BLR|Ban'nkalor|Bangalor|بنغالور;12.972;77.594;77;125
Hanoi;Ханой;;Anoi|Anoy|Ganoj|خانوي;21.024;105.841;176;247
Taipei;Тайбэй;;GJai Bac|Kota Taipei|Pan Kiao|تايبيه;25.053;121.526;168;254
Lima;Лима;;LIM|Lim|لىما;-12.043;-77.028;130;193
Bogotá;Богота;;BOG|Bagata|Bogot|بوجوتا;4.61;-74.082;35;76
Chongqing;Чунцин;;CKG|CQL|Cchung-cching|تشونغتشينغ;29.56;106.558;34;73
Hong Kong;Гонконг;;Chon'nk Kon'nk|Gankong|Gon Kong|هونج كونج;22.278;114.175;69;113
Baghdad;Багдад;بغداد;BGW|Bagda|Bagdad;33.341;44.401;78;126
Wuzhong;;;Uchzhunpu|Wu-chung|Wu-chung-p'u;37.987;106.201;34;73
Qingdao;Циндао;;Cching-tao|Ch'ing-tao|Ch'ing-tao-shih|تشينغداو;36.065;120.38;34;73
Tehran;Тегеран;;THR|Taekhran|Tahran|تهران;35.694;51.422;79;127
Shenyang;Шэньян;;Feng-t'ien|Feng-t’ien|Moukden|شنيانغ;41.792;123.433;34;73
Hyderabad;Хайдарабад;;Bhaganagar|HYD|Haidarabadas;17.384;78.456;77;125
Rio de Janeiro;Рио-де-Жанейро;;Ciutat de Rio de Janeiro|RIO|Rio|ريو دى جانيرو;-22.906;-43.182;20;44
Suzhou;;;SZV|So-chiu-chhi|Soochow|سوجو|Суджоу;31.304;120.595;34;73
Puxi;;;;31.244;121.466;34;73
Ahmedabad;Ахмадабад;;AMD|Achmentampant|Ahmadabad|أحمد آباد;23.026;72.587;77;125
Abidjan;Абиджан;;ABJ|Abican|آبدجان;5.354;-4.002;31;69
Pudong;;;P'u-tung|Pho GJong|Pootung|Пудун;31.24;121.501;34;73
Sydney;Сидней;;SYD|Sanctus Dionysius|Sedniejos|سيدنى;-33.868;151.207;7;20
Singapore;Сингапур;;Danmaxi|Garden City|Little Red Dot|سنغافورة;1.29;103.85;148;234
Melbourne;Мельбурн;;Greater Melbourne|MEL|Mel'burn|ملبورن;-37.814;144.963;7;22
Dar es Salaam;Дар-эс-Салам;;DAR|Dar Es Salaam|Dar Es Salam|دار السلام;-6.823;39.27;169;255
Saint Petersburg;Санкт-Петербург;;Agia Petroupole|Betuyrbukh|Cankt-Peterburg|سانت بطرسبرغ;59.939;30.314;143;103
Alexandria;Александрия;الإسكندرية;ALY|Agekʻsandria|Agekʻsantria;31.202;29.916;49;90
Harbin;Харбин;;Cap Nhi Tan|Charbin|Charbinas|هاربن;45.75;126.65;34;73
Bangkok;Бангкок;;Amphoe Phra Nakhon|BKK|Ban'nkok|بانكوك;13.754;100.501;161;247
Hefei;;;Che-fej|Chefei|HFE|خفي|Хефей;31.864;117.281;34;73
Dalian;Далянь;;DLC|Dairen|Dal'niy|داليان;38.912;121.602;34;73
Kano;Кано;;Byen Kano|Cano|KAN|كانو;12.0;8.517;122;185
Santiago;Сантьяго;;Ciles Santjagas|CiudadSantiago|SCL|سانتياغو;-33.457;-70.648;32;70
Cape Town;Кейптаун;;Altepetl In Cabo|Ar Chab|CPT|كيب تاون;-33.926;18.423;179;275
Peshawar;Пешавар;;PEW|Pesabar|Pesavar|بيشاور;34.008;71.578;133;196
Changchun;;;CGQ|Cancun|Cancuna|تشانغتشون|Чангчуен;43.88;125.323;34;73
Jeddah;Джидда;جدة;Chidda|Cidda|Ciddae;21.49;39.186;145;231
Chennai;Ченнаи;;Cenaj|Cenajo|Cenajus|تشيناي;13.088;80.278;77;125
Kolkata;Калькутта;;CCU|Calcuta|Calcutta|كلكتا;22.563;88.363;77;125
Xiamen;Сямынь;;A-muong|Amoy|E-mng-chhi|شيامن;24.48;118.082;34;73
Surat;Сурат;;STV|Suratas;21.196;72.83;77;125
Yangon;Янгон;;Dagon|Gian'nkon|Jangon|يانجون;16.805;96.156;108;162
Bao'an;;;;22.552;113.883;34;73
Kabul;Кабул;;Cabool|Caboul|Cabul|كابل;34.528;69.172;1;1
Nairobi;Найроби;;NBO|Nai-lok-pi|Nairoba|نايروبى;-1.283;36.817;85;133
Wuxi;;;Bu-sek-chhi|U-sek|Usi|ووشي|Уси;31.569;120.289;34;73
Giza;Гиза;الجيزة;Al Jizah|El Gizeh|El-Giza;30.009;31.209;49;90
Jinan;Цзинань;;Ca-nang|Che-lam-chhi|Chi-nam-su|جنان;36.668;116.997;34;73
Taiyuan;;;Daiyienz|T'ai-yuan-shih|TYN|تاي يوان|Тайюань;37.869;112.56;34;73
Zhengzhou;Чжэнчжоу;;CGO|Cencou|Ceng-cou|تشنغتشو;34.758;113.649;34;73
Bamako;Бамако;;BKO|Bamaco|Bamaco - Bamako|باماكو;12.609;-7.975;107;161
Riyadh;Эр-Рияд;الرياض;Al-Riad|Al-Riyad|Ar Riyadh;24.688;46.722;145;231
New Taipei City;;;Nea Taipei|Neu-Taipeh|New Taipei|Новий Тайбей;25.062;121.457;168;254
New Territories;;;New Territory Hong Kong|Xinjie;22.424;114.111;69;113
Shijiazhuang;;;Chen-t'ou|Chen-t’ou|Chentow|شيجياتشوانغ|Шижяжуан;38.041;114.479;34;73
Chattogram;Читтагонг;;CGP|Cattagram|Cetagons|شيتاجونج;22.338;91.832;11;27
Addis Ababa;Аддис-Абеба;;ADD|Addis Abaeba|أديس أبابا;9.025;38.747;53;96
Kunming;Куньмин;;Con Minh|Gvwnhmingz|K'un-ming-hsien|كونمينغ;25.039;102.718;34;73
Zhongshan;;;Chung-san-su|Chzhunshan'|Cung-san|Чжуншань;22.523;113.379;34;73
Nanning;;;Lam-leng-chhi|NNG|Nam Ninh|نانينغ|Нанинг;22.817;108.317;34;73
Shantou;;;Chaoshan|Ciu San|Laiwu|شانتو|Шантоу;23.355;116.679;34;73
Los Angeles;Лос-Анджелес;;Angelopolis|Ciudad De los Angelos|Cuidad De Los Angelos|لس آنجلس;34.052;-118.244;172;265
Faisalabad;Фейсалабад;;Faisalabada|Faisalabado|فيصل آباد;31.416;73.09;133;196
Dubai;Дубай;دبى;DXB|Dabei|Dibai;25.077;55.309;0;0
Yokohama;Йокогама;;Iokogama|Jakagama|Jokohama|يوكوهاما;35.433;139.65;84;132
Fuzhou;;;FOC|Focheum|Foochow|فو جو|Фуджоу;26.061;119.306;34;73
Ningbo;Нинбо;;Chiang-pei-an|Leng-pho-chhi|NGB|نينغبو;29.878;121.549;34;73
Casablanca;Касабланка;الدار البيضاء;Ad Dar al Bayda|Ad Dar al Bayda'|Anafi;33.588;-7.611;102;156
Ibadan;Ибадан;;IBA|Ibadan shaary|إبادان;7.378;3.906;122;185
Puyang;;;P'u-chiang|P'u-chiang-hsien-ch'eng|P'u-yang-chen;29.457;119.889;34;73
Ankara;Анкара;;ANK|Anakara|Ancara|آنقره;39.92;32.854;166;252
Shiyan;;;Chap-ian-chhi|S-jen|Sek-ieng|Шиянь;32.648;110.778;34;73
Berlin;Берлин;;BER|Beirlin|Belin|برلين;52.524;13.411;42;83
Tangshan;;;GJuong Son|T'ang-shan-chen|T'ang-shan-shih|Тангшан;39.644;118.183;34;73
Rawalpindi;Равалпинди;;RWP|Ralalpindi|Ravalpindi|راولبندي;33.597;73.048;133;196
Lüliang;;;;37.519;111.144;34;73
Durban;Дурбан;;DUR|Durbana|دوربان;-29.858;31.029;179;275
Changzhou;;;CZX|Cangdzou|Cangdzov|Чанджоу;31.774;119.954;34;73
Busan;Пусан;;Bousan|Busan-si|بوسان;35.102;129.03;90;138
Madrid;Мадрид;;La Villa y Corte de Madrid|Los Madriles|Lungsod ng Madrid|مادرىد;40.416;-3.703;52;93
Pyongyang;Пхеньян;;Binh Nhuong|FNJ|Heijo|بيونغيانغ;39.034;125.754;89;137
Zibo;;;C-po|Chang-chou-shih|Chang-tien|زيبو|Дзъбо;36.791;118.063;34;73
Pune;Пуна;;PNQ|Poona|Poune|بونه;18.52;73.855;77;125
Bursa;Бурса;;Boursa|Brossa|Broussa|بورسا;40.196;29.06;166;252
Changsha;;;CSX|Cangsa|Cangzsah|تشانغشا|Чангша;28.199;112.971;34;73
Quezon City;Кесон-Сити;;Ciudad Quezon|Keson-Siti|Kezon Siti;14.649;121.051;132;195
Jaipur;Джайпур;;Caypur|Dzaipur|Dzaipuras|جايبور;26.92;75.788;77;125
Guiyang;;;Goi-iong|Guejang|Guejjan|غوييانغ|Гуйян;26.583;106.717;34;73
Ürümqi;Урумчи;;Dihua|Dikhua|O'rumchi|أورومتشي;43.801;87.6;34;74
Surabaya;Сурабая;;Kota Surabaya|Kutha Surabaya|SUB|سورابايا;-7.249;112.751;74;118
Incheon;Инчхон;;Chemulpo|Incchon|Inch'on|إنتشون;37.456;126.705;90;138
Lanzhou;Ланьчжоу;;Kao-lan-hsien|Kaolan|LHW|لان جو;36.057;103.84;34;73
Caracas;Каракас;;CCS|Caracae|كاراكاس;10.488;-66.879;175;273
Kyiv;Киев;;Chijv|Chiovia|Civ|كييف;50.455;30.524;170;256
İzmir;Измир;;Azmir|Esmirna|IZM|إزمير;38.413;27.138;166;252
Huizhou;;;Chuej-cou|Fi-chu-su|HUZ|Хуейчжоу;23.111;114.415;34;73
Buenos Aires;Буэнос-Айрес;;BUE|Baires|Bonaero|بوينس آيرس;-34.613;-58.377;5;5
Haikou;;;Chaj-kchou|HAK|Ha k'uo-shih|هايكو|Хайкоу;20.034;110.347;34;73
Taichung;Тайчжун;;GJai Trung|Kota Taichung|RMQ|تاي شانغ;24.147;120.684;168;254
Kanpur;Канпур;;Cawnpore|Cawnporne|KNU;26.465;80.35;77;125
Toronto;Торонто;;Taronta|Torontas|تورنتو;43.706;-79.399;26;56
Quito;Кито;;Kita|Kitas|Kito|كىتو;-0.23;-78.525;47;88
Brisbane;Брисбен;;BNE|Bresbens|برسبان;-27.468;153.028;7;21
Luanda;Луанда;;LAD|Loanda|Louanda|لوآندا;-8.837;13.234;4;4
Osaka;Осака;;OSA|Osaacke|Osaca|أوساكا;34.694;135.501;84;132
Linyi;;;I-chou|Ichow|Ichowfu|Линьи;35.063;118.343;34;73
Baoding;;;BVN|Bao GJinh|Baodin|Баодинг;38.873;115.462;34;73
Kaohsiung;Гаосюн;;Cao Hung|Gaosjun|Gaosyongshih|كاوهسيونغ;22.616;120.313;168;254
Brooklyn;Бруклин;;BK|Bklyn|Borough of Brooklyn|بروكلين;40.65;-73.95;172;260
Guayaquil;;;GYE|Gouagiakil|Guaiaquil|غواياكيل|Гуаякил;-2.196;-79.886;47;88
Belo Horizonte;;;BH|BHZ|Bel-Horizonto|بيلو أفق|Бело Хоризонте;-19.921;-43.938;20;44
Minhang;;;Min-hang-chen|Ming-hang;31.109;121.375;34;73
Bazhong;;;BZX|Bachzhun|باتشونغ|Бачжун;31.869;106.744;34;73
Salvador;Салвадор;;Bahia|Baia|Cidade do Sao Salvador da Bahia de Todos os Santos|سالفادور;-12.976;-38.491;20;41
Abuja;Абуджа;;ABV|Abodza|Abouja|آبوجا;9.058;7.495;122;185
Gazipur;;;Jaydebpur|Joydebpur|غازيبور|Газипур;23.998;90.422;11;27
Chicago;Чикаго;;CHI|Cekaga|Chi-ka-ko|شيكاجو;41.85;-87.65;172;259
Wenzhou;;;On Chau|Un-chiu-chhi|Ung-ciu|ونتشو|Веньчжоу;27.999;120.667;34;73
Bekasi;Бекаси;;Bekasis|Bekaso|بيكاسي;-6.235;106.99;74;118
Dakar;Дакар;;DKR|Dacar|Dakaa|داكار;14.694;-17.444;152;238
Haiphong;Хайфон;;HPH|Hai Phong|هايفونج;20.865;106.683;176;247
Yunfu;;;Hun-phu-chhi|Hung-pu|Juen-fu|Юньфу;22.928;112.038;34;73
Navi Mumbai;;;Marathi  Maharashtra|Navi Moembaai|Нави Мумбаи;19.037;73.016;77;125
Mogadishu;Могадишо;;MGQ|Magadiscio|Magadysha|مقديشو;2.037;45.344;153;239
Kumasi;Кумаси;;Coomassie|KMS|Kumase|كوماسي;6.688;-1.624;61;105
Bandung;Бандунг;;BDO|Bandoeng|Banduna|باندونج;-6.922;107.607;74;118
Gujranwala;Гуджранвала;;Gajranvala|Gudzhranvala|Gudzranvala;32.156;74.187;133;196
Huai'an;;;Ch'ing-chiang|Ch'ing-chiang-p'u|Ch'ing-chiang-shih|Хуайань;33.589;119.019;34;73
Medan;Медан;;Kota Medan|Kuta Medan|Kutha Medan|مدان;3.583;98.667;74;118
Lucknow;Лакхнау;;LKO|Lakhnau|Lakkhnau|لكهنؤ;26.839;80.923;77;125
Ouagadougou;Уагадугу;;Huagadugu|OUA|Ouagadouga|واغادوغو;12.366;-1.534;13;29
Nagpur;Нагпур;;Ajni|NAG|Nagpore|ناغبور;21.146;79.085;77;125
Fortaleza;;;Ceara|FOR|Fartaleza|فورتالزا|Форталеза;-3.717;-38.543;20;39
Cali;;;CLO|Calium|كالي|Кали;3.431;-76.52;35;76
Perth;Перт;;PER|Peairt|Pert|بيرث;-31.952;115.861;7;17
Daegu;Тэгу;;Daegu Kong-hek-chhi|Daegu-si|دائجو;35.87;128.591;90;138
Algiers;Алжир;الجزائر;ALG|Al Jazair|Al-jezair;36.732;3.087;46;87
Nanchang;;;KHN|Lam-chhiong-chhi|Nam Xuong|نانتشانغ|Нанчанг;28.684;115.853;34;73
Baku;Баку;;BAK|Bacu|Bagu|باكو;40.378;49.892;8;24
Hohhot;;;Choech Chot|Choech chot|HET|هوهوت|Хохот;40.811;111.652;34;73
Nagoya;Нагоя;;NGO|Nagoia|Nagoja|ناغويا;35.181;136.906;84;132
Rome;Рим;;An Roimh|Erroma|Hrom|رم;41.892;12.511;81;129
Queens;Куинс;;Borough of Queens|Comte de Queens|Condado de Queens;40.681;-73.837;172;260
Houston;Хьюстон;;Chiouston|HOU|Hiu-su-tun|هيوستن;29.763;-95.363;172;259
Mashhad;Мешхед;;Alexandria|MHD|Masant|سناباد;36.298;59.606;79;127
Shaoxing;;;RNX|Sao-sing|Saosing|شاوكسينج|Шаосинг;30.002;120.579;34;73
Nantong;;;Lam-thong-chhi|NTG|Nam Thong|Нантунг;32.03;120.875;34;73
Baoshan;;;Pao-shan|Pao-shan-ch'eng;31.408;121.49;34;73
Kowloon;;;Chiu-lung|Czjulun|Kaulunas|Цзюлун;22.317;114.183;69;113
Yantai;;;Chefoo|Chifu|Ian-tai-chhi|Янтай;37.476;121.441;34;73
Gaziantep;Газиантеп;;Aintab|Antep|Antʻep|عنتاب;37.059;37.383;166;252
Lubumbashi;;;E'ville|Elisabethville|Elizabethstad|لوبومباشي|Лубумбаши;-11.661;27.479;27;64
Manaus;;;Barra do Rio Negro|MAO|Manaos|ماناوس|Манаус;-3.102;-60.025;20;42
Lusaka;;;LUN|Lousaka|Louzaka|لوساكا|Лусака;-15.407;28.287;180;276
Brasília;Бразилиа;;BSB|Bahsihleihya|Brasilia|برازيليا;-15.78;-47.93;20;44
Zhuhai;;;Chau Hai|Chu Hai|Chu Hoi|زوهاي|Джухай;22.277;113.568;34;73
Santo Domingo;;;Ciudad Trujillo|SDQ|Saint Domingue|Санто Доминго;18.472;-69.892;45;86
Lomé;;;LFW|Lameh|Lome|لوم|Ломе;6.129;1.222;160;246
Multan;Мултан;;MUX|Moultan;30.197;71.478;133;196
Havana;Гавана;;A Habana|Abana|Gavana|هافانا;23.133;-82.383;37;78
Depok;;;Dehpak|Depok kutha|Депок;-6.4;106.819;74;118
Baotou;;;BAV|Baatou|Bao GJau|بائوتو|Баотоу;40.652;109.844;34;73
Paris;Париж;;Baariis|Bahliz|Baris|باريس;48.853;2.349;56;99
Coimbatore;;;CJB|Koimbator|كويمباتور|Коимбатор;11.006;76.966;77;125
Qingyang;;;;35.71;107.645;34;73
Port Harcourt;;;PHC|Port Harkortas|بورت هاركورت|Порт Харкурт;4.777;7.013;122;185
Pretoria;Претория;;E-Pitoli|IPitoli|PRY|بريتوريا;-25.745;28.188;179;275
Córdoba;;;COR|Ciudad de Cordoba|Cordoba|كوردوبا|Кордоба;-31.406;-64.189;5;6
Mbuji-Mayi;;;Bakwanga|Boutzi-Magi|MJM|مبوجي ماي|Мбужи-Майи;-6.136;23.59;27;64
Aleppo;Алеппо;حلب;ALP|Alep|Alepas;36.201;37.161;157;243
Kunshan;;;Con Son|K'un-shan-ch'eng|K'un-shan-hsien|Куншан;31.378;120.954;34;73
Al Mawşil al Jadīdah;;الموصل الجديدة;Al Mawsil al Jadidah;36.333;43.106;78;126
Weifang;;;Duy Phuong|I-hng-chhi|Vehjfan|Вейфан;36.71;119.102;34;73
Zunyi;;;Chun-gi-chhi|Cong-ngie|Cuenji|Цзуньи;27.687;106.907;34;73
Al Başrah al Qadīmah;;البصرة القديمة;Al Basrah al Qadimah|Al Basrat al Qadimah;30.503;47.815;78;126
La Paz;;;A Paz|Chukiyawu|Chuqi Yapu|لاباز|Ла Паз;-16.5;-68.15;19;35
Lianyungang;;;LYG|Ljan'jun'gan|Ляньюньган;34.598;119.216;34;73
Medellín;;;MDE|Medegin|Medehl'in|ميديللين|Меделин;6.245;-75.572;35;76
Indore;Индаур;;IDR|Indaur|Indhur|إندور;22.718;75.833;77;125
Brazzaville;;;BZV|Braza|Brazavil|برازافيل|Браззавиль;-4.266;15.283;29;67
Toshkent;Ташкент;;Ташкен|Ташкент ош|Тошканд|Daskent|Lithopolis|TAS|Tachkent|Taixkent|Taschkent|تاشقند;41.311;69.28;174;272
Ganzhou;;;Cam Chau|Gan'chzhou|Gandzou|Ганьчжоу;25.847;114.933;34;73
Almaty;Алматы;;Алма-Ата|Алмаато|Алмати|Верный|ALA|Alma-Ata|Almaato|Almata|Almati|Almato|ألماتي;43.252;76.912;92;144
Khartoum;Хартум;خرطوم;Al Khartum|Al Khurtum|Cartum;15.552;32.532;146;232
Hamburg;Гамбург;;Amborg|Ambourgo|Amburgo|هامبورغ;53.551;9.993;42;83
Sapporo;Саппоро;;SPK|Sapara|Saporas|سابورو;43.067;141.35;84;132
Songjiang;;;Songjiang Qu|Sunchiang;31.034;121.223;34;73
Accra;Аккра;;ACC|Aakra|أكرا;5.556;-0.197;61;105
Curitiba;;;CWB|Corityba|كوريتيبا|Куритиба;-25.428;-49.273;20;44
Ordos;;;DSN|Erdos|Ордос;39.609;109.782;34;73
Sanaa;Сана;صنعاء;SAH|Sano|San'a;15.355;44.206;178;274
Conakry;Конакри;;CKY|Conacri;9.538;-13.677;63;107
Tangerang;Тангеранг;;Dang ge lang|Kota Tangerang|Kutha Tangerang;-6.178;106.63;74;118
Tijuana;;;TIJ|Tia Juana|Tichouana|تيخوانا|Тихуана;32.503;-117.004;116;174
Hyderabad;Хайдарабад;;Chainterampant|HDD|Haidarabad|حيدر آباد;25.397;68.377;133;196
Beirut;Бейрут;بيروت;BEY|Baeyrut|Bairut;33.893;35.502;94;148
Jieyang;;;Chieh-yang|Chieh-yang-hsien|Chieh-yung|Цзеян;23.542;116.366;34;73
Jilin;;;Cat Lam|Chi-lin|Chi-lin-shih|Дзилин;43.847;126.561;34;73
Jiading;;;Chia-tang|Chia-ting|Chia-ting-hsien;31.386;121.245;34;73
Bucharest;Бухарест;;BUH|Boekarest|Boukouresti|بخارست;44.432;26.106;141;206
Camayenne;;;Camayen;9.535;-13.688;63;107
Kakamega;;;GGM|Kakamege|Какамега;0.284;34.752;85;133
Shangqiu;;;Kuei-te|Kweiteh|Shang-ch'in;34.414;115.656;34;73
Nanchong;;;Lam-chhiong-chhi|NAO|Nam Sung|Нанчунг;30.795;106.085;34;73
Tainan;;;Dai-nang|GJai Nam|Kota Tainan|تاينان|Тайнань;22.991;120.213;168;254
Datong;;;DAT|Dagu|Daido|Датунг;40.094;113.291;34;73
Kaduna;Кадуна;;KAD|Kadun|كادونا;10.526;7.439;122;185
Omdurman;Омдурман;أم درمان;Omdoerman|Omdourman;15.645;32.478;146;232
Davao;Давао;;Ciudad ti Davao|DVO|Dakbayan sa Davao|دافاو;7.073;125.613;132;195
Thāne;;;Tane|Tanna|Thana|تانه|Тхане;19.197;72.964;77;125
Iztapalapa;;;Delegacion Iztapalapa|Delegazione Iztapalapa|Istapalapa|Истапалапа;19.355;-99.062;116;169
Diyarbakır;Диярбакыр;;Amed|Amida|DIY|ديار بكر;37.914;40.217;166;252
Santa Cruz de la Sierra;;;Ciudad Santa Cruz|Ciudad de Santa Cruz de la Sierra|SRZ|سانتا كروز دي لا سيرا|Санта-Крус-де-ла-Сиерра;-17.786;-63.181;19;35
Vadodara;;;BDQ|Baroda|Vadadara|فادودارا|Вадодара;22.299;73.208;77;125
Adana;Адана;;ADA|Adane|آدانا;36.986;35.325;166;252
Nanyang;;;Lam-iong-chhi|NNY|Nam Duong|Наньян;33.005;112.547;34;73
Abu Dhabi;Абу-Даби;أبوظبي;A-pu-that-pi|AEbu Saby|AUH;24.451;54.397;0;0
Palembang;Палембанг;;Kota Palembang|Kutha Palembang|PLM|باليمبانج;-2.917;104.746;74;118
Sharjah;Шарджа;الشارقة;Al Sharjah|Ash 'Mariqah|Ash Shariqa;25.334;55.412;0;0
Bhopal;Бхопал;;BHO|Bhojpal|بوبال;23.255;77.403;77;125
Jiangmen;;;Chiang-men|Chiang-men-ch'eng|Chiang-men-ch’eng|Цзянмень;22.583;113.083;34;73
Benin City;;;BNI|Benim|Benin|بنين|Бенин Сити;6.338;5.626;122;185
Jiangyin;;;Chengjiang|Chengjiang Jiedao|Chiang-yin;31.911;120.263;34;73
Fuyang;;;FUG|Fou-yang|Fou-yang-hsien|Фуян;32.9;115.817;34;73
Montréal;Монреаль;;Lungsod ng Montreal|Manrehal'|Monreal|مونترآل;45.509;-73.588;26;56
Bayan Nur;;;;40.741;107.386;34;73
Maracaibo;;;MAR|Marakaaya|ماراكايبو|Маракаибо;10.642;-71.611;175;273
Chaozhou;;;Caodzou|Caogou|Cchao-cou|Чаочжоу;23.654;116.623;34;73
Minsk;Минск;;MSQ|Mins'k|Minsc|مىنىسكى;53.9;27.567;24;53
Budapest;Будапешт;;BUD|Boedapes|Boedapest|بودابست;47.498;19.04;73;117
Qingyuan;;;Cching-juean|Ch'ing-yuan|Ch'ing-yuan-hsien|Цинъюань;23.7;113.033;34;73
Tai’an;;;T'ai-an-hsien|T'ai-an-shih|Tai'an|Тайань;36.185;117.12;34;73
Rasapūdipalem;;;Rasapudipalem|Raspari Palao|Visakhapatnam;17.733;83.316;77;125
Pimpri-Chinchwad;;;Pimpri Chinchwad|Pimpri-Chinchvad|Пимпри-Чинчвад;18.619;73.804;77;125
Caloocan;;;Caloocan City|Kalookan|Калоокан;14.65;120.968;132;195
Warsaw;Варшава;;Barsobia|Paris of the North|Phoenix City|وارسو;52.23;21.012;134;197
Soweto;;;Mpanzaville|Souehto|Soueto|سووتو|Совето;-26.268;27.858;179;275
Semarang;Семаранг;;Kota Semarang|Kutha Semarang|SRG|سيمارانج;-6.993;110.421;74;118
Puebla;;;Angelopolis|Byen Puebla|Cuetlaxcoapan|بويبلا|Пуебла;19.048;-98.207;116;169
Vienna;Вена;;Bec|Bech|Becs|فيينا;48.208;16.372;6;16
Barcelona;Барселона;;BCN|Barcellona|Barcellonn-a|بارسلون;41.389;2.159;52;93
Patna;Патна;;New Patna|PAT|باتنا;25.594;85.136;77;125
Mosul;Мосул;الموصل;Al Mawsil|Al Mosul|Al Musil;36.335;43.119;78;126
Kallakurichi;;;;11.734;78.959;77;125
Kampala;Кампала;;Campala|IKampala|KLA|كامبالا;0.316;32.582;171;258
Xining;Синин;;Hsi-ning|Hsi-ning-shih|Hszining|شينينغ;36.626;101.757;34;73
Changshu;;;;31.646;120.742;34;73
Huainan;;;;32.626;116.997;34;73
Rabat;Рабат;الرباط;RBA|Raba;34.013;-6.833;102;156
Recife;;;Arrecife|Fernambucum|Mauricea|ريسيفي|Ресифе;-8.054;-34.881;20;36
Phoenix;Финикс;;East Phoenix|Feniks|Fenikso|فينيكس;33.448;-112.074;172;264
Suzhou;;;Su-hsien|Suchow|Suchzhou|Сучжоу;33.636;116.979;34;73
Ecatepec de Morelos;;;Ecatepec|Ecatepec Morelos;19.605;-99.061;116;169
Lu’an;;;LLQ|Liu-an|Liu-an-hsien|Луань;31.736;116.517;34;73
Valencia;;;Balenzia|VLN|بلنسية|Валенсия;10.162;-68.0;175;273
Ludhiana;;;LUH|Ludhijana|Лудхияна;30.912;75.854;77;125
Yancheng;;;Diem Thanh|Jan'chehn|Jancengo|Яньчэн;33.358;120.157;34;73
Novosibirsk;Новосибирск;;Cen Ceper|Nobosimpirsk|Novasibirsk|نوفوسيبيرسك;55.023;82.932;143;220
Erbil;Эрбиль;أربيل;Arbeel|Arbela|Arbil;36.191;44.009;78;126
Fukuoka;Фукуока;;FUK|Fucuoca|فوكوكا;33.6;130.417;84;132
Taizhou;;;T'ai|T'ai-chou|T'ai-chou-shih|Тайджоу;32.491;119.908;34;73
Daqing;;;An-ta|An-ta-shih|Anda|Дацин;46.583;125.0;34;73
Manila;Манила;;City of Manila|Dakbayan sa Manila|Lungsod ng Maynila|مانىلا;14.604;120.982;132;195
Wuhu;;;Bu-ho-chhi|Ouhu|U-hu|واها|Уху;31.353;118.429;34;73
Santiago de Querétaro;;;Ciudad Queretaro|Kepetapo|Keretaro|سانتياغو دي كويريتارو|Сантяго де Керетаро;20.588;-100.388;116;169
Dazhou;;;DAX|Dachzhou|Dak-ciu|Дачжоу;31.211;107.463;34;73
Yangzhou;;;Chiang-tu|Chiang-tu-hsien|Duong Chau|يانغتشو|Янджоу;32.397;119.436;34;73
León de los Aldama;;;BJX|Ciudad de Leon|Leon;21.122;-101.683;116;169
Makkah;Мекка;مكة;A Meca|La Meca|La Mecca;21.427;39.826;145;231
Philadelphia;Филадельфия;;Coaquannock|Fi-sang|Filadehl'fija|فيلادلفيا;39.952;-75.164;172;260
Phnom Penh;Пномпень;;Krong Chaktomuk|Nam Van|Nam-Vang|بنوم بنه;11.562;104.916;87;135
Guilin;;;Garadskaja akruga Gujlin'|Guejlin|Гуйлинь;25.28;110.296;34;73
Damascus;Дамаск;دمشق;Al-Sham|An Damaisc|Cham;33.51;36.291;157;243
Quetta;Кветта;;Ketta|Kotah|Kueta|كويته;30.184;67.001;133;196
Zhaoqing;;;Cao-cching|Chao-ch'ing|Chao-ch'ing-chen|Чжаоцин;23.049;112.461;34;73
Onitsha;;;Onicha|Onicjo|Онитша;6.15;6.786;122;185
Mianyang;;;Bian-iong-chhi|MIG|Миенян;31.468;104.682;34;73
Auckland;Окленд;;AKL|Aucland|أوكلاند;-36.849;174.763;127;190
Isfahan;Исфахан;;Aspadana|Dakbayan sa Esfahan|Esfahan|أصفهان;32.652;51.675;79;127
Wanzhou;;;;30.765;108.396;34;73
Astana;Астана;;Ак-Мола|Акмола|Акмолінськ|Нур-Солтан|Ak-Mola|Akmola|Akmolins'k|Akmolinsk|Aqmola|آستانا;51.18;71.446;92;144
Harare;;;Arare|Charare|HRE|هارارى|Хараре;-17.828;31.053;181;277
Monrovia;;;MLW|Manrovija|Monrobia|مونروفيا|Монровия;6.301;-10.797;96;150
Putian;;;Buo-dieng|Hinghwa|Hinghwafu|Путянь;25.439;119.01;34;73
Kawasaki;;;Cita de Kawasaki|Kauasaki|Kavasaki|كاواساكي|Кавасаки;35.521;139.717;84;132
Goiânia;;;Ciutat de Goiania|GYN|Goiana|جويانيا|Гояния;-16.679;-49.254;20;44
San Antonio;Сан-Антонио;;SAT|San Antonijus|سان أنطونيو;29.424;-98.494;172;259
Kobe;Кобе;;Kobe-chhi|Kobe-shi|كوبه;34.691;135.183;84;132
Stockholm;Стокгольм;;Estocolm|Estocolme|Estocolmo|ستوكهولم;59.329;18.069;147;233
Ciudad Juárez;;;Altepetl Juarez|CJS|Chuaresas|سيوداد خواريز|Сиудад Хуарес;31.72;-106.461;116;178
Cần Thơ;;;Can Tho|Kan Tho|Kan Tkho|كان ثو|Кан Тхо;10.037;105.788;176;122
Munich;Мюнхен;;Lungsod ng Muenchen|MUC|Minca|مونخ;48.137;11.575;42;83
Khulna;Кхулна;;Hulna|Kkhelna|خولنا;22.81;89.564;11;27
Belém;;;BEL|Belem|Belem do Para|بلم|Белем;-1.456;-48.504;20;38
Yekaterinburg;Екатеринбург;;Catharinoburgum|Ekaterimburgo|Ekaterinbourg|يكاترينبرج;56.857;60.615;143;208
Porto Alegre;;;POA|Porto Alegri|بورتو أليغري|Порто Алегре;-30.033;-51.23;20;44
Yinchuan;Иньчуань;;Gin-chhoan-chhi|Ho-lan|INC|مدينة ينشوان;38.468;106.273;34;73
Manhattan;Манхэттен;;Borough of Manhattan|Manatans|Manathans|مانهاتن;40.783;-73.966;172;260
Nashik;;;ISK|Nasik|Нашик;19.997;73.791;77;125
Taizhou;;;Tai-chiu-chhi|Taitsjou|Тайчжоу;28.663;121.433;34;73
Asunción;;;ASU|Asounsion|Asounsyon|أسونسيون|Асунсион;-25.286;-57.647;138;203
Yiwu;;;Choucheng|I-wu|I-wu-hsien;29.315;120.077;34;73
Zapopan;;;Sapapan|Sapopan|Sapopanas|Запопан;20.721;-103.387;116;169
Makassar;Макасар;;Djumpandang|Kota Makassar|Macassar;-5.149;119.432;74;119
Adelaide;Аделаида;;ADL|Adalet|Adehlaida|أديليد;-34.929;138.599;7;19
Quanzhou;;;Cchuean-cou|Ch'uan-chou|Ch'uan-chou-shih|تشوانتشو|Цюаньчжоу;24.914;118.586;34;73
Madurai;;;IXM|Madura|مادورائ|Мадурай;9.919;78.12;77;125
Jinhua;;;Chin-hua|Chin-hua-hsien|Chin-hua-hsien-ch'eng|جينهوا|Цзиньхуа;29.107;119.644;34;73
Kyoto;Киото;;Kejuots|Kijota|Kiotas|كيوتو;35.021;135.754;84;132
Cixi;;;CXD|Cixi City;30.176;121.246;34;73
Changde;;;CGD|Cangde|Cchang-te|Чангде;29.032;111.698;34;73
Kuala Lumpur;Куала-Лумпур;;Federal Territory of Kuala Lumpur|Gizlungzpoh|KL|كوالا لامبور;3.141;101.687;117;179
Kayseri;Кайсери;;ASR|Caesarea|Caesarea in Cappadocia|قيصري;38.732;35.485;166;252
Kaifeng;;;K'ai-feng-hsien|K'ai-feng-shih|Kai Feng|كايفنغ|Кайфен;34.799;114.307;34;73
Anshan;;;AOG|An Son|An'shan'|آنشان|Аншан;41.124;122.99;34;73
Karaj;Кередж;;Heredi|Karadj|Karadje|كرج;35.833;50.992;79;127
Kathmandu;Катманду;;Catmandu|Catmandum|KTM|كاتماندو;27.702;85.321;126;189
Daejeon;Тэджон;;Daejeon-si|Daejon|دائجئون;36.349;127.385;90;138
Baoji;;;Baoczi|PJI|Баоцзи;34.368;107.237;34;73
Suqian;;;Hsui-ch'ien|Hsui-ch’ien|Su-ch'eng-chen;33.949;118.296;34;73
Liuzhou;;;LZH|Lieu Chau|Linzhou|ليوشو|Лючжоу;24.324;109.407;34;73
Tirunelveli;;;Nellai|Tinnevelli|Tinnevelly|تيرونلفلي|Тирунелвели;8.727;77.684;77;125
Konya;Конья;;Conia|Gonia|Iconio|قونية;37.871;32.485;166;252
Zhangjiagang;;;CJK|Sha-chou|Shazhou;31.865;120.539;34;73
Agra;Агра;;AGR|Agra - agara;27.183;78.017;77;125
South Tangerang;;;South Tangerang City|Tangerang Selatan;-6.289;106.718;74;118
Tabriz;Тебриз;;TBZ|Tabrez|Tabris|تبريز;38.08;46.292;79;127
Kharkiv;Харьков;;Carcovia|Charcovia|Charkiv|خاركوف;49.982;36.255;170;256
Jinjiang;;;Ceng-gong|Ch'ing-yang|Ch'ing-yang-chen|Цзиньцзян;24.82;118.574;34;73
Faridabad;;;Faridabadas|Faridabado|Фаридабад;28.411;77.313;77;125
Bozhou;;;BZJ|Bac Chau|Bochzhou|بوجوا|Бочжоу;33.877;115.77;34;73
Qujing;;;Cchue-ting|Ch'u-ching|Ch'u-ching-hsien|Цюйцзин;25.483;103.783;34;73
San Diego;Сан-Диего;;Davis' Folly|Didacopolis|Graytown|سان دييغو;32.716;-117.165;172;265
Gwangju;;;Gouanjou|Gwangju Kong-hek-chhi|غوانغجو|Кванджу;35.155;126.916;90;138
Zhanjiang;;;Chan-chiang|Chan-chiang-shih|Chankiang|Чжаньцзян;21.234;110.387;34;73
Fushun;;;Bu-sun-chhi|Chiu-fu-shun|FUS|فوشون|Фушун;41.887;123.944;34;73
Rājkot;;;RAJ|Radzhkot|Radzkot|Раджкот;22.292;70.793;77;125
Luoyang;;;Honan|Honanfu|LYA|لويانغ|Луоян;34.673;112.437;34;73
Guadalajara;;;Atemaxac|GDL|Gouadalachara|غوادالاخارا|Гуадалахара;20.677;-103.347;116;169
The Bronx;Бронкс;;Borough of Bronx|Bronks|Bronkso;40.85;-73.866;172;260
Guankou;;;Liu-yang-hsien|Liujang|Лиуянг;28.159;113.627;34;73
Huế;;;Choue|HUI|Hue|هوئه|Хуе;16.462;107.595;176;247
Milan;Милан;;Lungsod ng Milano|MIL|Mailand|مىلان;45.464;9.19;81;129
Najafgarh;;;Najafgarli|Najfargharh;28.609;76.98;77;125
N'Djamena;Нджамена;;Fort-Lamy|Indschamina|Ingamina|أنجمينا;12.107;15.044;159;245
Handan;;;Chan-tan|HDG|Ham GJan|هاندان|Хандан;36.61;114.488;34;73
Bannu;;;BNP|Banu|Банну;32.985;70.604;133;196
Yichang;;;Che-Keou-chan|Gi-chhiong-chhi|I-cchang|Ичан;30.714;111.285;34;73
Antananarivo;;;Antananarifo|Antananarivu|أنتاناناريفو|Антананариво;-18.914;47.536;105;159
Heze;;;Caozhou|Che-ce|HZA|هزه|Хэцзэ;35.239;115.474;34;73
Abobo;;;Abobo-Gare;5.416;-4.016;31;69
Jamshedpur;;;Cemsidpur|Dzamsedpur|Dzamsedpura|جمشيدبور|Джамшедпур;22.803;86.185;77;125
Douala;;;DLA|Doula|دوالا|Дуала;4.048;9.704;33;72
Antalya;Анталья;;AYT|Adalia|Andalia|أنطاليا;36.908;30.696;166;252
Basrah;Басра;البصرة;Al Basrah|Al-Basra|BSR;30.509;47.78;78;126
Dallas;Даллас;;DFW|Dalas|Dalasa|دالاس;32.783;-96.807;172;259
Saitama;;;سايتاما|Саитама;35.908;139.657;84;132
Gorakhpur;;;Gorakpura|Горакпура;29.448;75.672;77;125
Niamey;Ниамей;;NIM|Niame|Niamei|نيامي;13.514;2.11;121;184
Liupanshui;;;LPF|Lek-buang-cui|Liou-pchan-suej|ليوبانشيو|Люпаньшуй;26.594;104.833;34;73
Taguig;;;City of Taguig|Santa Ana|Tagig|Тагиг;14.524;121.079;132;195
Maoming;;;Bo-beng-chhi|Chaozhou|Hsin-p'o|Маоминг;21.666;110.914;34;73
Calgary;Калгари;;Calgaria|Kalgari|كالغاري;51.05;-114.085;26;57
Tripoli;Триполи;ترابلس;Aea|Ea|Oea;32.887;13.187;101;155
Madinah;Медина;المدينة;Al Madina|Al Madinah|Al Madinah al Munawwarah;24.469;39.614;145;231
Yaoundé;;;Giaounte|Jande|Jaunde|ياوندي|Яунде;3.867;11.517;33;72
Batam;Батам;;BTH|Kota Batam|باتام;1.149;104.025;74;118
Qinzhou;;;Cchin-cou|Ch'in|Ch'in-chou|Циньчжоу;21.982;108.651;34;73
Luohe;;;Lo-he|Lo-ho|Lo-ho-chai|Луохе;33.574;114.033;34;73
Xiangyang;;;Fancheng|Fancheng Zhen|Hsiang-fan|Сянъян;32.042;112.145;34;73
Yangjiang;;;Chiang-ch'eng-chen|Chiang-ch’eng-chen|Duong Giang|Янцзян;21.856;111.963;34;73
Yixing;;;I-ch'eng-chen|I-ch’eng-chen|I-hsing;31.361;119.82;34;73
Pimpri;;;Пимпри;18.623;73.807;77;125
Da Nang;Дананг;;DAD|Danan|دا نانج;16.068;108.221;176;122
Amman;Амман;امان;AMM|Ama|Aman;31.955;35.945;83;131
Budta;;;;7.204;124.44;132;195
Belgrade;Белград;;BEG|Belehrad|Belgrad|بلغراد;44.804;20.465;142;207
Biên Hòa;;;B'en Khoa|Ben Khoa|Bia Hoa|بيان هوا|Бен Хоа;10.945;106.824;176;122
Qingpu;;;Ch'ing-p'u|Ch'ing-p'u-hsien|Ch’ing-p’u;31.154;121.114;34;73
Montevideo;Монтевидео;;Ciudad de Montevideo|MVD|Mantehvideha|مونتفيدو;-34.903;-56.188;173;270
Xuchang;;;Hsu-ch'ang|Hsu-ch'ang-hsien|Hsu-ch'ang-shih;34.032;113.863;34;73
Kalyān;;;Kal'jan|Kalyan|Кальян;19.244;73.136;77;125
Zigong;;;C-kung|Ceu-gong|Chu-kong-chhi|زيجونج|Цигунг;29.342;104.777;34;73
Nizhniy Novgorod;Нижний Новгород;;GOJ|Gor'kij|Gor'kiy|نيجني نوفغورود;56.329;44.002;143;103
Jepara;;;Djapara|Djepara|Japara|جيبارا;-6.592;110.671;74;118
Maputo;;;Can Pfumo|Kapfumo|Lourenco Marques|مابوتو|Мапуто;-25.966;32.583;118;181
Xuzhou;;;Pengcheng|Sjudzou|Sjujchzhou|Сюйчжоу;34.204;117.284;34;73
Dammam;Даммам;الدمام;Ad Dammam|Ad-Dammam|Ad-Damman;26.434;50.103;145;231
Ra’s Bayrūt;;;;33.9;35.483;94;148
Neijiang;;;Lai-kang-chhi|NJB|Nehjczjan|Нэйцзян;29.584;105.062;34;73
Shiraz;Шираз;;Chimaz|Chiraz|SYZ|شيراز;29.61;52.531;79;127
Heshan;;;Heshan Qu|I-yang|Иян;28.569;112.347;34;73
Dombivali;;;Dombivli|Kalyan-Dombivli|Домбивли;19.217;73.083;77;125
Kananga;;;KGA|Kanaga|كانانغا|Кананга;-5.896;22.417;27;64
Kazan;Казань;;Casanum|Caza|KZN|قازان;55.789;49.122;143;103
Jining;;;Ca-ning|Che-leng-chhi|Chi-ning|Цзинин;35.405;116.581;34;73
Barquisimeto;;;BRM|Barkisimeta|Barkisimetas|باركيسيميتو|Баркисимето;10.065;-69.357;175;273
Shubrā al Khaymah;;شبرا الخيمة;Shubra al Khaymah|Shubra al-Khayma|Shubra el-Kheima;30.125;31.251;49;90
Putuo;;;P'u-t'o|P’u-t’o;31.251;121.39;34;73
Port-au-Prince;;;PAP|Port au Prince|Port o Prens|بورت أو برانس|Порт-о-Пренс;18.543;-72.339;72;116
Suwon;;;SWU|Sououon|Suigen|سوون|Сувон;37.291;127.009;90;138
Xinyang;;;Czinan'|Hsin-yang|Hsin-yang-hsien|شينيانج|Цзинань;32.123;114.066;34;73
Liaocheng;;;Liao-ccheng|Liao-ch'eng-hsien|Liao-ch'eng-shih|Ляочэн;36.451;116.002;34;73
Jinzhong;;;;37.684;112.755;34;73
Callao;;;El Callao|Kajao|كاياو|Кальяо;-12.052;-77.135;130;193
Meerut;;;Meerut City|Merath|ميروت|Меерут;28.98;77.706;77;125
Virār;;;Vasai-Virar City|Virar;19.456;72.811;77;125
Nowrangapur;;;Nabarangapur|Nabarangpur|Nowrangpur;19.231;82.548;77;125
Karbala;Кербела;كربلاء;Karbala'|Karbalaa;32.616;44.025;78;126
Changzhi;;;CIH|Cangdzi|Cangi|Чанчжи;36.184;113.105;34;73
Tianshui;;;THQ;34.58;105.742;34;73
Sadr City;;مدينة الصدر;Sadr;33.389;44.458;78;126
Yangpu;;;;31.262;121.519;34;73
Mombasa;Момбаса;;MBA|Mambasa|Mombaaso|ممباسا;-4.055;39.664;85;133
Mandalay;Мандалай;;MDL|Mandalaj|Mandalaja|ماندالاي;21.975;96.084;108;162
Srinagar;Сринагар;;Caspira|SXR|Shrinagar|سري نغر;34.086;74.806;77;125
Barranquilla;;;BAQ|Barankil'ja|Barankila|بارانكويلا|Барранкилья;10.969;-74.781;35;76
Chelyabinsk;Челябинск;;CEK|Celabinsk|Celabinska|تشيليابنسك;55.161;61.429;143;208
Mérida;;;Ciudad de Merida|Emerita|MID|ماردة|Мерида;20.967;-89.623;116;170
Hiroshima;Хиросима;;Chirosima|HIJ|هيروشيما;34.4;132.45;84;132
Santiago de los Caballeros;;;STI|Sant'jago-de-los-Kabal'eros|Sant'jago-de-los-Trejnta-Kabal'eros|سانتياغو دي لوس كابالييروس|Сантьяго-де-лос-Кабальерос;19.45;-70.691;45;86
Shymkent;Шымкент;;Чимкент|Чымкент|Шимкент|CIT|Chimkent|Chymkent|Cimkent|Schymkent|Shimkent|شيمكنت;42.31;69.6;92;144
Weinan;;;Oi-nang|Ui-lam-chhi|Vehjnan'|Вэйнань;34.504;109.509;34;73
Ghāziābād;;;Gaziabad|Gaziabade|Gaziabatʻ|Газиабад;28.665;77.439;77;125
Matola;;;Cidade da Matola|Vila Salazar|ماتولا|Матола;-25.962;32.459;118;181
Dhanbad;;;DBD|Dhanabad|دان اباد|Дханбад;23.798;86.43;77;125
Arequipa;;;AQP|Arecipa|Arehkipa|أريكيبا|Арекипа;-16.399;-71.537;130;193
Hong Kong Island;;;Hong Kong|Xianggangdao;22.263;114.184;69;113
Fes;Фес;فاس;FEZ|Fez;34.033;-5.0;102;156
Gustavo Adolfo Madero;;;Guadalupe|Guadalupe Hidalgo;19.494;-99.111;116;169
Nouakchott;Нуакшот;نواكشوط;NKC|Naevakjut|Nawakshot;18.086;-15.979;112;165
Kisangani;;;FKI|Kisan'nkani|كيسانجاني|Кисангани;0.515;25.191;27;64
Jiaxing;;;Chia-hsing|Chia-hsing-hsien|Chia-hsing-hsien-ch'eng|Дзясин;30.752;120.75;34;73
Aurangabad;;;Aurangabad - aurangabada|Aurangabadas|أورنك آباد|Аурангабад;19.878;75.342;77;125
Zhongwei;;;Chung-wei|Chung-wei-hsien|Chzhunvehj|Чжунвэй;37.511;105.191;34;73
Omsk;Омск;;OMS|Om'sku|Omby|أومسك;54.992;73.369;143;222
Pikine;;;Pikin|Пикин;14.765;-17.391;152;238
Guarulhos;;;GRU|Guarul'jus|Гуарульюс;-23.463;-46.533;20;44
Pekanbaru;;;Kota Pekanbaru|Kutha Pekanbaru|PKU|Пеканбару;0.517;101.442;74;118
Panjin;;;;41.121;122.074;34;73
Bandar Lampung;;;Bandar-Lampung|Bandarlampung|Бандар-Лампунг;-5.429;105.261;74;118
Prague;Прага;;PRG|Praag|Prag|براغ;50.088;14.421;41;82
Varanasi;Варанаси;;Banaras|Banares|Benares|بنارس;25.317;83.01;77;125
Jiujiang;;;Chiu-chiang|Chiu-chiang-hsien|Chiu-chiang-shih|Дзюдзян;29.705;116.002;34;73
Samara;Самара;;KUF|Kuibyschew|Kuibyshev|سامارا;53.208;50.136;143;210
Aba;;;Aba i Nigeria|QAX|آبا|Аба;5.107;7.367;122;185
Amritsar;;;ATQ|Amricar|أمريتسار|Амритсар;31.622;74.875;77;125
Birmingham;Бирмингем;;BHX|Birmin'gxam|Birmingam|برمينغهام;52.481;-1.9;58;101
Copenhagen;Копенгаген;;CPH|Cobanhavan|Copenaga|كوبنهاغن;55.676;12.566;44;85
Sofia;София;;SOF|Safija|Serdica|صوفيا;42.698;23.324;14;30
Anyang;;;AYN|Ahn Yang|An Duong|انيانغ|Аньянг;36.096;114.383;34;73
Yerevan;Ереван;;Ayrivan|Ayrivan  Erivan  Erevan  Ereun  Erivan  Iravan  Irvan  Revan  Rivan|Djerevan|يريفان;40.178;44.513;3;3
Luohu District;;;;22.547;114.131;34;73
Vijayawada;;;Bejawada|Bezawada|Bezwada|فجاياوادا|Виджаявада;16.507;80.647;77;125
Fengxiang;;;Fengsien;30.858;121.468;34;73
Bijie;;;BFJ|Bek-ciek|Bicze|Бицзе;27.302;105.286;34;73
Monterrey;;;MTY|Mantehrehj|Mons Regis|مونتيري|Монтеррей;25.684;-100.317;116;171
Kigali;;;KGL|Kigale|كيغالي|Кигали;-1.95;30.059;144;230
Rostov-on-Don;Ростов-на-Дону;;Don umbalne Rostov|Dondaguy Rostov|Dondagy Rostov|روستوف-نا-دونو;47.22;39.708;143;103
Zhuzhou;;;Chu Chau|Chu-chiu-chhi|Chu-chou|Джуджоу;27.833;113.15;34;73
Malingao;;;;7.161;124.475;132;195
Touba;;;Tub|Tuba|Туба;14.862;-15.875;152;238
Ufa;Уфа;;Ephu|Oefa|Oufa|أوفا;54.743;55.968;143;208
Ranchi;;;IXR|Ranci|رانشي|Ранчи;23.343;85.309;77;125
Shangrao;;;Kuanghsin|Kwangsin|SQD|Шангжао;28.452;117.943;34;73
Lilongwe;;;LLW|Lilon'nkoue|Lilonguee|ليلونغوي|Лилонгве;-13.967;33.787;115;168
Huaibei;;;Chuaj-pej|Hoai Bac|Hoai-pak-chhi|Хуайбей;33.974;116.792;34;73
Maiduguri;;;MIU|Maidiguri|Maidugari|مايدوجوري|Маидугури;11.847;13.157;122;185
Xuhui;;;Hsu-chia-hui|Hsu-chia-hui-chen|Hsu-chia-t'ang;31.196;121.447;34;73
Meishan;;;Bi-san-chhi|Mehjshan'|Mei-chou|Мэйшань;30.044;103.837;34;73
Mwanza;;;MWZ|Muansa|Muanza|موانزا|Мванза;-2.517;32.9;169;255
Ulsan;;;USN|Ul'san|ألسان|Ульсан;35.537;129.317;90;138
Sendai;;;SDJ|Sendai-shi|Сендай;38.267;140.867;84;132
Krasnoyarsk;Красноярск;;KJA|Krasnodor|Krasnoiarsk|كراسنويارسك;56.037;92.931;143;218
Fuzhou;Фучжоу;;Bu-chiu-chhi|FUZ|Fu-chou;27.96;116.333;34;73
Guigang;;;Goi-geng|Guicheng|Гуйган;23.116;109.595;34;73
Oslo;Осло;;Asloa|Christiania|Kristiania|أوسلو;59.913;10.746;125;188
Jabalpur;;;Dzabalpur|Dzabalpuras|Dzhabalpur|جبلبور|Джабалпур;23.167;79.95;77;125
Ilorin;;;ILR|Illorin|إيلورين|Илорин;8.497;4.542;122;185
Aden;Аден;عدن;ADE|Adan|Adehn;12.78;45.039;178;274
Bogor;;;Bogoro|Buitenzorg|بوكور|Богор;-6.594;106.789;74;118
Ciudad Nezahualcoyotl;;;Ciudad Netzahualcoyotl|Ciudad Neza|Несауалькойотль;19.401;-99.015;116;169
Hengyang;;;Cheng-jang|Fen-yong-su|HNY|Хэнъян;26.889;112.619;34;73
Prayagraj;;;Alahabadas|Alla Abba Habab|Allahabad|Аллахабад;25.445;81.843;77;125
Trujillo;;;TRU|Troxillo|Truchiljas|Трухилло;-8.116;-79.03;130;193
Visakhapatnam;;;VTZ|Vaisakhapattanam|Visak|فشاكاباتنم|Вишакхапатнам;17.68;83.202;77;125
Goyang-si;;;Goyang|Goyang city;37.656;126.835;90;138
Yulin;;;Giok-lim-chhi|Jue-lin|Jujlin'|Юйлинь;22.631;110.147;34;73
Jodhpur;;;Codpur|Dzhodkhpur|Dzodhpur|جودبور|Джодхпур;26.268;73.006;77;125
Gwalior;;;GWL|Gvalior|Гвалиор;26.23;78.173;77;125
Jingzhou;;;Chiang-ling|Chiang-ling-hsien|Ching-chou|Дзинджоу;30.35;112.19;34;73
Gqeberha;;;IBhayi|Ibhayi|بورت إليزابيث|Порт Елизабет;-33.961;25.615;179;275
Tbilisi;Тбилиси;;TBS|Tbilis|تبليسي;41.691;44.834;59;102
Voronezh;Воронеж;;VOZ|Voronej|Voronejo;51.668;39.192;143;103
Xinxiang;;;Hsin-hsiang|Hsin-hsiang-hsien|Hsin-hsiang-shih|Синьсян;35.19;113.802;34;73
Yichun;;;Gi-chhun-chhi|I-cchun|I-ch'un|Ичунь;27.833;114.4;34;73
Sokoto;;;SKO|Socoto|Sokotas|سوكوتو|Сокото;13.063;5.243;122;185
Jos;;;Cos|Dzhos|Dzos|جاس|Йос;9.928;8.892;122;185
Tangier;Танжер;تنجه;TNG|Tanca|Tanger;35.767;-5.8;102;156
Teni;;;Theni|Tkheni|Тхени;10.011;77.478;77;125
Xianyang;;;Ham Duong|Ham-iong-chhi|Hang-iong|Саньян;34.338;108.703;34;73
Mexicali;;;MXL|Mekhikali|Meksikali|مكسيكالي|Мехикали;32.628;-115.454;116;174
Pointe-Noire;;;PNR|Puehnt-Nuar|بوانت نوار|Пуэнт-Нуар;-4.776;11.864;29;67
Maceió;;;MCZ|Macayo|Maceio|ماسايو|Масейо;-9.666;-35.735;20;37
Campinas;;;CPQ|Campinas e Regiao|كامبيناس|Кампинас;-22.906;-47.061;20;44
Sanya;;;SYX|Sam-a-chhi|Sama|سانيا|Санья;18.254;109.509;34;73
Rangpur;;;Kotwali|Mosque Rangpur|RAU|رانجبور|Рангпур;25.747;89.252;11;27
Kirkuk;Киркук;كركوك;KIK|Karkh Slukh|Karkuk;35.468;44.392;78;126
Ashgabat;Ашхабад;;Ашгабад|Ашгабат|Ашкабад|Ашхабад ош|ASB|Achgabat|Achkhabad|Aschabad|Aschabadas|Aschchabad|ئاشخاباد;37.95;58.383;164;250
Shaoguan;;;Ch'u-chiang|Ch'u-chiang-hsien|Chao-kuan|Шаогуан;24.8;113.583;34;73
Howrah;;;Haora|Haura|Hawrah;22.577;88.319;77;125
Raipur;;;RPR|Raipura|رايبور|Райпур;21.233;81.633;77;125
Changwon;;;Cangvonas|Cangvono|Cchangwon|تشانغوون|Чангуон;35.228;128.681;90;138
Longyan;;;LCX|Leng-na-chhi|Liung-ngam-su|لونغيان|Лунъянь;25.075;117.018;34;73
Köln;Кёльн;;Augusta Ubiorum|CGN|Cologna|قلونية;50.933;6.95;42;83
Dublin;Дублин;;Baile Atha Cliath|Ciuda de Dublin|DUB|دبلن;53.333;-6.249;75;123
Tiruchirappalli;;;TRZ|Tiruccirappalli|Tiruccsirapalli|Тируччираппалли;10.816;78.697;77;125
Yongzhou;;;LLF|Langlin|Lingling;26.424;111.613;34;73
Brussels;Брюссель;;An Bhruiseil|BRU|Brasels|بروكسل;50.85;4.349;12;28
Zamboanga;;;Burleigh School|Ciudad ti Zamboanga|Dakbayan sa Zamboanga|Замбоанга;6.91;122.074;132;195
Ottawa;Оттава;;Atava|Otava|Otavo|أوتاوا;45.411;-75.698;26;56
Huzhou;;;HZC|Hu-chou|Hu-chou-shih;30.87;120.093;34;73
Volgograd;Волгоград;;Caricin|Caricyn|Estalingrado|فولجوجراد;48.714;44.498;143;209
Khartoum North;;الخرطوم بحري;Bahri|Barkhi|Jartum Norte|Северный Хартум;15.649;32.535;146;232
Edmonton;Эдмонтон;;Edmontona|Edmontonas|إدمونتون;53.55;-113.469;26;57
Odesa;Одесса;;Adehsa|Ades|Juzhnaja stolica|أوديسا;46.486;30.744;170;256
Wuwei;;;Liang-chou|Liang-chow|Liangzhou;37.927;102.632;34;73
Jacksonville;;;Ceksonvill|Cow Creek|Cow Ford|جاكسونفيل|Жэксонвилл;30.332;-81.656;172;260
Fort Worth;;;Arx Vorthensis|Camp Worth|FTW|فورت وورث|Форт Ворт;32.725;-97.321;172;259
Hanzhong;;;Chan-cung|HZG|Han Trung|Ханьчжун;33.075;107.022;34;73
Hezhou;;;Che-cou|Fo-chu-su|Ha Chau|Хэчжоу;24.404;111.567;34;73
Pest;;;Peshha|Pesht|Peshta|بشت|Пешт;47.5;19.083;73;117
Kota;;;KTU|Kotah|Кота;25.183;75.839;77;125
Zhu Cheng City;;;;35.995;119.403;34;73
Shivaji Nagar;;;;18.53;73.853;77;125
Dongying;;;DOY|Dongying city|Дунъин;37.463;118.492;34;73
Luzhou;;;Khehfehj|LZO|Lo Chau|لوجو|Луджоу;28.89;105.426;34;73
San Jose;;;Iosephopolis|Pueblo De Alvarado|Pueblo De San Jose De Guadalupe|سا ن جوز|Сан Хосе;37.339;-121.895;172;265
Sholapur;;;SSE|Solapur|Солапур;17.672;75.91;77;125
Marrakesh;Марракеш;مراكش;Marakes|Marakesh|Marakeso;31.634;-8.0;102;156
Guatemala City;;;Cidade da Guatemala|Citta del Guatemala|Ciudad Guatemala|مدينة غواتيمالا|Гватемала;14.641;-90.513;66;110
Meizhou;;;Chia-ying|Kaying|MXZ|Мэйчжоу;24.289;116.118;34;73
Yueyang;;;Juee-jang|Juehjan|Juejang|Юэян;29.375;113.095;34;73
Laiwu;;;Chiu-lai-wu|Lai Vu|Lai-bu-chhi|لائوو|Лайу;36.193;117.657;34;73
Benxi;;;BYE|Ban Khe|Behn'si|Бенси;41.289;123.765;34;73
Esenyurt;;;Eksinoz|Eskiyuz;41.027;28.677;166;252
Perm;Пермь;;Molotov|PEE|Perem|بيرم;58.01;56.25;143;208
Zaria;;;ZAR|Zarija|زاريا|Зариа;11.111;7.723;122;185
Kennedy;;;;4.617;-74.146;35;76
Chiba;;;Chiba-shi|Chibashi|تشيبا|Чиба;35.6;140.117;84;132
Pingdingshan;;;Bing-ding-sang|Binh GJinh Son|Chu-ko-chen|Пингдингшан;33.731;113.316;34;73
Ciudad Guayana;;;CGU|Cidade Guaiana|Сиудад Гуаяна;8.351;-62.641;175;273
Sargodha;;;SGI|Sargoda|Саргодха;32.086;72.674;133;196
Austin;;;AUS|Austino|أوستن|Остин;30.267;-97.743;172;259
Managua;;;MGA|Managoua|ماناغوا|Манагуа;12.133;-86.25;123;186
Bengbu;;;BFU|Bang Phu|Bangbu|Бенгбу;32.941;117.361;34;73
Salé;;سلا;Sala|Sale|Sali|Сале;34.053;-6.798;102;156
Jerusalem;Иерусалим;;Aelia Capitolina|Al Quds|Al-Kuds|أورسالم;31.769;35.216;76;124
Chandigarh;;;Candigarchas|Candigarh|Chandigar|Чандигарх;30.736;76.788;77;125
Dnipro;Днепр;;Caterinoslavia|Catherinoslav|DNK|دنيبرو;48.467;35.041;170;256
Cebu City;;;CEB|Cebo|Cebu|شهر سبو|Себу;10.317;123.891;132;195
Sanhe;;;San-ho|San-ho-ch'eng-kuan|San-ho-ch’eng-kuan;39.98;117.069;34;73
Tiruppur;;;Tirupur|Тируппур;11.115;77.355;77;125
Guwahati;;;GAU|Gauhati|Gaukhati|جواهاتي|Гувахати;26.184;91.746;77;125
Xiangtan;;;Hsiang-t'an-ch'eng|Hsiang-t'an-hsien|Hsiang-t'an-shih|Сянтан;27.85;112.9;34;73
Linfen;;;LFQ|Lam Phan|Lim-hun-chhi|Линфен;36.089;111.519;34;73
Victoria;;;Victoria City;22.288;114.144;69;113
Zhenjiang;;;Chen-chiang|Chen-chiang-ch'eng|Chen-chiang-ch’eng;32.211;119.455;34;73
Enugu;;;ENU|Ehnugu|Enuga|إنوغو|Енугу;6.441;7.499;122;185
Rosario;;;ROS|Rasarya|Rosarijas|روساريو|Росарио;-32.947;-60.639;5;6
Sulţānah;;;Sultanah;24.493;39.586;145;231
Huludao;;;Hu-lu-tao|Hu-lu-tao-hsien;40.752;120.836;34;73
Hubballi;;;HBX|Hubli|Хубли-Дхарвад;15.348;75.134;77;125
Padang;Паданг;;Kota Padang|Kuta Padang|Kutha Padang|بادانغ;-0.949;100.354;74;118
Kitakyushu;;;KKJ|Kita-Kjushju|Kitakiusiu|كيتاكيوشو|Китакюшу;33.852;130.85;84;132
Taiz;;تعز;TAI|Ta'izz|Taʻizz|Таиз;13.58;44.021;178;274
Setagaya;;;Setagaya City;35.642;139.647;84;132
Kingston;;;KIN|Kin'nkston|Кингстон;17.997;-76.794;82;130
Jing’an;;;Ching-an|Jing'an;31.22;121.416;34;73
Baoshan;;;BSD|Bao Son|Баошань;25.116;99.164;34;73
Rui’an;;;Jui-an|Jui-an-hsien|Jui-an-hsien-ch'eng;27.776;120.659;34;73
Chihuahua;;;Altepetl Chihuahuah|Byen Chihuahua|CUU|تشيواوا|Чиуауа;28.635;-106.089;116;177
Nay Pyi Taw;;;Kyatpyay|Kyetpyay|NYT|Нейпьидо;19.745;96.13;108;162
Eskişehir;Эскишехир;;Dorylaeum|ESK|Ehskishehkhir|أسكي شهر;39.777;30.521;166;252
Mysuru;;;MYQ|Mahisur|Maisur|مايسور|Майсур;12.298;76.639;77;125
Salem;;;SXV|Selam|سالم|Салем;11.654;78.155;77;125
São Luís;;;Maranham|Maranhao|SLZ|ساو لويز|Сао Луис;-2.53;-44.303;20;39
Seongnam-si;;;Seongnam;37.439;127.138;90;138
Cartagena;;;CTG|Caratagena de Indias|Картахена;10.398;-75.493;35;76
Antipolo;;;Antipolo City;14.626;121.123;132;195
Columbus;;;CMH|Columbopolis|كولومبوس|Колумбус;39.961;-82.999;172;260
Sialkot;Сиялкот;;SKT|Sialkotas;32.493;74.531;133;196
Charlotte;;;CLT|Carolinum|تشارلوت|Шарлотт;35.227;-80.843;172;260
Laibin;;;Lai Tan|Lai-bing|Lai-pin|لائبن|Лайбинь;23.747;109.222;34;73
Warri;;;Bappi|QRW|Varri|واري|Варри;5.517;5.75;122;185
Naples;Неаполь;;NAP|Napels|نابولي;40.852;14.268;81;129
Xiaogan;;;Hau-gang|Hau-kam-chhi|Hieu Cam|Сяогань;30.927;113.922;34;73
Campo Grande;;;CGR|Campus Magnus|كامبو غراندي|Кампо Гранде;-20.443;-54.646;20;46
Ziyang;;;Czyjan|Tszoyan|Tzeyang|Цзыян;30.121;104.648;34;73
Bobo-Dioulasso;;;BOY|Bobo Dioulasso|Bobo Diulasas|بوبو-ديولاسو|Бобо-Диулассо;11.181;-4.295;13;29
Bahawalpur;;;BHV|Bakhavalpura|Бахавалпура;29.398;71.675;133;196
Quzhou;;;Cchue-cou|Ch'u|Ch'u-chou|كو زهو|Цюйчжоу;28.959;118.869;34;73
Blantyre;;;BLZ|Blantair|Blantairas|بلانتاير|Блантайр;-15.785;35.009;115;168
Donetsk;Донецк;;Aleksandrovka|DOK|Daneck|دونيتسك;48.023;37.802;170;256
Abū Ghurayb;;أبو غريب;Abou Ghraib|Abu Ghraib|Abu Ghraib - abw ghryb|Абу-Грейб;33.306;44.185;78;126
Qom;Кум;;Dakbayan sa Qom|Ghom|Homo|قم;34.64;50.876;79;127
Bishkek;Бишкек;;Бишкек ош|Бішкек|Bichkek|Biscecum|Bischkek|Bishkek osh|Bisjkek|بيشكك;42.87;74.59;86;134
Zaozhuang;;;Cao-cuang|Cho-chng-chhi|Co-cong|Цзаочжуан;34.865;117.554;34;73
Krasnodar;Краснодар;;Ekaterinodar|KRR|كراسنودار;45.045;38.982;143;103
Natal;;;NAT|Natalo|ناتال|Натал;-5.795;-35.209;20;39
Pingxiang;;;Bing-hiong|Binh Huong|Dingsiang|Пинсян;27.617;113.854;34;73
Malang;;;Kabupaten Malang|Kota Malang|Kutha Malang|مالانغ|Маланг;-7.98;112.63;74;118
Cancún;;;CUN|Cancun|Ciudad Cancun|كانكون|Канкун;21.174;-86.847;116;173
Indianapolis;;;IND|Indianapoles|Indianapoli|إنديانابوليس|Индианаполис;39.768;-86.158;172;261
Gurugram;;;Guragaona|Gurgaon|Gurgaonas|جورجاون|Гургаон;28.46;77.026;77;125
Bhubaneswar;;;BBI|BBSR|Bhubaneshwar|Бхубанешвар;20.272;85.834;77;125
Zhoushan;;;Chzhoushan'|Dinghai Qu|HSN|Чжоушань;29.989;122.205;34;73
Qiqihar;;;Ca-ca-hak-i|Ch'i-ch'i-ha-erh|Ch'i-ch'i-ha-erh-shih|Цицихар;47.339;123.962;34;73
Mulenvos;;;;-8.867;13.334;4;4
Sulaymaniyah;;السليمانية;As-Sulajmanijja|ISU|Silemani|Сулеймания;35.565;45.433;78;126
Marseille;Марсель;;MRS|Marseggia|Marsegia|مارساي;43.297;5.381;56;99
Puning;;;Liu-sha-chen|Liu-sha-hsu|Liusha;23.311;116.169;34;73
Bhiwandi;;;Bhivandi|Bhiwndi|Бхиванди;19.3;73.059;77;125
Soshanguve;;;;-25.473;28.099;179;275
Teresina;;;Poti|THE|Tehrehzina|تيريسينا|Терезина;-5.089;-42.802;20;39
Ankang;;;AKA|An-k'ang-hsien|An-k’ang-hsien|Анкан;32.68;109.017;34;73
Jalandhar;;;Calandhar|Dzalandar|Dzalandhar|جالاندهار|Джаландхар;31.326;75.579;77;125
Rotterdam;Роттердам;;RTM|Ratehrdam|Roterdam|رتردام;51.922;4.479;124;187
Langfang;;;An-tz'u|An-tz’u|Anci|Ланфан;39.521;116.715;34;73
Viana;;;;-8.906;13.375;4;4
Jiaozuo;;;Chiao-tso|Chiao-tso-chen|Chiao-tso-kung-k'uang-ch'u|Цзяоцзо;35.239;113.239;34;73
Samarinda;;;Batoeng Panggol|Kota Samarinda|Kuta Samarinda|ساماريندا|Самаринда;-0.492;117.146;74;119
Rohini;;;;28.743;77.068;77;125
Wanxian;;;Gaosuntang|Wan|Wan-Hsien;30.816;108.374;34;73
Guang’an;;;Guang'an|Kuang-an;30.474;106.637;34;73
Johor Bahru;Джохор-Бару;;Baru|Bharu|Dzhokhor Bakhru|جوهر بهرو;1.466;103.758;117;179
Arifwala;;;;30.291;73.066;133;196
Pasig City;;;Pasig;14.587;121.061;132;195
Cheongju-si;;;CJJ|Cheongju|تشيونغجو|Чхунджу;36.637;127.49;90;138
Kanayannur;;;;9.967;76.267;77;125
Tegucigalpa;;;TGU|Tegousigalpa|Tegousigoualpa|تيغوسيغالبا|Тегусигалпа;14.082;-87.207;70;114
Bucheon-si;;;Bucheon;37.499;126.783;90;138
Thanh Hóa;;;THD|Tan Khoa|Than Hoa|تان هوا|Тхан Хоа;19.8;105.767;176;247
Turin;Турин;;Augusta Taurinorum|Julia Augusta Taurinorum|Lungsod ng Turino|تورينو;45.07;7.687;81;129
Al Ain City;Эль-Айн;العين;AAN|Ainas|Al Ain;24.192;55.761;0;0
Libreville;;;LBV|Libarwil|Liberopolis|لبرول|Либревил;0.392;9.454;57;100
Saratov;Саратов;;ISaratov|RTW|Saratau|ساراتوف;51.54;45.99;143;212
Ulan Bator;Улан-Батор;;Da Hueryee|Da Khure|Da-Kure|أولان باتور;47.908;106.883;109;163
Weihai;;;Ui-hai|Ui-hai-chhi|Uy Hai|Вэйхай;37.509;122.114;34;73
Takeo;;;Prasat|Takev|تاكيو|Такео;10.991;104.785;87;135
Nova Iguaçu;;;Nova Iguacu|Nova Iguassu|Nova Iguasu|Нова Игуасу;-22.759;-43.451;20;44
Cochabamba;;;CBB|Ciudad Cochabamba|كوتشابامبا|Кочабамба;-17.382;-66.16;19;35
Ahvaz;Ахваз;;AWZ|Ahvaz - ahwaz|الأهواز;31.319;48.684;79;127
Vientiane;Вьентьян;;Bientian|Fanhyiengh|Nakhon Viangchan|فيينتيان;17.967;102.6;93;147
Zhabei;;;Cha-pei;31.259;121.46;34;73
Xinyu;;;Hsin-yu|Hsin-yu-chen|Hsin-yu-hsien|Синьюй;27.804;114.933;34;73
Pietermaritzburg;;;Maritzburg|Mokokotlofo|PZB|بيترماريتزبرغ|Пиетермарицбург;-29.617;30.393;179;275
Yibin;;;Gi-pin-chhi|Hsu-chou|I-pin|Ибин;28.759;104.64;34;73
Naucalpan de Juárez;;;Municipio Naucalpan de Juarez|Naoukalpan|Naucalpan|ناوكالبان دي خواريز|Наукалпан де Хуарез;19.479;-99.24;116;169
Kampung Baru Subang;;;SZB|Subang;3.15;101.533;117;179
Bouaké;;;BYK|Bouake|Buake|بواكي|Буаке;7.694;-5.03;31;69
Taicang;;;Chengxiang|Chengxiang Zhen|T'ai-ts'ang;31.448;121.094;34;73
San Francisco;Сан-Франциско;;Franciscopolis|Frisco|Kapalakiko|سان فرانسيسكو;37.775;-122.419;172;265
Sakai;;;Sacaia|Sacaium|Сакаи;34.582;135.467;84;132
Valencia;Валенсия;;Balenzia|Pa-lun-si-a|VLC|بلنسية;39.474;-0.38;52;93
Jinshan;;;;30.836;121.294;34;73
Chenzhou;;;Ch'en|Ch'en-chou-shih|Ch'en-hsien|Чэньчжоу;25.8;113.033;34;73
Duque de Caxias;;;Caxias|Duke de Kashijas|Duke de Kasijasas|دوق دي كاكسياس|Дуки ди Кашиас;-22.786;-43.312;20;44
João Pessoa;;;Cidade Felipea|Fredericia|JPA|جواو بيسوا|Жоао Песоа;-7.115;-34.863;20;39
Bukavu;;;BKY|Costermansstad|بوكافو|Букаву;-2.491;28.843;27;64
Kraków;Краков;;Carcovia|Cracau|Cracovia|كراكوف;50.061;19.937;134;197
Barcelona;;;BLA|Barcelono|برشلونة|Барселона;10.138;-64.688;175;273
Bangui;;;BGF|Bangi|Bangis|Банги;4.361;18.555;28;66
Hermosillo;;;Ehrmosil'o|Ermosijo|Ermosil'o|ارموسييو سونورا|Ермосильо;29.089;-110.967;116;176
Bhayandar;;;Bhayander|Bhayndar|بياندار|Бхаяндар;19.302;72.851;77;125
Culiacán;;;CUL|Colhuahcan Rosales|Cuilacan|كوليتاكان|Кулиакан;24.802;-107.394;116;175
Petaling Jaya;;;PJ|Petaling Dzhaja|بيتالينغ جايا|Петалинг Джая;3.107;101.607;117;179
Anqing;;;AQG|An Khanh|An'cin|Анцин;30.514;117.047;34;73
Oran;Оран;وهران;Aran|ORN|Ora;35.699;-0.636;46;87
Freetown;;;FNA|Frijtaun|فريتاون|Фритаун;8.487;-13.236;151;237
San Pedro Sula;;;SAP|San Pedro|سان بيدرو سولا|Сан Педро Сула;15.506;-88.026;70;114
Narela;;;;28.853;77.093;77;125
Xingtai;;;Chin-t'ai|Chin-t’ai|Heng-tai-chhi|Синтай;37.062;114.493;34;73
Niigata;;;KIJ|Niahi-niigata|Nigita|Ниигата;37.923;139.041;84;132
Muscat;Маскат;مسقط;MCT|Maeskat|Mascat;23.584;58.408;128;191
Zarqa;Эз-Зарка;الزرقاء;Az Zarqa'|Ehz-Zarka|Kalaat el Zerka;32.073;36.088;83;131
Çankaya;;;Cankaya;39.918;32.863;166;252
Küçükçekmece;;;Cekmece|Kuchuk Chekmejeh|Kucukcekmece;40.991;28.771;166;252
Hamamatsu;;;Hamamacu|Hamamatsu City|هاماماتسو|Хамамацу;34.7;137.733;84;132
Kolwezi;;;KWZ|Kolvezi|Колвези;-10.715;25.467;27;64
Vinh;;;VII|Vin|Vin'|فينه|Вин;18.673;105.692;176;247
Thiruvananthapuram;;;City of Lord Anantha|TRV|TVM|ثيروفانانثابورام|Тируванантапурам;8.486;76.949;77;125
Zhaotong;;;Cao-tchung|Chao-t'ung|Chao-t'ung-hsien|Чжаотун;27.317;103.717;34;73
Panzhihua;;;PZI;26.585;101.713;34;73
Chuzhou;;;Cchu-cou|Ch'u|Ch'u-ch'uan|Чуджоу;32.322;118.298;34;73
Seattle;Сиэтл;;SEA|Seatl|Seatlo|سياتل;47.606;-122.332;172;265
Port Said;Порт-Саид;بورسعيد;Bor Saʻid|Bor Sayit|Bur Saʻid;31.265;32.302;49;90
Cúcuta;;;CUC|Cucuta|Kukuta|سوسوتا|Кукута;7.907;-72.505;35;76
Homs;Хомс;حمص;Choms|Emesa|Hims;34.724;36.726;157;243
Xuancheng;;;Hsuan-ch'eng|Hsuan-ch'eng-hsien|Ning-kuo;30.953;118.755;34;73
Ibb;;;Ibas|Ibbu|إب|Ибб;13.967;44.183;178;274
Tasikmalaya;;;Kota Tasikmalaya|TSY|Tasikmalaja|Тасикмалая;-7.327;108.221;74;118
Nampula;;;APL|Nampoula|نامبولا|Нампула;-15.116;39.267;118;181
Shangyu;;;Baiguan|Pai-kuan|Pai-kuan-chen;30.016;120.871;34;73
Bujumbura;;;BJM|Boujoumboura|Budzumbura|باجمبورا|Бужумбура;-3.382;29.361;16;32
Tyumen;Тюмень;;Cjumen'|TJM|Temen|تيومين;57.152;65.527;143;208
Erzurum;Эрзурум;;Ard-ar-Rum|Arzan-ar-Rum|Arzirum|أرضروم;39.909;41.277;166;252
Anshun;;;AVA|An Thuan|An'shun'|انشون|Аншун;26.25;105.933;34;73
Dodoma;;;DOD|Dadoma|Dodom|دودوما|Додома;-6.172;35.739;169;255
Rajshahi;Раджшахи;;RJH|Radzhshakhi|راجشاهي;24.374;88.601;11;27
Dera Ismail Khan;;;DSK;31.831;70.902;133;196
Sorocaba;;;SOD|Sorokaba|Сорокаба;-23.502;-47.458;20;44
Wuzhou;;;Ng-chu-su|Ngo Chau|Ngo-chiu-chhi|Учжоу;23.481;111.288;34;73
Ipoh;;;IPH|Ipo|إيبوه|Ипох;4.584;101.083;117;179
Qinhuangdao;;;BPE|Cchin-chuang-tao|Ch'in-huang-tao|تشنهوانغداو|Цинхуандао;39.941;119.589;34;73
Benghazi;Бенгази;بنغازى;BEN|Baengasi|Banghazi;32.115;20.069;101;155
Alīgarh;;;Aligarh|Aligarkh|HRH|Алигарх;27.881;78.075;77;125
Shaoyang;;;Baoqing|Chau-yong-su|Pao-ch'ing|Шаоян;27.238;111.462;34;73
Malatya;Малатья;;MLX|Malat'ja|Malateia|ملطية;38.35;38.317;166;252
Winnipeg;;;Gouinipenk|Uinipeg|Uinnipeg|وينيبيغ|Виннипег;49.884;-97.147;26;61
Ōta;;;Ota|Ota City|Ota-ku;35.561;139.716;84;132
Andijon;Андижан;;Андижон|AZN|Andican|Andidzhan|Andijan|Andisjan|ظةنجان;40.783;72.351;174;272
Bareilly;;;BEK|Barejli|بريلي|Барели;28.367;79.432;77;125
Buraydah;;بريده;Buraeydae|Buraida|Buraidah|Бурайда;26.326;43.975;145;231
São Bernardo do Campo;;;QSB|SBC|SBCampo|Сан-Бернардо-ду-Кампу;-23.694;-46.565;20;44
Hegang;;;Che-kang|Hac Cuong|Hao-kang|هيغانغ|Хеганг;47.347;130.29;34;73
Morelia;;;MLM|Morelija|موريليا|Морелия;19.701;-101.184;116;169
Riga;Рига;;RIX|Reiga|ريجا;56.946;24.106;100;154
Amsterdam;Амстердам;;AMS|Aemstelredamme|Aemsterdam|آمستردام;52.374;4.89;124;187
Cagayan de Oro;;;CGY|Cagayan de Oro City|Кагаян-де-Оро;8.482;124.647;132;195
Ma’anshan;;;Kai-yuan|Ma'anshan|Ma'anshan Shi;31.686;118.51;34;73
Shah Alam;;;Sa Alam|Sach Alamas|Sahalama|شاه عالم|Шах Алам;3.085;101.533;117;179
Bağcılar;;;Badzilaras rajons|Bagdzhylar|Cifitburgaz|Багджылар;41.039;28.857;166;252
Shizuishan;;;;38.981;106.389;34;73
Kumamoto;;;KMJ|Kumamoto-shi|Кумамото;32.806;130.692;84;132
Oyo;;;Oio|Ojo|Ойо;7.854;3.932;122;185
Serang;;;Kabupaten Serang;-6.115;106.154;74;118
Torreón;;;TRC|Toreon|Toreonas|Торреон;25.544;-103.419;116;171
Deyang;;;DEY|Daik-iong|Dehjan|Дэян;31.13;104.382;34;73
Abeokuta;;;QAT|أبيوكوتا|Абеокута;7.156;3.345;122;185
Al Ḩudaydah;;الحديدة;Al Hudaidha|Al Hudaydah|Al Xudayda|Альхудайда;14.798;42.955;178;274
Yangquan;;;Duong Tuyen|Iong-choan-chhi|Iong-ciong|Янцюань;37.858;113.563;34;73
Akure;;;AKR|Akuce|أكوري|Акуре;7.253;5.193;122;185
Denver;Денвер;;DEN|Dehnver|Denber|دنفر;39.739;-104.985;172;266
Osasco;;;Osasku|QOC|Осаску;-23.532;-46.792;20;44
Kikolo;;;Quicolo;-8.781;13.334;4;4
Maianga;;;;-8.847;13.237;4;4
São José dos Campos;;;SJC|SJCampos|SJK|Сао Жосе дос Кампос;-23.179;-45.887;20;44
Álvaro Obregón;;;Alvaro Obregon|Obergen Villa|Obrogen Villa;19.359;-99.203;116;169
Aihara;;;Sagamihara;35.6;139.317;84;132
Evaton;;;;-26.533;27.85;179;275
Valenzuela;;;;14.7;120.967;132;195
Muzaffarābād;;;MFG|Musaffarabad|Muzafarabad|مظفر آباد|Музаффарабад;34.37;73.471;133;196
Okayama;;;OKJ|Okajama|Окаяма;34.65;133.933;84;132
San Luis Potosí;;;Altepetl San Luis Potosi|SLP|San Louis Potosi|سان لويس بوتوسي|Сан Луис Потоси;22.152;-100.971;116;171
Aguascalientes;;;AGU|Aguascalientes City|أغواسكاليينتس|Агуаскалиентес;21.883;-102.284;116;169
General Santos;;;Dadiangas|Dakbayan sa General Santos|GES|جنرال سانتوس|Генерал-Сантос;6.113;125.172;132;195
Zhumadian;;;Chu-ma-tien|Chu-ma-tien-chen|Chu-ma-tien-shih|Чжумадянь;32.984;114.026;34;73
Morādābād;;;MZS|Moradabad|Muradabad|Морадабад;28.839;78.777;77;125
Sagamihara;;;ساغاميهارا;35.567;139.242;84;132
Mississauga;;;Misisaga|Misisoga|Misisogo|ميسيساغا|Миссиссога;43.579;-79.658;26;56
Lviv;Львов;;Ilbav|Ilyvo|L'viv|لفيف;49.838;24.023;170;256
Namangan;Наманган;;Наманған|NMA|Namanga|Namanganas|Namangano|Nemengan|نمنقان;40.998;71.673;174;272
Zaporizhzhya;Запорожье;;Aleksandrovsk|Alessandrovia|Alexandrovsk|زاباروجيا;47.852;35.117;170;256
Zanzibar;;;Ilu Zanzibar|Poli tis Zanzivaris|Sansibar|زنجبار|Занзибар;-6.164;39.198;169;255
Saltillo;;;SLW|Sal'til'jo|Sal'til'o|سالتيللو|Салтилло;25.426;-100.98;116;171
Latakia;Латакия;اللاذقية;Al Ladhiqiyah|Al-Laziqiyah|El Ladhaqiye;35.531;35.791;157;243
Subang Jaya;;;Subang Dzhaja|سوبانغ جايا|Субанг Джая;3.044;101.581;117;179
Warangal;;;Ekasila Nagaram|Orugallu|Varangal|ورنجل|Варангал;18.0;79.583;77;125
Paranaque City;;;Paranaque;14.482;121.017;132;195
Tolyatti;Тольятти;;Stavropol'|Stavropol’|Stawropol|تولياتي;53.53;49.346;143;210
Santo Domingo Oeste;;;;18.5;-70.0;45;86
Santo Domingo Este;;;Santo-Domingo-Ehste|Santo-Domingo-Este|Санто-Доминго-Есте;18.485;-69.848;45;86
Dhārāvi;;;Bombay Dharavi|Dharavi;19.05;72.867;77;125
Battagram;;;Batagram|Batgram|Batgran;34.677;73.023;133;196
Suez;Суэц;السويس;Al Qulzum|As Suways|Clysma;29.974;32.526;49;90
Changzhi;;;Ch'ang-chih|Chanchzhi|Чанчжи;35.209;111.739;34;73
Ribeirão Preto;;;Entre Rios|RAO|Ribeiran Pretas|Рибейрао Прето;-21.177;-47.81;20;44
Agadir;Агадир;أغادير;AGA|Agadair;30.42;-9.598;102;156
Edogawe;;;Edogawa|Edogawa City;35.692;139.873;84;132
Sarajevo;Сараево;;Bosna-Sarai|SJJ|Saarayego|ساراييفو;43.849;18.356;9;25
Balikpapan;;;BPN|Balikpapanas|Баликпапан;-1.268;116.829;74;119
Adachi;;;Adachi City;35.763;139.808;84;132
Changning;;;;31.217;121.421;34;73
Bauchi;;;BCU|Baucis|باوتشي|Баучи;10.31;9.844;122;185
Shizuoka;;;FSZ|Lungsod ng Shizuoka|Shidzuoka|شيزوكا|Шизуока;34.983;138.383;84;132
Tunis;Тунис;تونس;TUN|Tinis|Tiwnis;36.819;10.166;165;251
Zhangjiakou;;;Cang-tia-kchou|Chang-chia-k'ou|Chang-chia-k'ou-shih|Джандзякоу;40.783;114.871;34;73
Washington;Вашингтон;;District of Columbia|Federal Capital|Federal City;38.895;-77.036;172;260
Nashville;;;BNA|French Lick|Nachville|ناشفيل|Нашвилл;36.166;-86.784;172;259
Fuxin;;;FFF|Fou-hsin|Fou-hsin-shih|فوشن|Фусин;42.016;121.659;34;73
Ta’if;Эт-Таиф;الطائف;At Ta'if|At-Ta'if|At-Ta’if;21.27;40.416;145;231
Changsha;Чанша;;Ch'ang-sha-chen|Changsha Jiedao;22.381;112.685;34;73
Huangshi;;;Chuang-s|HSD|Hoang Thach|Хуангши;30.247;115.048;34;73
Liaoyang;;;LQQ|Liao-jang|Liao-yang-hsien|Ляоян;41.272;123.173;34;73
Hlaingthaya;;;Hlaing Thar Yar|Hlaing Tharyar;16.85;96.067;108;162
Beira;;;BEW|Bejra|بيرا|Беира;-19.844;34.839;118;181
Hongkou;;;Hongkew|Hung-k'ou;31.25;121.489;34;73
Zaragoza;;;Caesaraugusta|Caesarea Augusta|Caragoca|ساراجوسا|Сарагоса;41.656;-0.877;52;93
Sevilla;Севилья;;Hispalis|Lungsod ng Sevilla|SVQ|إشبيلية;37.383;-5.973;52;93
Baise;;;AEB|Baicheng|Baicheng Jiedao|Бозе;23.89;106.627;34;73
Pontianak;;;Kota Pontianak|Kuta Pontianak|Kutha Pontianak|بونتياناك|Понтианак;-0.032;109.325;74;121
Situbondo;;;Sitoebanda|Sitoebondo|Situbando;-7.706;114.01;74;118
Agege;;;;6.616;3.333;122;185
Binzhou;;;Beizhen|Bin'chzhou|Bindzhou|Бинджоу;37.367;118.017;34;73
Oklahoma City;;;Aklakhoma-Sici|Caayr Oklahoma|Cathair Oklahoma|أوكلاهوما سيتي|Оклахома Сити;35.468;-97.516;172;259
Yuncheng;;;An-i-hsien|Anyi|Anyihsien|Юньчэн;35.023;110.993;34;73
Dezhou;;;Daik-ciu|Dedzou|Degou|Дэчжоу;37.447;116.367;34;73
Dushanbe;Душанбе;;DYU|Djuschambe|Doesjanbe|Douchanbe|Dusanbe|Dusanbeo|دوشنبه;38.536;68.779;162;248
Cotonou;;;Appi|COO|Catonou|كوتونو|Котону;6.365;2.418;17;33
El Paso;;;Concordia|ELP|Ehl'-Pasa|إل باسو|Ел Пасо;31.759;-106.487;172;266
Gorakhpur;;;GOP|Gorakhpuras|جوراخبور|Горакхпур;26.766;83.369;77;125
Guadalupe;;;Ciudad Guadalupe|Gvadalupe|Гвадалупе;25.677;-100.259;116;171
Wrocław;Вроцлав;;Boroszlo|Brasloi|Brassel|فروتسواف;51.103;17.03;134;197
Denpasar;Денпасар;;DPS|Dehnpasar|Dempasar;-8.65;115.217;74;119
Guntur;;;Guntura|Gunturas|جونتور|Гунтур;16.3;80.457;77;125
Katsina;;;DKA|Kacina|كاتسينا|Катсина;12.991;7.602;122;185
Sanmenxia;;;Hui-hsing|Sam-bun-kiap-chhi|San'mehn'sja|Саньмэнься;34.781;111.193;34;73
E’zhou;;;E'zhou|E'zhou Shi|Ezhou;30.396;114.887;34;73
Madīnat an Naşr;;;El Nasr City|Madinat an Nasr|Madinet el-Nasr;30.067;31.3;49;90
Camama;;;;-8.936;13.265;4;4
Tabuk;Табук;تبوك;Gabouk|TUU|Tabouk;28.4;36.572;145;231
Kitwe;;;KIW|Kitoue|Kitue|كيتوي|Китве;-12.802;28.213;180;276
Bulawayo;;;BUQ|Bulavajas|Bulavajo|بولاوايو|Булавайо;-20.15;28.583;181;277
Mudanjiang;;;Bo-tan-kang-chhi|MDG|Mau GJon Giang|Мудандзян;44.548;129.626;34;73
Aracaju;;;AJU|Arakazhu|أراكاجو|Аракажу;-10.911;-37.072;20;37
Athens;Афины;;ATH|Afina|Afini|آتن;37.984;23.728;65;109
Zagreb;Загреб;;Agram|Andautonia|Lungsod ng Zagreb|زاجريب;45.814;15.978;71;115
Leshan;;;Chia-ting|Kiating|Kiatingfu|Лэшань;29.562;103.764;34;73
Santo André;;;Santo Andre|Santu-Andre|Санту-Андре;-23.664;-46.538;20;44
Vancouver;Ванкувер;;Ban'kouber|Fankuver|فانكوفر;49.25;-123.119;26;55
Rizhao;;;Jit-chiau-chhi|Nhat Chieu|Nik-cieu|Жичжао;35.414;119.529;34;73
Helsinki;Хельсинки;;Elsin'ki|Elsinki|Elzinki|هلسنكي;60.17;24.935;54;97
Cheonan;;;Cchonan|Ch'onan|تشونان|Чонань;36.806;127.152;90;138
Acapulco de Juárez;;;ACA|Acapolco Juarez|Acapulco|أكابولكو|Акапулко;16.849;-99.909;116;169
Banjarmasin;;;BDJ|Bandgermasin|Bandjarmasin|Банджармасин;-3.32;114.591;74;119
Puducherry;;;PNY|Pondicero|Pondicheri|Пондишери;11.934;79.83;77;125
Suining;;;Soi-ning|Suej-ning|Sui-leng-chhi|Суйнин;30.508;105.573;34;73
Brampton;;;Bramptonas|Bramptono|برامبتون|Брамптон;43.683;-79.766;26;56
Golfe;;;;-8.866;13.262;4;4
Puyang;;;Boc Duong|Buk-iong|Pchu-jang|Пуян;35.756;115.044;34;73
Soacha;;;Soachu|Соачу;4.579;-74.217;35;76
Boston;Бостон;;BOS|Baston|Bostan|بوستون;42.358;-71.06;172;260
Tlalnepantla;;;Tlalnepantla de Comonfort|Tlalnepantla de Galeana|Тлалнепантла;19.54;-99.195;116;169
Jājmau;;;Jajesmow|Jajmau;26.43;80.409;77;125
Portland;;;Bridgetown|P-town|PDX|Портланд;45.523;-122.676;172;265
Calumbo;;;Catumbo|Columbo;-9.147;13.419;4;4
Tlaquepaque;;;San Pedro Tlaquepaque|Tlakepake|Тлакепаке;20.641;-103.293;116;169
Frankfurt am Main;Франкфурт-на-Майне;;FFM|FRA|Francfort|فرانكفورت;50.116;8.684;42;83
Macau;;;Aomen|Aomin'|Au-mun|ماكاو|Макаа;22.201;113.546;110;75
Palermo;Палермо;;PMO|Palerm|Palerma|بالرمو;38.117;13.364;81;129
Izhevsk;Ижевск;;IJK|Ijevsk|Ischewsk|إيجيفسك;56.852;53.199;143;210
Colombo;Коломбо;;CMB|Columbo|كولمبو;6.935;79.849;95;149
Maturín;;;MUN|Maturin|Maturinas|ماتورين|Матурин;9.746;-63.183;175;273
Amravati;;;AVR;20.933;77.75;77;125
Detroit;Детройт;;D-town|DTT|Dehtrojt|ديترويت;42.331;-83.046;172;263
Osogbo;;;Eshogbo|Oshogbo|أوسوجبو|Осогбо;7.771;4.557;122;185
Honchō;;;Funabashi|Funabasi|Furabeshi|فوناباشي|Фунабаши;35.701;139.986;84;132
Bikaner;;;BKB|Биканер;28.018;73.315;77;125
Jaboatão dos Guararapes;;;Zhaboatan-dus-Guararapis|Zhaboatao dos Guararapis|Zhaboatao dos Gvararapes|Жабоатао дос Гварарапес;-8.113;-35.015;20;36
Hoji ya Henda;;;;-8.805;13.29;4;4
Las Vegas;Лас-Вегас;;Campi|LAS|لاس فيغاس;36.175;-115.137;172;265
New South Memphis;;;;35.087;-90.057;172;259
Hwaseong-si;;;Hwaseong|Khvason|Хвасон;37.207;126.817;90;138
Gold Coast;;;City of Gold Coast|Costa Dorada|Gold|Голд Коуст;-28.0;153.431;7;21
Łódź;Лодзь;;LCJ|Litzmannstadt|Lo-tsu|لودز;51.771;19.474;134;197
Jeonju;;;CHN|Chenju|Chonchzhu|جئونجو|Чонджу;35.822;127.149;90;138
Chongming;;;Tsungming;31.619;121.696;34;73
Al Aḩmadī;;الأحمدي;Ahmad|Ahmadi|Ahmedi|Эль-Ахмади;29.077;48.084;91;139
Cuenca;;;CUE|Kuehnka|Куенка;-2.895;-78.996;47;88
Chisinau;Кишинёв;;KIV|Kischinew|كيشيناو;47.009;28.859;103;157
Likasi;;;Jadotstad|Jadotsville|Jadotville|ليكاسى|Ликаси;-10.983;26.738;27;64
Jambi City;;;DJB|Djambi|Dzhambi|جامبي|Джамби;-1.6;103.617;74;118
Hebi;;;Che-pi|Hac Bich|Hao-pi|Хеби;35.732;114.286;34;73
Comilla;;;CLA|Komila|Комилла;23.462;91.185;11;27
Tshikapa;;;Chikapa|TSH|تشيكابا|Чикапа;-6.416;20.8;27;64
Chunian;;;;30.966;73.979;133;196
Kochi;Кочи;;British Cochin|COK|Cochim;9.94;76.26;77;125
Memphis;;;MEM|Memfis|Memfisa|ممفيس|Мемфис;35.15;-90.049;172;259
Jingmen;;;Ching-men|Ching-men-hsien|Czinmehn'|Цзинмэнь;31.034;112.205;34;73
Barnaul;Барнаул;;BAX|Barnaoel|Barnaoul|بارناؤل;53.362;83.728;143;216
Dandong;;;An-tung-hsien|An-tung-shih|Andong|داندونج|Дандунг;40.129;124.395;34;73
Piura;;;P'jura|PIU|بيورا|Пиура;-5.182;-80.657;130;193
Bhilai;;;Bhilai Nagar|Bhilaj Nagar|Бхилаи;21.209;81.428;77;125
Ndola;;;NLA|Ntola|ندولا|Ндола;-12.959;28.637;180;276
Contagem;;;Kontazhen|Контажен;-19.932;-44.054;20;44
Ulyanovsk;Ульяновск;;Chemper|Oeljanofsk|Oeljanovsk|أوليانوفسك;54.328;48.387;143;214
Djibouti;Джибути;;Byen Djibouti|Cibuti|Dinas Jibwti|جيبوتي;11.589;43.145;43;84
Glasgow;Глазго;;GLA|Glascho|Glaschu|جلاسجو;55.865;-4.258;58;101
Panshan;;;P'an-shan-chen|P'an-shan-hsien;41.188;122.049;34;73
Louisville;;;Louisvil|Louisville-Jefferson County|لويفيل|Луисвилл;38.254;-85.759;172;262
Irkutsk;Иркутск;;IKT|Ircutia|Irkoetsk|إيركوتسك;52.296;104.291;143;221
Ansan-si;;;Ansan;37.324;126.822;90;138
Al Mansurah;;المنصورة;Al-Mansura|Al-Mansurah;31.036;31.381;49;90
Kermanshah;;;Bahtaran|Bakhtaran|KSH|كرمانشاه|Керманшах;34.314;47.065;79;127
Feira de Santana;;;FEC|Feira|Feira De Saint Anna|Феира де Сантана;-12.267;-38.967;20;41
Jiaozhou;;;Chiao|Chiao-hsien|Jiaocheng;36.284;120.003;34;73
Düsseldorf;Дюссельдорф;;DUS|Diseldorf|Diseldorfa|دوسلدورف;51.223;6.779;42;83
Suizhou;;;Suej-cou|Suejdzou|Sui|Суйчжоу;31.711;113.363;34;73
Villa Nueva;;;Vil'ja-Nuehva|Vilja Nueva|Viljanueva|Вилянуева;14.525;-90.585;66;110
Khabarovsk;Хабаровск;;Chabarofsk|Chabarovsk|Chabarovskas|خاباروفسك;48.462;135.097;143;224
Cuiabá;;;CGB|Cuiaba|Culaba|كويابا|Куяба;-15.596;-56.097;20;45
Arusha;;;ARK|Arusa|Aruscha|آروشا|Аруша;-3.367;36.683;169;255
Las Piñas;;;City of Las Pinas|Las Pinas;14.451;120.983;132;195
Chizhou;;;Ch'ih-chou|Ch'ih-chou-chen|Chichau;30.661;117.478;34;73
Coyoacán;;;Coyoacan;19.347;-99.162;116;169
Stuttgart;Штутгарт;;Estugarda|STR|Shhutgart|شتوتغارت;48.782;9.177;42;83
Ya'an;;;Ya-an-hsien|Ya-an-shih;29.985;102.999;34;73
Cuttack;;;Katak|Kataka|Kattak|Каттак;20.465;85.879;77;125
Borivli;;;Borivali|Боривли;19.235;72.86;77;125
Chiclayo;;;CIX|Chiclaium|تشيكلايو|Чиклайо;-6.77;-79.855;130;193
Yaroslavl;Ярославль;;Giaroslavl|IAR|Iaroslavia|ياروسلافل;57.63;39.874;143;103
Gothenburg;;;G'oteborg|GOT|Gautaborg|جوتنبرج|Гьотеборг;57.707;11.967;147;233
Kawaguchi;;;Kauaguchi|Kavaguchi|Kavagucis|كاواغوتشي|Кавагучи;35.805;139.711;84;132
Bukit Rahman Putra;;;;3.217;101.561;117;179
Jhang Sadr;;;Dzchang Sadaras|Dzhang-Sadar|Dzhang-Sadara|جانغ صدر|Джанг-Садар;31.27;72.317;133;196
Ha'il;;حائل;HAS|Hael|Хаиль;27.522;41.691;145;231
Bhavnagar;;;BHU|Baunagar|Bharnagar|Бхавнагаром;21.763;72.153;77;125
Benoni;;;Behnoni|بينونى|Бенони;-26.188;28.321;179;275
Vladivostok;Владивосток;;Bladibostok|Hai-Shen-Wai|Uladzivastok|فلاديفوستوك;43.106;131.874;143;224
Jinzhou;;;Cam Chau|Chien-hsien|Chin|Цзиньчжоу;41.108;121.142;34;73
Tuxtla;;;Gutierrez|TGZ|Tochtlan Gutierrez|توكستلا غوتيريز|Тустла;16.754;-93.116;116;170
Kryvyy Rih;Кривой Рог;;KWG|Krivi Rih|Krivi Rog|كريفي ريه;47.906;33.394;170;256
Sanming;;;SQJ|Sam-beng-chhi|Sam-min-su|Санминг;26.249;117.619;34;73
Islamabad;Исламабад;;ISB|Islamabada|إسلام آباد;33.721;73.043;133;196
Sāngli;;;Sangla|Sangli|Turmeric city;16.854;74.564;77;125
Jamnagar;;;Camnaqar|Dzamnagar|Dzamnagara|جام نجر|Джамнагар;22.473;70.067;77;125
Lubango;;;Lubangas|SDD|لوبانغو|Лубанго;-14.917;13.492;4;4
Pokhara;;;PKR|Pakhra|Pokara|بوخارا|Похара;28.267;83.969;126;189
Shuangyashan;;;Chien-shan|Seng-ak-sang|Shuang-ya-shan-shih|Шуанъяшань;46.677;131.133;34;73
Borama;;;BXX|Boorama|بوراما|Борама;9.936;43.183;153;239
Pallabi;;;;23.825;90.37;11;27
Luancheng;;;LCT|Luan'chen|Luan-ch'eng-ch'eng-kuan;37.885;114.646;34;73
Makhachkala;Махачкала;;Anzhi|GIjanzhi-Kuala|MCX|ماخاتشكالا;42.978;47.5;143;103
Anyang-si;;;Anyang;37.392;126.927;90;138
Huambo;;;Huambas|Huamdo|هوامبو|Хуамбо;-12.776;15.739;4;4
Samarqand;Самарканд;;Samarkand|Самарқан|Самарқанд|SKD|Samarcanda|Samarcande|Samarkanda|Samarkandas|سمرقند;39.655;66.964;174;271
Mengzi;;;HMZ;23.368;103.382;34;73
Kagoshima;;;KOJ|Kagoshima-shi|كاغوشيما|Кагошима;31.567;130.55;84;132
Mukalla;;المكلا;Al Mukalla|Al'-Mukalla|Al-Mukalla|Мукалла;14.542;49.124;178;274
Rasht;Решт;;RAS|Raixt|Rascht|رشت;37.276;49.589;79;127
Mar del Plata;;;MDQ|Mar Del Plat|Mar de Plata|ماريه ديل بلاتا|Мар дел Плата;-38.0;-57.556;5;5
Essen;Эссен;;Asnithi|Assindia|ESS|أسن;51.457;7.012;42;83
Al Maḩallah al Kubrá;;المحلة الكبرى;Al Mahallah al Kubra|Al-Mahallah al-Kubra'|El Mahalla;30.971;31.167;49;90
Málaga;Малага;;AGP|Malaca|Malaga|مالاجا;36.72;-4.42;52;93
Shekhupura;;;Qila Sheikhupura|Sekhupura|Sheikhu Pura|Шекхупура;31.713;73.986;133;196
Yingkou;;;Eiko|Inkou|Newchwang|Инкоу;40.665;122.232;34;73
Zhangzhou;;;Cang-cou|Chang-chou|Chang-chou-shih|Джанджоу;24.513;117.656;34;73
Reynosa;;;REX|Reinosa|Rejnosa|Рейноса;26.08;-98.285;116;172
Thuận An;;;;10.924;106.714;176;122
Dortmund;Дортмунд;;DTM|Dortmundas|دورتموند;51.515;7.466;42;83
Suginami;;;Suginami City;36.201;140.284;84;132
Baltimore;;;BWI|Baltemore Town|Baltimor|بالتيمور|Балтимор;39.29;-76.612;172;260
Itabashi;;;Itabashicho|Itabashimachi;35.749;139.715;84;132
New Kingston;;;;18.007;-76.783;82;130
Pelentong;;;Kangkar Plintong|Pelentung;1.524;103.824;117;179
Cimahi;;;Chimahi|Cimahi kutha;-6.872;107.543;74;118
Londrina;;;LDB|لوندرينا|Лондрина;-23.31;-51.163;20;44
Bucaramanga;;;BGA|Bucaramango|بوكاراميانجا|Букараманга;7.125;-73.119;35;76
Genoa;;;Cenova|Dzenova|GOA|جنوا|Генуа;44.405;8.944;81;129
Hachiōji;;;Hachioji|Hachiouji|Haciodzis|هاتشيؤوجي|Хачиоджи;35.656;139.324;84;132
Malacca;;;Bandaraya Melaka|MKZ|Malaca|ملقا|Малакка;2.196;102.24;117;179
Nha Trang;Нячанг;;INhatrang|Kanh-Hoa|NHA|نها ترانج;12.245;109.194;176;122
Kerman;;;Carmana|Dakbayan sa Kerman|KER|كرمان|Керман;30.283;57.079;79;127
Orūmīyeh;;;OMH|Orumieh|Orumiyeh|أرومية|Урмия;37.553;45.076;79;127
Bahçelievler;;;;41.002;28.86;166;252
Tanta;;طنطا;Tanda|Танта;30.788;31.002;49;90
Jammu;;;Dzammu|Dzamu|Dzhammu|Джамму;32.735;74.862;77;125
Iskandar Puteri;;;Nusajaya|Yisiganda;1.393;103.623;117;179
Calamba;;;Calamba City|Calamba Lakanbalen|كالامبا|Каламба;14.212;121.165;132;195
Tlalpan;;;Delegacion Tlalpan|Tlalpam;19.295;-99.162;116;169
Herāt;Герат;;Gerat|Gerot|HEA|هراة;34.348;62.2;1;1
Gujrat;;;GRT|Gudzharat|Gudzhrat|Гуджрат;32.574;74.075;133;196
Tomsk;Томск;;TOF|Tom'sku|Tomck|تومسك;56.5;84.982;143;219
Umraniye;;;;41.016;29.125;166;252
Shihezi;;;SHF|Shih-ho-tzu|Shih-yen-tzu|Шихэцзы;44.302;86.037;34;74
South Boston;;;Dorchester Heights;42.333;-71.049;172;260
Nakuru;;;NUU|Накуру;-0.307;36.072;85;133
Hamilton;;;Gamil'tan|Gamil'ton|Gamilton|هاميلتون|Хамилтон;43.25;-79.85;26;56
Irbid;Ирбид;إربد;Arbela|Irbidas;32.556;35.85;83;131
Manchester;Манчестер;;MAN|Mameceaster|Manceinion|مانشستر;53.481;-2.237;58;101
Kota Bharu;;;Bharu|KBR|Khota Baharu|كوتا بهارو|Кота Бару;6.124;102.243;117;179
Surrey;;;Sari|Suri|Surrej|Суррей;49.106;-122.825;26;55
Meknes;;مكناس;MEK|Mekinez|Мекнес;33.894;-5.547;102;156
Puente Alto;;;Puehnte-Al'to|Пуенте Алто;-33.612;-70.576;32;70
Nyala;;نيالا;N'jala|Niala|Nijala|Ньяла;12.049;24.881;146;232
Dresden;Дрезден;;DRS|Drazdany|Drazgany|درسدن;51.051;13.738;42;83
Orenburg;Оренбург;;Arehnburg|Arenpur|Chkalov|أورنبرغ;51.767;55.099;143;208
Albuquerque;;;ABQ|Al'bukerke|Albakrki|ألباكركي|Альбукерке;35.084;-106.651;172;266
Bokāro;;;Bokaro|Bokaro Steel City|Бокаро;23.669;86.152;77;125
Asmara;;;ASM|Asmar|أسمرة|Асмара;15.338;38.932;51;92
Sukkur;;;SKZ|Sukur|Суккур;27.703;68.859;133;196
Uberlândia;;;UDI|Uberlandia|Uberlandija|Уберландия;-18.919;-48.277;20;44
Milwaukee;;;Juneautown|Kilbourntown|MKE|ميلواكي|Милуоки;43.039;-87.906;172;259
Chợ Lớn;;;Cho Lon|Sholon;10.75;106.65;176;122
Wenchang;;;Bun-chhiong-chhi|Mencheong|Mencheonghsien|Вэньчан;19.552;110.803;34;73
Ile-Ife;;;Ife;7.482;4.56;122;185
Gombe;;;GMO|جومبي|Гомбе;10.29;11.167;122;185
Hamhŭng;;;Hamheung|Hamhung|Hamhungas|هامهونغ|Хамхын;39.918;127.536;89;137
Kemerovo;Кемерово;;KEJ|Kemer|Kemerava|كيميروفو;55.354;86.104;143;217
Nasiriyah;;الناصرية;Al-Nasiriya|An Nasiriya|An Nasiriyah|Насирия;31.058;46.257;78;126
Bloemfontein;;;BFN|Blumfantehjn|بلومفونتن|Блумфонтейн;-29.121;26.214;179;275
Sheffield;Шеффилд;;DSA|Seffild|Sefild|شفيلد;53.383;-1.466;58;101
Santiago de Cuba;;;Kubos Santjagas|SCU|Sant'jago-de-Kuba|سانتياغو دي كوبا|Сантяго де Куба;20.023;-75.822;37;78
Siping;;;OSQ|S-pching|Se-bing|Сипинг;43.161;124.378;34;73
Cuautitlán Izcalli;;;Cuautitlan Izcalli|Izcalli|San Francisco Tepoiaco;19.644;-99.216;116;169
Benguela;;;BUG|Bengela|بنغيلا|Бенгела;-12.577;13.403;4;4
Chuxiong;;;Ch'u-hsiung|Ch'u-hsiung-hsien;25.036;101.546;34;73
Balbala;;;بالبالا;11.562;43.107;43;84
Huaihua;;;Chuaj-chua|HJJ|Hoai Hoa|Хуайхуа;27.563;110.004;34;73
Muntinlupa;;;City of Muntinlupa|Muntinlupa City;14.39;121.047;132;195
Bình Thạnh;;;Binh Thanh;10.811;106.706;176;122
Zahedan;;;Dowzdab|Duzdab|Duzdap|زاهدان|Захедан;29.496;60.863;79;127
Banqiao;;;Ban Ciao|Ban Ciao City|Banchiao;25.014;121.467;168;254
Nanded;;;NDC|Nandair|ناندد|Нандед;19.16;77.315;77;125
Kozhikode;;;CCJ|Calecute|Calicut|كاليكوت|Кожикоде;11.248;75.78;77;125
Ulanqab;;;UCB;40.993;113.133;34;73
Cabinda;;;CAB|Kabenda|كابيندا|Кабинда;-5.562;12.195;4;4
Ajegunle;;;;6.452;3.331;122;185
Pristina;Приштина;;PRN|Prestena|Prishhina|بريشتينا;42.673;21.167;177;207
Jiamusi;;;Ch'a-mu-ssu|Chia-mu-ssu|Chia-mu-ssu-shih|Цзямусы;46.797;130.311;34;73
Korla;;;K'o-erh-lo|K'u-erh-le|K'u-erh-lo|كورلا|Корла;41.761;86.152;34;74
Kolhāpur;;;KLH|Kolhapur;16.696;74.232;77;125
Porto Velho;;;PVH|Porto Vel'o|بورتو فاليو|Порто Вельо;-8.762;-63.904;20;48
San Miguel de Tucumán;;;San Migel De Tukuman|San Migel de Tukuman|San Miguel de Tucuman|سان ميغيل دي توكومان|Сан Мигел де Тукуман;-26.816;-65.211;5;12
Kuantan;;;KUA|Koan-tan-su|Kuala Kuantan|كوانتان|Куантан;3.808;103.326;117;179
Sevastopol;Севастополь;;Akhiar|Akhtyar|Akujar|سيفاستوبول;44.608;33.521;170;257
Nellore;;;Nellur|Nelluru|نلور|Нелор;14.45;79.987;77;125
Mirpur Model Thana;;;;23.809;90.361;11;27
Bremen;Бремен;;BRE|Brehmehn|Brehmen|برمن;53.076;8.807;42;83
Wanning;;;Maning|Manning|Manyun;18.799;110.384;34;73
Owerri;;;Overi|Overri|Owerre|أويري|Оверри;5.484;7.033;122;185
Kota Kuala Muda;;;;5.588;100.371;117;179
Sungai Petani;;;Sungai Patani|Sungei Patani;5.647;100.488;117;179
Xinzhou;;;Han Chau|Hian-chiu-chhi|Hsin|Синьчжоу;38.409;112.733;34;73
Kotō;;;Koto|Koto City;32.779;130.745;84;132
Kalaburagi;;;GBI|Gul'barga|Gulbarga|كلبركة|Гулбарга;17.336;76.838;77;125
Tucson;;;Fucson|Lucson|San Casme del Tucson|توسان|Тусон;32.222;-110.926;172;264
Selayang Baru Utara;;;Selayang;3.255;101.667;117;179
Vilnius;Вильнюс;;IVilnyusi|VNO|Vil'njus|فيلنيوس;54.689;25.28;98;152
Ajmer;;;Acmer|Adzhmer|Adzmer|أجمير|Аджмер;26.452;74.639;77;125
Pingdu;;;P'ing-tu|P'ing-tu-hsien|Pindu|Пинду;36.784;119.946;34;73
Fresno;;;FAT|Fraxinus|Frehsna|فرزنو|Фресно;36.748;-119.772;172;265
Mbeya;;;MBI|Mbee|Mbeja|مبيا|Мбея;-8.9;33.45;169;255
Juiz de Fora;;;JDF|Zhuis-di-Fora|Жуиз де Фора;-21.764;-43.35;20;44
Calabar;;;CBQ|Kalabar|كالابار|Калабар;4.959;8.327;122;185
Oujda;;وجدة;OUD|Oudja|Oudjda|Ужда;34.681;-1.909;102;156
Novokuznetsk;Новокузнецк;;Cusnezia|Kuvnetsk|Kuznetsk|نوفوكوزنتسك;53.758;87.136;143;217
Ryazan’;Рязань;;RZN|Resania|Riazan|ريازان;54.627;39.704;143;103
Ji’an;;;Chi-an|Chi-an-shih|Czian'|Цзиань;27.117;114.979;34;73
Sahiwal;;;Sakhivale|Sohiwal|Сахивале;31.974;72.331;133;196
Sahiwal;;;Montgomery|SWN|Sahivalas|ساهيوال|Сахивал;30.666;73.102;133;196
Mersin;Мерсин;;Icel|Mersina;36.812;34.639;166;252
Nilüfer;;;Niluefer|Nilufer;40.214;28.916;166;252
Leeds;Лидс;;LBA|Ledesia|ليدز;53.796;-1.548;58;101
Poznań;Познань;;POZ|Po-tsu-nam|Posen|بوزنان;52.407;16.93;134;197
Guli;;;Yongkang|Yung-k'ang|Гули;28.882;120.033;34;73
Aqsu;;;A-k'o-su|A-k'o-su-chen|A-k'o-su-hsien|أقسو|Аксу;41.184;80.279;34;74
Ebute Ikorodu;;;Awja-Ikoradu|Ebute-Egga;6.601;3.488;122;185
Tanggu;;;T'ang-ku|Taku|Танго;39.021;117.647;34;73
Pasir Gudang;;;Baxi Gudang|ZLW;1.462;103.905;117;179
Astrakhan;Астрахань;;ASF|Actarkhan|Ashhtehrkhuan|آستراخان;46.35;48.041;143;215
Okara;;;Окара;30.81;73.452;133;196
Nansana;;;;0.364;32.529;171;258
Kimhae;;;Gimhae|Gimhae-si|Кимхэ;35.234;128.881;90;138
Ar Raqqah;;الرقة;Al-Rakka|Ar-Rakka|Ар-Ракка;35.953;39.008;157;243
Québec;;;Altepetl Quebec|Bandaraya Quebec|Cathair Quebec|مدينة كيبك|Куэбэк;46.812;-71.215;26;56
Cuauhtémoc;;;Cuauhtemoc;19.445;-99.146;116;169
Shangluo;;;DFA|Shanchzhou|Shang;33.867;109.931;34;73
Himeji;;;Hime|Himeci|Himedi|هيميجي|Химедзи;34.817;134.7;84;132
Ibagué;;;IBE|Ibage|Ibageh|أباجي|Ибаге;4.436;-75.203;35;76
Antwerp;;;ANR|Amberes|Amberis|أنتويرب|Антверпен;51.22;4.4;12;28
Assiut;;أسيوط;ATZ|As'jut|Assiout|Асьют;27.181;31.184;49;90
Hamadān;;;Ecbatana|HDM|Hamadan|همدان|Хамадан;34.799;48.515;79;127
Qionghai;;;BAR|Ch'iung-hai|Ch'iung-tung;19.242;110.464;34;73
Cangzhou;;;Canchzhou|Candzhou|Cangdzou|Цанджоу;38.311;116.853;34;73
Mohammadpur;;;Mahammadpur|Muhammadpur;24.898;88.528;11;27
Surakarta;;;Kota Surakarta|Kutha Surakarta|SOC|سوراكارتا|Суракарта;-7.556;110.832;74;118
San Salvador;;;SAL|Salvador|San Salbador|سان سالوادور|Сан Салвадор;13.689;-89.187;156;242
Beihai;;;BHY|Bac Hai|Baek-hai|Бейхай;21.483;109.115;34;73
Van;Ван;;Thospia|Urartu|VAN|وان;38.495;43.383;166;252
Sacramento;;;Kakalameko|New Helvetia|SAC|ساكرامنتو|Сакраменто;38.582;-121.494;172;265
Thủ Đức;;;Thu Duc;10.849;106.772;176;122
Üsküdar;;;Chrysopolis|Scutari|Skutari|Ускюдар;41.023;29.014;166;252
Penza;Пенза;;PEZ|Pensa|Penz|بينزا;53.196;45.011;143;103
Mazār-e Sharīf;Мазари-Шариф;;MZR|Masar-e Scharif|Mazar-e Charif|مزار شريف;36.709;67.111;1;1
Kandahār;Кандагар;;Candahar|KDH|Kandagar|قندهار;31.613;65.71;1;1
Hengshui;;;Cheng-suej|Hanh Thuy|Heng-chui-chhi|Хэншуй;37.739;115.683;34;73
Dehradun;;;DED|Degradun|Deharaduna|دهرادون|Дехрадун;30.324;78.034;77;125
Erode;;;Brod|Irodu|Брод;11.343;77.727;77;125
Lyon;Лион;;LYS|Leon do Roine|Lijon|ليون;45.749;4.848;56;99
Salta;;;Ciudad de Salta|SLA|Sal'ta|سالتا|Салта;-24.806;-65.42;5;8
Serra;;;Серра;-20.129;-40.308;20;44
Esenler;;;Litros;41.044;28.876;166;252
Daxing’anling;;;Daxing'anling;52.334;124.712;34;73
Qui Nhon;;;Ki N'on|Ki N’on|Kin-hon|كويه نهون|Куи Нхон;13.776;109.224;176;122
Al Fayyum;;الفيوم;Al'-Fajum|Al-Fayyum|Аль-Фаюм;29.31;30.842;49;90
Durgapur;;;RDP|Дургапур;23.516;87.308;77;125
Utsunomiya;;;Ucunomija|Utsunomiya-shi|Уцуномия;36.567;139.883;84;132
Victoria de Durango;;;Byen Durango|Ciudad de Durango|DGO|Виктория-де-Дуранго;24.02;-104.658;116;171
Lisbon;Лиссабон;;Felicitas Julia|Felicitas Julia Olissipo|LIS|لشبونة;38.725;-9.15;137;201
Rahim Yar Khan;;;Bahim Yar Khan|RYK|Ragim Jar Khan|رحيم يار خان|Рахимъярхан;28.42;70.303;133;196
Ulhasnagar;;;Oulasnankar|Ulasnagar|Ulasnagara|أولهاسنغر|Улхаснагар;19.217;73.15;77;125
Guangyuan;;;GYS|Guangjuen|Гуанъюань;32.442;105.823;34;73
Loni;;;Lone|Лоне;28.751;77.29;77;125
Siliguri;;;Shiliguri|Silguri|Siligun|Силигури;26.71;88.429;77;125
Nuremberg;Нюрнберг;;NUE|Neurenberch|Neurenberg|نورنبيرغ;49.454;11.078;42;83
Ujjain;;;Outzen|Uddzhajn|Uddzsain|أوجاين|Удджайн;23.182;75.776;77;125
Hannover;Ганновер;;Annobero|Gannovehr|Gannover|هانوفر;52.371;9.733;42;83
Edinburgh;Эдинбург;;Aebura|Caeredin|Dinedin|إدنبرة;55.952;-3.196;58;101
Macapá;;;MCP|Macapa|Makapa|ماكابا|Макапа;0.039;-51.066;20;38
Xianning;;;Hsien-ning|IUO|Sjan'nin|Сяньнин;29.843;114.322;34;73
Toulouse;Тулуза;;Lapangan Terbang Blagnac|TLS|Tolosa|تولوز;43.604;1.444;56;99
Thembisa;;;Tembisa;-25.996;28.227;179;275
Carrefour;;;Kafou;18.533;-72.4;72;116
Matsuyama;;;MYJ|Macujama|Matsujama|ماتسوياما|Матсуяма;33.839;132.766;84;132
Bilimora;;;Bilimor|Mora;20.77;72.961;77;125
Kasur;;;Kansur|Касур;31.119;74.45;133;196
Atlanta;Атланта;;ATL|Atlant|آتلانتا;33.749;-84.388;172;260
Aparecida de Goiânia;;;Aparesida de Gojanija|Aparesida di Gojanija|Aparesida-di-Gojanija|Апаресида ди Гояния;-16.823;-49.244;20;44
Heroica Matamoros;;;MAM|Matamoros|Матаморос;25.88;-97.504;116;172
Makati City;;;Makati;14.55;121.033;132;195
Buda;;;Akouinkon|Altofen|Boeda|بودا|Буда;47.5;19.033;73;117
Tonghua;;;T'ou-tao-chiang|T'ung-hua|T'ung-hua-hsien|Тунхуа;41.72;125.926;34;73
Mianzhu, Deyang, Sichuan;;;;31.338;104.221;34;73
Naberezhnyye Chelny;Набережные Челны;;Brezhnev|Jar Chally|Naberejnije Celni;55.737;52.42;143;103
Lipetsk;Липецк;;LPK|Lipec'k|Lipeck|ليبيتسك;52.588;39.552;143;103
Kikwit;;;KKW|Kikgouit|Kikvit|كيكويت|Киквит;-5.041;18.816;27;65
Florianópolis;;;Destero|Desterro|FLN|فلوريانوبوليس|Флорианополис;-27.597;-48.549;20;44
Banan;;;Banan Qu|Longzhouwan;29.379;106.54;34;73
Newcastle;;;Avstralyn N'jukasl|N'jukasl|NTL|نيوكاسل|Ньюкасл;-32.93;151.78;7;20
Tuen Mun;;;Tuenmen|Туен Мун;22.392;113.972;69;113
Zhangye;;;Campichu|Cang-jie|Chang-i|Жанъе;38.934;100.452;34;73
Kirov;Киров;;KVX|Khlynov|Kirau|كيروف;58.598;49.658;143;213
Kashgar;Кашгар;;K'a-shih|K'o-shih|KHG|كاشغر;39.467;75.987;34;74
Mukim Pulai;;;Pulai;1.533;103.667;117;179
Najrān;;نجران;EAM|Nacran|Nadzhran|Наджран;17.493;44.128;145;231
Karol Bāgh;;;Karol Bagh;28.651;77.191;77;125
Zhoukou;;;Chiu-khau-chhi|Chou-chia-k'ou|Chou-chia-k’ou|زهوكو|Чжоукоу;33.633;114.633;34;73
Leipzig;Лейпциг;;LEJ|Laeipcig|Lajpcig|لايبزيغ;51.34;12.371;42;83
Pingliang;;;Bing-liong|Binh Luong|P'ing-liang-hsien|Пинлян;35.539;106.686;34;73
Huangpu;;;;31.238;121.478;34;73
Kalininskiy;Калининский;;Kalininskij;59.997;30.39;143;103
Duisburg;Дуйсбург;;DUI|Disburga|Duisboerj|دويسبورغ;51.432;6.765;42;83
Āsansol;;;Asanol|Asansol|Асансол;23.683;86.983;77;125
Arāk;;;Arak|Arak - sawh|Arok|ساوه|Арак;34.095;49.698;79;127
Maipú;;;Maipu;-33.514;-70.765;32;70
Homyel';Гомель;;GME|Gomel|Gomel'|غوميل;52.434;30.975;24;53
Aktobe;Актобе;;Актюбинск|Актөбе|Актөбә|Актөбө|AKX|Aktioube|Aktiube|Aktiubinsk|Aktjubinsk|أكتوبي;50.28;57.207;92;142
Kota Kinabalu;Кота-Кинабалу;;BKI|Jesselton|KK|كوتا كينابالو;5.975;116.072;117;180
Talatona;;;;-8.918;13.186;4;4
Kampung Larkin Lama;;;Larkin;1.502;103.744;117;179
Kota Damansara;;;;3.155;101.58;117;179
Jalalpur Pirwala;;;Dzalalpur Pirwala|Jalalpur;29.505;71.222;133;196
Mangaluru;;;مانغلور|Мангалуру;12.917;74.856;77;125
Zhucheng;;;;35.995;119.397;34;73
Santa Marta;;;سانتا مارتا|Санта Марта;11.239;-74.194;35;76
Matsudo;;;ماتسودو|Матсудо;35.78;139.901;84;132
Hāthazāri;;;Hathazari;22.505;91.813;11;27
Lapu-Lapu City;;;;10.31;123.949;132;195
Karagandy;Караганда;;Карганда|Қарағанди|Қарағанды|KGF|Karaganda|Karagandi|Karganda|Qaraganda|Qaragandi|قراغندا;49.802;73.102;92;144
Loudi;;;Лоуди;27.734;111.994;34;73
Liverpool;Ливерпуль;;ليفربول;53.411;-2.978;58;101
Ichikawa;;;ايشيكاوا;35.734;139.906;84;132
Bāndarban;;;Bandarban|Bardarban|Бандарбан;22.195;92.219;11;27
Sha Tin;;;;22.383;114.183;69;113
Dera Ghazi Khan;;;DEA|Dera Gazi Chanas|Dera Gazi Hano|Дера Гази Хан;30.046;70.64;133;196
Higashiosaka;;;;34.667;135.583;84;132
Pindi Bhattian;;;Pindi Battian|Pindi Bhatian;31.898;73.273;133;196
Cheboksary;Чебоксары;;تشيبوكساري;56.132;47.246;143;103
Pohang;;;;36.029;129.365;90;138
Shanwei;;;Шаньвэй;22.782;115.347;34;73
Montería;;;مونتيريا|Монтерия;8.751;-75.878;35;76
Ruiru;;;Руиру;-1.147;36.961;85;133
Valledupar;;;توربو|Валедупар;10.465;-73.253;35;76
Belagavi;;;Белгаан;15.852;74.504;77;125
Ajman;Аджман;اجمان;Acman|Adschman|Adzhman;25.402;55.479;0;0
Jianshui;;;;24.277;101.224;34;73
Sancaktepe;;;;41.002;29.232;166;252
Port Sudan;;بور سودان;Bar'uut|Bur Sudan|Burt Sudan|Порт Судан;19.617;37.216;146;232
Toluca;;;تولوكا|Толука;19.288;-99.653;116;169
Ciudad López Mateos;;;Сьюдад-Лопес-Матеус;19.558;-99.257;116;169
Al Khuşūş;;;Al Khusus|El-Khusus;30.153;31.315;49;90
Jeju City;;;جيجو|Шахри Чеджу;33.51;126.522;90;138
Gdańsk;Гданьск;;غدانسك;54.352;18.649;134;197
Miami;Майами;;مايامى;25.774;-80.194;172;260
Omaha;;;أوماها|Омаха;41.256;-95.94;172;259
Nishinomiya;;;Нисиномия;34.716;135.332;84;132
Masina;;;;-4.384;15.391;27;65
Sahāranpur;;;;29.968;77.545;77;125
Vellore;;;Веллор;12.918;79.133;77;125
Kurashiki;;;Курашики;34.583;133.767;84;132
Campos dos Goytacazes;;;Кампус-дус-Гойтаказис;-21.752;-41.33;20;44
Angeles City;;;;15.15;120.583;132;195
Bhātpāra;;;;22.866;88.401;77;125
Jijiga;;;Джиджига;9.35;42.8;53;96
Tula;Тула;;تولا;54.196;37.618;143;103
Najaf;Наджаф;النجف;Al Najaf al Ashraf|An Najaf|An Najaf al Ashraf;32.026;44.346;78;126
Raleigh;;;رالي|Рали;35.772;-78.639;172;260
Imus;;;اموس|Имус;14.43;120.937;132;195
Xichang;;;Сичан;27.896;102.263;34;73
Malegaon;;;Малегаон;20.55;74.535;77;125
São José do Rio Preto;;;Сао Жозе до Рио Прето;-20.82;-49.379;20;44
Karabağlar;;;;38.382;27.132;166;252
Okene;;;Okeni;7.551;6.236;122;185
Uijeongbu-si;;;;37.742;127.047;90;138
Bristol;Бристоль;;بريستول;51.455;-2.597;58;101
East London;;;إيست لندن|Ист-Лондон;-33.015;27.912;179;275
Chéngguān Qū;;;;29.638;91.044;34;73
Yazd;;;AZD|Dakbayan sa Yazd|Giaznt|يزد|Язд;31.897;54.367;79;127
Hargeysa;Харгейса;;HGA|Hargeisa|Hargesa|هرجيسة;9.56;44.065;153;239
Ōita;;;Оита;33.233;131.6;84;132
Jincheng;;;Цзиньчэн;35.502;112.833;34;73
Taoyuan;;;Таоюань;24.994;121.297;168;254
Eldoret;;;الدورت|Елдорет;0.52;35.27;85;133
Kansas City;;;كانساس سيتي|Канзас Сити;39.1;-94.579;172;259
Yan’an;;;يانان|Яньань;36.599;109.492;34;73
Kaliningrad;Калининград;;كالينينغراد;54.706;20.511;143;211
Skopje;Скопье;;إسكوبية;41.996;21.431;106;160
Kupang;;;KOE|Koepang|Kota Kupang|Купанг;-10.171;123.607;74;119
Vereeniging;;;فيرينجنغ|Веренигинг;-26.673;27.926;179;275
The Hague;Гаага;;لاهاي;52.077;4.299;124;187
Long Beach;;;لونغ بيتش|Лонг Бич;33.767;-118.189;172;265
Gaya;;;;24.797;85.004;77;125
Iloilo;;;Илоило;10.697;122.564;132;195
Shouguang;;;Шоугуан;36.88;118.737;34;73
Jingdezhen;;;Цзиндэчжэнь;29.295;117.208;34;73
Murcia;;;مرسية|Мурсия;37.987;-1.13;52;93
Mesa;;;ميسا|Меса;33.422;-111.823;172;264
Halifax;;;هاليفاكس|Халифакс;44.643;-63.577;26;58
Morogoro;;;موروغورو|Морогоро;-6.821;37.661;169;255
Marikina City;;;;14.648;121.113;132;195
Kenitra;;القنيطرة;Al Qunaytirah|Al-Kunajtira|Кенитра;34.261;-6.58;102;156
Seeb;;السيب;Al-Sib|As Seeb al Jadidah|As Sib|Сиб;23.67;58.189;128;191
Jiaojiang;;;;28.698;121.473;34;73
Cilegon;;;Chilegon|Tjilegon;-6.014;106.054;74;118
Mykolayiv;Николаев;;;46.976;31.993;170;256
Fukuyama;;;Фукуяма;34.483;133.367;84;132
Staten Island;;;;40.562;-74.14;172;260
Nanping;;;Наньпин;26.645;118.174;34;73
Pereira;;;بيريرا|Перейра;4.814;-75.695;35;76
Ciudad Apodaca;;;Аподака;25.781;-100.189;116;171
São João de Meriti;;;Сао Жоао де Мерити;-22.804;-43.372;20;44
Ambattur;;;;13.098;80.162;77;125
Belford Roxo;;;Белфорд Рошо;-22.764;-43.399;20;44
Kanazawa;;;Канадзава;36.6;136.617;84;132
Gonder;;;Гондэр;12.6;37.467;53;96
Mandaluyong City;;;ماندالويونغ|Мандалуйонг;14.583;121.041;132;195
Mixco;;;Мишко;14.631;-90.607;66;110
Longshan;;;Ляоюань;42.885;125.137;34;73
Ikare;;;Ikare-Akoko;7.526;5.753;122;185
Nova Vida;;;;-8.906;13.222;4;4
Vũng Tàu;;;Вунгтау;10.346;107.084;176;122
Maracay;;;ماراكاي|Маракай;10.25;-67.595;175;273
Tamale;;;Тамале;9.401;-0.839;61;105
Heyuan;;;Хэюань;23.733;114.683;34;73
Dĩ An;;;;10.907;106.769;176;122
Kira;;;;0.4;32.633;171;258
Esna;;إسنا;Asna|Ehsna|Эсна;25.293;32.554;49;90
Joinville;;;Жоинвиле;-26.304;-48.846;20;44
Huangshan;;;Хуаншань;29.711;118.312;34;73
Ḩamāh;;حماة;Chama|Epiphaneia|Epiphania|Гама;35.132;36.758;157;243
Jalgaon;;;Джалгаон;21.003;75.566;77;125
Kurnool;;;كرنول|Карнул;15.829;78.036;77;125
Yola;;;Jola|YOL|يولا|Йола;9.208;12.481;122;185
Rạch Giá;;;راتش جيا|Рач Жа;10.012;105.081;176;122
Amagasaki;;;;34.717;135.417;84;132
Manado;;;Kota Manado|Kutha Manado|MDC|مانادو|Манадо;1.482;124.849;74;119
Santo Domingo de los Colorados;;;سانتو دومينغو دي لوس كولورادوس|Санто-Доминго-де-лос-Колорадос;-0.254;-79.176;47;88
Ţarţūs;;ترطوس;Antaradus|Antiarados|Tartous|Тартус;34.889;35.887;157;243
Mek'ele;;;Мекеле;13.497;39.475;53;96
Nazrēt;;;;8.55;39.267;53;96
Colorado Springs;;;كولورادو سبرينغس|Колорадо Спрингс;38.834;-104.821;172;266
Niterói;;;Нитерой;-22.883;-43.104;20;44
Huancayo;;;وانكاشو|Уанкайо;-12.069;-75.21;130;193
Al Hillah;;الحلة;Al Hilla|Al'-Khilla|Аль-Хилла;32.464;44.42;78;126
Mbandaka;;;مباندكا|Мбандака;0.049;18.26;27;65
Malanje;;;مالانجه|Маланже;-9.54;16.341;4;4
Namp’o;;;نامبو|Нампхо;38.737;125.408;89;137
Ciudad General Escobedo;;;;25.797;-100.318;116;171
Bacolod City;;;;10.667;122.95;132;195
Virginia Beach;;;فرجينيا بيتش|Виргиния-Бич;36.853;-75.978;172;260
Wafangdian;;;;39.618;122.008;34;73
Mansilingan;;;;10.631;122.979;132;195
Kahama;;;كاهاما|Кахама;-3.833;32.6;169;255
Hsinchu;;;سين شو|Синьчжу;24.804;120.969;168;254
Katsushika;;;;35.733;139.85;84;132
Rāmgundam;;;;18.801;79.452;77;125
Batman;;;BAL|Batman i Tyrkia|باتمان|Батман;37.887;41.132;166;252
Yongji;;;;34.866;110.44;34;73
Lishui;;;ليشوي|Лишуй;28.46;119.91;34;73
Udaipur;;;Удайпур;24.586;73.713;77;125
Warder;;;;6.974;45.341;53;96
Wenshan City;;;;23.363;104.25;34;73
Eslamshahr;;;Eslamchahr|Eslamsaher|Eslamschahr|اسلامشهر|Исламшехр;35.552;51.235;79;127
Juba;;;جوبا|Джуба;4.852;31.582;155;241
Muratpaşa;;;Muratpasa;36.892;30.765;166;252
Bắc Giang;;;Вилояти Бак Гианг;21.273;106.195;176;247
Şanlıurfa;Шанлыурфа;;Antiocheia|Edesa|Edesija|شانلي أورفة;37.167;38.794;166;252
Chengde;;;Ченгде;40.952;117.959;34;73
Kursk;Курск;;كورسك;51.727;36.185;143;103
Maheshtala;;;;22.509;88.253;77;125
Nam Định;;;نام ديه|Нам Динь;20.434;106.177;176;247
Constantine;Константина;قسنطينة;CZL|Cirta|Constantina;36.365;6.615;46;87
Patiāla;;;Патьяла;30.336;76.392;77;125
Boksburg;;;Боксбург;-26.212;28.26;179;275
Basuo;;;;19.103;108.666;34;73
Ensenada;;;إنسينادا|Енсенада;31.871;-116.601;116;174
Elazığ;;;EZS|Ehlazyg|Ehljazyg|الاضغ|Елазуг;38.674;39.223;166;252
Jundiaí;;;جوندياي|Жундиаи;-23.186;-46.884;20;44
Xochimilco;;;;19.255;-99.104;116;169
Shyamnagar;;;;22.833;88.367;77;125
Dasmariñas;;;Дасмариньяс;14.329;120.937;132;195
Zhangjiajie;;;زانغجياجي|Чжанцзяцзе;29.129;110.478;34;73
Mataram;;;AMI|Kota Mataram|Kutha Mataram|ماتارام|Матарам;-8.583;116.117;74;119
Korhogo;;;كوروغو;9.458;-5.63;31;69
Fujisawa;;;فوجيساوا|Фудзисава;35.349;139.477;84;132
Bissau;;;بساؤ|Бисау;11.864;-15.598;67;111
Sandakan;;;Elopura|SDK|Samdakan|سانداكان|Сандакан;5.84;118.118;117;180
Mawlamyine;;;مولمين|Моламьин;16.491;97.628;108;162
Laval;;;لافال|Лавал;45.57;-73.692;26;56
Palma;;;ميورقة|Пальма;39.569;2.65;52;93
Sunch’ŏn;;;;39.432;125.933;89;137
Sultangazi;;;;41.107;28.868;166;252
Uyo;;;QUO|Ujo|أويو|Уйо;5.051;7.934;122;185
Bei’an;;;;48.267;126.6;34;73
Davangere;;;;14.467;75.927;77;125
Ado-Ekiti;;;Ado|EKK|أدو إكيتي;7.623;5.221;122;185
Manizales;;;مانيزاليس|Манисалес;5.067;-75.507;35;76
Masan;;;;35.127;126.831;90;138
Buôn Ma Thuột;;;بوون ما توت|Буон Ма Тхуот;12.667;108.038;176;122
Ananindeua;;;Ананиндеуа;-1.366;-48.372;20;38
Stavropol;Ставрополь;;ستافروبول;45.034;41.964;143;103
Shuozhou;;;;39.316;112.422;34;73
Kashiwa;;;كاشيوا|Кашива;35.862;139.977;84;132
Ogbomoso;;;Ogbomocho|Ogbomosho;8.134;4.24;122;185
Tel Aviv;Тель-Авив;;تل أبيب;32.081;34.781;76;124
Goma;;;غوما|Гома;-1.674;29.228;27;64
Buenaventura;;;;3.583;-77.0;35;76
Welkom;;;Велком;-27.977;26.735;179;275
Sham Shui Po;;;;22.33;114.159;69;113
Machida;;;ماتشيدا|Мачида;35.54;139.451;84;132
Venustiano Carranza;;;;19.444;-99.105;116;169
Zagazig;;الزقازيق;As Zaqaziq|Az Zagazig|Az Zaqaziq|Эз-Заказик;30.588;31.502;49;90
Vinnytsya;Винница;;فينيتسا;49.232;28.469;170;256
Ismailia;;الإسماعيلية;Al Ismaʻiliya|Al Ismaʻiliyah|Al-Isma'iliyah|Исмаилия;30.604;32.272;49;90
Ningde;;;;26.662;119.523;34;73
Akola;;;Акола;20.71;76.998;77;125
Kima Kieza;;;;-8.834;13.295;4;4
Cusco;;;قوسقو|Куско;-13.532;-71.967;130;193
Jiuquan;;;Жючуань;39.743;98.517;34;73
Veracruz;;;Веракруз;19.181;-96.143;116;169
East Jerusalem;Восточный Иерусалим;القدس الشرقية;Aust-Jerusalem|Baitulmuqaddis Timur|Dogu Kudues;31.783;35.234;136;200
Bryansk;Брянск;;بريانسك;53.271;34.321;143;103
Maltepe;;;;40.936;29.155;166;252
Sumgayit;Сумгаит;;Sumgait|Sumgajyt|سومغايت;40.59;49.669;8;24
Tando Bago;;;;24.789;68.965;133;196
Kuala Terengganu;;;Bandar Kuala Terengganu|Kuala Terenganu|كوالا ترنغانو|Куала Теренггану;5.33;103.141;117;179
Toyota;;;تويوتا|Тойота;35.083;137.15;84;132
Matadi;;;ماتادي|Матади;-5.839;13.463;27;65
Al Kharj;;الخرج;AKH|Al Khardj|Эль-Хардж;24.155;47.335;145;231
Wong Tai Sin;;;;22.35;114.183;69;113
Minna;;;MXJ|منا|Минна;9.615;6.548;122;185
Mandaluyong;;;;14.578;121.035;132;195
Xalapa de Enríquez;;;خالابا دي انريكيز|Халапа-де-Энрикес;19.531;-96.916;116;169
Rajpur Sonarpur;;;;22.438;88.432;77;125
Bratislava;Братислава;;براتسلاوا;48.148;17.107;150;236
Taman Petaling;;;;3.199;101.65;117;179
Shinagawa;;;;33.636;133.006;84;132
Al Ḩasakah;;الحسكة;Al Hasakah|Al-Chasaka|Al-Hasaka|Эль-Хасака;36.502;40.748;157;243
Luxor;Луксор;الأقصر;Al Uqsur|El Aqsur|El Kusur;25.699;32.642;49;90
London;;;لندن|Лондон;42.983;-81.233;26;56
Awasa;;;Авасе;7.062;38.476;53;96
Chimoio;;;تشيموايو|Чимойо;-19.116;33.483;118;181
Tando Allahyar;;;Tando Alahyar;25.46;68.717;133;196
Daloa;;;دالوا|Далоа;6.877;-6.45;31;69
Dingxi;;;;35.571;104.623;34;73
Bamenda;;;بامندا|Баменда;5.96;10.146;33;72
Tver;Тверь;;تفير;56.858;35.901;143;103
Thái Nguyên;;;تاي نجوين|Тхай Нгуен;21.594;105.848;176;247
Boa Vista;;;بوا فيستا|Боа-Виста;2.82;-60.673;20;49
Rio Branco;;;ريو برانكو|Рио Бранко;-9.975;-67.81;20;47
Oakland;;;أوكلاند|Окланд;37.804;-122.271;172;265
Christchurch;;;كرايستشرش|Крайстчърч;-43.533;172.633;127;190
Korba;;;Корба;22.346;82.696;77;125
Takamatsu;;;تاكاماتسو|Такаматсу;34.333;134.05;84;132
Kowloon City;;;;22.33;114.192;69;113
Santos;;;سانتوس|Сантос;-23.961;-46.334;20;44
Tirana;Тирана;;TIA|Terana|Theranda|تىرانا;41.327;19.819;2;2
Mauá;;;Мауа;-23.668;-46.461;20;44
San Juan;;;سان خوآن|Сан Хуан;18.466;-66.106;135;198
Alor Setar;;;AOR|AS|ألور ستار|Алор Стар;6.121;100.36;117;179
Tongchuan;;;;34.899;108.951;34;73
Pasay;;;;14.537;121.001;132;195
Nuevo Laredo;;;نوئوو لاردو|Нуево Ларедо;27.476;-99.516;116;172
Toyama;;;Тояма;36.7;137.217;84;132
Tétouan;;تطوان;TTU|Tehtuan|Tetouan|Тетуан;35.578;-5.368;102;156
Zürich;Цюрих;;زوريخ;47.367;8.55;30;68
Beylikdüzü;;;Beylikduzu;40.982;28.64;166;252
Việt Trì;;;فيت تري|Вьет Три;21.323;105.402;176;247
Azcapotzalco;;;;19.487;-99.186;116;169
Tampa;;;تامبا|Тампа;27.948;-82.458;172;260
Montes Claros;;;Монтес Кларос;-16.735;-43.862;20;44
Bunamwaya;;;;0.253;32.557;171;258
Magnitogorsk;Магнитогорск;;مغنيتاغورسك;53.398;59.007;143;208
Tulsa;;;Тълса;36.154;-95.993;172;259
Jhānsi;;;;25.459;78.58;77;125
Tseung Kwan O;;;;22.328;114.25;69;113
Ciudad Bolívar;;;سيوداد بوليفار|Сиудад Боливар;8.124;-63.547;175;273
Kampung Kangkar Teberau;;;Kangkai Tebrau|Kangkar Teberau;1.532;103.755;117;179
Koumassi;;;;5.297;-3.968;31;69
San Nicolás de los Garza;;;Сан Николас де лос Гарза;25.742;-100.302;116;171
Guyuan;;;Гуюань;36.007;106.281;34;73
Wandsbek;;;Вандсбек;53.583;10.083;42;83
Minneapolis;Миннеаполис;;مينيابولس;44.98;-93.264;172;259
Jayapura;;;DJJ|Djajapoera|Djajapura|Джаяпура;-2.534;140.718;74;120
Thoothukudi;;;Тутукуди;8.767;78.134;77;125
Ardabīl;;;ADU|Ardabel|Ardabil|اردبيل|Ардабел;38.25;48.293;79;127
Ballari;;;Беллари;15.142;76.924;77;125
Chaoyang;;;Чаоян;41.57;120.459;34;73
Gaza;Газа;غزة;Azzah|Dakbayan sa Gaza|GZA;31.502;34.467;136;199
Maringá;;;Маринга;-23.425;-51.939;20;44
Yokosuka;;;يوكوسوكا|Ёкосука;35.284;139.667;84;132
Kom Ombo;;;Kawm Ombo|Kawm Umbu|Ком-Омбо;24.477;32.946;49;90
Saltivka;;;;50.022;36.349;170;256
Nagasaki;;;ناجازاكي|Нагасаки;32.75;129.883;84;132
Gujangbagh;;;ختن|Хотан;37.109;79.934;34;74
Tonalá;;;Тонала;20.623;-103.242;116;169
Panama City;;;Панама;8.994;-79.52;129;192
Piracicaba;;;Пирасикаба;-22.725;-47.649;20;44
Uvira;;;Увира;-3.395;29.138;27;64
Hirakata;;;;34.814;135.649;84;132
Ivanovo;Иваново;;إيفانوفو;57.0;40.973;143;103
Cumaná;;;كومانا|Кумана;10.464;-64.179;175;273
Newcastle;;;;-27.758;29.932;179;275
Gumi;;;Куми;36.114;128.336;90;138
Jixi;;;جيشي|Цзиси;45.293;130.962;34;73
Kuching;;;KCH|Kucingas|كوتشينغ|Кучинг;1.55;110.333;117;180
Gifu;;;Гифу;35.423;136.76;84;132
Caruaru;;;Каруару;-8.283;-35.976;20;36
Tongling;;;;30.95;117.783;34;73
Tarlac City;;;;15.48;120.598;132;195
Toyonaka;;;;34.782;135.469;84;132
Kassala;;كسل;Cassala|KSL|Kasala|Кассала;15.451;36.4;146;232
Miyazaki;;;Миядзаки;31.917;131.417;84;132
Lekki;;;Lekki Peninsula;6.446;3.477;122;185
Antofagasta;;;أنتوفاغاستا|Антофагаста;-23.651;-70.398;32;70
Wah Cantt;;;Wah|Wah Cantonment;33.771;72.751;133;196
Bhāgalpur;;;;25.244;86.972;77;125
Agartala;;;Агартала;23.836;91.279;77;125
Dayrah;;ديرة;Daira|Dairah;25.271;55.302;0;0
West Jerusalem;;;Западный Иерусалим;31.782;35.22;76;124
Bida;;;Бида;9.08;6.01;122;185
Bunia;;;بونيا|Буниа;1.559;30.252;27;64
Antakya;;;Antak'ja|Antakija|Antakiya|أنطاكية|Антакья;36.207;36.157;166;252
Quận Mười;;;;10.768;106.666;176;122
Sunshine Coast;;;ساحل الشمس|Сохили Офтоб;-26.657;153.08;7;21
Kisumu;;;كيزيمو|Кисуму;-0.102;34.762;85;133
Luhansk;Луганск;;لوهانسك;48.568;39.306;170;256
Bengkulu;;;BKS|Bangkahulu|Bengkoeloe|بنجكولو|Бенгкулу;-3.8;102.266;74;118
Barinas;;;بارينا|Баринас;8.621;-70.231;175;273
Wichita;;;ويتشيتا|Вичита;37.692;-97.338;172;259
Al Hoceïma;;الحسيمة;AHU|Al Hoceima|Al Huceima;35.252;-3.937;102;156
Szczecin;;;شتتين|Шчечин;53.429;14.553;134;197
Delmas;;;;18.545;-72.3;72;116
Vila Velha;;;Вила Веля;-20.33;-40.292;20;44
Bologna;Болонья;;بولونيا;44.494;11.339;81;129
Sejong;;;سيجونغ|Сежон;36.592;127.292;90;138
Cazenga;;;Казенга;-8.838;13.284;4;4
Samsun;Самсун;;Amisos|Amisus|Djanik|سامسون;41.28;36.336;166;252
Tallinn;Таллин;;تاللىن;59.437;24.754;48;89
Tanga;;;تنجا|Танга;-5.069;39.099;169;255
El Obeid;;الأبي;Al Obayyid|Al Ubayd|Al Ubayyid|Ел Обеид;13.184;30.217;146;232
Diadema;;;Диадема;-23.686;-46.623;20;44
Lobito;;;وبيتو|Лобито;-12.364;13.536;4;4
Saurimo;;;سأوريمو|Сауримо;-9.661;20.392;4;4
Bello;;;Бельо;6.337;-75.558;35;76
Pasto;;;باستو|Пасто;1.215;-77.278;35;76
Gaomi;;;;36.383;119.753;34;73
Santa Fe;;;سانتا فيه|Санта Фе;-31.649;-60.709;5;6
San-Pédro;;;سان بيدرو|Сан-Педро;4.749;-6.636;31;69
Makurdi;;;MDI|Makurdu|ماكوردي|Макурди;7.734;8.521;122;185
Palu;;;Kabupaten Poso|Kota Palu|PLW|Пал;-0.908;119.871;74;119
Takoradi;;;;4.898;-1.76;61;105
Samut Prakan;;;سامت براكان|Самутпракан;13.598;100.597;161;247
Arlington;;;أرلينغتون|Арлингтон;32.736;-97.108;172;259
Khamis Mushait;;خميس مشيط;Chamis Musaitas|Chamis Muschait|Chamis Muszajt|Хамис Мушаит;18.3;42.733;145;231
Ambato;;;أمباتو|Амбато;-1.249;-78.617;47;88
Carapicuíba;;;;-23.523;-46.835;20;44
Petrolina;;;Петролина;-9.399;-40.501;20;36
Ojo de Agua;;;;19.68;-99.01;116;169
Windhoek;;;ويندهوك|Виндхук;-22.559;17.083;119;182
Abomey-Calavi;;;Абомей-Калави;6.449;2.356;17;33
Bochum;;;بوخم|Бохум;51.482;7.216;42;83
Suita;;;Суита;34.761;135.516;84;132
Benito Juárez;;;;19.373;-99.156;116;169
Sector 3;;;;44.423;26.169;141;206
Chak Jhumra;;;Chak Jumra|Jhumra;31.568;73.183;133;196
Kahramanmaraş;;;Caesarea Germanicia|Germanicea Marqasi|Gurgum|قهرمان مراش|Кахраманмараш;37.585;36.926;166;252
Chongzuo;;;;22.382;107.368;34;73
Grajaú;;;;-23.77;-46.671;20;44
Okazaki;;;أوكازاكي|Оказаки;34.95;137.167;84;132
Xico;;;;19.27;-98.951;116;169
Iztacalco;;;;19.395;-99.098;116;169
Kākināda;;;Какинада;16.96;82.238;77;125
Betim;;;Бетим;-19.968;-44.198;20;44
Las Palmas de Gran Canaria;;;Лас Палмас де Гран Канариа;28.102;-15.416;52;94
Cotabato;;;كوتابايتو|Котабато;7.224;124.246;132;195
Bawshar;;بوشر;Baushar;23.578;58.4;128;191
Latur;;;لاتر|Латур;18.397;76.568;77;125
Tanzhou;;;;22.255;113.467;34;73
Wellington;Веллингтон;;ويلينجتون;-41.287;174.776;127;190
Mazatlán;;;ماساتلان|Мазатлан;23.222;-106.419;116;175
Caxias do Sul;;;Кашиас до Сул;-29.168;-51.179;20;44
Nizhny Tagil;Нижний Тагил;;;57.919;59.965;143;208
Irapuato;;;ايرابواتو|Ирапуато;20.671;-101.356;116;169
Ichinomiya;;;إيتشينوميا|Ичиномия;35.3;136.8;84;132
Aswān;;أسوان;ASW|Assouan|Assuan|Асуан;24.091;32.899;49;90
Brno;Брно;;برنو;49.195;16.608;41;82
Bauru;;;Бауру;-22.315;-49.061;20;44
Iaşi;;;ياش|Ясси;47.167;27.6;141;206
Krugersdorp;;;Крюгерсдорп;-26.086;27.775;179;275
Pānihāti;;;;22.691;88.374;77;125
Shibganj;;;Shibgandzh|Sibganj|Шибгандж;25.001;89.323;11;27
Iquitos;;;إكيتوس|Икитос;-3.748;-73.253;130;193
Toyohashi;;;Тойохаши;34.767;137.383;84;132
Hechuan;;;;29.992;106.265;34;73
Pétionville;;;;18.512;-72.285;72;116
Utrecht;Утрехт;;أوترخت;52.091;5.122;124;187
Rajamahendravaram;;;Раджамандри;17.005;81.778;77;125
Yogyakarta;Джокьякарта;;DI Yogyakarta|DIY|Daerah Istimewa Yogyakarta|يوجياكرتا;-7.801;110.365;74;118
Dhule;;;دوله|Дхуле;20.901;74.777;77;125
Minato;;;;34.215;135.15;84;132
Puchong;;;Puchong New Village;3.0;101.617;117;179
Ondo;;;Ондо;7.093;4.835;122;185
Rohtak;;;روهتاك|Рохтак;28.894;76.589;77;125
Bhawana;;;Banava|Bawana|Bchavana|بهاونا|Бхавана;31.569;72.649;133;196
Rustenburg;;;روستنبرغ|Рустенбург;-25.668;27.242;179;275
Bakersfield;;;بيكرسفيلد|Бейкерсфилд;35.373;-119.019;172;265
Xuanhua;;;;40.612;115.065;34;73
Emalahleni;;;Эмалахлени;-25.871;29.233;179;275
Bafoussam;;;بافؤسام|Бафуссам;5.478;10.418;33;72
Thủ Dầu Một;;;تو دائو موت|Тху Дау Мот;10.98;106.652;176;122
Takasaki;;;تاكاساكي|Такасаки;36.333;139.017;84;132
Seremban;;;Cirampan|Fu-yung-su|Serehmban|سرمبان|Серембан;2.73;101.938;117;179
Miguel Hidalgo;;;;19.434;-99.2;116;169
Nagano;;;Нагано;36.65;138.183;84;132
Tawau;;;TWU|Tavau|Tawao|تاواو|Тавау;4.245;117.891;117;180
Cardiff;Кардифф;;كارديف;51.48;-3.18;58;101
Dachang;;;;31.309;121.415;34;73
Đống Đa;;;;21.013;105.825;176;247
Chitungwiza;;;Читунгвиза;-18.013;31.076;181;277
Fenghuang;;;Фенхуань;27.936;109.6;34;73
Umuahia;;;Umuahia-Ibeku|Umuakhia|أوموأهيا|Умуахиа;5.525;7.495;122;185
Puerto La Cruz;;;بويرتو لا كروز|Пуэрто Ла Круз;10.214;-64.633;175;273
Uşak;;;Flaviopolis|Ouchak|Ousak|أوشاك|Ушак;38.674;29.406;166;252
Bharatpur;;;Бхаратпур;27.68;84.436;126;189
Itaquaquecetuba;;;;-23.486;-46.348;20;44
Natore;;;Nator|Натор;24.411;88.987;11;27
6th of October City;;;Madinat Sittah Uktubar;29.817;31.05;49;90
Leicester;Лестер;;لايستر;52.639;-1.132;58;101
Desna;;;Деснянський Район;50.522;30.682;170;256
Sector 6;;;;44.436;26.016;141;206
Canberra;Канберра;;كانبرا;-35.283;149.128;7;20
Avellaneda;;;أفيانيدا|Авельянеда;-34.66;-58.367;5;5
Nara-shi;;;نارا|Нара;34.685;135.805;84;132
Florence;Флоренция;;فلورانس;43.779;11.246;81;129
Ahilyanagar;;;أحمد نجر;19.095;74.738;77;125
Kollam;;;Коллам;8.881;76.585;77;125
Huanggang;;;Хуанганг;30.451;114.87;34;73
Olinda;;;Олинда;-8.009;-34.855;20;36
Bradford;Брадфорд;;برادفورد;53.794;-1.752;58;101
Sukabumi;;;Kota Sukabumi|Kutha Sukabumi|Soekaboemi|Сукабуми;-6.918;106.927;74;118
Bilāspur;;;Биласпура;22.08;82.155;77;125
Malabon;;;;14.673;120.94;132;195
Cleveland;;;كليفلاند|Кливланд;41.499;-81.695;172;260
Iseyin;;;;7.97;3.596;122;185
Etobicoke;;;;43.644;-79.57;26;56
Yenagoa;;;Jenagoa|Yenaqoa|Йенагоа;4.927;6.268;122;185
Gboko;;;;7.323;9.001;122;185
Samba;;;Самба;-8.88;13.196;4;4
Pyeongtaek;;;;36.995;127.089;90;138
Petare;;;Петаре;10.477;-66.808;175;273
Bến Cát;;;;11.15;106.6;176;122
Anqiu;;;;36.434;119.192;34;73
Alanya;Аланья;;Alaia|Alaiye|Alan'ja|ألانيا;36.544;32.0;166;252
Larkana;;;Larkane|Ларкане;27.559;68.212;133;196
Al Qadarif;;القضارف;Al Kadarif|Al-Kadarif|Ел Кадариф;14.035;35.383;146;232
Hrodna;Гродно;;غرودنو;53.676;23.829;24;53
Cibinong;;;Chibinong|Chibinung|Сибинонге;-6.482;106.854;74;118
Nawabshah;;;WNS;26.239;68.404;133;196
New Orleans;;;نيو أورلينز|Ног Орлеан;29.955;-90.075;172;259
Keelung;;;كي لنغ|Цзилун;25.131;121.741;168;254
Malmö;Мальмё;;مالمو;55.606;13.001;147;233
Jizhou;;;;37.551;115.569;34;73
Manukau City;;;;-36.993;174.88;127;190
Maradi;;;MFQ|Maradis|مرادي|Маради;13.5;7.102;121;184
Burewala;;;;30.167;72.65;133;196
Ataşehir;;;;40.983;29.117;166;252
Blumenau;;;بلوميناو|Блуменау;-26.919;-49.066;20;44
Nanqiao;;;;30.916;121.449;34;73
Mingora;;;Min'nkaora|Mingaora|مينجورا|Мингора;34.779;72.363;133;196
Wuppertal;;;فوبرتال|Вупперталь;51.256;7.148;42;83
Ulan-Ude;Улан-Удэ;;أولان أودا;51.826;107.6;143;221
Huocheng;;;;44.053;80.872;34;74
Ijebu Ode;;;Ijebu-Ode;6.819;3.917;122;185
Maseru;;;ماسرو|Масеру;-29.317;27.483;97;151
Bhilwara;;;;25.347;74.641;77;125
Aurora;;;أورورا|Аурора;39.729;-104.832;172;266
Vitebsk;Витебск;;فيتيبسك;55.19;30.205;24;53
Franca;;;فرانكا|Франка;-20.539;-47.401;20;44
Sultanbeyli;;;;40.961;29.271;166;252
Taraz;Тараз;;Тораз|Aulie-Ata|Auliye-Ata|DMB|Dzhambul|Jambul|Talas|تاراز;42.898;71.373;92;144
Yangsan;;;Янсан;35.342;129.034;90;138
Dniprovskyi;;;;50.454;30.601;170;256
San Jose del Monte;;;Сан-Хосе-дель-Монте;14.814;121.045;132;195
Abū al-Kahṣīb;;;;30.443;47.878;78;126
Gwangmyeong;;;;37.477;126.866;90;138
Zanjan;;;JWN|Zandschan|Zandzan|زنجان|Зенджан;36.676;48.496;79;127
Neiva;;;نيفا|Нейва;2.93;-75.28;35;76
Iwaki;;;لواكي|Иваки;37.05;140.883;84;132
Vladimir;Владимир;;فلاديمير;56.139;40.4;143;103
Tete;;;تته|Тете;-16.156;33.587;118;181
Bacoor;;;Бакоор;14.459;120.939;132;195
Wakayama;;;Вакаяма;34.233;135.167;84;132
Brahmapur;;;Брамапур;19.312;84.793;77;125
Fengshan;;;;22.627;120.361;168;254
Fatih;;;;41.023;28.941;166;252
Caucaia;;;;-3.736;-38.653;20;39
Misratah;;مصراتة;Al Misratah|MRA|Madinat Misratah|Мисрата;32.375;15.093;101;155
Cuíto;;;كويتو|Куито;-12.383;16.933;4;4
Benito Juarez;;;;19.398;-99.158;116;169
Kyzylorda;Кызылорда;;Ак-Мечеть|Кзыл-Орда|Кизилорда|Къзълорда|Ak-Mechet|Ak-Mechet'|Fort Perovskij|Fort Perovsky|KZO|Khizilorda|قزل اوردا;44.853;65.509;92;145
Sinjhoro;;;Sinjihoro;26.03;68.809;133;196
Kawagoe;;;كاواغويه|Кавагое;35.909;139.485;84;132
Takatsuki;;;;34.848;135.617;84;132
Muzaffarpur;;;مظفربور|Музаффарпур;26.123;85.391;77;125
Tapachula;;;Тапачула;14.905;-92.259;116;170
Lhoka;;;;29.243;91.772;34;73
Villahermosa;;;فيلاهيرموسا|Вильяхермоса;17.986;-92.939;116;170
Cariacica;;;;-20.264;-40.42;20;44
Setapak;;;;3.207;101.727;117;179
Mahilyow;Могилёв;;موغيليف;53.909;30.34;24;53
Bandar Abbas;;;BND|Bandar Abas|بندر عباس|Бандар-Аббос;27.186;56.281;79;127
Pravyi Bereh;;;Правий Берег;47.115;37.585;170;256
Yunusobod;Юнусабад;;Yunusabad;41.371;69.279;174;272
Ras Al Khaimah;;راس الخيمة;Julfa|Khaimah|RAK City|Рас-аль-Хайма;25.79;55.943;0;0
Cabimas;;;كابيماس|Кабимас;10.399;-71.452;175;273
Kendari;;;KDI|Kendaris|Кендари;-3.978;122.515;74;119
Honolulu;;;هونولولو|Хонолулу;21.307;-157.858;172;268
Anaheim;;;آناهايم|Анахайм;33.835;-117.915;172;265
Tarsus;;;Antiochia ad Cydnum|Tars|Tarsas|تارسوس|Тарсус;36.918;34.893;166;252
Pengze;;;;29.899;116.546;34;73
Bahir Dar;;;بحر دار|Бахир Дар;11.594;37.391;53;96
Punāsa;;;;22.235;76.393;77;125
Al Maḩmūdīyah;;المحمودية;Al Mahmudiya|Al Mahmudiyah|Mahmudie;33.062;44.366;78;126
Diepsloot;;;;-25.933;28.012;179;275
Xilinhot;;;;43.939;116.07;34;73
Praia Grande;;;Прая-Гранди;-24.006;-46.403;20;44
Quelimane;;;كويليمان|Келимане;-17.879;36.888;118;181
Arkhangel’sk;Архангельск;;أرخانجلسك;64.546;40.552;143;103
Muzaffarnagar;;;Музафарнагар;29.471;77.703;77;125
Hulunbuir;;;;49.211;119.756;34;73
Dumai;;;DUM|Doemai|Думай;1.667;101.443;74;118
Shinjuku;;;;35.691;139.709;84;132
Sikasso;;;KSS|Sikasas|Sikaso|سيكاسو|Сикассо;11.318;-5.667;107;161
Sanandaj;;;SDG|Sanandadsch|Sanandadz|سنندج|Сенендедж;35.315;46.999;79;127
Chita;Чита;;تشيتا;52.043;113.492;143;225
San Pedro;;;;14.36;121.047;132;195
Campina Grande;;;Кампина Гранде;-7.231;-35.881;20;39
Alicante;;;Аликанте;38.345;-0.481;52;93
Bimbo;;;بمبو|Бимбо;4.257;18.416;28;66
Kalemyo;;;;23.19;94.064;108;162
Belfast;Белфаст;;بلفاست;54.597;-5.925;58;101
Long Bien;;;;21.033;105.9;176;247
Camagüey;;;كاماغويه|Камагуей;21.381;-77.917;37;78
Daye;;;;30.083;114.95;34;73
Bilbao;;;بلباو|Билбао;43.263;-2.925;52;93
Ambon;;;AMQ|Amboina|آمبن|Амбон;-3.696;128.183;74;120
Brest;Брест;;برست;52.109;23.717;24;53
Chifeng;;;Чифенг;42.268;118.964;34;73
Central Coast;;;;-33.43;151.371;7;20
Corrientes;;;كورينتس|Корриентес;-27.468;-58.834;5;6
Hŭngnam;;;;39.842;127.632;89;137
Avadi;;;Авади;13.115;80.11;77;125
Yunlong;;;;34.253;117.252;34;73
Koshigaya;;;كوشيغايا|Кошигая;35.89;139.789;84;132
Coventry;;;كوفنتري|Ковентры;52.407;-1.512;58;101
Belgorod;Белгород;;بيلغورود;50.603;36.581;143;103
Toamasina;;;توماسينا|Тоамасина;-18.149;49.402;105;159
Logan City;;;لوغان سيتي;-27.639;153.109;7;21
Ōtsu;;;أوتسو|Отсу;35.0;135.867;84;132
Kosti;;ربك;Costi|KST|Кусти;13.163;32.663;146;232
Qitaihe;;;;45.768;130.995;34;73
Doha;Доха;الدوحة;Ad Dawha|Ad Dawhah|Ad Doha;25.285;51.531;139;204
Kadapa;;;;14.48;78.823;77;125
Nakano;;;ناكانو|Накано;35.704;139.669;84;132
Cirebon;;;CBN|Cheribon|Chirebon|سيريبون|Чиребон;-6.706;108.557;74;118
Turmero;;;ترمرو|Турмеро;10.229;-67.474;175;273
Tokorozawa;;;توكوروزاوا|Токорозава;35.799;139.469;84;132
Cabanatuan City;;;;15.486;120.966;132;195
Pizhou;;;;34.311;117.95;34;73
Darnytsya;;;Дарниця;50.416;30.695;170;256
Dire Dawa;;;ديرة داوا|Диредавы;9.593;41.866;53;96
Annaba;;عنابة;AAE|Aanavaen|Anaba|Аннаба;36.9;7.767;46;87
Nice;Ницца;;نيس;43.703;7.266;56;99
Iligan;;;;8.229;124.243;132;195
Soledad;;;;10.918;-74.765;35;76
Temara;;;Kasba Temara;33.929;-6.907;102;156
Shiqi;;;;22.517;113.385;34;73
Paulista;;;Паулиста;-7.941;-34.873;20;36
Obalende;;;;6.447;3.415;122;185
Kukatpally;;;;17.485;78.414;77;125
Laixi;;;;36.859;120.527;34;73
Dihok;;دهوك;Dahuk|Dakhuk|Дахук;36.866;42.988;78;126
Kaluga;Калуга;;كالوغا;54.531;36.27;143;103
Bắc Từ Liêm;;;;21.065;105.747;176;122
Celaya;;;سيلايا|Селая;20.522;-100.814;116;169
Serekunda;;;Jeswang|Sere Kunda|سيريكوندا;13.438;-16.678;62;106
Kafrul;;;;23.788;90.374;11;27
Karşıyaka;;;Cordaleo|Cordelio|Karshyjaka|Каршыяка;38.458;27.114;166;252
Ḩadā’iq al Qubbah;;حدائق القبة;Garden City|Hada'iq al Qubbah|Qubba Garden City;30.088;31.284;49;90
Makiyivka;;;Макеевка;48.048;37.926;170;256
West Raleigh;;;;35.787;-78.664;172;260
Cuernavaca;;;كويرنافاكا|Куернавака;18.926;-99.231;116;169
Markham;;;ماركام|Маркам;43.867;-79.266;26;56
Kaesŏng;;;كايسونغ|Кэсон;37.971;126.554;89;137
Uberaba;;;Убераба;-19.748;-47.932;20;44
Tungi;;;Tangi|Tongi;23.892;90.402;11;27
Krasnogvargeisky;Красногвардейский;;;59.973;30.476;143;103
Randburg;;;راندبورج|Рандбург;-26.094;28.001;179;275
Safi;;آسفي;Asafi|Asfi|SFI|Сафи;32.299;-9.237;102;156
Simferopol;Симферополь;;سيمفربول;44.957;34.111;170;257
Lublin;;;لبلن|Лублин;51.251;22.57;134;197
San José;;;سان جوز|Сан Хосе;9.934;-84.085;36;77
Orlando;;;أورلاندو|Орландо;28.538;-81.379;172;260
Viña del Mar;;;فينيا ديل مار|Виня дел Мар;-33.025;-71.552;32;70
Tieling;;;Телин;42.293;123.841;34;73
Qazvin;;;Dakbayan sa Qazvin|GZW|Gazvin|قزوين|Казвин;36.269;50.004;79;127
Asahikawa;;;أساهيكاوا|Асахикава;43.771;142.365;84;132
Kāmārhāti;;;;22.671;88.375;77;125
Tepic;;;تيبيك|Тепик;21.507;-104.893;116;175
Wŏnju;;;Вонджу;37.351;127.945;90;138
Wad Medani;;ود مدني;DNI|Medani|Vad Madani|Вад Медани;14.401;33.52;146;232
Quận Mười Một;;;;10.764;106.644;176;122
Nukus;Нукус;;Нүкіс|NCU|Noekis|Nokis|Noukous|Nukusas|نوكاث;42.459;59.606;174;271
Konak;;;;38.4;27.1;166;252
Maebashi;;;Маэбаси;36.4;139.083;84;132
Kita;;;;35.753;139.733;84;132
Ciudad Victoria;;;سيوداد فيكتوريا|Сиудад Виктория;23.741;-99.144;116;171
Soledad de Graciano Sánchez;;;;22.189;-100.938;116;169
Kochi;;;Кочин;33.55;133.533;84;132
Bielefeld;;;بيليفيلد|Билефелд;52.033;8.533;42;83
Blida;;البليدة;Al-Bulajda|Bilda|Блида;36.47;2.828;46;87
Kwai Chung;;;;22.368;114.139;69;113
Mandaue City;;;;10.324;123.922;132;195
Ganja;Гянджа;;Abbasabad|Abbasapat|Egisabetʻupol|جنجا;40.682;46.361;8;24
Khorramshahr;;;Al-Muhammarah|Choremsehras|Chorramsahr|الخرمشهر|Корамшар;30.441;48.184;79;127
Bonn;Бонн;;بن;50.734;7.095;42;83
Mathura;;;ماتورا|Матхура;27.503;77.672;77;125
Hechi;;;;24.693;108.084;34;73
Bydgoszcz;;;بيدغوشتش|Быдгощ;53.123;18.008;134;197
Smolensk;Смоленск;;سمولينسك;54.778;32.051;143;103
Oral;Уральск;;Орал|Уралск|Уральськ|Җаек|O'ral|Orala|Oralas|Oural|Oʻral|أورال;51.246;51.426;92;140
São Vicente;;;Сао Висенте;-23.963;-46.392;20;44
Khorramabad;;;KHD|Khur Ramabad|خرم آباد|Хуррамобод;33.488;48.356;79;127
Ribeirão das Neves;;;;-19.767;-44.087;20;44
Soyapango;;;Сояпанго;13.71;-89.14;156;242
Tongshan;;;Сюйчжоу;34.18;117.157;34;73
Guédiawaye;;;;14.774;-17.402;152;238
São José dos Pinhais;;;Сан-Жозе-дус-Пиньяйс;-25.53;-49.208;20;44
Plovdiv;Пловдив;;بلوفديف;42.154;24.75;14;30
Ciudad Obregón;;;Сиудад Обрегон;27.486;-109.941;116;176
Wŏnsan;;;ونسان|Вонсан;39.153;127.444;89;137
Brent;;;Лондонска општина Брент;51.553;-0.302;58;101
Pavlodar;Павлодар;;Паўладар|Kereku|PWQ|Pauladar|Pavlodara|Pavlodaras|بافلودار;52.276;76.969;92;144
Chānda;;;شاندرابور|Чандрапур;19.951;79.295;77;125
Canoas;;;Каноас;-29.918;-51.184;20;44
Kōriyama;;;كورياما|Корияма;37.4;140.383;84;132
Sochi;Сочи;;;43.597;39.725;143;103
Aksaray;;;Aksarai|Aksaraj|Aksarajus|آق سراي|Аксарай;38.373;34.025;166;252
Vijayapura;;;Биджапур;16.824;75.715;77;125
Chipata;;;تشيباتا|Чипата;-13.633;32.65;180;276
Chongjin;;;تشونغجين|Чонжинь;41.796;129.776;89;137
Yanji;;;يانجي|Яньцзи;42.888;129.502;34;73
Roodepoort;;;روديبورت|Рудепурт;-26.163;27.872;179;275
Pucallpa;;;بوكالبا|Пукалпа;-8.379;-74.554;130;193
Mogi das Cruzes;;;;-23.523;-46.188;20;44
Córdoba;;;قرطبة|Кордоба;37.892;-4.773;52;93
Birkenhead;;;Биркенхед;53.393;-3.015;58;101
Nantes;Нант;;نانت;47.217;-1.553;56;99
Ilesa;;;Ilesha;7.628;4.742;122;185
Pekalongan;;;Kota Pekalongan;-6.889;109.675;74;118
Bhatara;;;;23.8;90.45;11;27
Espoo;;;Еспоо;60.205;24.652;54;97
Kikuyu;;;Кикую;-1.246;36.663;85;133
Kluang;;;Keluang;2.03;103.317;117;179
Lincang;;;;23.88;100.095;34;73
Nottingham;;;نوتنغهام|Ноттингем;52.954;-1.15;58;101
Ramiros;;;;-9.063;13.046;4;4
Al ‘Amārah;;العمارة;Al ʻAmarah|Amara|Amarah|Ель-Амара;31.836;47.145;78;126
Volzhsky;Волжский;;;48.786;44.78;143;209
Vaughan;;;فاوجان|Вон;43.836;-79.498;26;56
Xingyi;;;;25.096;104.906;34;73
Guarujá;;;Гуаружа;-23.993;-46.256;20;44
Shivamogga;;;Шимога;13.932;75.568;77;125
Alwar;;;الوار|Алвар;27.562;76.625;77;125
Uíge;;;ويغ|Уиге;-7.609;15.061;4;4
Taubaté;;;Таубате;-23.026;-45.555;20;44
Ixtapaluca;;;;19.316;-98.883;116;169
Osh;Ош;;Өш|O'sh|OSS|Och|Oix|Os|Osa|أوش;40.528;72.799;86;134
Portoviejo;;;بورتوفييخو|Портовьехо;-1.058;-80.451;47;88
Villavicencio;;;فيللافيسينسيو|Вильявисенсио;4.132;-73.626;35;76
Man’gyŏngdae-ri;;;;38.992;125.659;89;137
San Miguelito;;;;9.05;-79.471;129;192
Pelotas;;;Пелотас;-31.77;-52.341;20;44
Shāhjānpur;;;;27.882;79.909;77;125
Lexington;;;ليكسينغتون|Лексингтон;37.989;-84.478;172;260
Tantou;;;;22.751;113.835;34;73
Anápolis;;;Анаполис;-16.327;-48.953;20;44
Kaech’ŏn;;;;39.701;125.893;89;137
Jūnāgadh;;;;21.52;70.46;77;125
Islington;;;Ислингтон;51.536;-0.103;58;101
Holguín;;;هولغوين|Олгин;20.887;-76.263;37;78
Ust-Kamenogorsk;Усть-Каменогорск;;Ост-Каменогорск|Өскемен|OEskemen|Oskemen|Ost-Kamenogorsk|UKK|Ust'-Kamenogorsk|أوست-كامينوغورسك;49.971;82.606;92;144
Tsuen Wan;;;;22.371;114.113;69;113
Zinder;;;Sinder|ZND|Zindehr|زندر|Зиндер;13.807;8.988;121;184
Saransk;Саранск;;سارانسك;54.185;45.172;143;103
Al Diwaniyah;;الديوانية;Ad Diwaniyah|Divanija|Дивания;31.993;44.926;78;126
Varna;Варна;;فارنا;43.219;27.91;14;30
Hafizabad;;;;32.071;73.688;133;196
Marne La Vallée;;;;48.836;2.642;56;99
Palangkaraya;;;Kota Palangka Raya|PKY|Pahandoet|Паланкарая;-2.208;113.917;74;121
Damanhur;;دمنهور;Bandar Damanhur|Damanhour|Даманхур;31.034;30.468;49;90
Chiniot;;;Chaniot|Chinot|Чиниот;31.721;72.978;133;196
Popayán;;;بوبايان|Попаян;2.438;-76.613;35;76
Reading;;;Рединг;51.456;-0.971;58;101
Geita;;;جيتا|Геита;-2.873;32.233;169;255
Constanţa;;;قسطنطة|Константса;44.181;28.634;141;206
New Delhi;Нью-Дели;;دلهي الجديدة;28.621;77.215;77;125
Thessaloníki;Салоники;;سالونيك;40.641;22.935;65;109
Thiès;;;DSS|Thies;14.789;-16.926;152;238
Naha;;;Наха;26.213;127.679;84;132
Riverside;;;ريفرسايد|Риверсайд;33.953;-117.396;172;265
Baicheng;;;Байчен;45.618;122.833;34;73
Chimbote;;;Чимботе;-9.075;-78.594;130;193
Bari;;;باري|Бари;41.121;16.87;81;129
Barueri;;;Баруери;-23.511;-46.876;20;44
Corpus Christi;;;كوربوس كريستي|Корпус Кристи;27.801;-97.396;172;259
Thrissur;;;Тричура;10.517;76.217;77;125
Cherepovets;Череповец;;تشيريبوفيتس;59.133;37.9;143;103
Eloy Alfaro;;;;-2.169;-79.84;47;88
Hamburg-Nord;;;Хамбург-Норд;53.589;9.984;42;83
Al-Kut;;الكوت;Al Koet|Al Kut|Ель-Кут;32.513;45.818;78;126
Muar;;;Bandar Maharani|Muar town|Муар;2.044;102.569;117;179
Şişli;;;Sisli;41.06;28.987;166;252
Várzea Grande;;;;-15.647;-56.133;20;45
Lexington-Fayette;;;;38.05;-84.459;172;260
Maroua;;;مارؤا|Маруа;10.591;14.316;33;72
Kingston upon Hull;;;Кингстон-апон-Халл;53.745;-0.335;58;101
Preston;;;برستون|Престон;53.763;-2.705;58;101
Lianshan;;;;40.764;120.853;34;73
Denizli;Денизли;;DNZ|Dehnizli|Denisli|دنيزلي;37.774;29.087;166;252
Ikeja;;;Ikedzha|إيكيجا|Икеджа;6.597;3.342;122;185
New Cairo;;القاهرة الجديدة;;30.03;31.47;49;90
Al Qāhirah al Jadīdah;;القاهرة الجديدة;Al Qahirah al Jadidah|New Cairo;30.042;31.444;49;90
Vitória;;;فيتوريا|Виториа;-20.319;-40.338;20;44
Palmira;;;;3.539;-76.304;35;76
Vologda;Вологда;;فولوغدا;59.224;39.884;143;103
Iligan City;;;;8.25;124.4;132;195
Catania;;;كاتانيا|Катания;37.492;15.07;81;129
Jardim Angela;;;;-23.716;-46.769;20;44
Nizāmābād;;;;18.672;78.099;77;125
Cincinnati;;;سينسيناتي|Синсинати;39.127;-84.514;172;260
Percut;;;Pertjoet|Pertjut;3.625;98.864;74;118
Coatzacoalcos;;;Коацакоалкос;18.149;-94.445;116;169
Santa Ana;;;سانتا أنا|Санта Ана;33.746;-117.868;172;265
Sariwŏn-si;;;ساريون|Саривон;38.507;125.756;89;137
Botshabelo;;;;-29.267;26.726;179;275
Butuan;;;بوتوان|Бутуан;8.949;125.544;132;195
Shahrīār;;;Ali Shah ʻIwaz|Shahreyar|Shahriar|شهريار|Шахрияр;35.659;51.058;79;127
Qods;;;Karaj|Qal'eh Hasan|Qal'eh-ye Hasan Khan|شهر قدس;35.721;51.109;79;127
Gia Lâm;;;;21.02;105.939;176;247
Kurgan;Курган;;كورغان;55.449;65.343;143;208
Tampico;;;تامبيكو|Тампико;22.285;-97.878;116;171
Akowonjo;;;;6.61;3.31;122;185
Cabuyao;;;;14.273;121.126;132;195
Tabora;;;تابورا|Табора;-5.016;32.827;169;255
Kasugai;;;كاسوغاي|Касугаи;35.248;136.972;84;132
An Nhơn;;;;13.886;109.108;176;122
Alimosho;;;Alimoso;6.607;3.302;122;185
Ciudad Benito Juárez;;;;25.647;-100.091;116;171
Münster;;;مونستر|Минстер;51.962;7.626;42;83
Mannheim;Мангейм;;مانهايم;49.489;8.467;42;83
Karawang;;;Krawang;-6.305;107.32;74;118
Akita;;;أكيتا|Акита;39.717;140.117;84;132
Suzano;;;Сузано;-23.543;-46.311;20;44
Tumkūr;;;;13.341;77.102;77;125
Chinju;;;Чинджу;35.193;128.085;90;138
Parbhani;;;Парбхани;19.269;76.771;77;125
Hisar;;;حصار|Хисар;29.154;75.723;77;125
Iksan;;;Иксан;35.944;126.954;90;138
Fīrozābād;;;;27.151;78.398;77;125
Palmas;;;بالماس|Палмас;-10.167;-48.328;20;43
Vladikavkaz;Владикавказ;;فلاديقوقاز;43.041;44.67;143;103
Port-de-Paix;;;Пор-де-Пе;19.94;-72.83;72;116
Damietta;;دمياط;Damiata|Damieta|Damieti|Дамиета;31.416;31.813;49;90
Posadas;;;Посадас;-27.392;-55.924;5;6
Brakpan;;;;-26.237;28.369;179;275
Stockton;;;ستوكتون|Стоктон;37.958;-121.291;172;265
Yokkaichi;;;يوكايتشي|Ёккаичи;34.967;136.617;84;132
Kulti;;;Култи;23.732;86.844;77;125
Tláhuac;;;;19.287;-99.005;116;169
Sapele;;;;5.894;5.677;122;185
Kashan;;;Cassan|KKS|Kasan|كاشان|Кашан;33.982;51.428;79;127
Kāshān;;;Kachan|Kashan|كاشان;34.002;51.439;79;127
Pittsburgh;;;بيتسبرغ|Питтсбург;40.441;-79.996;172;260
Armenia;;;أرمينيا|Армения;4.537;-75.673;35;76
Santa Catarina;;;;25.673;-100.458;116;171
Sumbawanga;;;سومباوانجا|Сумбаванга;-7.967;31.617;169;255
Orël;Орёл;;أوريول;52.969;36.079;143;103
Akashi;;;أكاشي|Акаши;34.655;135.007;84;132
Hai Bà Trưng;;;;21.013;105.848;176;247
Kurume;;;كورومي|Куруме;33.317;130.517;84;132
Graz;Грац;;غراتس;47.067;15.442;6;16
Saint Paul;;;سانت باول|Сент Пол;44.944;-93.093;172;259
Nghi Sơn;;;;19.327;105.821;176;247
Karnāl;;;Карнал;29.692;76.984;77;125
Changyi;;;;36.854;119.391;34;73
Ciudad del Este;;;سيوداد ديل إسته|Сиудад дел Есте;-25.504;-54.651;138;203
Rosetta;;رشيد;Ar-Rasid|Bolbitine|Er-Rashid|Розета;31.4;30.417;49;90
Barddhamān;;;;23.256;87.857;77;125
Toshima;;;;35.761;139.745;84;132
Kediri;;;DHX|Kota Kediri|كديري|Кедири;-7.817;112.017;74;118
Solwezi;;;سولويزي|Солвези;-12.169;26.389;180;276
Hamburg-Mitte;;;Хамбург-Мите;53.55;10.017;42;83
Augsburg;;;آوغسبورغ|Аугсбург;48.372;10.899;42;83
South Dublin;;;Южный Дублин;53.29;-6.342;75;123
Valladolid;;;بلد الوليد|Вальядолид;41.655;-4.724;52;93
Miri;;;Bandar Miri|MYY|Marabu|ميري|Мири;4.399;113.992;117;180
Xinyi;;;;34.384;118.346;34;73
Mardan;;;Mardanas|مردان|Мардан;34.198;72.05;133;196
Surgut;Сургут;;سورغوت;61.258;73.418;143;208
Swansea;;;سوانزي|Суонси;51.621;-3.943;58;101
San Pablo;;;سان بابلو|Сан-Пабло;14.068;121.326;132;195
Newcastle upon Tyne;;;نيوكاسل أبون تاين|Нюкасъл ъпон Тайн;54.973;-1.614;58;101
Gundupālaiyam;;;;11.941;79.803;77;125
Gatineau;;;غاتينو|Гатино;45.477;-75.702;26;56
Yangshuo;;;Яншо;24.781;110.49;34;73
Biñan;;;;14.343;121.081;132;195
Malir Cantonment;;;;24.943;67.206;133;196
Winejok;;;;9.012;27.571;155;241
Batikent;;;;39.968;32.731;166;252
Mérida;;;ماردة|Мерида;8.579;-71.169;175;273
Linqu;;;;36.516;118.54;34;73
Uruapan;;;Уруапан;19.417;-102.058;116;169
Pātan;;;Лалитпур;27.677;85.314;126;189
Fargʻona;Фергана;;Fergana|Фарғона|Фергона|FEG|Farg'ona|Farghana|Farghona|Fargona|فرغانة;40.384;71.784;174;272
Bahía Blanca;;;باهيا بلانكا|Баия-Бланка;-38.718;-62.265;5;5
Santol;;;;15.162;120.567;132;195
Kaolack;;;KLC|Kaolac|كاولاك|Каолак;14.152;-16.073;152;238
Jember;;;Djember|JBB;-8.172;113.7;74;118
Aomori;;;آوموري|Аомори;40.817;140.733;84;132
Bārāsat;;;;22.722;88.482;77;125
Mulugu;;;;18.191;79.943;77;125
Foz do Iguaçu;;;فوز دو إيغواسو|Фоз до Игуасу;-25.548;-54.588;20;44
Bihār Sharīf;;;;25.201;85.524;77;125
Tegal;;;Kota Tegal|Kutha Tegal|تيغال|Тегал;-6.869;109.14;74;118
Grozny;Грозный;;غروزني;43.312;45.689;143;103
Boma;;;بوما|Бома;-5.851;13.054;27;65
Bāli;;;Бали;22.649;88.341;77;125
Pu'er;;;;22.789;100.975;34;73
Rāmpur;;;;28.81;79.027;77;125
Darbhanga;;;دربنقا|Дарбханга;26.152;85.897;77;125
Panipat;;;Панипата;29.387;76.968;77;125
Mwene;;;;-9.817;22.87;27;64
Białystok;;;بياليستوك|Беласток;53.133;23.164;134;197
Rufisque;;;Rifisk|Riufiska|Riufiskas|روفسك|Рюфиск;14.715;-17.273;152;238
Murmansk;Мурманск;;مورمانسك;68.968;33.099;143;103
Tirupati;;;Тирупати;13.636;79.42;77;125
Southend-on-Sea;;;Саутенд-он-Си;51.538;0.714;58;101
Lincoln;;;لنكن|Линколн;40.8;-96.667;172;259
Phu Quoc;;;Фукуок;10.224;103.972;176;122
Baiyin;;;Байинь;36.547;104.17;34;73
Fukushima;;;Фукусима;37.75;140.467;84;132
Bergen;Берген;;برغن;60.393;5.324;125;188
Greater Noida;;;نويدا الكبرى|Велика Нойда;28.496;77.536;77;125
Noida;;;نوئدا|Ноида;28.58;77.33;77;125
Tambov;Тамбов;;تامبوف;52.736;41.441;143;103
Vigo;;;فيغو|Виго;42.233;-8.723;52;93
Aizawl;;;آئزال|Аиджал;23.729;92.718;77;125
Banjarbaru;;;Bandjarbaru;-3.441;114.837;74;119
Thanh Xuân;;;;20.995;105.8;176;247
Al Hufūf;;الهفوف;Al Hofuf|Al Hufuf|Ehl'-Khufuf|Ель-Хуфуф;25.365;49.588;145;231
Cholula;;;Чолула;19.064;-98.304;116;169
Gandhinagar;;;Гандинагар;23.217;72.683;77;125
Semey;Семей;;Семеј|Семипалатинск|Alash-kala|PLX|Semei|Semej|Semeja|Semejus|سيماي;50.421;80.25;92;144
Cầu Giấy;;;;21.032;105.801;176;247
Dindigul;;;Диндигул;10.369;77.98;77;125
Ponta Grossa;;;Понта Гроса;-25.095;-50.162;20;44
Gaozhou;;;;21.92;110.857;34;73
Kamoke;;;Kamoki;31.975;74.223;133;196
Limeira;;;Лимеира;-22.565;-47.402;20;44
Thanjavur;;;تانجاوور|Тханджавур;10.785;79.139;77;125
Kariega;;;يوتينهاغ|Ютънхах;-33.756;25.401;179;275
Adıyaman;;;ADF|Adiaman|Adijaman|أديامان|Адъяман;37.764;38.276;166;252
Al Mubarraz;;المبرز;;25.408;49.59;145;231
Resistencia;;;ريسيستينسيا|Ресистенсия;-27.464;-58.987;5;6
Morioka;;;موريوكا|Мориока;39.7;141.15;84;132
Atyrau;Атырау;;Атирау|Атърау|Aterau|Atirau|Atirav|Atiraw|Atorau|Aturau|أتيراو;47.105;51.884;92;143
Sector 2;;;;44.453;26.133;141;206
Xiuying;;;;20.001;110.294;34;73
San Cristóbal;;;سان كريستوبال|Сан Кристобал;7.766;-72.236;175;273
Cileungsir;;;Cileungsi|Tjileungsir;-6.395;106.959;74;118
Karīmnagar;;;;18.439;79.129;77;125
Victoria;;;فكتوريا|Виктория;48.436;-123.352;26;55
Anchorage;;;أنكوريج|Анкоридж;61.218;-149.9;172;269
Dewas;;;دواس|Девас;22.966;76.055;77;125
Batna;;باتنة;BLJ|Batina|Батна;35.556;6.174;46;87
Kaunas;Каунас;;كاوناس;54.902;23.909;98;152
Sonīpat;;;;28.995;77.019;77;125
Machala;;;ماتشالا|Мачала;-3.259;-79.959;47;88
Wiesbaden;;;فيسبادن|Висбаден;50.086;8.244;42;83
Meads;;;;38.413;-82.709;172;260
Kabwe;;;كابوي|Кабве;-14.447;28.446;180;276
Sinŭiju;;;سينويجو|Синыйджу;40.101;124.398;89;137
Meguro;;;;35.632;139.702;84;132
Sector 4;;;;44.376;26.121;141;206
Sumida;;;;35.733;139.821;84;132
Ibaraki;;;إباراكي|Ибараки;34.816;135.568;84;132
Bắc Ninh;;;باك نينه|Бак Нинь;21.186;106.076;176;247
Ichalkaranji;;;;16.691;74.461;77;125
Marienthal;;;;53.567;10.083;42;83
Phú Mỹ;;;;10.633;107.067;176;122
Ceilândia;;;;-15.809;-48.131;20;44
Katowice;;;كاتوفيتسه|Катовице;50.26;19.022;134;197
Adapazarı;;;Ada Bazar|Adapazar|Adapazari|آدابازاري|Адапазар;40.781;30.403;166;252
Cluj-Napoca;;;كلوج نابوكا|Клуж-Напока;46.767;23.6;141;206
Gunpo;;;;37.367;126.947;90;138
Songea;;;سونجيا|Сонгеа;-10.683;35.65;169;255
Butembo;;;Бутембо;0.142;29.291;27;64
Tacna;;;تاكنا|Такна;-18.015;-70.254;130;193
Tin Shui Wai;;;;22.457;114.002;69;113
Long Xuyên;;;لونج سوين|Лонг Суэн;10.386;105.435;176;122
Savar;;;Sabhar|Savar Upazila|Савар;23.849;90.25;11;27
Bathinda;;;Бхатинда;30.207;74.939;77;125
Henderson;;;هندرسون|Хендерсон;36.04;-114.982;172;265
Jālna;;;جالنا;19.841;75.886;77;125
Sekondi;;;;4.934;-1.715;61;105
Kyengera;;;;0.295;32.502;171;258
Greensboro;;;غرينزبورو|Гринсборо;36.073;-79.792;172;260
Haifa;Хайфа;;جحفية;32.813;34.999;76;124
Århus;Орхус;;;56.157;10.211;44;85
Viamão;;;Виаман;-30.081;-51.023;20;44
Dengzhou;;;;32.683;112.089;34;73
Artux;;;Атуш;39.708;76.18;34;74
Chuncheon;;;تشنتشون|Чхунчхон;37.875;127.734;90;138
Alto Barinas;;;;8.593;-70.226;175;273
Mbour;;;M'bour|Mbur;14.422;-16.964;152;238
Brighton;;;برايتون|Брайтон;50.828;-0.139;58;101
Karlsruhe;;;كارلسروه|Карлсруе;49.009;8.404;42;83
Port Moresby;;;بورت مورسبي|Порт Морсби;-9.477;147.151;131;194
Minya;;المنيا;Al Minya|EMY|Ehl'-Min'ja|Эль-Минья;28.092;30.758;49;90
Plano;;;بلانو|Планом;33.02;-96.699;172;259
Ichihara;;;إيتشيهارا|Ичихара;35.517;140.083;84;132
Qibao;;;;31.153;121.357;34;73
Kirāri Sulemānnagar;;;;28.697;77.065;77;125
Cainta;;;;14.579;121.122;132;195
Satna;;;;24.577;80.827;77;125
Geelong;;;غيلونغ|Джелонг;-38.147;144.361;7;22
Chernihiv;Чернигов;;تشرنيهيف;51.505;31.287;170;256
Xinyuan;;;;43.426;83.25;34;74
Ba Vì;;;;21.083;105.383;176;247
Valparaíso;;;فالبارايسو|Валпараисо;-33.036;-71.63;32;70
Ica;;;إيكا|Ика;-14.075;-75.734;130;193
Purnia;;;بورنيا|Пурния;25.779;87.474;77;125
Newark;;;نيوآرك|Ньюарк;40.736;-74.172;172;260
Itagüí;;;Итагуи;6.185;-75.599;35;76
Nicolás Romero;;;Сиудад Николас Ромеро;19.642;-99.307;116;169
Gebze;;;Guebze|Libyssa|Гебзе;40.803;29.431;166;252
Lichinga;;;ليتشينجا|Личинга;-13.313;35.241;118;181
Narsingdi;;;Narsinghdi|Satirpara;23.923;90.718;11;27
Zeytinburnu;;;;40.994;28.904;166;252
Sfax;Сфакс;صفاقس;SFA|Safakes|Safakis;34.741;10.76;165;251
Zumpango;;;Зумпанго-де-Окампо;19.797;-99.099;116;169
Merkezefendi;;;;37.805;29.042;166;252
Madison;;;ماديسون|Мадисон;43.073;-89.401;172;259
Buxoro;Бухара;;Bukhara|Бухар|Бухоро|Бұхара|Alt-Buchara|BHK|Bochara|Bokhara|Bouchara|Boukhara|بخارا;39.77;64.431;174;271
Wollongong;;;ولونغونغ|Вуллонгонг;-34.424;150.893;7;20
Volta Redonda;;;Волта Редонда;-22.523;-44.104;20;44
Ostrava;;;أوسترافا|Острава;49.835;18.282;41;82
St. Louis;;;سانت لويس|Сент Луис;38.627;-90.198;172;259
Poltava;Полтава;;بولتافا;49.589;34.554;170;256
Sumaré;;;Сумаре;-22.822;-47.267;20;44
Efon-Alaaye;;;Effon-Alaiye|Efon|Efon Alaaye;7.656;4.922;122;185
Binjai;;;Bindjai|Bindjei;3.6;98.485;74;118
Pematangsiantar;;;Pematangsieantar;2.959;99.069;74;118
Petrozavodsk;Петрозаводск;;بيتروزوفودسك;61.785;34.347;143;103
Enshi;;;Эньши;30.3;109.483;34;73
Taganrog;Таганрог;;تاغانروغ;47.236;38.905;143;103
Santa Teresa del Tuy;;;;10.233;-66.665;175;273
Quảng Ngãi;;;كوانج نجاي|Куанг Нгай;15.12;108.792;176;122
Qarshi;Карши;;Каршы|Карші|Харш хот|Қарсы|Bek Budi|KSQ|Karaki|Karchi|Karshi|Karshy|قرشي;38.861;65.789;174;271
Tanghe;;;;32.685;112.832;34;73
Coacalco;;;;19.629;-99.107;116;169
Sincelejo;;;سينسيليخو|Синселехо;9.305;-75.391;35;76
Zoucheng;;;Цзоучен;35.401;116.966;34;73
Khomeynī Shahr;;;Homayoon Shahr|Homayunshahr|Khomeyni Shahr|سده;32.686;51.536;79;127
Kostroma;Кострома;;كوستروما;57.766;40.928;143;103
Imphal;;;Импхал;24.808;93.944;77;125
Gagnoa;;;غانيوا|Гагноа;6.132;-5.951;31;69
Ulu Bedok;;;;1.333;103.933;148;234
Bedok New Town;;;;1.326;103.942;148;234
Owo;;;Ovo|Ово;7.196;5.587;122;185
Suncheon;;;;34.95;127.488;90;138
Fangchenggang;;;;21.769;108.357;34;73
Komsomolsk-on-Amur;Комсомольск-на-Амуре;;;50.55;137.01;143;224
Abbottabad;;;Abbotabad|Абботтабад;34.146;73.212;133;196
Kaili;;;;26.586;107.98;34;73
Hakodate;;;هاكوداته|Хакодате;41.776;140.737;84;132
Yamoussoukro;;;ياموسوكرو|Ямусукро;6.821;-5.277;31;69
Bab Ezzouar;;باب الزوار;Le Retour de la Chasse;36.726;3.183;46;87
Strasbourg;Страсбург;;ستراسبورغ;48.584;7.746;56;99
Saugor;;;Сагар;23.839;78.739;77;125
Neihu;;;Нэйху;25.081;121.588;168;254
Tsu;;;;34.733;136.517;84;132
Xingning;;;;24.148;115.723;34;73
Linxia Chengguanzhen;;;Линься;35.6;103.206;34;73
Khmelnytskyi;Хмельницкий;;;49.418;26.979;170;256
Kushinagar;;;;26.741;83.887;77;125
Saddiqabad;;;Sadikabad|Sadiqabad;28.309;70.127;133;196
Loja;;;لوجا|Лоха;-3.993;-79.204;47;88
Tai Po;;;;22.45;114.169;69;113
Isfara;Исфара;;Ісфара|Исфәрә|اسفرة;40.126;70.625;162;248
Luena;;;لوينا|Луена;-11.783;19.917;4;4
Taboão da Serra;;;;-23.626;-46.792;20;44
Istaravshan;Истаравшан;;Істаравшан|Истәраушан|Bundzhikat|Istaravchan|Istaravsan|Istaravsanas|Istaravsjan|استروشن;39.914;69.003;162;248
Turpan;;;Турпан;42.948;89.179;34;74
Rourkela;;;Руркела;22.225;84.864;77;125
Yao;;;;34.617;135.6;84;132
Banī Suwayf;;بني سويف;Bani Suwayf|Beni Souef|Beni Sue;29.074;31.098;49;90
Nagar Naluākot;;;Nagar Naluakot|Nogor Noluakot|Sutoria;24.156;90.773;11;27
Guantánamo;;;غوانتانامو|Гуантанамо;20.144;-75.209;37;78
Baguio;;;باجيو|Багио;16.416;120.593;132;195
Petrópolis;;;Петрополис;-22.505;-43.179;20;44
Ar Rayyān;;الريان;Al Raiyan|Al Rayyan|Ar Rayyan|Ар-Райян;25.292;51.424;139;204
Polokwane;;;بولوكوان|Полокване;-23.904;29.469;179;275
Ljubljana;Любляна;;ليوبليانا;46.051;14.505;149;235
Jalālābād;Джелалабад;;Celalabad|Djelalabad|Dschalalabad|جلال آباد;34.426;70.452;1;1
Deir ez-Zor;;دير الزور;Azaura|DEZ|Dair az-Zaur|Дейр ез-Зор;35.336;40.141;157;243
Gijón;;;خيخون|Хихон;43.536;-5.662;52;93
Santa Maria;;;Санта-Мария;-29.684;-53.807;20;44
Parnamirim;;;Парнамирин;-5.916;-35.263;20;39
Hafar Al-Batin;;;Al Hafar|Hafar|Hafar al Batin;28.433;45.971;145;231
Kakogawachō-honmachi;;;;34.769;134.829;84;132
Sector 5;;;;44.388;26.071;141;206
Quận Sáu;;;;10.747;106.649;176;122
Capao Redondo;;;;-23.669;-46.781;20;44
Mỹ Tho;;;مي ثو|Мита;10.36;106.36;176;122
Mito;;;;36.35;140.45;84;132
Derby;;;ديربي|Дерби;52.923;-1.477;58;101
Dessie;;;ديسى|Дессе;11.133;39.633;53;96
São José;;;Сан-Жозе;-27.615;-48.627;20;44
Hạ Long;;;هالونج|Халонг;20.95;107.073;176;247
Gelsenkirchen;;;غيلسنكيرشن|Гелзенкирхен;51.505;7.097;42;83
Longling County;;;;24.587;98.689;34;73
Cherkasy;Черкассы;;;49.445;32.057;170;256
Malolos;;;Малолос;14.844;120.81;132;195
Southampton;;;ساوثهامبتون|Саутхамптън;50.904;-1.404;58;101
Kapar;;;;3.133;101.383;117;179
Çorum;;;Charum|Chorum|Corum|جوروم|Чорум;40.549;34.953;166;252
Ghulja;;;;43.915;81.322;34;74
Eimsbüttel;;;Аймсбюттель;53.574;9.957;42;83
Merlo;;;مرلو|Мерло;-34.665;-58.727;5;5
Yeosu;;;Йосу;34.761;127.662;90;138
Durg;;;دورج|Дург;21.191;81.276;77;125
Fuling;;;Фулин;29.71;107.394;34;73
Mokpo;;;Могпхо;34.813;126.392;90;138
Birgañj;;;برغنج;27.017;84.88;126;189
Yoshkar-Ola;Йошкар-Ола;;;56.639;47.891;143;103
Russeifa;;الرصيفة;Ar-Rusajfa|Er-Russajfa|Rouseifa|Русеифа;32.018;36.046;83;131
Banda Aceh;Банда-Ачех;;BTJ|Baiturahman|باندا آتشيه;5.542;95.333;74;118
Shibīn al Kawm;;شبين الكوم;Shabin al-Kum|Shebin al-Kom|Shibin al Kawm;30.553;31.009;49;90
Parauapebas;;;Парауапебас;-6.067;-49.902;20;38
Mirpur Khas;;;MPD|Mirpur-Khas|Мирпур Хас;25.528;69.013;133;196
Sengkang New Town;;;;1.392;103.894;148;234
Floridablanca;;;;7.062;-73.086;35;76
Tokushima;;;Токусима;34.067;134.567;84;132
Sterlitamak;Стерлитамак;;سترليتاماك;53.638;55.953;143;208
Anantapur;;;Анантапур;14.678;77.608;77;125
Gyeongsan-si;;;;35.823;128.738;90;138
Sohag;;سوهاج;HMB|Sauhadz|Sawhaj|Сохаг;26.557;31.695;49;90
Nagaoka;;;ناغاوكا|Нагаока;37.45;138.85;84;132
Sapopemba;;;;-23.596;-46.525;20;44
Saint-Marc;;;Сен-Марк;19.111;-72.701;72;116
Eixample;;;Эшампле;41.389;2.162;52;93
Bagerhat;;;Bagergat|Bagerhat Town|باغر هات|Багерхат;22.657;89.791;11;27
Hà Tĩnh;;;ها تينه|Ха Тин;18.343;105.906;176;247
Saskatoon;;;ساسكاتون|Саскатун;52.132;-106.669;26;60
Chengzhong;;;;30.945;113.553;34;73
Djelfa;;الجلفة;Dzhelfa|Dzilfa|Джелфа;34.673;3.263;46;87
Chula Vista;;;تشولا فيستا|Чула Виста;32.64;-117.084;172;265
Shimonoseki;;;شيمونوسكي|Шимоносеки;33.955;130.937;84;132
Toledo;;;توليدو|Толедо;41.664;-83.555;172;260
Kibaha;;;كيبها|Кибаха;-6.767;38.917;169;255
Hulan Ergi;;;;47.204;123.633;34;73
Tampines Estate;;;;1.358;103.94;148;234
Bordeaux;Бордо;;بوردو;44.841;-0.58;56;99
Aachen;;;آخن|Аахен;50.777;6.083;42;83
Gent;Гент;;جنت;51.05;3.717;12;28
Gravataí;;;Граватаи;-29.942;-50.993;20;44
Mantampay;;;;8.167;124.217;132;195
Ratlām;;;;23.33;75.04;77;125
Nogales;;;Ногалес;31.309;-110.942;116;176
El Daein;;الدعين;ADV|Ad Du'ayn|Ad Duajn|Эль-Дейн;11.462;26.126;146;232
Donghai;;;;22.946;115.642;34;73
Dezful;;;DEF|Dezfoul|دزفول|Дизфуль;32.381;48.406;79;127
Gunsan;;;Кунсан;35.979;126.711;90;138
Mossoró;;;Мосоро;-5.188;-37.344;20;39
Rānipet;;;;12.925;79.333;77;125
Brāhmanbāria;;;Brahmanbaria;23.975;91.112;11;27
Porto-Novo;;;بورتو نوفو|Порто-Ново;6.496;2.604;17;33
Chernivtsi;Черновцы;;;48.29;25.932;170;256
Jersey City;;;جيرسي سيتي|Джерсей Сити;40.728;-74.078;172;260
Manta;;;Манта;-0.949;-80.731;47;88
Reno;;;رينو|Рено;39.53;-119.814;172;265
Bégoua;;;;4.454;18.535;28;66
Riobamba;;;ريوبامبا|Риобамба;-1.665;-78.659;47;88
Sivas;Сивас;;Megalopolis|Sebastea|Sebastia|سيواس;39.748;37.016;166;252
Wolverhampton;;;وولفرهامبتون|Улвърхамптън;52.585;-2.123;58;101
Pasarkemis;;;;-6.17;106.53;74;118
Fanling;;;;22.495;114.139;69;113
Chiayi City;;;;23.479;120.449;168;254
Dongtai;;;;32.852;120.309;34;73
Fuchū;;;;35.675;139.482;84;132
Jurong Town;;;;1.334;103.723;148;234
Marāgheh;;;ACP|Maragheh|Maraghen|مراغه;37.392;46.239;79;127
Marāgheh;;;Maragheb|Maragheh|مراغه;35.829;59.633;79;127
Quilmes;;;كويلمس|Килмес;-34.721;-58.255;5;5
Fukui-shi;;;Фукуй;36.064;136.223;84;132
Lal Bahadur Nagar;;;;17.348;78.558;77;125
Mönchengladbach;;;مونشنغلادباخ|Менхенгладбах;51.185;6.442;42;83
Bagong Silang;;;;14.778;121.045;132;195
Zhytomyr;Житомир;;جيتومير;50.262;28.679;170;256
Karamay;;;Карамай;45.585;84.887;34;74
Sacomã;;;;-23.631;-46.598;20;44
Arrah;;;آرا|Аррах;25.556;84.663;77;125
Tongliao;;;Тунляо;43.612;122.265;34;73
Bariadi;;;;-2.8;33.983;169;255
Antsirabe;;;أنتسيرابي|Антсирабе;-19.866;47.033;105;159
Chandler;;;تشاندلر|Чандлер;33.306;-111.841;172;264
Yei;;;ياي;4.094;30.676;155;241
Chilonzor;Чиланзар;;Chilanzar;41.282;69.181;174;272
Tampere;Тампере;;تامبيري;61.499;23.787;54;97
Mahajanga;;;ماجنكا|Махадзанга;-15.717;46.317;105;159
Minato City;;;;35.658;139.751;84;132
Fort Wayne;;;فورت واين|Форт Уейн;41.131;-85.129;172;261
Plymouth;;;بليموث|Плимут;50.372;-4.143;58;101
Nianbo;;;;36.48;102.416;34;73
Baranagar;;;Баранагар;22.641;88.377;77;125
Skardu;;;KDU|Скарду;35.298;75.634;133;196
Marawi City;;;;8.003;124.284;132;195
Tampines New Town;;;;1.349;103.95;148;234
Qoʻqon;Коканд;;Qo‘qon|Kokand|Kokandas|OQN|Qo'qon|Qoʻqon;40.529;70.942;174;272
Jardim Sao Luis;;;;-23.681;-46.739;20;44
Tacloban;;;تاكلوبان|Таклобан;11.243;125.005;132;195
Rondonópolis;;;;-16.471;-54.636;20;45
Changle;;;;36.706;118.828;34;73
Gajuwaka;;;;17.7;83.217;77;125
Jining;;;Цзинин;41.028;113.106;34;73
North Shore;;;Норт-Шор;-36.8;174.75;127;190
Rishon LeTsiyyon;;;Ришон-ле-Цион;31.971;34.789;76;124
Hiratsuka;;;هيراتسوكا|Хирацука;35.328;139.337;84;132
Stoke-on-Trent;;;ستوك-أون-ترينت|Сток-он-Трент;53.004;-2.185;58;101
Buffalo;;;بوفالو|Буффало;42.886;-78.878;172;260
Verona;;;فيرونا|Верона;45.439;10.994;81;129
Ðà Lạt;;;دا لات|Далат;11.946;108.442;176;122
San Salvador de Jujuy;;;سان سلفادور دي خوخوي|Сан Салвадор де Хухуй;-24.193;-65.293;5;10
Durham;;;دورهام|Дърам;35.994;-78.899;172;260
Etāwah;;;;26.776;79.021;77;125
Gasteiz / Vitoria;;;Витория;42.85;-2.673;52;93
Rugao;;;;32.37;120.576;34;73
Gómez Palacio;;;;25.569;-103.5;116;171
Cascavel;;;الأفعى ذات الجرس|Каскавел;-24.956;-53.455;20;44
St. Petersburg;;;;27.771;-82.679;172;260
L'Hospitalet de Llobregat;;;Оспиталет-де-Льобрегат;41.36;2.1;52;93
Gdynia;;;غدينيا|Гдыня;54.519;18.532;134;197
Cilacap;;;CXP|Chilachap;-7.726;109.009;74;118
Irvine;;;إرفاين|Ирвин;33.669;-117.823;172;265
Kitchener;;;كيتشنر|Китченер;43.425;-80.511;26;56
Suicheng;;;;33.896;117.933;34;73
Nada;;;;19.521;109.579;34;73
Latina;;;;40.389;-3.746;52;93
Los Mochis;;;Лос Мочис;25.791;-108.998;116;175
Bratsk;Братск;;براتسك;56.133;101.614;143;221
Pachuca de Soto;;;باتشوكا دي سوتو|Пачука де Сото;20.117;-98.733;116;169
Chingola;;;شينغولا|Чингола;-12.529;27.884;180;276
Sumy;Сумы;;سومي;50.917;34.799;170;256
Milton Keynes;;;ميلتون كينز|Милтон-Кинс;52.042;-0.756;58;101
Indaiatuba;;;Индаятуба;-23.088;-47.212;20;44
Laredo;;;لاريدو|Ларедо;27.506;-99.508;172;259
Vila Flor;;;;-8.98;13.308;4;4
Germiston;;;Гермистон;-26.235;28.177;179;275
Ñuñoa;;;Нуньоа;-33.447;-70.583;32;70
Parakou;;;باراكو|Паракоу;9.337;2.63;17;33
Isiro;;;إيزيرو|Исиро;2.774;27.616;27;64
Sari;;;SRY|Sari i Iran|سارى|Сари;36.563;53.06;79;127
Tarakan;;;Kota Tarakan|Kutha Tarakan|TRK|تاراكان|Таракан;3.313;117.592;74;119
Kenema;;;KEN|Keneme|كينيما|Кенема;7.877;-11.19;151;237
Oaxaca;;;أوخاكا|Оахака;17.06;-96.725;116;169
Mossamedes;;;موسامديس|Мосамедес;-15.196;12.152;4;4
Al Madīnah;;المدينة;Al Madina|Al Madinah|Medina;30.963;47.27;78;126
Hobart;;;هوبارت|Хобарт;-42.879;147.329;7;23
Ikot Ekpene;;;;5.182;7.715;122;185
Yanzhou;;;;35.553;116.829;34;73
Woodlands;;;;1.438;103.789;148;234
Hanam;;;;37.54;127.206;90;138
Mueang Nonthaburi;;;موانج نونتابوري|Нонтхабури;13.861;100.515;161;247
Muridke;;;Muridike|موريدكى|Муридке;31.803;74.258;133;196
Saint-Louis;;;Ndar|Saint Louis|سانت لويس|Сен-Луи;16.018;-16.49;152;238
Batu Caves;;;;3.238;101.682;117;179
Novo Hamburgo;;;Ново Амбурго;-29.678;-51.131;20;44
Jurong West;;;;1.35;103.723;148;234
Singkawang;;;SKJ|Sekawang;0.909;108.985;74;121
Cox’s Bāzār;;;CXB|Cox's Bazar|Koks-Bazar|Кокс-Базар;21.44;92.01;11;27
Carabanchel;;;كارابانتشيل;40.391;-3.724;52;93
Cotia;;;;-23.604;-46.919;20;44
Petaẖ Tiqva;;;بتاح تكفا|Петах Тиква;32.087;34.887;76;124
Margʻilon;Маргилан;;Marg‘ilon|Марғилон|Margʻilon|Margelan|Marghilon|Margilan|Margilon;40.472;71.725;174;272
Ambarnath;;;Амарнатх;19.2;73.167;77;125
Godomè;;;;6.389;2.346;17;33
Naihāti;;;;22.894;88.415;77;125
Braşov;;;براشوف|Брашов;45.649;25.606;141;206
Xuân Lộc;;;;10.933;107.233;176;122
Vitória da Conquista;;;Витория-да-Конкиста;-14.866;-40.839;20;41
Laohekou;;;;32.386;111.668;34;73
Richards Bay;;;Ричардс-Бей;-28.783;32.038;179;275
Qina;;قنا;Caene|Kena|Keneh;26.164;32.727;49;90
Bharatpur;;;بهاراتبور|Бхаратпур;27.217;77.49;77;125
Vantaa;;;فانتا|Вантаа;60.294;25.041;54;97
Porto;Порту;;بورتو;41.148;-8.611;137;201
Kiel;;;كيل|Кил;54.321;10.135;42;83
El Fasher;;الفاشر;Al Fashir|Al-Faschir|Al-Fashir|Ел Фашер;13.628;25.349;146;232
Thiès Nones;;;Thies Nones;14.783;-16.967;152;238
Suihua;;;Суйхуа;46.648;126.967;34;73
Los Teques;;;لوس تيكيس|Лос Текес;10.35;-67.043;175;273
Santiago del Estero;;;سانتياغو ديل استيرو|Сантяго дел Естеро;-27.8;-64.263;5;6
Sétif;;سطف;QSF|Sathif|Satif|Сетиф;36.191;5.414;46;87
Begusarai;;;بجساراى|Бегусарай;25.419;86.134;77;125
Borūjerd;;;Borudzherd|Borujerd|Burujird|بروجرد|Боруджерд;33.897;48.752;79;127
Qarchak;;;;35.429;51.578;79;127
Afyonkarahisar;;;AFY|Acroenus|Af'on-Karakhisar|أفيون قره حصار|Афьонкарахисар;38.757;30.543;166;252
İskenderun;;;Alejandreta|Aleksandretta|Alekʻsandreak|إسكندرونة|Искендерун;36.587;36.173;166;252
Santiago de Surco;;;;-12.136;-77.007;130;193
Ota;;;Otta|Sango Ota;6.689;3.232;122;185
Thika;;;Тик;-1.033;37.069;85;133
San Fernando;;;سان فرناندو|Сан Фернандо;15.034;120.684;132;195
Menongue;;;مينونجي|Менонге;-14.659;17.691;4;4
Ḩayy Khildā;;خلدا;Hayy Khilda|Khilda;31.992;35.84;83;131
Jimma;;;جيما|Джимма;7.673;36.834;53;96
Governador Valadares;;;Говернадор Валадарес;-18.851;-41.949;20;44
Timişoara;;;تيميشوارا|Тимишоара;45.754;21.226;141;206
Embu das Artes;;;Эмба;-23.649;-46.852;20;44
Santa Clara;;;سانتا كلارا|Санта Клара;22.407;-79.966;37;78
Iwo;;;Ivo|Иво;7.635;4.182;122;185
A Coruña;;;لا كورونيا|Ла Коруня;43.371;-8.396;52;93
Libertad;;;;8.944;125.502;132;195
Altona;;;Алтона;53.55;9.933;42;83
La Paz;;;لا باز|Ла-Пас;24.142;-110.313;116;175
Kelar;;كلار;Kalar|Kallar;34.628;45.319;78;126
Colonia del Valle;;;;19.386;-99.162;116;169
Niš;;;Ниш;43.325;21.903;142;207
Singa;;سنجة;Senga|Sindscha|Sindza|Синга;13.148;33.931;146;232
San Bernardo;;;Сан-Бернардо;-33.592;-70.7;32;70
Sōka;;;Сок;35.836;139.8;84;132
Mzuzu;;;مزوزو|Мзузу;-11.466;34.021;115;168
Navotas;;;;14.667;120.95;132;195
Tiruvottiyūr;;;;13.158;80.302;77;125
Cidade Ademar;;;;-23.674;-46.657;20;44
Burnaby;;;بورنبي|Бърнаби;49.266;-122.953;26;55
Lubbock;;;لوبوك|Лаббок;33.578;-101.855;172;259
Thị Trấn Đông Triều;;;;21.082;106.514;176;247
Thuqbah;;الثقبة;Al Thaqbah|Ath Thuqbah|Thuqba;26.26;50.205;145;231
Yamagata;;;Ямагата;38.233;140.367;84;132
Tehuacán;;;Теуакан;18.464;-97.397;116;169
Guarenas;;;;10.47;-66.619;175;273
Montpellier;Монпелье;;مونبلييه;43.611;3.876;56;99
Jimeta;;;;9.279;12.458;122;185
Częstochowa;;;تشيستوخوفا|Ченстохова;50.796;19.124;134;197
Gāndhīdhām;;;;23.083;70.133;77;125
Beibei;;;Бэй;29.827;106.436;34;73
Insein;;;;16.889;96.103;108;162
City of Westminster;;;;51.498;-0.136;58;101
Gilbert;;;Гилберт;33.353;-111.789;172;264
Chemnitz;;;كيمنتس|Хемниц;50.836;12.929;42;83
Paraná;;;Парана;-31.733;-60.529;5;6
San Miguel;;;سان ميغيل|Сан-Мигель;13.483;-88.182;156;242
Shijie;;;;23.095;113.792;34;73
Chitato;;;;-7.3;20.733;4;4
Orsk;Орск;;أورسك;51.232;58.488;143;208
Vanderbijlpark;;;فاندربيجلبارك|Фандербейлпарк;-26.712;27.838;179;275
Coro;;;سانتا آنا دي كورو|Коро;11.408;-69.678;175;273
Americana;;;Американа;-22.739;-47.331;20;44
Hami;;;Хами;42.834;93.506;34;74
Gaborone;;;جابورون|Габороне;-24.655;25.909;23;52
Al ‘Āshir min Ramaḑān;;العاشر من رمضان;Al 'Ashir min Ramadan|Al ʻAshir min Ramadan|Cidade do Ramadao|Эль-Ашир-мин-Рамадан;30.296;31.746;49;90
Mau;;;مئو|Мау;25.942;83.561;77;125
Puerto Montt;;;بويرتو مونت|Пуерто Монт;-41.469;-72.942;32;70
Northampton;;;نورثامبتون|Нортхамптън;52.25;-0.883;58;101
Juliaca;;;Хульяка;-15.5;-70.133;130;193
Fuji;;;فوجي|Фудзи;35.167;138.683;84;132
Gyeongju;;;Кёнджу;35.843;129.212;90;138
Sinfra;;;;6.621;-5.911;31;69
Syktyvkar;Сыктывкар;;سيكتيفكار;61.664;50.816;143;103
Gorgān;;;Asterabad|GBT|Gorgan|Горган;36.843;54.444;79;127
Nizhnevartovsk;Нижневартовск;;نيجنفارتوفسك;60.934;76.553;143;208
Shahkot;;;Shah kot;31.571;73.485;133;196
Groningen;;;غرونينغن|Гронинген;53.219;6.567;124;187
Biratnagar;;;بيراتناغار|Биратнагар;26.455;87.27;126;189
Braunschweig;;;براونشفايغ|Брауншвейг;52.266;10.527;42;83
Valera;;;Валера;9.318;-70.604;175;273
São José de Ribamar;;;;-2.556;-44.06;20;39
Sīkar;;;;27.612;75.14;77;125
Bago;;;باغو|Пегу;17.335;96.481;108;162
Magdeburg;;;ماغديبورغ|Магдебург;52.131;11.632;42;83
Baruta;;;;10.434;-66.876;175;273
Puente de Vallecas;;;;40.394;-3.662;52;93
Magé;;;Маже;-22.653;-43.041;20;44
Trabzon;Трабзон;;Atrabazandah|TZX|Tarabazandah|ترابزون;41.005;39.727;166;252
Tri-Cities;;;;46.245;-119.196;172;265
Jessore;;;JSR|Jashore;23.17;89.214;11;27
Manisa;;;Magnesia|Magnesia ad Sipylum|Magnesia am Sipylos|Маниса;38.612;27.426;166;252
Rivne;Ровно;;روفنو;50.62;26.237;170;256
Padangsidempuan;;;Padangsidimpoean|Padangsidimpuan;1.38;99.271;74;118
Probolinggo;;;Kota Probolinggo|Prabalingga|Probalingga;-7.754;113.216;74;118
Sabzevar;;;AFZ|Sabzawar|سبزوار|Сабзевар;36.213;57.682;79;127
Arapiraca;;;;-9.752;-36.661;20;37
Musaffah;;مصفح;Musaffa|Musaffah City|Мусаффа;24.359;54.483;0;0
Brasilandia;;;;-23.449;-46.688;20;44
Sasebo;;;ساسيبو|Сасебо;33.168;129.725;84;132
Angarsk;Ангарск;;أنغارسك;52.56;103.914;143;221
Mar’ino;Марьино;;;55.65;37.717;143;103
Ramagundam;;;Рамагундам;18.755;79.474;77;125
Hāpur;;;;28.73;77.781;77;125
Chigasaki;;;تشيغاساكي|Чигасаки;35.336;139.404;84;132
Toli-Toli;;;Baru|Kampoengbaroe|Kampungbaru|Толитоли;1.04;120.818;74;119
Chōfu;;;;35.659;139.548;84;132
Huayin;;;;34.565;110.066;34;73
Berbera;;;BBO|Berberah|بربرة|Бербера;10.44;45.014;153;239
Jiyuan;;;;35.089;112.588;34;73
Yamato;;;;35.473;139.451;84;132
Man;;;مان|Ман;7.413;-7.554;31;69
Bahawalnagar;;;Bahawalpur|Bahawatnagar;29.998;73.253;133;196
Bahawalnagar;;;;30.551;73.391;133;196
Novorossiysk;Новороссийск;;;44.732;37.762;143;103
Tsukuba;;;تسوكوبا|Тсукуба;36.083;140.117;84;132
Arica;;;أريكا|Арика;-18.476;-70.301;32;70
Peñalolén;;;Пеньялолен;-33.468;-70.534;32;70
Hải Dương;;;Хайзыонг;20.941;106.333;176;247
Winston-Salem;;;Винстон-Салем;36.1;-80.244;172;260
Farrukhābād;;;;27.391;79.579;77;125
Matsumoto;;;ماتسوموتو|Матсумото;36.233;137.967;84;132
Alappuzha;;;Алаппужа;9.49;76.326;77;125
Itapevi;;;;-23.549;-46.934;20;44
Katihar;;;;25.539;87.57;77;125
Marília;;;Марилия;-22.214;-49.946;20;44
Buenaventura;;;بوئناونتورا|Буенавентура;3.88;-77.031;35;76
Ciudad Ojeda;;;;10.202;-71.315;175;273
Gucun;;;;31.349;121.393;34;73
Glendale;;;غلانديل|Глендейл;33.539;-112.186;172;264
Navegantes;;;;-12.59;13.391;4;4
Bunkyo;;;;35.533;139.422;84;132
Itaboraí;;;Итабораи;-22.744;-42.859;20;44
Klang;;;Kelang|Klangas|كلاج|Кланг;3.037;101.443;117;179
Almendares;;;;23.11;-82.423;37;78
Golestān;;;Golestan|Shahrak-e Golestan;35.518;51.182;79;127
Vyhurivshchyna-Troyeshchyna;;;Вигуровщина-Троещина;50.511;30.603;170;256
Khimki;Химки;;خيمكي;55.9;37.428;143;103
Horlivka;;;هورليفكا|Горловка;48.3;38.017;170;256
Nacala;;;Город-де-Накала;-14.563;40.685;118;181
Obolon;;;Оболонь;50.513;30.506;170;256
Xiantao;;;;30.371;113.443;34;73
Nalchik;Нальчик;;نالتشيك;43.498;43.619;143;103
Hachinohe;;;;40.5;141.5;84;132
Osan;;;اوسان|Осан;37.152;127.071;90;138
Fuencarral;;;;40.5;-3.683;52;93
Lille;Лилль;;ليل;50.634;3.055;56;99
Neyagawa;;;;34.766;135.628;84;132
Ormoc;;;Ормок;11.006;124.608;132;195
Magdalena Contreras;;;;19.332;-99.211;116;169
Nāgarpur;;;Nagarpur|Nagurpoor;24.058;89.877;11;27
Kasulu;;;كاسولو|Касулу;-4.577;30.102;169;255
Ngaoundéré;;;نقاوندري|Нгаундере;7.328;13.585;33;72
Ivano-Frankivsk;Ивано-Франковск;;;48.923;24.712;170;256
Cabo Frio;;;Кабу-Фриу;-22.887;-42.026;20;44
Balıkesir;;;Achyraus|Adrianoutherai|BZI|Балъкесир;39.649;27.886;166;252
Temuco;;;تيموكو|Темуко;-38.736;-72.597;32;70
Norfolk;;;نورفولك|Норфолк;36.847;-76.285;172;260
Krefeld;;;كريفلد|Крефелд;51.336;6.554;42;83
Halle (Saale);;;هاله|Галле;51.482;11.979;42;83
Juazeiro;;;;-9.412;-40.499;20;41
Sri Ganganagar;;;;29.92;73.875;77;125
Amarapura;;;Амарапура;21.907;96.049;108;162
Kilamba;;;;-8.849;13.275;4;4
Āmol;;;Amol|Amol'|Amul|آمل|Амоль;36.47;52.351;79;127
Freiburg;;;فرايبورغ|Фрайбург;47.996;7.852;42;83
Athlone;;;;-33.967;18.502;179;275
Batangas;;;Батангас;13.757;121.058;132;195
Al Jubayl;;الجبيل;Ainain|Ainan|Al Jubail|Аль-Джубайль;27.017;49.623;145;231
Tŏkch’ŏn;;;;39.753;126.258;89;137
Oldham;;;أولدهام|Олдам;53.541;-2.118;58;101
Pathein;;;باثيين|Патейн;16.779;94.732;108;162
Hialeah;;;هياليه|Хайалиа;25.858;-80.278;172;260
Kunri;;;;25.179;69.566;133;196
Sylhet;Силхет;;Jalalabad|Rajnagar|Silet|سيلهت;24.899;91.872;11;27
Paarl;;;Паарл;-33.734;18.975;179;275
Garland;;;جارلاند|Гарланд;32.913;-96.639;172;259
Podgorica;Подгорица;;بودغوريتسا;42.441;19.263;104;158
Scottsdale;;;سكوتسديل|Скоттсдейл;33.509;-111.899;172;264
Irving;;;إيرفينغ|Ирвинг;32.814;-96.949;172;259
Centurion;;;Центурион;-25.859;28.186;179;275
Qingzhou;;;Цинчжоу;36.697;118.48;34;73
Pākdasht;;;Mamazan|Pakdasht|مامازان;35.479;51.683;79;127
Kajang;;;Bandar kajang|Jiaying;2.994;101.789;117;179
Campo Limpo;;;;-23.636;-46.766;20;44
Yuci;;;;37.68;112.732;34;73
Sant Martí;;;;41.418;2.199;52;93
Eindhoven;;;آيندهوفن|Эйндховен;51.441;5.478;124;187
Boise;;;بويسي|Бойсе;43.614;-116.203;172;267
Rewa;;;Рева;24.533;81.292;77;125
Yakutsk;Якутск;;ياكوتسك;62.031;129.723;143;223
Bole;;;;44.893;82.07;34;73
Muzaffargarh;;;Muzafargarkh|Muzafargaro|Muzaffargar|Музаффаргарх;30.073;71.194;133;196
Chesapeake;;;تشيسابيك|Чесапик;36.819;-76.275;172;260
Uluberiya;;;;22.476;88.099;77;125
Dali;;;Дали;25.585;100.212;34;73
Najafābād;;;Nadzhafabad|Najafabad|Nejafabad|نجف آباد|Наджафабад;32.635;51.365;79;127
Thành Phố Bà Rịa;;;ثان فو با ريا|Тхань Фо Ба Риа;10.496;107.168;176;122
Georgetown;;;جورج تاون|Жоржтаун;6.804;-58.155;68;112
Kismayo;;;Chisimaio|Chisimayu|KMU|كسمايو|Кисмайо;-0.358;42.545;153;239
North Las Vegas;;;نورث لاس فيغاس|Норт-Лас-Вегас;36.199;-115.118;172;265
Elche;;;إلش|Елче;38.262;-0.701;52;93
Sivakasi;;;;9.45;77.798;77;125
Kindu;;;كيندو|Кинду;-2.944;25.922;27;64
Digri;;;;25.157;69.111;133;196
Maracanaú;;;;-3.877;-38.626;20;39
Nizhnekamsk;Нижнекамск;;نيجنكامسك;55.638;51.815;143;103
Hortolândia;;;Ортоландия;-22.858;-47.22;20;44
Karur;;;كرور|Карур;10.958;78.081;77;125
Lubuklinggau;;;Kota Lubuklinggau|LLJ|Loeboeklinggau;-3.295;102.861;74;118
Craiova;;;كرايوفا|Крайова;44.317;23.8;141;206
Rāichūr;;;Райчур;16.205;77.356;77;125
Pallāvaram;;;;12.968;80.15;77;125
Danlí;;;;14.033;-86.583;70;114
Yongkang;;;;23.024;120.256;168;254
Bo;;;KBS|بو;7.965;-11.738;151;237
Granada;;;جرانادا|Гранада;37.188;-3.607;52;93
Ooty;;;Утакаманд;11.413;76.695;77;125
Saga;;;ساغا|Сага;33.233;130.3;84;132
Magugpo Poblacion;;;تاجوم|Тагум;7.447;125.805;132;195
Dzerzhinsk;Дзержинск;;دزيرجينسك;56.244;43.455;143;103
Pemba;;;بيمبا|Пемба;-12.974;40.518;118;181
Geoje;;;;34.814;128.706;90;138
Teluk Intan;;;Telok Anson|Teluk Anson;4.022;101.021;117;179
Singida;;;سينجيدا|Сингида;-4.816;34.744;169;255
Kigoma;;;كيغوما|Кигома;-4.877;29.627;169;255
Colombo;;;Коломбо;-25.292;-49.224;20;44
Fremont;;;فريمونت|Фремонт;37.548;-121.989;172;265
Kampong Baharu Cheras Batu Sebelas;;;Cheras|Kampong Baharu Cheras Batu Sa-Belas;3.05;101.767;117;179
Jiayuguan;;;Цзяюйгуань;39.811;98.286;34;73
Abadan;;;ABD|Abadana|آبادان|Абадан;30.339;48.304;79;127
Taytay;;;;14.559;121.133;132;195
Phổ Yên;;;;21.42;105.89;176;247
Neuquén;;;نيوكوين|Неукен;-38.951;-68.059;5;8
Divinópolis;;;Дивинополис;-20.144;-44.891;20;44
Türkmenabat;Туркменабад;;Туркменабат|Түркменабат|Түрікменабат|CRZ|Caerjew|Chardzha|Chardzhev|Chardzhou|Chardzhui|تركمينابات;39.073;63.579;164;250
Shibuya;;;;35.659;139.707;84;132
Sơn Tây;;;Сон-Тай;21.141;105.507;176;247
Ninh Hòa;;;;12.492;109.125;176;122
Pasir Mas;;;;6.049;102.14;117;179
Purwokerto;;;Kota Purwokerto|PWL|Poerwakerta;-7.421;109.234;74;118
José C. Paz;;;خوسيه سي باز;-34.515;-58.768;5;5
Marka;;;Marca|Merca|Марка;1.716;44.772;153;239
Pāli;;;Пали;25.773;73.323;77;125
Ḩalwān;;حلوان;Halwan|Helouan|Helouan-les-Bains|Хелуан;29.841;31.301;49;90
Atani;;;;6.013;6.748;122;185
Mariupol;Мариуполь;;ماريوبول;47.095;37.541;170;256
Changzheng;;;;31.239;121.368;34;73
Kasukabe;;;كاسوكابي|Касукабе;35.983;139.75;84;132
Paris 15 Vaugirard;;;;48.841;2.3;56;99
Windsor;;;وندسور|Уинсор;42.3;-83.017;26;56
Hosūr;;;;12.736;77.833;77;125
Spokane;;;سبوكين|Спокан;47.66;-117.429;172;265
Tripoli;Триполи;ترابلس;KYE|Tarabulus|Trablous;34.434;35.844;94;148
Longueuil;;;لونغوي|Лонгьой;45.515;-73.468;26;56
Ordu;;;Cotyora|Kotyora|OGU|أوردو|Орду;40.978;37.89;166;252
San Fernando de Apure;;;سان فرناندو دي أبوري|Сан-Фернандо-де-Апуре;7.89;-67.472;175;273
Croix-des-Bouquets;;;;18.577;-72.226;72;116
Lucena;;;Лусена;13.931;121.617;132;195
Ipatinga;;;Ипатинга;-19.468;-42.537;20;44
Yishun New Town;;;;1.433;103.831;148;234
Vizianagaram;;;فيزينجارم|Визианагарам;18.117;83.411;77;125
Jinchang;;;Цзиньчан;38.501;102.194;34;73
Phan Thiết;;;فان تييت|Фан Тхиет;10.929;108.102;176;122
Şabyā;;صبيا;Al-Sabya|As Sabya|Sabie;17.149;42.625;145;231
Netanya;;;نتانيا|Нетанья;32.333;34.86;76;124
Ciudad Lineal;;;سويداد لينيال|Сьюдад-Линеаль;40.445;-3.651;52;93
Meycauayan;;;;14.737;120.961;132;195
Bexley;;;Лондонска општина Бексли;51.442;0.149;58;101
Aliayabiagba;;;Alaiyabiagba;6.45;3.333;122;185
Nassau;;;ناسائو|Нассау;25.058;-77.343;21;50
San Lorenzo;;;سان لورينزو|Сан Лорензо;-25.34;-57.509;138;203
Rennes;;;رن|Ренн;48.111;-1.674;56;99
Mohammedia;;المحمدية;Al Muhammadiyah|Al-Muhammadijja|Fadalah|Мохаммедия;33.686;-7.383;102;156
Guatire;;;Гуатире;10.474;-66.542;175;273
Tanjung Pinang;;;Kota Tanjung Pinang|Kota Tanjungpinang|Kutha Tanjungpinang|تانجونغ|Танджунгпинанг;0.917;104.458;74;118
Hougang New Town;;;;1.357;103.891;148;234
Baton Rouge;;;باتون روج|Батон Руж;30.443;-91.187;172;259
Sete Lagoas;;;Сете Лагоас;-19.466;-44.247;20;44
Sosnowiec;;;Сосновец;50.287;19.104;134;197
Diez de Octubre;;;;23.088;-82.36;37;78
Turkistan;Туркестан;;Туркистон|Түркстан|Түркістан|Төркстан|Tuerkistan|Turkestan|Turkiston|Turquistao|تركستان;43.295;68.257;92;144
Klerksdorp;;;Клерксдорп;-26.852;26.667;179;275
Upper West Side;;;Верхний Вест-Сайд;40.787;-73.975;172;260
Staryy Oskol;Старый Оскол;;;51.303;37.846;143;103
Ageo;;;;35.971;139.614;84;132
Gusau;;;QUS|جوساو|Гусау;12.17;6.664;122;185
Neue Neustadt;;;Нойштадт;52.15;11.633;42;83
Kamyanske;;;Каменское;48.517;34.606;170;256
Ashdod;;;أشدود|Ашдод;31.792;34.65;76;124
Radom;;;رادوم|Радом;51.403;21.147;134;197
Paya Terubong;;;Long wei|Long-bue|Paya terupon;5.373;100.28;117;179
Richmond;;;ريتشموند|Ричмонд;37.554;-77.46;172;260
Chang-hua;;;;24.073;120.563;168;254
Changhua;;;;24.069;120.551;168;254
Điện Bàn;;;;15.889;108.254;176;122
Takarazuka;;;تاكارازوكا|Такаразука;34.799;135.357;84;132
Nzérékoré;;;NZE|Nzerekore|Нзерекоре;7.756;-8.818;63;107
Regina;;;ريجاينا|Реджайна;50.45;-104.618;26;60
Cà Mau;;;كا ماو|Ка Мау;9.177;105.152;176;122
Shrīrāmpur;;;;22.753;88.342;77;125
Fendou;;;;46.641;124.863;34;73
Pangkalpinang;;;Merawang|PGK;-2.129;106.114;74;118
Huanggang;;;Хуанган;23.677;117.0;34;73
Quthbullapur;;;;17.501;78.458;77;125
Mubi;;;Муби;10.269;13.267;122;185
Rio Verde;;;Риу-Верди;-17.798;-50.928;20;44
Águas Lindas de Goiás;;;;-15.762;-48.282;20;44
Presidente Prudente;;;Президенте Пруденте;-22.126;-51.389;20;44
Varāmīn;;;Esfandabad|Varamin|Veramin|ورامين|Варамин;35.324;51.646;79;127
Sector 1;;;;44.492;26.048;141;206
Batu;;;Batoe|Batyj|Батый;-7.87;112.528;74;118
Somerset West;;;Сомерсет-Вест;-34.084;18.821;179;275
Luton;;;لوتن|Лутон;51.88;-0.417;58;101
Ternopil;Тернополь;;ترنوبل;49.554;25.591;170;256
Juazeiro do Norte;;;Жуазейру-ду-Норти;-7.213;-39.315;20;39
Bitung;;;Bitoeng|Bitsun|بيتونغ|Битунг;1.441;125.128;74;119
Mymensingh;;;Majmensingkh|Mymensing|ميمنسينغ|Майменсингх;24.756;90.406;11;27
Blagoveshchensk;Благовещенск;;بلاغوفيشتشينسك;50.276;127.526;143;223
Nadiād;;;;22.694;72.862;77;125
Kumba;;;Кумбой;4.636;9.447;33;72
Košice;;;كوشيتسه|Кошице;48.714;21.258;150;236
Kremenchuk;;;كريمنشوك|Кременчук;49.063;33.405;170;256
Jingling;;;;30.65;113.1;34;73
Nāgercoil;;;;8.179;77.432;77;125
Sucre;;;سوكري|Сукре;-19.033;-65.263;19;35
Mutare;;;موتاره|Мутаре;-18.971;32.671;181;277
Ōta;;;أوتا|Ота;36.3;139.367;84;132
Karāwalnagar;;;;28.727;77.27;77;125
Puerto Vallarta;;;بويرتو فالارتا|Пуерто Валярта;20.617;-105.23;116;169
Minamirinkan;;;;35.495;139.443;84;132
Cork;;;كورك|Корк;51.898;-8.471;75;123
Atsugi;;;أتسوغي|Атсуги;35.443;139.369;84;132
Heihe;;;Хэйхэ;50.244;127.49;34;73
Mango;;;;22.828;86.216;77;125
Paramaribo;;;باراماريبو|Парамарибо;5.866;-55.167;154;240
Klungkung;;;Kloengkoeng;-8.533;115.4;74;119
Narayanganj;;;Narajanganj;23.614;90.503;11;27
NIA Valencia;;;Валенсия;7.906;125.094;132;195
Tongchuanshi;;;Тунгчуан;35.075;109.085;34;73
Concepción;;;Консепсион;-36.827;-73.05;32;70
Ramadi;;الرمادى;Al-Ramadi|Al-Rumadi|Ar Ramadi|Рамади;33.421;43.308;78;126
Paradise;;;بارادايس|Парадайс;36.097;-115.147;172;265
Tacoma;;;تاكوما|Такома;47.253;-122.444;172;265
Mainz;;;مائنز|Майнц;49.982;8.28;42;83
Velikiy Novgorod;Великий Новгород;;نوفغورود العظيمة;58.521;31.271;143;103
Sungai Buloh;;;Sungai Buluh;3.21;101.561;117;179
Puerto Princesa;;;بورتوبرنسس|Пуерто Принсеса;9.739;118.735;132;195
Xintai;;;;35.901;117.752;34;73
El Tigre;;;;8.889;-64.253;175;273
Haeju;;;هاجو|Хэджу;38.041;125.715;89;137
Formosa;;;فارموسا|Формоса;-26.185;-58.173;5;6
Ikire;;;;7.37;4.186;122;185
La Ceiba;;;Ла Сейба;15.76;-86.782;70;114
Tilburg;;;Тилбург;51.556;5.091;124;187
Ba Dinh;;;;21.037;105.827;176;247
Murwāra;;;;23.838;80.394;77;125
Moshi;;;موشي|Моши;-3.35;37.333;169;255
Kanchipuram;;;كانتشيبورام|Канчипурам;12.835;79.7;77;125
Sousse;;سوسة;Hadrumetum|QSO|Sousa|Сусс;35.825;10.637;165;251
Tuluá;;;تولوآ|Тулуа;4.085;-76.195;35;76
Soyo;;;Сойо;-6.135;12.369;4;4
Sóc Trăng;;;سوك ترانج|Сок Чанг;9.6;105.972;176;122
Kankan;;;KNN|Kankanas|Канкан;10.385;-9.306;63;107
Shakhty;Шахты;;شاختاي;47.719;40.216;143;103
Mbarara;;;مبارارا|Мбарара;-0.605;30.649;171;258
Olongapo;;;;14.829;120.283;132;195
Ibarra;;;إيبارا|Ибарра;0.349;-78.125;47;88
Banja Luka;;;BNX|Bagnaluka|Bana Luka|بانيا لوكا|Баня Лука;44.779;17.206;9;25
Rufisque est;;;;14.716;-17.273;152;238
Neyshābūr;;;Nejsaburo|Neyshabur|Nichapur|نيسابور|Нишапур;36.213;58.796;79;127
Sāveh;;;Sava|Saveh|ساوه|Сава;35.021;50.357;79;127
Wuxue;;;;29.851;115.552;34;73
Chí Linh;;;;21.067;106.317;176;122
Campeche;;;كامبيتشي|Кампече;19.841;-90.517;116;170
Quận Ba;;;;10.775;106.686;176;122
Singrauli;;;Синграули;24.2;82.675;77;125
Fuencarral-El Pardo;;;;40.498;-3.731;52;93
Shevchenkivskyi;;;;50.464;30.466;170;256
Mirzāpur;;;Мирзапур;25.145;82.565;77;125
Oviedo;;;أوفييدو|Овиедо;43.36;-5.845;52;93
Bandar Seri Alam;;;Seri Alam|Seri Alam City;1.504;103.875;117;179
Sorong;;;Kota Sorong|SOQ|Соронг;-0.88;131.261;74;120
Messina;;;ميسينا|Мессина;38.194;15.553;81;129
Dehiwala-Mount Lavinia;;;Дехивала-Маунт-Лавиния;6.84;79.871;95;149
Kropyvnytskyi;;;Кропивницкий;48.508;32.266;170;256
Kharagpur;;;Харагпур;22.34;87.325;77;125
Kabinda;;;كابيندا|Кабинда;-6.138;24.482;27;64
Jacobabad;;;Dzhejkobabad|JAG|Джейкобабад;28.282;68.438;133;196
Tunduma;;;;-9.3;32.767;169;255
Binangonan;;;;14.465;121.193;132;195
Oberhausen;;;أوبرهاوزن|Оберхаузен;51.478;6.862;42;83
Chon Buri;;;شون بوري|Чон Бури;13.362;100.983;161;247
Santa Luzia;;;Санта-Лузия;-19.77;-43.851;20;44
Prokop’yevsk;Прокопьевск;;;53.915;86.719;143;217
Samambaia;;;;-15.882;-48.104;20;44
Erfurt;;;إرفورت|Ерфурт;50.977;11.035;42;83
Esmeraldas;;;;0.959;-79.654;47;88
Terrassa;;;Террасса;41.567;2.017;52;93
Barking;;;;51.533;0.083;58;101
Wuhai;;;Ухай;39.684;106.816;34;73
Khuzdar;;;KDD|Khozdar|خضدار;27.812;66.611;133;196
Imperatriz;;;Императриз;-5.526;-47.492;20;39
Koutiala;;;KTX|Kucala|Кутиала;12.387;-5.465;107;161
Eluru;;;إيلورو|Елуру;16.713;81.104;77;125
Rāniganj;;;;17.428;78.494;77;125
San Pedro de Macorís;;;سان بيدرو دي ماكوريس|Сан-Педро-де-Макорис;18.454;-69.309;45;86
Galaţi;;;غالاتس|Галатс;45.437;28.05;141;206
Badalona;;;بادالونا|Бадалона;41.45;2.247;52;93
Mokotów;;;Мокотув;52.193;21.035;134;197
Taiping;;;Bandar Taiping|TPG|Taipeng|Тайпин;4.85;100.733;117;179
Yintai;;;;35.115;109.097;34;73
Yamuna Nagar;;;;30.128;77.284;77;125
Cabo de Santo Agostinho;;;;-8.288;-35.029;20;36
Arakawa;;;;35.738;139.78;84;132
Jamaica;;;;40.691;-73.806;172;260
Buenavista;;;;19.608;-99.169;116;169
Gilgit;;;GIL|Nkilnkit|كلكت|Гилгит;35.919;74.312;133;196
Rybinsk;Рыбинск;;رايبانسك;58.046;38.838;143;103
Santa Rosa;;;Санта-Роса;14.312;121.111;132;195
Trondheim;;;تروندهايم|Тронхейм;63.43;10.395;125;188
Raurkela Industrial Township;;;;22.2;84.862;77;125
Porlamar;;;Порламар;10.958;-63.87;175;273
San Bernardino;;;Сан Бернардино;34.108;-117.29;172;265
Ciudad Acuña;;;Сиудад Акуня;29.323;-100.952;116;172
Oulu;;;أولو|Оулу;65.012;25.468;54;97
Sinop;;;;-11.864;-55.502;20;45
Bidar;;;Бидар;17.908;77.515;77;125
Vykhino-Zhulebino;Выхино-Жулебино;;;55.702;37.812;143;103
Lutsk;Луцк;;لوتسك;50.758;25.35;170;256
La Ceiba;;;Ла Сейба;15.767;-86.833;70;114
San Cristóbal de las Casas;;;;16.73;-92.638;116;170
Zelenograd;Зеленоград;;;55.983;37.181;143;103
Archway;;;;51.567;-0.134;58;101
Wangsa Maju;;;Hawthornden|Wangsa;3.201;101.74;117;179
Salt Lake City;;;سالت ليك|Солт Лейк Сити;40.761;-111.891;172;266
Biysk;Бийск;;;52.534;85.197;143;216
Novi Sad;;;نوفي ساد|Нови Сад;45.252;19.837;142;207
Jinzhou;;;Цзиньчжоу;39.1;121.717;34;73
Jiutepec;;;;18.881;-99.178;116;169
Longgang;;;;22.723;114.263;34;73
Monclova;;;Монклова;26.907;-101.421;116;171
Tân An;;;تان آن|Тан Ан;10.536;106.414;176;122
Ma On Shan;;;;22.406;114.241;69;113
Commonwealth;;;;14.697;121.08;132;195
Huntsville;;;هنتسفيل|Хантсвилл;34.73;-86.586;172;259
Jabaquara;;;;-23.651;-46.646;20;44
Ziguinchor;;;ZIG|Zighinkor|Zigincor|زيغنشور|Зигиншор;12.568;-16.273;152;238
Kŭlob;Куляб;;Кӯлоб|Kulab|Kuljab|Kulob|Kulyab|TJU;37.915;69.785;162;248
Citeureup;;;Citeurep|Tjiteureup;-6.486;106.882;74;118
Centralniy;Центральный;;;59.931;30.361;143;103
Sa Dec;;;;10.291;105.756;176;122
Kure;;;كورشي|Куре;34.232;132.567;84;132
Shagamu;;;Sagamu;6.848;3.646;122;185
Bnei Brak;;;بنى براك|Бней Берак;32.081;34.834;76;124
Khouribga;;خريبكة;Khouribja|Kouriga;32.881;-6.906;102;156
Yingtan;;;Интань;28.233;117.0;34;73
Des Moines;;;دي موين|Дэс Мойнс;41.601;-93.609;172;259
Çiğli;;;Bosnaklar|Buyukcigli|Cigli;38.496;27.07;166;252
Marcory;;;;5.312;-3.994;31;69
Gojra;;;Godzhra|Godzra|Gogra|جوجرا|Годжра;31.149;72.683;133;196
Cartagena;;;كارتاخينا|Картагена;37.602;-0.984;52;93
Quevedo;;;Кеведо;-1.029;-79.463;47;88
Oakville;;;أوكفيل|Оквилл;43.45;-79.683;26;56
Pasuruan;;;Kota Pasuruan|Pasoeroean;-7.645;112.907;74;118
Naz̧arābād;;;Nazarabad|Nazarabad-e Bozorg|نظر آباد;35.954;50.606;79;127
Munger;;;Мангер;25.375;86.475;77;125
Jacareí;;;Жакареи;-23.305;-45.966;20;44
Jerez de la Frontera;;;شريش|Херез де ла Фронтера;36.686;-6.136;52;93
El Jadida;;الجديدة;Al Jadida|Al Yadida|Al-Djadida|Эль-Джадида;33.257;-8.509;102;156
Zitong;;;;30.178;105.83;34;73
Loa Janan;;;Loa Djanan;-0.583;117.095;74;119
Târgu Mureş;;;تارغو موريس|Търгу Муреш;46.542;24.557;141;206
Fontana;;;فونتانا|Фонтана;34.092;-117.435;172;265
Rancagua;;;رانكاجوا|Ранкагуа;-34.169;-70.741;32;70
Zhubei;;;Чжубэй;24.838;121.008;168;254
Mallawī;;ملوي;Mallauri|Mallavi|Mallawi|Маллави;27.733;30.841;49;90
Cape Coast;;;Кейп-Кост;5.105;-1.247;61;105
Bukit Mertajam;;;Boukit Mertatzam|Bukit Mertadzamas|بوكيت ميرتاجام|Букит-Мертаджам;5.363;100.467;117;179
Lipa City;;;Липа;13.941;121.163;132;195
Lanús;;;لانوس|Ланус;-34.708;-58.391;5;5
Lübeck;;;لوبك|Либек;53.869;10.687;42;83
Luojiang;;;;31.305;104.505;34;73
Sepang;;;Xue bang|Сепанг;2.693;101.75;117;179
Cobán;;;Кобан;15.47;-90.375;66;110
Maricá;;;;-22.919;-42.819;20;44
Cao Lãnh;;;كاو لانه|Као Ланх;10.46;105.633;176;122
Isesaki;;;إسيساكي|Исесаки;36.317;139.2;84;132
Sabadell;;;;41.543;2.109;52;93
Jaraguá;;;;-23.441;-46.738;20;44
Taito;;;;35.707;139.779;84;132
Nandyāl;;;;15.478;78.484;77;125
Santa Cruz de Tenerife;;;سانتا كروث دي تينيريفه|Санта Круз де Тенерифе;28.468;-16.255;52;94
Panchkula;;;بانتشكولا|Панчкула;30.695;76.85;77;125
Modesto;;;موديستو|Модесто;37.639;-120.997;172;265
Panabo;;;بانابو|Панабо;7.308;125.684;132;195
Lijiang;;;ليجيانج|Лицзян;26.869;100.221;34;73
Konibodom;Канибадам;;Канібадам|Конибодом|Kanibadam|Konibodomas;40.294;70.431;162;248
Hailar;;;Хайлар;49.2;119.7;34;73
Itaquera;;;;-23.532;-46.444;20;44
Kabankalan;;;;9.984;122.814;132;195
Burhānpur;;;;21.309;76.23;77;125
Abha;;أبها;AEbha|AHB|Abga|Абха;18.216;42.505;145;231
Ternate;;;Kota Ternate|Тернате;0.791;127.384;74;120
Burgas;;;بورغاس|Бургас;42.507;27.469;14;30
Pskov;Псков;;بسكوف;57.819;28.332;143;103
Morvi;;;;22.817;70.838;77;125
Daliang;;;Далян;22.841;113.25;34;73
Quilicura;;;Киликура;-33.368;-70.714;32;70
Beni Mellal;;بني ملال;Ayt Mellal|BEM|Bani Mallal|Бени-Меллаль;32.337;-6.35;102;156
Ashuganj City;;;Ashuganj|Ashuganj City  Bangladesh;24.04;91.012;11;27
Sidi Bel Abbes;;سيدي بلعباس;BFW|Sid Bel Abbes|Sidi Bel Abbas|Сиди Бел Абес;35.19;-0.631;46;87
Arroyo Naranjo;;;;23.038;-82.377;37;78
Jebel Ali;;جبل علي;;25.003;55.108;0;0
Bogra;;;Bogora|Богра;24.851;89.371;11;27
Kostanay;Костанай;;Кустанай|Кустанај|Қостанай|KSN|Kostanai|Kostanaj|Kostanajus|Kustanai|كوستناي;53.214;63.625;92;146
Richmond;;;ريتشموند|Ричмонд;49.17;-123.137;26;55
Rochester;;;روتشستر|Рочестер;43.155;-77.616;172;260
Banjar;;;Bandjar;-7.196;107.431;74;118
Kanggye;;;كانجيه|Канге;40.969;126.585;89;137
Chungju;;;تشنغجو|Чхунджу;36.977;127.929;90;138
Anand;;;آنند|Ананд;22.553;72.955;77;125
São Leopoldo;;;Сао Леополдо;-29.76;-51.147;20;44
Bade;;;Бадэ;24.93;121.284;168;254
Luziânia;;;;-16.253;-47.95;20;44
Oruro;;;أورورو|Оруро;-17.972;-67.093;19;35
Bachuan;;;;29.849;106.05;34;73
La Romana;;;لا رومانا|Ла-Романа;18.423;-68.966;45;86
Shashamane;;;;7.2;38.6;53;96
Hangu;;;Ханга;39.249;117.789;34;73
Ongole;;;Онголе;15.504;80.045;77;125
Pamplona;;;بنبلونة|Памплона;42.817;-1.643;52;93
Maryvale;;;;33.502;-112.178;172;264
Gangneung;;;Каннын;37.753;128.872;90;138
Portsmouth;;;بورتسموث|Портсмут;50.799;-1.091;58;101
Gandajika;;;;-6.745;23.953;27;64
Gunan;;;;29.023;106.648;34;73
Phan Rang-Tháp Chàm;;;فان رانج-ثاب تشام|Фан Ранг-Тхап Чам;11.564;108.989;176;122
Ciputat;;;Tjipoetat|Tjiputat;-6.237;106.696;74;118
Kasangati;;;;0.438;32.602;171;258
Arlington;;;Арлингтон;38.881;-77.104;172;260
Bishoftu;;;;8.752;38.978;53;96
Nishi-Tokyo-shi;;;;35.725;139.538;84;132
Changam-ch’on;;;;40.606;128.782;89;137
Bila Tserkva;;;بيلا تسيركفا|Била Церква;49.799;30.116;170;256
Oxnard;;;أوكسنارد|Окснард;34.197;-119.177;172;265
Ciampea;;;Campea|Tjampea;-6.555;106.701;74;118
Hurghada;Хургада;الغردقة;Al Ghardaqah|Al-Ghardaqa|Al-Ghurdaqah;27.257;33.813;49;90
Móstoles;;;موستولس|Мостолес;40.322;-3.865;52;93
Columbus;;;كولومبوس|Колумбус;32.461;-84.988;172;260
Mantilla;;;;23.068;-82.341;37;78
Dosquebradas;;;;4.839;-75.667;35;76
Toledo;;;Толедо;10.377;123.639;132;195
Turku;Турку;;توركو;60.451;22.269;54;97
Worcester;;;ورسستر|Уорсестэр;42.263;-71.802;172;260
Pagadian;;;باجاديان|Пагадиан;7.826;123.437;132;195
Epworth;;;;-17.89;31.148;181;277
San Felipe;;;سان فيليب|Сан-Фелипе;10.34;-68.743;175;273
Dinajpur;;;;25.627;88.638;11;27
Hosapete;;;Хоспет;15.27;76.387;77;125
Việt Yên;;;Вьетйен;21.267;106.133;176;122
Ifakara;;;;-8.133;36.683;169;255
Sumbe;;;سومبي|Сумбе;-11.206;13.844;4;4
Ségou;;;SZU|Segi|Segou|سيجو|Сегу;13.44;-6.259;107;161
Kon Tum;;;;14.355;108.008;176;122
Itabuna;;;Итабуна;-14.786;-39.28;20;41
Latacunga;;;لاتاكونغا|Латакунга;-0.934;-78.615;47;88
Nāngloi Jāt;;;;28.68;77.068;77;125
Kishiwada;;;Кисивада;34.467;135.367;84;132
Jinghong;;;;22.003;100.77;34;73
Mdantsane;;;;-32.933;27.777;179;275
Bobruysk;Бобруйск;;;53.147;29.205;24;53
Gorontalo;;;GTO|Горонтало;0.537;123.062;74;119
Itaim Paulista;;;;-23.503;-46.386;20;44
São Carlos;;;ساو كارلوس|Сао Карлос;-22.017;-47.891;20;44
Qā’em Shahr;;;Qa'em Shahr|Shahabad|Shahi|قائم شهر;36.467;52.868;79;127
Shikarpur;;;;27.956;68.638;133;196
Gongheyong;;;;22.759;113.795;34;73
Linz;Линц;;لنز;48.306;14.286;6;16
Dhangaḍhi̇̄;;;Дхангадхи;28.702;80.59;126;189
Nanchuan;;;;29.152;107.103;34;73
Córdoba;;;Кордова;18.884;-96.926;116;169
Bishan;;;;29.595;106.225;34;73
Biskra;;بسكرة;BSK|Biskira|Бискра;34.85;5.728;46;87
Xizhi;;;Сичжи;25.066;121.66;168;254
Yanghang;;;;31.37;121.437;34;73
Gaoping;;;;30.776;106.103;34;73
Trieste;;;إسطاجانكو|Триест;45.65;13.777;81;129
Mpanda;;;مبندا;-6.344;31.07;169;255
Moreno Valley;;;مورينو فالى|Морено Вали;33.938;-117.231;172;265
Secunderabad;;;Секундерабад;17.504;78.543;77;125
Punggol;;;;1.414;103.907;148;234
Sodo;;;;6.86;37.762;53;96
Zliten;;زليتن;Isliten|Izliten|QZL|Злитен;32.467;14.569;101;155
Padua;;;بادوفا|Падуа;45.408;11.886;81;129
Karnaphuli;;;;22.691;92.235;11;27
Las Tunas;;;لاس توناس|Лас Тунас;20.961;-76.952;37;78
Matsue;;;ماتسوئه|Матсуе;35.483;133.05;84;132
Bayamón;;;بايامون|Баямон;18.399;-66.156;135;198
Gimpo-si;;;;37.624;126.714;90;138
Lauro de Freitas;;;;-12.894;-38.327;20;41
Deoghar;;;دوغار|Деогар;24.49;86.699;77;125
Fianarantsoa;;;فياناراتسوا|Фианаранцуа;-21.453;47.086;105;159
Vasyl'evsky Ostrov;Васильевский остров;;;59.941;30.254;143;103
Sobral;;;Собрал;-3.686;-40.35;20;39
Chāndpur;;;Chadpur|Chandpur;23.227;90.654;11;27
Atsiaman;;;Ачиаман;5.698;-0.328;61;105
Bandundu Province;;;استان باندونو|Бандунду;-3.317;17.381;27;65
Osmaniye;;;Asmanie|Cebelibereket|Gebelibereket|عثمانية|Османие;37.074;36.248;166;252
Bābol;;;Babol|Babol'|Babul|بابل|Баболь;36.551;52.679;79;127
Cabo San Lucas;;;كابو سان لوكاس|Кабо Сан Лукас;22.891;-109.912;116;175
Little Rock;;;ليتل روك|Литл Рок;34.746;-92.29;172;259
Çorlu;;;Charlu|Chorlu|Corlu|تشورلو|Чорлу;41.161;27.801;166;252
Madiun;;;Kota Madiun|Madioen;-7.63;111.524;74;118
Iringa;;;إيرينغا|Иринга;-7.767;35.7;169;255
Debrecen;;;دبرتسن|Дебрецен;47.532;21.624;73;117
Chāpra;;;Чапра;25.78;84.747;77;125
Motijheel;;;;23.728;90.419;11;27
Barishal;;;BZL|Barisal|Barisal Sadar|باريشال|Барисал;22.705;90.37;11;27
Richmond Hill;;;ريتشموند هيل|Ричмонд Хил;43.871;-79.437;26;56
Fayetteville;;;فاييتفيل|Файетвил;35.053;-78.878;172;260
Al Khums;;الخمس;Al Hums|Al Jums|Аль-Хумс;32.649;14.262;101;155
Huntington Beach;;;هونتينغتون بيتش|Хантингтон Бич;33.66;-117.999;172;265
Favoriten;;;;48.161;16.382;6;16
Koronadal;;;كورونادال|Коронадаль;6.503;124.847;132;195
Geneva;Женева;;جنيف;46.202;6.146;30;68
Tallahassee;;;تالاهاسي|Таллахасси;30.438;-84.281;172;260
Swindon;;;سويندون|Свиндон;51.558;-1.781;58;101
Rengasdengklok;;;;-6.159;107.298;74;118
Rio Claro;;;;-22.411;-47.561;20;44
Cajamarca;;;كاخامركا|Кахамарка;-7.164;-78.5;130;193
Townsville;;;تاونسفيل|Таунсвилл;-19.266;146.806;7;21
Thanh Khê;;;;16.071;108.191;176;122
La Pintana;;;Ла Пинтана;-33.583;-70.634;32;70
Daşoguz;Дашогуз;;Дасогуз|Дашагуз|Дашоғыз|Dashaguz|Dashhowuz|Dashkhovuz|Dashoguz|Dashogyz|Dashowuz|داسوغوز;41.836;59.967;164;250
Yonkers;;;يونكيرس|Йонкерс;40.93;-73.898;172;260
Glendale;;;غلينديل|Глендейл;34.143;-118.255;172;265
Dadu;;;DDU;26.73;67.777;133;196
Arba Minch;;;Арба-Мынч;6.033;37.55;53;96
Petropavl;Петропавловск;;Петропавел|Петропавл|Петропавловськ|Kazakh|Kizilyar|PPK|Petropavel|Petropavla|بتروبافل;54.873;69.151;92;144
Lhokseumawe;;;Kota Lhokseumawe|LSW|Lho'seumawe|Локсеумаве;5.18;97.151;74;118
Cypress;;;سايبرس;29.969;-95.697;172;259
Khandwa;;;Кандва;21.824;76.351;77;125
Aurora;;;Аврора;41.761;-88.32;172;259
Puri;;;Пури;19.798;85.825;77;125
Morena;;;Морена;26.499;77.995;77;125
Nicosia;Никосия;;نيقوسيا;35.173;33.354;40;81
Brescia;;;بريشيا|Брешиа;45.536;10.215;81;129
Nasīm Shahr;;;Akbarabad|Nasim Shahr|نسيم شهر;35.565;51.163;79;127
Nasimshahr;;;;35.565;51.158;79;127
Ugep;;;;5.809;8.081;122;185
Kamina;;;كامينا|Камина;-8.735;24.998;27;64
Yanbu;;ينبع;YNB|Yambo;24.09;38.062;145;231
Nagareyama;;;ناغاره ياما|Нагареяма;35.856;139.903;84;132
Charleroi;;;شارلروآ|Шарлероа;50.411;4.444;12;28
Lạng Sơn;;;لانج سون|Лангсон;21.853;106.761;176;247
Talhar;;;;24.885;68.814;133;196
São José;;;;-28.213;-49.164;20;44
Nyingchi;;;;29.649;94.355;34;73
Yuen Long San Hui;;;;22.433;114.033;69;113
Yuen Long;;;;22.445;114.026;69;113
Sumedang;;;Soemadang|Soemedang;-6.859;107.916;74;118
Gyānpur;;;;25.333;82.466;77;125
Az Zāwīyah;;الزاوية;Az Zawiya|Az Zawiyah|Az Zawiyah al Gherbiyah|Эз-Завия;32.757;12.728;101;155
Salé Al Jadida;;;;33.997;-6.74;102;156
Bandar Sunway;;;Sunway|Sunway City;3.069;101.607;117;179
Bandar Utama;;;;3.148;101.614;117;179
Bukit Jalil;;;;3.049;101.68;117;179
Chakwama;;;;11.56;9.664;122;185
Qadirpur Ran;;;;30.292;71.672;133;196
Dajal;;;;29.558;70.376;133;196
Severnyy;Северный;;;55.936;37.549;143;103
El Dibir;;;;11.767;51.217;153;239
Rayon KTZ;;;Район ХТЗ;49.943;36.37;170;256
Beiliu;;;;22.707;110.349;34;73
Sirjan;;;SYJ|Sa'idabad|Sircan|سيرجان|Сирджан;29.451;55.681;79;127
Iquique;;;إيكيكي|Икике;-20.213;-70.15;32;70
Thuận Thanh;;;;21.046;106.079;176;247
Balakovo;Балаково;;بالاكوفو;52.026;47.797;143;212
Armavir;Армавир;;أرمافير;44.998;41.115;143;103
Yachiyo;;;ياتشيو|Ячиё;35.735;140.124;84;132
Saidpur;;;SPD|Syedpur;25.778;88.892;11;27
Quận Bốn;;;;10.767;106.706;176;122
Arīsh;;العريش;AAC|Al 'Arish|Al Arish|Ариш;31.132;33.798;49;90
Rawang;;;Wan Nao;3.321;101.577;117;179
Dudley;;;Дъдли;52.5;-2.083;58;101
Mushin;;;Mushin Halt;6.528;3.354;122;185
Yuzhno-Sakhalinsk;Южно-Сахалинск;;يوجنو-ساخالينسك;46.954;142.736;143;227
Hagen;;;هاجن|Хаген;51.361;7.472;42;83
Salatiga;;;;-7.332;110.493;74;118
Guacara;;;;10.226;-67.877;175;273
Valparaíso de Goiás;;;;-16.066;-47.979;20;44
Khūy;;;KHY|Khoi|Khowy;38.55;44.952;79;127
Gliwice;;;غليفيتسه|Гливице;50.298;18.677;134;197
Changji;;;سانجى|Чанцзи;44.008;87.305;34;74
Kodaira;;;;35.726;139.485;84;132
Plano Piloto;;;;-15.794;-47.883;20;44
Amarillo;;;أماريلو|Амарилло;35.222;-101.831;172;259
Bulandshahr;;;بلندشهر|Буландшахр;28.404;77.858;77;125
Lusail;;;;25.418;51.508;139;204
Aberdeen;;;أبردين|Абердин;57.144;-2.098;58;101
Taranto;;;تارانتو|Таранто;40.464;17.247;81;129
Capiatá;;;;-25.355;-57.445;138;203
Zango;;;;-9.012;13.384;4;4
Duyun;;;Дуюн;26.267;107.517;34;73
Naivasha;;;نايفاشا|Наиваша;-0.714;36.433;85;133
Kaiyuan;;;Кайюань;23.698;103.304;34;73
Rzeszów;;;جيشوف|Ржешув;50.041;21.999;134;197
Rostock;;;روستوك|Росток;54.089;12.14;42;83
Parma;;;بارما|Парма;44.799;10.326;81;129
Sibu;;;Fort Brooke|SBW|Siboe|سيبو|Сибу;2.3;111.817;117;180
Arnavutköy;;;Arnavutkoy;41.184;28.74;166;252
Itami;;;إتامي|Итами;34.784;135.401;84;132
Mentougou;;;;39.938;116.093;34;73
Bhind;;;;26.567;78.787;77;125
Akron;;;آكرون|Акрон;41.081;-81.519;172;260
Talca;;;تالكا|Талка;-35.423;-71.65;32;70
Kassel;;;كاسل|Кассель;51.317;9.5;42;83
Ciudad Madero;;;Сиудад Мадеро;22.247;-97.837;116;171
Sawangan;;;;-6.403;106.774;74;118
Gemena;;;جمنا|Гемена;3.257;19.772;27;65
Bhālswa Jahangirpur;;;;28.736;77.167;77;125
Lushui;;;;25.823;98.859;34;73
Bīrjand;;;Birdjand|Birdschand|Birdzhend|بيرجند|Бирдженд;32.866;59.221;79;127
Toruń;;;تورون|Торун;53.014;18.598;134;197
Almería;;;ألمرية|Алмерия;36.838;-2.46;52;93
Jijiang;;;;29.29;106.25;34;73
Ahmadpur East;;;Ahmadpur|Ahmedpur East|شرق أحمدبور|Ахмадпур Ист;29.143;71.258;133;196
Huánuco;;;هوانوكو|Уануко;-9.929;-76.24;130;193
Higashihiroshima;;;;34.409;132.737;84;132
İzmit;;;Astacus|Cocaeli|Ismid|إزميت|Измит;40.765;29.929;166;252
Reims;;;رانس|Ремс;49.265;4.029;56;99
Hanfeng;;;;31.169;108.403;34;73
Vancouver;;;فانكوفر|Ванкувер;45.639;-122.661;172;265
Birmingham;;;برمنغهام|Бирмингам;33.521;-86.802;172;259
Laayoune;;العيون;Aaium|Aaiun|Aiun|Эль-Аюн;27.142;-13.188;50;91
Khammam;;;خامام|Кхаммам;17.248;80.144;77;125
H̱olon;;;حولون|Холон;32.01;34.779;76;124
Middelburg;;;مدلبورخ|Мидделбург;-25.775;29.465;179;275
Icheon-si;;;;37.279;127.442;90;138
Khirdalan;Хырдалан;;Hirdalan|Khurdalan|خيردالان;40.448;49.755;8;24
Phra Pradaeng;;;;13.659;100.534;161;247
Moundou;;;MQQ|Mondou|Mondu|مؤندؤ|Мунду;8.574;16.077;159;245
Sambhal;;;سامبال|Самбал;28.585;78.57;77;125
Bhiwāni;;;;28.793;76.14;77;125
Engels;Энгельс;;;51.484;46.105;143;212
Ciudad Lázaro Cárdenas;;;Ласаро-Карденас;17.963;-102.199;116;169
Mocuba;;;;-16.837;36.986;118;181
Hetauda;;;Хетауда;27.428;85.032;126;189
Durrës;;;DUH|Drac|Drach|دراج|Дуррес;41.324;19.455;2;2
Suzuka;;;سوزوكا|Сузука;34.883;136.583;84;132
Hub;;;;25.026;66.885;133;196
La Plata;;;لابلاتا|Ла Плата;-34.921;-57.954;5;5
Janakpur;;;جانكبور|Жанакпур;26.729;85.926;126;189
Kamirenjaku;;;Митака;35.694;139.555;84;132
Panvel;;;;18.989;73.11;77;125
Peicheng;;;;34.736;116.925;34;73
Maharagama;;;Махарагама;6.848;79.927;95;149
Montgomery;;;مونتغومري|Мантгомеры;32.367;-86.3;172;259
Liège;Льеж;;لييج;50.634;5.567;12;28
Kumagaya;;;كوماغايا|Кумагая;36.135;139.39;84;132
Guri-si;;;;37.599;127.139;90;138
Ambāla;;;;30.361;76.798;77;125
Grand Rapids;;;Гранд Рапидс;42.963;-85.668;172;263
Prato;;;براتو|Прато;43.88;11.097;81;129
Kumarapalayam;;;;11.445;77.711;77;125
Butwāl;;;بوتوال|Бутвал;27.691;83.453;126;189
Dhirkot;;;;34.039;73.577;133;196
Kayes;;;KYS|Kaes|Kagies|كايس|Кайес;14.448;-11.444;107;161
Bontang;;;BXT|Kota Bontang;0.132;117.485;74;119
Kafr ash Shaykh;;كفر الشيخ;Kafr al-Sheikh|Kafr el-Sheikh;31.112;30.94;49;90
Tébessa;;تبسة;TEE|Tebesa|Tebessa|Тебесса;35.404;8.124;46;87
Kuala Kubu Baharu;;;Kuala Kubu|Kuala Kubu Bahru;3.564;101.658;117;179
Karuri;;;;-1.176;36.756;85;133
Karuri;;;;-0.7;37.183;85;133
Manéah;;;Manea|Maneah;9.733;-13.417;63;107
Severodvinsk;Северодвинск;;سفرودفنسك;64.558;39.83;143;103
Kowloon City Centre;;;;22.33;114.189;69;113
Matuga;;;;-4.168;39.571;85;133
Düzce;;;Djuzdzhe|Duezce|Dusje|دوزجة;40.839;31.164;166;252
Nnewi;;;Newi|Nnjuvi|Ннюви;6.02;6.917;122;185
Yamaguchi;;;ياماغوتشي|Ямагути;34.183;131.467;84;132
Alcalá de Henares;;;ألكالا دي إيناريس|Алкала де Енарес;40.482;-3.36;52;93
Başakşehir;;;;41.106;28.791;166;252
Ezhou;;;;30.4;114.833;34;73
Zhengding;;;;38.145;114.566;34;73
Būkān;;;Bokan|Bowkan|Bukan|Букан;36.521;46.209;79;127
Taguatinga;;;;-15.833;-48.055;20;44
Braga;;;براغا|Брага;41.551;-8.423;137;201
Garhi Khairo;;;;28.057;67.979;133;196
Luanshya;;;Луаншья;-13.137;28.417;180;276
Padalarang;;;;-6.838;107.473;74;118
Bang Khae;;;;13.693;100.408;161;247
Bago City;;;باجو|Баго;10.533;122.833;132;195
Yongchuan;;;;29.354;105.894;34;73
Uji;;;يوجي|Удзи;34.89;135.803;84;132
Machilīpatnam;;;;16.187;81.139;77;125
Hepu;;;;21.659;109.2;34;73
Aihui;;;;49.979;127.481;34;73
Hyesan;;;هيسان|Хёсан;41.402;128.178;89;137
Bayamo;;;بايامو|Байамо;20.374;-76.643;37;78
Kielce;;;كيلسي|Келце;50.87;20.628;134;197
Pār Naogaon;;;Naogaon|Par Naogaon;24.804;88.949;11;27
Fuding;;;;27.327;120.214;34;73
Nossa Senhora do Socorro;;;;-10.855;-37.126;20;37
Castanhal;;;Кастаньял;-1.294;-47.926;20;38
Cidade Tiradentes;;;;-23.585;-46.401;20;44
Zabrze;;;زابجه|Забже;50.325;18.786;134;197
Hamilton;;;هاملتن|Хамилтон;-37.783;175.283;127;190
Bojnūrd;;;BJB|Bodzhnurd|Bojnord|بجنورد|Боджнурд;37.475;57.329;79;127
Surulere;;;QSL|Sufu-Lere|Suru-Lere;6.502;3.358;122;185
Humen;;;Хумэнь;22.819;113.673;34;73
Benfica;;;;-8.944;13.164;4;4
Hat Yai;;;هات ياي|Хатъяй;7.008;100.477;161;247
Haicheng;;;;40.852;122.748;34;73
Curug;;;Tjoeroeg|Tjurug;-6.266;106.556;74;118
Barrancabermeja;;;Барранкабермеха;7.065;-73.855;35;76
Zlatoust;Златоуст;;زلاتؤوست;55.172;59.655;143;208
Mukono;;;;0.353;32.755;171;258
Angren;Ангрен;;Angrenas|Angrenshakhtstroy|Turk|Turn;41.017;70.144;174;272
Ciudad del Carmen;;;Сьюдад-дель-Кармен;18.646;-91.83;116;170
Nova Friburgo;;;Нова Фрибурго;-22.282;-42.531;20;44
Khairpur Mir’s;;;Khaipur|Khairpur|Khairpur Mir's|Хайрпура;27.529;68.759;133;196
Business Bay;;;;25.185;55.27;0;0
Khujand;Худжанд;;Ходжент|Хужант|Хуҷанд|Хӯҷвнд|Choedzjand|Chudschand|Chudzandas|Chudzjand|Hodjent|Hucand|خجند;40.283;69.622;162;248
Peoria;;;بيوريا|Пеория;33.581;-112.237;172;264
Ashaiman;;;آشيامان|Ашаиман;5.7;-0.035;61;105
Tanjungbalai;;;Tandjoengbalai|Tandjungbalai;2.967;99.8;74;118
Providence;;;بروفيدنس|Провиденс;41.824;-71.413;172;260
Mahesāna;;;;23.599;72.385;77;125
Knoxville;;;نوكسفيل|Ноксвилл;35.961;-83.921;172;260
Rangel;;;;-8.826;13.263;4;4
Fuenlabrada;;;فوينلابرادا|Фуенлабрада;40.284;-3.794;52;93
Hino;;;هينو|Хино;35.673;139.4;84;132
Jhelum;;;Alessandria Bucefala|Dzelam|Dzelamas|جهلم|Джелам;32.934;73.731;133;196
Mahbūbnagar;;;;16.744;77.986;77;125
Beipiao;;;;41.792;120.779;34;73
Pak Kret;;;;13.912;100.498;161;247
Cẩm Phả;;;كام فا|Камфа;21.01;107.273;176;247
Al Fallūjah;;الفلوجة;Al Falluja|Al Fallujah|Al Falooja|Эль-Фаллуджа;33.349;43.786;78;126
Jinshanlu;;;ئالتاي|Алтай;47.85;88.133;34;74
Ise-Ekiti;;;Ise;7.465;5.423;122;185
Kofu;;;كوفو|Кофу;35.667;138.567;84;132
Numazu;;;نامازو|Нумазу;35.1;138.867;84;132
Jōetsu;;;جويتسو|Йоецу;37.148;138.236;84;132
Planaltina;;;;-15.618;-47.649;20;44
Sunrise Manor;;;سنرايز مانور|Санрайз-Мэнер;36.211;-115.073;172;265
Sambalpur;;;Самбалпур;21.465;83.976;77;125
Syzran;Сызрань;;;53.158;48.468;143;210
Danshui;;;;25.172;121.443;168;254
Bytom;;;Бытом;50.348;18.933;134;197
Mwene-Ditu;;;Мвене-Диту;-7.009;23.453;27;64
Panalanoy;;;;11.251;125.006;132;195
Santarém;;;Сантарем;-2.443;-54.708;20;40
Guixi;;;;30.334;107.345;34;73
Odawara;;;Одавара;35.256;139.16;84;132
Camaçari;;;Камасари;-12.697;-38.324;20;41
Labuan Bajo;;;Badjo|LBJ|Laboean Bajo|Лабуанбаджо;-8.496;119.888;74;119
Anjō;;;أنجو|Андзьо;34.958;137.081;84;132
Boyeros;;;Бойерос;23.007;-82.402;37;78
George;;;Джордж;-33.963;22.462;179;275
Tottori-shi;;;توتوري|Тоттори;35.5;134.233;84;132
Leganés;;;ليجانيس|Леганес;40.327;-3.764;52;93
Acarigua;;;Акаригуа;9.555;-69.196;175;273
Hosa’ina;;;;7.55;37.854;53;96
Sai Mai;;;;13.921;100.646;161;247
Yawnghwe;;;;20.66;96.934;108;162
Mabalacat City;;;;15.223;120.571;132;195
Riohacha;;;ريوهاتشا|Риоача;11.544;-72.907;35;76
Santa Bárbara d'Oeste;;;;-22.754;-47.414;20;44
Laizhou;;;;37.181;119.942;34;73
Rio Grande;;;Рио-Гранде;-32.035;-52.099;20;44
Grand Prairie;;;غراند براري|Гранд Прери;32.746;-96.998;172;259
Sorsogon;;;;12.974;123.993;132;195
Ait Melloul;;;;30.342;-9.504;102;156
Sutton;;;Саттон;51.35;-0.2;58;101
Shreveport;;;شريفبورت|Шревепорт;32.525;-93.75;172;259
Choa Chu Kang New Town;;;;1.383;103.75;148;234
Getafe;;;خيتافي|Хетафе;40.306;-3.733;52;93
Quận Năm;;;;10.756;106.667;176;122
Bhusawal;;;;21.044;75.785;77;125
Miraflores;;;;-12.113;-77.033;130;193
Alvorada;;;;-30.0;-51.076;20;44
Chilpancingo;;;تشيلبانسينجو|Чилпансинго;17.552;-99.501;116;169
Cachoeiro de Itapemirim;;;ايتابيميريم دي كاتشويرو|Кашуэйру-ди-Итапемирин;-20.849;-41.113;20;44
Donaustadt;;;;48.233;16.46;6;16
Pinar del Río;;;بينار ديل ريو|Пинар дел Рио;22.416;-83.697;37;78
Huixing;;;;29.684;106.615;34;73
Kırıkkale;;;Kirikale|Kirikkale|Kurukkale|كيركالي|Къръккале;39.845;33.506;166;252
Batumi;Батуми;;باطومي;41.641;41.631;59;102
Burlington;;;بيرلينجتون|Берлингтон;43.386;-79.837;26;56
Pābna;;;Pabna|Pabne|Пабне;24.006;89.237;11;27
Brownsville;;;براؤنزول|Браунсвилл;25.902;-97.497;172;259
Changyuan;;;;29.405;105.588;34;73
Cienfuegos;;;سينفويغوس|Сиенфуэгос;22.147;-80.448;37;78
Beersheba;;;بئر السبع|Беер Шева;31.252;34.791;76;124
El Oued;;الوادي;Al-Wadi|ELU|Ehl'-Uehd|Эль-Уэд;33.356;6.863;46;87
Overland Park;;;أوفرلاند بارك|Оверланд Парк;38.982;-94.671;172;259
Raebareli;;;راى بريلى|Рай-Барели;26.231;81.233;77;125
Shangri-La;;;Шангри-Ла;27.825;99.708;34;73
Springs;;;;-26.25;28.4;179;275
Newport News;;;Ньюпорт-Ньюс;36.98;-76.43;172;260
Yangcheng;;;;30.0;106.256;34;73
Mopti;;;MZI|Moptis|مبتي|Мопти;14.484;-4.183;107;161
Khuraybat as Sūq;;خريبة السوق;Kherbet Al-Souk|Khirbat al-Suq|Khirbat el-Suq;31.879;35.921;83;131
Zawiya;;الزاوية;Al Harah|El-Hara|Haraf Az Zawiyah;32.752;12.728;101;155
Zamora de Hidalgo;;;Самора-де-Идальго;19.984;-102.286;116;169
Haridwar;;;Харидвар;29.948;78.16;77;125
Ad-Damazin;;الدمازين;Ad Damazin|Damazin|Ад-Дамазин;11.789;34.359;146;232
Dunhuang;;;دونهوانغ|Дунхуан;40.167;94.683;34;73
Jing’an;;;;22.211;113.292;34;73
Le Havre;;;لو آور|Хавър;49.493;0.108;56;99
Verhunskyi;;;Вергунський;48.586;39.372;170;256
Phusro;;;;23.756;86.005;77;125
Donostia / San Sebastián;;;سان سباستيان|Сан-Себастьян;43.313;-1.975;52;93
Poza Rica de Hidalgo;;;Поза Рика де Идалго;20.533;-97.459;116;169
Bilbeis;;بلبيس;Belbeis|Bil'bejs|Bilbajs|Бильбейс;30.42;31.562;49;90
Roxas City;;;Рохас;11.585;122.751;132;195
Paris 20 Ménilmontant;;;;48.865;2.398;56;99
Kütahya;;;Cotiaeum|Cotyaeum|KZR|كوتاهية|Кютахья;39.424;29.983;166;252
Palopo;;;LLO|Paloppo;-2.993;120.197;74;119
Potsdam;;;بوتسدام|Потсдам;52.399;13.066;42;83
Modena;;;مودينا|Модена;44.648;10.925;81;129
Bolu;;;Balu|Boli|Bolou|بولو|Болу;40.736;31.606;166;252
Toyokawa;;;Тойокава;34.817;137.4;84;132
Adoni;;;Адони;15.628;77.275;77;125
Izumi;;;;34.483;135.433;84;132
Santa Anita - Los Ficus;;;;-12.05;-76.973;130;193
Zaoyang;;;;32.127;112.754;34;73
Paltan;;;Paltan  Dhaka  Bangladesh;23.736;90.414;11;27
Ivory Park;;;;-25.996;28.197;179;275
Al Qāmishlī;;القامشلو;Al Qamishli|Al-Kamishly|Al-Qamishli|Камишли;37.052;41.231;157;243
Abakan;Абакан;;أباكان;53.715;91.426;143;218
Pemalang;;;;-6.892;109.383;74;118
Breda;;;بردا|Бреда;51.587;4.776;124;187
Langsa;;;Langsar;4.468;97.968;74;118
Vĩnh Châu;;;;9.324;105.98;176;122
Baishan;;;بائشان|Байшань;41.939;126.42;34;73
Sūjāngarh;;;;27.7;74.467;77;125
Tachikawa;;;;35.709;139.419;84;132
Cergy-Pontoise;;;;49.039;2.078;56;99
Unaizah;;;;26.1;44.0;145;231
Mobile;;;موبيل|Мобил;30.694;-88.043;172;259
St Helens;;;Сент-Хеленс;53.45;-2.733;58;101
Fort Lauderdale;;;فورت لاودردال|Форт Лодърдейл;26.122;-80.143;172;260
Lembang;;;Lembange|Лембанге;-6.812;107.618;74;118
Paris 18 Buttes-Montmartre;;;;48.892;2.344;56;99
Sants-Montjuïc;;;;41.373;2.155;52;93
Oradea;;;أوراديا|Орадя;47.046;21.918;141;206
Saarbrücken;;;ساربروكن|Саарбрукен;49.233;7.01;42;83
Bunda;;;;-2.022;33.871;169;255
Skikda;;سكيكدة;Philippeville|Phillippville|SKI|Скикда;36.876;6.909;46;87
Termiz;Термез;;Tirmiz|Термиз|Терміз|Termez|الترمذ;37.224;67.278;174;271
Jaraguá do Sul;;;Жарагуа-ду-Сул;-26.486;-49.067;20;44
Singosari;;;Singasari|Сингосари;-7.892;112.666;74;118
Cúa;;;Куа;10.162;-66.882;175;273
Sirsa;;;Сирса;29.535;75.029;77;125
Kamensk-Ural’skiy;Каменск-Уральский;;;56.406;61.933;143;208
Cidade Dutra;;;;-23.726;-46.702;20;44
Reggio Calabria;;;ريدجو كالابريا|Реджо-ди-Калабрия;38.11;15.661;81;129
Dinapur Nizamat;;;;25.638;85.051;77;125
Santa Clarita;;;سانتا كلاريتا|Санта Кларита;34.392;-118.543;172;265
Carletonville;;;;-26.361;27.398;179;275
Dubréka;;;Debreeka|Dubreka;9.791;-13.523;63;107
Metro;;;Kota Metro|Metra|Метро;-5.113;105.307;74;118
Banhā;;بنها;Athribis|Bandar Banha|Banha|Бенха;30.46;31.184;49;90
Bahraigh;;;;27.574;81.595;77;125
Ash Shaţrah;;الشطرة;Ash Shatrah|Shatra|Shatrat al Muntafiq;31.409;46.173;78;126
Quarto Oggiaro;;;;45.513;9.143;81;129
Tsing Yi Town;;;;22.35;114.1;69;113
Guarapuava;;;Гуарапуава;-25.39;-51.465;20;44
Monywa;;;مونيوا|Моунъюа;22.109;95.136;108;162
Dessalines;;;;19.262;-72.516;72;116
Mwala;;;;-1.353;37.455;85;133
Kāraikkudi;;;;10.066;78.768;77;125
Araure;;;;9.581;-69.239;175;273
Sultan Pur Majra;;;;28.69;77.076;77;125
Zhenping;;;;33.035;112.228;34;73
Anda;;;Анда;46.449;125.302;34;73
Paris 13 Gobelins;;;;48.832;2.356;56;99
Petropavlovsk-Kamchatsky;Петропавловск-Камчатский;;بتروبافلوفسك;53.064;158.628;143;226
Wādī as Sīr;;وادي السير;Wadi Al Seer|Wadi Esseir|Wadi Sir;31.954;35.818;83;131
Fardīs;;;;35.755;50.997;79;127
Chattanooga;;;تشاتانوغا|Чаттануга;35.046;-85.31;172;260
Guna;;;Гуна;24.647;77.311;77;125
Odense;;;أودنسه|Оденсе;55.396;10.388;44;85
Sacaba;;;ساكابا|Сакаба;-17.398;-66.038;19;35
Quetzaltenango;;;Кецалтенанго;14.845;-91.523;66;110
Chandannagar;;;Чанданнагар;22.862;88.368;77;125
Baharampur;;;Бахарампур;24.105;88.252;77;125
Ploieşti;;;بلويشتي|Плоешти;44.95;26.017;141;206
Berazategui;;;بيرازاتيغي|Беразатеги;-34.765;-58.213;5;5
Shahuwadi;;;;16.91;73.947;77;125
Madanapalle;;;Маданапалле;13.55;78.503;77;125
Tangail;;;;24.25;89.917;11;27
Shulin;;;;24.991;121.422;168;254
Edirne;;;Adrianapolis|Adrianopel|Adrianople|أدرنة|Эдирне;41.677;26.556;166;252
Nepean;;;Непин;45.336;-75.722;26;56
Pingwu County;;;;32.407;104.527;34;73
Kyaukpyu;;;كياوكبيو;19.428;93.551;108;162
Yasenevo;Ясенево;;;55.607;37.52;143;103
Phúc Yên;;;;21.237;105.705;176;247
Shivpuri;;;Шивпури;25.424;77.662;77;125
Yangju;;;Янджу;37.833;127.062;90;138
Borshchahivka;;;Борщаговка;50.432;30.39;170;256
Praga Południe;;;;52.244;21.085;134;197
Pirituba;;;;-23.49;-46.732;20;44
Kasama;;;كاسما|Касама;-10.213;31.181;180;276
Surendranagar;;;;22.727;71.649;77;125
Alexandra;;;;-26.105;28.099;179;275
Obuase;;;Обуаси;6.202;-1.668;61;105
Desnyanskyi;;;Деснянський;51.506;31.317;170;256
Novozavodskyi;;;Новозаводський;51.489;31.256;170;256
Tsentralnyi;;;Центральний;47.098;37.548;170;256
Passo Fundo;;;Пасу-Фунду;-28.263;-52.407;20;44
Legaspi;;;;13.141;123.741;132;195
Phú Quốc;;;;10.287;104.01;176;122
Podolsk;Подольск;;;55.424;37.555;143;103
Purwakarta;;;Kota Purwakarta|Poerwakarta;-6.557;107.443;74;118
Jizzax;Джизак;;Джиззак|Жызак|Жызақ|Ҷизоқ|Cizzak|Cizzax|Dishsak|Djizak|Djizaks|Dschizak|جيزاخ;40.134;67.83;174;271
Ferraz de Vasconcelos;;;;-23.541;-46.369;20;44
Ila Orangun;;;Ila;8.017;4.904;122;185
Thị Trấn Đại Từ;;;;21.634;105.638;176;122
Neyveli;;;;11.609;79.499;77;125
Angra dos Reis;;;Ангра-дус-Рейс;-23.007;-44.318;20;44
Qianjiang;;;Юаньлинь;30.421;112.892;34;73
Hamm;;;هام|Хамм;51.68;7.821;42;83
Si Racha;;;;13.173;100.932;161;247
Tiaret;;تيارت;TID|Tiaretas|Тиарет;35.371;1.317;46;87
La Rioja;;;لا ريوخا|Ла Риоха;-29.413;-66.856;5;15
Silchar;;;Силчар;24.827;92.798;77;125
Amadora;;;Амадора;38.754;-9.231;137;201
Cuautitlán;;;Куаутитлан;19.671;-99.18;116;169
Ipswich;;;إبسوتش|Ипсвич;52.059;1.155;58;101
Njeru;;;;0.442;33.179;171;258
Toliara;;;توليارا|Толиара;-23.35;43.667;105;159
Paris 19 Buttes-Chaumont;;;;48.882;2.382;56;99
Saki;;;Shaki|Саки;8.668;3.394;122;185
Chlef;;الشلف;CFK|Castellum Tingitanum|Хлеф;36.165;1.335;46;87
Fontanar;;;;23.024;-82.408;37;78
Seogwipo;;;Согвипхо;33.253;126.562;90;138
Concepcion;;;Консепсьон;15.325;120.657;132;195
East Flatbush;;;;40.654;-73.93;172;260
Spring Valley;;;سبرينج فالى|Спринг Вали;36.108;-115.245;172;265
Livingstone;;;Ливингстон;-17.842;25.854;180;276
Potchefstroom;;;Потчефструм;-26.717;27.1;179;275
Santa Rosa;;;سانتا روسا|Санта Роса;38.44;-122.714;172;265
Ciudad Camilo Cienfuegos;;;;23.161;-82.328;37;78
Paris 13e Arrondissement;;;;48.826;2.36;56;99
Sambizanga;;;;-8.789;13.275;4;4
Proddatūr;;;;14.75;78.548;77;125
Sittwe;;;سيتوي|Ситуэ;20.146;92.898;108;162
Dundo;;;دوندو|Дундо;-7.366;20.816;4;4
Basel;Базель;;بازل;47.558;7.573;30;68
Meiktila;;;Мейтхила;20.878;95.858;108;162
Gulu;;;جولو|Гулу;2.775;32.299;171;258
Nijmegen;;;نايميخن|Наймеген;51.843;5.853;124;187
Idkū;;إدكو;Edkou|Idku|Идку;31.307;30.298;49;90
Uppsala;Уппсала;;أوبسالا;59.859;17.639;147;233
Hugli;;;Хугли;22.909;88.397;77;125
Hashtsāl;;;;28.634;77.058;77;125
Bragança Paulista;;;Браганса-Паулиста;-22.953;-46.544;20;44
Teresópolis;;;Терезополис;-22.417;-42.978;20;44
San Luis Río Colorado;;;Сан-Луис-Рио-Колорадо;32.456;-114.77;116;176
Santa Ana;;;سانتا آنا|Санта Ана;13.988;-89.557;156;242
Eugene;;;يوجين|Юджин;44.052;-123.087;172;265
Nador;;الناظور;NDR|Nadora|Надор;35.168;-2.934;102;156
Al Muharraq;;محرق;Al Muharrak|Al'-Mukharrak|Аль-Мухаррак;26.257;50.612;15;31
Bielsko-Biala;;;Белско-Бяла;49.822;19.047;134;197
Marsá Maţrūḩ;;مرسى مطروح;MUH|Madara|Marsa Matruh|Марса-Матрух;31.353;27.237;49;90
Almere Stad;;;آلمره استاد;52.37;5.214;124;187
Burgos;;;برغش|Бургос;42.341;-3.702;52;93
Gijang;;;;35.244;129.214;90;138
Lander;;;;10.183;-66.7;175;273
Saint-Étienne;;;سانت إتيان|Сент-Этьен;45.434;4.39;56;99
Amroha;;;;28.903;78.47;77;125
Narashino;;;;35.682;140.042;84;132
Béjaïa;;بجاية;BJA|Bedzaja|Bedzhaja|Беджая;36.756;5.084;46;87
Zhenzhou;;;;32.28;119.17;34;73
Tempe;;;تمب|Темпе;33.415;-111.909;172;264
Xindi;;;;29.817;113.467;34;73
Oceanside;;;أوسيانسيدي|Оушенсайд;33.196;-117.379;172;265
Bella Vista;;;;18.455;-69.945;45;86
Fengcheng;;;;29.826;107.06;34;73
Salem;;;سالم|Салем;44.943;-123.035;172;265
Wigan;;;Виган;53.543;-2.637;58;101
Garden Grove;;;غاردين غروفي|Гарден Гров;33.774;-117.941;172;265
Karaman;;;Ak Yokus|Darende|Garaman|قرامان|Караман;37.181;33.215;166;252
Oshawa;;;أوشاوا|Ошава;43.9;-78.85;26;56
Siverek;;;Severek|Sivereke|Сивереке;37.755;39.317;166;252
Palhoça;;;Пальоса;-27.645;-48.668;20;44
Rancho Cucamonga;;;رانتشو كوكامونغا|Ранчо Кукамонга;34.106;-117.593;172;265
Cape Coral;;;كيب كورال|Кейп Коръл;26.563;-81.95;172;260
Tân Châu;;;;10.798;105.239;176;122
Teluknaga;;;;-6.099;106.638;74;118
Jiutai;;;;44.151;125.83;34;73
Chhindwāra;;;;22.057;78.94;77;125
Khānaqīn;;خانقين;Kanaqin|Khanaqeen|Khanaqin;34.348;45.391;78;126
Naga;;;Наги;13.619;123.181;132;195
Tomakomai;;;توماكوماي|Томакомаи;42.637;141.603;84;132
Tambaram;;;;12.925;80.127;77;125
San Miguel de Allende;;;سان ميغيل دي الليندي|Сан Мигел де Альенде;20.915;-100.744;116;169
Cianjur;;;Chiandzhur|Chianjur|Чианджур;-6.822;107.139;74;118
Pamulang;;;;-6.343;106.738;74;118
Hitachi;;;هيتاتشي|Хитачи;36.6;140.65;84;132
Timon;;;Тимон;-5.094;-42.837;20;39
Bhetia;;;;22.793;86.141;77;125
Pathānkot;;;باثانكوت|Патханкот;32.275;75.653;77;125
Tando Adam;;;;25.768;68.662;133;196
Badlapur;;;;19.155;73.266;77;125
Cikupa;;;;-6.236;106.508;74;118
Puerto Cabello;;;Пуерто Кабелло;10.473;-68.013;175;273
Latkrabang;;;;13.728;100.746;161;247
Sakura;;;ساكورا|Сакура;35.717;140.233;84;132
Ube;;;يوبي|Убе;33.943;131.251;84;132
Daule;;;;-1.86;-79.977;47;88
Bayjī;;بيجي;Baiji|Bajdzhi|Bayji|Байджи;34.929;43.489;78;126
Cuddalore;;;Куддалоре;11.756;79.767;77;125
Santander;;;سانتاندر|Сантандер;43.466;-3.805;52;93
Tlemcen;;تلمسان;Pomaria|TLM|Termicen|Тлемсен;34.878;-1.315;46;87
Shimla;;;شيملا|Шимла;31.104;77.167;77;125
Shāhīn Shahr;;;Shahin Shahr;32.858;51.553;79;127
Croydon;;;Кройдън;51.383;-0.1;58;101
Myeik;;;ماييك|Мйеик;12.44;98.6;108;162
East New York;;;;40.667;-73.882;172;260
Khān Yūnis;;خان يونس;Hanut Yona|Jan Yunis|Khan Younes|Хан-Юнис;31.34;34.306;136;199
Dharān;;;;26.814;87.28;126;189
Mülheim;;;Мюльхайм-на-Руре;51.432;6.88;42;83
Albacete;;;آلباسته|Албасете;38.994;-1.856;52;93
Bata;;;باتا|Бата;1.864;9.766;64;108
Kamakura;;;كاماكورا|Камакура;35.311;139.547;84;132
Chicoloapan;;;;19.417;-98.902;116;169
Gadag-Betageri;;;;15.417;75.617;77;125
Licheng;;;;23.295;113.825;34;73
Izumo;;;إزومو|Изумо;35.367;132.767;84;132
Gadag;;;;15.43;75.63;77;125
Ongata Rongai;;;;-1.395;36.764;85;133
Lang'ata;;;;-1.367;36.733;85;133
Tunja;;;تنجا|Тунха;5.545;-73.358;35;76
Quillacollo;;;كياكويو|Кильякольо;-17.392;-66.278;19;35
Alcorcón;;;ألكوركون|Алкоркон;40.346;-3.825;52;93
Gisenyi;;;جيسايني|Гисеньи;-1.703;29.256;144;230
Isparta;;;Baris|Hamid|Hamid-Abad|إسبرطة|Испарта;37.764;30.552;166;252
Warrington;;;Уоррингтон;53.393;-2.58;58;101
Klaipėda;;;كلايبيدا|Клаипеда;55.707;21.139;98;152
Walsall;;;والسال|Уолсолл;52.585;-1.984;58;101
Herne;;;هرنه|Херне;51.539;7.226;42;83
Lyublino;Люблино;;;55.677;37.76;143;103
Mansfield;;;Мансфийлд;53.133;-1.2;58;101
Reggio nell'Emilia;;;Реджо-Эмилия;44.698;10.631;81;129
Castelló de la Plana;;;Кастельон-де-ла-Плана;39.986;-0.049;52;93
Kēng Tung;;;;21.631;99.927;108;162
Sioux Falls;;;سايوكس فالز|Сиукс Фолс;43.544;-96.728;172;259
Prizren;;;Perzeren|Perzerin|بريزرن|Призрен;42.214;20.74;177;207
Dongling;;;Донлин;41.814;123.576;34;73
Ungaran;;;Oengaran|Unggaran;-7.14;110.405;74;118
Urayasu;;;يورايسو|Ураясу;35.659;139.901;84;132
Long Khánh;;;;10.927;107.248;176;122
Dagupan;;;;16.043;120.333;132;195
Ontario;;;أونتاريو|Онтарио;34.063;-117.651;172;265
Watthana;;;Ваттхана;13.73;100.585;161;247
Verāval;;;;20.908;70.368;77;125
Navsari;;;;20.942;72.925;77;125
Imabari;;;;34.07;133.0;84;132
Mansa;;;مانسا|Манса;-11.2;28.894;180;276
Fort Collins;;;فورت كولنز|Форт Коллинс;40.585;-105.084;172;266
Bảo Lộc;;;Баолок;11.548;107.808;176;122
Kulim;;;;5.365;100.562;117;179
Oshodi;;;;6.555;3.344;122;185
Ramat Gan;;;رمات غان|Рамат Ган;32.082;34.811;76;124
Bahadurgarh;;;Бахадургарх;28.693;76.936;77;125
Haldia;;;;22.06;88.11;77;125
Temirtau;Темиртау;;Теміртау|Samarand|Samarka|Samarkand|Samarkandskoye|Temirtaou|تميرتاو;50.052;72.955;92;144
East Helsinki;;;;60.21;25.083;54;97
Ibirité;;;Ибирите;-20.022;-44.059;20;44
Carolina;;;كارولينا|Каролина;18.381;-65.957;135;198
Rāiganj;;;;25.613;88.124;77;125
Malāyer;;;Daulatabad|Dowlatabad|Malayer;34.302;48.822;79;127
Springfield;;;سبرينغفيلد|Спрингфилд;37.215;-93.298;172;259
Sunderland;;;ساندرلند|Сандерланд;54.905;-1.382;58;101
Takaoka;;;تاكاوكا|Такаока;36.75;137.017;84;132
Baranovichi;Барановичи;;;53.133;26.008;24;53
Malda;;;;25.004;88.146;77;125
Guadalupe;;;Гвадалупе;22.747;-102.519;116;169
Araçatuba;;;Арасатуба;-21.209;-50.433;20;44
Nishio;;;نيشيو|Нишио;34.867;137.05;84;132
San Luis;;;سان لويس|Сан Луис;-33.291;-66.325;5;13
Ouargla;;ورقلة;OGX|Quargla|Уаргла;31.949;5.325;46;87
Olsztyn;;;أولشتين|Олштын;53.784;20.493;134;197
Kipushi;;;كيبوشي|Кипуши;-11.761;27.251;27;64
Yuen Long Kau Hui;;;;22.448;114.032;69;113
Laiyang;;;;36.976;120.714;34;73
Jaunpur;;;جونفور|Джаунпур;25.754;82.687;77;125
Khlong Sam Wa;;;;13.871;100.737;161;247
Harburg;;;Харбург;53.461;9.984;42;83
Chūō;;;;35.67;139.775;84;132
Mufulira;;;Муфулире;-12.55;28.241;180;276
Deoli;;;;28.503;77.231;77;125
Jaffna;;;جافنا|Яффна;9.668;80.007;95;149
Arad;;;Арад;46.183;21.317;141;206
Chetumal;;;تشيتومال|Четумал;18.52;-88.304;116;173
Bharūch;;;;21.695;72.981;77;125
Gurúè;;;Герю;-15.467;36.978;118;181
San Miguel;;;Сан Мигел;-34.543;-58.712;5;5
Hirosaki;;;هيروساكي|Хиросаки;40.593;140.472;84;132
Pilsen;;;بلزن|Пилзен;49.747;13.378;41;82
Chalco;;;;19.262;-98.898;116;169
Toulon;;;تولون|Тулон;43.124;5.928;56;99
Vila Andrade;;;;-23.626;-46.728;20;44
Hoshiārpur;;;;31.537;75.913;77;125
Poços de Caldas;;;Посус-ди-Калдас;-21.788;-46.561;20;44
Calabozo;;;;8.924;-67.429;175;273
Jabālyā;;جباليا;Dzhabalija|Jabalia|Jabaliya|Джабалия;31.527;34.483;136;199
Cuauhtémoc;;;;28.406;-106.867;116;177
Araraquara;;;Араракуара;-21.794;-48.176;20;44
Yopal;;;يوبال|Йопаль;5.336;-72.394;35;76
Ituzaingó;;;إيتوزاينغو|Итусаинго;-27.585;-56.687;5;6
Piranshahr;;;KHA|Khaneh|Okrug Peronsahr|Пираншехр;36.701;45.141;79;127
Mahābād;;;Mahabad|Makhabad|Mehabad|مهاباد|Махабад;36.763;45.722;79;127
Florencia;;;فلورنسيا|Флоренсия;1.615;-75.604;35;76
Porto Seguro;;;بورتو سيجورو|Порту-Сегуру;-16.45;-39.065;20;41
Tây Hồ;;;;21.069;105.811;176;247
Moratuwa;;;موراتووا|Моратува;6.773;79.882;95;149
Angers;;;أنجيه|Анже;47.472;-0.552;56;99
Ilford;;;Илфорд;51.558;0.073;58;101
Hasilpur;;;Chasilmpour|Hasilpura|هاسيلبور|Хасилпур;29.692;72.546;133;196
Rio das Ostras;;;;-22.527;-41.945;20;44
Horta-Guinardó;;;;41.418;2.168;52;93
Pátra;;;Патра;38.246;21.735;65;109
Rutchenkivskyi;;;Рутченкове;47.976;37.697;170;256
Đồng Xoài;;;جيونج خوي|Зонг Хоай;11.535;106.883;176;122
Jamālpur;;;Dzhamalpur|Jamaipur|Jamalpur|جمالبور|Жамалпур;24.92;89.948;11;27
Kushiro;;;كوشيرو|Куширо;42.975;144.375;84;132
Berezniki;Березники;;بيريزنيكي;59.409;56.82;143;208
Awka;;;Akwa|Avka|أوكا|Авка;6.213;7.072;122;185
Volgodonsk;Волгодонск;;فولغودونسك;47.511;42.153;143;103
Hollywood;;;هوليوود|Голливуд;34.098;-118.327;172;265
Oyama;;;أوياما|Ояма;36.3;139.8;84;132
Ijero-Ekiti;;;Ijero;7.815;5.067;122;185
Jīnd;;;;29.316;76.315;77;125
Miass;Миасс;;مياس;55.046;60.108;143;208
Fortechnyi;;;Фортечний район;48.499;32.254;170;256
Tuguegarao;;;توجيجاراو|Тугегарао;17.616;121.723;132;195
Carúpano;;;;10.665;-63.254;175;273
Kumbakonam;;;Кумбаконам;10.962;79.391;77;125
Plumbon;;;Pelumbon|Ploembon;-6.705;108.473;74;118
Darmstadt;;;دارمشتات|Дармштадт;49.872;8.65;42;83
Mary;Мары;;Мари|Мары шаары|MYP|Maras|Margiana|Mari|Mary shaary|ماري;37.594;61.83;164;250
Novocherkassk;Новочеркасск;;نوفوتشركاسك;47.422;40.094;143;103
Elk Grove;;;إلك غروفي|Елк Гроув;38.409;-121.372;172;265
Mohali;;;;30.68;76.722;77;125
Linhares;;;Линьярис;-19.391;-40.072;20;44
Sampit;;;SMQ|Tanah Hevea;-2.531;112.95;74;121
Clarksville;;;كلاركسفيل|Кларксвилл;36.53;-87.359;172;259
Wan Chai;;;;22.281;114.173;69;113
Linköping;;;لينشوبينغ|Линшепинг;58.411;15.622;147;233
Iwata;;;إواتا|Ивата;34.7;137.85;84;132
Kamalia;;;Kamalija|كماليا|Камалия;30.727;72.646;133;196
Pembroke Pines;;;بيمبروك باينز|Пемброук Пайнс;26.003;-80.224;172;260
Maicao;;;;11.378;-72.24;35;76
Obihiro;;;أوبيهيرو|Обихиро;42.917;143.204;84;132
Fatehpur;;;Фатехпур;25.928;80.813;77;125
Osnabrück;;;أسنابروك|Оснабрик;52.273;8.05;42;83
Calama;;;كالاما|Калама;-22.457;-68.924;32;70
Nou Barris;;;;41.442;2.177;52;93
Nepalgunj;;;Непалгун;28.05;81.617;126;189
Comitán;;;Комитан-де-Домингес;16.24;-92.137;116;170
Ocumare del Tuy;;;;10.118;-66.775;175;273
Niiza;;;نيزا|Нииза;35.821;139.558;84;132
Greater Sudbury;;;غريتر سودبوري|Велики Садбери;46.49;-80.99;26;56
Ulanhot;;;أولان هوت;46.083;122.083;34;73
Khobar;;الخبر;Al Khobar|Al Khubar|Al-Chubar|Ель-Хубар;26.279;50.208;145;231
Songcheng;;;;26.882;120.001;34;73
Deer Valley;;;;33.684;-112.135;172;264
São Caetano do Sul;;;Сан-Каэтано-ду-Сул;-23.623;-46.551;20;44
Bang Khun Thian;;;;13.663;100.434;161;247
Murfreesboro;;;Мурфрисборо;35.846;-86.39;172;259
Pindamonhangaba;;;Пиндамоньянгаба;-22.924;-45.462;20;44
Bushehr;;;Abu Shahr|Abu Shehr|Abuschehr|بندر بوشهر|Бушер;28.969;50.837;79;127
Dar Bouazza;;;;33.515;-7.817;102;156
Tonk;;;تونك|Тонк;26.166;75.788;77;125
Saqqez;;;Saggiz|Saghez|Saghghez|سقز|Секкез;36.25;46.273;79;127
Béchar;;بشار;Basyar|Baszszar|Bechar|Бешар;31.617;-2.217;46;87
Tam Kỳ;;;تام كي|Там Ки;15.574;108.474;176;122
Gölbaşı;;;Golbasi;39.79;32.809;166;252
Francisco Morato;;;;-23.282;-46.745;20;44
Bima;;;BMU|Bim|Бим;-8.46;118.727;74;119
Mu-se;;;;23.997;97.901;108;162
Udupi;;;أودوبي|Удупи;13.335;74.746;77;125
Shahrud;;;Emamshahr|RUD|شارود;36.418;54.976;79;127
Banjaran;;;Bandjaran;-7.045;107.588;74;118
Thenali;;;;16.243;80.64;77;125
Mthatha;;;Умтата;-31.589;28.784;179;275
Hengshan;;;;45.208;130.898;34;73
Slough;;;Слау;51.509;-0.595;58;101
Bocoio;;;;-12.47;14.137;4;4
Lages;;;Лажис;-27.816;-50.326;20;44
Neukölln;;;;52.477;13.431;42;83
Port Saint Lucie;;;;27.294;-80.35;172;260
Sītāpur;;;;27.562;80.683;77;125
Alandur;;;;13.002;80.206;77;125
Zenica;;;Zenicja|زينيتسا|Зеница;44.202;17.904;9;25
Lajeado;;;;-23.534;-46.409;20;44
Solingen;;;زولينغن|Золинген;51.173;7.085;42;83
Ðông Hà;;;دونج ها|Донг Ха;16.816;107.1;176;247
Corona;;;كورونا|Корона;33.875;-117.566;172;265
Ḩawallī;;حولي;Havalli|Hawali-nogra|Hawalli|Хавалли;29.333;48.029;91;139
Musoma;;;ماسوما|Мусома;-1.5;33.8;169;255
Inisa;;;;7.849;4.33;122;185
Nazran;Назрань;;نازران;43.226;44.773;143;103
Barra Mansa;;;Барра-Манса;-22.544;-44.171;20;44
Ilagan;;;Илаган;17.149;121.889;132;195
Port-Gentil;;;بورت جنتيل|Порт-Жантиль;-0.719;8.782;57;100
Bhadrāvati;;;;13.848;75.705;77;125
Hadano;;;هادانو|Хадано;35.371;139.224;84;132
Piraeus;;;بيرايوس|Пирей;37.942;23.646;65;109
Vapi;;;;20.372;72.905;77;125
Bournemouth;;;بورنموث|Борнмут;50.72;-1.879;58;101
Pedreira;;;;-23.707;-46.65;20;44
Sidon;;صيدا;Cidono|QSQ|Saida|Сидон;33.558;35.371;94;148
‘Ibrī;;والاية عبري;Ibri;23.226;56.516;128;191
Jomvu;;;;-3.986;39.608;85;133
Garissa;;;غاريسا|Гарисса;-0.453;39.646;85;133
Moga;;;Мога;30.814;75.169;77;125
Peterborough;;;Питерборо;52.574;-0.248;58;101
Piedecuesta;;;;6.988;-73.05;35;76
Tongzhou;;;Тунчжоу;39.904;116.662;34;73
Ludwigshafen am Rhein;;;لودفيغسهافن|Лудвигсхафен;49.481;8.446;42;83
Lat Krabang;;;;13.722;100.785;161;247
Şalālah;;سلالة;Al Kathir|As Salala|As Salalah|Салала;17.015;54.092;128;191
Büyükçekmece;;;;41.021;28.585;166;252
Rāj-Nāndgaon;;;;21.097;81.029;77;125
Aydın;;;Aidin|Aidinas|Aidinio|أيدين|Айдън;37.845;27.84;166;252
Envigado;;;Енвигадо;6.176;-75.592;35;76
Al-Junaynah;;الجنينة;Aj Jinena|Al Geneina|Al Jeneina|Аль-Джунайна;13.453;22.447;146;232
Anbu;;;;23.449;116.681;34;73
McKinney;;;ماككيني|Мак-Кинни;33.198;-96.615;172;259
Mostaganem;;مستغانم;MQV|Mastaganeam|Мостаганем;35.931;0.089;46;87
Chirchiq;Чирчик;;Чирчиқ|Чырчык|Chirchik|Chyrchyk|Circig|Circik|Circikas|تشيرتشيق;41.469;69.582;174;272
Bandar-e Māhshahr;;;Bandar Maʻsbur|Bandar Maʻshur|Bandar Mah Shahr Terminal|بندر ماهشهر;30.557;49.189;79;127
Floridsdorf;;;;48.25;16.4;6;16
Leverkusen;;;ليفركوزن|Леверкузен;51.03;6.984;42;83
Pandi;;;Панда;14.865;120.957;132;195
Capas;;;Капас;15.331;120.59;132;195
Ning’er;;;;23.041;101.037;34;73
Haarlem;;;هارلم|Хаарлем;52.381;4.637;124;187
Arnhem;;;آرنم|Арнем;51.98;5.911;124;187
Nkongsamba;;;Нконгсамба;4.955;9.94;33;72
El Vigía;;;Эль-Вихия;8.614;-71.657;175;273
Robertsonpet;;;Роберцонпет;12.956;78.275;77;125
Dourados;;;دورادوس|Доврадос;-22.221;-54.806;20;46
Kitale;;;Китале;1.016;35.006;85;133
Suleja;;;Abudzha|Abuja|Sulaija|Абуджа;9.181;7.179;122;185
Taza;;تازة;Таза;34.21;-4.01;102;156
Oxford;;;أكسفورد|Оксфорд;51.752;-1.256;58;101
Al Maţarīyah;;المطرية;Al Matariyah|El Mataria|El-Matariya;31.183;32.031;49;90
Criciúma;;;Крисиума;-28.677;-49.37;20;44
Kunduz;Кундуз;;Kondoz|Konduz|Kundus|قندز;36.729;68.857;1;1
Fengcheng;;;;34.704;116.587;34;73
Trảng Bàng;;;;11.03;106.358;176;122
Unnāo;;;;26.547;80.488;77;125
Hortaleza;;;;40.474;-3.641;52;93
N'dalatando;;;ندالاتاندو|Ндалатандо;-9.298;14.912;4;4
Budaun;;;Бадаюн;28.038;79.127;77;125
Ōgaki;;;أوغاكي|Огаки;35.35;136.617;84;132
Newport;;;نيوبورت|Ньюпорт;51.588;-2.998;58;101
Coquimbo;;;كوكويمبو|Кокимбо;-29.953;-71.339;32;70
Baubau;;;BUW|Baoebaoe|Bau-Bau;-5.463;122.602;74;119
Đưc Trọng;;;Дык Тронг;11.736;108.373;176;122
Blitar;;;Belitar|Kota Blitar;-8.098;112.168;74;118
KwaDukuza;;;;-29.328;31.29;179;275
Miyakonojō;;;مياكونوجو|Мияконодзё;31.733;131.067;84;132
Madhyamgram;;;;22.689;88.446;77;125
Lancaster;;;لانكستر|Ланкастер;34.698;-118.137;172;265
Rubtsovsk;Рубцовск;;روبتسوفسك;51.515;81.206;143;216
Tacheng;;;;46.745;82.958;34;74
Kindia;;;Kindla|Киндиа;10.057;-12.866;63;107
Tauranga;;;Тауранга;-37.686;176.167;127;190
Kalemie;;;Калемие;-5.947;29.195;27;64
Chatuchak;;;;13.829;100.559;161;247
San Juan de los Morros;;;سان خوان دي لوس موروس|Сан-Хуан-де-лос-Моррос;9.912;-67.354;175;273
Sayama;;;ساياما|Саяма;35.853;139.412;84;132
Sullana;;;Сульяна;-4.904;-80.685;130;193
's-Hertogenbosch;;;هرتوجن بوش|Сертогенбос;51.699;5.304;124;187
Szeged;;;Сегед;46.253;20.148;73;117
Malakal;;;ملكال|Малакал;9.533;31.66;155;241
Chittoor;;;شيتور|Читтур;13.211;79.096;77;125
Salamanca;;;سلامنكا|Саламанка;20.57;-101.198;116;169
Ban Khlong Prawet;;;;13.719;100.681;161;247
La Gi;;;لا جى;10.66;107.772;176;122
Anderlecht;;;آندرلخت|Андерлехт;50.836;4.315;12;28
Mytishchi;Мытищи;;مايتشي;55.911;37.73;143;103
Delegación Cuajimalpa de Morelos;;;;19.369;-99.291;116;169
Hebron;Хеврон;الخليل;Al Khalil|Al-Khalil|Chevrona;31.529;35.094;136;200
Mejicanos;;;Мехиканос;13.724;-89.188;156;242
Trà Vinh;;;ثانه فو ترا فين|Тхань Фо Тра Винь;9.947;106.342;176;122
Parepare;;;Pare-Pare;-4.013;119.626;74;119
Jāmuria;;;;23.705;87.079;77;125
Koudougou;;;Kondougou|Kudugu|كودوغو|Кудугу;12.252;-2.367;13;29
Chapecó;;;Шапеко;-27.096;-52.618;20;44
Nyzhnodniprovsk;;;Нижнеднепровск;48.475;35.117;170;256
Taunggyi;;;تاونجي|Таунджи;20.789;97.038;108;162
Dhamār;;ذمار;DMR|Damar|Damari|Дамар;14.543;44.405;178;274
Dubai Investments Park;;;;25.008;55.157;0;0
Ash Sharqāt;;الشرقاط;Ash Sharqat|Sharqat;35.517;43.228;78;126
Dijon;;;ديجون|Дижон;47.313;5.014;56;99
Salavat;Салават;;سالافات;53.383;55.911;143;208
Ede;;;Edde;7.736;4.435;122;185
Sukrah;;سكرة;La Soukra|Soukra;36.877;10.247;165;251
Manzanillo;;;Мансанильо;19.117;-104.342;116;169
Jalapa;;;Халапа;14.635;-89.991;66;110
Paech’ŏn-ŭp;;;;37.993;126.301;89;137
Cary;;;كاري|Кери;35.792;-78.781;172;260
Barreiras;;;Баррейрас;-12.153;-44.99;20;41
Skudai;;;Kampong Skudai|Kangkar Skudai|Scudai;1.537;103.658;117;179
Tahoua;;;THZ|Tahua|تاهوا|Тахоа;14.889;5.269;121;184
Alexandria;;;الإسكندرية|Александрия;38.805;-77.047;172;260
Tuxtepec;;;Сан Хуан Баутиста Тустепек;18.088;-96.125;116;169
Puthia;;;Putkhija|Путхия;24.365;88.834;11;27
Newton;;;;49.133;-122.85;26;55
Paris 16 Passy;;;;48.864;2.277;56;99
Zhicheng;;;;30.296;111.505;34;73
Ang Mo Kio New Town;;;;1.38;103.84;148;234
Limuru;;;;-1.114;36.642;85;133
San Miguel del Padrón;;;;23.095;-82.327;37;78
Tarija;;;تاريخا|Тариха;-21.535;-64.73;19;35
Patos de Minas;;;Патус-ди-Минас;-18.579;-46.518;20;44
Oldenburg;;;أولدنبورغ|Олденбург;53.14;8.215;42;83
Paris 17 Batignolles-Monceau;;;;48.883;2.322;56;99
Matsusaka;;;;34.579;136.537;84;132
Catamarca;;;سان فرناندو ديل فالي دي كاتاماركا|Катамарка;-28.47;-65.785;5;7
Tochigi;;;توتشيغي|Точиги;36.383;139.733;84;132
Khoroshëvo-Mnevniki;Хорошёво-Мнёвники;;;55.784;37.471;143;103
Bibirevo;Бибирево;;;55.883;37.6;143;103
Bordj Bou Arreridj;;برج بوعريريج;Bordj Bou Arerridj|Bordj-Bou-Arreridj|Бордж-Бу-Арреридж;36.074;4.761;46;87
Dīla;;;Дила;6.417;38.317;53;96
Jaigaon;;;;26.848;89.376;77;125
Batāla;;;;31.809;75.203;77;125
Grenoble;;;غرونوبل|Гренобл;45.179;5.715;56;99
Itapecerica da Serra;;;Итапесерика-да-Серра;-23.717;-46.849;20;44
Sāmarrā’;;سامراء;Saimarreh|Samara|Samarra;34.196;43.886;78;126
Tempe Junction;;;;33.414;-111.943;172;264
Palmdale;;;بالمديل|Палмдейл;34.579;-118.116;172;265
George Town;Джорджтаун;;Dzhordzhtaun|Dzordz Taun|Dzordztauna|جورج تاون;5.411;100.335;117;179
El Achir;;اليشير;;36.064;4.627;46;87
Hayward;;;هايوارد|Хейвард;37.669;-122.081;172;265
Orai;;;;25.99;79.453;77;125
Thốt Nốt;;;;10.272;105.534;176;122
Gweru;;;جويرو|Гверу;-19.45;29.817;181;277
Abaetetuba;;;;-1.718;-48.883;20;38
Centro Habana;;;;23.135;-82.369;37;78
Panguíla;;;;-8.693;13.449;4;4
Bukit Batok New Town;;;;1.359;103.764;148;234
Chom Thong;;;;13.677;100.484;161;247
Gol’yanovo;Гольяново;;;55.823;37.813;143;103
Sunggal;;;Sungal;3.576;98.615;74;118
Admiralteisky;Адмиралтейский;;;59.923;30.3;143;103
Itapetininga;;;Итапетининга;-23.592;-48.053;20;44
Diourbel;;;Diourbei|Diurbel|ديوربل|Диурбел;14.648;-16.244;152;238
Ueda;;;يويدا|Уеда;36.403;138.282;84;132
Aberdeen;;;أبردين|Абердин;22.248;114.153;69;113
Avtozavodskyi;;;Автозаводський;49.098;33.432;170;256
Salinas;;;ساليناس|Салинас;36.678;-121.656;172;265
San Blas-Canillejas;;;;40.439;-3.615;52;93
Cuautla;;;;18.811;-98.935;116;169
Salzburg;Зальцбург;;سالزبورغ;47.799;13.044;6;16
Perbaungan;;;Baoengan|Baoengar|Baungan;3.568;98.956;74;118
Nong Chok;;;;13.856;100.862;161;247
Ussuriysk;Уссурийск;;;43.805;131.957;143;224
Arif Wala;;;;26.325;66.296;133;196
Nanpiao;;;;41.098;120.748;34;73
Livorno;;;ليفورنو|Ливорно;43.544;10.326;81;129
Río Cuarto;;;Рио Куарто;-33.13;-64.353;5;6
Harar;;;هرر|Харар;9.314;42.118;53;96
Tiraspol;Тирасполь;;تيراسبول;46.843;29.628;103;157
Caxias;;;Кашиас;-4.859;-43.356;20;39
Enfield Town;;;;51.651;-0.085;58;101
Westonaria;;;Вестонария;-26.319;27.649;179;275
Lizhi;;;;29.703;107.395;34;73
Hitachi-Naka;;;Хитачинака;36.397;140.535;84;132
Saharsa;;;ساهارسا|Сахарса;25.875;86.596;77;125
Qalyub;;قليوب;Kal'jub|Kalyub|Qaliub|Кальюб;30.179;31.206;49;90
Escuintla;;;Эскуинтла;14.301;-90.788;66;110
Marbella;;;ماربلا|Марбелля;36.515;-4.886;52;93
Ereğli;;;Cybistra|Ehregli|Erakleia|Ерегли;37.513;34.047;166;252
Batu Pahat;;;BP|Bandar Penggaram;1.855;102.933;117;179
Sitiawan;;;SWY|Simpang Ampat;4.217;100.7;117;179
Mariveles;;;;14.434;120.486;132;195
San Pablo de las Salinas;;;Сан Пабло де лас Салинас;19.667;-99.095;116;169
Lampang;;;Лампанг;18.292;99.493;161;247
York;;;يورك|Ёрк;53.958;-1.083;58;101
Bạc Liêu;;;;9.294;105.728;176;122
Juja;;;;-1.101;37.013;85;133
Nek’emtē;;;;9.083;36.55;53;96
Fès al Bali;;;Fes al Bali|Fes le Vieux|Fes-l'Ancien;34.07;-4.955;102;156
Örebro;;;أوربرو|Еребро;59.274;15.207;147;233
Al Miqdādīyah;;المقدادية;Al Miqdadiyah|Muqdadiyah|Shahraban;33.979;44.937;78;126
Katsuta;;;;36.383;140.533;84;132
Malabo;;;مالابو|Малабо;3.756;8.782;64;108
Vidisha;;;فيديشا|Видиша;23.526;77.811;77;125
Tuy Hòa;;;توي هوا|Туй Хоа;13.095;109.321;176;122
Yizhou;;;;24.5;108.667;34;73
Xinqiao;;;;31.065;121.308;34;73
Sunnyvale;;;سانيفال|Саннивейл;37.369;-122.036;172;265
Tema;;;تما|Тема;5.67;-0.017;61;105
Camaragibe;;;;-8.022;-34.981;20;36
Yichun;;;Ичунь;47.721;128.875;34;73
Đức Phổ;;;;14.814;108.959;176;122
San Martin Texmelucan de Labastida;;;;19.284;-98.439;116;169
Itajaí;;;Итажаи;-26.908;-48.662;20;44
Ar Ramthā;;الرمثا;Al ramtha|Alramtha|Ar Ramtha;32.559;36.008;83;131
Hanumāngarh;;;;29.582;74.329;77;125
São Mateus;;;;-23.606;-46.479;20;44
Zemun;;;Земун;44.846;20.401;142;207
Telford;;;تلفورد|Телфорд;52.677;-2.449;58;101
Kisi;;;Kishi;9.083;3.852;122;185
Ilhéus;;;Ильеус;-14.799;-39.032;20;41
Villa Canales;;;;14.483;-90.534;66;110
Guyong;;;;14.836;120.978;132;195
Settat;;سطات;Azettad|Sattat|Setatas|Сеттат;33.001;-7.617;102;156
Jampur;;;;29.642;70.595;133;196
Port Louis;;;بور لويس|Порт Луис;-20.162;57.499;113;166
Kawanishi;;;كاوانيشي|Каваниши;34.817;135.417;84;132
Thānesar;;;;29.973;76.832;77;125
Al Ḩawāmidīyah;;;Al Hawamidiyah|El Hawamdeya|El-Hawamdiya;29.9;31.25;49;90
Hassan;;;هاسان|Хасан;13.007;76.096;77;125
Lianghu;;;;29.992;120.898;34;73
Tetuán de las Victorias;;;;40.46;-3.697;52;93
Kishangarh;;;Кишангарх;26.59;74.854;77;125
Birendranagar;;;بيرندرانجر|Бирендранагар;28.597;81.617;126;189
Dalūpura;;;;28.606;77.319;77;125
Guangshui;;;;31.62;113.998;34;73
Saint-Denis;;;Сен-Дени;-20.882;55.45;140;205
Brăila;;;Браила;45.272;27.974;141;206
Lyubertsy;Люберцы;;ليوبارتسي;55.677;37.893;143;103
Bumba;;;بامبا|Бумба;2.188;22.468;27;65
Rudrapur;;;Рудрапур;28.98;79.4;77;125
La Serena;;;لا سيرينا|Ла Серена;-29.906;-71.25;32;70
Miskolc;;;ميشكولتس|Мишколц;48.103;20.778;73;117
Abū Kabīr;;أبو كبير;Abu Kabir|Abu Kebir|Abu Kibir;30.725;31.671;49;90
Fu’an;;;Фуаня;27.091;119.644;34;73
Kitengela;;;;-1.476;36.961;85;133
Frisco;;;فريسكو|Фриско;33.151;-96.824;172;259
Zhaodong;;;;46.052;125.955;34;73
Wujiaqu;;;;44.163;87.522;34;74
Shomolu;;;Somolu;6.539;3.374;122;185
Janzūr;;جنزور;Janzur|Zanzur;32.819;13.017;101;155
Xai-Xai;;;خاي-خاي|Хай-Хай;-25.052;33.644;118;181
Springfield;;;سبرينغفيلد|Спрингфилд;42.101;-72.59;172;260
Nalgonda;;;نالجوندا|Налгонда;17.054;79.267;77;125
Katabi;;;;0.084;32.47;171;258
Gwangyang;;;;34.941;127.696;90;138
Kovrov;Ковров;;كوفروف;56.358;41.319;143;103
Viranşehir;;;Antoninopolis|Veeranshahr|Viransehir|Вираншехире;37.223;39.755;166;252
Noda;;;نودا|Нода;35.949;139.868;84;132
Santana de Parnaíba;;;;-23.444;-46.918;20;44
San Cristóbal;;;سان كريستوبال|Сан-Кристобаль;18.417;-70.107;45;86
East Chattanooga;;;;35.065;-85.249;172;260
Limassol;Лимасол;;ليماسول;34.684;33.038;40;81
Kariya;;;كارييا|Кария;34.983;136.983;84;132
Pasadena;;;باسادينا|Пасадена;29.691;-95.209;172;259
Mīt Ghamr;;ميت غمر;Mit Ghamr|Mit Ghamr and Kafr el-Batal|Mit Ghamr wa Kafr al Batal;30.715;31.259;49;90
Sanshui;;;;23.155;112.892;34;73
Jackson;;;جاكسون|Джаксън;32.299;-90.185;172;259
Parelheiros;;;;-23.828;-46.727;20;44
Mogi Guaçu;;;Можи-Гуасу;-22.368;-46.946;20;44
Enschede;;;إنسخيده|Енсхеде;52.218;6.896;124;187
Boshan;;;;36.483;117.833;34;73
Hazāribāgh;;;Хазарибаг;23.992;85.362;77;125
Yangchun;;;;22.167;111.783;34;73
Souk Ahras;;سوق أهراس;QSK|Souk-Ahras|Сук-Ахрас;36.286;7.951;46;87
Musanze;;;Рухенгери;-1.5;29.635;144;230
Medinīpur;;;Миднапор;22.421;87.323;77;125
Andong;;;أندونغ|Андон;36.566;128.723;90;138
Bālurghāt;;;;25.221;88.777;77;125
Pomona;;;بومونا|Помона;34.055;-117.752;172;265
Valle de La Pascua;;;Валье-де-Ла-Паскуа;9.216;-66.007;175;273
Kreuzberg;;;Кройцберг;52.5;13.403;42;83
Chincha Alta;;;Чинча Алта;-13.41;-76.132;130;193
Cairns;;;كيرنز|Кернс;-16.924;145.766;7;21
Fyzābād;;;Файзабад;26.775;82.15;77;125
Thị Trấn Thuận Châu;;;;21.438;103.69;176;122
Dinapore;;;;25.637;85.048;77;125
Dingzhou;;;;38.515;114.987;34;73
Kansas City;;;Канзас-Сити;39.114;-94.627;172;259
As Samawah;;السماوه;Es-Samava|Samava|Ес-Самава;31.332;45.294;78;126
Porbandar;;;بوربندر|Порбандар;21.642;69.609;77;125
Sinp’o;;;;40.04;128.194;89;137
Pengpu;;;;31.285;121.437;34;73
Wazirabad;;;Ouazirampant|Vazirabad|Vazirabadas|وزير آباد|Вазирабад;32.443;74.12;133;196
Washington Heights;;;;40.85;-73.935;172;260
Lakewood;;;ليكوود|Лейкуд;39.705;-105.081;172;266
Baqubah;;بعقوبة;Ba'quba|Ba'qubah|Baakuba|Бакуба;33.754;44.605;78;126
Sumayl;;سميل;Samil|Saymayl|Semel;36.858;42.848;78;126
Simele;;;;36.858;42.85;78;126
Neuss;;;نويس|Нойс;51.198;6.685;42;83
Chenghua;;;;23.461;116.77;34;73
Songnim-ni;;;;38.763;125.641;89;137
Bānda;;;;25.478;80.335;77;125
Pouso Alegre;;;Позу-Алегри;-22.23;-45.936;20;44
Cần Giuộc;;;;10.609;106.671;176;122
Balvanera;;;;-34.61;-58.398;5;5
Longfeng;;;;46.532;125.104;34;73
Beining;;;;41.596;121.793;34;73
Strogino;Строгино;;;55.818;37.412;143;103
Gonbad-e Kāvūs;;;Dashte Gorgan|Gonbad Qabus|Gonbad Qavoos;37.25;55.167;79;127
Etwatwa;;;;-26.125;28.455;179;275
Higashimurayama;;;;35.755;139.469;84;132
Hindupur;;;;13.828;77.491;77;125
Stavanger;;;استاونجر|Ставангер;58.97;5.733;125;188
Araucária;;;Араукария;-25.593;-49.41;20;44
Bintulu;;;BTU|بينتولو|Бинтулу;3.167;113.033;117;180
Poole;;;Пул;50.714;-1.985;58;101
Akhmīm;;أخميم;Akhmim|Akhmun|Ekhmin|Ахмим;26.562;31.746;49;90
Kohat;;;Kokhat|OHT|Кохат;33.582;71.449;133;196
Regensburg;;;ريغنسبورغ|Регенсбург;49.015;12.102;42;83
Layyah;;;Leiah;30.961;70.939;133;196
Girga;;جرجا;Jirja;26.337;31.893;49;90
Koforidua;;;Кофоридуа;6.094;-0.259;61;105
Bukit Merah Estate;;;;1.284;103.823;148;234
Logroño;;;لوغرونيو|Логроньо;42.466;-2.451;52;93
Beāwar;;;;26.101;74.32;77;125
Sykhiv;;;Сихов;49.794;24.063;170;256
Shujaabad;;;Shujabad;29.881;71.293;133;196
Garanhuns;;;Гараньюнс;-8.882;-36.502;20;36
Escondido;;;إسكونديدو|Ескондидо;33.119;-117.086;172;265
Ṣuwayliḥ;;صويلح;Sweileh;32.022;35.844;83;131
Erzincan;;;Arzanjan|Aziris|ERC|أرزينجان|Ерзинжан;39.739;39.49;166;252
Kırşehir;;;Justinianopolis|Kirsechir|Kirsehir|قر شهر|Кършехир;39.146;34.164;166;252
Zarichnyi;;;;50.904;34.809;170;256
La Laguna;;;Ла-Лагуна;28.485;-16.32;52;94
Kokshetau;Кокшетау;;Көкчө-Тоо|Көкшетау|Қўқшетау|KOV|Keksetau|Ko'kshetau|Kochetayev|Koekschetau|Koeksetaw|كوكشيتو;53.284;69.394;92;144
Eminabad;;;;32.042;74.26;133;196
Anantnag;;;أنانتناج|Анантнаг;33.731;75.154;77;125
Kukichūō;;;Куки;36.067;139.675;84;132
Badajoz;;;باداخوز|Бадахос;38.878;-6.971;52;93
Serilingampalle;;;;17.493;78.302;77;125
Malatia-Sebastia;;;;40.174;44.446;3;3
Talcahuano;;;تالكاهوانو|Талкауано;-36.725;-73.117;32;70
Chillán;;;تشيلان|Чильян;-36.607;-72.103;32;70
Jaranwala;;;Dzaranvala|Dzharanvala|Garanvala|جرانوالا|Джаранвала;31.333;73.419;133;196
Kỳ Anh;;;;18.062;106.298;176;247
Nong Khaem;;;;13.706;100.349;161;247
Piedras Negras;;;;28.7;-100.524;116;172
Kızıltepe;;;Kiziltepe|Kochisar|Kochkhisar|Кызылтепе;37.188;40.577;166;252
Astoria;;;Астория;40.772;-73.93;172;260
Musashino;;;موساشينو|Мусашино;35.706;139.559;84;132
Balashikha;Балашиха;;بالاشيكا;55.795;37.948;143;103
Raigarh;;;رايجاره|Райгарх;21.898;83.397;77;125
Gloucester;;;Глостер;45.35;-75.633;26;56
Vryheid;;;;-27.77;30.792;179;275
Malkajgiri;;;;17.448;78.526;77;125
Gimcheon;;;Кимчхон;36.122;128.12;90;138
Bercham;;;Taman Bercham Aman;4.641;101.139;117;179
Setia Alam;;;;3.102;101.456;117;179
Bandar Tasik Puteri;;;Puteri Lake City|Tasik Puteri;3.285;101.474;117;179
Tordher;;;Tordkher|توردهر|Тордхер;33.99;72.286;133;196
Zhulebino;Жулебино;;;55.7;37.85;143;103
Dili;;;دلي|Дили;-8.559;125.574;163;249
Shāntipur;;;;23.247;88.433;77;125
Chishtian;;;Chishtian Mandi|Chishtian-Mandi|ششتيان شريف|Чиштиан-Манди;29.797;72.858;133;196
Playa del Carmen;;;بلايا ديل كارمن|Плая дел Кармен;20.627;-87.08;116;173
Santa Rita;;;;-7.114;-34.978;20;39
Split;;;سبليت|Сплит;43.509;16.439;71;115
Ursynów;;;Урсынов;52.151;21.05;134;197
Hollywood;;;هوليوود|Холливуд;26.011;-80.149;172;260
Madrid Centro;;;;40.418;-3.703;52;93
Iguatemi;;;;-23.613;-46.427;20;44
Harunabad;;;Badruwala Mandi|Haroonabad Municipality|Haru Zbad;29.612;73.138;133;196
Shūnan;;;;34.081;131.826;84;132
Agadez;;;AJY|Agades|Agadesas|أغاديس|Агадез;16.973;7.991;121;184
Burnley;;;Бърнли;53.8;-2.233;58;101
Reẖovot;;;Реховот;31.894;34.812;76;124
Watampone;;;Bone|Boni;-4.539;120.328;74;119
Sabha;;سبها;El-Gedid|Fort Leclerc|SEB|Сабха;27.038;14.428;101;155
Disūq;;دسوق;Dasuq|Dessouk|Disuk|Дисук;31.133;30.648;49;90
Cagliari;;;كالياري|Кальяри;39.231;9.119;81;129
Borough Park;;;Боро-Парк;40.634;-73.997;172;260
Harrow;;;;51.578;-0.332;58;101
Berrechid;;;Barrechid|Bev-rechid;33.266;-7.588;102;156
Queimados;;;;-22.716;-43.555;20;44
Tambacounda;;;TUD|Tambakunda|تمباكوندا|Тамбакунда;13.771;-13.667;152;238
Huddersfield;;;هدرسفيلد|Хаддерсфилд;53.649;-1.784;58;101
Ārabī;;;;9.963;42.493;53;96
Kerch;Керчь;;كيرتش;45.357;36.475;170;257
Saguenay;;;ساغينيه|Сагеней;48.417;-71.066;26;56
Prenzlauer Berg;;;Пренцлауэр-Берг;52.539;13.424;42;83
Fazenda Rio Grande;;;;-25.657;-49.308;20;44
Komaki;;;Комаки;35.283;136.917;84;132
Marvdasht;;;Mervdesht|مرودشت|Мервдешт;29.874;52.803;79;127
Melitopol;Мелитополь;;;46.847;35.382;170;256
Dunhua;;;Дуньхуа;43.37;128.229;34;73
Bhuj;;;بهوى|Бхудж;23.254;69.669;77;125
Arganzuela;;;;40.4;-3.696;52;93
Jyväskylä;;;يوفاسكولا|Ювяскюля;62.241;25.721;54;97
Yonago;;;يوناغو|Ёнаго;35.433;133.333;84;132
Ruqi;;;Ruki;9.973;43.428;153;239
Rimini;;;ريميني|Римини;44.058;12.565;81;129
Coquitlam;;;كوكويتلام|Кокуитлам;49.285;-122.782;26;55
Arar;;عرعر;Araʻar|Ara‘ar|Арар;30.975;41.038;145;231
Valencia;;;;34.444;-118.61;172;265
Moreno;;;مورنو|Морено;-34.634;-58.791;5;5
Tama;;;تاما|Тама;35.644;139.468;84;132
Rockford;;;روكفورد|Рокфорд;42.271;-89.094;172;259
Kalaban Koro;;;Kalaba|Kalabancoro;12.573;-8.029;107;161
El Limón;;;;10.306;-67.632;175;273
Nîmes;;;نيم|Ним;43.837;4.358;56;99
Dundee;;;دندي|Дънди;56.469;-2.975;58;101
Bārākpur;;;;22.766;88.363;77;125
Sao Rafael;;;;-23.628;-46.454;20;44
Botucatu;;;Ботукату;-22.886;-48.445;20;44
Sujiatun;;;Суцзятунь;41.659;123.339;34;73
Astanajapura;;;Astanadjapura;-6.802;108.631;74;118
Ciudad Delicias;;;ديليسياس|Делисьяс;28.19;-105.47;116;177
Siguiri;;;GII|Sigiri|Сигири;11.423;-9.169;63;107
Mbanza Kongo;;;مبانزا كونغو|Мбанза Конго;-6.267;14.238;4;4
East Hampton;;;;37.037;-76.332;172;260
Honggang;;;;46.397;124.884;34;73
Sarrià-Sant Gervasi;;;;41.401;2.139;52;93
Kiambu;;;Киамбу;-1.171;36.836;85;133
Clermont-Ferrand;;;كليرمون فيران|Клермон-Ферран;45.78;3.087;56;99
Joliet;;;;41.525;-88.083;172;259
Barrie;;;باري|Барри;44.4;-79.666;26;56
Bang Kapi;;;;13.765;100.647;161;247
Savannah;;;سافانا|Саванна;32.084;-81.1;172;260
Paterson;;;باترسون|Патерсон;40.917;-74.172;172;260
Salamanca;;;Саламанка;40.43;-3.68;52;93
Kolomna;Коломна;;كولومنا;55.071;38.784;143;103
Hājīpur;;;Хаджипур;25.685;85.21;77;125
Rafsanjān;;;Bahramabad|RJN|Rafsandzhane|رفسنجان|Рафсанджане;30.407;55.994;79;127
Hòa Thành;;;;11.287;106.129;176;122
Mestre;;;Местре;45.492;12.245;81;129
As Sālimīyah;;السالمية;Ad Dumna|Ad Dumnah|Al Salmiya;29.334;48.076;91;139
Bridgeport;;;بريدجبورت|Бриджпорт;41.179;-73.189;172;260
Shevchenko;;;;49.565;34.539;170;256
Kuntsevo;Кунцево;;;55.742;37.402;143;103
Kragujevac;;;كراغوييفاتس|Крагуевац;44.017;20.917;142;207
Aktau;Актау;;Ақтау|Шевченко|Akhtau|Aktaou|Aktauskiy|Aktav|Aqtau|آقتاؤ;43.661;51.174;92;141
Balcón de la Lisa;;;;23.053;-82.448;37;78
Sasarām;;;;24.949;84.016;77;125
Bohuniya;;;Богунський;50.277;28.61;170;256
Nilópolis;;;Нилополис;-22.808;-43.414;20;44
Iruma;;;إروما|Ирума;35.818;139.368;84;132
Renca;;;Ренка;-33.402;-70.706;32;70
Kramatorsk;;;كراماتورسك|Краматорск;48.731;37.568;170;256
Naperville;;;نابرفيل|Нейпервилл;41.786;-88.147;172;259
Manama;Манама;المنامة;Al Manama|Al Manamah|Al-Manama;26.228;50.586;15;31
Colima;;;كوليما|Колима;19.245;-103.713;116;169
Bhimavaram;;;;16.541;81.523;77;125
Lárisa;;;Лариса;39.628;22.421;65;109
Nakhodka;Находка;;ناخودكا;42.844;132.918;143;224
Debre Birhan;;;دبره برهان|Дебре-Берхан;9.68;39.533;53;96
Cacuaco;;;;-8.78;13.375;4;4
Aix-en-Provence;;;آكس أون بروفانس|Екс-ан-Прованс;43.528;5.45;56;99
Cam Ranh;;;Камрань;11.921;109.159;176;122
Jalalpur Jattan;;;Jalalpur;32.641;74.206;133;196
Matanzas;;;ماتانزاس|Матанзас;23.044;-81.583;37;78
Beed;;;Бид;18.989;75.756;77;125
Khasnahzān;;كسنزان;Kasnazan|Kasnazan Asmaail|Kasnazan Ismaʻil;36.201;44.142;78;126
Taozhou;;;;30.906;119.409;34;73
Saint-Quentin-en-Yvelines;;;;48.772;2.019;56;99
Bandar Bukit Raja;;;Bukit Raja;3.087;101.433;117;179
Blackburn;;;Блекбърн;53.75;-2.483;58;101
Rosemont–La Petite-Patrie;;;;45.537;-73.607;26;56
Colina;;;كولينا|Колина;-33.204;-70.675;32;70
Burāri;;;;28.756;77.199;77;125
Ruda Śląska;;;Руда Силезка;50.258;18.856;134;197
Nouadhibou;;نواذيبو;NDB|Nawazibu|Нуадибу;20.942;-17.038;112;165
Puerto Plata;;;بويرتو بلاتا|Пуэрто-Плата;19.793;-70.688;45;86
Urdaneta;;;;15.976;120.571;132;195
Chamberí;;;;40.434;-3.704;52;93
Krishnanagar;;;Кришнанагар;23.406;88.491;77;125
Xinji;;;;37.926;115.219;34;73
Jutiapa;;;Хутиапа;14.285;-89.888;66;110
Marabá;;;مارابا|Мараба;-5.381;-49.132;20;38
Chitradurga;;;Читрадурга;14.223;76.4;77;125
Bueng Kum;;;;13.785;100.67;161;247
Cambridge;;;كامبريدج|Кембридж;52.2;0.117;58;101
Paço do Lumiar;;;;-2.532;-44.108;20;39
Kampung Pasir Gudang Baru;;;Kampung Pasir Gudang;1.473;103.878;117;179
Kampung Sungai Glugur;;;Glugor|Kampong Glugor|Kampong Sungai Gelugor;5.37;100.314;117;179
Dibrugarh;;;ديبروجاره|Дибругарх;27.48;94.908;77;125
Médéa;;المدية;Al-Madijja|Lambdia|Lemdiyyet|Медеа;36.264;2.754;46;87
Taishan;;;تائشان|Тайшань;22.251;112.78;34;73
El Eulma;;;Saint-Arnaud|ZAE;36.153;5.69;46;87
Pécs;;;بيتش|Печ;46.076;18.228;73;117
Giá Rai;;;;9.234;105.458;176;122
Abohar;;;آبوهار;30.145;74.196;77;125
Tiruvannamalai;;;Тируваннамалай;12.227;79.075;77;125
Teixeira de Freitas;;;;-17.535;-39.742;20;41
Gainesville;;;غينزفيل|Гейнсвилл;29.652;-82.325;172;260
Concordia;;;Конкордия;-31.392;-58.017;5;6
Fujieda;;;Фудзиэда;34.867;138.267;84;132
Spanish Town;;;سبانيش تاون|Спаниш-Таун;17.991;-76.957;82;130
Blackpool;;;بلاكبول|Блакпул;53.817;-3.05;58;101
Urganch;Ургенч;;Урганч|Ургунҷ|Үргенш|Novo-Urgench|Ourguentch|UErgenc|UGC|Urgench|أورجينج;41.552;60.631;174;271
Bukoba;;;بوكوبا|Букоба;-1.332;31.812;169;255
Kaithal;;;كيتهال|Кайтхал;29.802;76.4;77;125
Ingombota;;;;-8.818;13.229;4;4
Brest;;;Брест;48.39;-4.486;56;99
Basildon;;;Басилдон;51.568;0.458;58;101
Franco da Rocha;;;;-23.322;-46.727;20;44
Salamanca;;;سلمنقة|Саламанка;40.969;-5.664;52;93
Villeray–Saint-Michel–Parc-Extension;;;;45.559;-73.605;26;56
Mesquite;;;موسكو|Мескит;32.767;-96.599;172;259
Ashikaga;;;أشيكاغا|Ашикага;36.333;139.45;84;132
Huyện Lâm Hà;;;;11.816;108.214;176;122
Acheng;;;أتشنغ|Ахенг;45.546;126.952;34;73
Kelowna;;;كيلونا|Келоуна;49.883;-119.486;26;55
Umarkot;;;Amarkot|Umerkot;25.363;69.742;133;196
León;;;لئون|Леон;12.435;-86.879;123;186
Kakamigahara;;;كاكاميغهارا|Какамигахара;35.417;136.867;84;132
Le Mans;;;لو مان|Ле Ман;48.002;0.203;56;99
Lodhran;;;;29.534;71.632;133;196
Trois-Rivières;;;تروا ريفيير|Троа Ривиер;46.345;-72.548;26;56
Hailin;;;Хайлин;44.571;129.385;34;73
Tsuchiura;;;;36.09;140.21;84;132
Elektrostal’;Электросталь;;;55.786;38.457;143;103
Balasore;;;بالاسور|Баласор;21.493;86.933;77;125
Yong’an;;;;31.019;109.459;34;73
Paris 11e Arrondissement;;;;48.858;2.38;56;99
Kampong Pasir Ris;;;;1.378;103.932;148;234
Huelva;;;Уэльва;37.266;-6.94;52;93
Navoiy;Навои;;Навої|Науай|Kermene|Kermine|NVI|Nauaj|Nava|Navai|نواوي;40.084;65.379;174;271
Syracuse;;;سيراكيوز|Сиракьюс;43.048;-76.147;172;260
Atibaia;;;Атибая;-23.117;-46.55;20;44
Ashkelon;;;Ашкелон;31.669;34.571;76;124
Pinetown;;;;-29.821;30.887;179;275
Teshi Old Town;;;Тещи;5.584;-0.107;61;105
Biryulëvo;Бирюлёво;;;55.586;37.678;143;103
Orekhovo-Borisovo;Орехово-Борисово;;;55.613;37.726;143;103
Kusatsu;;;Кусацу;35.017;135.967;84;132
Nanjin;;;;29.985;106.265;34;73
Guelph;;;غويلف|Гуэлф;43.546;-80.256;26;56
Qianjiang;;;;29.533;108.775;34;73
Ramna Maidan;;;Dacca Ramna|Ramna;23.733;90.4;11;27
Godhra;;;Годхра;22.775;73.615;77;125
Khemisset;;;Al Khmissat|Kimisset;33.824;-6.066;102;156
Çanakkale;;;Abydus|CKZ|Canakale|جاناكالي|Чанаккале;40.156;26.413;166;252
Torrance;;;تورانسى|Торранс;33.836;-118.341;172;265
San Jose;;;;12.353;121.068;132;195
Ladysmith;;;;-28.559;29.779;179;275
Lévis;;;ليفيس|Леви;46.803;-71.178;26;56
Cachoeirinha;;;;-23.454;-46.662;20;44
Heidelberg;;;هايدلبرغ|Гейдельберг;49.408;8.691;42;83
Fresnillo;;;Фреснильо;23.175;-102.868;116;169
Touggourt;;تقرت;TGR|Tougourt|Туггурт;33.111;6.07;46;87
Shillong;;;شيلونغ|Шиллонг;25.569;91.883;77;125
Surprise;;;سوربرايز|Сюрприз;33.631;-112.333;172;264
Norwich;;;نورويتش|Норич;52.628;1.298;58;101
Tịnh Biên;;;;10.596;104.937;176;122
Moriguchi;;;Моригучи;34.733;135.567;84;132
Amiens;;;أميان|Амиен;49.9;2.3;56;99
Cai Lậy;;;;10.4;106.117;176;122
Macaé;;;Макае;-22.385;-41.783;20;44
Rewāri;;;;28.199;76.618;77;125
Basirhat City;;;;22.661;88.855;77;125
Novyye Kuz’minki;Новые Кузьминки;;;55.7;37.75;143;103
Kuz’minki;Кузьминки;;;55.7;37.8;143;103
Aalborg;;;آلبو|Алборг;57.048;9.919;44;85
La Trinidad;;;Ла-Тринидад;16.455;120.588;132;195
Ghardaïa;;غرداية;GHA|Gardaia|Gardaja|Гардая;32.491;3.673;46;87
Timika;;;Timoeka|Timuka;-4.614;136.677;74;120
Pyatigorsk;Пятигорск;;;44.05;43.05;143;103
Mbanza-Ngungu;;;Мбанза-Нгунгу;-5.258;14.858;27;65
Mercier–Hochelaga-Maisonneuve;;;;45.572;-73.546;26;56
Okinawa;;;مدينة أوكيناوا|Окинава;26.336;127.801;84;132
Middlesbrough;;;ميدلزبرة|Мидлсбро;54.576;-1.235;58;101
Shahrisabz;Шахрисабз;;Шахрисаб|Шахрысабз|Шаҳрисабз|Шәһресәбз|Chakhrisabz|Sachrisabz|Sachrizabz|Sahrisabz|Sahrisabzas|Schachrissjabs|شهرسبز;39.058;66.834;174;271
Moro;;;;26.663;68.0;133;196
Ch’ŏngdan-ŭp;;;;37.97;125.938;89;137
Sant Andreu;;;;41.435;2.19;52;93
Rybnik;;;ريبنيك|Рыбник;50.097;18.542;134;197
Saïda;;سعيدة;Sa'ida|Saida|Sajda|Саида;34.83;0.152;46;87
Metairie Terrace;;;;29.979;-90.164;172;259
Tuzla;;;Donja Tuzla|Soli|TZL|تزلا|Тузла;44.538;18.667;9;25
Kovpakivskyi;;;;50.925;34.795;170;256
eMbalenhle;;;;-26.533;29.067;179;275
Trindade;;;Триндади;-16.649;-49.489;20;44
Khanpur;;;;28.647;70.657;133;196
Columbia;;;كولومبيا|Колумбия;34.001;-81.035;172;260
Nawābganj;;;Nawabganj;24.59;88.274;11;27
Inezgane;;;Imezgane|Insgane;30.355;-9.536;102;156
Puerto Cortez;;;Пуэрто-Кортес;15.826;-87.93;70;114
Pasadena;;;باسادينا|Пасадена;34.148;-118.145;172;265
Toowoomba;;;توومبا|Тууомба;-27.561;151.954;7;21
Paderborn;;;بادربورن|Падерборн;51.719;8.754;42;83
Misato, Saitama;;;ميساتو|Мисато;35.844;139.883;84;132
Chhatarpur;;;Чхатарпур;24.918;79.589;77;125
Kimberley;;;كيمبرلي|Кимберли;-28.732;24.762;179;275
Alto Hospicio;;;ألتو هوسبيكيو|Алто Осписио;-20.269;-70.105;32;70
Ciego de Ávila;;;سييغو دي أفيلا|Сиего де Авила;21.842;-78.76;37;78
Samālūţ;;سمالوط;Samalut;28.312;30.71;49;90
Chertanovo Yuzhnoye;Чертаново Южное;;;55.591;37.595;143;103
Jieshou;;;;33.263;115.361;34;73
Maykop;Майкоп;;مايكوب;44.608;40.102;143;103
Attock City;;;Attock|Campbellpore;33.767;72.36;133;196
Kisaran;;;Kisaran Baru;2.985;99.616;74;118
Mojokerto;;;Kota Mojokerto|Madjakerta|Modjokerto;-7.466;112.434;74;118
Facatativá;;;Факататива;4.814;-74.355;35;76
Masai;;;Kangkar Masai;1.491;103.879;117;179
Punto Fijo;;;;11.692;-70.199;175;273
Myingyan;;;ماينجيان|Мийнгян;21.46;95.388;108;162
Kamālshahr;;;Kamal Shahr|Kamalabad|Kamalshahr;35.862;50.874;79;127
Mandsaur;;;مندسور;24.072;75.07;77;125
Zheleznodorozhnyy;Железнодорожный;;;55.744;38.017;143;103
Chas;;;Час;23.636;86.167;77;125
Jahrom;;;Do|JAR|جهرم;28.5;53.56;79;127
Tours;;;تور|Тур;47.395;0.704;56;99
Pālanpur;;;;24.171;72.438;77;125
Bondoukou;;;بونودوكو|Бондуку;8.04;-2.8;31;69
Chichicastenango;;;Чичикастенанго;14.943;-91.111;66;110
Tarragona;;;Таррагона;41.119;1.245;52;93
Tobruk;;طبرق;Antipyrgos|Antipyrgus|TOB|Тобрук;32.09;23.954;101;155
Sinch’ŏn-ŭp;;;;38.353;125.484;89;137
Abbotsford;;;أبوتسفورد|Абботсфорд;49.058;-122.253;26;55
Brusque;;;Бруски;-27.098;-48.913;20;44
Circoiscrizione II;;;;45.05;7.641;81;129
Bolton;;;بولتن|Болтон;53.583;-2.433;58;101
Yushu;;;;33.001;97.009;34;73
Piteşti;;;بيتشتي|Питешти;44.85;24.867;141;206
Fukayachō;;;;36.2;139.283;84;132
Potosí;;;بوتوسي|Потоси;-19.584;-65.753;19;35
Usera;;;;40.389;-3.7;52;93
Limoges;;;ليموج|Лимож;45.834;1.248;56;99
Cangaiba;;;;-23.497;-46.52;20;44
Asaka;;;أساكي|Асака;35.805;139.602;84;132
Paranaguá;;;Паранагуа;-25.516;-48.525;20;44
Ghazni;;;GZI|Gazna|Gazni|غزنة|Газни;33.554;68.421;1;1
Orange;;;أورانج|Орандж;33.788;-117.853;172;265
Wola;;;Воля;52.235;20.96;134;197
Sanhe;;;;29.869;107.73;34;73
Īlām;;;Elam|IIL|Ilam|يلام|Илам;33.637;46.423;79;127
Gongzhuling;;;Гунчжулин;43.501;124.82;34;73
Shimotoda;;;Тода;35.815;139.685;84;132
Comodoro Rivadavia;;;كومودورو ريفادافيا|Комодоро Ривадавия;-45.863;-67.494;5;7
Kampung Sungai Ara;;;Kampong Sungai Ara|Sungei Ara;5.327;100.273;117;179
Fullerton;;;فوليرتون|Фуллертон;33.87;-117.925;172;265
Killeen;;;كيلين|Киллин;31.117;-97.728;172;259
Norilsk;Норильск;;نوريلسك;69.353;88.203;143;218
Lleida;;;Лерида;41.617;0.622;52;93
Coimbra;;;كويمبرا|Коимбра;40.207;-8.42;137;201
Mtwara;;;امتوارا|Мтвара;-10.267;40.183;169;255
Manjhand;;;;25.908;68.237;133;196
Beni;;;Бени;0.491;29.473;27;64
Debre Mark’os;;;;10.35;37.733;53;96
Norzagaray;;;;14.911;121.049;132;195
Qeładizê;;قلادزي;Dizah|Qalʻat Dizah|Qala Diza;36.183;45.13;78;126
Vila Curuca;;;;-23.51;-46.416;20;44
Nigel;;;Найджел;-26.431;28.477;179;275
Shengavit;;;;40.156;44.478;3;3
Catacamas;;;;14.851;-85.894;70;114
Buea;;;بويا|Буэа;4.153;9.242;33;72
Shuizhai;;;;23.93;115.765;34;73
Al’met’yevsk;Альметьевск;;;54.904;52.318;143;103
Paris 12e Arrondissement;;;;48.835;2.435;56;99
McAllen;;;ماكالين|Мак-Аллен;26.203;-98.23;172;259
Lakhīmpur;;;;27.948;80.779;77;125
Ishinomaki;;;إيشينوماكي|Ишиномаки;38.417;141.3;84;132
Mpumalanga;;;Мпумаланга;-29.813;30.636;179;275
Mian Channun;;;Mian Channu;30.441;72.357;133;196
Zaanstad;;;;52.453;4.814;124;187
Kabin Buri;;;;13.951;101.717;161;247
Kuwana;;;;35.052;136.67;84;132
Ayacucho;;;أياكوتشو|Аякучо;-13.164;-74.223;130;193
Shanhaiguan;;;Шаньхайгуань;40.001;119.754;34;73
Chamartín;;;Чамартин;40.462;-3.677;52;93
Şaḩam;;;As Saham|Saham|Saham Town|Салам;24.172;56.889;128;191
Abéché;;;AEH|Abacher|Abeche|أبشي|Абеше;13.829;20.832;159;245
Peristéri;;;Перистерион;38.015;23.692;65;109
Amersfoort;;;Амерсфорт;52.155;5.388;124;187
Darwin;;;داروين|Дарвин;-12.461;130.842;7;18
Jeongeup;;;;35.6;126.917;90;138
Bellevue;;;بالفيو|Белвью;47.61;-122.201;172;265
Korolev;Королёв;;كوروليوف;55.914;37.826;143;103
Valsād;;;;20.61;72.934;77;125
Shinyanga;;;شينيانجا|Шиньянга;-3.664;33.421;169;255
Sollentuna;;;;59.428;17.951;147;233
Al Hindīyah;;الهندية;Al Hindiyah|Hindiya|Qada' al Hindiyah;32.542;44.225;78;126
Yaizu;;;يايزو|Яизу;34.869;138.32;84;132
Payakumbuh;;;Kota Payakumbuh|Paja Kombo|PajaKumbuh;-0.216;100.633;74;118
Damoh;;;;23.833;79.442;77;125
Āsela;;;;7.95;39.133;53;96
Haldwani;;;هالدوانى|Халдвани;29.223;79.529;77;125
Irewe;;;;6.417;3.141;122;185
Batang;;;;-6.485;110.708;74;118
Gbongan;;;;7.477;4.354;122;185
Gama;;;;-16.025;-48.071;20;44
Siem Reap;;;سيام ريب|Сиемреап;13.362;103.861;87;135
Anaco;;;;9.43;-64.464;175;273
Purwodadi;;;Poerwadadi|Poerwodadi|Purwadadi;-7.087;110.916;74;118
Koga;;;كوغا|Кога;36.183;139.717;84;132
Yuepu;;;;31.427;121.421;34;73
Hābra;;;;22.842;88.656;77;125
Sidoarjo;;;Sidaardja|Sidoardio|Sidoardja;-7.448;112.718;74;118
Kyivskyi;;;;48.046;37.776;170;256
Şabāḩ as Sālim;;;Sabah Al Salem|Sabah as Salim|Sabah as Salim as Sabbah;29.257;48.057;91;139
Balneário Camboriú;;;Балнеариу-Камбориу;-26.991;-48.635;20;44
Plaza de la Revolución;;;;23.119;-82.392;37;78
Lausanne;;;لوزان|Лозанна;46.516;6.633;30;68
Choloma;;;;15.614;-87.953;70;114
Kairouan;;القيروان;Al Qayrawan|Al-Kayrawan|Al-Qayrawan|Кайруан;35.678;10.096;165;251
Stockport;;;ستوكبورت|Стокпорт;53.41;-2.158;58;101
Budapest XI. kerület;;;;47.476;19.036;73;117
Huadian;;;;42.972;126.741;34;73
Kousséri;;;فور فورو;12.077;15.031;33;72
Weru;;;;-6.711;108.504;74;118
Al-'Ubūr;;العبور;Al Ubour|El Ubour;30.229;31.481;49;90
Kolpino;Колпино;;كولبينو;59.751;30.589;143;103
Belgrano;;;Белграно;-34.563;-58.458;5;5
Sarh;;;Archambault|Fort-Archambault|SRH|سار|Сарх;9.146;18.383;159;245
Gingoog;;;;8.828;125.1;132;195
San Juan del Río;;;;20.389;-99.996;116;169
Sekondi-Takoradi;;;سيكوندي تاكورادي|Секонди-Такоради;4.927;-1.758;61;105
Liuzhi;;;;26.234;105.426;34;73
Naga;;;;10.209;123.758;132;195
Fuyu;;;;45.183;124.817;34;73
Whitby;;;ويتبي|Витби;43.883;-78.933;26;56
Metairie;;;Метари;29.984;-90.153;172;259
Chaohu;;;;31.6;117.867;34;73
Kolār;;;Колар;13.138;78.13;77;125
Bizerte;;بنزرت;Banzart|Biserta|Bizert|Бизерта;37.274;9.874;165;251
Táriba;;;;7.821;-72.223;175;273
Ejigbo;;;;7.903;4.314;122;185
Ksar El Kebir;;;Alcazarquebir|Alcazarquivir|Alcazquivir;35.0;-5.904;102;156
Paris 11 Popincourt;;;;48.857;2.38;56;99
Dabou;;;Даб;5.326;-4.377;31;69
Bukit Panjang New Town;;;;1.38;103.765;148;234
Sao Lucas;;;;-23.595;-46.544;20;44
Paris 12 Reuilly;;;;48.841;2.388;56;99
Parnaíba;;;Парнаиба;-2.905;-41.777;20;39
Bertoua;;;برتوا|Бертуа;4.577;13.685;33;72
Jacmel;;;Жакмель;18.236;-72.537;72;116
Srikakulam;;;سيركاكولم|Шрикакулам;18.299;83.898;77;125
Candelaria;;;;13.931;121.423;132;195
Vĩnh Long;;;فين لونج|Винь Лонг;10.254;105.972;176;122
Praia;;;برايا|Прая;14.932;-23.513;38;79
Araruama;;;Араруама;-22.873;-42.343;20;44
Liangping;;;;30.661;107.766;34;73
Kirdāsah;;كرداسة;Kerdasa|Kerdasah|Kirdasa;30.031;31.111;49;90
Itu;;;Иту;-23.264;-47.299;20;44
Ponce;;;بونثي|Понсе;18.01;-66.624;135;198
Doilungdêqên;;;;29.655;90.992;34;73
Jieshi;;;;22.81;115.831;34;73
Hejiang;;;;28.812;105.834;34;73
Pasir Puteh;;;Pasir Putih;5.833;102.4;117;179
Mandya;;;Мандья;12.522;76.897;77;125
Xiayang;;;;31.15;121.116;34;73
Nor Nork;;;;40.197;44.567;3;3
Dixinn;;;;9.551;-13.673;63;107
Bhisho;;;بيشو|Бишо;-32.847;27.442;179;275
Freguesia do Ó;;;;-23.499;-46.7;20;44
Subang;;;Soebang;-6.57;107.757;74;118
Madhurampur Dehri;;;;24.969;84.196;77;125
Negombo;;;نجومبو|Негомбо;7.208;79.836;95;149
Irákleion;;;Ираклион;35.328;25.143;65;109
Hampton;;;هامبتون|Хамптън;37.03;-76.345;172;260
Wuyishan;;;;27.76;118.031;34;73
Miramar;;;ميرامار|Мирамар;25.987;-80.232;172;260
Jiashan;;;;30.849;120.926;34;73
Bilqās;;بلقاس;Balqas|Bilqas|Bilqas Qism Auwal;31.215;31.358;49;90
Rangkasbitung;;;Rangkas Betung|Rangkasbitoeng;-6.359;106.249;74;118
Odintsovo;Одинцово;;أودينتسوفو;55.67;37.277;143;103
Foggia;;;بيرودجا|Фоджа;41.458;15.552;81;129
Antsiranana;;;انتسيرانانا|Антсиранана;-12.317;49.292;105;159
Kānchrāpāra;;;;22.96;88.428;77;125
San Juan Sacatepéquez;;;;14.719;-90.644;66;110
Minoh;;;;34.827;135.471;84;132
Funtua;;;Puntua;11.524;7.312;122;185
St. Catharines;;;سانت كاثرينز|Сент-Катаринс;43.171;-79.243;26;56
Dawei;;;داوي|Тавой;14.082;98.192;108;162
Igboho;;;;8.838;3.756;122;185
Gunungsitoli;;;GNS|Goenoengsitoli|Goenoensitoli;1.289;97.614;74;118
Apeldoorn;;;آبلدورن|Апелдорн;52.21;5.969;124;187
Cidade Lider;;;;-23.562;-46.491;20;44
Marīvān;;;Dezh Shahpur|Dezh Shapoor|Marivan;35.518;46.183;79;127
Phủ Lý;;;فو لي|Фу Ли;20.545;105.912;176;247
Divo;;;Диво;5.837;-5.357;31;69
Huinong;;;;39.233;106.769;34;73
Ebina;;;إبينا|Ебина;35.381;139.397;84;132
Larache;;العرائش;Al ʻAra'ish|Al-Araisz|El Aaraich|Лараш;35.193;-6.156;102;156
Varginha;;;Варжинья;-21.551;-45.43;20;44
Paris 14 Observatoire;;;;48.833;2.326;56;99
Van Nuys;;;فان نويس|Ван-Найс;34.187;-118.449;172;265
Būsh;;ناصر-بوش سابقا;Bush|Nasir Bush;29.148;31.127;49;90
Mlolongo;;;;-1.396;36.94;85;133
Campo Largo;;;Кампу-Ларгу;-25.46;-49.53;20;44
San José del Cabo;;;Сан Хосе дел Кабо;23.054;-109.704;116;175
Cachoeirinha;;;;-29.951;-51.094;20;44
West Valley City;;;ويست فالي سيتي|Вест Вали Сити;40.692;-112.001;172;266
Kisarazu;;;كيسارازو|Кисаразу;35.383;139.933;84;132
Gejiu;;;;23.361;103.154;34;73
Bacău;;;Бакъу;46.567;26.914;141;206
Saaba;;;Saba;12.371;-1.415;13;29
Mingaladon;;;;16.924;96.098;108;162
Dimāpur;;;Димапур;25.912;93.722;77;125
Sasolburg;;;;-26.814;27.817;179;275
Cheras;;;Chiau-nai|Tsiau-lai;3.108;101.726;117;179
Tasek Glugor;;;Gelugor|Gelugor  Seberang Perai|Tasek Gelugor;5.48;100.498;117;179
Osorno;;;Осорно;-40.574;-73.133;32;70
Jiagedaqi;;;;50.417;124.117;34;73
Tumxuk;;;;39.87;79.061;34;74
Kushtia;;;Khustia;23.903;89.119;11;27
Pitalito;;;Питалито;1.854;-76.051;35;76
Baliuag;;;;14.955;120.897;132;195
Hoàn Kiếm;;;;21.029;105.851;176;247
Kajansi;;;;0.215;32.535;171;258
Isahaya;;;إيساهايا|Исахая;32.841;130.043;84;132
Dayton;;;Дейтон;39.759;-84.192;172;260
Cẩm Phả Mines;;;;21.017;107.3;176;122
Petapa;;;;14.502;-90.562;66;110
Māler Kotla;;;;30.531;75.879;77;125
Buguma;;;Bugama;4.736;6.862;122;185
Ahuntsic-Cartierville;;;;45.567;-73.667;26;56
Araras;;;Арарас;-22.357;-47.384;20;44
Shiqiao;;;;22.946;113.358;34;73
Pyay;;;Пяй;18.82;95.216;108;162
Rabak;;ربك;KST|Rabaq|Рабак;13.181;32.74;146;232
Tây Ninh;;;تاي نينه|Тай Нинь;11.31;106.098;176;122
Le Vieux-Longueuil;;;;45.537;-73.508;26;56
Tyre;;الصور;Es Sur|Sor|Sour|Тир;33.273;35.194;94;148
Kutaisi;Кутаиси;;;42.268;42.695;59;102
Andīmeshk;;;Andimeshg|Andimeshk|Andimishk;32.462;48.354;79;127
Siwān;;;Сиван;26.221;84.356;77;125
Madrid;;;Мадрид;4.732;-74.264;35;76
Angono;;;;14.527;121.154;132;195
Cartago;;;;4.746;-75.912;35;76
Shahreẕā;;;Qomisheh|Qomsheh|Qowmsheh|شهرضا;32.009;51.864;79;127
Hinthada;;;هنثادا|Хинтхада;17.649;95.457;108;162
Cap-Haïtien;;;Кап-Аитьен;19.759;-72.198;72;116
Baturaja;;;Batoeradja|Batoerradja|Batu Radia;-4.129;104.167;74;118
Inazawa;;;إنازاوا|Иназава;35.25;136.783;84;132
Rodriguez;;;Родригес;14.76;121.2;132;195
Kalol;;;;23.247;72.495;77;125
Mīāndoāb;;;Meyandoab|Miandoab|Miandow Ab|Миандоаб;36.967;46.11;79;127
Laghouat;;الأغواط;Al-Aghwat|LOO|Лагоат;33.8;2.865;46;87
Nevinnomyssk;Невинномысск;;نافينوميسك;44.633;41.944;143;103
San Mateo;;;;14.698;121.124;132;195
Ţahţā;;طهطا;Tahta|Takhta|Тахта;26.769;31.502;49;90
San Juan;;;;14.6;121.033;132;195
Sibiu;;;سيبيو|Сибиу;45.8;24.15;141;206
Olathe;;;أولاث|Олейт;38.881;-94.819;172;259
El Geneina Fort;;;Al Junaynah Fort|El Geneina;13.475;22.457;146;232
Ikirun;;;;7.913;4.667;122;185
Shenglilu;;;;29.35;105.877;34;73
San Nicolás de los Arroyos;;;سان نيكولاس دي لوس آرويوس|Сан Николас де лос Аройос;-33.334;-60.211;5;5
Léogâne;;;Леоган;18.511;-72.633;72;116
Vila Jacui;;;;-23.503;-46.462;20;44
Adiwerna;;;Adiwerno;-6.938;109.132;74;118
Cametá;;;;-2.244;-49.496;20;38
Al Qurnah;;القرنة;Al Qurna|Qurnah;31.015;47.434;78;126
Abakaliki;;;أبكاليكي|Абакалики;6.325;8.114;122;185
Vitória de Santo Antão;;;Витория-де-Санту-Антан;-8.118;-35.291;20;36
Marianao;;;;23.074;-82.43;37;78
Warren;;;وارين|Уаррен;42.49;-83.013;172;263
Cizre;;;Beit Zabde|Bezabde|Джизре;37.33;42.185;166;252
Circoiscrizione VIII;;;;45.038;7.672;81;129
Bānkura;;;Банкура;23.232;87.072;77;125
İnegol;;;Inegeul|Inegoel|Inegol;40.078;29.513;166;252
Ebetsu;;;إبيتسو|Ебетсу;43.108;141.551;84;132
Anyama;;;Аньяме;5.495;-4.052;31;69
Jiawang;;;;34.433;117.442;34;73
Singaraja;;;Boeleleng|Singaradja|Singaradzha|Сингараджа;-8.112;115.088;74;119
Pātan;;;Патан;23.851;72.13;77;125
Würzburg;;;فورتسبورغ|Вирцбург;49.794;9.951;42;83
Barysaw;Борисов;;;54.228;28.505;24;53
Đồng Hới;;;Донгхой;17.469;106.622;176;247
Randfontein;;;Рандфонтейн;-26.184;27.702;179;275
Pervouralsk;Первоуральск;;بيرفورالسك;56.905;59.944;143;208
Gondā City;;;Гонда;27.132;81.953;77;125
Madīnat Ḩamad;;مدينة حمد;Hamad Town|Hamad by|Khamad|Хамад;26.115;50.507;15;31
Ōme;;;أومه|Оме;35.784;139.243;84;132
Sinnūris;;;;29.413;30.866;49;90
Milagro;;;ميل|Милагро;-2.134;-79.593;47;88
Jaú;;;Жау;-22.296;-48.558;20;44
Thornton;;;ثورنتون|Торнтон;39.868;-104.972;172;266
Valdivia;;;فالديفيا|Валдивия;-39.814;-73.246;32;70
Olmaliq;Алмалык;;Алмалик|Олмалиқ|Almalik|Almaliq|Almalyk|Almalykas|Olmalik;40.845;69.598;174;272
Okrika;;;;4.742;7.084;122;185
Santa Cruz do Sul;;;Санта-Крус-ду-Сул;-29.718;-52.426;20;44
High Wycombe;;;Хай Уикъмб;51.629;-0.749;58;101
Carrollton;;;كارولتون|Карролтон;32.954;-96.89;172;259
Talisay;;;;10.245;123.849;132;195
Gao;;;GAQ|Gawo|جاو|Гао;16.272;-0.045;107;161
Dhaulpur;;;;26.693;77.88;77;125
Tarime;;;;-1.35;34.367;169;255
Kentron;;;مقاطعة كينترون|Кентрон;40.178;44.513;3;3
Milton;;;ميلتون|Милтон;43.517;-79.883;26;56
M'Sila;;المسيلة;MSila|Msila|Мсила;35.709;4.537;46;87
Narita;;;ناريتا|Нарита;35.783;140.317;84;132
Franceville;;;فرانسفيل|Франсвил;-1.633;13.584;57;100
Puqi;;;;29.717;113.883;34;73
Tondabayashichō;;;;34.501;135.602;84;132
Sandachō;;;Санда;34.884;135.227;84;132
Gondiā;;;Гондия;21.46;80.192;77;125
Dunedin;;;دنيدين|Дънидин;-45.874;170.504;127;190
Kislovodsk;Кисловодск;;كيسلوفودسك;43.913;42.721;143;103
Kyauktan;;;;16.637;96.325;108;162
Schaerbeek;;;Схарбек;50.869;4.377;12;28
Hoofddorp;;;;52.303;4.689;124;187
Machiques;;;;10.061;-72.552;175;273
Palakkad;;;بلكاد|Палаккад;10.773;76.654;77;125
Silifke;;;Selefke|Selefkeh|Seleucia|سيليفكى|Силифке;36.378;33.934;166;252
Charleston;;;تشارلستون|Чарлстон;32.776;-79.933;172;260
Langley;;;Лангли;49.101;-122.659;26;55
Midland;;;مدلاند|Мидланд;31.997;-102.078;172;259
Fujinomiya;;;فوجينوميا|Фудзиномия;35.217;138.617;84;132
Mingala Tangnyunt;;;;16.789;96.172;108;162
Innsbruck;;;إنسبروك|Инсбрук;47.263;11.395;6;16
Kingston;;;كينغستون|Кингстон;44.23;-76.481;26;56
Wugang;;;;26.728;110.632;34;73
Gloucester;;;جلوستر|Глостер;51.866;-2.243;58;101
Waco;;;واكو|Вако;31.549;-97.147;172;259
Cerro;;;;23.108;-82.384;37;78
Zama;;;زاما|Зама;35.488;139.391;84;132
Manokwari;;;Kabupaten Manokwari|Kutha Manokwari|MKW|مانوكواري|Маноквари;-0.863;134.064;74;120
Dimitrovgrad;Димитровград;;ديميتروفغراد;54.214;49.618;143;214
Zhalantun;;;Чжаланьтунь;48.009;122.737;34;73
Bettiah;;;Беттиах;26.802;84.503;77;125
Maijdi;;;Maijdee Court|Maijdi Court;22.867;91.1;11;27
San Pedro Garza García;;;;25.662;-100.403;116;171
Sapucaia do Sul;;;Сапукая;-29.818;-51.146;20;44
Kombolcha;;;كومبولشا|Комбольча;11.082;39.743;53;96
Muricay;;;;7.827;123.478;132;195
Sterling Heights;;;ستيرلينج هايتس|Стерлинг-Гайтс;42.58;-83.03;172;263
Surat Thani;;;سورت تاني|Сураттхани;9.14;99.333;161;247
Fürth;;;فورت|Фирт;49.476;10.989;42;83
Ferrara;;;Феррара;44.838;11.621;81;129
Quận Đức Thịnh;;;;10.31;105.739;176;122
Isidro Casanova;;;إيسيدرو كاسانوفا|Исидро-Касанова;-34.7;-58.587;5;5
Ōmuta;;;أوموتا|Омута;33.033;130.45;84;132
Villa Mercedes;;;;-37.404;-71.979;32;70
Fuji;;;;29.148;105.374;34;73
Palwal;;;بالوال|Палвал;28.145;77.325;77;125
Bielany;;;Беляны;52.292;20.935;134;197
Dawukou;;;;39.042;106.396;34;73
Bulaon;;;;15.083;120.663;132;195
Garut;;;Garoet;-7.245;107.921;74;118
Ajdabiya;;أجدابيا;AEcdabiya|Adjadabia|Adjdabia|Аждабия;30.755;20.226;101;155
Abiko;;;Абико;35.867;140.017;84;132
Kadoma;;;Кадома;34.738;135.574;84;132
Majie;;;;25.032;102.638;34;73
Bhakkar;;;;31.627;71.065;133;196
Rio Pequeno;;;;-23.571;-46.759;20;44
Kāshmar;;;Kashmar|Khashmar|Soultanabad;35.238;58.466;79;127
Jijel;;جيجل;Cical|Djedjelli|Djidjelli|Джиджель;36.821;5.764;46;87
Martapura;;;Martapoera;-3.411;114.864;74;119
Villeurbanne;;;فيلوربان|Вилербан;45.766;4.88;56;99
Hải Châu;;;;15.917;108.133;176;122
Limbe;;;Лимбе;4.024;9.206;33;72
Rānīganj;;;Ранигандже;23.616;87.131;77;125
Hepo;;;Хэпо;23.431;115.83;34;73
Iranshahr;;;Fahrej|Fehruj|IHR|ايرانشهر;27.202;60.685;79;127
Soubré;;;;5.784;-6.594;31;69
Onomichi;;;Ономичи;34.417;133.2;84;132
Itapipoca;;;Итапипока;-3.494;-39.579;20;39
Crato;;;Крату;-7.234;-39.409;20;39
Denton;;;دينتون|Дентон;33.215;-97.133;172;259
Etah;;;Этах;27.559;78.657;77;125
Pīlibhīt;;;Пилибхит;28.631;79.804;77;125
Shangzhi;;;;45.206;128.002;34;73
Lashio;;;لاشيو|Лашио;22.936;97.75;108;162
Novomoskovsk;Новомосковск;;نوفوموسكوفيك;54.011;38.291;143;103
Matsubara;;;;34.567;135.55;84;132
Abengourou;;;أبنقورو|Абенгуру;6.73;-3.496;31;69
Al Bāb;;الباب;Al Bab|Al Balo|Bab;36.371;37.516;157;243
Shuangcheng;;;;45.38;126.307;34;73
Exeter;;;إكزتر|Ексетер;50.724;-3.528;58;101
Circoiscrizione III;;;;45.063;7.631;81;129
Ho;;;;6.601;0.471;61;105
Narowal;;;;32.102;74.873;133;196
Lào Cai;;;لاو كاي|Вилояти Лао Каи;22.486;103.971;176;247
Al Ajaylat;;العجيلات;Agelat|Al ʻAjaylat;32.757;12.376;101;155
Udon Thani;;;ودون تاني|Удон Тани;17.416;102.786;161;247
Baḥarkah;;بركه;Bahirka|Bahirkah|Barkah;36.316;44.035;78;126
Bayan Lepas;;;;5.3;100.261;117;179
Petrogradka;Петроградка;;;59.966;30.312;143;103
Rajapalayam;;;;9.453;77.553;77;125
Zipaquirá;;;Сипакира;5.022;-74.005;35;76
Jīroft;;;JYR|Jiroft|Sabzawaran;28.678;57.741;79;127
Cedar Rapids;;;سيدار رابيدز|Сэдар Рапидс;42.008;-91.644;172;259
Dongyang;;;;29.268;120.225;34;73
Nantou;;;;22.722;113.293;34;73
Botad;;;;22.169;71.667;77;125
Nablus;Наблус;نابلس;Flavia Neapolis|Nablusas;32.221;35.254;136;200
New Haven;;;نيو هيفن|Нью Хэвен;41.308;-72.928;172;260
Arcahaie;;;;18.77;-72.512;72;116
Jiazi;;;;22.879;116.073;34;73
Foumban;;;Фумбан;5.727;10.899;33;72
Roseville;;;روزفيل|Розвилл;38.752;-121.288;172;265
Quilpué;;;Кильпуэ;-33.048;-71.442;32;70
Rawson;;;;-31.582;-68.542;5;9
Kati;;;Kati Ville|Katis|كاتي|Кати;12.744;-8.073;107;161
Seri Kembangan;;;Serdang;3.033;101.717;117;179
Kembangan;;;;1.322;103.911;148;234
Colchester;;;كولتشيستر|Колчестер;51.889;0.904;58;101
Umeå;;;أوميو|Умеа;63.828;20.26;147;233
Din Daeng;;;;13.79;100.57;161;247
Chaman;;;Caman|Camanas|Чаман;30.918;66.453;133;196
Apucarana;;;;-23.551;-51.461;20;44
Sennar;;سنار;Sannar|Senar|Сеннар;13.569;33.567;146;232
Masaya;;;ماسايا|Масая;11.973;-86.096;123;186
Visalia;;;فيساليا|Висейлия;36.33;-119.292;172;265
Nankana Sahib;;;Nan'kana Sachib|Nanakana Sahib|Nankana Municipality|نانكانا صاحب|Нанкана-Сахиб;31.45;73.707;133;196
Caála;;;Каале;-12.852;15.561;4;4
Sonārgaon;;;Sonargaon|Сонаргаон;23.65;90.617;11;27
Tottenham;;;تاتنهام|Тоттенем;51.604;-0.068;58;101
Zugló;;;;47.518;19.105;73;117
Aley;;عالية;Aaley|Alajkh|Alayh|Алей;33.805;35.6;94;148
San Martin;;;;-5.186;-80.669;130;193
Tychy;;;Тыхы;50.137;18.966;134;197
Ramenki;Раменки;;;55.7;37.5;143;103
Wuda;;;;39.499;106.712;34;73
Cambridge;;;كامبريدج|Кембридж;43.36;-80.313;26;56
Mardin;;;MQM|Marde|ماردن|Мардин;37.313;40.744;166;252
Pingxiang;;;;22.097;106.757;34;73
Zwolle;;;زفوله|Золле;52.513;6.094;124;187
Baidoa;;;BIB|Baidabho|Baidabo|بيدوا|Байдоа;3.114;43.65;153;239
Sầm Sơn;;;;19.733;105.9;176;122
Santo António;;;;22.202;113.544;34;75
Salford;;;سالفورد|Солфорд;53.488;-2.29;58;101
Mandi Bahauddin;;;Bahauddin;32.587;73.491;133;196
Tokat;;;Dazimon|Evdokia|Provincia de Tokat|توقات|Токат;40.314;36.554;166;252
Erebuni;;;Эребуни;40.133;44.53;3;3
Ô Môn;;;;10.11;105.623;176;122
Gapan;;;;15.307;120.946;132;195
Deoria;;;Деория;26.502;83.779;77;125
Bayambang;;;;15.813;120.456;132;195
Mianwali;;;MWD;32.578;71.528;133;196
Coral Springs;;;كورال سبرنغز|Корал Спрингс;26.271;-80.271;172;260
Sherbrooke;;;شيربروك|Шербрук;45.4;-71.899;26;56
Al Bayḑā’;;البيضاء;Al Bayda|Al Bayda'|Al-Baida|Эль-Байда;32.763;21.755;101;155
Jardim Helena;;;;-23.484;-46.413;20;44
Sabará;;;Сабара;-19.886;-43.807;20;44
Acilia-Castel Fusano-Ostia Antica;;;;41.763;12.331;81;129
Charlottenburg;;;Шарлоттенбург;52.517;13.283;42;83
Thousand Oaks;;;ثوسند أوكس|Таузанд Оукс;34.171;-118.838;172;265
Columbia;;;كولومبيا|Колумбиа;38.952;-92.334;172;259
Győr;;;Дьйор;47.683;17.635;73;117
Copiapó;;;كوبيابو|Копиапо;-27.367;-70.332;32;70
Vespasiano;;;;-19.692;-43.923;20;44
Kokubunji;;;كوكوبونجي|Кокубундзи;35.702;139.476;84;132
Quibdó;;;كيبدو|Кибдо;5.692;-76.658;35;76
Guelmim;;كلميم;GLN|Gel'mim|Gelmima|Гельмим;28.987;-10.057;102;156
Charallave;;;;10.242;-66.857;175;273
Shahr-e Kord;;;CQD|QHK|Shahr Kord|شهر كرد|Шахре-Корд;32.326;50.857;79;127
Malambo;;;;10.86;-74.774;35;76
Tatuí;;;Татуи;-23.356;-47.857;20;44
Iwakuni;;;إواكوني|Ивакуни;34.163;132.22;84;132
Leiyang;;;;26.402;112.859;34;73
Białołeka;;;;52.321;20.972;134;197
Cadiz;;;;10.947;123.288;132;195
Carnot;;;كارنو|Карно;4.943;15.877;28;66
Bat Yam;;;بات يام|Бат Ям;32.024;34.752;76;124
Zacatecas;;;ساكاتيكاس|Сакатекас;22.768;-102.581;116;169
Elizabeth;;;إليزابيث|Елизабет;40.664;-74.211;172;260
Zyablikovo;Зябликово;;;55.617;37.767;143;103
Daur;;;;26.455;68.318;133;196
Bingöl;;;BGG|Badlis|Bingoel|بينغول|Бингол;38.885;40.494;166;252
Copacabana;;;;-22.969;-43.186;20;44
Sātkhira;;;Satkhira|Shatkhira;22.708;89.072;11;27
Parung;;;Paroeng;-6.421;106.733;74;118
Palo Negro;;;;10.174;-67.542;175;273
Stamford;;;ستامفورد|Стамфорд;41.053;-73.539;172;260
Idlib;;إدلب;Idleb|Idlibas|Идлиб;35.931;36.634;157;243
Moanda;;;;-5.928;12.371;27;65
Sīnah;;سينة;Sina|Sinah|Sine;36.809;43.039;78;126
Ōsaki;;;أوساكي|Осаки;38.589;140.973;84;132
Magelang;;;Kota Magelang|Kutha Magelang|Магеланг;-7.471;110.218;74;118
Concord;;;كونكورد|Конкорд;37.978;-122.031;172;265
Leiria;;;لييريا|Лейрия;39.744;-8.807;137;201
Puno;;;بونو|Пуно;-15.84;-70.022;130;193
Kamyshin;Камышин;;كاميشين;50.089;45.413;143;209
Shuanglonghu;;;;29.716;106.607;34;73
Nimach;;;;24.459;74.866;77;125
Kafr ad Dawwār;;كفر الدوار;Kafr ad Dawwar|Kafr al-Dawar|Kafr ed-Dauwar;31.134;30.13;49;90
Águas Claras;;;;-15.84;-48.027;20;44
Bosque Saúde;;;;-23.609;-46.623;20;44
Novocheboksarsk;Новочебоксарск;;;56.111;47.478;143;103
Besançon;;;بزانسون|Бесансон;47.249;6.018;56;99
Lugazi;;;;0.368;32.938;171;258
Thành phố Sông Công;;;;21.477;105.841;176;122
Rosario;;;;13.632;121.221;132;195
Khardah;;;;22.719;88.378;77;125
Sakakah;;سكاكا;AJF|Sakaka|Сакака;29.97;40.206;145;231
Khenifra;;خنيفرة;Chenifra|Chunajfira|Jenifra|Хенифра;32.935;-5.662;102;156
Al Manāqil;;;Al Manaqil|El Managil|El Manaqil;14.246;32.989;146;232
Rustavi;Рустави;;;41.563;44.979;59;102
Jose Bonifacio;;;;-23.567;-46.433;20;44
Manzanillo;;;Мансанильо;20.342;-77.119;37;78
Yavatmāl;;;;20.393;78.132;77;125
Hālīsahar;;;;22.932;88.419;77;125
Serpukhov;Серпухов;;;54.92;37.416;143;103
Rionegro;;;Рионегро;6.155;-75.374;35;76
Shache;;;;38.417;77.241;34;74
Siheungdong;;;;37.452;126.911;90;138
Khanna;;;Ханна;30.705;76.222;77;125
Koidu;;;Koidu Taunas|Koidu Town|كواديتون سيفادو|Койду-Сефаду;8.644;-10.971;151;237
Norman;;;Норман;35.223;-97.439;172;259
Mosquera;;;;4.706;-74.23;35;76
Orekhovo-Borisovo Severnoye;Орехово-Борисово Северное;;;55.617;37.683;143;103
Ivanovskoye;Ивановское;;;55.767;37.833;143;103
Votorantim;;;;-23.547;-47.438;20;44
Buôn Hồ;;;;12.952;108.296;176;122
Chũ;;;;21.374;106.566;176;247
Västerås;;;فيستيروس|Вестерос;59.616;16.553;147;233
Seto;;;سيتو|Сето;35.233;137.1;84;132
Alhambra;;;;33.498;-112.134;172;264
Titāgarh;;;;22.743;88.373;77;125
Newcastle under Lyme;;;;53.0;-2.233;58;101
Opole;;;أبولوسكي|Ополе;50.671;17.926;134;197
Worcester;;;Вустер;-33.647;19.449;179;275
Elbląg;;;البلنغ|Елблаг;54.152;19.409;134;197
Gaojing;;;;31.322;121.475;34;73
Sirajganj;;;SAJ|Serajganj Municipality|Siradzhgandzh|Сираджгандж;24.458;89.708;11;27
Jequié;;;Жекие;-13.859;-40.085;20;41
Płock;;;بوتسك|Плоцк;52.547;19.706;134;197
Siguatepeque;;;;14.597;-87.831;70;114
Wałbrzych;;;واوب جيخ|Валбжих;50.771;16.284;134;197
Yevlakh;Евлах;;Avlakh|Evlak|Evlakh|يفلاخ;40.618;47.15;8;24
Mykilska Borshchahivka;;;;50.426;30.374;170;256
Al Manzalah;;المنزلة;Al Manzilah|El-Manzala;31.158;31.936;49;90
Wau;;;واؤ|Вау;7.701;27.99;155;241
Songnan;;;;31.35;121.482;34;73
Södermalm;;;;59.313;18.076;147;233
Athens;;;أثينا|Атенс;33.961;-83.378;172;260
Amaigbo;;;Амаигбо;5.789;7.838;122;185
Vila Mariana;;;;-23.588;-46.635;20;44
Chiang Mai;Чиангмай;;;18.79;98.985;161;247
Lafia;;;Lafia Beriberi|Lafija|لافيا|Лафия;8.494;8.515;122;185
Jiangyou;;;;31.767;104.717;34;73
Cikampek;;;Chikampek|Tjikampek;-6.42;107.456;74;118
Mustafābād;;;;28.72;77.268;77;125
Tengyue;;;;24.995;98.513;34;73
Shajing;;;;22.746;113.819;34;73
Jinfeng;;;;28.238;116.601;34;73
Sancti Spíritus;;;سانكتي سبيريتوس|Санкти Спиритус;21.934;-79.44;37;78
Mataró;;;Матаро;41.542;2.445;52;93
Kent;;;كينت|Кент;47.381;-122.235;172;265
Pakokku;;;Пакокку;21.335;95.084;108;162
Murom;Муром;;موروم;55.569;42.024;143;103
Daska Kalan;;;Daska;32.324;74.35;133;196
Sertãozinho;;;;-21.138;-47.99;20;44
Hāthras;;;;27.596;78.052;77;125
Pulong Santa Cruz;;;;14.273;121.076;132;195
Klaten;;;Kabupaten Klaten|Klathen;-7.706;110.606;74;118
Khasavyurt;Хасавюрт;;;43.249;46.586;143;103
Neftekamsk;Нефтекамск;;نفتكامسك;56.089;54.264;143;208
Villaverde;;;;40.35;-3.7;52;93
Simi Valley;;;سيمي فالي|Сими Вали;34.269;-118.781;172;265
Bayawan;;;باياوان|Байаван;9.365;122.804;132;195
Shakargarh;;;Shakargarr;32.264;75.16;133;196
Jorhat;;;Джорхат;26.758;94.203;77;125
Santa Cruz;;;;14.6;120.983;132;195
La Victoria;;;;10.227;-67.331;175;273
Pakpattan;;;;30.343;73.389;133;196
Jingzhi;;;;36.31;119.388;34;73
Danshui;;;Даньшуем;22.798;114.467;34;73
Circoiscrizione V;;;;45.101;7.655;81;129
Barcarena;;;;-1.506;-48.626;20;38
Solihull;;;سوليهل|Солихалл;52.414;-1.781;58;101
East Los Angeles;;;إيست لوس أنجيلس|Ист-Лос-Анджелес;34.024;-118.172;172;265
Lalitpur;;;Лалитпур;24.69;78.419;77;125
Jombang;;;Djombang|Kabupaten Jombang;-7.546;112.233;74;118
Maxixe;;;ماكسيكسى|Машише;-23.86;35.347;118;181
Nakhon Ratchasima;;;ناخون راتشاسيما|Накхонратчасима;14.971;102.102;161;247
Chinandega;;;تشينانديجا|Чинандега;12.63;-87.131;123;186
Al Jadīd;;الجديد;Al Jadid|Al'-Dzhadid|El-Gedid|Аль-Джадид;27.05;14.4;101;155
Lambaré;;;لامباره|Ламбаре;-25.347;-57.606;138;203
Valinhos;;;Валиньюс;-22.971;-46.996;20;44
Macheng;;;;31.18;115.022;34;73
Iizuka;;;ليزوكا|Иизука;33.637;130.687;84;132
Hua Hin;;;هوا هين|Хуа Хин;12.571;99.959;161;247
San Carlos del Zulia;;;;9.001;-71.927;175;273
Vilkhivskyi;;;;48.543;39.282;170;256
Rafaḩ;;رفح;Er Rafa|Rafa|Rafaa|Рафа;31.297;34.244;136;199
Ampang;;;Ampang Hilir|Ampang Jaya;3.15;101.767;117;179
Altamira;;;Алтамира;-3.203;-52.206;20;40
Guntakal;;;;15.171;77.362;77;125
Ālā'ĕr;;;ئارال|Арал;40.542;81.266;34;74
Santa Clara;;;سانتا كلارا|Санта Клара;37.354;-121.955;172;265
Pithampur;;;;22.602;75.696;77;125
Paseh;;;;-7.068;107.794;74;118
Mothīhāri;;;;26.649;84.917;77;125
Koganei;;;;35.7;139.511;84;132
Retiro;;;;40.413;-3.683;52;93
Nossa Senhora de Fátima;;;;22.208;113.548;34;75
Sunset Park;;;;40.645;-74.012;172;260
Topeka;;;Топека;39.048;-95.678;172;259
Orléans;;;;45.457;-75.504;26;56
Paek'ak;;;;39.463;125.606;89;137
Huicheng;;;;23.038;116.29;34;73
Puerto Ayacucho;;;بويرتو أياكوتشو|Пуэрто-Аякучо;5.66;-67.583;175;273
Gashua;;;;12.874;11.041;122;185
Les Cayes;;;Ле-Ке;18.192;-73.749;72;116
Salerno;;;ساليرنو|Салерно;40.675;14.793;81;129
Savannakhet;;;سافان ناخيت|Саваннахет;16.57;104.762;93;147
Munūf;;منوف;MINUF|Manuf|Menouf|Минуф;30.466;30.932;49;90
Watford;;;واتفورد|Вотфорд;51.655;-0.396;58;101
Giresun;;;Cerasus|Choerades|Gireson|غيرسون|Гиресун;40.917;38.387;166;252
Xiazhen;;;;34.802;117.112;34;73
Torbat-e Ḩeydarīyeh;;;Torbat-e Heydariyeh|Torbat-e-Heydari|Turbat-i-Haidari;35.274;59.219;79;127
Chaeryŏng-ni;;;;38.736;125.231;89;137
Kastamonu;;;Castamena|Castamon|Castamoni|قسطموني|Кастамону;41.378;33.775;166;252
Kanhangad;;;;12.308;75.106;77;125
‘Ajlūn;;عجلون;Adjlun|Adzhlun|Ajloun|Аджлун;32.333;35.753;83;131
Derince;;;Derinji;40.757;29.815;166;252
Sukawati;;;;-8.491;115.046;74;119
Jagdalpur;;;Джагдалпур;19.081;82.021;77;125
Kuopio;;;كووبيو|Куопио;62.892;27.677;54;97
Bang Sue;;;;13.811;100.531;161;247
Mailsi;;;Маилси;29.801;72.174;133;196
Los Ángeles;;;لوس آنخلس|Лос-Анхелес;-37.47;-72.354;32;70
Haimen;;;;23.193;116.612;34;73
Karabük;;;Karabiukas|Karabjuk|Karabuek|كارابوك|Карабук;41.205;32.628;166;252
Ntuzuma;;;;-29.739;30.949;179;275
Tsuruoka;;;تسوروكا|Тсуруока;38.722;139.822;84;132
Saint Peters;;;;51.367;1.417;58;101
Barbacena;;;;-21.226;-43.774;20;44
Uruma;;;Урума;26.376;127.859;84;132
Debre Tabor;;;دبره تابور;11.85;38.017;53;96
Sakiet ed Daier;;;Sakiet ed Dair|Saqiyat ad Da'ir;34.794;10.806;165;251
Nzega;;;;-4.217;33.183;169;255
Abilene;;;أبيلين|Абилин;32.449;-99.733;172;259
Ban Samae Dam;;;;13.59;100.387;161;247
Shahecheng;;;;36.938;114.506;34;73
Kumbo;;;;6.2;10.667;33;72
Ottawa South;;;;45.392;-75.687;26;56
Willemstad;;;ويلمستاد|Виллемстад;12.122;-68.886;39;80
Bălţi;Бельцы;;بالتي;47.763;27.929;103;157
Dokri;;;Dakri|Докри;27.374;68.097;133;196
Tyoply Stan;Тёплый Стан;;;55.62;37.493;143;103
Az Zulfī;;;Az Zilfi|Az Zulfi|ZUL;26.299;44.815;145;231
Sultan Kudarat;;;Султан-Кударат;7.229;124.258;132;195
Bet Shemesh;;;بيت شيمش|Бет Шемеш;31.731;34.993;76;124
Jagādhri;;;;30.167;77.304;77;125
Huixquilucan;;;;19.36;-99.35;116;169
Semnan;;;SNX|سمنان|Семнан;35.577;53.392;79;127
León;;;ليون|Леон;42.6;-5.57;52;93
San Francisco de Macorís;;;سان فرانسيسكو دي ماكوريس|Сан-Франсиско-де-Макорис;19.294;-70.253;45;86
Yushu;;;Юйшу;44.828;126.541;34;73
Yuanlin;;;;23.957;120.576;168;254
Santa Tecla;;;سانتا تيكلا|Санта Текла;13.677;-89.283;156;242
Guarapari;;;Гуарапари;-20.672;-40.502;20;44
Ciudad Valles;;;;21.996;-99.011;116;169
Ouahigouya;;;OUG|Uahiguja|واهيغويا|Уахигуя;13.577;-2.418;13;29
Poblacion;;;;14.379;121.025;132;195
Kashihara-shi;;;;34.509;135.793;84;132
Ashmūn;;أشمون;ASHMUN;30.297;30.976;49;90
Ağrı;;;AJI|Aari|Agiri|أغري|Агръ;39.715;43.04;166;252
Leeuwarden;;;ليوواردن|Леуварден;53.203;5.81;124;187
Bến Tre;;;بن تره|Бен Тре;10.241;106.376;176;122
Monza;;;منزا|Монца;45.58;9.272;81;129
New Mirpur City;;;Mirpur|Мирпур;33.148;73.752;133;196
Ji Paraná;;;;-10.885;-61.952;20;48
Chía;;;;4.859;-74.059;35;76
Olanchito;;;Оланчито;15.481;-86.574;70;114
Koreatown;;;;34.058;-118.301;172;265
Targówek;;;Таргувек;52.292;21.048;134;197
Lecheng;;;;25.128;113.35;34;73
Nancun;;;;36.533;120.134;34;73
Marand;;;Morand|مرند|Маранд;38.433;45.775;79;127
As Sinbillāwayn;;السنبلاوين;As Sinbillawayn|As Sunbullawayn|As-Sinbillawayn;30.883;31.463;49;90
Crawley;;;Кроули;51.113;-0.183;58;101
Rudnyy;Рудный;;Rudnyj;52.972;63.111;92;146
Magangué;;;Маганге;9.242;-74.755;35;76
Itaguaí;;;Итагуаи;-22.852;-43.775;20;44
Bemowo;;;Бемово;52.255;20.908;134;197
Metz;;;متز|Мец;49.119;6.173;56;99
Jiupu;;;;41.067;122.95;34;73
Dārjiling;;;Дарджилинг;27.033;88.267;77;125
Baoshan;;;Баошань;46.575;131.393;34;73
Salvaleón de Higüey;;;سالفاليون دي هيغويي|Сальвалеон-де-Игуэй;18.615;-68.708;45;86
São Mateus;;;Сан-Матеус;-18.72;-39.859;20;44
Butanta;;;;-23.57;-46.726;20;44
Thaton;;;;16.919;97.37;108;162
Budapest III. kerület;;;;47.542;19.045;73;117
Kurichchi;;;;10.961;76.974;77;125
Lumajang;;;Kabupaten Lumajang|Loemadjang|Lumadjang;-8.133;113.225;74;118
Ise;;;إيسه|Исе;34.483;136.7;84;132
Hagonoy;;;;14.834;120.733;132;195
Uruguaiana;;;Уругуаяна;-29.755;-57.088;20;44
Samandağ;;;Alevisik|As Suwaydiyah|Saman Daghi|السويدية;36.08;35.976;166;252
Caraguatatuba;;;Карагуататуба;-23.62;-45.413;20;44
Itaituba;;;;-4.276;-55.984;20;40
Pinsk;Пинск;;;52.122;26.067;24;53
Telde;;;تيلدي|Телде;27.992;-15.419;52;94
Indramayu;;;Indramajoe|Indramaju;-6.326;108.32;74;118
Relizane;;غليزان;Ighil Izane|Prowincja Relizane|QZN|Релизан;35.737;0.556;46;87
Bordj el Kiffan;;برج الكيفان;Bordj El Kifan|Fort de l'Eau;36.749;3.192;46;87
Manas;Манас;;Джалал Абад|Джалал-Абад|Жалал-Абад|Жалал-Абад шаары|Celal-Abad|Djalalabad|Dschalalabat|Dzalal Abad|Dzalal Abadas|Dzalal-Abad|جلال آباد;40.945;72.993;86;134
Kirishima;;;;31.741;130.763;84;132
Orizaba;;;Орисаба;18.852;-97.1;116;169
Bento Gonçalves;;;;-29.171;-51.519;20;44
Luoyang;;;Лоян;23.162;114.273;34;73
Toba Tek Singh;;;;30.971;72.483;133;196
Bragança;;;;-1.054;-46.766;20;38
Honmachi;;;ياتسوشيرو|Ятсуширо;32.504;130.6;84;132
Wolfsburg;;;فولفسبورغ|Волфсбург;52.425;10.781;42;83
Niihama;;;نيهاما|Ниихама;33.96;133.305;84;132
Jiaohe;;;Цзяохэ;43.721;127.335;34;73
Tsaritsyno;Царицыно;;;55.625;37.65;143;103
Dos Hermanas;;;Дос Ерманас;37.283;-5.921;52;93
Ajapnyak;;;;40.199;44.471;3;3
Tabuk;;;;17.474;121.468;132;195
Tabuk;;;;17.408;121.278;132;195
Dam Dam;;;;22.633;88.423;77;125
Hoima;;;Хоима;1.433;31.352;171;258
Alagoinhas;;;Алагоиньяс;-12.136;-38.419;20;41
Az Zubayr;;الزبير;Az Zubair|Az Zuhair;30.392;47.702;78;126
Schöneberg;;;;52.498;13.344;42;83
Beppu;;;بيبو|Беппу;33.279;131.498;84;132
Hardoī;;;;27.395;80.132;77;125
Behbahān;;;Behbahan|Behbehan|بهبهان;30.596;50.242;79;127
Itatiba;;;;-23.006;-46.839;20;44
Huangzhou;;;Хуанчжоу;30.45;114.8;34;73
Sheepshead Bay;;;;40.591;-73.945;172;260
Puruliya;;;;23.331;86.363;77;125
Ubon Ratchathani;;;أوبون راتشاثاني|Убонратчатхани;15.238;104.849;161;247
Virginia;;;Вирджиния;-28.104;26.866;179;275
Brits;;;Бритс;-25.635;27.78;179;275
Barretos;;;بارريتوس|Барретус;-20.557;-48.568;20;44
Recklinghausen;;;Реклингхаузен;51.614;7.197;42;83
Xiulin;;;;29.717;112.4;34;73
Zhoucun;;;;36.817;117.817;34;73
Cherkessk;Черкесск;;تشركيسك;44.224;42.046;143;103
Haveli Lakha;;;Haveli;30.451;73.694;133;196
Maastricht;;;ماسترخت|Маастрихт;50.848;5.689;124;187
Amherst;;;Амхерст;42.978;-78.8;172;260
Igarassu;;;Игарасу;-7.834;-34.906;20;36
Tekirdağ;;;Bisanthe|Raedestum|Raidestos|تكيرداغ|Текирдаг;40.978;27.511;166;252
Shahr-e Ṣadrā;;;Sadra|Shahre Jadide Sadra|Shahre sadra|شهر صدرا;29.8;52.502;79;127
Victorville;;;فيكتورفيل|Викторвилл;34.536;-117.291;172;265
Burton upon Trent;;;Бъртън ъпон Трент;52.807;-1.643;58;101
Calumpit;;;;14.916;120.766;132;195
Lat Phrao;;;;13.803;100.607;161;247
Livoberezhnyi;;;;47.109;37.643;170;256
Göttingen;;;غوتينغن|Гёттинген;51.534;9.932;42;83
Titiwangsa;;;;3.178;101.703;117;179
Phasi Charoen;;;;13.715;100.437;161;247
Veshnyaki;Вешняки;;;55.724;37.82;143;103
Presnenskiy;Пресненский;;;55.759;37.558;143;103
Zābol;;;ACZ|Zabol|Zabol'|زابل|Заболь;31.031;61.495;79;127
Kaya;;;Kaja|XKY|كايا|Кая;13.088;-1.084;13;29
Xiangcheng;;;;25.467;100.562;34;73
Dharmavaram;;;;14.414;77.72;77;125
Gokalpur;;;;28.703;77.29;77;125
Ādīgrat;;;;14.277;39.462;53;96
Kotamobagu;;;Kotamobago|Kotamobagoe|Котамобагу;0.742;124.312;74;119
Carora;;;;10.173;-70.081;175;273
Vallejo;;;فاليجو|Валехо;38.104;-122.257;172;265
Bhadreswar;;;;22.824;88.338;77;125
Dorūd;;;Dorood Garan|Dorud|Dow Rud|دورود;33.492;49.062;79;127
Bern;Берн;;برن;46.948;7.447;30;68
San Pedro de la Paz;;;Сан Педро де ла Паз;-36.839;-73.1;32;70
Nagaon;;;;26.35;92.667;77;125
Lahti;;;لاهتي|Лахти;60.983;25.662;54;97
Vejalpur;;;;22.69;73.563;77;125
Longshui;;;;29.566;105.762;34;73
Siracusa;;;سرقوسة|Сиракуза;37.075;15.287;81;129
Mubende;;;;0.558;31.395;171;258
Stara Zagora;;;ستارا زاغورا|Стара Загора;42.432;25.643;14;30
Ondjiva;;;أوندجيفا|Онджива;-17.067;15.733;4;4
Alberton;;;Альбертон;-26.268;28.122;179;275
Gràcia;;;;41.402;2.156;52;93
Chikmagalūr;;;;13.322;75.774;77;125
Ekibastuz;Экибастуз;;Екибастуз|Екібастуз|Екібастұз|Экібастуз|EKB|Ehkibastuz|Ekibastouz|Ekibastus|Ekibastuza;51.724;75.323;92;144
Algeciras;;;الجزيرة الخضراء|Алхесирас;36.133;-5.451;52;93
Lafayette;;;لافاييت|Лафайет;30.224;-92.02;172;259
Lianhe;;;;47.133;129.274;34;73
Chico;;;تشيكو|Чико;39.728;-121.837;172;265
Bhadrak;;;Бхадрак;21.054;86.516;77;125
North Stamford;;;نورت استامفورد;41.138;-73.543;172;260
Bergamo;;;بيرغامو|Бергамо;45.696;9.667;81;129
Ruse;;;روسه|Русе;43.849;25.953;14;30
Sawai Madhopur;;;Савай-Мадхопур;26.023;76.344;77;125
Chơn Thành;;;;11.428;106.635;176;122
Ambikāpur;;;;23.119;83.195;77;125
Apalit;;;;14.953;120.77;132;195
Hartford;;;هارتفورد|Хартфорд;41.764;-72.685;172;260
Bukittinggi;;;Bukittingi|Fort de Kock|Букиттинги;-0.309;100.371;74;118
Dolisie;;;دوليسي|Долиси;-4.198;12.667;29;67
Zyuzino;Зюзино;;;55.656;37.568;143;103
Sorriso;;;;-12.545;-55.711;20;45
Ejido;;;Эхидо;8.547;-71.241;175;273
Berkeley;;;بيركيلي|Беркли;37.872;-122.273;172;265
Xilin Hot;;;;43.967;116.033;34;73
Plaridel;;;;14.887;120.857;132;195
West Palm Beach;;;ويست بالم بيتش|Вест Палм Бич;26.715;-80.053;172;260
Kashiwara;;;;34.45;135.767;84;132
Ikoma;;;إكوما|Икома;34.683;135.7;84;132
Heilbronn;;;هايلبرون|Хайльбронн;49.14;9.221;42;83
El Mourouj;;;;36.714;10.21;165;251
Ţūz Khūrmātū;;طوز;Khurmati|Touz Hourmato|Tozkhurmato;34.888;44.633;78;126
Trento;;;ترنتو|Тренто;46.068;11.121;81;129
Shahdad Kot;;;Shahdadkot|Shahdadpur;27.847;67.907;133;196
Catchiungo;;;;-12.566;16.226;4;4
Ingolstadt;;;Ингольштадт;48.765;11.424;42;83
Toa Payoh New Town;;;;1.336;103.85;148;234
Guará;;;;-15.81;-47.972;20;44
Lichuan;;;Личуань;30.3;108.85;34;73
Bukit Bintang;;;Star Hill|Starhill;3.147;101.71;117;179
Fengcheng;;;;40.454;124.072;34;73
La Concepción;;;;10.619;-71.838;175;273
Ulm;;;أولم|Улм;48.398;9.992;42;83
Mandoli;;;;28.703;77.31;77;125
San Carlos;;;سان كارلوس|Сан-Карлос;9.664;-68.587;175;273
Włocławek;;;فوتسوافك|Влоцлавек;52.648;19.068;134;197
Allentown;;;ألينتاون|Аллентоун;40.608;-75.49;172;260
Satara;;;Сатара;17.686;73.993;77;125
Bao'an Centre;;;;22.58;113.916;34;73
Charsadda;;;;34.148;71.741;133;196
Fernando de la Mora;;;فرناندو دلا مورا|Фернандо де ла Мора;-25.339;-57.522;138;203
Chūru;;;;28.304;74.967;77;125
Perugia;;;بيرودجا|Перуджа;43.112;12.389;81;129
Gangāpur;;;;26.472;76.717;77;125
Zhujing;;;;30.901;121.16;34;73
Bồ Đề;;;;21.056;105.867;176;247
Guelma;;قالمة;Calama|Galma|Gel'ma|Гельма;36.462;7.426;46;87
International City;;;Dubai International City;25.164;55.41;0;0
Dubai Marina;;مرسى دبي;Dubaj Marina|Dubaja Jakthaveno|Дубай Марина;25.085;55.146;0;0
Zhaoyuan;;;;37.365;120.41;34;73
Nabatîyé et Tahta;;النبطية والطهطا;An Nabatiyah at Tahta|NABATIEH TAHTA|Nabatieh|Набатия и Тахта;33.379;35.484;94;148
Rustaq;;الرستاق;Ar Rustaq|MNH|Qalʻat Kasra|Рустака;23.391;57.424;128;191
Solntsevo;Солнцево;;;55.637;37.381;143;103
Orekhovo-Zuyevo;Орехово-Зуево;;أوريخوفو-زويفو;55.812;38.992;143;103
Gereida;;قريضة;Gerejda|Гереида;11.275;25.14;146;232
Cabudwaaq;;;Abduuch|Abduuk|Abduwak;6.246;46.225;153;96
Cheremushky;;;Черемушки;46.433;30.712;170;256
Madhyapur Thimi;;;;27.681;85.388;126;189
Saint-Louis-de-Terrebonne;;;;45.702;-73.787;26;56
Evansville;;;إيفانسفيل|Эвансвилл;37.975;-87.556;172;259
Bonon;;;;6.927;-6.049;31;69
Bottrop;;;Боттроп;51.524;6.928;42;83
Ghotki;;;Gotki;28.004;69.316;133;196
Kwekwe;;;كويكوى|Квекве;-18.928;29.815;181;277
Malindi;;;ماليندى|Малинди;-3.218;40.117;85;133
Ban I Chang;;;;13.711;99.896;161;247
Rize;Ризе;;Bechirias|Corum|Provinsi Rize|ريزه;41.021;40.522;166;252
Almirante Tamandaré;;;Алмиранти-Тамандаре;-25.325;-49.31;20;44
Palm Bay;;;بالم باي|Палм-Бей;28.034;-80.589;172;260
Salto;;;Сальто;-23.201;-47.287;20;44
Ann;;;;19.795;94.048;108;162
Leiden;;;لايدن|Лейден;52.158;4.493;124;187
Thon Buri;;;;13.725;100.485;161;247
Ajax;;;أجاكس|Аджакс;43.85;-79.033;26;56
Bergedorf;;;Бергедорф;53.485;10.229;42;83
Sambrial;;;;32.478;74.353;133;196
Pescara;;;بيسكارا|Пескара;42.458;14.203;81;129
Modakeke;;;Модакеке;7.383;4.26;122;185
Nobeoka;;;نوبيوكا|Нобеока;32.583;131.667;84;132
Silang;;;;14.216;120.971;132;195
Amanfrom;;;;5.535;-0.398;61;105
Moḩammad Shahr;;;Mohammad Shahr|Mohammadabad|محمد شهر;35.763;50.917;79;127
Īz̄eh;;;Izeh|Malamir;31.83;49.868;79;127
Nazilli;;;Nasly|Nazili|Nazilis|Назилли;37.916;28.322;166;252
Daitō;;;;34.714;135.62;84;132
Hòa Cường;;;;16.043;108.182;176;122
Lira;;;Лира;2.25;32.9;171;258
Toledo;;;Толедо;-24.714;-53.743;20;44
Pforzheim;;;بفورتسهايم|Пфорцхайм;48.884;8.699;42;83
Salihli;;;;38.483;28.148;166;252
Arabkir;;;;40.206;44.504;3;3
Port Dickson;;;Arang Arang Anchorage|Arang-Arang;2.525;101.797;117;179
Berkane;;بركان;Berkan|Berkawe|Беркан;34.92;-2.32;102;156
Dordrecht;;;;51.81;4.674;124;187
Battambang;;;باتامبانج|Баттамбанг;13.103;103.198;87;135
Offenbach;;;Оффенбах;50.101;8.766;42;83
Arapongas;;;Арапонгас;-23.419;-51.424;20;44
Kitami;;;كيتامي|Китами;43.803;143.891;84;132
Vĩnh Yên;;;;21.309;105.605;176;247
Madhavaram;;;Мадхаварам;13.148;80.231;77;125
Cagua;;;;10.186;-67.459;175;273
Fujairah;;الفجيرة;Al Fujairah City|Al Fujayrah|Al-Fudjayra|Фужайра;25.116;56.341;0;0
Mandimba;;;;-14.352;35.651;118;181
Reykjavík;;;ريكيافيك|Рейкьявик;64.135;-21.895;80;128
Dohad;;;;22.833;74.26;77;125
Cheltenham;;;شلتنهام|Челтенам;51.9;-2.08;58;101
Huaraz;;;اواراز|Уараз;-9.526;-77.529;130;193
Santa Coloma de Gramenet;;;Санта-Колома-де-Граманет;41.452;2.208;52;93
Piraquara;;;;-25.442;-49.068;20;44
Barshi;;;بارسى|Барши;18.235;75.693;77;125
Lhasa;;;لاسا|Лхаса;29.65;91.1;34;73
Bắc Quang;;;;22.483;104.867;176;122
Xunchang;;;;28.454;104.715;34;73
Hưng Yên;;;هونج ين|Хунгйен;20.646;106.051;176;247
Miramar;;;;22.361;-97.9;116;171
Bremerhaven;;;برمرهافن|Бремерхафен;53.554;8.576;42;83
Queenstown;;;Куинстаун;-31.898;26.875;179;275
Nanbin;;;;29.999;108.109;34;73
Bandar-e Anzalī;;;Bandar Anzali|Bandar Pahlavi|Bandar Pahlevi;37.473;49.458;79;127
Khlong Luang;;;;14.065;100.646;161;247
Ādilābād;;;;19.672;78.536;77;125
Fargo;;;فارغو|Фарго;46.877;-96.79;172;259
Brugge;;;بروج|Брюгге;51.209;3.224;12;28
Jhunjhunūn;;;;28.126;75.398;77;125
Iguala de la Independencia;;;Игуала-де-ла-Индепенденсия;18.345;-99.541;116;169
Sarandi;;;;-23.444;-51.874;20;44
Senador Canedo;;;;-16.708;-49.093;20;44
Zomba;;;Зомба;-15.386;35.319;115;168
Sepatan;;;Sepaitan;-6.119;106.575;74;118
Malita;;;;6.415;125.612;132;195
Zielona Góra;;;جلونا غورا|Зелона Гура;51.935;15.506;134;197
Luodian;;;;31.416;121.334;34;73
Jetpur;;;;21.755;70.623;77;125
Tsentralno-Miskyi;;;;48.302;38.032;170;256
Uppal Kalan;;;;17.406;78.559;77;125
Maghāghah;;مغاغة;Magagha|Maghagha|Maghaghah;28.648;30.841;49;90
Pita Kotte;;;;6.891;79.901;95;149
Guiguinto;;;;14.833;120.883;132;195
Gudivāda;;;;16.435;80.996;77;125
Setúbal;;;ستوبال|Сетубал;38.524;-8.888;137;201
Torrejón de Ardoz;;;Торехон де Ардос;40.455;-3.47;52;93
Aizu-Wakamatsu;;;;37.491;139.945;84;132
Bama;;;;11.521;13.69;122;185
Ilobu;;;;7.839;4.487;122;185
Manolo Fortich;;;;8.37;124.864;132;195
Kiến An;;;;20.805;106.626;176;247
Jandira;;;;-23.527;-46.903;20;44
Guaratinguetá;;;Гуаратингета;-22.816;-45.193;20;44
San Rafael;;;سان رافائل|Сан Рафаел;-34.615;-68.332;5;11
Shaoshan;;;;27.917;112.517;34;73
Troparëvo;Тропарёво;;;55.656;37.485;143;103
Nghi Xuân;;;;18.658;105.752;176;247
Bārān;;;Баран;25.1;76.517;77;125
Narmadapuram;;;Хошангабад;22.747;77.727;77;125
Amreli;;;Амрели;21.6;71.212;77;125
Nakhon Pathom;;;ناخون باتوم|Накхонпатхом;13.82;100.044;161;247
Manfalūţ;;منفلوط;MANFALUT|Manfalut|Monfalut;27.313;30.97;49;90
Kakegawa;;;كاكيغاوا|Какегава;34.767;138.017;84;132
Handa;;;هاندا|Ханда;34.883;136.933;84;132
Wushan;;;;31.077;109.876;34;73
Friedrichshain;;;Фридрихсхайн;52.516;13.455;42;83
Abomey;;;أبوميي|Абомей;7.183;1.991;17;33
Sokodé;;;سوكوديه|Сокоде;8.983;1.133;160;246
Araguari;;;Арагуари;-18.647;-48.187;20;44
Tarnów;;;تارنوف|Тарнов;50.014;20.987;134;197
Bangkok Noi;;;;13.763;100.478;161;247
Jalingo;;;Dzhalingo|جالينجو|Джалинго;8.894;11.36;122;185
Raposo Tavares;;;;-23.592;-46.786;20;44
Saanich;;;سانيتش|Саанич;48.55;-123.369;26;55
Ibanda;;;;-0.134;30.496;171;258
Bairro da Penha;;;;-23.368;-46.311;20;44
Nyíregyháza;;;نيرغهازا|Ниредхаза;47.955;21.717;73;117
Sano;;;سانو|Сано;36.317;139.583;84;132
Karatsu;;;كاراتسو|Каратсу;33.443;129.97;84;132
Achinsk;Ачинск;;أتشينسك;56.268;90.501;143;218
Pudukkottai;;;Пудуккоттай;10.381;78.821;77;125
Shunyi;;;Шуньи;40.122;116.648;34;73
Rotherham;;;راترهام|Ротерам;53.43;-1.357;58;101
Ciudad de Villa de Álvarez;;;Вилья-де-Альварес;19.267;-103.738;116;169
Rouiba;;الرويبة;;36.738;3.281;46;87
Banyuwangi;;;BWX|Banjoewangi|Banjuwangi;-8.232;114.358;74;118
Tebingtinggi;;;;3.329;99.162;74;118
Tigwav;;;;18.431;-72.865;72;116
Narasaraopet;;;;16.235;80.049;77;125
Lisala;;;Лисале;2.151;21.517;27;65
Badin;;;BDN|Бадин;24.656;68.837;133;196
Banfora;;;BNR|Banforu|بانفورا|Банфора;10.641;-4.753;13;29
Punta Arenas;;;بونتا أرينس|Пунта Аренас;-53.163;-70.909;32;71
Kadoma;;;Кадома;-18.333;29.915;181;277
Midsayap;;;;7.191;124.53;132;195
Pyin Oo Lwin;;;;22.035;96.457;108;162
Clearwater;;;كليرواتر|Клирвотер;27.966;-82.8;172;260
Himamaylan;;;;10.099;122.871;132;195
Independence;;;إنديبندنس|Индепенденс;39.091;-94.416;172;259
Heroica Guaymas;;;Гуаймас;27.92;-110.899;116;176
Kedungwuni;;;Kedoengwoeni;-6.97;109.648;74;118
Ilebo;;;Илебо;-4.331;20.586;27;64
Kristiansand;;;كريستيانساند|Кристиансанд;58.147;7.996;125;188
Longjing;;;;42.771;129.423;34;73
Kroonstad;;;Крунстад;-27.65;27.235;179;275
Remscheid;;;رمشايد|Ремшайд;51.18;7.192;42;83
Billings;;;Биллингс;45.783;-108.501;172;266
Möng Yang;;;;21.848;99.677;108;162
Umuarama;;;;-23.766;-53.325;20;44
Čačak;;;تشاتشاك|Чачак;43.891;20.35;142;207
Ann Arbor;;;آن آربر|Анн-Арбор;42.278;-83.741;172;263
Los Baños;;;Лос-Баньос;14.17;121.242;132;195
Duekoué;;;;6.742;-7.349;31;69
Higashikurume;;;;35.752;139.512;84;132
Rishra;;;;22.724;88.346;77;125
Pinhais;;;;-25.445;-49.193;20;44
Kyzyl;Кызыл;;كيزيل;51.711;94.438;143;218
Cadiz;;;قادس|Кадиз;36.527;-6.289;52;93
Dąbrowa Górnicza;;;Домброва Гурнича;50.334;19.205;134;197
Fāqūs;;فاقوس;Fakous|Fakus|Faqus;30.728;31.797;49;90
Tacurong;;;;6.692;124.676;132;195
Hōfu;;;;34.05;131.567;84;132
Gabela;;;Габела;-10.851;14.38;4;4
Serangoon;;;;1.363;103.897;148;234
Serangoon New Town;;;;1.351;103.871;148;234
Funza;;;;4.716;-74.212;35;76
Merauke;;;MKQ|ميروكي|Мерауке;-8.5;140.406;74;120
Baripāda;;;;21.935;86.729;77;125
Kōnosu;;;;36.069;139.517;84;132
Soreang;;;Sereang;-7.033;107.518;74;118
Smolyanskyi;;;Смолянський;48.014;37.736;170;256
Dinaig;;;;7.17;124.208;132;195
Manp’o;;;;41.155;126.289;89;137
Muktsar;;;;30.474;74.517;77;125
El Monte;;;إل مونتي|Ел Монте;34.069;-118.028;172;265
Forlì;;;Форли;44.222;12.041;81;129
Azamgarh;;;Азамгарх;26.068;83.184;77;125
Santa Maria;;;;-16.031;-48.029;20;44
Masaka;;;Масака;-0.334;31.734;171;258
Cờ Đỏ;;;;10.094;105.429;176;122
Taldykorgan;Талдыкорган;;Талдикорган|Талдиқўрғон|Талдъкорган|Талды-Коргон|Gavrilovka|Gavrilovskoye|TDK|Taldi Kurgan|Taldikorgan|Taldiqo'rg'an|تالديكورغان;45.016;78.374;92;144
Moncloa-Aravaca;;;;40.435;-3.732;52;93
Gulin;;;;28.042;105.81;34;73
Al Majaz;;;;25.324;55.388;0;0
Thung Khru;;;;13.628;100.51;161;247
Barnāla;;;Барнала;30.375;75.549;77;125
Yelahanka;;;;13.101;77.596;77;125
Pattaya;Паттайя;;;12.933;100.883;161;247
Chittorgarh;;;شيتورجاره|Читторгарх;24.89;74.624;77;125
Chenggu;;;;33.149;107.326;34;73
Harlem;;;هارلم|Харлем;40.808;-73.945;172;260
Orléans;;;أورليان|Орлеан;47.902;1.904;56;99
Rouen;;;رؤن|Руан;49.443;1.099;56;99
Tinsukia;;;;27.489;95.36;77;125
Westminster;;;وستمنستر|Вестминстер;39.837;-105.037;172;266
Dasha;;;Даша;23.11;113.442;34;73
Yakeshi;;;Якэши;49.283;120.733;34;73
Ipiranga;;;;-23.6;-46.616;20;44
Makumbako;;;;-8.85;34.833;169;255
Khargone;;;;21.823;75.614;77;125
Mariara;;;;10.295;-67.718;175;273
Digos;;;;6.75;125.357;132;195
Tshilenge;;;;-10.967;22.9;27;64
Aïn Beïda;;;Ain Beida|Aine Beida|QBP;35.796;7.393;46;87
Shahre Jadide Andisheh;;;Shahrak-e Andisheh;35.68;51.019;79;127
Andīsheh;;;Andisheh|Andisheh-ye Shomali|Kesht Ejbari;35.747;51.277;79;127
Alcobendas;;;ألكوبينداس|Алкобендас;40.547;-3.642;52;93
Kissidougou;;;KSI|Kisidugu|Кисидугу;9.185;-10.1;63;107
San Tung Chung Hang;;;;22.279;113.943;69;113
Taganskiy;Таганский;;;55.733;37.667;143;103
Round Rock;;;راوند روك|Раунд Рок;30.508;-97.679;172;259
Noginsk;Ногинск;;نوجينسك;55.865;38.449;143;103
Tinaquillo;;;;9.919;-68.305;175;273
Wilmington;;;ويلمينغتون|Вилмингтон;34.236;-77.946;172;260
Cavite City;;;Кавите;14.484;120.899;132;195
Campo Grande;;;;-23.675;-46.688;20;44
East Harlem;;;هارلم الشرقية|Восточный Гарлем;40.795;-73.942;172;260
Formosa;;;;-15.537;-47.334;20;44
Tandil;;;تانديل|Тандил;-37.329;-59.137;5;5
Zoetermeer;;;;52.057;4.493;124;187
São Gonçalo do Amarante;;;;-5.793;-35.329;20;39
Sri Jayewardenepura Kotte;;;Шри-Джаяварденепура-Котте;6.883;79.907;95;149
Nasushiobara;;;ناسوشيوبارا|Насушиобара;36.977;140.066;84;132
Catanduva;;;Катандува;-21.138;-48.973;20;44
Várzea Paulista;;;;-23.211;-46.828;20;44
Baisha;;;;29.062;106.119;34;73
Banī Mazār;;بني مزار;Bani Mazar|Beni Mazar;28.495;30.805;49;90
Taunsa;;;;30.704;70.651;133;196
Urasoe;;;;26.259;127.73;84;132
Santana;;;;-23.49;-46.639;20;44
Yelets;Елец;;ييليتس;52.614;38.509;143;103
Suan Luang;;;;13.73;100.651;161;247
Parla;;;بارلا|Парла;40.236;-3.768;52;93
Mỹ Hào;;;;20.917;106.083;176;247
Anliu;;;;23.698;115.68;34;73
Ribeirão Pires;;;;-23.711;-46.413;20;44
Recanto das Emas;;;;-15.909;-48.064;20;44
Chunga;;;;-15.317;28.269;180;276
Novo-Peredelkino;Ново-Переделкино;;;55.645;37.336;143;103
Baidyabāti;;;;22.785;88.326;77;125
Okigwe;;;Okigwi;5.829;7.351;122;185
Ar Rifā‘;;الرفاع;Al-Riffa|Ar Rifa|Ar Rifa'|Риффа;26.13;50.555;15;31
Uzhhorod;Ужгород;;;48.624;22.295;170;256
Kasese;;;Касесе;0.183;30.083;171;258
Lengshuijiang;;;;27.688;111.429;34;73
Tianfu;;;;37.264;122.052;34;73
Arvada;;;أرفادا|Арвада;39.803;-105.087;172;266
Otaru;;;أوتارو|Отару;43.189;141.002;84;132
Tayabas;;;;14.026;121.593;132;195
Inkisi;;;;-5.131;15.054;27;65
Iriga City;;;;13.432;123.412;132;195
Vacoas;;;;-20.298;57.478;113;166
Beaumont;;;بومونت|Бомонт;30.086;-94.102;172;259
Vlorë;;;Au'lon|Au’lon|Avlon|فلوره|Вльора;40.47;19.484;2;2
Sanxia;;;Санься;24.934;121.371;168;254
Provo;;;بروفو|Прово;40.234;-111.659;172;266
Bastī;;;Басти;26.788;82.716;77;125
Peoria;;;بيوريا|Пеория;40.694;-89.589;172;259
Ezeiza;;;إيزيزا|Езеиза;-34.854;-58.525;5;5
Lasnamäe;;;Ласнамяэ;59.434;24.86;48;89
Xiva;Хива;;Chiva|Chiwa|Hiiva|Hiva|Jiva|Khiva|خيوة;41.386;60.364;174;271
Amasya;;;Amas'ja|Amasea|Amaseia|أماصيا|Амасья;40.653;35.833;166;252
Mendoza;;;مندوزا|Мендоза;-32.889;-68.846;5;11
Balkh;;;Bactra|Bactresh|Bakhtar|بلخ|Балх;36.756;66.897;1;1
Mingshui;;;;36.717;117.5;34;73
Vila Medeiros;;;;-23.489;-46.578;20;44
Phong Điền;;;;16.583;107.364;176;247
Wang Thonglang;;;;13.785;100.612;161;247
Carlsbad;;;كارلسباد|Карлсбад;33.158;-117.351;172;265
Mandera;;;Мандера;3.937;41.857;85;133
Qiaotou;;;;36.935;101.674;34;73
Gyumri;Гюмри;;غيومري;40.793;43.846;3;3
Silopi;;;Girgimac|Girikamo|Girikoma|Силопи;37.244;42.463;166;252
Gangavati;;;;15.431;76.529;77;125
Ambur;;;آمبور;12.792;78.716;77;125
Gorzów Wielkopolski;;;غورجوف ويلكوبولسكي|Гожов Велкополски;52.734;15.225;134;197
Simões Filho;;;;-12.784;-38.404;20;41
Giridih;;;;24.186;86.309;77;125
Phool Nagar;;;Bhai Pheru|Bhar Pheru|Mian-ki-Maur;31.202;73.949;133;196
Quezon;;;Кесон;7.73;125.099;132;195
Aryanah;;أريانة;Ar'jana|Ariana|Arjana|Арьяна;36.86;10.193;165;251
Tungipara;;;Tongipara;22.9;89.903;11;27
Ichinoseki;;;إتشينوسيكي|Ичиносеки;38.917;141.133;84;132
Khenchela;;خنشلة;Jenchela|Krenchela|Хенчела;35.436;7.143;46;87
Khon Kaen;;;خون كاين|Хон Каен;16.447;102.833;161;247
Odessa;;;أوديسا|Одесса;31.846;-102.368;172;259
Catalão;;;;-18.166;-47.946;20;44
Tando Muhammad Khan;;;Tando Mohammad Khan;25.124;68.537;133;196
Springfield;;;Спрингфиелд;39.802;-89.644;172;259
Somaroboro;;;;-25.346;28.834;179;275
Guadalajara de Buga;;;Буга;3.901;-76.298;35;76
Pamanukan;;;Pamanoekan;-6.284;107.811;74;118
Codó;;;;-4.455;-43.886;20;39
Pardīs;;;Jadid Pardis|Pardis|Shahr-e Jadid-e Pardis;35.747;51.812;79;127
Pleiku;;;بليكو|Плеику;13.983;108.0;176;122
Downey;;;داونى|Давни;33.94;-118.133;172;265
Lower Hutt;;;لور هوت|Лоуэр-Хатт;-41.217;174.917;127;190
Yuyao;;;Юяо;30.05;121.149;34;73
Rānyah;;رانية;Rania|Raniya|Raniyah;36.255;44.882;78;126
Hatsukaichi;;;Хацукаичи;34.35;132.333;84;132
Tung Chung;;;;22.288;113.942;69;113
Salto;;;سالتو|Салто;-31.388;-57.96;173;270
Siirt;;;SXZ|Sairt|Sert|سعرد|Сиирт;37.929;41.941;166;252
Korolyov;;;Корольовський район;50.245;28.7;170;256
Zhaozhou;;;Чжаочжоу;45.706;125.266;34;73
Villa Lugano;;;;-34.679;-58.473;5;5
Ochakovo-Matveyevskoye;Очаково-Матвеевское;;;55.684;37.447;143;103
Punta Cardón;;;Пунта-Кардон;11.658;-70.215;175;273
Akishima;;;أكيشيما|Акишима;35.721;139.38;84;132
Chililabombwe;;;;-12.365;27.823;180;276
Rivière-des-Prairies–Pointe-aux-Trembles;;;;45.641;-73.585;26;56
Worthing;;;Вортинг;50.818;-0.375;58;101
Navojoa;;;ناووخوا|Навохоа;27.071;-109.443;116;176
Offa;;;Оффа;8.149;4.721;122;185
Tobolsk;Тобольск;;;58.198;68.255;143;208
Tōkai;;;;35.023;136.909;84;132
Wardha;;;Вардха;20.739;78.598;77;125
Wansheng;;;;28.963;106.928;34;73
Pattoki;;;Mandi Pattoki|Patoki|Паттоки;31.02;73.853;133;196
Eunápolis;;;;-16.378;-39.58;20;41
Wayaobu;;;;37.136;109.66;34;73
Hikone;;;Хиконэ;35.25;136.25;84;132
Nagahama;;;Нагахама;35.383;136.267;84;132
Pingshan;;;;22.994;114.713;34;73
Songyuan;;;Сунъюань;45.129;124.828;34;73
Maba;;;;24.684;113.598;34;73
Fujimino;;;;35.902;139.525;84;132
Doncaster;;;دونكاستر|Донкастер;53.523;-1.131;58;101
Bình Thủy;;;;10.074;105.74;176;122
Dumaguete;;;دوماغويتي|Думагете;9.306;123.308;132;195
Budapest XIII. kerület;;;;47.53;19.081;73;117
Nippes;;;;50.965;6.953;42;83
Jaén;;;جيان|Хаэн;37.769;-3.79;52;93
Chengqiao;;;;31.631;121.393;34;73
Chorzów;;;خوجوف|Хожов;50.306;18.974;134;197
Porz am Rhein;;;;50.886;7.058;42;83
Louga;;;Luga|لوغا|Луга;15.619;-16.224;152;238
Elmhurst;;;إلم هرست;40.736;-73.878;172;260
Hoàng Mai;;;;19.268;105.716;176;247
Kamsar;;;Bagataye|Dougofissa|Dougoufissa;10.65;-14.617;63;107
Itabira;;;Итабира;-19.619;-43.227;20;44
Yaritagua;;;;10.081;-69.124;175;273
Shahdadpur;;;شهدادبور;25.925;68.623;133;196
Khwisero;;;;0.171;34.595;85;133
Costa Mesa;;;كوستا ميسا|Коста Меса;33.641;-117.919;172;265
Jauharabad;;;Joharabad;32.29;72.282;133;196
Miami Gardens;;;ميامي غاردنز|Майами-Гарденс;25.942;-80.246;172;260
Chesterfield;;;Честерфилд;53.25;-1.417;58;101
North Peoria;;;;40.718;-89.584;172;259
Shchyolkovo;Щёлково;;;55.925;37.972;143;103
Al Fashn;;الفشن;Al-Fashan|Al-Fashn|Эль-Фашн;28.823;30.899;49;90
Fairfield;;;فيرفيلد|Ферфилд;38.249;-122.04;172;265
Guanabacoa;;;;23.125;-82.301;37;78
Hammanskraal;;;;-25.409;28.287;179;275
Ōshū;;;أوشو|Ошу;39.139;141.168;84;132
Taourirt;;;;34.407;-2.897;102;156
Paulo Afonso;;;Паулу-Афонсу;-9.406;-38.215;20;41
Ţalkhā;;طلخا;Talha|Talkha;31.054;31.378;49;90
Neili;;;;24.973;121.261;168;254
Vihari;;;Vehari;30.044;72.356;133;196
Taonan;;;Таонань;45.333;122.785;34;73
Youkaichi;;;;35.116;136.198;84;132
Kazo;;;كازو|Казо;36.117;139.6;84;132
Santa Lucía Cotzumalguapa;;;;14.335;-91.023;66;110
Jönköping;;;يونشوبينغ|Йоншьопинг;57.781;14.156;147;233
City of Port Phillip;;;;-37.834;144.938;7;22
Tadepalligudem;;;;16.815;81.527;77;125
Haikou;;;;24.78;102.575;34;73
Lansing;;;لانسنغ|Лансинг;42.733;-84.556;172;263
Chanduasi;;;;28.452;78.783;77;125
Bagaha;;;;27.099;84.09;77;125
Nefteyugansk;Нефтеюганск;;;61.1;72.603;143;208
Reutlingen;;;رويتلينغن|Рейтлинген;48.491;9.204;42;83
Bushwick;;;Бушуик;40.694;-73.919;172;260
Upata;;;;8.016;-62.406;175;273
Shaowu;;;;27.341;117.483;34;73
Mengmao;;;;24.001;97.865;34;73
Tangará da Serra;;;;-14.619;-57.486;20;45
Lawang;;;;-7.835;112.695;74;118
Itacoatiara;;;;-3.143;-58.444;20;42
Bouskoura;;;;33.45;-7.652;102;156
Satu Mare;;;ساتو ماري|Сату Маре;47.799;22.863;141;206
Cubatão;;;Кубатао;-23.895;-46.425;20;44
Kaiyuan;;;Кайюань;42.533;124.04;34;73
Kisii;;;;-0.682;34.767;85;133
Petržalka;;;Петржалка;48.123;17.129;150;236
Kāzerūn;;;Kasrun|Kazarun|Kazeroun|كازرون|Казеруна;29.619;51.654;79;127
Ermelino Matarazzo;;;;-23.495;-46.474;20;44
Achalpur;;;أشلبور|Ачалпур;21.257;77.51;77;125
Guanare;;;غوانار|Гуанаре;9.039;-69.734;175;273
Wuzhishan;;;;18.782;109.501;34;73
Gravesend;;;;40.598;-73.965;172;260
Rochester;;;روتشيستر|Рочестер;44.022;-92.47;172;259
Gondal;;;;21.961;70.803;77;125
Chichawatni;;;;30.53;72.692;133;196
Farīdpur;;;Faridpur;23.606;89.841;11;27
Apopa;;;;13.807;-89.179;156;242
Carmona;;;;14.313;121.058;132;195
Laoag;;;Лаоаг;18.198;120.596;132;195
Elgin;;;إلجين|Элджин;42.037;-88.281;172;259
Dharashiv;;;عثمان آباد|Османабад;18.182;76.039;77;125
Xigang;;;;38.553;106.348;34;73
Chóngfú;;;;30.531;120.431;34;73
Taipa;;;;22.156;113.557;110;75
Port Blair;;;Порт Блер;11.666;92.746;77;125
Minatitlán;;;Минатитлан;18.0;-94.557;116;169
Esuk Oron;;;;4.803;8.253;122;185
Atbara;;عطبرة;ATB|Atbarah|Атбара;17.702;33.986;146;232
Vicenza;;;Виченца;45.547;11.547;81;129
Ciudad Guzmán;;;ثيوداد جوثمان|Сьюдад-Гусман;19.704;-103.464;116;169
Ballarat;;;بالارات|Балларат;-37.566;143.85;7;22
Tocoa;;;Токоа;15.683;-86.0;70;114
West Jordan;;;ويست جوردان|Вест-Джордан;40.61;-111.939;172;266
Passos;;;Пассос;-20.719;-46.61;20;44
Bagalkot;;;باجالاكوت|Багалкот;16.187;75.696;77;125
Lomas de Zamora;;;لوماس دي زامورا|Ломас де Замора;-34.757;-58.403;5;5
Yeoju;;;;37.296;127.634;90;138
Dūmā;;دوما;Douma|Duma|Ntouma|Дума;33.572;36.403;157;243
Winterthur;;;فينترتور|Винтертур;47.506;8.724;30;68
Novokuybyshevsk;Новокуйбышевск;;نوفوكويبيشفسك;53.097;49.94;143;210
Bou Saâda;;بوسعادة;Bou Saada|Bou Sada|Bu Sada;35.209;4.174;46;87
Marituba;;;;-1.355;-48.342;20;38
Abnūb;;أبنوب;Abnub;27.269;31.152;49;90
Qūchān;;;Gochan|Quchan;37.106;58.51;79;127
Kuningan;;;Koeningan;-6.976;108.483;74;118
Suriāpet;;;;17.141;79.62;77;125
Kandy;;;كاندي|Канды;7.291;80.634;95;149
Zefta;;زفتى;Zifta|Зифта;30.714;31.244;49;90
Nova Lima;;;Нова-Лима;-19.986;-43.847;20;44
Bangaon;;;Бангаон;23.046;88.831;77;125
Araxá;;;Араша;-19.593;-46.941;20;44
Inglewood;;;إنغليووود|Ингълуд;33.962;-118.353;172;265
Kilis;;;Ciliza|Kilisas|كلس|Килис;36.716;37.115;166;252
Conselheiro Lafaiete;;;Консельейру-Лафаети;-20.66;-43.786;20;44
Terrebonne;;;تيربون|Тербон;45.7;-73.647;26;56
Resende;;;Резенди;-22.469;-44.447;20;44
Kyimyindine;;;;16.809;96.124;108;162
Set Ka Lay;;;;16.814;96.114;108;162
Chelmsford;;;تشيلمسفورد|Челмсфорд;51.736;0.47;58;101
Marzahn;;;;52.545;13.57;42;83
Chiquimula;;;Чикимула;14.801;-89.546;66;110
Cileunyi;;;Tjileunji;-6.939;107.753;74;118
Ashoknagar Kalyangarh;;;;22.864;88.637;77;125
Mongu;;;مونغو|Монгу;-15.248;23.127;180;276
Mulhouse;;;مولوز|Мюлуз;47.752;7.329;56;99
Al Fqih Ben Çalah;;;Al Fqih Ben Calah|Fkih Ben Salah|Fquih Ben Salah;32.502;-6.688;102;156
Pulilan;;;;14.902;120.849;132;195
Beau Bassin-Rose Hill;;;بو باسين - روز هيل|Бо Бассен-Роз Хилл;-20.233;57.466;113;166
Tuscaloosa;;;توسكالوسا|Таскалуса;33.21;-87.569;172;259
Sogamoso;;;Согамосо;5.714;-72.934;35;76
Sainte-Foy;;;;46.781;-71.292;26;56
Mbale;;;Мбале;1.082;34.175;171;258
São Lourenço da Mata;;;Сан-Лоренсу-да-Мата;-8.002;-35.018;20;36
Montreuil;;;Монтрей;48.864;2.443;56;99
Terni;;;Терни;42.563;12.643;81;129
Deesa;;;Дис;24.256;72.179;77;125
Navadwīp;;;Навадвип;23.407;88.369;77;125
Maran;;;Kampong Maran;3.586;102.773;117;179
Nandurbar;;;ناندوربار|Нандурбар;21.367;74.241;77;125
Kasuga;;;كاسوغا|Касуга;33.526;130.461;84;132
Nsukka;;;QNK|Нсукка;6.858;7.396;122;185
Nguru;;;N'gourou|N’gourou;12.877;10.455;122;185
Mabopane;;;;-25.509;28.064;179;275
Namur;;;نامور|Намур;50.467;4.867;12;28
Encheng;;;Эньпин;22.187;112.304;34;73
Turhal;;;Turkhal|Турхал;40.388;36.081;166;252
Gò Vấp;;;;10.817;106.683;176;122
Richardson;;;ريتشاردسون|Ричардсон;32.948;-96.73;172;259
Bokhtar;Бохтар;;Курган Тюбе|Қӯрғонтеппа|KQT|Kurgan Tjube|Kurgan-Tyube|Qurghan Tyube|Qurghonteppa|بختار;37.837;68.778;162;248
Hadejia;;;;12.453;10.041;122;185
Zhuji;;;;29.719;120.242;34;73
Perpignan;;;بيربينيا|Перпиньян;42.698;2.895;56;99
Lowell;;;لوويل|Ловелл;42.633;-71.316;172;260
Manacapuru;;;Манакапуру;-3.3;-60.621;20;42
East Independence;;;;39.096;-94.355;172;259
Caen;;;كاين|Кан;49.186;-0.359;56;99
Kyivskyi;;;;49.609;34.529;170;256
Borāzjān;;;Borazdjan|Borazjan|Borazjun|برازجان;29.27;51.219;79;127
São Pedro da Aldeia;;;Сан-Педру-да-Алдея;-22.839;-42.103;20;44
Yenangyaung;;;;20.465;94.871;108;162
Gresham;;;غريشام|Грешам;45.498;-122.431;172;265
Antioch;;;أنتيوك|Антиоч;38.005;-121.806;172;265
Paulínia;;;بباوليستا|Паулиния;-22.761;-47.154;20;44
Manzini;;;مانزيني|Манзини;-26.499;31.38;158;244
St. John's;;;سانت جونز|Сент-Джонс;47.565;-52.709;26;62
Delicias;;;;41.649;-0.908;52;93
Masindi;;;Масинди;1.674;31.715;171;258
Kfar Saba;;;كفار سابا|Кфар Сава;32.175;34.907;76;124
Matsutō;;;;36.517;136.567;84;132
Cambridge;;;كامبريدج|Кембридж;42.375;-71.106;172;260
Sultānpur;;;;26.258;82.073;77;125
Delhi Cantonment;;;;28.6;77.133;77;125
Firozpur;;;;30.926;74.613;77;125
Bayugan;;;;8.756;125.767;132;195
High Point;;;هاي بوينت|Хай-Пойнт;35.956;-80.005;172;260
Datun;;;Датун;34.809;116.902;34;73
Manchester;;;مانتشستر|Манчестер;42.996;-71.455;172;260
Bāneh;;;Bane|Baneh|Bani|بانه|Бани;35.998;45.885;79;127
Geylang;;;;1.32;103.887;148;234
Kresek;;;Keresek;-6.131;106.38;74;118
Bender;Бендеры;;بندر;46.832;29.477;103;157
Mbombela;;;مبومبيلا|Мбомбела;-25.475;30.969;179;275
Rodenkirchen;;;;50.893;6.995;42;83
Sembawang Estate;;;;1.451;103.829;148;234
Tubarão;;;Тубаран;-28.467;-49.007;20;44
Gabès;;قابس;Abes|GAE|Gabes|Габес;33.881;10.098;165;251
Orkney;;;Оркнейские;-26.98;26.673;179;275
Qingnian;;;;36.841;115.711;34;73
Temecula;;;تيميكولا|Темекула;33.494;-117.148;172;265
Lucapa;;;Лукапа;-8.419;20.745;4;4
Mendip;;;;51.237;-2.627;58;101
Qal‘at Sukkar;;;Qalʻa Sikar|Qalʻat Sikar|Qalʻat Sukkar;31.863;46.073;78;126
An Nu‘mānīyah;;النعمانية;Al Bughaylah|An Nuʻmaniyah|Baghailah;32.556;45.413;78;126
Kufa;;الكوفة;Al Kufa|Al-Kufa|Al-Kufah|Куфа;32.051;44.44;78;126
Ressano Garcia;;;;-25.443;31.995;118;181
Noyabrsk;Ноябрьск;;;63.193;75.437;143;208
Sengerema;;;;-2.667;32.65;169;255
Bataysk;Батайск;;;47.137;39.757;143;103
Pisa;;;بيزا|Пиза;43.709;10.404;81;129
Linshui;;;;36.425;114.205;34;73
Kamagaya;;;;35.77;140.002;84;132
Sutton Coldfield;;;Сатон Колдфилд;52.567;-1.817;58;101
Hailun;;;;47.447;126.925;34;73
Maramag;;;;7.763;125.005;132;195
Kecskemét;;;Кечкемет;46.906;19.691;73;117
Seversk;Северск;;;56.601;84.886;143;219
Ciamis;;;Chiamis|Tjiamis;-7.326;108.353;74;118
Murrieta;;;Муриета;33.554;-117.214;172;265
Brovary;;;بروفاري|Бровары;50.511;30.791;170;256
Lak Si;;;;13.887;100.579;161;247
Wakefield;;;ويكفيلد|Уэйкфилд;53.683;-1.498;58;101
Centennial;;;سينتينيال|Сентенниал;39.579;-104.877;172;266
Shilong;;;;23.114;113.847;34;73
Richmond;;;ريتشموند|Ричмонд;37.936;-122.348;172;265
Corona;;;;40.747;-73.86;172;260
Thới Lai;;;;10.065;105.559;176;122
Sejoumi;;;As Sijumi|Sedjoumi;36.756;10.118;165;251
Pandit Deen Dayal Upadhyaya Nagar;;;;25.283;83.12;77;125
Dchira El Jihadia;;;Dcheira El Jihadia;30.373;-9.548;102;156
Didao;;;;45.347;130.837;34;73
Arsuz;;;Arsus|Aruz;36.413;35.89;166;252
Pelabuhanratu;;;Palaboehan|Palaboehanratoe|Palabuanratu;-6.987;106.551;74;118
Marugame;;;ماروغامه|Маругаме;34.283;133.783;84;132
Habikino;;;هابيكينو|Хабикино;34.553;135.591;84;132
Arzamas;Арзамас;;آرزاماس;55.396;43.838;143;103
Phalaborwa;;;Пхалаборва;-23.943;31.141;179;275
Walthamstow;;;والتامستو|Уолтъмстоу;51.591;-0.021;58;101
Pueblo;;;بويبلو|Пуебло;38.254;-104.609;172;266
Guaianases;;;;-23.543;-46.411;20;44
Ijebu-Igbo;;;;6.972;3.999;122;185
Sergiyev Posad;Сергиев Посад;;;56.312;38.139;143;103
Talisay;;;تاليساي|Талисай;10.738;122.967;132;195
San Juan;;;سان جوآن|Сан Хуан;-31.537;-68.526;5;9
Sehore;;;سهور|Сехор;23.2;77.083;77;125
Jianchang;;;;27.558;116.64;34;73
Hulan;;;Хулан;45.893;126.578;34;73
Matagalpa;;;ماتاجالبا|Матагальпа;12.928;-85.919;123;186
Khlong Toei;;;;13.71;100.582;161;247
Leninsk-Kuznetsky;Ленинск-Кузнецкий;;لنينسك-كوزنتسكي;54.657;86.174;143;217
Kiryū;;;كيرو|Кирю;36.4;139.333;84;132
Handeni;;;;-5.433;38.017;169;255
Balombo;;;Баломбо;-12.354;14.772;4;4
Zhongxiang;;;;31.166;112.583;34;73
Thunder Bay;;;ثاندر باي|Тандер-Бей;48.382;-89.25;26;56
Iwatsuki;;;;35.965;139.696;84;132
Pearland;;;بيرلاند|Перланд;29.564;-95.286;172;259
Dehui;;;;44.537;125.694;34;73
Pangkalanbuun;;;PKN|Pangkalan Bun|Pangkalanboeoen;-2.683;111.626;74;121
Waterbury;;;واتربوري|Ватербюри;41.558;-73.052;172;260
Greeley;;;غريلي|Грили;40.423;-104.709;172;266
Boulogne-Billancourt;;;بولون-بيانكور|Булонь-Бийанкур;48.835;2.241;56;99
Warīsān;;ورسان;Warisan|Warsan;25.167;55.407;0;0
Kalisz;;;كاليش|Калиш;51.761;18.091;134;197
Baia Mare;;;Бая-Маре;47.657;23.568;141;206
Mascara;;معسكر;MUW|Maskara|Маскара;35.397;0.14;46;87
Uromi;;;Уроми;6.7;6.333;122;185
Katumba;;;Катумба;-9.233;33.617;169;255
Móng Cái;;;;21.525;107.966;176;247
Vila Maria;;;;-23.514;-46.586;20;44
Kanpur Cantonment;;;;26.459;80.375;77;125
Komatsu;;;كوماتسو|Коматсу;36.403;136.451;84;132
West Covina;;;ويست كوفينا|Вест Ковина;34.069;-117.939;172;265
Enterprise;;;إنتربرايز;36.025;-115.242;172;265
Bānsbāria;;;;22.954;88.401;77;125
Girón;;;Хирон;7.068;-73.17;35;76
Baghlān;;;Baghlan|Baghlan - bghlan|Baghlan-e Jadid|باغلان|Баглан;36.131;68.708;1;1
Hanjia;;;;29.295;108.161;34;73
Trincomalee;;;ترينكومالي|Тринкомале;8.578;81.229;95;149
La Cité-Limoilou;;;;46.829;-71.226;26;56
Santiago;;;;16.688;121.549;132;195
Taibai;;;;30.825;108.358;34;73
Vedado;;;;23.138;-82.393;37;78
Dagenham;;;داجنهام;51.55;0.167;58;101
Xuyong;;;;28.17;105.435;34;73
North Charleston;;;نورث تشارلستون|Норт Чарлстон;32.855;-79.975;172;260
Sohar;;صحار;Al Sohar|As Suhar|OHS|Сохар;24.347;56.709;128;191
Nehe;;;Нэхэ;48.479;124.87;34;73
Oktyabrsky;Октябрьский;;;54.481;53.471;143;208
Tadpatri;;;;14.908;78.01;77;125
Birnin Kebbi;;;بيرنين كيبي|Бирнин Кебби;12.454;4.197;122;185
Santa Cruz;;;;14.281;121.416;132;195
Everett;;;إيفريت|Еверетт;47.979;-122.202;172;265
An Nuhūd;;النهود;Al Nihood|An Nahud|An Nuhud|Эн-Нухуд;12.7;28.433;146;232
Ŭllyul;;;;38.514;125.19;89;137
Rijeka;;;Риека;45.327;14.442;71;115
Douliu;;;Доулю;23.709;120.543;168;254
Luis Eduardo Magalhães;;;;-12.091;-45.785;20;41
Catbalogan;;;;11.775;124.886;132;195
College Station;;;كوليج ستيشن|Колледж-Стейшен;30.628;-96.334;172;259
As Salţ;;السلط;Al-Salt|As Salt|As-Sal't|Ас-Сальт;32.039;35.727;83;131
Mishima;;;ميشيما|Мишима;35.117;138.917;84;132
Baía Farta;;;;-12.604;13.197;4;4
Jalpāiguri;;;;26.517;88.733;77;125
Jalai Nur;;;Чжалайнор;49.45;117.7;34;73
Tajimi;;;تاجيمي غيفو|Тадзими;35.317;137.133;84;132
Castelar;;;كاستيلار|Кастелар;-34.651;-58.641;5;5
Pompano Beach;;;بومبانو سيتى|Помпано Бич;26.238;-80.125;172;260
Coronel;;;كورونل|Коронел;-37.034;-73.14;32;70
Dusit;;;;13.777;100.52;161;247
Mandurah;;;ماندوراه|Мандура;-32.527;115.722;7;17
Basingstoke;;;باسينجستوك|Басингстоке;51.262;-1.087;58;101
Bandırma;;;BDM|Banderma|Bandirma|Бандурма;40.352;27.977;166;252
Maidstone;;;Мейдстон;51.267;0.517;58;101
Tieli;;;;46.975;128.048;34;73
Umm Qaşr;;ام قصر;Omolgasr|Um Kasr|Umm Qasr;30.036;47.92;78;126
Santana;;;Сантана;-0.038;-51.175;20;38
Butterworth;;;BWH|Batervortas|Battervort|باتروورت|Баттерворт;5.399;100.364;117;179
Shaping;;;;22.77;112.958;34;73
Labé;;;LEK|Laba|Labe|Лаба;11.318;-12.283;63;107
Chālūs;;;Chalus|Чалус;36.655;51.42;79;127
Koszalin;;;كشالين|Кошалин;54.194;16.172;134;197
Bolzano;;;Болцано;46.491;11.34;81;129
South Fulton;;;;33.593;-84.673;172;260
Sherpur;;;;25.019;90.018;11;27
Obninsk;Обнинск;;أوبنينسك;55.11;36.612;143;103
Circoiscrizione VI;;;;45.102;7.7;81;129
Girardot City;;;Жирардо;4.301;-74.808;35;76
Koblenz;;;كوبلنس|Кобленц;50.354;7.579;42;83
Itaperuna;;;Итаперуна;-21.205;-41.888;20;44
Siegen;;;Зиген;50.875;8.024;42;83
Hirnytskyi;;;;48.021;37.969;170;256
Cambé;;;;-23.276;-51.278;20;44
Mangalagiri;;;;16.431;80.568;77;125
Thohoyandou;;;Тхохояндоу;-22.946;30.485;179;275
As Suwayq;;السويق;As Suwaiq|Suwaik;23.849;57.439;128;191
Norwalk;;;نوروالك|Норволк;33.902;-118.082;172;265
Yên Vinh;;;;18.667;105.667;176;247
Mitrovicë;;;Kosovska Mitrovica|Mitrovica|Mitrovice|ميتروفيتسا|Митровица;42.883;20.867;177;207
Yevpatoriya;Евпатория;;;45.201;33.367;170;257
Pati;;;Пати;-6.756;111.038;74;118
Elista;Элиста;;إيليستا;46.308;44.255;143;103
Breves;;;;-1.682;-50.48;20;38
Dera Murad Jamali;;;Temple Dera;28.547;68.223;133;196
Taungoo;;;Таунгу;18.943;96.434;108;162
Bedford;;;بيدفورد|Бедфорд;52.135;-0.466;58;101
Bagong Silangan;;;;14.706;121.108;132;195
Kangnyŏng;;;;37.907;125.51;89;137
Catia La Mar;;;;10.605;-67.032;175;273
Boulder;;;بولدر|Боулдер;40.015;-105.271;172;266
Anning;;;;24.923;102.485;34;73
Rayong;;;رايونج|Районг;12.681;101.258;161;247
Sirte;;سرت;Gasr Zaafran|Macomades-Euphranta|Qasr Sirt|Сирт;31.209;16.589;101;155
Kotri;;;Koti|Котри;25.366;68.308;133;196
Cherëmushki;Черёмушки;;;55.665;37.561;143;103
Broken Arrow;;;بروكن أرو|Броукэн Арроу;36.053;-95.791;172;259
Daly City;;;دالي سيتي|Дейли Сити;37.706;-122.462;172;265
Açailândia;;;;-4.947;-47.505;20;39
Cikarang;;;Chikarang|Tjikarang;-6.261;107.153;74;118
Arlit;;;Arhli|Arli|أرليت|Арлит;18.737;7.385;121;184
Bahārestān;;;Baharestan|Bahristan|بهارستان;32.488;51.773;79;127
Ba Đồn;;;;17.754;106.424;176;247
Ranebennur;;;;14.622;75.63;77;125
Longjiang;;;Лонцзян;47.336;123.196;34;73
Hwado;;;;37.653;127.308;90;138
Buhe;;;Бухэ;30.288;112.23;34;73
Hammamet;;الحمامات;Al Hammamat|Al-Hammamat|Hamametas|Хаммамет;36.4;10.617;165;251
Pindiga;;;;9.984;10.952;122;185
Berdyansk;;;Бердянск;46.756;36.788;170;256
Toufen;;;;24.688;120.909;168;254
Mīāneh;;;Meyaneh|Miane|Mianeh;37.421;47.715;79;127
Dakhla;;الداخلة;Ad - Dakhla|Ad Dakhla|Dajla|Дахла;23.685;-15.958;50;91
Paniqui;;;Паники;15.669;120.581;132;195
Novotroitsk;Новотроицк;;نوفوترويتسك;51.201;58.313;143;208
Bergisch Gladbach;;;Бергиш Гладбах;50.986;7.133;42;83
Rangamati;;;;22.643;92.192;11;27
Alchevsk;;;Алчевск;48.469;38.797;170;256
Sơn La;;;سون لا|Сон Ла;21.326;103.919;176;247
Mingachevir;Мингечевир;;Mengechaur|Min'nkatsebir|Mingacevir|مينغاشوير;40.764;47.062;8;24
Legnica;;;لغنيتسا|Легница;51.21;16.162;134;197
Drammen;;;درامن|Драммен;59.744;10.204;125;188
Pare;;;;-7.768;112.198;74;118
Tokoza;;;;-26.36;28.129;179;275
Sydney;;;سيدنى|Сидни;46.135;-60.183;26;63
Derbent;Дербент;;دربند;42.066;48.288;143;103
Xinghua;;;Синхуа;32.939;119.834;34;73
Khurja;;;;28.254;77.855;77;125
Mati;;;Мати;6.955;126.217;132;195
Arjawinangun;;;Ardjawinangoen|Ardjawinangoen-Koelan|Ardjawinangun;-6.645;108.41;74;118
Le Plateau-Mont-Royal;;;;45.528;-73.581;26;56
Funchal;;;فونشال|Фуншал;32.666;-16.925;137;202
Kishanganj;;;;26.102;87.955;77;125
Yautepec;;;;18.882;-99.067;116;169
Jataí;;;;-17.879;-51.722;20;44
Sergeli;Сергели;;Chartak;41.198;69.222;174;272
Azare;;;;11.675;10.191;122;185
Nantou;;;نانتو|Наньтоу;23.916;120.664;168;254
Ipojuca;;;Ипожука;-8.399;-35.064;20;36
Lahad Datu;;;LDU|Lahad Datu Town|Лахад-Дату;5.023;118.329;117;180
Vila Prudente;;;;-23.593;-46.573;20;44
Subulussalam;;;;2.662;97.883;74;118
Nova Serrana;;;;-19.876;-44.984;20;44
Paragominas;;;;-2.996;-47.355;20;38
Bukama;;;;-9.204;25.855;27;64
Ponnāni;;;;10.767;75.925;77;125
Tanza;;;;14.675;120.939;132;195
Inzai;;;إنزاي|Инзаи;35.835;140.164;84;132
Bhairab Bāzār;;;Bhairab|Bhairab Bazar|Bhairab Town;24.052;90.976;11;27
Chengtangcun;;;Тэнчжоу;35.084;117.191;34;73
Hindaun;;;;26.734;77.035;77;125
Jamālpur;;;;25.313;86.489;77;125
Abū Tīj;;أبو تيج;Abu Tig|Abu Tij|Abu Tik;27.045;31.318;49;90
Coatepeque;;;Коатепеке;14.704;-91.864;66;110
Baraki;;براقي;;36.667;3.096;46;87
Robāţ Karīm;;;Robat Karim|Shahriar|Shahryar|رباط كريم;35.485;51.083;79;127
'Ākra;;بيوك;Biuk|Biyuk|Byok;36.734;43.88;78;126
Sandy Springs;;;ساندي سبرينغز|Санди-Спрингс;33.924;-84.379;172;260
Burbank;;;بربانك|Бърбанк;34.181;-118.309;172;265
Taling Chan;;;;13.777;100.457;161;247
San Justo;;;سان خوستو|Сан-Хусто;-34.681;-58.564;5;5
Hòa Bình;;;;20.817;105.338;176;247
Saint-Paul;;;;-21.01;55.271;140;205
Ourense;;;Оренсе;42.337;-7.864;52;93
Nāgaur;;;;27.202;73.734;77;125
Riacho Fundo II;;;;-15.898;-48.047;20;44
Green Bay;;;غرين باي|Грийн Бей;44.519;-88.02;172;259
Mityana;;;Митьяна;0.417;32.023;171;258
Jizan;;جازان;Cizan|Djayzan|Djazan|Джизан;16.889;42.551;145;231
Texcoco de Mora;;;;19.512;-98.883;116;169
Bang Bon;;;;13.662;100.396;161;247
Nikopol;;;Никополь;47.568;34.391;170;256
Slovyansk;;;سلوفيانسك|Словяньск;48.85;37.597;170;256
Maranguape;;;;-3.891;-38.686;20;39
Santa Maria;;;سانتا ماريا|Санта Мария;34.953;-120.436;172;265
Assis;;;Ассис;-22.662;-50.412;20;44
San Francisco De Borja;;;;-12.089;-76.999;130;193
Yidu;;;;36.771;118.425;34;73
Nancy;;;نانسي|Нанси;48.684;6.185;56;99
Planaltina;;;;-15.453;-47.614;20;44
Araguaína;;;Арагуаина;-7.191;-48.207;20;43
Kuala Krai;;;Kuala Kerai|Kuala Krail;5.531;102.199;117;179
Zhonghe;;;;28.45;108.989;34;73
Universal City;;;يونيفرسال سيتي|Юниверсал-Сити;34.139;-118.353;172;265
Puyang Chengguanzhen;;;;35.706;115.028;34;73
Ikeda;;;Икеда;34.822;135.43;84;132
Waterloo;;;واترلو|Ватерлоо;43.467;-80.516;26;56
Ambala Sadar;;;;30.335;76.863;77;125
Chinautla;;;;14.703;-90.5;66;110
Salzgitter;;;زالتسغيتر|Зальцгиттер;52.157;10.415;42;83
Ville-Marie;;;;45.499;-73.57;26;56
Moratalaz;;;;40.407;-3.649;52;93
Bhiwadi;;;بهيوادي;28.21;76.861;77;125
Būndi;;;Бунди;25.439;75.637;77;125
Miryalaguda;;;;16.872;79.562;77;125
Daxing;;;Дасин;39.74;116.327;34;73
Artur Alvim;;;;-23.54;-46.486;20;44
Yezhou;;;;30.604;109.723;34;73
Hidalgo del Parral;;;Парраль;26.93;-105.666;116;177
Saijō;;;ساجيو|Сайджьо;33.917;133.183;84;132
Lavras;;;لفراس|Лаврас;-21.245;-45.0;20;44
Coronel Fabriciano;;;Коронел-Фабрисиану;-19.519;-42.629;20;44
Jena;;;يينا|Йена;50.929;11.59;42;83
Wichita Falls;;;ويتشيتا فولز|Вичита Фолс;33.914;-98.493;172;259
Brantford;;;برانتفورد|Брантфорд;43.133;-80.266;26;56
Gera;;;Гера;50.88;12.082;42;83
Tuyên Quang;;;تويين كوانج|Туйен Куанг;21.824;105.214;176;247
Ottakring;;;;48.217;16.3;6;16
Al Fāw;;الفاو;Al Faw|Al'-Fau|Fao|Аль-Фау;29.974;48.473;78;126
Angoche;;;أنغوتشي;-16.233;39.909;118;181
Depok;Депок;;;-7.763;110.432;74;118
Toride;;;توريده|Ториде;35.9;140.083;84;132
Mostar;;;Mandetrium|Mostara|موستار|Мостар;43.343;17.808;9;25
Mazyr;Мозырь;;;52.042;29.216;24;53
Kamloops;;;كاملوبس|Камлупс;50.666;-120.319;26;55
Mazabuka;;;Мазабука;-15.856;27.748;180;276
Lakeland;;;ليكلاند|Лейкланд;28.039;-81.95;172;260
Pozniaky;;;Позняки;50.403;30.624;170;256
Zhezqazghan;Жезказган;;Джезказган|Жезқазған|Жезқазғон|Bol'shoy Dzhezkazgan|Bol’shoy Dzhezkazgan|DZN|Dzhezkazgan|Jez-Kazgan|Jezgazgan|جيزقازغان;47.794;67.706;92;144
Pailou;;;;30.796;108.386;34;73
Lo Prado;;;Ло Прадо;-33.444;-70.726;32;70
Tizi Ouzou;;تيزي وزو;QZI|Tizi Uzou|Тизи Узу;36.712;4.046;46;87
Pulandian;;;;39.395;121.967;34;73
Helsingborg;;;هلسينغبورغ|Хелсингборг;56.047;12.694;147;233
Kot Addu;;;Kot-Adu;30.469;70.967;133;196
Bouaflé;;;;6.99;-5.744;31;69
Kara;;;كارا|Кара;9.551;1.186;160;246
Clovis;;;كلوفيس|Кловис;36.825;-119.703;172;265
Kafue;;;Кафе;-15.769;28.181;180;276
Wuchuan;;;;21.457;110.766;34;73
Muriaé;;;Муриаэ;-21.131;-42.366;20;44
Salaqi;;;;40.541;110.511;34;73
Kalulushi;;;;-12.842;28.095;180;276
Lewisville;;;لويسفيل|Льюисвилл;33.046;-96.994;172;259
Oued Zem;;واد زم;Wadi Zam;32.863;-6.574;102;156
Weldiya;;;ولديا|Уольдыя;11.828;39.592;53;96
Soyībug;;;;34.077;74.706;77;125
Izmaylovo;Измайлово;;;55.797;37.782;143;103
Kiselëvsk;Киселёвск;;;53.99;86.662;143;217
Jishu;;;;44.317;126.8;34;73
El Kelaa des Srarhna;;;El Kelaa des Sraghna|El Kelaa des Srharna;32.051;-7.411;102;156
Séguéla;;;سيجويلا|Сегела;7.961;-6.673;31;69
Ourinhos;;;Ориньюс;-22.979;-49.871;20;44
Totonicapán;;;Тотоникапан;14.912;-91.361;66;110
Abreu e Lima;;;Абреу-и-Лима;-7.912;-34.903;20;36
Ad-Damir;;الدامر;Ad Damir|Al-Damir|Ад-Дамир;17.599;33.972;146;232
Jagtiāl;;;;18.795;78.917;77;125
Woking;;;Уокинг;51.319;-0.559;58;101
Roorkee;;;روركى|Рорке;29.866;77.891;77;125
Edéa;;;إديا|Едеа;3.8;10.133;33;72
Yuxi;;;Юйси;24.355;102.542;34;73
Lincoln;;;لنكولن|Линколн;53.227;-0.538;58;101
Novo Gama;;;;-16.059;-48.039;20;44
Poá;;;;-23.528;-46.345;20;44
Bashan;;;;27.768;116.05;34;73
Nkpor;;;Mkpor|Нкпор;6.15;6.83;122;185
Berbérati;;;بربراتي|Берберати;4.261;15.792;28;66
Bacabal;;;Бакабал;-4.232;-44.782;20;39
Sangla Hill;;;;31.717;73.383;133;196
Tongren;;;;35.515;102.016;34;73
Tyler;;;تايلر|Тайлер;32.351;-95.301;172;259
Male;Мале;;MLE|Maale;4.175;73.509;114;167
El Cajon;;;الكاهون|Ел Кахон;32.795;-116.963;172;265
Mandaqui;;;;-23.459;-46.641;20;44
Piacenza;;;Пьяченца;45.052;9.693;81;129
Gardez;;;GRG|Gardeyz|Гардез;33.597;69.226;1;1
Zhanaozen;Жанаозен;;Жаңаөзен|Новый Узень|Novyj Uzen'|Novyy Uzen’|Schangaoesen|Zhangaoezen|Zhangaozen;43.341;52.862;92;141
Gangu Chengguanzhen;;;;34.736;105.326;34;73
Teziutlan;;;;19.817;-97.36;116;169
Kolda;;;KDA|كولدا|Колда;12.894;-14.941;152;238
Vila Matilde;;;;-23.539;-46.518;20;44
Udgīr;;;;18.393;77.118;77;125
San Mateo;;;سان ماتيو|Сан Матео;37.563;-122.326;172;265
Viseu;;;فيسيو|Визеу;40.662;-7.909;137;201
Nagda;;;;23.458;75.418;77;125
Moers;;;مئرس|Мерс;51.453;6.633;42;83
Brandon;;;براندون|Брандон;27.938;-82.286;172;260
Buzău;;;بوزاؤ|Бузъу;45.15;26.833;141;206
Reus;;;Реус;41.156;1.107;52;93
Prabumulih;;;Peraboemoelih|Perabumulih|Praboemoelih;-3.434;104.231;74;118
Itabaiana;;;;-10.685;-37.425;20;37
Francistown;;;فرانسستاون|Франсистаун;-21.17;27.508;23;52
Isehara;;;;35.399;139.31;84;132
Queluz;;;كويلوز|Келуж;38.757;-9.255;137;201
Ubá;;;Уба;-21.12;-42.943;20;44
Betūl;;;;21.901;77.902;77;125
Chikushino-shi;;;;33.496;130.516;84;132
Akademicheskoe;Академическое;;;60.014;30.395;143;103
Turgutlu;;;Caesarea Trocetta|Cassaba|Gasapa;38.495;27.7;166;252
Lida;Лида;;ليدا;53.883;25.3;24;53
Taitung;;;;22.76;121.145;168;254
Kalynivskyi;;;;48.007;37.854;170;256
San;;;;13.297;-4.896;107;161
Jahānābād;;;;25.214;84.987;77;125
Lethbridge;;;ليثبريدج|Летбридж;49.7;-112.819;26;57
Cursino;;;;-23.631;-46.621;20;44
Velikiye Luki;Великие Луки;;;56.341;30.544;143;103
Kashipur;;;Кашипур;29.214;78.957;77;125
Rialto;;;ريالتو|Риалто;34.106;-117.37;172;265
West Bromwich;;;وست بروميتش|Уест Бромич;52.519;-1.994;58;101
Itanhaém;;;Итаньяэн;-24.183;-46.789;20;44
Ghazīpur;;;;25.583;83.585;77;125
Tanjung Pandan;;;Pandan|TJQ|Tandjoengpandan;-2.734;107.635;74;118
Santo Antônio de Jesus;;;;-12.969;-39.261;20;41
Ikere-Ekiti;;;Ikare|Ikere;7.497;5.23;122;185
Hildesheim;;;هيلدسهايم|Хилдесхайм;52.151;9.951;42;83
Kharian;;;;32.816;73.887;133;196
Bendigo;;;بينديغو|Бендиго;-36.758;144.28;7;22
Rantauprapat;;;;2.1;99.833;74;118
Chumakivskyi;;;Чумакове;47.957;37.942;170;256
Nkayi;;;;-4.184;13.286;29;67
Amaravati;;;;16.514;80.516;77;125
Bogorodskoye;Богородское;;;55.814;37.721;143;103
Pārsābād;;;Farsabad|PFQ|Parsabad|فارس آباد|Парсабад;39.648;47.917;79;127
Lahān;;;;26.72;86.483;126;189
Liberec;;;ليبيريتس|Либеретс;50.767;15.056;41;82
Nagapattinam;;;;10.764;79.843;77;125
Qurayyat;;القريات;Al Qurayyat|An Nabk|An Nabk Abu Nakhlah;31.332;37.343;145;231
Buxar;;;;25.575;83.98;77;125
Portmore;;;;17.971;-76.887;82;130
Santa Rosa;;;سانتا روزا|Санта Роса;-36.616;-64.29;5;8
Palma Soriano;;;;20.211;-75.994;37;78
Pushkino;Пушкино;;بوشكينو;55.995;37.829;143;103
Khushāb;;;Khushab|Khushah;32.297;72.353;133;196
Lafiagi;;;;8.853;5.416;122;185
Caieiras;;;;-23.364;-46.741;20;44
Xincheng;;;Куча;41.715;82.932;34;74
Lyon 03;;;;45.761;4.852;56;99
Pasrur;;;Pasur;32.263;74.663;133;196
Belawan;;;;3.776;98.683;74;118
Pano Aqil;;;Pano Akil;27.856;69.111;133;196
Piatra Neamţ;;;بياترا نيامتس|Пятра-Нямц;46.917;26.333;141;206
Cabudare;;;;10.027;-69.262;175;273
Erlangen;;;ارلنجن|Ерланген;49.591;11.008;42;83
Tepexpan;;;;19.614;-98.936;116;169
Tivaouane;;;Tiwawan;14.952;-16.815;152;238
Entebbe;;;إنتيبي|Ентеббе;0.056;32.479;171;258
Davenport;;;دافنبورت|Давенпорт;41.524;-90.578;172;259
Darnah;;درنة;DNF|Daernae|Darna|Дарна;32.767;22.637;101;155
Dayrūţ;;ديروط;Dairut|Dairut el Mahatta|Dayrut;27.556;30.811;49;90
Whalley;;;;49.179;-122.867;26;55
Edison;;;Едисон;40.519;-74.412;172;260
Skhidni Kvartaly;;;;48.566;39.383;170;256
Curicó;;;كوريكو|Курико;-34.983;-71.239;32;70
Kangsŏn;;;;38.936;125.581;89;137
La Vega;;;لافيغا|Ла-Вега;19.22;-70.531;45;86
Shāhzādpur;;;Sahzadpur|Shahzadpur;24.177;89.599;11;27
Tulancingo;;;;20.084;-98.363;116;169
Perdizes;;;;-23.539;-46.681;20;44
Yono;;;;35.883;139.633;84;132
Apatzingán;;;;19.089;-102.357;116;169
Ciutat Vella;;;Старый город;41.38;2.173;52;93
Hillsboro;;;هيلسبورو|Хиллсборо;45.523;-122.99;172;265
Mormugao;;;Мармагао;15.389;73.815;77;125
Seoni;;;;22.085;79.55;77;125
Shabqadar;;;Shabgadar Fort|Shabkadar;34.216;71.555;133;196
Mitte;;;;52.52;13.405;42;83
Sabanalarga;;;;10.631;-74.922;35;76
Jishou;;;;28.319;109.733;34;73
Ngong;;;;-1.353;36.67;85;133
Sebeta;;;;8.917;38.617;53;96
Artëm;Артём;;;43.358;132.191;143;224
Tsuyama;;;تسوياما|Тсуяма;35.052;133.999;84;132
Limerick;;;Лимерик;52.665;-8.623;75;123
Birigui;;;Биригуи;-21.289;-50.34;20;44
Aurangābād;;;;24.752;84.374;77;125
Lampa;;;;-33.286;-70.876;32;70
Sungai Penuh;;;Soengaipenoeh|Sungeipenu;-2.056;101.391;74;118
Ituiutaba;;;Итиютаба;-18.974;-49.462;20;44
Ukhta;Ухта;;أوختا;63.569;53.691;143;103
Nakhon Si Thammarat;;;نخون سي تمارت|Накхонситхаммарат;8.433;99.967;161;247
Japeri;;;;-22.643;-43.653;20;44
Putatan;;;;14.399;121.05;132;195
Shuifu;;;;28.632;104.408;34;73
Kani;;;كاني غيفو|Кани;35.404;137.056;84;132
Ōnojō;;;أونجو|Оноджьо;33.536;130.479;84;132
Kot Radha Kishan;;;كوت رادها كشن;31.171;74.101;133;196
Al Jumayl;;الجميل;Al Jamil|El-Gemil;32.853;12.061;101;155
Shchukino;Щукино;;;55.8;37.45;143;103
Brateyevo;Братеево;;;55.638;37.764;143;103
Maldonado;;;مالدونادو|Малдонадо;-34.898;-54.95;173;270
Venlo;;;فنلو|Венло;51.37;6.168;124;187
Parintins;;;Паринтинса;-2.628;-56.736;20;42
Mairiporã;;;Майрипоран;-23.319;-46.587;20;44
Novara;;;Новара;45.447;8.621;81;129
Shūshtar;;;Shooshtar|Shushtar|Shushtehr|شوشتر|Шуштэр;32.05;48.848;79;127
Wilmersdorf;;;Вильмерсдорф;52.483;13.317;42;83
Al-Musayab;;المسيب;Al Musaiyib|Al Musayyib|Al'-Ehl'-Musajibe|Аль-Эль-Мусайибе;32.779;44.29;78;126
Pôr do Sol;;;;-15.855;-48.124;20;44
Hedong;;;;23.92;115.78;34;73
Hinganghāt;;;;20.549;78.84;77;125
Balsas;;;Бальсас;-7.532;-46.036;20;39
Zonguldak;;;ONQ|Sandaraca|Songuldak|زونغولداق|Зонгулдак;41.451;31.793;166;252
Iğdır;;;Colakert|IGD|Idir|اغدير|Игдир;39.924;44.045;166;252
Kawachi-Nagano;;;;34.441;135.583;84;132
Eastbourne;;;إيست بورن|Истборн;50.769;0.285;58;101
Dhamtari;;;;20.707;81.549;77;125
Delta;;;ديلتا|Делта;49.089;-123.053;26;55
Orsha;Орша;;;54.514;30.404;24;53
Worcester;;;وستر|Вустер;52.189;-2.22;58;101
Las Cruces;;;لاس كروسيس|Лас Крусес;32.312;-106.778;172;266
Székesfehérvár;;;سيكشفهيرفار|Секешфехервар;47.19;18.41;73;117
Lagarto;;;;-10.917;-37.65;20;37
Kindrativskyi;;;;48.303;38.055;170;256
Bath;;;باث|Бат;51.375;-2.362;58;101
Sidi Slimane;;;Sidi Slamain|Sidi Sliman|Сиди-Слимане;34.265;-5.926;102;156
Iida;;;إييدا|Иида;35.52;137.821;84;132
Los Puertos de Altagracia;;;;10.715;-71.522;175;273
South Bend;;;ساوث بند|Саут Бенд;41.683;-86.25;172;261
Kansk;Канск;;كانسك;56.202;95.718;143;218
Kalmiuskyi;;;;47.11;37.544;170;256
Chilliwack;;;;49.166;-121.953;26;55
Queenstown Estate;;;;1.294;103.802;148;234
Argenteuil;;;Аржантей;48.948;2.247;56;99
Khanty-Mansiysk;Ханты-Мансийск;;خانتي-مانسييسك;61.002;69.027;143;208
Isulan;;;;6.629;124.605;132;195
Itaim Bibi;;;;-23.586;-46.682;20;44
Mbaké;;;Mbacke|Mbake|Мбаке;14.79;-15.908;152;238
Pavlohrad;;;Павлоград;48.532;35.869;170;256
Simmering;;;;48.183;16.433;6;16
Mustafakemalpaşa;;;Kirmasti|Mustafakemalpasa|Mustafakemelpasa;40.038;28.409;166;252
Burayu;;;;9.035;38.661;53;96
Chilakalūrupet;;;;16.09;80.167;77;125
Malappuram;;;مالابورام|Малаппурам;11.042;76.082;77;125
Ébolowa;;;إبولووا|Эболова;2.9;11.15;33;72
Dartmouth;;;دارتموث|Дартмут;44.671;-63.577;26;58
Orihuela;;;أوريويلا|Ориуэла;38.085;-0.944;52;93
Kallang;;;;1.333;103.867;148;234
Sangju;;;Санджу;36.415;128.161;90;138
Perling;;;;1.481;103.684;117;179
Albany;;;ألباني|Албания;42.653;-73.756;172;260
Medina Estates;;;;5.666;-0.163;61;105
Chakwal;;;;32.933;72.854;133;196
Ngã Bảy;;;;9.814;105.821;176;122
Colatina;;;Колатина;-19.539;-40.631;20;44
Gillingham;;;Джиллингем;51.389;0.549;58;101
Suruç;;;Suruc|Suruch|Syuryuch|Суруч;36.976;38.425;166;252
Teófilo Otoni;;;تيوفيلو أوتوني|Теофилу-Отони;-17.858;-41.505;20;44
Huacheng;;;;24.067;115.613;34;73
Ocaña;;;Оканья;8.238;-73.356;35;76
Hồng Ngự;;;;10.8;105.35;176;122
Daoukro;;;Даукро;7.059;-3.963;31;69
Tokuyama;;;;34.05;131.817;84;132
Ţimā;;طما;Tima;26.908;31.435;49;90
Donghae City;;;;37.544;129.107;90;138
Standerton;;;;-26.934;29.242;179;275
Kanoya;;;كانويا|Каноя;31.383;130.85;84;132
Mokopane;;;Мокопане;-24.194;29.01;179;275
Dikirnis;;دكرنس;Dekernes|Dikinis|Dikirni|Дикирнис;31.089;31.595;49;90
New Bedford;;;نيو بدفورد|Нью Бэдфорд;41.635;-70.927;172;260
Lāhījān;;;Lahijan;37.204;50.009;79;127
Leuven;;;Лувен;50.88;4.701;12;28
Mezhdurechensk;Междуреченск;;ميجدوريتشينسك;53.69;88.062;143;217
Bānswāra;;;;23.541;74.442;77;125
Jolo;;;Холо;6.052;121.002;132;195
Ryazanskiy;Рязанский;;;55.733;37.767;143;103
Novyye Cherëmushki;Новые Черёмушки;;;55.7;37.583;143;103
Elbasan;;;Ehl'basan|Ehlbasan|الباسان|Елбасан;41.111;20.082;2;2
Pechersk;;;Печерськ;50.444;30.523;170;256
Ijok;;;Kampong Ijok|Kampung Ijok;3.317;101.4;117;179
Vista;;;فيستا|Виста;33.2;-117.243;172;265
Davie;;;ديفي|Дэви;26.063;-80.233;172;260
Errachidia;;الرشيدية;Al-Rashidiyya|Ar-Raszidijja|ERH|Эр-Рашидия;31.931;-4.427;102;156
Twifu Praso;;;;5.614;-1.55;61;105
Red Deer;;;رد دير|Ред Дир;52.267;-113.802;26;57
Solikamsk;Соликамск;;سولكامسك;59.667;56.743;143;208
El Progreso;;;Эль-Прогресо;15.4;-87.8;70;114
Chirmiri;;;;23.191;82.353;77;125
Chikusei;;;تشيكوسه|Чикусеи;36.316;139.982;84;132
Sungailiat;;;Soengailiat|Soengei Liat;-1.854;106.122;74;118
Arezzo;;;Ареццо;43.463;11.881;81;129
Újpest;;;;47.569;19.085;73;117
Calasiao;;;;16.011;120.36;132;195
Glazov;Глазов;;جلازوف;58.14;52.656;143;210
Rosarito;;;Росарито;32.36;-117.046;116;174
Kallithéa;;;كاليثيا|Калитеа;37.95;23.7;65;109
Ahar;;;Aher|Akhar|أهر|Ахар;38.477;47.07;79;127
Juan Díaz;;;;9.041;-79.441;129;192
Yên Bái;;;Йенбай;21.723;104.911;176;247
Grogol;;;;-7.601;110.819;74;118
Nāḩiyat al Iskandarīyah;;الإسكندرية;Al Iskandariyah|Iskandariya|Iskanderiyeh;32.887;44.346;78;126
Puerto Barrios;;;Пуерто Бариос;15.727;-88.598;66;110
Bakwa;;;;4.126;27.395;27;64
Itārsi;;;;22.615;77.762;77;125
Chinatown;;;;37.797;-122.409;172;265
Si Maha Phot;;;;13.966;101.514;161;247
Hà Tiên;;;Хатьен;10.383;104.488;176;122
Oleksiyivka;;;Алексеевка;50.045;36.193;170;256
Masjed Soleymān;;;Masjed Soleiman|Masjed Soleyman|Masjed-e Soleyman;31.936;49.304;79;127
Los Rastrojos;;;;10.026;-69.242;175;273
Vasco da Gama;;;Васко-да-Гама;15.396;73.816;77;125
Barakaldo;;;;43.296;-2.988;52;93
Lianjiang;;;;21.647;110.282;34;73
Oleksandrivskyi;;;;47.968;37.803;170;256
Ermelo;;;Эрмело;-26.533;29.983;179;275
Klagenfurt am Wörthersee;;;Клагенфурт-ам-Вёртерзее;46.625;14.305;6;16
Linxi;;;;39.712;118.45;34;73
Tiébo;;;;14.633;-16.233;152;238
Gangtok;;;Гангток;27.326;88.612;77;125
Datia;;;;25.673;78.459;77;125
Sakado;;;ساكودو|Сакадо;35.957;139.389;84;132
Sakata;;;ساكاتا|Саката;38.917;139.855;84;132
Ust’-Ilimsk;Усть-Илимск;;;58.001;102.662;143;221
Girona;;;Жирона;41.983;2.825;52;93
Renton;;;رينتون|Рентон;47.483;-122.217;172;265
Chust;Чуст;;Chust Shahri|Tschust;41.003;71.238;174;272
Kalmunai;;;;7.409;81.835;95;149
Udine;;;Удине;46.069;13.237;81;129
Xinzhai;;;;36.4;118.617;34;73
Phagwāra;;;;31.225;75.774;77;125
Izumisano;;;Идзумисано;34.417;135.317;84;132
Trier;;;ترير|Трир;49.756;6.639;42;83
Ginowan;;;;26.263;127.761;84;132
Inda Silasē;;;;14.103;38.283;53;96
Negara;;;;-8.357;114.617;74;119
Qaşr Bin Ghashīr;;;Qasr Bin Ghashir;32.683;13.183;101;155
Renala Khurd;;;Renala|Renala Hurda|Renala Kchurdas|رينالا خورد|Ренала-Хурд;30.879;73.599;133;196
Punta Cana;;;Пунта Кана;18.582;-68.404;45;86
Roanoke;;;روانوك|Роанок;37.271;-79.941;172;260
Kangding;;;Кандин;30.002;101.957;34;73
Alamar;;;Аламар;23.158;-82.278;37;78
Becontree;;;;51.553;0.129;58;101
Sumedang Utara;;;;-6.85;107.917;74;118
Jaffa;;;يافا|Яффа;32.05;34.752;76;124
Airoli;;;;19.151;72.996;77;125
Shahrak-e Pardīsān;;;Shahrak-e Elahiyeh|Shahrak-e Pardisan;34.557;50.802;79;127
P’yŏngsŏng;;;بيونغسونغ|Пхеньсон;39.246;125.872;89;137
Tājūrā’;;;Tagiura|Tajura'|Tajurah;32.882;13.351;101;155
Colonia Lindavista;;;;19.492;-99.125;116;169
Sentul;;;;3.183;101.683;117;179
Seri Manjung;;;;4.199;100.67;117;179
Bandar Mahkota Cheras;;;;3.054;101.798;117;179
Alasia;;;;6.475;3.169;122;185
Raja Jang;;;Baja Jang;31.221;74.255;133;196
Model Town;;;Walton;31.481;74.326;133;196
Subotica;;;Суботица;46.1;19.667;142;207
Tekstil’shchiki;Текстильщики;;;55.7;37.743;143;103
Nyagatare;;;;-1.295;30.323;144;230
Sabt Alalayah;;سبت العلايا;Sabt Al Alaya;19.577;41.964;145;231
Sakiet ez Zit;;;Saqiyat az Zayt;34.802;10.764;165;251
al-Yarmūk;;اليرموك;Al Yarmuk|Jarmuk|Mokhayam Al-Yarmouk Camp|Ярмук;33.47;36.302;157;243
Jaramānā;;جرمانا;Ceramana|Djaramana|Dscharamana|Джарамана;33.486;36.346;157;243
Qincheng;;;;27.213;116.53;34;73
Luckeesarai;;;;25.177;86.095;77;125
Menghuan;;;;24.435;98.584;34;73
Śródmieście;;;Средместье;52.229;21.016;134;197
Hāgere Hiywet;;;;8.983;37.85;53;96
San Angelo;;;سان أنجيلو|Сан-Анджело;31.464;-100.437;172;259
Kambove;;;;-10.874;26.597;27;64
Bislig;;;;8.215;126.316;132;195
Xixiang;;;;32.987;107.764;34;73
Dipalpur;;;Depalpur|Дипалпур;30.67;73.653;133;196
Kenosha;;;كينوشا|Кеноша;42.585;-87.821;172;259
Nabire;;;NBX|Nabarie;-3.36;135.501;74;120
Chanthaburi;;;جنتابوري|Чантхабури;12.61;102.104;161;247
Niagara Falls;;;نياجارا فولز|Ниагара-Фолс;43.1;-79.066;26;56
Dongsheng;;;Дуншэн;39.816;109.978;34;73
Andria;;;Андрия;41.231;16.298;81;129
Tucupita;;;توكوبيتا|Тукупита;9.063;-62.052;175;273
Clinton Township;;;;42.587;-82.92;172;263
Shikohābād;;;;27.108;78.587;77;125
Villa de Cura;;;;10.039;-67.489;175;273
Al Jammālīyah;;الجمالية;Al Jamaliyah|Al Jammaliyah|Al-Dzamalijja|Эль-Гамалия;31.181;31.865;49;90
San Chaung;;;;17.095;96.099;108;162
Wangkui;;;;46.832;126.477;34;73
Columbia;;;كولومبيا|Колумбия;39.24;-76.839;172;260
Zelenodolsk;Зеленодольск;;زيلينودولسك;55.844;48.518;143;103
Al Qūşīyah;;القوصية;Al Qusiyah|Al-Qusiyyah|Cusae;27.44;30.817;49;90
Dschang;;;جان|Дсчанг;5.444;10.053;33;72
Tucuruvi;;;;-23.475;-46.606;20;44
Hwasŏng;;;;41.256;129.493;89;137
Myŏnggan-dong;;;;41.137;129.495;89;137
Dhahran;;الظهران;DHA|Dahahron|Dahran|Дахран;26.289;50.114;145;231
Santiago de Compostela;;;سانتياجو دى كومبوستيلا|Сантяго де Компостела;42.881;-8.546;52;93
Roubaix;;;روبه|Рубе;50.694;3.175;56;99
Manbij;;منبج;Bambyce|Giyerapol|Hierapolis|Манбидж;36.528;37.955;157;243
Olomouc;;;أولوموتس|Оломоутс;49.596;17.252;41;82
Novoshakhtinsk;Новошахтинск;;;47.76;39.933;143;103
Erie;;;إيري|Ери;42.129;-80.085;172;260
Kāsganj;;;Касгандж;27.809;78.646;77;125
Šiauliai;;;شياولياي|Шяуляй;55.933;23.317;98;152
Hualien City;;;Хуалянь;23.977;121.604;168;254
Campo Mourão;;;;-24.043;-52.379;20;44
Meihekou;;;;42.529;125.679;34;73
Santander de Quilichao;;;;3.009;-76.485;35;76
Xinle;;;;38.349;114.685;34;73
Acharnés;;;;38.083;23.733;65;109
Qubo Saeed Khan;;;Qubo Saeed Khan Tehsil;27.874;67.709;133;196
Mafinga;;;;-8.3;35.294;169;255
Taman Melawati;;;Malawati|Melawati|Taman Malawati;3.211;101.748;117;179
Minyā al Qamḩ;;منيا القمح;Minin el Kombo|Minya al Qamh|Minya al-Qamh;30.516;31.346;49;90
Bang Rak;;;;13.731;100.524;161;247
Burao;;;BUO|Bur ʻo|برعو|Бурао;9.522;45.534;153;239
Bam;;;BXR|بم|Бам;29.106;58.357;79;127
Manavgat;;;Манавгат;36.787;31.441;166;252
Guercif;;;Garsif;34.226;-3.354;102;156
Khambhāt;;;;22.317;72.619;77;125
Tourcoing;;;توركوينغ|Туркоан;50.724;3.161;56;99
Kandhkot;;;;28.246;69.18;133;196
Saku;;;ساكو|Саку;36.217;138.483;84;132
Śródmieście;;;;51.113;17.081;134;197
Bhola;;;Bhola District|Bkhola|Бхола;22.688;90.644;11;27
Talara;;;تالارا|Талара;-4.577;-81.272;130;193
Riberalta;;;Рибералта;-11.01;-66.053;19;35
Linghe;;;;36.364;119.077;34;73
Siverskodonetsk;;;Северодонецк;48.944;38.488;170;256
Morón;;;مورون|Морон;-34.651;-58.622;5;5
Zárate;;;سراته|Зарате;-34.096;-59.024;5;5
Portsmouth Heights;;;;36.821;-76.369;172;260
Kohima;;;Кохима;25.675;94.111;77;125
Richmond Hill;;;;40.7;-73.831;172;260
Choma;;;تشوما|Чома;-16.809;26.988;180;276
Xingcheng;;;Синчэн;40.617;120.717;34;73
Bagé;;;Баг;-31.331;-54.107;20;44
Paoy Paet;;;Пойпет;13.658;102.564;87;135
Pandharpur;;;Пандхарпур;17.679;75.331;77;125
Kapurthala Town;;;كابورتهالا|Капуртхала;31.38;75.381;77;125
Itoshima;;;;33.542;130.184;84;132
Burzaco;;;بيورزاكو;-34.826;-58.395;5;5
Sarapul;Сарапул;;سارابول;56.476;53.798;143;210
Saint-Laurent;;;Сен Лоран;45.5;-73.666;26;56
Zwickau;;;اتسوكو|Цвикау;50.727;12.488;42;83
Circoiscrizione IV;;;;45.081;7.632;81;129
Kontagora;;;;10.403;5.471;122;185
Kaiserslautern;;;Кайзерслаутерн;49.443;7.772;42;83
Alief;;;;29.711;-95.596;172;259
Soma;;;Distretto di Soma|Germe|ضلع سوما|Сома;39.186;27.609;166;252
Thimphu;;;تيمفو|Тхимпху;27.466;89.642;22;51
Bocaue;;;;14.798;120.926;132;195
Votkinsk;Воткинск;;فوتكينسك;57.049;53.987;143;210
Caldas Novas;;;Калдас-Новас;-17.744;-48.628;20;44
Spring Hill;;;Спринг Хил;28.477;-82.525;172;260
São Sebastião;;;;-15.903;-47.776;20;44
Słupsk;;;سووبسك|Слупск;54.464;17.029;134;197
Tatuapé;;;;-23.537;-46.567;20;44
Renqiu;;;;38.709;116.101;34;73
Suifenhe;;;;44.4;131.148;34;73
Mahuva;;;;21.09;71.769;77;125
Cárdenas;;;Карденас;23.036;-81.206;37;78
Bridgetown;;;بريدج تاون|Бриджтаун;13.107;-59.62;10;26
Barra do Piraí;;;Барра-ду-Пираи;-22.47;-43.826;20;44
Compton;;;كومبتون|Комптон;33.896;-118.22;172;265
Serov;Серов;;سروف;59.597;60.586;143;208
Habboûch;;;Habbouch|Habboush|Habbush|Хаббуше;33.408;35.482;94;148
Phong Điền;;;;9.998;105.667;176;122
Xinshi;;;;31.047;113.141;34;73
Vĩnh Thạnh;;;;10.223;105.398;176;122
Landstraße;;;;48.202;16.388;6;16
Budapest IV. kerület;;;;47.562;19.089;73;117
League City;;;ليج سيتى|Лиг Сити;29.507;-95.095;172;259
Flint;;;فلينت|Флинт;43.013;-83.687;172;263
Silvassa;;;Силвасса;20.274;72.997;77;125
Xinyi;;;;22.373;110.947;34;73
Al Qaţīf;;القطيف;Al Qatif|Ehl'-Katif|El Katif|Эль-Катиф;26.565;50.009;145;231
Kōnan;;;Конан;35.332;136.87;84;132
Santa Cruz do Capibaribe;;;Санта-Крус-ду-Капибариби;-7.957;-36.205;20;36
Balāngīr;;;;20.704;83.49;77;125
Lagos de Moreno;;;;21.359;-101.933;116;169
Chengzihe;;;;45.336;131.005;34;73
Thayetmyo;;;;19.321;95.183;108;162
Penzing;;;;48.2;16.267;6;16
Xishan;;;Лилин;27.667;113.5;34;73
Leme;;;Лем;-22.186;-47.39;20;44
Allen;;;آلن|Аллен;33.103;-96.671;172;259
Barika;;بريكة;ZZB|Барика;35.389;5.366;46;87
Aïn Oussera;;بول كازيل;Ain Oussera|El Oussera|Paul Cazelles;35.451;2.906;46;87
Balashov;Балашов;;بالاشوف;51.551;43.171;143;212
Arsi Negele;;;;7.355;38.675;53;96
Dukuhturi;;;;-6.9;109.083;74;118
Iguatu;;;;-6.359;-39.299;20;39
Fasā;;;FAZ|Fasa|Fassa|فسا;28.938;53.648;79;127
Saint-Jean-sur-Richelieu;;;سان جان سور ريشليو|Сен-Жан-сюр-Ришелье;45.307;-73.263;26;56
Nawāda;;;;24.887;85.544;77;125
Lugo;;;لوغو|Луго;43.01;-7.556;52;93
Bhilai Charoda;;;;21.223;81.456;77;125
Mīnāb;;;Minab|ميناب|Минаб;27.131;57.087;79;127
Dar‘ā;;درعا;Adraa|Adratum|Dar'a|Дара;32.619;36.102;157;243
Shāmli;;;;29.45;77.31;77;125
Chitose;;;تشيتوزي|Читосе;42.819;141.652;84;132
Yeyuan;;;;36.417;118.5;34;73
Trelew;;;ترلئو;-43.249;-65.305;5;7
Kamyanets-Podilskyi;;;Каменец-Подолски;48.679;26.585;170;256
Zheleznogorsk;Железногорск;;;52.342;35.359;143;103
Kâhta;;;Kahta|Kakhta|Kolik|كاختا|Кахта;37.786;38.624;166;252
Santa Cruz de Yojoa;;;;14.981;-87.891;70;114
Dorchester;;;;42.297;-71.075;172;260
Erdenet;;;إردنيت|Ерденет;49.033;104.083;109;163
Hyesan-dong;;;;41.395;128.187;89;137
Temixco;;;Темиско;18.853;-99.225;116;169
Namalombwe;;;;-15.391;28.19;180;276
Asan;;;آسان|Асан;36.784;127.004;90;138
Catarman;;;Катарман;12.499;124.638;132;195
Jharsuguda;;;Джхарсугуда;21.855;84.007;77;125
Gò Công;;;;10.367;106.667;176;122
Guanhu;;;;34.425;117.995;34;73
Itaúna;;;Итауна;-20.075;-44.576;20;44
Tha Raeng;;;;13.868;100.645;161;247
Sādatpur Gujran;;;;28.728;77.248;77;125
Meidling;;;;48.167;16.333;6;16
Oulad Teïma;;;Oulad Teima|Ouled Teima;30.395;-9.209;102;156
Jiudian;;;;36.992;120.204;34;73
Gambēla;;;Гамбеле;8.25;34.583;53;96
Chalisgaon;;;;20.458;75.016;77;125
Rochdale;;;Рочдейл;53.618;-2.155;58;101
Aguachica;;;Агуачика;8.308;-73.617;35;76
Jérémie;;;Жереми;18.65;-74.117;72;116
Xinxing;;;;34.776;105.322;34;73
Herzliya;;;Герцлия;32.166;34.825;76;124
Parand;;;Mahal-e Ehdas-e Shahrak-e Maskuni-ye Parand|Shahr-e Jadid-e Parand;35.472;50.975;79;127
Rio Largo;;;;-9.478;-35.853;20;37
Pyinmana;;;Пинмана;19.738;96.207;108;162
Villupuram;;;;11.94;79.492;77;125
Amalner;;;امالنر;21.04;75.059;77;125
Kuje;;;;8.88;7.228;122;185
Luján;;;لوجان|Лухан;-34.566;-59.115;5;5
Swabi;;;;34.12;72.47;133;196
Hadera;;;Хадера;32.442;34.904;76;124
Deventer;;;دفنتر|Девентер;52.255;6.164;124;187
Villa Alemana;;;Вилья-Алемана;-33.048;-71.373;32;70
Brikama;;;Brikame|Брикама;13.271;-16.649;62;106
Tellicherry;;;Тхаласерй;11.748;75.493;77;125
Naxçıvan;Нахичевань;;Apovatirion|NAJ|Nachitschewan|ناختشيفان;39.209;45.412;8;24
Zhukovsky;Жуковский;;;55.595;38.12;143;103
Kameoka;;;كاميوكا|Камеока;35.0;135.583;84;132
Mission Viejo;;;ميسيون فيجو|Мишън Виехо;33.6;-117.672;172;265
Pará de Minas;;;Пара-ди-Минас;-19.86;-44.608;20;44
Cesena;;;Чезена;44.139;12.243;81;129
Manjeri;;;;11.12;76.12;77;125
Munakata;;;;33.796;130.559;84;132
Messaad;;;Messad|Мессад;34.154;3.503;46;87
Escalante;;;;10.84;123.499;132;195
Molenbeek-Saint-Jean;;;;50.85;4.312;12;28
Fangshan;;;;39.687;115.997;34;73
Chimaltenango;;;Чимальтенанго;14.659;-90.822;66;110
Magway;;;ماغوي|Магве;20.15;94.932;108;162
Tumbes;;;تومبس|Тумбес;-3.556;-80.443;130;193
Dijkot;;;;31.217;72.996;133;196
Quvasoy;Кувасай;;Kubasay|Kuvasa|Kuvasay|Kuwassai|Quwasoy;40.297;71.98;174;272
Beshariq;Бешарык;;Бешарыкского|Besharyk|Besharykskogo|Imeni Kirova|Kirovo|Kirowo;40.436;70.61;174;272
Bekobod;Бекабад;;Бекобод|Bagevat|Begovat|Begowat|Bekabad|Bekabadas;40.221;69.27;174;272
Jinniu;;;;25.801;100.574;34;73
Vicente Pires;;;;-15.81;-48.031;20;44
Caotun;;;;23.977;120.688;168;254
Ariquemes;;;Арикемис;-9.913;-63.041;20;48
Vacaville;;;فاكافيلي|Вакавил;38.357;-121.988;172;265
Grand-Bassam;;;Гран-Бассам;5.212;-3.739;31;69
Binga;;;;2.374;20.498;27;65
Yasuj;;;Jasudz|Jasudzh|YES|ياسوج|Ясудж;30.668;51.588;79;127
Villa Mercedes;;;;-33.676;-65.458;5;13
Ben Guerir;;;Benguerir;32.241;-7.954;102;156
Wabu;;;;37.59;127.22;90;138
Ventura;;;فينتورا|Вентура;34.278;-119.293;172;265
Khurarianwala;;;Chak Two Hundred Sixty-six Rakh Branch|Khurianwala|Khurrianwala;31.499;73.268;133;196
Houzhen;;;;36.991;118.966;34;73
Dogonbadan;;;Do Gonbadan|Dow Gonbadan;30.359;50.798;79;127
Sumber;;;Soember;-6.76;108.483;74;118
Highlands Ranch;;;Хайландс Ранч;39.554;-104.969;172;266
Francisco Beltrão;;;Франсиску-Белтран;-26.081;-53.055;20;44
Lawton;;;لوتون|Лавтон;34.609;-98.39;172;259
Azimpur;;;Azimpur  Dhaka  Bangladesh;23.73;90.385;11;27
Schwerin;;;شفيرين|Шверин;53.629;11.413;42;83
Beaverton;;;بيفيرتون|Бивертон;45.487;-122.804;172;265
Jaworzno;;;يافورجنو|Явожно;50.205;19.275;134;197
Corumbá;;;كورومبا|Корумба;-19.009;-57.653;20;46
Zhudong;;;;24.732;121.091;168;254
Gongguan;;;;21.8;109.6;34;73
Pouytenga;;;Pouitenga|Pouitenga-Tanlili;12.252;-0.426;13;29
Estelí;;;استيلي|Эстели;13.093;-86.356;123;186
Soligorsk;Солигорск;;;52.79;27.536;24;53
Nghĩa Đô;;;;21.05;105.8;176;247
Monkayo;;;;7.815;126.054;132;195
South Gate;;;سوث غيت|Южен Гейт;33.955;-118.212;172;265
Jounieh;;جونيه;Ciwni|Cuenye|Djounie|Джуния;33.981;35.618;94;148
Caloundra;;;Калундра;-26.803;153.122;7;21
Ceyhan;;;Dzejkhan|Dzhehjkhan|جيهان|Жейхан;37.025;35.818;166;252
Birgaon;;;;21.308;81.628;77;125
Shibata;;;شيباتا|Шибата;37.95;139.333;84;132
Stellenbosch;;;Стелленбос;-33.935;18.867;179;275
Bārmer;;;;25.746;71.392;77;125
Maribor;;;ماريبور|Марибор;46.556;15.646;149;235
Caçapava;;;;-23.101;-45.707;20;44
Portsmouth;;;بورتسموث|Портсмут;36.835;-76.298;172;260
Muroran;;;موروان|Муроран;42.317;140.988;84;132
Gütersloh;;;كوترسلوه|Гитерслох;51.907;8.379;42;83
Limpio;;;;-25.166;-57.486;138;203
Saint-Denis;;;سان دوني|Сен-Дени;48.936;2.354;56;99
Khōst;;;Houst|KHT|Khost|خوست|Хост;33.34;69.92;1;1
Avaré;;;;-23.099;-48.926;20;44
Sparks;;;سباركس|Спаркс;39.535;-119.753;172;265
Erechim;;;Эрешин;-27.635;-52.275;20;44
Cáceres;;;قشرش|Касерес;39.476;-6.372;52;93
Nanxi;;;;28.842;104.98;34;73
General Trias;;;;14.387;120.882;132;195
Pūth Kalān;;;;28.712;77.079;77;125
Japekrom;;;;7.576;-2.785;61;105
Ramenskoye;Раменское;;رامنسكوي;55.563;38.242;143;103
Ouislane;;;;33.914;-5.49;102;156
Hemel Hempstead;;;هيميل هيمبستيد|Хемел Хемпстед;51.754;-0.45;58;101
Kuniyamuttūr;;;;10.964;76.953;77;125
Bang Na;;;;13.667;100.642;161;247
Sardārshahr;;;;28.441;74.491;77;125
Sānand;;;;22.992;72.382;77;125
Sāhibganj;;;;25.244;87.635;77;125
Ash-Shaykh Zāyid;;الشيخ زايد;Sheikh Zayed City;30.02;31.0;49;90
Tema New Town;;;;5.654;0.026;61;105
Vilhena;;;Вилена;-12.741;-60.146;20;48
Lubu;;;;23.172;112.283;34;73
Jastrzębie Zdrój;;;Ястшембе-Здруй;49.955;18.575;134;197
Río Gallegos;;;Рио Галегос;-51.625;-69.252;5;14
Shimada;;;شيمادا|Шимада;34.817;138.183;84;132
Jinsha;;;Цзиньша;32.09;121.074;34;73
Ciudad Río Bravo;;;Рио-Браво;25.985;-98.09;116;171
Psie Pole;;;;51.146;17.035;134;197
São Cristóvão;;;Сан-Кристован;-11.015;-37.206;20;37
Ŭnch’ŏn-ŭp;;;;38.566;125.427;89;137
Paramagudi;;;;9.546;78.591;77;125
Shkodër;;;Iskodra|Scutari|Shkoder|سكوتاري|Шкодер;42.068;19.513;2;2
Zerakpur;;;;30.656;76.821;77;125
Las Rozas de Madrid;;;لاس روزاس دي مدريد|Розас де Мадрид;40.493;-3.874;52;93
Yuma;;;يوما|Юма;32.725;-114.624;172;264
Ducheng;;;;23.242;111.528;34;73
Cipolletti;;;كيبوليتي|Чиполлетти;-38.934;-67.99;5;8
Kamisu;;;كاميسو|Камису;35.897;140.667;84;132
Burdur;;;Bourdour|Bourntour|Buldur|بردود|Бурдур;37.72;30.291;166;252
Shenjiamen;;;;29.958;122.298;34;73
Ōmura;;;أومورا|Омура;32.921;129.954;84;132
San Carlos de Bariloche;;;باريلوتشي|Сан Карлос де Барилоче;-41.146;-71.308;5;8
Inhambane;;;إنهامبان|Инхамбане;-23.865;35.383;118;181
La Habana Vieja;;;;23.13;-82.353;37;78
Novopolotsk;Новополоцк;;نوفوبولوتسك;55.526;28.593;24;53
Tiruchengode;;;Тирученгоде;11.38;77.894;77;125
Amozoc de Mota;;;Амозок де Мота;19.046;-98.045;116;169
Brockton;;;بروكتون|Броктон;42.083;-71.018;172;260
Owendo;;;;0.291;9.505;57;100
Mons;;;مون|Монс;50.454;3.952;12;28
Hương Thủy;;;;16.422;107.64;176;122
Yotsukaidō;;;;35.65;140.167;84;132
Boli;;;Боли;45.753;130.585;34;73
Gafsa;;قفصة;Capsa|GAF|Гафса;34.425;8.784;165;251
Xiaoshan;;;Сяошань;30.167;120.259;34;73
Saint-Michel de l'Atalaye;;;;19.371;-72.335;72;116
Xingguo;;;;34.859;105.669;34;73
Pagoh;;;Paguh;2.15;102.77;117;179
Saquarema;;;;-22.899;-42.47;20;44
San Fernando;;;Сан Фернандо;36.476;-6.198;52;93
Dearborn;Дирборн;;ديربورن;42.322;-83.176;172;263
Federal Way;;;فيدرال واي|Федърал Уей;47.322;-122.313;172;265
Closepet;;;Раманагарам;12.722;77.281;77;125
Emmiganūr;;;;15.772;77.483;77;125
Labuan;;;Namin|Victoria|لابوان|Лабуан;5.28;115.248;117;179
Lindi;;;لندي|Линди;-9.997;39.716;169;255
Lee's Summit;;;Лис Саммит;38.911;-94.382;172;259
Daanbantayan;;;;11.247;124.015;132;195
Vaniyambadi;;;فانيمبدي;12.682;78.62;77;125
Delft;;;Делфт;52.007;4.356;124;187
Kovilpatti;;;;9.172;77.87;77;125
Asheville;;;آشفيل|Эшвилл;35.601;-82.554;172;260
Zaxo;;زاخو;Zakhaw|Zakho|Zakhu|Заху;37.149;42.686;78;126
Ushirombo;;;;-3.492;31.964;169;255
Aqaba;;العقبة;AQJ|Akaba|Akabe|Акаба;29.527;35.008;83;131
Catumbela;;;Катумбела;-12.43;13.547;4;4
Frederiksberg;;;فريدريكسبرغ|Фредериксберг;55.679;12.535;44;85
Kutloanong;;;;-27.833;26.75;179;275
Biu;;;;10.613;12.195;122;185
Olupona;;;Olupono;7.6;4.193;122;185
Romford;;;رامفورد;51.575;0.186;58;101
Ozerki;Озерки;;;60.039;30.311;143;103
Novogireyevo;Новогиреево;;;55.755;37.818;143;103
Vostochnoe Degunino;Восточное Дегунино;;;55.88;37.558;143;103
La Gazelle;;;;36.895;10.186;165;251
Cereté;;;;8.885;-75.791;35;76
Roquetas de Mar;;;روكويتاس دي مار|Рокетас де Мар;36.764;-2.615;52;93
Spokane Valley;;;سبوكان فالى|Спокан Вали;47.673;-117.239;172;265
Kanuma;;;كانوما|Канума;36.55;139.733;84;132
As Salamīyah;;السلمية;As Salamiyah|Salamias|Salamiyah;35.011;37.053;157;243
Parli Vaijnāth;;;;18.851;76.532;77;125
Bình Minh;;;;10.068;105.822;176;122
Alkmaar;;;ألكمار|Алкмаар;52.632;4.749;124;187
Tiko;;;;4.075;9.36;33;72
Wuchang;;;Учан;44.928;127.16;34;73
Djougou;;;جوجو|Джугу;9.709;1.666;17;33
Aracruz;;;Аракрус;-19.82;-40.273;20;44
Leskovac;;;ليسكوفاتس|Лесковац;42.998;21.946;142;207
Behshahr;;;Ashraf|Bekhshekhr|بهشهر|Бехшехр;36.692;53.553;79;127
Hanamaki;;;هاناماكي|Ханамаки;39.383;141.117;84;132
Tiflet;;;;33.895;-6.306;102;156
Fordham;;;;40.859;-73.898;172;260
Bibā;;ببا;Beba|Biba;28.924;30.985;49;90
Sanjō;;;سانجو|Сандзе;37.617;138.95;84;132
Nemby;;;;-25.395;-57.536;138;203
Livonia;;;ليفونيا|Ливониа;42.368;-83.353;172;263
Al Qurayn;;القرين;Al Qurayn wa Tawahin al Haysamiyah|Al'-Ehl'-Kurajn|Аль-Эль-Курайн;30.616;31.735;49;90
Mainpuri;;;Майнпури;27.229;79.029;77;125
Jaçanã;;;;-23.46;-46.575;20;44
Khāmgaon;;;;20.707;76.568;77;125
Anusawari;;;;13.895;100.614;161;247
Roswell;;;روزويل|Розвел;34.023;-84.362;172;260
Aksum;;;أكسوم|Аксум;14.121;38.723;53;96
Makrāna;;;;27.044;74.724;77;125
Yonezawa;;;يونيزاوا|Ёнезава;37.91;140.117;84;132
Orem;;;أوريم|Орем;40.297;-111.695;172;266
Allinagaram;;;;10.027;77.478;77;125
Dunhou;;;;27.05;114.9;34;73
Bayan Hot;;;;38.839;105.669;34;73
Tsentralno-Miskyi;;;;48.062;37.972;170;256
Ximeicun;;;;24.988;118.386;34;73
Yuzivskyi;;;Ворошиловський;48.0;37.8;170;256
Azumino;;;;36.288;137.887;84;132
Daxi;;;Та-Си-чен;24.884;121.29;168;254
Novyy Urengoy;Новый Уренгой;;;66.083;76.633;143;208
Boryeong;;;;36.349;126.598;90;138
Yilan;;;Илань;24.757;121.753;168;254
Awsīm;;أوسيم;Ausim|Awsim|Letopolis;30.123;31.136;49;90
Gjakovë;;;Dzhakovica|GJakovica|Gjakova|جاكوفا|Джаковица;42.38;20.431;177;207
Yishui;;;;35.785;118.628;34;73
Ruwa;;;رووا|Рува;-17.89;31.245;181;277
Sông Cầu;;;;13.456;109.223;176;122
Pendang;;;Kampong Pendang;5.995;100.479;117;179
Chomedey;;;;45.533;-73.75;26;56
Paracatu;;;Паракату;-17.222;-46.875;20;44
Fall River;;;فول ريفر|Фол Ривер;41.701;-71.155;172;260
Cacém;;;;38.767;-9.298;137;201
Gudiyatham;;;;12.946;78.874;77;125
Zhongduo;;;;28.847;108.764;34;73
Hayes;;;;51.516;-0.423;58;101
Ashiya;;;آشيا|Ашия;34.728;135.303;84;132
Dhār;;;Дхар;22.594;75.298;77;125
Lawrence;;;لورانس|Лоренс;38.972;-95.235;172;259
Gambat;;;Gampat|Gumbad|Гамбат;27.352;68.522;133;196
Gesundbrunnen;;;Гезундбруннен;52.55;13.391;42;83
Novoural’sk;Новоуральск;;;57.255;60.091;143;208
The Woodlands;;;ذا وودلاندز|Те-Вудлендс;30.158;-95.489;172;259
Zheleznogorsk;Железногорск;;;56.251;93.531;143;218
Bandar Kinrara;;;Kinrara;3.049;101.642;117;179
Fangcheng;;;;33.257;113.001;34;73
West Albany;;;;42.683;-73.778;172;260
Norrköping;;;نورشوبينغ|Норрчёпинг;58.594;16.183;147;233
Bohicon;;;;7.178;2.067;17;33
Daotian;;;;36.834;118.898;34;73
Yakima;;;ياكيما|Якима;46.602;-120.506;172;265
Kharkivskyi Masyv;;;;50.408;30.66;170;256
Baijiantan;;;;45.693;85.139;34;74
Yunnanyi;;;;25.424;100.689;34;73
Shuangliao;;;;43.511;123.501;34;73
Lajeado;;;Лажеаду;-29.467;-51.961;20;44
García;;;Вилья-де-Гарсиа;25.801;-100.586;116;171
Quincy;;;كوينسى|Куинси;42.253;-71.002;172;260
Aflou;;;Aflu;34.113;2.102;46;87
Yala;;;Яла;6.54;101.281;161;247
Dipolog;;;Диполог;8.567;123.335;132;195
Al-Qāsim;;القاسم;Al Qasim|Al'-Kasim|Imam Qasim|Аль-Касим;32.298;44.683;78;126
Baraut;;;;29.102;77.263;77;125
Zhaoyuan;;;;45.52;125.076;34;73
Michurinsk;Мичуринск;;ميتشورينسك;52.908;40.482;143;103
Kuala Nerus;;;Guala Nilusi;5.373;103.021;117;179
Kribi;;;Криби;2.937;9.908;33;72
Guadalajara;;;Гвадалахара;40.629;-3.162;52;93
Düren;;;Дирен;50.804;6.493;42;83
České Budějovice;;;تشيسكيه بوديوفيتسه|Ческе Будейовице;48.974;14.474;41;82
Fuwwah;;فوة;Fawwah|Fouah|Fowa|Фува;31.204;30.549;49;90
Yashio;;;;35.823;139.839;84;132
Flatbush;;;;40.652;-73.959;172;260
Lysychansk;;;Лисичанск;48.912;38.421;170;256
Monastir;;المنستير;Al Munastir|El Menstir|Hadrumetum|Монастир;35.778;10.826;165;251
Harlow;;;هارلو|Харлоу;51.777;0.112;58;101
Dalai;;;;45.5;124.3;34;73
Hesperia;;;هيسبيريا|Хеспирия;34.426;-117.301;172;265
Lere;;;Lera|Leri|Лера;10.386;8.573;122;185
La Spezia;;;Специя;44.103;9.824;81;129
Carson;;;كارسون|Карсон;33.831;-118.282;172;265
Barletta;;;Барлетта;41.314;16.282;81;129
Modi‘in Makkabbim Re‘ut;;;;31.894;35.015;76;124
Polatlı;;;Polath|Polatli|Polatly|Полатли;39.577;32.141;166;252
Tangwu;;;;36.447;118.86;34;73
Boca Raton;;;بوكا راتون|Бока Ратон;26.359;-80.083;172;260
Jiayue;;;;36.024;119.176;34;73
Budapest XVIII. kerület;;;;47.444;19.176;73;117
Santa Monica;;;سانتا مونيكا|Санта Моника;34.019;-118.491;172;265
Rubio;;;Рубио;7.702;-72.356;175;273
Praga Północ;;;;52.254;21.035;134;197
Kalyani;;;;22.976;88.434;77;125
Changping;;;Чанпин;40.216;116.235;34;73
Inagi;;;;35.633;139.5;84;132
Râmnicu Vâlcea;;;رمينكو فيلتشا|Ръмнику Вълча;45.1;24.367;141;206
Ōbu;;;أوبو|Обу;35.018;136.949;84;132
Galle;;;غالي|Галле;6.046;80.21;95;149
Stilfontein;;;;-26.845;26.768;179;275
Doddaballapura;;;;13.295;77.538;77;125
Heerlen;;;Хеерлен;50.884;5.982;124;187
Ozamiz City;;;Озамис;8.148;123.841;132;195
Lorca;;;Лорка;37.671;-1.702;52;93
Itajubá;;;Итажуба;-22.426;-45.453;20;44
Qonce;;;;-32.881;27.394;179;275
Jinja;;;جينجا|Джинджа;0.439;33.203;171;258
Nouméa;;;نومئا|Нумеа;-22.274;166.449;120;183
Kitakami;;;كيتاكامي|Китаками;39.283;141.117;84;132
Heho;;;Хехо;20.723;96.823;108;162
Kalaw;;;Кало;20.635;96.565;108;162
Wonosobo;;;Wanasaba|Wonosabo;-7.359;109.903;74;118
La Marsa;;;Al Marsa|El Marsa;36.878;10.325;165;251
Kineshma;Кинешма;;كينيشما;57.437;42.128;143;103
Negage;;;Негаге;-7.759;15.272;4;4
Bafra;;;Paura|Бафра;41.568;35.903;166;252
Chīrāla;;;;15.824;80.352;77;125
Wukari;;;Ukari;7.871;9.778;122;185
Krasnogorsk;Красногорск;;كراسنوغورسك;55.819;37.33;143;103
San Marcos;;;سان ماركوس|Сан Маркос;33.143;-117.166;172;265
Guaíba;;;;-30.114;-51.325;20;44
Pushkin;Пушкин;;;59.714;30.396;143;103
Hastings;;;هيستنغس|Гастингс;50.856;0.58;58;101
Moa;;;Моа;20.658;-74.951;37;78
Lianzhou;;;;24.782;112.371;34;73
Sunyani;;;;7.34;-2.327;61;105
Malacatán;;;;14.911;-92.058;66;110
Boyle Heights;;;;34.034;-118.205;172;265
Magadan;Магадан;;ماجادان;59.563;150.802;143;228
Banco Filipino Homes;;;;14.434;121.022;132;195
Beni Mered;;;;36.524;2.861;46;87
Igbo-Ora;;;Igbo-Awra;7.434;3.288;122;185
Cajamar;;;;-23.356;-46.877;20;44
High Peak;;;;53.368;-1.845;58;101
Akot;;;Акот;21.096;77.059;77;125
Kaizuka;;;;34.45;135.35;84;132
Palimanan;;;;-6.707;108.424;74;118
Fatehpur;;;;27.995;74.956;77;125
Patos;;;Патус;-7.024;-37.28;20;39
Yingqiu;;;;36.527;118.993;34;73
Plantation;;;بلانتيشن|Плантация;26.134;-80.232;172;260
Grudziądz;;;غروجونتس|Грудзендз;53.484;18.754;134;197
São João da Boa Vista;;;;-21.969;-46.798;20;44
Gharroli;;;;28.617;77.332;77;125
Njombe;;;نجومبه;-9.349;34.772;169;255
Rahlstedt;;;Ралштет;53.602;10.157;42;83
Semenyih;;;Semenyeh|Semeyih;2.952;101.843;117;179
Maizuru;;;مايزورو|Маизуру;35.45;135.333;84;132
Selong;;;Balli;-8.65;116.532;74;119
Concepción;;;;10.412;-71.689;175;273
Lynn;;;لين|Линн;42.467;-70.949;172;260
Villa María;;;فيلا ماريا|Вилла-Мария;-32.408;-63.24;5;6
Ratchaburi;;;Ратчабури;13.537;99.817;161;247
Pamekasan;;;Ramekasan;-7.157;113.475;74;118
Clementi Housing Estate;;;;1.316;103.765;148;234
Sendai;;;ساتسوماسينداي|Сендай;31.817;130.3;84;132
Al Hārithah;;الهارثة;Al Harithah|Al Harthah|Al'-Kharrisa|Аль-Харриса;30.585;47.761;78;126
Esslingen;;;Еслинген;48.74;9.305;42;83
Darlington;;;دارلينغتون|Дарлингтон;54.524;-1.55;58;101
Muğla;;;Mentese|Menteshe|Mobolla|مغلا|Мугла;37.218;28.366;166;252
Bang Phlat;;;;13.794;100.504;161;247
Tübingen;;;توبينغن|Тибинген;48.523;9.052;42;83
Pandeglang;;;Pandegelang;-6.308;106.107;74;118
Miami Beach;;;ميامي بيتش|Маями Бийч;25.791;-80.13;172;260
Rajpura;;;;30.479;76.593;77;125
Dongcun;;;;36.777;121.16;34;73
Lucas do Rio Verde;;;;-13.071;-55.915;20;45
Sibolga;;;FLZ|Kota Sibolga|Сиболга;1.74;98.781;74;118
Sakai;;;;36.147;136.194;84;132
Vila Formosa;;;;-23.568;-46.546;20;44
Arden-Arcade;;;Арден-Аркейд;38.602;-121.379;172;265
Pariaman;;;Kota Pariaman;-0.619;100.12;74;118
Kudus;;;Koedoes;-6.805;110.841;74;118
Ballarpur;;;;19.847;79.346;77;125
Rohri;;;Lohri;27.692;68.895;133;196
Westminster;;;ويستمينستير|Вестминстер;33.759;-118.007;172;265
Alessandria;;;Алессандрия;44.909;8.61;81;129
Longonjo;;;Логонжу;-12.908;15.248;4;4
Longmont;;;لونجمونت|Лонгмонт;40.167;-105.102;172;266
Hohoe;;;;7.152;0.474;61;105
Delmas;;;Дельмас;-26.147;28.683;179;275
Nasinu;;;;-18.071;178.513;55;98
Duitama;;;Дуитама;5.824;-73.034;35;76
Ponta Porã;;;Понта-Поран;-22.536;-55.726;20;46
Muan;;;موآن|Муан;34.99;126.479;90;138
Danjiangkou;;;Даньцзянкоу;32.543;111.509;34;73
Paranavaí;;;;-23.073;-52.465;20;44
Kot Kapūra;;;;30.581;74.826;77;125
Tepatitlán de Morelos;;;;20.817;-102.763;116;169
Bai’anba;;;;30.763;108.437;34;73
Kabirwala;;;;30.405;71.863;133;196
Erciş;;;Akancʻ|Arces|Arcis;39.026;43.36;166;252
Bugulma;Бугульма;;;54.538;52.798;143;103
El Shorouk;;الشروق;Ash-Shuruq;30.138;31.616;49;90
Sassari;;;ساساري|Сассари;40.726;8.556;81;129
Kilosa;;;كيلوزا|Килоса;-6.833;36.983;169;255
Cruzeiro do Sul;;;Крузейро до Сул;-7.628;-72.678;20;47
Gravatá;;;;-8.201;-35.565;20;36
Manhuaçu;;;Маньюасу;-20.258;-42.034;20;44
Caringin;;;Tjaringin;-6.706;106.821;74;118
Bhandāra;;;Бхандара;21.168;79.649;77;125
Santa Barbara;;;سانتا باربارا|Санта Барбара;34.421;-119.698;172;265
Pato Branco;;;Пату-Бранку;-26.229;-52.671;20;44
Ubatuba;;;Убатуба;-23.434;-45.071;20;44
Iserlohn;;;إزرلون|Исерлон;51.375;7.703;42;83
Witten;;;فيتن|Виттен;51.444;7.353;42;83
Nisshin;;;نيشين|Нисшин;35.137;137.052;84;132
Higashi-Matsuyama;;;;36.033;139.417;84;132
Cuamba;;;;-14.803;36.537;118;181
Stevenage;;;ستيفينيدج|Стивенедж;51.902;-0.203;58;101
Pickering;;;بيكرينغ|Пикеринг;43.9;-79.133;26;56
Cidade Ocidental;;;;-16.11;-47.933;20;44
Zhongshu;;;Чжуншу;24.517;103.767;34;73
Türkmenbaşy;Туркменбаши;;Красноводск|Туркменбашы|Туркменбаші|Түркменбашы|KRW|Krasnovodsk|Krasnowodsk|Krassnowodsk|Sagadam|Shagadam|تركمانباشي;40.022;52.955;164;250
Southport;;;Саутпорт;53.646;-3.01;58;101
Huazhou;;;;21.633;110.583;34;73
Phú Thọ;;;;21.4;105.222;176;247
Cáceres;;;Касерис;-16.071;-57.679;20;45
Ratingen;;;Ратинген;51.297;6.849;42;83
Porto Amboim;;;Порту Амбоим;-10.733;13.768;4;4
Soran;;ديانا;Diana|Diyana|Diyane;36.656;44.542;78;126
Redding;;;ردينغ|Реддинг;40.587;-122.392;172;265
Xingren;;;;25.433;105.233;34;73
Cárdenas;;;Карденас;18.001;-93.376;116;169
Grahamstown;;;Грэхэмстаун;-33.304;26.533;179;275
Banga;;;;6.424;124.776;132;195
Longquan;;;Лунцюань;24.672;102.161;34;73
Kalamariá;;;Каламария;40.583;22.95;65;109
Yatou;;;Жунчэн;37.157;122.438;34;73
Tanfang;;;;36.7;118.671;34;73
Kars;;;Cars|KSY|Kapc|قارص|Карс;40.598;43.085;166;252
Lingyuan;;;;41.24;119.401;34;73
Surallah;;;;6.375;124.745;132;195
Lodja;;;Лодж;-3.521;23.601;27;64
Tartu;Тарту;;;58.381;26.725;48;89
Sablayan;;;;12.835;120.769;132;195
Molārband;;;;28.503;77.314;77;125
Pergamino;;;بيرغامينو|Пергамино;-33.891;-60.575;5;5
Marl;;;Марл;51.657;7.09;42;83
Bagaha;;;;24.529;85.06;77;125
Macon;;;ماكون|Макон;32.841;-83.632;172;260
Bạch Mai;;;;20.983;105.833;176;247
Tucuruí;;;Тукурви;-3.766;-49.679;20;38
Jirapa;;;;10.537;-2.702;61;105
Rayachoti;;;;14.057;78.751;77;125
Arujá;;;;-23.396;-46.321;20;44
Al Minshāh;;المنشاة;Al Manshah|Al Minshah|El Manshah;26.477;31.804;49;90
Daisen;;;دايسين|Даисен;39.441;140.49;84;132
Nakonde;;;;-9.342;32.745;180;276
Bethlehem;;;Вифлеем;-28.231;28.307;179;275
Niğde;;;Nigdah|Nigde|Nigdeh|نيغدة|Нигде;37.966;34.679;166;252
Newmarket;;;نيوماركت|Ньюмаркет;44.05;-79.466;26;56
Lünen;;;لونن|Линен;51.616;7.529;42;83
Yaroslavskiy;Ярославский;;;55.883;37.717;143;103
Lefortovo;Лефортово;;;55.767;37.7;143;103
Launceston;;;لاونسستون|Лаунсестон;-41.439;147.135;7;23
Ga-Rankuwa;;;;-25.617;27.995;179;275
Gaoyou;;;;32.789;119.442;34;73
Kunjah;;;Kundzha|Кунджа;32.53;73.975;133;196
Lüleburgaz;;;Arcadiopolis|Arkadioupolis|Bergoule|Люлебургаз;41.402;27.357;166;252
Myitkyina;;;ميتكينا|Мьиткина;25.383;97.396;108;162
Lqoliaa;;;Lqliaa;30.298;-9.466;102;156
Yulinshi;;;Юйлинь;38.292;109.738;34;73
Chauk;;;Чаук;20.899;94.818;108;162
Al Badrashayn;;;Badrashen|El Badrashein;29.85;31.267;49;90
Thakhèk;;;ثاخيك|Такхек;17.41;104.831;93;147
Chinhoyi;;;تشينهوي|Чинхойи;-17.367;30.2;181;277
Namyangju;;;Намъянджу;37.637;127.214;90;138
‘Amrān;;عمران;Amran|Amrani|Amrao|Амран;15.659;43.944;178;274
Imizu;;;;36.768;137.126;84;132
Meridian;;;ميريديان|Меридиан;43.612;-116.392;172;267
San Leandro;;;سان ليندرو|Сан Леандро;37.725;-122.156;172;265
Kishorganj;;;Kisharganj|Kishoreganj|Kishoreganj Municipality;24.439;90.783;11;27
Mtwapa;;;;-3.939;39.749;85;133
Emure-Ekiti;;;Emure;7.436;5.459;122;185
Hanting;;;;36.771;119.211;34;73
Bohodukhivskyi;;;;47.967;37.863;170;256
Kattaqoʻrgʻon;Каттакурган;;Kattaqo’rg’on Shahri|Каттақўрғон|Kattakurgan|Kattaqo'rg'on Shahri|Kattaqoʻrgʻon|Kattaqo‘rg‘on|Kattaqurghon;39.905;66.266;174;271
Greenville;;;غرينفيل|Гринвилл;35.613;-77.366;172;260
Hradec Králové;;;هرادتس كرالوفه|Храдец Кралове;50.209;15.833;41;82
Tongren;;;;27.717;109.185;34;73
Körfez;;;Kjorfez|Korfez|Yaremdji|Кёрфез;40.767;29.783;166;252
Mihara;;;Михара;34.4;133.083;84;132
Çankırı;;;Cankiri|Changra|Changri|جانقري|Чанкури;40.6;33.615;166;252
Eslāmābād-e Gharb;;;Eslamabad|Eslamabad-e Gharb|Harunabad|اسلام آباد غرب;34.109;46.53;79;127
Chester;;;تشستر|Честер;53.191;-2.892;58;101
Moḩammadīyeh;;;Mohammadiyeh|Shahrak-e Mohammadiyeh|Zibashahr;36.224;50.182;79;127
Retalhuleu;;;Реталулеу;14.536;-91.678;66;110
Nanaimo;;;نانائمو|Нанаймо;49.166;-123.94;26;55
Ziway;;;;7.933;38.717;53;96
Palmerston North;;;بالمرستون نورث|Палмерстон Норт;-40.356;175.611;127;190
Kuznetsk;Кузнецк;;كوزنتسك;53.117;46.6;143;103
Tual;;;Toeal;-5.629;132.752;74;120
Montelíbano;;;;7.979;-75.42;35;76
Xihe;;;;31.686;113.466;34;73
Guliston;Гулистан;;Гулистон|Гулістан|Гүлистан|Гүлістан|Golodnaya Step'|Golodnaya Step’|Goulistan|Guelistan|Gulistan|Gulistanas;40.495;68.775;174;272
San Juan Bautista;;;;11.012;-63.944;175;273
Ústí nad Labem;;;أوستي ناد لابيم|Усти над Лабом;50.661;14.032;41;82
Cubal;;;Кубал;-13.039;14.245;4;4
Kadayanallur;;;;9.073;77.342;77;125
Phra Khanong;;;;13.702;100.602;161;247
Valparai;;;;10.327;76.951;77;125
Masvingo;;;ماسفينجو|Масвинго;-20.064;30.828;181;277
Abū Qurqāş;;أبو قرقاص;ABU QURQAS|Abu Gurgas|Abu Kerkae;27.93;30.838;49;90
Duobao;;;;30.67;112.69;34;73
Kirovo-Chepetsk;Кирово-Чепецк;;كيروفو-تشيبيتسك;58.551;50.031;143;213
Berdsk;Бердск;;بيردسك;54.754;83.096;143;220
Bougouni;;;Bougoum|Buguni;11.418;-7.483;107;161
Bela Bela;;;;-24.883;28.283;179;275
Pleven;;;بلفن|Плевен;43.418;24.617;14;30
Reconquista;;;الاسترجاع|Реконкиста;-29.15;-59.65;5;6
Huddinge;;;;59.237;17.982;147;233
Pollachi;;;;10.658;77.008;77;125
Daharki;;;;28.054;69.702;133;196
Sishui;;;;35.649;117.276;34;73
Prosperidad;;;بروسبريداد;8.58;125.896;132;195
El Khroub;;;El-Kroub|Kroubs;36.263;6.694;46;87
Alabel;;;;6.102;125.29;132;195
Wajir;;;Ваджир;1.747;40.057;85;133
Araripina;;;Арарипина;-7.576;-40.498;20;36
Marudi;;;Claudetown|MUR;4.183;114.317;117;180
New Plymouth;;;نيو بليموث|Нью Плимут;-39.067;174.083;127;190
Kāvali;;;;14.916;79.994;77;125
Edmond;;;إدموند|Едмонд;35.653;-97.478;172;259
Wembley;;;Вембли;51.552;-0.297;58;101
Airdrie;;;إيردراي|Ердри;51.3;-114.035;26;57
San Vicente;;;سان فيسينتي|Сан-Висенте;-35.025;-58.424;5;5
Botoşani;;;بوتوشاني|Ботошани;47.75;26.667;141;206
Dubai Silicon Oasis;;;Silicon Oasis;25.12;55.387;0;0
Cela;;;Кела;-11.422;15.123;4;4
Cafunfo;;;;-8.767;17.996;4;4
Quissecula;;;;-11.392;15.092;4;4
Kanata;;;Каната;45.3;-75.916;26;56
Gantang;;;;27.438;111.973;34;73
Roha;;;;18.437;73.12;77;125
Alvand;;;Alborz|البرز;36.189;50.064;79;127
Chinatown;;;Чайна-таун;40.716;-73.996;172;260
Luomen;;;;34.754;105.025;34;73
Fort-de-France;;;فور دو فرانس|Форт-де-Франс;14.604;-61.074;111;164
Ancona;;;Анкона;43.607;13.51;81;129
Isieke;;;;6.382;8.037;122;185
Huaidian;;;;33.433;115.033;34;73
Mancherial;;;;18.871;79.429;77;125
Dinga;;;;32.641;73.72;133;196
Kwail-ŭp;;;;38.446;125.019;89;137
Ponte Rasa;;;;-23.516;-46.494;20;44
Mogok;;;Могок;22.918;96.51;108;162
Nampa;;;نامبا|Нампа;43.541;-116.563;172;267
Patrocínio;;;Патросиниу;-18.944;-46.992;20;44
Saphan Sung;;;;13.77;100.685;161;247
Point Pedro;;;Пойнт-Педро;9.817;80.233;95;149
Butajīra;;;;8.117;38.367;53;96
Avignon;;;أفينيون|Авиньон;43.948;4.809;56;99
Gatchina;Гатчина;;غاتتشينا;59.576;30.128;143;103
Baisha;;;;21.717;109.683;34;73
Grays;;;;51.476;0.325;58;101
Msaken;;مساكن;M'saken|Masakin|Мсакен;35.729;10.581;165;251
Itapeva;;;;-23.982;-48.876;20;44
Olavarría;;;أولافاريا|Олаваррия;-36.894;-60.323;5;5
Masasi;;;Масаси;-10.717;38.8;169;255
Lillestrøm;;;Лиллестрём;59.956;11.049;125;188
Calauan;;;;14.15;121.315;132;195
Avaniyāpuram;;;;9.882;78.113;77;125
Nyaunglebin;;;Няунглебин;17.954;96.722;108;162
Trenton;;;ترنتون|Трентон;40.217;-74.743;172;260
Kōka;;;كوكا|Кока;34.98;136.158;84;132
Sangyoung;;;;16.806;96.134;108;162
Miaohang;;;;31.325;121.44;34;73
Maitland;;;مايتلاند|Мейтленд;-32.733;151.557;7;20
Sandy Hills;;;;40.581;-111.851;172;266
Gurupi;;;Гурупи;-11.729;-49.069;20;43
Aricanduva;;;;-23.574;-46.516;20;44
Murādnagar;;;;28.781;77.499;77;125
Tuggeranong;;;Таггеранонг;-35.416;149.07;7;20
Ankleshwar;;;;21.632;72.99;77;125
Circoiscrizione VII;;;;45.078;7.697;81;129
Fujin;;;Фуцзинь;47.247;132.03;34;73
Kadiri;;;Кадири;14.112;78.16;77;125
Granada;;;غرناطة|Гранада;11.931;-85.954;123;186
Níkaia;;;;37.967;23.65;65;109
Tân Bình;;;;10.803;106.66;176;122
Katwa;;;;0.089;29.309;27;64
Mulongo;;;;-7.835;26.999;27;64
Marseille 13;;;;43.319;5.408;56;99
Lankaran;Ленкорань;;LLK|Lencoran|لنكاران;38.754;48.851;8;24
Huaicheng;;;;23.92;112.176;34;73
Shahdol;;;;23.294;81.362;77;125
Shrirampur;;;;19.622;74.657;77;125
Kwangyang;;;;34.975;127.589;90;138
Alīgūdarz;;;Aligoodarz|Aligudarz|Алигударз;33.404;49.692;79;127
Ŭndŏk;;;;42.519;130.335;89;137
Houmt Souk;;حومة السوق;DJE|Djerba|Hamut-es-Suk|Хумт-Сук;33.876;10.857;165;251
Miragoâne;;;;18.446;-73.09;72;116
Gießen;;;غيسن|Гисен;50.587;8.676;42;83
Polangui;;;;13.292;123.486;132;195
Hongseong;;;هونغسيونغ|Хонсон;36.601;126.665;90;138
Mahobā;;;;25.291;79.875;77;125
Guidonia Montecelio;;;;41.994;12.722;81;129
Micheng;;;;25.343;100.487;34;73
Kalibo (poblacion);;;Калибо;11.706;122.364;132;195
Mudon;;;Мудон;16.256;97.725;108;162
Lucheng;;;;31.234;117.281;34;73
Hede;;;Хеде;33.772;120.262;34;73
Kūhdasht;;;Kuh-i-Dasht|Kuhdasht;33.533;47.61;79;127
Chengxiang;;;;31.398;109.571;34;73
Biyalā;;بيلا;Bijala|Biyala|Бияла;31.174;31.222;49;90
Harrogate;;;هاروغيت|Харрогейт;53.991;-1.537;58;101
Banjar;;;Bandjar;-8.19;114.968;74;119
Bibir Hat;;;Fatikchhari;22.683;91.791;11;27
Sambava;;;سامبافا|Самбава;-14.267;50.167;105;159
Biryulëvo Zapadnoye;Бирюлёво Западное;;;55.587;37.646;143;103
Nusaybin;;;Antiocheia|Nasabina|Nisibin|نصيبين|Нузайбин;37.07;41.215;166;252
Cicurug;;;Tjitjoeroeg|Tjitjurug;-6.781;106.782;74;118
Nandajie;;;;29.338;105.892;34;73
Lengshuitan;;;;26.411;111.596;34;73
Kartasura;;;;-7.552;110.738;74;118
Calabanga;;;;13.707;123.209;132;195
Shwebo;;;;22.569;95.698;108;162
Iga;;;;34.758;136.135;84;132
Sao Domingos;;;;-23.493;-46.748;20;44
Talavera de la Reina;;;طلبيرة|Талавера де ла Реина;39.963;-4.831;52;93
Hartlepool;;;Хартлпул;54.686;-1.21;58;101
Ereğli;;;Bender Eregli|Bender Erekli|Bender-Eregli|Эрегли;41.283;31.418;166;252
Fusagasugá;;;;4.336;-74.364;35;76
Mangaldan;;;;16.07;120.403;132;195
Newton;;;نيوتن|Ньютон;42.337;-71.209;172;260
Nuneaton;;;Нанитон;52.523;-1.465;58;101
Toms River;;;Томс Ривер;39.954;-74.198;172;260
Rāmgarh;;;;23.63;85.522;77;125
Habiganj;;;Habiganj Bazar|Habiganj Sadar|حبيجنج|Хабигандж;24.38;91.413;11;27
Wangqing;;;Ванцине;43.311;129.763;34;73
Budapest II. kerület;;;;47.52;19.022;73;117
Rafaela;;;رافائلا|Рафаэла;-31.253;-61.491;5;6
Carmel;;;كارمل|Кармел;39.978;-86.118;172;261
Xiazhuang;;;;36.449;119.836;34;73
Contai;;;;21.78;87.749;77;125
Khan Na Yao;;;;13.826;100.677;161;247
Hanau am Main;;;هانو|Ханау;50.134;8.914;42;83
Montero;;;Монтеро;-17.339;-63.251;19;35
Sangrūr;;;;30.245;75.845;77;125
Dongxing;;;;21.55;107.967;34;73
Chosica;;;;-11.943;-76.709;130;193
Val Dor;;;Hua Du Cun|Val d'Or;5.252;100.49;117;179
Campo di Marte;;;;43.777;11.277;81;129
Alaghsas;;;Alarsas;17.019;8.017;121;184
Thul;;;Thul Sind|Tkhul|تهول|Тхул;28.24;68.775;133;196
Centro;;;;28.127;-15.431;52;94
Gengqing;;;;31.817;98.581;34;73
Pardubice;;;باردوبيتسه|Пардубитсе;50.041;15.777;41;82
Linjiacun;;;;35.994;119.65;34;73
Zhoujiaba;;;;30.843;108.366;34;73
Norwalk;;;نوروولك|Норвалк;41.118;-73.408;172;260
Waukegan;;;وكغن|Уокиган;42.364;-87.845;172;259
Deltona;;;دلتونا|Делтона;28.901;-81.264;172;260
Takayama;;;تاكاياما|Такаяма;36.133;137.25;84;132
Berisso;;;بيريسو|Берисо;-34.871;-57.883;5;5
La Haute-Saint-Charles;;;;46.89;-71.372;26;56
Honghe;;;;36.403;118.918;34;73
Hawthorne;;;هاوثورنى|Хоторн;33.916;-118.353;172;265
Montepuez;;;مونتيبويز|Монтепвезе;-13.126;39.0;118;181
Nirmal;;;نرمل|Нирмала;19.097;78.344;77;125
Fūlād Shahr;;;Arya Shahr|Fulad Shahr|Pulad Shahr|فولاد شهر;32.487;51.397;79;127
Al Bahah;;الباحة;ABT|Al'-Bakha|Аль-Баха;20.013;41.468;145;231
Fukuroi;;;فوكوري|Фукурои;34.75;137.917;84;132
Bhimdatta;;;;28.964;80.177;126;189
Klangenan;;;;-6.709;108.44;74;118
El Puerto de Santa María;;;إل بويرتو دي سانتا ماريا|Эль-Пуэрто-де-Санта-Мария;36.594;-6.233;52;93
Mobara;;;Мобара;35.426;140.296;84;132
Ben Arous;;بن عروس;Ben Arus|Ben Arusas|Бен-Арус;36.755;10.222;165;251
Ciénaga;;;Сиенага;11.007;-74.248;35;76
Le Kram;;;Al Karm|El Kram|Kram;36.836;10.316;165;251
Hastings;;;هاستينجس|Хейстингс;-39.638;176.849;127;190
Heroica Ciudad de Juchitán de Zaragoza;;;Хучитан-де-Сарагоса;16.434;-95.022;116;169
Ifo;;;Ifaw;6.815;3.195;122;185
Baixi;;;;28.7;104.549;34;73
Fort Smith;;;فورت سميث|Форт Смит;35.386;-94.399;172;259
Deoband;;;ديوبند|Деобанд;29.695;77.68;77;125
North Vancouver;;;Норт Ванкувер;49.316;-123.069;26;55
Suffolk;;;سوفولك|Саффолк;36.728;-76.585;172;260
Sugar Land;;;شوجر لاند|Шугар Ланд;29.62;-95.635;172;259
Livermore;;;ليفرمور|Ливермор;37.682;-121.768;172;265
Lidu;;;;29.739;107.295;34;73
Kozan;;;Flaviopolis|Sis|Козан;37.455;35.816;166;252
Neyyāttinkara;;;;8.399;77.086;77;125
Tāndā;;;;26.55;82.658;77;125
Bais;;;جزيرة بيز|Байс;9.591;123.123;132;195
Mogoditshane;;;Могодитшане;-24.627;25.866;23;52
Nowshera Kalan;;;;34.019;71.974;133;196
Taikkyi;;;;17.314;95.963;108;162
Sarov;Саров;;ساروف;54.948;43.315;143;103
Arayat;;;;15.15;120.77;132;195
Nashua;;;ناشوا|Нашуа;42.765;-71.468;172;260
Yuzhou;;;;34.155;113.468;34;73
Qorveh;;;Qurve|Qurveh|قروه;35.166;47.806;79;127
Samannūd;;سمنود;Samannud|Samnud|Sebennytos;30.962;31.241;49;90
Yingge;;;Ингэ;24.956;121.351;168;254
Wakiso;;;;0.404;32.459;171;258
Idiofa;;;;-4.966;19.592;27;65
Gusong;;;;28.313;105.238;34;73
Kolar;;;;23.165;77.419;77;125
Yozgat;;;Gioznkat|Jozgat|Jozgatas|يوزغات|Йозгат;39.82;34.804;166;252
Al-Tabqa;;الثورة;Al Tabaqah|Al-Tabbaqah|Al-Thawra;35.838;38.548;157;243
Reading;;;ريدينغ|Рединг;40.336;-75.927;172;260
Jhumri Telaiya;;;;24.435;85.53;77;125
Redditch;;;Реддитч;52.306;-1.946;58;101
Surigao;;;Серигао Сити;9.789;125.495;132;195
Perus;;;;-23.405;-46.755;20;44
Balkanabat;Балканабад;;Балканабат|Балқанабат|Небит-Даг|Balkanabad|Balkanabatas|Bolqonobod|Nebit-Dag|Nebitdag|بالكانابات;39.511;54.367;164;250
Guanambi;;;Гуанамби;-14.223;-42.781;20;41
Yeysk;Ейск;;ييسك;46.693;38.279;143;103
Tagaytay;;;تاجايتاى|Тагайтай;14.095;120.934;132;195
Ŏrang;;;;41.448;129.656;89;137
Arecibo;;;أريسيبو|Арресибо;18.472;-66.716;135;198
Hanchuan;;;;30.65;113.767;34;73
Aruppukkottai;;;;9.51;78.096;77;125
Takasago;;;;34.763;134.792;84;132
Maumere;;;MOF|Maoemere|Maomere|Маумере;-8.62;122.211;74;119
Buzuluk;Бузулук;;بوزولوك;52.778;52.259;143;208
Dapitan;;;دابيتان|Дапитан;8.656;123.423;132;195
Concord;;;كونكورد|Конкорд;35.409;-80.582;172;260
Farīdkot;;;;30.674;74.756;77;125
Tiefu;;;;34.533;118.033;34;73
Maco;;;;7.362;125.855;132;195
San Antonio;;;Сан Антонио;-33.595;-71.607;32;70
Velbert;;;فلبرت|Фелберт;51.335;7.043;42;83
Kadugli;;كادقلى;KDX|Kadougli|Кадугли;11.011;29.718;146;232
Qiongshan;;;;20.009;110.354;34;73
Madgaon;;;Маргао;15.275;73.958;77;125
Gitarama;;;Гитарама;-2.074;29.757;144;230
Ludwigsburg;;;لودفيغسبورغ|Лудвигсбург;48.897;9.192;42;83
Xiangxiang;;;;27.733;112.533;34;73
Deqing;;;;30.545;119.96;34;73
Indio;;;إنديو|Индио;33.721;-116.217;172;265
Rio Rancho;;;Рио-Ранчо;35.233;-106.664;172;266
Enchanted Hills;;;;35.337;-106.593;172;266
Taroudant;;تارودانت;Taroudannt|Tarudant|Тарудант;30.47;-8.877;102;156
Shevchenkivskyi;;;;48.563;39.332;170;256
Junín;;;Хунин;-34.594;-60.946;5;5
Santa Fe;;;سانتا فيه|Санта Фе;35.687;-105.938;172;266
Sandy;;;;40.592;-111.884;172;266
Xujiang;;;;26.839;116.32;34;73
Settsu;;;;34.778;135.595;84;132
Wonosari;;;Wanasari|Wonasari|Wonosan;-7.966;110.604;74;118
Patnos;;;Badnocʻ|Patnoc|Патнос;39.225;42.857;166;252
Whittier;;;ويتير|Витир;33.979;-118.033;172;265
Velampālaiyam;;;;11.138;77.311;77;125
Thượng Cát;;;;21.093;105.732;176;247
Ben Gardane;;;Ben Gardan|Ben-Gardan;33.138;11.22;165;251
Bantayan;;;;11.168;123.722;132;195
Midrand;;;Мидранд;-25.976;28.118;179;275
Maghnia;;;Lalla Maghnia|Marnia;34.85;-1.728;46;87
Canarsie;;;;40.644;-73.901;172;260
Caratinga;;;Каратинга;-19.79;-42.139;20;44
Jamūī;;;;24.926;86.225;77;125
Qaraçuxur;;;Garachukhur|Garadzuchur|Imeni Kaganovicha|Гарачухур;40.397;49.974;8;24
Maladziečna;Молодечно;;;54.317;26.854;24;53
Bishan New Town;;;;1.35;103.849;148;234
Glyfáda;;;;37.863;23.758;65;109
Lisovyi Masyv;;;;50.472;30.631;170;256
Igede-Ekiti;;;Igbede|Igede;7.668;5.126;122;185
Kirkland;;;كيركلاند|Къркланд;47.681;-122.209;172;265
Ende;;;ENE|Endeh;-8.843;121.662;74;119
Mishan;;;Мишань;45.55;131.883;34;73
Lund;;;لوند|Лунд;55.706;13.193;147;233
Nenjiang;;;;49.174;125.22;34;73
Sefrou;;;Sefru;33.832;-4.828;102;156
Anjār;;;Анджаром;23.113;70.027;77;125
Menifee;;;مينيفي|Менифи;33.728;-117.146;172;265
Cornellà de Llobregat;;;;41.35;2.083;52;93
Fulham;;;فولام|Фулам;51.48;-0.199;58;101
Londonderry County Borough;;;;54.997;-7.309;58;101
Paralakhemundi;;;;18.776;84.095;77;125
Houndé;;;Hounde|Hunde|Unde|هوندي|Унде;11.5;-3.517;13;29
Brindisi;;;Бриндизи;40.632;17.936;81;129
Newport Beach;;;;33.619;-117.929;172;265
Tracy;;;تراساى|Трейси;37.74;-121.426;172;265
Ad Douiem;;;Ad Diwem|Ad Duwaym|Эд-Дуэйм;14.001;32.312;146;232
Citrus Heights;;;سيتروس هيايتس|Ситръс Хайтс;38.707;-121.281;172;265
Norton;;;Нортон;-17.883;30.7;181;277
Bend;;;بيند|Бенд;44.058;-121.315;172;265
Lerik;;;لريك|Лерик;38.774;48.415;8;24
Gubkin;Губкин;;غوبكين;51.284;37.535;143;103
Vavoua;;;Вавуа;7.382;-6.478;31;69
Brigittenau;;;;48.243;16.376;6;16
Effium;;;Efium|Ефиум;6.631;8.058;122;185
Jharia;;;;23.741;86.415;77;125
Hacienda Santa Fe;;;;20.518;-103.381;116;169
Kongolo;;;Конголо;-5.385;27.0;27;64
Serra Talhada;;;Серра-Тальяда;-7.992;-38.298;20;36
Ban Mai;;;;7.204;100.545;161;247
Sơn Trà;;;;16.061;108.233;176;122
Cacoal;;;Какоал;-11.439;-61.447;20;48
Menglang;;;;22.562;99.91;34;73
San Ramón de la Nueva Orán;;;سان رامون ده لا نوئوا اوران|Сан Рамон де ла Нуева Оран;-23.137;-64.324;5;8
Ad Dawādimī;;;Ad Dawadami|Ad Dawadimi|Ad Duwadami;24.508;44.392;145;231
Campana;;;كامبانا|Кампана;-34.163;-58.959;5;5
Montréal-Nord;;;;45.602;-73.631;26;56
Louis Trichardt;;;Луис-Тричард;-23.044;29.903;179;275
Kāraikāl;;;;10.917;79.833;77;125
Canton;;;;42.309;-83.482;172;263
Caguas;;;كاغواس|Кагуас;18.234;-66.049;135;198
Kāmthi;;;;21.216;79.197;77;125
Lehigh Acres;;;;26.625;-81.625;172;260
Hānsi;;;Ханси;29.102;75.963;77;125
Greenburgh;;;Гринбург;41.033;-73.843;172;260
Kasoa;;;;5.534;-0.417;61;105
Shizilu;;;;35.171;118.829;34;73
Asnières-sur-Seine;;;أنيار سور سين|Аньер-сюр-Сен;48.917;2.283;56;99
Batticaloa;;;باتيكالوا|Баттикалоа;7.71;81.692;95;149
Nanterre;;;نانتر|Нантерр;48.892;2.207;56;99
Gbawe;;;;5.577;-0.31;61;105
Tumaco;;;Тумако;1.791;-78.793;35;76
Chaykovskiy;Чайковский;;;56.763;54.113;143;208
Rat Burana;;;;13.682;100.506;161;247
Atlixco;;;Атлиско;18.908;-98.436;116;169
Brno střed;;;;49.193;16.607;41;82
Ixelles;;;إيكسل|Иксел;50.833;4.367;12;28
Barra do Corda;;;;-5.506;-45.243;20;39
Mayiladuthurai;;;;11.104;79.655;77;125
Podilskyi;;;;48.504;32.28;170;256
Jiangshan;;;;36.678;120.529;34;73
Hualpén;;;Уалпен;-36.789;-73.102;32;70
Paraiso;;;;18.401;-93.214;116;169
Unaí;;;Унай;-16.358;-46.906;20;44
Vĩnh Tuy;;;;21.0;105.883;176;247
Gotemba;;;Готемба;35.319;138.943;84;132
Abū an Numrus;;;Abu an Numrus|Abu el-Numrus|Abu en Numrus;29.95;31.2;49;90
Bojonegoro;;;Bodjanegara|Bodjonegoro;-7.15;111.882;74;118
Zhaogezhuang;;;;39.765;118.412;34;73
Toledo;;;توليدو|Толедо;39.858;-4.023;52;93
Al Farwānīyah;;الفروانية;Al Farvaniya|Al Farwania|Al Farwaniyah|Эль-Фарвания;29.277;47.959;91;139
Anakapalle;;;;17.691;83.004;77;125
Victorias;;;;10.902;123.07;132;195
Hamakita;;;;34.8;137.783;84;132
Tulcán;;;تولكان|Тулькан;0.812;-77.717;47;88
Idanre;;;;7.113;5.116;122;185
Apartadó;;;;7.883;-76.626;35;76
Bloomington;;;بلومنغتون|Блумингтон;44.841;-93.298;172;259
West Town;;;;41.894;-87.675;172;259
Anlong;;;;25.1;105.517;34;73
Tagbilaran City;;;Тагбиларан;9.656;123.852;132;195
Puli;;;Пули;23.966;120.97;168;254
Navegantes;;;Навегантис;-26.899;-48.654;20;44
Germantown;;;جيرمانتاون|Германтаун;39.173;-77.272;172;260
Kitanagoya;;;;35.247;136.878;84;132
Le Sud-Ouest;;;;45.472;-73.59;26;56
Gyōda;;;غيودا|Гёда;36.141;139.46;84;132
Clifton;;;Клифтон;40.858;-74.164;172;260
Nitra;;;نيترا|Нитра;48.308;18.085;150;236
Miaoli;;;;24.564;120.824;168;254
Qamdo;;;;31.13;97.18;34;73
Cái Răng;;;;10.001;105.751;176;122
Kampung Manjoi;;;Manjoi;4.619;101.069;117;179
Dunkirk;;;دونكيرك|Дюнкерк;51.034;2.377;56;99
Bangkalan;;;Pangkalan;-7.045;112.735;74;118
Chigorodó;;;;7.666;-76.681;35;76
Kasihan;;;;-7.827;110.329;74;118
Viacha;;;;-16.65;-68.3;19;35
Maduravoyal;;;;13.068;80.163;77;125
Ibshawāy;;إبشواي;Ibshawai|Ibshaway;29.359;30.681;49;90
Kashiwazaki;;;كاشيوازاكي|Кашивазаки;37.367;138.55;84;132
Lyon 08;;;;45.736;4.869;56;99
Sārni;;;;22.103;78.172;77;125
Grimsby;;;Гримсби;53.565;-0.076;58;101
Nanfeng;;;;23.727;111.797;34;73
Ama;;;;35.183;136.8;84;132
Cannock;;;Каннок;52.69;-2.031;58;101
Duluth;;;دولوث|Дулут;46.783;-92.107;172;259
Moncton;;;مونكتون|Монктон;46.095;-64.796;26;59
Rutoma;;;;-0.567;30.383;171;258
Champaign;;;تشامبيغن|Шампейн;40.116;-88.243;172;259
Volos;;;Волос;39.369;22.948;65;109
Samch’ŏn;;;;38.359;125.326;89;137
Gbarnga;;;غبارنغا|Гбарнга;6.995;-9.471;96;150
Potiskum;;;Putuskum;11.714;11.081;122;185
Ar Rumaylah;;الرميلة;;25.403;55.433;0;0
Tajrīsh;;;Tajrish|تجريش;35.804;51.426;79;127
Lianozovo;Лианозово;;;55.898;37.587;143;103
Babushkin;Бабушкин;;;55.869;37.73;143;103
Novi Pazar;;;نوفي بازار|Нови Пазар;43.137;20.512;142;207
Melilla;Мелилья;;مليلية;35.294;-2.938;52;95
Poitiers;;;بواتييه|Поатие;46.583;0.343;56;99
Dausa;;;Дауса;26.89;76.336;77;125
Kepong;;;;3.214;101.64;117;179
Keffi;;;;8.847;7.874;122;185
Galway;;;Голуей;53.272;-9.051;75;123
Usol’ye-Sibirskoye;Усолье-Сибирское;;;52.752;103.645;143;221
Bukit Timah;;;;1.328;103.791;148;234
Lichterfelde;;;;52.433;13.308;42;83
Panevėžys;;;بانيفيزيس|Паневяжыс;55.732;24.36;98;152
Zhonggulou;;;;30.825;108.384;34;73
Parādīp Garh;;;;20.316;86.609;77;125
Heidelberg;;;Гейдельберг;-26.505;28.359;179;275
Makoko;;;;6.496;3.388;122;185
Flensburg;;;فلنسبورغ|Фленсбург;54.788;9.437;42;83
Longnan;;;لوغنان|Луннань;33.398;104.917;34;73
Peterborough;;;بيتيربوروغ|Питерборо;44.3;-78.316;26;56
Agua Rasa;;;;-23.567;-46.572;20;44
Ryūgasaki;;;ريوغاساكي|Рюгасаки;35.9;140.183;84;132
Treviso;;;Тревизо;45.667;12.242;81;129
Helong;;;Хэлуне;42.54;128.997;34;73
Near North Side;;;;41.9;-87.635;172;259
Tecomán;;;Текомане;18.916;-103.877;116;169
Peñaflor;;;Пеньяфлор;-33.606;-70.876;32;70
Valença;;;;-13.37;-39.073;20;41
Obruchevo;;;;55.659;37.523;143;103
Adwa;;;آدوا|Адуа;14.163;38.899;53;96
Esmeraldas;;;Эсмеральдас;-19.762;-44.314;20;44
Redenção;;;;-8.029;-50.031;20;38
Chino;;;تشينو|Чино;34.012;-117.689;172;265
Arauca;;;أراوكا|Араука;7.085;-70.759;35;76
El Bayadh;;البيض;EBH|Ehl'-Bajad|Эль-Байад;33.683;1.019;46;87
Mukachevo;;;Мукачево;48.442;22.718;170;256
Krasnaya Glinka;Красная Глинка;;;53.738;52.939;143;208
Yokote;;;;39.317;140.55;84;132
Alhambra;;;ألهامبرا|Алхамбра;34.095;-118.127;172;265
Svetlanovskiy;Светлановский;;;60.003;30.331;143;103
Bangil;;;;-7.599;112.819;74;118
Nanding;;;;36.748;118.056;34;73
Birni N Konni;;;Birni n'Kenni|Birni n’Kenni|Бирнин-Конни;13.796;5.25;121;184
Moriyama;;;Морияма;35.067;135.983;84;132
Ogden;;;أوغدن|Огден;41.223;-111.974;172;266
Sóc Sơn;;;;21.258;105.849;176;247
Lakang;;;;24.661;97.189;108;162
Versailles;;;Версаль;48.804;2.134;56;99
Guozhen;;;;34.366;107.359;34;73
Voznesenskyi;;;Вознесенський;47.932;37.63;170;256
Sandnes;;;;58.852;5.735;125;188
Khalifah A City;;مدينة خليفة أ;Madinat Khalifah A;24.426;54.605;0;0
Tārūt;;تاروت;Darin Fort|Tarut|Tarut fort;26.573;50.04;145;231
Los Reyes Acaquilpan;;;;19.364;-98.977;116;169
Maun;;;ماؤن|Маун;-19.983;23.417;23;52
Santo Amaro;;;;-23.645;-46.704;20;44
Torre del Greco;;;Торре-дель-Греко;40.789;14.368;81;129
Al Marj;;المرج;Al'-Mardzh|Ehl'-Marzh|Аль-Мардж;32.493;20.829;101;155
Lido di Ostia;;;Лидо-ди-Остия;41.732;12.277;81;129
Redwood City;;;ريدوود|Редуд Сити;37.485;-122.236;172;265
Sekimachi;;;;35.483;136.917;84;132
Dengzhou;;;Пэнлай;37.808;120.759;34;73
Wedding;;;Веддинг;52.547;13.356;42;83
Mehestan;;;Shahr-e Jadid-e Mehestan;35.989;50.745;79;127
Yegor’yevsk;Егорьевск;;;55.38;39.041;143;103
Goiana;;;Гояна;-7.561;-35.002;20;36
Courbevoie;;;كوربفوا|Курбвоа;48.897;2.257;56;99
Bellingham;;;بيلينغام|Белингхам;48.76;-122.488;172;265
Qufu;;;تشيوفو|Цюйфу;35.597;116.991;34;73
Essaouira;;الصويرة;Amegdul|As Suwayrah|As-Sawira|Эссуэйра;31.512;-9.77;102;156
Makeni;;;Makenis|ماكيني|Макени;8.886;-12.044;151;237
Iwamizawa;;;إيواميزاوا|Иуамизава;43.2;141.76;84;132
Camboriú;;;;-27.025;-48.654;20;44
Hingoli;;;Хинголи;19.715;77.142;77;125
Gia Nghĩa;;;جيا نغيا|Зя Нгиа;12.004;107.691;176;122
Muñoz;;;;15.716;120.903;132;195
Monte Chingolo;;;مونتى شينجولو|Монте-Чинголо;-34.73;-58.354;5;5
O'Fallon;;;;38.811;-90.7;172;259
Puerto Maldonado;;;بويرتو مالدونادو|Пуерто Малдонадо;-12.589;-69.199;130;193
Santa Inês;;;Санта-Инес;-3.667;-45.38;20;39
Mohammed Bin Zayed City;;;Mohammed Bin Zayed;24.348;54.554;0;0
Sintang;;;SQG;0.067;111.5;74;121
Rukban;;;Rakban|Rikban;33.314;38.703;83;131
Damansara Damai;;;;3.199;101.592;117;179
Vwawa;;;فوافا;-9.108;32.935;169;255
Repentigny;;;ريبنتينيي|Репантиньи;45.742;-73.45;26;56
Gonaïves;;;Гонаив;19.448;-72.689;72;116
Sathon;;;;13.709;100.526;161;247
Bāruni;;;Баруни;25.475;85.968;77;125
Lorena;;;Лорена;-22.731;-45.125;20;44
Hoover;;;هوفر|Хувер;33.405;-86.811;172;259
Créteil;;;كريتاي|Кретей;48.793;2.466;56;99
Jeypore;;;;18.856;82.572;77;125
Amsterdam-Zuidoost;;;;52.307;4.972;124;187
Como;;;Комо;45.808;9.083;81;129
Ílion;;;;38.033;23.7;65;109
Madaripur;;;;23.171;90.209;11;27
Ciudad Mante;;;;22.743;-98.972;116;171
Konotop;;;Конотоп;51.233;33.2;170;256
Ijuí;;;Ижуи;-28.388;-53.915;20;44
Rivera;;;ريفيرا|Ривера;-30.905;-55.551;173;270
Komae;;;;35.634;139.575;84;132
Laojunmiao;;;;39.833;97.733;34;73
Cottbus;;;كوتبوس|Котбус;51.758;14.329;42;83
Túxpam de Rodríguez Cano;;;;20.958;-97.408;116;169
Seropédica;;;Серопедика;-22.744;-43.708;20;44
Chiguayante;;;شيغوانتي|Чигуаянте;-36.926;-73.028;32;70
Epe;;;Ehpe|Epeh|Эпе;6.584;3.983;122;185
El Ejido;;;إلإيجايدو|Эль-Эхидо;36.776;-2.815;52;93
Nakatsu;;;Накатсу;33.598;131.188;84;132
Melbourne;;;ملبورن|Мелборн;28.084;-80.608;172;260
Gamboru;;;Gambaru|Gambaru Ngala;12.373;14.207;122;185
Dien Bien Phu;;;ديان بيان فو|Диен Бен Фу;21.386;103.023;176;247
Tlaxcala;;;تلاكسكالا|Тласкала;19.318;-98.238;116;169
Hawr al ‘Anz;;هور العنز;Hawr al ʻAnz|Hor al Anz;25.277;55.337;0;0
Akhisar;;;Ak Hisar|Akchisaras|Акхисар;38.919;27.84;166;252
Danbury;;;دانبري|Данбюри;41.395;-73.454;172;260
Sumenep;;;SUP|Soemanep|Soemenap;-7.012;113.86;74;118
Ushiku;;;أوشيكو|Ушику;35.967;140.133;84;132
Katunayaka;;;;7.17;79.888;95;149
Yeongju;;;;36.822;128.631;90;138
Pinheiro;;;Пиньейру;-2.521;-45.083;20;39
Dacheng;;;;19.509;109.393;34;73
Mianyang;;;;33.157;106.694;34;73
Bijnor;;;بجنور|Биджнор;29.373;78.136;77;125
Tanjay;;;;9.516;123.158;132;195
St Albans;;;سانت ألبانز|Сент Олбанс;51.75;-0.333;58;101
Fnidek;;;Castillejos|Fnideq|Фнидек;35.849;-5.357;102;156
Dhoraji;;;;21.734;70.45;77;125
East Norwalk;;;;41.106;-73.398;172;260
Gununo;;;;6.925;37.653;53;96
Āreka;;;;7.067;37.7;53;96
Edinburg;;;إدينبورغ|Единбург;26.302;-98.163;172;259
Vīrappanchathiram;;;;11.353;77.713;77;125
Sunrise;;;Санрайз;26.134;-80.113;172;260
Salina Cruz;;;سالينا كروز|Салина Круз;16.175;-95.194;116;169
Sant'Ana do Livramento;;;Сантана-ду-Ливраменту;-30.891;-55.533;20;44
Dundee;;;Данди;-28.167;30.234;179;275
Carrao;;;;-23.551;-46.538;20;44
Wilhelmshaven;;;فيلهلمسهافن|Вилхелмсхафен;53.548;8.104;42;83
Qūş;;قوص;Apollinopolis Parva|Apollonopolis Parva|Kousa;25.915;32.763;49;90
Nowy Sącz;;;Новы Сонч;49.622;20.697;134;197
Ogaminana;;;Ogaminan;7.594;6.218;122;185
Akçapınar;;;Akcapinar|Vaskovan;38.947;38.942;166;252
Kasserine;;القصرين;Al Kasrayn|Al Qasrayn|Al-Kasrajn|Кассерин;35.168;8.837;165;251
Chita;;;تشيتا|Чита;35.003;136.864;84;132
Karakol;Каракол;;Пржевальск|Харгол|Қарақол|Қарақўл|IKG|Karakola|Karakolas|Karakul|Khargol|قره قول;42.49;78.392;86;134
Piet Retief;;;;-27.007;30.813;179;275
Mackay;;;ماكاي|Макай;-21.153;149.166;7;21
Dazhong;;;;33.2;120.458;34;73
Ettadhamen;;;;36.832;10.11;165;251
Suceava;;;سوتشافا|Сучава;47.633;26.25;141;206
Heróica Zitácuaro;;;;19.437;-100.356;116;169
Liaolan;;;;36.674;119.875;34;73
Bālāghāt;;;;21.816;80.188;77;125
Trinidad;;;ترينيداد|Тринидад;-14.832;-64.903;19;35
Phuthaditjhaba;;;;-28.524;28.816;179;275
Çerkezköy;;;Cerkezkoey|Cerkezkoy;41.286;27.999;166;252
Jinxiang;;;;27.433;120.606;34;73
Yurga;Юрга;;;55.723;84.886;143;217
Timbuktu;;;TOM|Timbocto|Timboctu|تمبكتو|Тимбукту;16.773;-3.007;107;161
Voskresenka;;;Воскресенка;50.485;30.603;170;256
Quixadá;;;;-4.971;-39.015;20;39
Hellersdorf;;;;52.533;13.609;42;83
Moju;;;;-1.884;-48.769;20;38
Dongxia;;;;36.749;118.583;34;73
Saint-Pierre;;;Сент-Пьер;-21.339;55.478;140;205
Techiman;;;;7.591;-1.939;61;105
Bloomington;;;بلومنغتون|Блумингтон;39.165;-86.526;172;261
Komendantsky aerodrom;Комендантский аэродром;;;60.004;30.275;143;103
Kampung Sungai Kajang;;;Kampong Sungai Kajang;3.416;101.173;117;179
Feni;;;Feni  Bangladesh|Fenny|فيني|Фени;23.014;91.397;11;27
Udhampur;;;Удхампур;32.924;75.136;77;125
Wanju;;;;35.845;127.148;90;138
Najībābād;;;;29.612;78.343;77;125
Wako;;;Вако;35.789;139.623;84;132
Binonga;;;;10.772;122.982;132;195
Reinickendorf;;;;52.564;13.336;42;83
Degan;;;;29.278;106.232;34;73
Xiannü;;;;32.428;119.56;34;73
Bāghestān;;;;35.647;51.134;79;127
Ayase;;;;35.435;139.426;84;132
Idaiyarpālaiyam;;;;11.039;76.924;77;125
Higashiyamato;;;هيغاشي ياماتو|Хигасиямато;35.763;139.446;84;132
Cicero;;;سيسيرو|Сисеро;41.846;-87.754;172;259
Darhan;;;دارخان|Дархан;49.487;105.923;109;163
Paris 10 Entrepôt;;;;48.871;2.356;56;99
Yinma;;;;36.661;119.463;34;73
Hemet;;;هيميت|Хемет;33.748;-116.973;172;265
Chiclana de la Frontera;;;Чиклана-де-ла-Фронтера;36.42;-6.144;52;93
Cianorte;;;Сианорте;-23.663;-52.605;20;44
Ocotlán;;;;20.351;-102.768;116;169
Fredrikstad;;;Фредрикстад;59.218;10.93;125;188
Sliven;;;سليفن|Сливен;42.686;26.326;14;30
Jardim Paulista;;;;-23.567;-46.664;20;44
South Shields;;;Саут Шилдс;54.999;-1.432;58;101
Derry;;;ديري|Дерри;54.998;-7.309;58;101
Belo Jardim;;;;-8.336;-36.424;20;36
Hilversum;;;هيلفرسوم|Хилверсум;52.223;5.176;124;187
Lingdong;;;;46.554;131.145;34;73
Nanzhang Chengguanzhen;;;;31.784;111.828;34;73
Hamma Bouziane;;;Hamma|Hamma Bouniane;36.412;6.596;46;87
Al Qanāţir al Khayrīyah;;القناطر الخيرية;Al Qanatir al Khayriyah|Barrage|Delta Barrage;30.193;31.137;49;90
San Pedro;;;Сан Педро;33.736;-118.292;172;265
Ahwatukee Foothills;;;;33.342;-111.984;172;264
Paris 10e Arrondissement;;;;48.877;2.359;56;99
Kisilevsk;;;;53.996;86.648;143;217
Busto Arsizio;;;;45.611;8.849;81;129
Şabrātah;;صبراتة;Madinat Sabratah|Sabra|Sabrah;32.793;12.488;101;155
Yangp'yŏng;;;;37.49;127.491;90;138
Ungsang;;;;35.406;129.169;90;138
Kafr az Zayyāt;;كفر الزيات;Kafr El-Zayat|Kafr az Zayat|Kafr az Zayyat|Кафр-аз-Зият;30.825;30.818;49;90
Johns Creek;;;جونز كريك;34.029;-84.199;172;260
La Piedad de Cabadas;;;;20.341;-102.023;116;169
Mission;;;ميشن|Мишон;26.216;-98.325;172;259
Yamatokōriyama;;;;34.607;135.77;84;132
Troy;;;تروي|Трой;42.606;-83.15;172;263
São Bento do Sul;;;Сан-Бенту-ду-Сул;-26.25;-49.379;20;44
Marilao;;;Марилао;14.758;120.948;132;195
Buena Park;;;بوينا بارك|Буена Парк;33.868;-117.998;172;265
Xucheng;;;;20.33;110.166;34;73
Ihiala;;;;5.855;6.859;122;185
Harihar;;;;14.513;75.807;77;125
Chilla Soroda Bāngar;;;;28.596;77.302;77;125
Kapiri Mposhi;;;;-13.971;28.67;180;276
Carpina;;;Карпина;-7.851;-35.255;20;36
Fort Abbas;;;Abbas|Mandi;29.193;72.855;133;196
Sirsilla;;;;18.389;78.81;77;125
Ceuta;Сеута;;;35.889;-5.32;52;93
Sinwŏn-ŭp;;;;38.235;125.762;89;137
Pori;;;بوري|Пори;61.481;21.785;54;97
Owariasahi;;;;35.208;137.03;84;132
Margahayukencana;;;Margahajoe|Margahaju|Margahayu;-6.971;107.567;74;118
Wensu;;;Онсу;41.275;80.236;34;74
Al Khārjah;;الخارجة;Al Kharijah|Al Kharjah|Al-Kharga;25.451;30.547;49;90
Al-Khārijah;;;;25.25;30.55;49;90
Bulacan;;;;14.793;120.879;132;195
San José de Guanipa;;;;8.887;-64.165;175;273
Picos;;;Пикус;-7.077;-41.467;20;39
Amakusa;;;;32.459;130.193;84;132
Echizen;;;;35.886;136.171;84;132
Kimitsu;;;كيميتسو|Кимитсу;35.35;139.87;84;132
Galesong;;;;-5.317;119.366;74;119
Bambari;;;بامباري|Бамбари;5.768;20.676;28;66
Mar del Tuyú;;;مار ديل تويو|Мар дель Туйу;-36.574;-56.694;5;5
Hecun;;;;36.533;114.111;34;73
San Fernando;;;Сан-Фернандо;16.616;120.317;132;195
Kamigyō-ku;;;;35.03;135.757;84;132
Mid-City;;;;34.041;-118.361;172;265
Ḩawsh ‘Īsá;;;Haush ʻIsa|Hawsh ʻIsa|Hosh ʻIsa;30.913;30.29;49;90
Ningyang;;;;35.764;116.791;34;73
Bingerville;;;;5.356;-3.885;31;69
Lodwar;;;لودوار|Лодвар;3.12;35.596;85;133
Karauli;;;Караули;26.498;77.028;77;125
Mānsa;;;;29.988;75.402;77;125
Uccle;;;Укел;50.802;4.339;12;28
Prešov;;;بريشوف|Прешов;48.999;21.235;150;236
David;;;داود|Давид;8.427;-82.431;129;192
Jinshi;;;;29.605;111.87;34;73
Weston-super-Mare;;;Уэстон-сьюпер-Мэр;51.346;-2.977;58;101
Palm Coast;;;بالم كوست|Палм Коуст;29.585;-81.208;172;260
Yuanping;;;;38.715;112.757;34;73
Minden;;;مندن|Минден;52.29;8.915;42;83
Charlesbourg;;;شارل سبورغ|Шарльбур;46.899;-71.305;26;56
Montego Bay;;;مونتيغو باي|Монтего-Бей;18.471;-77.919;82;130
Kraljevo;;;كرالييفو|Кралево;43.726;20.689;142;207
Norderstedt;;;نردراشتت|Нордерштедт;53.702;9.993;42;83
Fayetteville;;;فايتفيل|Фейетвилл;36.063;-94.157;172;259
Sioux City;;;سيوكس سيتي|Сиоукс Сити;42.5;-96.4;172;259
Yacuiba;;;Якуиба;-22.016;-63.678;19;35
Pontevedra;;;Понтеведра;42.431;-8.644;52;93
Muhanga;;;;-2.023;29.707;144;230
Shīrvān;;;Shirvan;37.397;57.93;79;127
Marj Al Hamam;;مرج الحمام;;31.903;35.846;83;131
Sobradinho II;;;;-15.634;-47.835;20;44
Ochota;;;اوخوتا|Охота;52.221;20.985;134;197
Havířov;;;هافروف|Хавиржов;49.78;18.437;41;82
La Villa del Rosario;;;Росарио;10.326;-72.313;175;273
Shikokuchūō;;;;33.975;133.549;84;132
Bayeux;;;;-7.125;-34.932;20;39
Atlantis;;;Атлантида;-33.567;18.483;179;275
Aoxi;;;;27.426;115.836;34;73
Liping;;;;26.231;109.131;34;73
Pau;;;Пау;43.311;-0.356;56;99
Rutshuru;;;Рутшуру;-1.187;29.447;27;64
Kelo;;;Kel|Кел;9.309;15.807;159;245
An Hải;;;;16.067;108.233;176;122
Sidi Kacem;;سدي قاسم;Petitjean|Pettijean;34.221;-5.708;102;156
Algorta;;;;43.349;-3.009;52;93
Halifax;;;Халифакс;53.717;-1.85;58;101
Torrevieja;;;تورريفييخا|Торевиеха;37.979;-0.682;52;93
Changqing;;;Чанцин;36.557;116.727;34;73
Jacobina;;;Жакобина;-11.181;-40.514;20;41
Malapatan;;;;5.969;125.289;132;195
Lyon 07;;;;45.745;4.842;56;99
Dali Old Town;;;;25.689;100.159;34;73
Sinhyeon;;;;34.883;128.627;90;138
Xindian;;;;36.797;118.294;34;73
San Martín;;;سان مارتين|Сан-Мартин;-33.083;-68.473;5;11
Saint-Hubert;;;;45.5;-73.416;26;56
Jangipur;;;;24.47;88.077;77;125
Ecunna;;;;-12.679;15.506;4;4
Muş;;;MSR|Mus|Mush|موش|Муш;38.732;41.485;166;252
Douar Hicher;;;;36.827;10.09;165;251
Anzhero-Sudzhensk;Анжеро-Судженск;;;56.076;86.024;143;217
Yima;;;Йимы;34.738;111.884;34;73
Sahand;;;سهند;37.951;46.11;79;127
Lake Forest;;;لاك فوريست|Лейк Форест;33.647;-117.689;172;265
Pernik;;;برنيك|Перник;42.597;23.033;14;30
Qiaoguan;;;;36.564;118.884;34;73
Manono;;;;-7.299;27.399;27;64
Merced;;;ميرسيد|Мерсед;37.302;-120.483;172;265
Minyat an Naşr;;منية النصر;MINYAT AN-NASR|Minyat an Nasr|Minyet el-Nasr;31.126;31.643;49;90
Sant Boi de Llobregat;;;;41.344;2.037;52;93
Pozuelo de Alarcón;;;بوزويلو دي الاركون|Позуело де Аларкон;40.433;-3.813;52;93
Bagamoyo;;;باجامويو|Багамойо;-6.442;38.904;169;255
Cukai;;;Chukai|Chukei;4.25;103.417;117;179
Parit Sulung;;;Parit Sulong;1.976;102.883;117;179
Nangong;;;;37.355;115.389;34;73
Mbalmayo;;;Мбальмайо;3.517;11.5;33;72
Sabaneta;;;Сабанета;6.152;-75.617;35;76
Limão;;;;-23.493;-46.669;20;44
Lüshun;;;Порт-Артур;38.8;121.267;34;73
Troitsk;Троицк;;ترويتسك;54.092;61.568;143;208
Mādabā;;مأدبا;Ma'daba|Madaba|Madeba|Мадаба;31.716;35.794;83;131
Maţāy;;مطاي;Matai|Matay|Muttay;28.419;30.779;49;90
Hengelo;;;;52.266;6.793;124;187
Reef Al Fujairah City;;ريف الفجيرة;;25.145;56.248;0;0
Nizip;;;Nezip|Nizipe|Низипе;37.01;37.794;166;252
Nakhon Sawan;;;ناخون سوان|Накхонсаван;15.705;100.137;161;247
Três Rios;;;Трес-Риус;-22.117;-43.209;20;44
Colombes;;;Коломб;48.919;2.254;56;99
Lākshām;;;Laksam|Laksham;23.24;91.121;11;27
Longview;;;لونغفيو|Лонгвью;32.501;-94.74;172;259
Les Corts;;;;41.387;2.13;52;93
Gobindgarh;;;;30.671;76.302;77;125
Dondo;;;Дондо;-19.609;34.743;118;181
Maple Ridge;;;مابل ريدج|Мэпл-Ридж;49.219;-122.602;26;55
Macaíba;;;;-5.858;-35.354;20;39
Caldas;;;Кальдас;6.091;-75.636;35;76
Ōmihachiman;;;أوميهاتشيمان|Омихатиман;35.129;136.098;84;132
Budapest VIII. kerület;;;;47.489;19.07;73;117
Atambua;;;ABU|Atamboea|Atamboewa|Атамбуа;-9.106;124.892;74;119
Anguo;;;;34.831;116.819;34;73
Quixeramobim;;;;-5.199;-39.293;20;39
Fatsa;;;Fatisa|Fatseh|Фатса;41.029;37.5;166;252
Azov;Азов;;آزوف;47.107;39.415;143;103
Pagbilao;;;;13.967;121.698;132;195
Bryan;;;بريان|Брайан;30.674;-96.37;172;259
Ipoti;;;;7.874;5.077;122;185
Tanashichō;;;;35.729;139.538;84;132
Shiwan;;;;23.001;113.077;34;73
Arcoverde;;;Арковерди;-8.419;-37.054;20;36
Edmonton;;;;51.626;-0.058;58;101
Westland;;;ويستلاند|Вестланд;42.324;-83.4;172;263
Ishwardi;;;IRD;24.129;89.066;11;27
Tamworth;;;Тамворт;52.634;-1.696;58;101
Limay;;;;14.562;120.598;132;195
Bolgatanga;;;Болгатанга;10.786;-0.851;61;105
Donghe;;;;32.233;106.301;34;73
Gosport;;;Госпорт;50.795;-1.129;58;101
La Dorada;;;Ла-Дорада;5.448;-74.663;35;76
Le Tampon;;;Ле Тампон;-21.277;55.518;140;205
Ratodero;;;Dero|Rato|Ratoderas|رتوديرو|Ратодеро;27.802;68.289;133;196
Saunda;;;;23.665;85.327;77;125
Akiruno;;;;35.729;139.232;84;132
Breña;;;;-12.056;-77.053;130;193
Moema;;;;-23.595;-46.664;20;44
Presidencia Roque Sáenz Peña;;;بريسدنس روكي ساينز بينيا|Президенсия Рокье Саэнс Пеня;-26.791;-60.441;5;6
Maraimalainagar;;;;12.798;80.025;77;125
Huaiyang;;;;37.761;114.517;34;73
Coslada;;;كوسلادا|Кослада;40.424;-3.561;52;93
Ashoknagar;;;;24.576;77.731;77;125
Qal‘at Bīshah;;;BHH|Bisha|Qalʻat Bishah;20.001;42.605;145;231
Sesto San Giovanni;;;;45.533;9.226;81;129
Gwangju;Кванджу;;;37.41;127.257;90;138
Agboville;;;Агбовиле;5.928;-4.213;31;69
Villingen-Schwenningen;;;فيلينغن-شفنينغن|Виллинген-Швеннинген;48.062;8.494;42;83
Tamanghasset;;تمنغست;Fort Laperine|Fort Laperrine|TMR|Таманрассет;22.785;5.523;46;87
Kaspiysk;Каспийск;;;42.882;47.639;143;103
Lucca;;;Лука;43.844;10.504;81;129
Babamba;;;;0.183;27.483;27;64
Phulwari Sharif;;;;25.578;85.072;77;125
Tangping;;;;22.032;111.935;34;73
Ar Rass;;الرس;Al Russ|Ar Pas|Ar Rasa|Ар-Расс;25.869;43.497;145;231
Mhow;;;;22.559;75.765;77;125
Warwick;;;وارويك|Уорик;41.7;-71.416;172;260
Bartın;;;Bartan|Bartheni|Bartin|بارتن|Бартин;41.636;32.337;166;252
Luzern;;;لوسرن|Луцерн;47.05;8.306;30;68
Barkā’;;بركاء;Barka'|Barkah;23.679;57.886;128;191
Concórdia;;;Конкордия;-27.234;-52.028;20;44
Al Khānkah;;;Al Khankah|El-Khanka|El-Khankah;30.21;31.368;49;90
Kasongo;;;Касонго;-4.427;26.667;27;64
Lakewood;;;لاكيووود|Лейкуд;33.854;-118.134;172;265
Guider;;;;9.933;13.947;33;72
Salmās;;;Dilmagan|Dilman|Salmas|سلماس|Салмас;38.197;44.765;79;127
Yirga ‘Alem;;;إرغالم|Йирга-Алем;6.75;38.417;53;96
An Khê;;;;13.95;108.65;176;122
Naqadeh;;;Nagadeh|Naghadeh|Naghdeh|نقده;36.955;45.388;79;127
São Sebastião;;;Сан-Себастьян;-23.76;-45.41;20;44
Timóteo;;;Тимотеу;-19.581;-42.65;20;44
Scunthorpe;;;Сканторпе;53.579;-0.654;58;101
Tiznit;;تزنيت;Tiznitas|Тизнит;29.697;-9.732;102;156
Muntilan;;;Moentilan;-7.581;110.293;74;118
Paysandú;;;بايساندو|Пайсанду;-32.317;-58.081;173;270
Uman;;;أومان|Уман;48.75;30.219;170;256
Pacatuba;;;;-3.984;-38.62;20;39
Yan Nawa;;;;13.696;100.542;161;247
Tianguá;;;;-3.732;-40.992;20;39
Remedios de Escalada de San Martín;;;;-34.726;-58.397;5;5
Beauport;;;Бопор;46.859;-71.192;26;56
Yudong;;;Юйдун;29.385;106.519;34;73
Malout;;;;30.211;74.482;77;125
Kadi;;;;23.299;72.334;77;125
Bulungu;;;;-4.544;18.604;27;65
Chapadinha;;;;-3.742;-43.36;20;39
Balqash;Балхаш;;Балқаш|BXH|Balkhash|Pribalkhash|Pribalkhashstroy;46.845;74.982;92;144
Guaynabo;;;جوينابو|Гуайнабо;18.357;-66.111;135;198
Farmington Hills;;;فارمنجتون هيلز|Фармингтон Хилс;42.485;-83.377;172;263
Sarishābāri;;;Sarisabar|Sarisabari|Sarishabari;24.751;89.831;11;27
Fatehjang;;;Fatahjang;33.565;72.643;133;196
San Tan Valley;;;;33.191;-111.528;172;264
Mount Pleasant;;;مونت بليستانت|Маунт Плезант;32.794;-79.863;172;260
Athi River;;;;-1.456;36.978;85;133
Lambayong;;;;6.519;125.044;132;195
Konstanz;;;كونستانس|Констанц;47.66;9.176;42;83
Tatebayashi;;;تاتيباياشي|Татебаяши;36.25;139.533;84;132
Mweka;;;Мвека;-4.852;21.559;27;64
Konin;;;كونين|Конин;52.223;18.251;134;197
Nangen;;;Намвон;35.41;127.386;90;138
Changning;;;;28.578;104.921;34;73
Vijalpor;;;;20.922;72.909;77;125
Pozzuoli;;;Поцуоли;40.844;14.095;81;129
Reşiţa;;;ريسيتا|Ресица;45.301;21.889;141;206
Žilina;;;جيلينا|Жилина;49.223;18.739;150;236
Palakollu;;;;16.517;81.73;77;125
Kabalo;;;;-6.053;26.914;27;64
Baudhuinville;;;;-7.084;29.737;27;64
Sokcho;;;Сокчхо;38.207;128.592;90;138
Xiugu;;;;27.911;116.776;34;73
Himatnagar;;;;23.599;72.966;77;125
Lalupon;;;;7.468;4.066;122;185
Pilar;;;بيلار|Пилар;-34.459;-58.914;5;5
Al Ḩurshah;;الحرشة;Al Hurshah;32.765;12.674;101;155
Worms;;;فورمس|Вормс;49.633;8.359;42;83
Cranston;;;كرانستون|Кранстон;41.78;-71.437;172;260
Ozersk;Озёрск;;;55.756;60.703;143;208
Tallaght;;;تلا|Таллахт;53.286;-6.373;75;123
Rockhampton;;;روكهامبتون|Рокхемптон;-23.38;150.506;7;21
Moabit;;;Моабит;52.526;13.339;42;83
San Timoteo;;;;9.79;-71.071;175;273
Yessentuki;Ессентуки;;;44.048;42.856;143;103
São Miguel;;;;-23.494;-46.432;20;44
Vitry-sur-Seine;;;فيتري سور سين|Витри-сюр-Сен;48.787;2.403;56;99
Largo;;;لارجو|Ларго;27.91;-82.788;172;260
Naesŏ;;;;35.25;128.52;90;138
Santa Cecilia;;;;-23.532;-46.653;20;44
Diyarb Najm;;ديرب نجم;Diarb Negm|Diyarb Nigm;30.754;31.44;49;90
Dholka;;;;22.727;72.441;77;125
Feicheng;;;;35.261;117.968;34;73
Mooca;;;;-23.561;-46.596;20;44
Aveiro;;;أفيرو|Авейру;40.646;-8.646;137;201
Ravenna;;;Равенна;44.413;12.201;81;129
Shanting;;;;35.075;117.458;34;73
Rouissat;;;;31.924;5.35;46;87
Madido;;;;-15.355;28.374;180;276
Klin;Клин;;كلين;56.332;36.729;143;103
Getxo;;;;43.357;-3.011;52;93
Buta;;;بوتا|Бута;2.786;24.73;27;64
Kotkapura;;;;30.582;74.833;77;125
East Hastings;;;;49.272;-123.062;26;55
Homestead;;;هومستيد|Хомстед;25.469;-80.478;172;260
Junlian;;;;28.171;104.512;34;73
Lecce;;;ليتشي|Лечче;40.355;18.172;81;129
South Suffolk;;;;36.717;-76.59;172;260
Avondale;;;أفونديل|Авъндейл;33.436;-112.35;172;264
Atakpamé;;;أتاكبامي|Атакпаме;7.533;1.133;160;246
Berestovskyi;;;Берестовський;48.044;37.877;170;256
Curvelo;;;Курвелу;-18.756;-44.431;20;44
Lai Vung;;;;10.257;105.593;176;122
Mijas;;;ميخاس|Михас;36.596;-4.637;52;93
Güigüe;;;;10.083;-67.778;175;273
Bargarh;;;Баргарх;21.333;83.619;77;125
Nianzhuang;;;;34.297;117.772;34;73
Aulnay-sous-Bois;;;أولنيه سو بوا|Ольне-су-Буа;48.938;2.494;56;99
Kharghar;;;;19.05;73.07;77;125
Tepeji del Río de Ocampo;;;;19.905;-99.344;116;169
Kōtari;;;;34.921;135.705;84;132
Chatham;;;Чатам;51.379;0.528;58;101
Varese;;;Варезе;45.821;8.825;81;129
Tustin;;;توستين|Тъстин;33.746;-117.826;172;265
Santa Catarina Pinula;;;;14.57;-90.499;66;110
Bustos;;;Бустос;14.958;120.918;132;195
Samā’il;;سمائل;Sama'il|Sumayil;23.298;57.953;128;191
Casa Verde;;;;-23.501;-46.657;20;44
Khemis Miliana;;الخميس;Affreville|El Khemis|El Khemis Miliana;36.261;2.22;46;87
Ambalantota;;;;6.12;81.021;95;149
Bakhmut;;;Бахмут;48.594;37.999;170;256
Bani Yas City;;مدينة بني ياس;Bani Yas;24.31;54.629;0;0
Água Rasa;;;;-20.433;-45.167;20;44
Yingjiang;;;;24.71;97.937;34;73
Elbistan;;;Ablastan|Agbstʻan|Albastʻayn|البستان|Эльбистан;38.206;37.198;166;252
Kondoa;;;;-4.9;35.783;169;255
Serrinha;;;;-11.664;-39.008;20;41
Mountain View;;;ماونتن فيو|Маунтин Вю;37.386;-122.084;172;265
Napa;;;نابا|Напа;38.297;-122.286;172;265
Kairāna;;;Каирана;29.395;77.205;77;125
Brajarajnagar;;;;21.817;83.917;77;125
Zhuanghe;;;;39.701;122.991;34;73
Hannō;;;هانو|Ханно;35.852;139.318;84;132
Bonāb;;;Benab|Binab|Bonab|بناب|Бонаб;37.34;46.056;79;127
Loushanguan;;;;28.137;106.822;34;73
Somerville;;;سومرفيل|Сомервилл;42.388;-71.1;172;260
Kāmāreddi;;;;18.32;78.342;77;125
Baoying;;;;33.229;119.309;34;73
Giugliano in Campania;;;;40.928;14.202;81;129
Kedungwaru;;;;-8.067;111.917;74;118
Kendall;;;Кендалл;25.679;-80.317;172;260
Lawrence;;;لورانس|Лоренс;42.707;-71.163;172;260
Dashiqiao;;;;40.637;122.503;34;73
Budapest XV. kerület;;;;47.563;19.117;73;117
Panshi;;;Паньши;42.937;126.057;34;73
Palwancha;;;;17.582;80.677;77;125
Neumünster;;;Ноймюнстер;54.074;9.985;42;83
Serpong;;;;-6.317;106.664;74;118
Meru;;;Меры;0.046;37.656;85;133
João Monlevade;;;Жуан-Монлевади;-19.81;-43.174;20;44
Piotrków Trybunalski;;;Пьотърков Трибуналски;51.405;19.703;134;197
Purmerend;;;بورميراند|Пурмеренд;52.505;4.96;124;187
Vinhedo;;;;-23.03;-46.975;20;44
Qoʻngʻirot;Кунград;;Qŭnghirot|Kungirot|Kungrad|Qunghirot|Zheleznodorozhny|Zheleznodorozhnyy;43.043;58.839;174;271
Alahabad;;;Elah Abad|Thing Mor;30.877;74.055;133;196
Nyeri;;;Ньери;-0.42;36.948;85;133
Cachoeira do Sul;;;Кашуэйра-ду-Сул;-30.039;-52.894;20;44
Xichang;;;;21.633;108.95;34;73
Gamagōri;;;غاماغوري|Гамагори;34.833;137.233;84;132
Manmād;;;;20.253;74.438;77;125
Srikalahasti;;;Калахасти;13.755;79.701;77;125
Huanglou;;;;36.647;118.606;34;73
Dushan;;;;25.833;107.533;34;73
Kanyama;;;;-7.517;24.174;27;64
Vorkuta;Воркута;;فوركوتا;67.509;64.067;143;103
Sangmélima;;;Сангмелима;2.933;11.983;33;72
El Cafetal;;;;10.465;-66.83;175;273
Rikaze;;;Шигадзе;29.25;88.883;34;73
Sha Tin Wai;;;Шатяньвэй;22.378;114.198;69;113
Hajiawa;;;;36.236;44.795;78;126
Khewra;;;;32.649;73.011;133;196
Fili;Фили;;;55.745;37.488;143;103
Cung Kiệm;;;;21.187;106.161;176;122
Ughelli;;;;5.49;6.004;122;185
Dorsten;;;دورستن|Дорстен;51.662;6.965;42;83
Stockton-on-Tees;;;Стоктон-он-Тис;54.568;-1.319;58;101
Tan-Tan;;طانطان;TTA|Tantan|Тан-Тан;28.438;-11.103;102;156
Parma;;;بارما|Парма;41.405;-81.723;172;260
Miabi;;;;-6.221;23.393;27;64
Drobeta-Turnu Severin;;;دروبيتا تورنو سيفرين|Дробета-Турну Северин;44.627;22.653;141;206
New Rochelle;;;نيو روتشيل|Нью-Рошелл;40.911;-73.782;172;260
San José Pinula;;;;14.546;-90.413;66;110
Paco;;;;14.588;120.993;132;195
Kottagūdem;;;;17.551;80.618;77;125
Lynchburg;;;لينشبرغ|Линчбург;37.414;-79.142;172;260
Lelystad;;;ليليستاد|Лелистад;52.508;5.475;124;187
Medford;;;ميدفورد|Медфорд;42.327;-122.876;172;265
Zrenjanin;;;Зренянин;45.384;20.382;142;207
Deerfield Beach;;;ديرفيلد بيتش|Дирфилд Бич;26.318;-80.1;172;260
Songlou;;;;34.572;116.602;34;73
Pongch’ŏn-ŭp;;;;38.124;126.205;89;137
Bella Vista;;;;-34.565;-58.69;5;5
San Francisco;;;;8.536;125.95;132;195
Lerdo;;;;25.536;-103.525;116;171
Taixing;;;;32.167;120.014;34;73
Genteng;;;Genteng-kulon;-8.367;114.15;74;118
Kidapawan;;;Кидапаван;7.008;125.089;132;195
Bolenge;;;;0.0;18.217;27;65
Amstelveen;;;Амстелвен;52.301;4.864;124;187
Sathorn;;;;13.75;100.517;161;247
Bende;;;;5.559;7.634;122;185
Sylmar;;;;34.308;-118.449;172;265
Kropotkin;Кропоткин;;كروبوتكين;45.437;40.57;143;103
Itumbiara;;;Итумбиара;-18.419;-49.215;20;44
Calarcá;;;;4.529;-75.641;35;76
Oke Mesi;;;Oke Messi|Oke-Mesi;7.817;4.917;122;185
Kimpese;;;;-5.561;14.432;27;65
Khrustalnyi;;;Хрустальний;48.142;38.924;170;256
Kafanchan;;;Kafachan|Kafanchan Junction;9.581;8.293;122;185
Edfu;;إدفو;Apollinopolis Magna|Apollonopolis Magna|Edfo|Едфу;24.979;32.877;49;90
Pleasanton;;;بليسانتون|Плезантон;37.662;-121.875;172;265
Saint-Léonard;;;;45.588;-73.595;26;56
Tangjiazhuang;;;;39.743;118.451;34;73
São Roque;;;;-23.529;-47.135;20;44
Shadrinsk;Шадринск;;شادرينسك;56.086;63.638;143;208
Willowdale;;;;43.767;-79.399;26;56
Talagang;;;;32.928;72.416;133;196
Huehuetenango;;;Уеуетенанго;15.321;-91.47;66;110
Dosso;;;Dosco|دوسو|Доссо;13.049;3.194;121;184
Bang Sue subdistrict;;;;13.806;100.531;161;247
Lüdenscheid;;;لودنشايد|Люденшайд;51.22;7.627;42;83
Zarzis;;جرجيس;Dzardzis|Dzsardzsisz|Jarjis|Зарзис;33.504;11.112;165;251
Phuket;Пхукет;;فوكيت;7.891;98.398;161;247
Kahna Nau;;;Kahna|Khana;31.367;74.369;133;196
Polotsk;Полоцк;;;55.488;28.786;24;53
Tefé;;;;-3.368;-64.721;20;42
Sant Cugat del Vallès;;;;41.471;2.086;52;93
Nawābganj;;;;26.931;81.198;77;125
Gedangan;;;;-7.391;112.727;74;118
Cyberjaya;;;Ciberjaya|Saybercaya;2.923;101.657;117;179
Yanta;;;;36.241;115.667;34;73
Belmont Cragin;;;;41.932;-87.769;172;259
Bwizibwera;;;;-0.592;30.629;171;258
Brooklyn Park;;;بروكلن بارك|Бруклин Парк;45.094;-93.356;172;259
Gueckedou;;;Guekedou;8.567;-10.134;63;107
Gokak;;;Гокак;16.169;74.824;77;125
Ceará-Mirim;;;;-5.634;-35.426;20;39
Mamou;;;;10.375;-12.091;63;107
Zhuangyuan;;;;37.306;120.827;34;73
Tīkamgarh;;;;24.743;78.831;77;125
Ikom;;;;5.967;8.706;122;185
Arakkonam;;;;13.084;79.671;77;125
Wuyang;;;;31.992;116.247;34;73
Kashihara;;;;34.583;135.617;84;132
Xiongzhou;;;;25.117;114.3;34;73
Chaigou;;;;36.249;119.624;34;73
Būmahen;;;Bum Hend|Bum-e Hen|Bumahen|بومهن;35.73;51.869;79;127
Matão;;;;-21.603;-48.366;20;44
Ponorogo;;;Panaraga|Ponogoro;-7.869;111.462;74;118
Arāria;;;أراريا|Арария;26.149;87.513;77;125
Agulu;;;;6.1;7.061;122;185
Netrakona;;;Satpai|Нетракона;24.884;90.729;11;27
Goodyear;;;غوديير|Гудиер;33.435;-112.358;172;264
Kaambooni;;;Chiambone|Chiamboni;-1.638;41.587;153;239
Alfenas;;;Алфенас;-21.429;-45.947;20;44
Catanzaro;;;Катанзаро;38.882;16.601;81;129
Prince George;;;برينس جورج|Принс-Джордж;53.917;-122.753;26;55
Mossel Bay;;;Моссел-Бей;-34.183;22.146;179;275
Nakatsugawa;;;ناكاتسوغاوا غيفو|Накатсугава;35.483;137.5;84;132
New Westminster;;;نيو ويستمينيستر|Нью-Уэстминстер;49.207;-122.911;26;55
Kennewick;;;كينويك|Кенневик;46.211;-119.137;172;265
Marburg an der Lahn;;;Марбург;50.809;8.771;42;83
Bistriţa;;;بسترتسا|Бистрица;47.133;24.5;141;206
Marseille 08;;;;43.271;5.382;56;99
Cẩm Lệ;;;;16.018;108.204;176;122
Xinzhou;;;;30.867;114.8;34;73
Shitanjing;;;;39.234;106.344;34;73
Coffs Harbour;;;كوفس هاربور|Кофс Харбор;-30.296;153.114;7;20
Chiang Rai;;;Чианграй;19.909;99.832;161;247
Deurne;;;;51.221;4.466;12;28
Sagaing;;;Сагайн;21.879;95.98;108;162
Koch Bihār;;;;26.325;89.445;77;125
Mooka;;;موكا|Моока;36.433;140.017;84;132
Tumen;;;Тюменский;42.966;129.842;34;73
Natori-shi;;;;38.167;140.883;84;132
Avilés;;;أفيليس|Авилес;43.555;-5.925;52;93
Três Lagoas;;;تريس لاغواس|Трес-Лагоас;-20.788;-51.703;20;46
Armant;;أرمنت;Armanat|Armant Gharb;25.62;32.543;49;90
Kharakvasla;;;;18.44;73.775;77;125
Gualeguaychú;;;Гуалегуайчу;-33.008;-58.518;5;6
Thanhlyin;;;;16.782;96.247;108;162
Isiolo;;;Исиоло;0.355;37.582;85;133
Vyborg;Выборг;;فيبورغ;60.708;28.753;143;103
Alameda;;;ألاميدا|Аламеда;37.771;-122.261;172;265
Palencia;;;بالنثيا|Паленсия;42.01;-4.524;52;93
Curepipe;;;كوريبيب|Кюрпип;-20.316;57.526;113;166
Danané;;;Данане;7.26;-8.155;31;69
Arona;;;Арона;28.1;-16.681;52;94
Waliso;;;;8.534;37.965;53;96
Tupi;;;;6.334;124.953;132;195
São João del Rei;;;Сан-Жуан-дел-Рей;-21.136;-44.262;20;44
Qinggang;;;;29.468;106.236;34;73
Hengbei;;;;23.88;115.725;34;73
Honjō;;;هونجو|Хондзьо;36.238;139.19;84;132
Bhadohi;;;;25.395;82.57;77;125
Torrent;;;;39.437;-0.465;52;93
Circoiscrizione I;;;;45.066;7.687;81;129
Lins;;;Линс;-21.679;-49.742;20;44
Carlisle;;;كارلايل|Карлайл;54.895;-2.938;58;101
Town 'n' Country;;;Таун-н-Кантри;28.011;-82.577;172;260
Bellflower;;;بيلفلاوير|Беллфлавер;33.882;-118.117;172;265
Kőbánya;;;;47.484;19.139;73;117
Yishan;;;;36.221;118.697;34;73
Kātoya;;;;23.646;88.133;77;125
Youhao;;;;47.853;128.836;34;73
Joensuu;;;جوئنسو|Йоенсуу;62.601;29.763;54;97
Medininagar;;;Далтонгандж;24.04;84.066;77;125
Wāshīm;;;;20.111;77.133;77;125
Reutov;Реутов;;رئوتوف;55.763;37.863;143;103
Bagbera;;;;22.759;86.19;77;125
Savarkundla;;;;21.337;71.303;77;125
Bandar-e Emam Khomeyni;;;Bandar Imam|Bandar Imam Khomeini|Bandar Jomeiny|بندر امام خمينى|Бендер-Хомейни;30.437;49.103;79;127
Toyooka;;;تويوكا|Тоёока;35.54;134.82;84;132
Putatan;;;Kampong Putatan|Putatan Station;5.926;116.061;117;180
Chino Hills;;;;33.994;-117.759;172;265
Bang Kruai;;;;13.805;100.473;161;247
Denov;Денау;;Денов|Dehnan|Dehnav|Denan|Denau|Denow|ده نو;38.267;67.899;174;271
Bloomington;;;بلومنجتون|Блумингтон;40.484;-88.994;172;259
Basoda;;;;23.852;77.937;77;125
Santa Cruz del Quiché;;;Санта-Крус-дель-Киче;15.03;-91.149;66;110
Daura;;;;11.554;11.406;122;185
Al Ḩayy;;الحي;Al Hai|Al Hay|Al Hayy|Аль-Хая;32.174;46.043;78;126
Bamban;;;;15.274;120.567;132;195
Pingyi;;;;35.501;117.631;34;73
Southall;;;ساوتهال;51.509;-0.371;58;101
Budapest XVII. kerület;;;;47.48;19.254;73;117
Mogi Mirim;;;Можи-Мирин;-22.432;-46.958;20;44
Wulong;;;;29.324;107.761;34;73
Valvedditturai;;;فالفتيثورى|Валведитураи;9.817;80.167;95;149
Rheinhausen;;;;51.401;6.712;42;83
Linping;;;;30.422;120.297;34;73
Huai Khwang;;;;13.777;100.579;161;247
Sirs al Layyānah;;سرس الليانة;Sers el-liyaneh|Sirs al Layyan|Sirs al Layyanah;30.443;30.97;49;90
Ilioúpoli;;;;37.931;23.768;65;109
San Juan;;;;-3.776;-73.281;130;193
Zahlé;;زحلة;QZQ|Sahla|Zachle|Захла;33.847;35.902;94;148
Daet;;;Дает;14.112;122.955;132;195
Daugavpils;Даугавпилс;;داوغافبيلس;55.883;26.533;100;154
Blue Mountains;;;;-33.713;150.331;7;20
Rugby;;;راجبي|Рагби;52.371;-1.264;58;101
Kashiba;;;كاشيبا|Кашиба;34.535;135.709;84;132
Alafaya;;;;28.564;-81.211;172;260
Wa;;;;10.061;-2.502;61;105
Vanadzor;;;وانادزور|Ванадзор;40.807;44.497;3;3
Kouvola;;;كوفولا|Коувола;60.867;26.7;54;97
Donggongon;;;Dongongon|Донгонгон;5.907;116.101;117;180
Szombathely;;;Сомбатхей;47.231;16.622;73;117
Xixiang;;;;22.593;113.889;34;73
Matala;;;Матала;-14.733;15.035;4;4
Colón;;;كولون|Колон;9.36;-79.9;129;192
Alekseyevka;Алексеевка;;;55.63;37.8;143;103
Kuacjok;;;كواجوك|Куаджок;8.303;27.98;155;241
Tanuku;;;;16.754;81.681;77;125
Gurdaspur;;;كرداسفور|Гурдаспур;32.039;75.403;77;125
Castrop-Rauxel;;;كاستروب راوكسل|Кастроп-Рауксел;51.557;7.312;42;83
Marsala;;;Марсала;37.799;12.437;81;129
Kizugawa;;;;34.737;135.84;84;132
Pakse;;;باكسي|Паксе;15.12;105.799;93;147
Tome;;;;38.709;141.156;84;132
Springdale;;;سبرينغدل|Спрингдейл;36.187;-94.129;172;259
Luleå;;;لولئو|Лулеа;65.584;22.155;147;233
Edattala;;;;10.056;76.385;77;125
Shap Pat Heung;;;;22.425;114.036;69;113
Marseille 15;;;;43.372;5.354;56;99
Jardim Botânico;;;;-15.865;-47.815;20;44
Huankou;;;;34.87;116.67;34;73
Ciranjang-hilir;;;Tjirandjang-hilir;-6.82;107.257;74;118
Linkou;;;;45.276;130.273;34;73
Nchelenge;;;ريف نشيلنجى|Нчеленге;-9.345;28.734;180;276
Racine;;;راسين|Расин;42.726;-87.783;172;259
Ipiales;;;Ипьялес;0.825;-77.64;35;76
Roosendaal;;;روسيندال|Розендал;51.531;4.465;124;187
Hakkâri;;;Akkare|Chugmar|Colemerik|هكاري|Хаккари;37.574;43.741;166;252
Ukunda;;;;-4.293;39.564;85;133
Bauang;;;;16.531;120.333;132;195
Nikkō;;;نيكو|Никко;36.75;139.617;84;132
Hasselt;;;اسلت|Хасселт;50.931;5.338;12;28
Keningau;;;KGU|Kaningow|Kengingan|كينينجاو|Кенингау;5.338;116.16;117;180
Gateshead;;;جيتشيد|Гейтсхед;54.962;-1.602;58;101
Huangmei;;;;30.192;116.025;34;73
Campo Limpo Paulista;;;;-23.206;-46.784;20;44
Numan;;;;9.464;12.031;122;185
Hammond;;;هاموند|Хаммонд;41.583;-87.5;172;259
Feicheng;;;;36.249;116.766;34;73
Ītāy al Bārūd;;إيتاي البارود;El Barud|Itai el-Barud|Itay al Barud;30.887;30.667;49;90
Milpitas;;;ميلبيتاس|Милпитас;37.428;-121.907;172;265
Ouarzazate;;ورززات;OZZ|Ouarzazat|Уарзазат;30.919;-6.893;102;156
Inowrocław;;;Иновроцлав;52.799;18.264;134;197
Ünye;;;Oenoe|Onieh|UEnye|Унье;41.14;37.289;166;252
Bodhan;;;;18.662;77.886;77;125
Songling;;;Сунлин;31.193;120.718;34;73
Bogenhausen;;;;48.152;11.616;42;83
Jishui;;;;33.733;115.4;34;73
Aalst;;;;50.936;4.035;12;28
Lubin;;;Лубин;51.401;16.201;134;197
Mechelen;;;مشلان|Мехелен;51.026;4.478;12;28
Lisburn;;;لسبرن|Лисбърн;54.523;-6.035;58;101
Welk’īt’ē;;;;8.283;37.783;53;96
Bagong Barrio;;;;14.666;120.993;132;195
Kambar;;;Qambar|قمبر|Камбар;27.588;68.001;133;196
Barracas;;;;-34.65;-58.383;5;5
Nazareth;;;الناصرة|Назарет;32.701;35.297;76;124
Mazatenango;;;Масатенанго;14.534;-91.503;66;110
Khomeyn;;;Khomein|Khowmeyn|خمين;33.639;50.08;79;127
Shulan;;;Шулань;44.411;126.948;34;73
Balrāmpur;;;;27.429;82.185;77;125
Tsubame;;;تسوبامي|Тсубаме;37.664;138.925;84;132
Mandela;;;;5.552;-0.339;61;105
Suva;;;سوفا|Сува;-18.137;178.425;55;98
Jelenia Góra;;;يلينيا غورا|Йеленя Гура;50.9;15.729;134;197
Matehuala;;;Матеуала;23.648;-100.643;116;169
Gebiley;;;Gebile|Gebileh|Gebilex;9.7;43.624;153;239
Quatre Bornes;;;;-20.264;57.479;113;166
Fukuchiyama;;;فوكوتشياما|Фукучияма;35.3;135.117;84;132
Mungyeong;;;Мунгён;36.595;128.199;90;138
Bāramūla;;;;34.209;74.343;77;125
Paisley;;;Пейзли;55.832;-4.433;58;101
Keur Médoune;;;KeurMedoune|Meri M'Backe|Meri Mbake;14.758;-15.904;152;238
Agua Prieta;;;;31.322;-109.543;116;176
Pesaro;;;Пезаро;43.909;12.916;81;129
Kanasín;;;;20.935;-89.558;116;170
Cozumel;;;;20.5;-86.943;116;173
Baicheng;;;;36.327;119.779;34;73
Lod;;;اللد|Лод;31.947;34.89;76;124
Wawer;;;;52.197;21.178;134;197
Aş Şuwayrah;;الصويرة;As Suwayrah|Jazira|Jumeiseh|Сувайра;32.926;44.776;78;126
Akihabara;;;;35.698;139.773;84;132
Siedlce;;;Седльце;52.168;22.29;134;197
Damiao;;;;34.264;117.364;34;73
Jiexiu;;;Цзесю;37.024;111.912;34;73
South Surrey;;;;49.05;-122.792;26;55
Santa Cruz de Barahona;;;سانتا كروز دي باراهونا|Санта-Крус-де-Барахона;18.209;-71.101;45;86
Gary;;;غاري|Гэры;41.593;-87.346;172;259
Shūsh;;;Shoosh|Shush|Susa|شوش|Сузы;32.194;48.244;79;127
Putney;;;باتنى|Патни;51.461;-0.218;58;101
Karwar;;;Карвар;14.814;74.13;77;125
Ovalle;;;Овалье;-30.601;-71.199;32;70
Kunitachi;;;;35.683;139.438;84;132
Scranton;;;سكرانتون|Скрантон;41.409;-75.665;172;260
Şurmān;;صرمان;Baladiyat Surman|Sorman|Surman;32.757;12.572;101;155
Mafikeng;;;مافيكينج|Мафикенг;-25.865;25.644;179;275
Coyah;;;Coya|Koyah;9.706;-13.385;63;107
Pok Fu Lam;;;;22.269;114.129;69;113
Voskresensk;Воскресенск;;فوسكريسينسك;55.313;38.691;143;103
Canaã dos Carajás;;;;-6.524;-49.852;20;38
Keratsíni;;;;37.962;23.62;65;109
Baldwin Park;;;بالدوين بارك|Болдвин Парк;34.085;-117.961;172;265
Dhuliān;;;;24.681;87.954;77;125
Yên Hòa;;;;21.022;105.791;176;247
Hunchun;;;Хуньчунь;42.867;130.357;34;73
Nabari;;;;34.617;136.083;84;132
Kagoro;;;Gwoot;9.608;8.39;122;185
Auburn;;;أوبورن|Оберн;47.307;-122.228;172;265
Rabkavi-Banhatti;;;;16.47;75.12;77;125
Yalta;Ялта;;يالطا;44.502;34.166;170;257
Dubai Festival City;;;;25.222;55.357;0;0
Les Rivières;;;;46.818;-71.272;26;56
Hassi Bahbah;;;;35.071;3.03;46;87
Zahir Pir;;;;28.813;70.523;133;196
Mawāna;;;موانا|Мавана;29.103;77.922;77;125
Tsurusaki;;;;33.245;131.692;84;132
Santa Rosa;;;;-27.871;-54.481;20;44
Józsefváros;;;;47.489;19.073;73;117
Khlong Chan;;;;13.781;100.645;161;247
Sarqant;Сарканд;;Сарқан|Сарқант|Sarkand|Sarkanskaya|Sarqan;45.413;79.917;92;144
Santo Ângelo;;;Санту-Анджело;-28.299;-54.263;20;44
Shirpur;;;Ширпур;21.348;74.88;77;125
Kiserian;;;;-1.427;36.687;85;133
Marseille 09;;;;43.254;5.406;56;99
Puerto Padre;;;Пуэрто-Падре;21.196;-76.604;37;78
Budge Budge;;;;22.483;88.182;77;125
Arraiján;;;;8.94;-79.64;129;192
La Rochelle;;;لا روشل|Ла Рошел;46.163;-1.152;56;99
Kundla;;;;21.342;71.306;77;125
Fishers;;;فيشرز|Фишерс;39.956;-86.014;172;261
Shrewsbury;;;Шрусбери;52.71;-2.752;58;101
Saint Joseph;;;Сент Джозеф;39.769;-94.847;172;259
Al Maţār al ‘Atīq;;المطار العتيق;AlMataralʻAtiq;25.251;51.556;139;204
Biguaçu;;;;-27.494;-48.656;20;44
Sandu;;;;19.789;109.215;34;73
Mmabatho;;;Ммабато;-25.85;25.633;179;275
Visnagar;;;;23.699;72.552;77;125
Liangxiang;;;;39.736;116.133;34;73
Champigny-sur-Marne;;;شامبيني سور مارن|Шампиньи-сюр-Марн;48.816;2.494;56;99
Melong;;;;5.122;9.961;33;72
Brookes Point;;;;8.772;117.837;132;195
Kannauj;;;قنوج|Каннаудж;27.055;79.919;77;125
Zhaodun;;;;34.303;117.857;34;73
Luxembourg;;;لوكسمبورغ|Луксембург;49.61;6.133;99;153
Yenakiyeve;;;Енакиево;48.239;38.204;170;256
La Louvière;;;Ла-Лувьер;50.487;4.188;12;28
Pančevo;;;Панчево;44.872;20.642;142;207
Fenghua;;;;29.656;121.406;34;73
Khajoori Khas;;;;28.71;77.259;77;125
Rueil-Malmaison;;;روي-مالميزون|Рюей-Мальмезон;48.877;2.19;56;99
Neelankarai;;;Неланкараи;12.95;80.259;77;125
Nagīna;;;;29.444;78.436;77;125
Caledon;;;كاليدون|Каледон;43.865;-79.993;26;56
Juhaynah;;جهينة;Giheina|Jihaynah|Johaynah;26.674;31.497;49;90
Biruaca;;;;7.845;-67.517;175;273
Pharr;;;فار|Фарра;26.195;-98.184;172;259
Fuorigrotta;;;;40.833;14.2;81;129
Fylde;;;;53.833;-2.917;58;101
Badagara;;;Бадагара;11.598;75.581;77;125
Fazilka;;;;30.402;74.028;77;125
Rheine;;;راينه|Райне;52.285;7.441;42;83
Hujra Shah Muqim;;;Hujra;30.742;73.823;133;196
Bawku;;;;11.059;-0.242;61;105
Bunbury;;;بانباري|Банбери;-33.327;115.641;7;17
Shiki;;;Сики;35.833;139.583;84;132
Upland;;;آبلاند|Апланд;34.098;-117.648;172;265
Crewe;;;Кру;53.098;-2.442;58;101
Viçosa;;;Висоза;-20.754;-42.882;20;44
Oss;;;Осс;51.765;5.518;124;187
Yaxing;;;;19.448;109.263;34;73
Yuktae-dong;;;;40.025;128.16;89;137
Dangkao;;;;11.509;104.891;87;135
Ciudad Satelite;;;;-16.431;-71.529;130;193
Fünfhaus;;;;48.196;16.318;6;16
Antibes;;;أنتيب|Антиб;43.581;7.125;56;99
Crateús;;;;-5.178;-40.669;20;39
Yangliuqing;;;;39.138;117.0;34;73
Stoney Creek;;;;43.217;-79.766;26;56
Folsom;;;فولسوم|Фолсом;38.678;-121.176;172;265
Modiin Ilit;;;;31.932;35.044;76;124
Bebedouro;;;;-20.949;-48.479;20;44
Basoko;;;;1.239;23.616;27;64
Odendaalsrus;;;;-27.874;26.691;179;275
Thawi Watthana;;;Тави Ваттана;13.783;100.378;161;247
Electronic City Phase I;;;;12.855;77.663;77;125
Aira;;;;31.774;130.592;84;132
Qiuji;;;;33.8;118.0;34;73
Budapest XXI. kerület;;;;47.422;19.066;73;117
Baytown;;;باي تاون;29.735;-94.977;172;259
Furukawa;;;;38.572;140.956;84;132
Latina;;;Латина;41.466;12.904;81;129
Zhlobin;Жлобин;;;52.893;30.024;24;53
Mineralnye Vody;Минеральные Воды;;منرالني فودي;44.21;43.135;143;103
Babahoyo;;;;-1.805;-79.525;47;88
Midyat;;;Estil|Medeat|Mid'jat|مديات|Мидьят;37.419;41.339;166;252
Lae;;;لائه|Лае;-6.723;146.996;131;194
Matara;;;ماتارا|Матара;5.949;80.535;95;149
Manresa;;;Манреса;41.728;1.824;52;93
Nahāvand;;;Nachavant|Nagavande|Nahavand|نهاوند|Нагаванде;34.191;48.374;79;127
Ramla;;;الرملة|Рамла;31.926;34.864;76;124
Tuban;;;Toeban|Тубан;-6.898;112.065;74;118
Thanh Liệt;;;;20.967;105.817;176;247
Sakon Nakhon;;;ساكون ناخون|Сакон Накхон;17.161;104.147;161;247
Ratnagiri;;;Ратнагири;16.992;73.31;77;125
Mbabane;;;مبابان|Мбабане;-26.317;31.133;158;244
Kiyose;;;;35.78;139.53;84;132
Keshod;;;;21.303;70.249;77;125
Qingquan;;;Цинцюань;30.451;115.256;34;73
Viersen;;;فيرزن|Фирзен;51.254;6.394;42;83
Esteio;;;;-29.861;-51.179;20;44
San Ramon;;;سان رامون|Сан Рамон;37.78;-121.978;172;265
Adzopé;;;Адзопе;6.107;-3.862;31;69
Camden;;;كامدن|Камден;39.926;-75.12;172;260
Bracknell;;;Бракнел;51.414;-0.751;58;101
Shibukawa;;;شيبوكاوا|Шибукава;36.483;139.0;84;132
Oleksandriya;;;Александрия;48.675;33.118;170;256
Konnagar;;;;22.705;88.344;77;125
Shirbīn;;شربين;Scharbin|Sharbin|Sherbin|Ширбин;31.197;31.524;49;90
Yurihonjō;;;يوريهونجو|Юрихондзё;39.389;140.058;84;132
Ash Shuhadā’;;الشهداء;Ash Shudada'|Ash Shuhada'|El Shohada;30.597;30.899;49;90
Lake Charles;;;ليك تشارلز|Лейк-Чарльз;30.213;-93.204;172;259
Chintamani;;;Чинтамани;13.401;78.052;77;125
Kalamazoo;;;كالامازو|Каламазу;42.292;-85.587;172;263
Shouxian;;;;34.846;116.459;34;73
Paharpur;;;;32.105;70.971;133;196
Brick;;;;40.059;-74.137;172;260
Nagornyy;Нагорный;;;55.65;37.617;143;103
Kebomas;;;;-7.167;112.633;74;118
Cinisello Balsamo;;;;45.558;9.215;81;129
Itapema;;;Итапема;-27.09;-48.611;20;44
Arlington Heights;;;أرلينغتون هايتس|Арлингтон-Хайтс;42.088;-87.981;172;259
San Sebastián de los Reyes;;;سان سباستيان دي لوس رييس|Сан-Себастиан-де-лос-Рейес;40.556;-3.627;52;93
Plymouth;;;بليموث|Плимут;45.011;-93.456;172;259
Maymana;;;Daerah Maymana|MMZ|Maimana|ميمنة|Маймана;35.921;64.784;1;1
Delmenhorst;;;دلمنهورست|Делменхорст;53.051;8.631;42;83
Lintong;;;;34.378;109.209;34;73
La Libertad;;;;-2.233;-80.91;47;88
South Ozone Park;;;;40.67;-73.819;172;260
Doral;;;دورال|Дорал;25.82;-80.355;172;260
Ciudad Choluteca;;;;13.306;-87.179;70;114
Pammal;;;;12.975;80.135;77;125
Karangsembung;;;Karangsemboeng;-6.849;108.642;74;118
Buchanan;;;بوخانان|Бьюканан;5.877;-10.05;96;150
Mashtūl as Sūq;;;Mashtul as Suq|Mashtul el-Suq;30.361;31.378;49;90
Sindhnūr;;;;15.77;76.756;77;125
Sankt Gallen;;;سانت غالن|Санкт-Галлен;47.424;9.375;30;68
Kamensk-Shakhtinsky;Каменск-Шахтинский;;;48.318;40.259;143;103
Belovo;Белово;;بيلوفو;54.421;86.299;143;217
Takefu;;;;35.904;136.167;84;132
Tarub;;;;-6.933;109.167;74;118
Waterford;;;Уотерфорд;42.693;-83.412;172;263
Madhubani;;;Мадхубани;26.354;86.072;77;125
Kageleke;;;;37.301;79.601;34;74
Kotido;;;;2.981;34.133;171;258
Turbat;;;TUK|تربت|Турбат;26.001;63.048;133;196
Bodināyakkanūr;;;;10.012;77.35;77;125
Kanjia;;;;36.372;119.582;34;73
Yinzhu;;;;35.879;119.975;34;73
Khadki;;;;18.564;73.852;77;125
Battersea;;;;51.475;-0.155;58;101
Sapiranga;;;;-29.638;-51.007;20;44
Chekhov;Чехов;;تشيخوف;55.146;37.462;143;103
Bihać;;;Bichacas|Bihac|Bihacium|بيخاتش|Бихач;44.817;15.871;9;25
Souk El Arbaa;;;;34.685;-6.003;102;156
Battaramulla South;;;باتارامولا;6.896;79.918;95;149
Warabi;;;;35.822;139.685;84;132
Ibiúna;;;;-23.656;-47.222;20;44
Kita;;;;13.039;-9.488;107;161
Gare;;;;48.833;2.375;56;99
Dhrāngadhra;;;;22.992;71.468;77;125
Kryukiv;;;Крюкове;49.029;33.438;170;256
Al Karama;;;;25.24;55.301;0;0
Tezpur;;;Тезпур;26.633;92.8;77;125
Osijek;;;Осиек;45.551;18.694;71;115
Lapa;;;;-23.524;-46.707;20;44
Piła;;;Пила;53.151;16.738;134;197
Nevşehir;;;Muskara|NAV|Nevsechir|نوشهر|Невшехир;38.625;34.712;166;252
Evanston;;;إيفانستون|Еванстон;42.041;-87.69;172;259
Kanaker-Zeytun;;;;40.22;44.538;3;3
Gladbeck;;;غلادبيك|Гладбек;51.571;6.986;42;83
Três Corações;;;Трес Корасойнс;-21.697;-45.253;20;44
Ode;;;Awde|Oda|Ода;7.79;5.712;122;185
Miki;;;ميكي|Мики;34.8;134.983;84;132
Manteca;;;مانتيكا|Мантика;37.797;-121.216;172;265
Schiedam;;;Схидам;51.919;4.389;124;187
Ra'anana;;;;32.184;34.874;76;124
Döbling;;;;48.25;16.333;6;16
Saint-Maur-des-Fossés;;;سان مور ديه فوسيه|Сен-Мор-де-Фоссе;48.794;2.493;56;99
Srivilliputhur;;;Сривилипутхур;9.513;77.634;77;125
Anhanguera;;;;-23.431;-46.793;20;44
Bariq;;;;18.93;41.93;145;231
Ulu Tiram;;;Ulu Tiram Village;1.6;103.817;117;179
Chaoyang;;;Чаоян;42.662;126.026;34;73
Dawbon;;;;16.516;95.603;108;162
Benipur;;;;26.055;86.146;77;125
Ekpé;;;;6.392;2.537;17;33
Kai;;;;35.685;138.51;84;132
East Kilbride;;;Ист Килбрайд;55.764;-4.177;58;101
Wyoming;;;وايومنج|Вайоминг;42.913;-85.705;172;263
Kruševac;;;الاجه حصار|Крушевац;43.58;21.334;142;207
Hongch’ŏn;;;;37.692;127.886;90;138
Kampong Chhnang;;;كامبونج تشهنانج|Кампонг Чхнанг;12.25;104.667;87;135
Trujillo Alto;;;تروخيلو ألتو|Трухильо-Альто;18.355;-66.007;135;198
Shangmei;;;;27.743;111.296;34;73
Pāloncha;;;;17.602;80.705;77;125
Igbo-Ukwu;;;Igbo|Igbo Ukwu|Igbo-Ukvu|Игбо-Укву;6.018;7.02;122;185
Mek’ī;;;;8.15;38.817;53;96
Loveland;;;لوفلاند|Ловланд;40.398;-105.075;172;266
Rundu;;;رندو|Рунду;-17.918;19.773;119;182
Cheektowaga;;;;42.903;-78.755;172;260
Hove;;;Хов;50.831;-0.167;58;101
Fuyu;;;;47.795;124.458;34;73
Lagoa Santa;;;Лагоа-Санта;-19.63;-43.901;20;44
Virac;;;Вирак;13.585;124.237;132;195
Kings Bridge;;;;40.879;-73.905;172;260
Pedro Juan Caballero;;;بيدرو خوان كابالييرو|Педро Хуан Кабалеро;-22.549;-55.739;138;203
Bismarck;;;بيسمارك|Бисмарк;46.808;-100.784;172;259
Basyūn;;;Basyun;30.94;30.813;49;90
Kpalimé;;;;6.9;0.633;160;246
Okegawa;;;;36.0;139.557;84;132
Kumanovo;;;كومانوفو|Куманово;42.133;21.716;106;160
Telêmaco Borba;;;Телемако Борба;-24.324;-50.616;20;44
Barbalha;;;;-7.311;-39.304;20;39
Katano;;;;34.793;135.686;84;132
Gela;;;Джела;37.074;14.24;81;129
Barra do Dande;;;;-8.472;13.37;4;4
Feriana;;فريانة;Furriyanah;34.945;8.568;165;251
Katoro;;;;-3.0;31.933;169;255
Tekstylnyk;;;Текстильник;47.946;37.698;170;256
Củ Chi;;;Ку-Чи;10.973;106.493;176;122
Sukagawa;;;;37.283;140.383;84;132
Spijkenisse;;;;51.845;4.329;124;187
Encarnación;;;إنكارناسيون|Енкарнасион;-27.332;-55.867;138;203
Aprilia;;;أبريليا|Априлия;41.595;12.654;81;129
Xinying;;;;23.307;120.311;168;254
Perris;;;بيرريس|Перрис;33.783;-117.229;172;265
Haninge;;;;59.168;18.145;147;233
Cruzeiro;;;Крузейру;-22.573;-44.971;20;44
Maozhou;;;;22.764;113.813;34;73
Jaora;;;Джаора;23.638;75.127;77;125
Bethlehem;;;بيت لحم|Бетлехем;40.626;-75.37;172;260
Gävle;;;يفله|Гевле;60.675;17.142;147;233
Arnsberg;;;آرنسبرغ|Арнсберг;51.383;8.083;42;83
Topi;;;Топи;34.07;72.621;133;196
Molepolole;;;مولبولول|Молепололе;-24.407;25.495;23;52
Tura;;;;25.514;90.202;77;125
Gūdūr;;;;14.151;79.852;77;125
Albany;;;ألباني|Олбани;31.579;-84.156;172;260
El Tocuyo;;;Ель-Токуйо;9.787;-69.793;175;273
Hihyā;;ههيا;Hehia|Hihya|Rehia;30.671;31.588;49;90
Ouro Preto;;;Оро Прето;-20.395;-43.505;20;44
Huilong;;;Квидонга;31.811;121.655;34;73
Keren;;;كرن|Керен;15.778;38.451;51;92
Ubud;;;Oeboed|ابود|Убуд;-8.51;115.265;74;119
Yotsuya;;;;35.69;139.716;84;132
Nam Cheong;;;;22.328;114.154;69;113
Beidao;;;;34.569;105.893;34;73
Troisdorf;;;ترويسدورف|Троисдорф;50.809;7.15;42;83
Moroni;;;Maroni|Moronio|موروني|Морони;-11.702;43.255;88;136
Aylesbury;;;أيلزبري|Эйлсберы;51.817;-0.815;58;101
Valdemoro;;;فلاديمورو|Валдеморо;40.191;-3.679;52;93
Bhalwal;;;Balvalas|Bchalval|Bgalval|بالوال|Бхалвал;32.266;72.898;133;196
Ciudad Real;;;ثيوداد ريال|Сьюдад-Реаль;38.986;-3.929;52;93
Helmond;;;هلموند|Хелмонд;51.482;5.661;124;187
Yanggu;;;Янг;36.111;115.775;34;73
Kowloon West End;;;;22.328;114.185;69;113
Alicia;;;;16.779;121.697;132;195
Schaumburg;;;شامبورغ|Шаумбург;42.033;-88.083;172;259
Am Timan;;;AMC|Am Timane|أم التيمان|Ам-Тиман;11.043;20.283;159;245
Évosmos;;;;40.671;22.908;65;109
Parque Do Carmo;;;;-23.576;-46.463;20;44
Changnyeong;;;;35.541;128.495;90;138
Mirpur Mathelo;;;Mirpur;28.021;69.549;133;196
Gobernador Gálvez;;;;-33.03;-60.64;5;6
Vedado del Cotorro;;;;23.05;-82.25;37;78
Jōyō;;;;34.844;135.806;84;132
Longgang;;;;29.697;105.714;34;73
Banská Bystrica;;;بانسكا بيستريتسا|Банска Бистрица;48.739;19.149;150;236
Asbest;Асбест;;آسبست;57.008;61.463;143;208
Narnaul;;;نارنول|Нарнаул;28.044;76.108;77;125
Sunāmganj;;;Sonamganj|Sunamganj;25.069;91.402;11;27
Cannes;;;كان|Каннаш;43.551;7.013;56;99
Gastonia;;;غاستونيا|Гастония;35.262;-81.187;172;260
Senhor do Bonfim;;;;-10.461;-40.189;20;41
Irecê;;;;-11.304;-41.856;20;41
Hyosha;;;;0.698;29.519;27;64
Brownsville;;;Браунсвилл;40.661;-73.92;172;260
Balotra;;;;25.832;72.24;77;125
Union City;;;يونيون سيتي|Юниън Сити;37.596;-122.019;172;265
Bismil;;;;37.845;40.659;166;252
Aramoko-Ekiti;;;Ara|Aramoko;7.705;5.041;122;185
Katori-shi;;;;35.898;140.499;84;132
Kharar;;;خارار|Кхарар;30.746;76.647;77;125
Shancheng;;;;34.795;116.082;34;73
Bilecik;;;Agrilium|Belocome|بيله جك|Биледжик;40.142;29.979;166;252
Zhangzhai;;;;34.617;116.95;34;73
Calais;;;كاليه|Кале;50.952;1.856;56;99
Izumiōtsu;;;Идзумотсу;34.5;135.4;84;132
Nanma;;;;36.185;118.155;34;73
Méagui;;;;5.412;-6.56;31;69
Iţsā;;أطسا;Itsa;29.238;30.789;49;90
Huicheng;;;;29.869;118.434;34;73
Asti;;;Асти;44.902;8.208;81;129
Foumbot;;;;5.508;10.633;33;72
Tatsuno;;;;34.832;134.543;84;132
Bolingbrook;;;بوليغ بروك|Болингбрук;41.699;-88.068;172;259
Yadgir;;;Ядгир;16.77;77.138;77;125
Bosaso;;;BSA|Bandar Kassim|Bandar Qasim|بوساسو|Босасо;11.284;49.182;153;239
Rāmhormoz;;;Ram Hormuz|Ramhormoz|Ramuz|رامهرمز;31.28;49.604;79;127
Kilifi;;;Килифи;-3.63;39.85;85;133
Harda;;;;22.344;77.095;77;125
Yuanshang;;;;36.768;120.346;34;73
Ragusa;;;Рагуза;36.926;14.724;81;129
Silao de la Victoria;;;;20.944;-101.427;116;169
Iowa City;;;آيوا سيتي|Лова Сити;41.661;-91.53;172;259
Pilkhua;;;;28.713;77.656;77;125
Seosan;;;Сосан;36.782;126.452;90;138
Tosu;;;توسو|Тосу;33.367;130.517;84;132
Khalándrion;;;;38.024;23.801;65;109
Vélez-Málaga;;;فيليث-مالقة|Велез-Малага;36.781;-4.103;52;93
Canindé;;;Канинде;-4.359;-39.312;20;39
Suixi;;;;33.891;116.775;34;73
Eusébio;;;Эусебио;-3.89;-38.451;20;39
Layton;;;لايتون|Лейтон;41.06;-111.971;172;266
Xinmin;;;Синьминь;41.991;122.825;34;73
Missouri City;;;ميسوري سيتي|Мисури Сити;29.619;-95.538;172;259
Appleton;;;أبليتون|Аплтон;44.262;-88.415;172;259
Igbara-Odo;;;Igbarra-Odo;7.503;5.063;122;185
Zhangzhuang;;;;34.519;117.006;34;73
Ambājogāi;;;;18.733;76.386;77;125
Meshgīn Shahr;;;Kheyav|Khiav|Khiov;38.399;47.682;79;127
Al Qā’im;;القائم;Al Kaim|Al Qa'im|Al-Kaim|Ел Каим;34.393;40.989;78;126
Shelby;;;;42.671;-83.033;172;263
Fuentes del Valle;;;;19.633;-99.139;116;169
Imerintsiatosika;;;;-18.983;47.317;105;159
Béziers;;;بيزييه|Безие;43.341;3.214;56;99
Kāpas Herd;;;;28.526;77.084;77;125
Bafia;;;;4.75;11.233;33;72
Gucheng Chengguanzhen;;;;32.266;111.635;34;73
Xianshuigu;;;;38.985;117.383;34;73
Zaraza;;;Зараза;9.35;-65.325;175;273
Fort Myers;;;فورت مايرز|Форт Майерс;26.622;-81.841;172;260
Inuyama;;;Инуяма;35.38;136.943;84;132
Bela;;;Бела;25.921;81.996;77;125
Ostrowiec Świętokrzyski;;;Островец Швентокшиски;50.929;21.385;134;197
Sarai Alamgir;;;;32.905;73.755;133;196
Boynton Beach;;;بوينتون;26.525;-80.066;172;260
Wattenscheid;;;Ваттеншайд;51.481;7.143;42;83
Bocholt;;;Бохолт;51.839;6.615;42;83
Yunyang;;;;33.447;112.714;34;73
Casoria;;;;40.908;14.293;81;129
Msalātah;;مسلاتة;Al Qasabat|Cussabat|El-Gusbat;32.583;14.036;101;155
Jonesboro;;;جونزبرو|Джонсборо;35.842;-90.704;172;259
Majene;;;Madjene;-3.54;118.971;74;119
Kortrijk;;;Кортрейк;50.828;3.265;12;28
Grajaú;;;;-5.819;-46.139;20;39
Youssoufia;;;Louis Gentil;32.246;-8.529;102;156
Sipalay;;;;9.752;122.404;132;195
Gbadolite;;;جبادوليت|Гбадолите;4.279;21.003;27;65
Rabkavi;;;;16.476;75.111;77;125
Pistoia;;;Пистойя;43.931;10.924;81;129
Chimbas;;;تشيمباس|Чимбас;-31.493;-68.533;5;9
Gandia;;;Гандия;38.967;-0.183;52;93
South Lawndale;;;;41.844;-87.713;172;259
Coari;;;Коари;-4.085;-63.141;20;42
Prilep;;;بريليب|Прилеп;41.346;21.554;106;160
Ozubulu;;;;5.958;6.853;122;185
Vlaardingen;;;;51.913;4.342;124;187
Ifrane;;إفران;Ifran|Ifranas|Ифран;33.527;-5.11;102;156
Kyōtanabe;;;;34.804;135.767;84;132
Bundaberg;;;بوندابيرج|Бундаберг;-24.866;152.348;7;21
Aku;;;;6.709;7.318;122;185
Huayuan;;;;28.286;117.207;34;73
Caçador;;;Касадор;-26.775;-51.015;20;44
Shibīn al Qanāţir;;شبين القناطر;Shabin al Qanatir|Shabir al-Kanatir|Shibin al Qanatir;30.313;31.32;49;90
Goianésia;;;;-15.318;-49.117;20;44
Lanxi;;;;29.216;119.472;34;73
Logan Square;;;;41.923;-87.699;172;259
Oudtshoorn;;;Оудсхорн;-33.6;22.2;179;275
Drohobych;;;Дрогобыч;49.352;23.511;170;256
Detmold;;;دتمولد|Детмолд;51.939;8.873;42;83
Bawāna;;;;28.798;77.034;77;125
Al Buraymī;;البريمي;Al Buraimi|Al Buraymi|Al'-Burajmi|Аль-Бурайми;24.251;55.793;128;191
Kasama;;;كاساما|Касама;36.383;140.267;84;132
Genhe;;;;50.783;121.517;34;73
Gresik;;;Geresik|Gersik;-7.154;112.656;74;118
Birobidzhan;Биробиджан;;بيروبيجان;48.793;132.92;143;224
Oyan;;;;8.05;4.767;122;185
Shāhābād;;;;27.643;79.94;77;125
Chokolivka;;;;50.424;30.447;170;256
Walvis Bay;;;ولفس بي|Уолфиш Бей;-22.957;14.505;119;182
Don Carlos;;;;7.68;125.005;132;195
Sewon;;;;-7.876;110.359;74;118
Virudhachalam;;;;11.515;79.328;77;125
Luocheng;;;;29.385;104.029;34;73
Kabanjahe;;;Kabandjahe;3.1;98.491;74;118
Rapid City;;;رابيد سيتي|Рапид Сити;44.081;-103.231;172;266
Necochea;;;نيكوتشيا|Некочеа;-38.554;-58.74;5;5
Chāndpur;;;;29.135;78.272;77;125
Cao Bằng;;;كاو بانج|Као Банг;22.666;106.258;176;247
Pirassununga;;;Пирасунунга;-21.996;-47.426;20;44
Târgu Jiu;;;ترجو جيو|Търгу Жиу;45.05;23.283;141;206
Bat Khela;;;Batkhel;34.618;71.972;133;196
Jega;;;;12.223;4.38;122;185
Warner Robins;;;وارنر روبينز|Ворнер Робинс;32.616;-83.627;172;260
Heguan;;;;36.89;118.574;34;73
Solok;;;;-0.801;100.657;74;118
Kāsipālaiyam;;;;11.32;77.71;77;125
Rochester Hills;;;روتشستر هيلز|Рочэстер Хиллс;42.658;-83.15;172;263
Viana;;;Виана;-20.39;-40.496;20;44
Chibuto;;;;-24.687;33.531;118;181
Canary Wharf;;;كناري وارف|Канэри-Уорф;51.505;-0.021;58;101
Sikandarābād;;;;28.452;77.7;77;125
Asaba;;;ABB|اسابا|Асаба;6.198;6.732;122;185
Chilca;;;;-12.086;-75.208;130;193
Cloverdale;;;;49.108;-122.728;26;55
Ohafia-Ifigh;;;;5.615;7.812;122;185
Juegang;;;;32.317;121.186;34;73
Virudunagar;;;;9.585;77.958;77;125
Bonao;;;بوناؤ|Бонао;18.942;-70.411;45;86
Khlong San;;;;13.73;100.509;161;247
Yoshikawa;;;Есикава;35.892;139.842;84;132
Belek;;;Belekas|Belekoy|Белек;36.863;31.065;166;252
Decatur;;;ديكادور|Декейтер;39.84;-88.955;172;259
Kadiyivka;;;Кадиевка;48.568;38.644;170;256
Tatvan;;;Altʻaytʻuana|Cʻorkonkʻ|Datuan|Татван;38.492;42.283;166;252
General Roca;;;Хенераль;-39.033;-67.583;5;8
Kawit;;;;14.444;120.902;132;195
Fada N'gourma;;;FNG|Fada N'Gourma|فادا نقورما|Фада-Нгурма;12.062;0.358;13;29
Peterhof;Петерхоф;;بيتيرهوف;59.883;29.9;143;103
Shostka;;;شوستاكا|Шостка;51.864;33.473;170;256
Pierrefonds-Roxboro;;;;45.502;-73.842;26;56
Taman Senai;;;Senai|Сенаи;1.601;103.642;117;179
Dazaifu;;;دازايفو|Дадзайфу;33.513;130.524;84;132
Southfield;;;ساوثفيلد|Саутфилд;42.473;-83.222;172;263
Richard-Toll;;;RDT;16.462;-15.701;152;238
Pattukkottai;;;Паттукоттаи;10.424;79.319;77;125
Siemianowice Śląskie;;;Семяновице-Слёнске;50.327;19.029;134;197
Negēlē;;;;5.317;39.583;53;96
Mayagüez;;;مايجويز|Майагуэс;18.201;-67.14;135;198
Néa Smýrni;;;;37.945;23.714;65;109
Castro;;;;-24.789;-50.012;20;44
Ţāmiyah;;;Tamiya|Tamiyah|Tumyah;29.476;30.961;49;90
Joypur Hāt;;;Jaipur Hat|Jaypur Hat|Joypur Hat;25.101;89.027;11;27
Ishioka;;;إيشيوكا|Ишиока;36.183;140.267;84;132
Majalengka;;;Madjalengka;-6.836;108.228;74;118
Pusad;;;;19.913;77.578;77;125
Berdychiv;;;بيرديتشيف|Бердичив;49.894;28.582;170;256
Sihanoukville;;;سيهانوكفيل|Сиануквиль;10.609;103.53;87;135
Ratchathewi;;;;13.759;100.534;161;247
Santa Isabel do Pará;;;;-1.299;-48.161;20;38
Jatibarang;;;Djatibarang;-6.475;108.315;74;118
Beled Hawo;;;;3.928;41.88;153;239
Shixing;;;;24.948;114.066;34;73
Koch'ang;;;;35.433;126.7;90;138
Rubí;;;Руби;41.492;2.033;52;93
Zlín;;;زلين|Злин;49.226;17.671;41;82
Jurong East;;;;1.329;103.74;148;234
Dongdu;;;;35.85;117.7;34;73
Balanga;;;;14.676;120.536;132;195
San Juan de la Maguana;;;سان خوان دلا ماغوانا|Сан-Хуан-де-ла-Магуана;18.806;-71.226;45;86
Bayreuth;;;بايرويت|Байройт;49.948;11.579;42;83
Oyem;;;;1.599;11.579;57;100
Russas;;;;-4.94;-37.976;20;39
Rābigh;;;Rabegh|Rabigh|Rabigh Qasr;22.799;39.035;145;231
Lappeenranta;;;لابينرنتا|Лаппеенранта;61.059;28.189;54;97
Ostrów Wielkopolski;;;اوسترو ولكوبوليسكي|Остров Велкополски;51.655;17.807;134;197
Saint George;;;;37.104;-113.584;172;266
Padre Las Casas;;;;-38.761;-72.598;32;70
Rosh Ha‘Ayin;;;;32.096;34.957;76;124
Caserta;;;Казерта;41.073;14.332;81;129
Yanjia;;;;29.828;106.997;34;73
Dachnoye;Дачное;;;59.842;30.256;143;103
Bethal;;;;-26.458;29.466;179;275
Krathum Baen;;;;13.653;100.26;161;247
Nanyuki;;;Нанюки;0.006;37.074;85;133
New Britain;;;نيو بريتن|Нью Британ;41.661;-72.78;172;260
Tindivanam;;;;12.234;79.656;77;125
Dongkan;;;;34.0;119.831;34;73
Chopda;;;Чопда;21.246;75.299;77;125
Minusinsk;Минусинск;;مينوسينسك;53.701;91.708;143;218
Paine;;;Пейн;-33.808;-70.741;32;70
Almelo;;;Алмело;52.357;6.662;124;187
Thaba Nchu;;;;-29.209;26.839;179;275
Cascavel;;;;-4.133;-38.242;20;39
Selva Alegre;;;;-16.371;-71.527;130;193
Barra do Garças;;;Барра-ду-Гарсас;-15.89;-52.257;20;45
Amparo;;;Ампару;-22.701;-46.764;20;44
Hương Trà;;;;16.525;107.475;176;247
Huangchuan;;;;32.139;115.043;34;73
Georgiyevsk;Георгиевск;;;44.149;43.47;143;103
Daytona Beach;;;دايتونا بيتش|Дейтона Бийч;29.211;-81.023;172;260
Yelabuga;Елабуга;;;55.762;52.044;143;103
Franklin;;;فرانكلين|Франклин;35.925;-86.869;172;259
Naro-Fominsk;Наро-Фоминск;;نارو-فومينسك;55.388;36.733;143;103
Port Area;;;;14.589;120.967;132;195
Sitrah;;سترة;Sitra|Ситра;26.155;50.621;15;31
Rio do Sul;;;Риу-ду-Сул;-27.214;-49.643;20;44
Wusu;;;Шиху;44.431;84.676;34;74
Gaspar;;;Гаспар;-26.931;-48.959;20;44
Nutana Sector;;;;52.1;-106.637;26;60
Talā;;تلا;Tala|Tale|Talla|Тале;30.68;30.944;49;90
Lanxi;;;;46.258;126.281;34;73
Guamúchil;;;;25.459;-108.077;116;175
Tailândia;;;;-2.947;-48.953;20;38
Miyang;;;;24.404;103.443;34;73
Ferkessédougou;;;Феркеседугу;9.593;-5.194;31;69
Taliparamba;;;;12.042;75.359;77;125
Steglitz;;;Штеглиц;52.456;13.332;42;83
Hekinan;;;هيكينان|Хекинан;34.883;136.983;84;132
Jiangzhuang;;;;36.494;119.794;34;73
Beichengqu;;;;40.439;113.154;34;73
Gongju;;;Конджу;36.456;127.125;90;138
Alegrete;;;Алегрети;-29.783;-55.792;20;44
Arua;;;اروا|Аруа;3.02;30.911;171;258
Candeias;;;;-12.668;-38.551;20;41
Socopó;;;;8.231;-70.822;175;273
Sangāreddi;;;;17.625;78.087;77;125
Shumen;;;شومن|Шумен;43.271;26.923;14;30
Venado Tuerto;;;فينادو تيورتو|Неукен;-33.746;-61.967;5;6
Pālghar;;;;19.697;72.765;77;125
Maroúsi;;;;38.05;23.8;65;109
Kalima;;;;-5.485;28.216;27;64
Bangkok Yai;;;;13.723;100.476;161;247
Xinzhi;;;;36.499;111.705;34;73
Finlyandskiy;Финляндский;;;59.968;30.364;143;103
Turlock;;;ترلوك|Търлок;37.495;-120.847;172;265
Dharapuram;;;;10.738;77.532;77;125
Tabatinga;;;;-4.231;-69.939;20;42
Abancay;;;أبانكاي|Абанкай;-13.634;-72.884;130;193
Temple;;;تمبل|Темпл;31.098;-97.343;172;259
Licheng;;;;31.428;119.484;34;73
Sobradinho;;;;-15.647;-47.793;20;44
Adelaide Hills;;;;-34.911;138.707;7;19
Guanajuato;;;غواناخواتو|Гуанахуато;21.019;-101.259;116;169
Suva Reka;;;Lumthate|Suha Reka|Suhareka|Сува Река;42.359;20.825;177;207
West Ridge;;;;42.0;-87.693;172;259
Radès;;رادس;Maxula|Maxula-Rades|Rades|Радес;36.769;10.275;165;251
K’olīto;;;;7.317;38.083;53;96
Chiryū;;;تشيريو|Чирю;35.0;137.033;84;132
Ash Shafā;;الشفا;Ash Shafa|Ash-Shafa|Аш-Шафа;21.073;40.318;145;231
Apple Valley;;;أببل فالي|Апъл Вали;34.501;-117.186;172;265
Sagay;;;;10.945;123.424;132;195
Santo Antônio do Descoberto;;;;-15.94;-48.255;20;44
Sarnia;;;سارنيا|Сарния;42.979;-82.404;26;56
Kyosai;;;;34.85;128.589;90;138
Mysłowice;;;Мысловице;50.207;19.167;134;197
Payyanur;;;;12.094;75.202;77;125
Ōtawara;;;أوتاوارا|Отавара;36.867;140.033;84;132
Casa Nova;;;;-9.174;-40.975;20;41
Nizwá;;نزوى;Nazwah|Nizua|Nizva|Низва;22.933;57.533;128;191
Zhoucheng;;;;35.912;116.312;34;73
Sault Ste. Marie;;;سو ساينت ماري|Су Сент Мари;46.517;-84.333;26;56
Sakrand;;;Sakrano;26.138;68.274;133;196
Itapira;;;Итапира;-22.436;-46.822;20;44
Thị Trấn Mạo Khê;;;;21.059;106.593;176;122
Mariano Roque Alonso;;;;-25.208;-57.532;138;203
Larnaca;;;لارنكا|Ларнака;34.922;33.628;40;81
Purley;;;;51.337;-0.112;58;101
Bandar Saujana Utama;;;Saujana Utama|Saujana Utama City;3.207;101.477;117;179
Al Līth;;;Al Lith|Lith;20.148;40.272;145;231
Bromma;;;;59.34;17.94;147;233
Lynwood;;;لينووود|Линуд;33.93;-118.211;172;265
La Paz;;;Ла-Пас;15.441;120.729;132;195
Waukesha;;;وكيشا|Вокеша;43.012;-88.231;172;259
Le Bardo;;باردو;Bardau|Bardaw|Bardo|Бардо;36.811;10.135;165;251
Gouda;;;خاودا|Гауда;52.017;4.708;124;187
Sheopur;;;Шеопур;25.665;76.696;77;125
Channapatna;;;Чаннапатна;12.651;77.207;77;125
Bothaville;;;Ботавилль;-27.389;26.617;179;275
Araranguá;;;Арарангуа;-28.936;-49.495;20;44
Goianira;;;Гоянира;-16.496;-49.426;20;44
Antalaha;;;Анталахи;-14.9;50.279;105;159
Caidian;;;;30.583;114.033;34;73
Busia;;;;0.46;34.112;85;133
Canton;;;Кантон;40.799;-81.378;172;260
Guildford;;;غلدفورد|Гилфорд;51.235;-0.574;58;101
Koyilandy;;;;11.438;75.693;77;125
Mbouda;;;;5.626;10.254;33;72
Afikpo;;;Ehugbo;5.893;7.935;122;185
Landshut;;;لاندسهوت|Ландсхут;48.53;12.162;42;83
Santa Lucía;;;;27.912;-15.541;52;94
Gulfport;;;غولفبورت|Гулфпорт;30.367;-89.093;172;259
Panzos;;;;15.399;-89.641;66;110
Sunzha;Сунжа;;;43.321;45.049;143;103
Amatitlán;;;;14.477;-90.635;66;110
Jaboticabal;;;Жаботикабал;-21.255;-48.322;20;44
Saint John;;;سنت جان|Сейнт Джон;45.271;-66.056;26;59
São Sebastião do Paraíso;;;Сан-Себастьян-ду-Параисо;-20.917;-46.991;20;44
Farīdpur;;;;28.21;79.541;77;125
Tando Jam;;;Tando-Dzham|تندو جام|Тандо-Джам;25.428;68.529;133;196
Yüksekova;;;Dize|Gever|Juksekova|يوكسكوفا|Юксекова;37.574;44.287;166;252
Birkhadem;;بئر خادم;Birkadem;36.715;3.05;46;87
Zaandam;;;زان دم|Заандам;52.439;4.826;124;187
Borås;;;بوراس|Борос;57.721;12.94;147;233
Shakhtarsk;;;Шахтарськ;48.057;38.438;170;256
Nyvky;;;Нивки;50.465;30.406;170;256
Mānikganj;;;Manikganj;23.858;90.01;11;27
Esbjerg;;;إيسبيرغ|Эсбьерг;55.47;8.452;44;85
Bouar;;;بؤار|Буар;5.934;15.596;28;66
Rolândia;;;;-23.31;-51.369;20;44
Migori;;;;-1.063;34.473;85;133
Barauni;;;;25.471;85.976;77;125
Yawata;;;ياواتا|Явата;34.87;135.703;84;132
Apomu;;;;7.352;4.183;122;185
Minami-Alps;;;;35.616;138.463;84;132
Xiuyan;;;;40.293;123.274;34;73
Dārayyā;;داريا;Daraiya|Daraje|Daraya|Дарайе;33.458;36.233;157;243
Delgado;;;Дельгадо;13.722;-89.169;156;242
Pawtucket;;;بوتكيت|Потакет;41.879;-71.383;172;260
Chernogorsk;Черногорск;;;53.829;91.31;143;218
Lauderhill;;;;26.14;-80.213;172;260
Peckham;;;Пекам;51.474;-0.07;58;101
Indaial;;;;-26.898;-49.232;20;44
Rock Hill;;;;34.925;-81.025;172;260
Khanabad;;;Khan Abad|خان آباد|Ханабад;36.683;69.113;1;1
Sragen;;;Spagen|Sregen;-7.426;111.022;74;118
Luohuang;;;;29.347;106.435;34;73
Madīnat as Sādāt;;;Madinat as Sadat|Sadat City|Sadat New Industrial City;30.367;30.509;49;90
Tākestān;;;Seyadahan|Siadehan|Siahdehan|تاكستان;36.071;49.696;79;127
Dias d'Ávila;;;;-12.613;-38.297;20;41
Fuengirola;;;سهيل|Фуенхирола;36.54;-4.625;52;93
Solana;;;;17.653;121.691;132;195
Shangsi;;;;22.156;107.98;34;73
Valença;;;Валенса;-22.246;-43.7;20;44
Fiditi;;;;7.714;3.917;122;185
Silver Spring;;;Силвер Спринг;38.991;-77.026;172;260
Barnsley;;;بارنزلي|Барнсли;53.55;-1.483;58;101
Qarasu;;;قورغاس;44.203;80.416;34;74
Tokmok;Токмок;;Токмак|To'qmoq|Tokmak|Tokmakas|Toʻqmoq|تخماق;42.842;75.301;86;134
Yumbo;;;;3.582;-76.491;35;76
Borongan;;;;11.608;125.432;132;195
Yukuhashi;;;يوكوهاشي|Юкухаси;33.729;130.983;84;132
Medenine;;مدنين;Madanin|Medenin|Medenina|Меденин;33.355;10.505;165;251
Triyuga;;;;26.792;86.699;126;189
Shahrixon;Шахрихан;;Imeni Stalina|Moskovskiy|Shahrikhon|Shakhrikhan|Stalino;40.713;72.057;174;272
Campo Formoso;;;;-10.508;-40.321;20;41
Oroquieta;;;;8.486;123.805;132;195
Upington;;;Апингтон;-28.448;21.256;179;275
Trujillo;;;تروخيللو|Трухильо;9.366;-70.437;175;273
Don Torcuato;;;دون توركواتو|Дон Торкуато;-34.495;-58.627;5;5
Zelenogorsk;Зеленогорск;;زيلينوغورسك;56.109;94.587;143;218
West Gulfport;;;;30.404;-89.094;172;259
Lowestoft;;;لوئستافت|Лоустофт;52.475;1.752;58;101
Krishnagiri;;;Кришнагири;12.519;78.214;77;125
Parys;;;Парис;-26.903;27.457;179;275
Agios Dimitrios;;;;37.933;23.733;65;109
Sopur;;;;34.287;74.472;77;125
Yalova;;;Gialova|Jalov|Jalova|يالوفا|Ялова;40.655;29.277;166;252
Winneba;;;Виннебе;5.351;-0.623;61;105
Szolnok;;;Солнок;47.181;20.198;73;117
Changtu;;;Чанту;42.779;124.095;34;73
Ban Ko Sire;;;;7.887;98.426;161;247
Växjö;;;فاكسيو|Векше;56.878;14.809;147;233
Huashan;;;;34.63;116.736;34;73
Ilidža;;;Ilide|Ilidja|Ilidza|Илиджа;43.831;18.307;9;25
Lüneburg;;;لونبورغ|Линебург;53.251;10.415;42;83
Tôlanaro;;;تولانارو|Толанаро;-25.032;46.983;105;159
El Pueblito;;;;20.54;-100.441;116;169
Flower Mound;;;فلاور|Флауер Маунд;33.015;-97.097;172;259
Stargard;;;ستارغارد زتسيسينسكي|Старгард;53.337;15.05;134;197
Cremona;;;Кремона;45.133;10.021;81;129
Rāyagada;;;;19.171;83.414;77;125
Serendah;;;;3.365;101.604;117;179
Anlu;;;;31.258;113.678;34;73
Guasave;;;Гуасаве;25.568;-108.469;116;175
Fernandópolis;;;;-20.284;-50.246;20;44
Yilan;;;;46.322;129.561;34;73
Zahirābād;;;;17.681;77.607;77;125
Sur;;صور;As Sur|SUH|Sour|Сур;22.567;59.529;128;191
Linjiang;;;;31.1;108.22;34;73
Carpi;;;Карпи;44.782;10.878;81;129
Khopoli;;;;18.786;73.346;77;125
San Francisco del Rincón;;;;21.019;-101.858;116;169
Centreville;;;Сентервил;38.84;-77.429;172;260
Grazhdanka;Гражданка;;;60.017;30.417;143;103
Ratangarh;;;;28.081;74.619;77;125
Lafayette;;;لافاييت|Лафайет;40.417;-86.875;172;261
Moanda;;;مواندا|Моанда;-1.567;13.199;57;100
Thākurgaon;;;TKR|Thakurgaom|Thakurgaon|Тхакургаон;26.031;88.47;11;27
Hala;;;Halu|Khala|هالا|Хала;25.815;68.422;133;196
Mārkāpur;;;;15.735;79.268;77;125
Passaic;;;Пассаик;40.857;-74.128;172;260
Billstedt;;;Билштет;53.55;10.133;42;83
Guiping;;;;23.395;110.074;34;73
Gemlik;;;Cius|Kios|Гемлик;40.431;29.16;166;252
Campo Belo;;;;-23.628;-46.668;20;44
Tenri;;;تيرني|Тенри;34.583;135.833;84;132
Riverview;;;Ривервью;27.866;-82.326;172;260
Kalamassery;;;;10.061;76.326;77;125
Sougueur;;;Nadhora|Nador;35.186;1.496;46;87
Redlands;;;ريدلاندس|Редландс;34.056;-117.183;172;265
Orita-Eruwa;;;Orita Eruwa;7.556;3.441;122;185
Zográfos;;;;37.976;23.769;65;109
Missoula;;;ميسولا|Миссоула;46.872;-113.994;172;266
Rancho Cordova;;;رانتشو كوردوفا|Ранчо Кордова;38.589;-121.303;172;265
Farshūţ;;فرشوط;Farshut|Farshuut;26.055;32.163;49;90
Celle;;;سله|Целле;52.623;10.08;42;83
Prymorskyi;;;Приморський;47.071;37.5;170;256
Bolpur;;;;23.663;87.697;77;125
Panjim;;;Панаджи;15.496;73.826;77;125
Rānāghāt;;;;23.176;88.567;77;125
Pacajus;;;;-4.173;-38.461;20;39
Horizonte;;;;-4.098;-38.486;20;39
Tanabe;;;تانابا|Танабе;33.733;135.367;84;132
Doba;;;دوبا|Доба;8.664;16.853;159;245
Hongwŏn;;;;40.025;127.956;89;137
Aubervilliers;;;أوبارفيلييه|Обервилье;48.917;2.383;56;99
Wilmington;;;ويلمنغتون|Вилмингтон;39.746;-75.547;172;260
Al Ghanāyim;;الغنايم;Al Ghana'im Qibli|Al Ghanayim|Al Ghanayim ash Sharqiyah;26.875;31.33;49;90
Kuandian;;;;40.729;124.785;34;73
Gwadar;;;GWD|Gvadar|Gvadaras|جوادر|Гвадар;25.122;62.325;133;196
Musashimurayama;;;موساشيموراياما|Мусашимураяма;35.742;139.426;84;132
Shenzhen City Centre;;;;22.536;114.077;34;73
Vila Nova de Gaia;;;Вила-Нова-де-Гайя;41.124;-8.612;137;201
Aïn Temouchent;;عين تموشنت;Aebura|Ain Temonchent|Ain Temoucheni|Эйн-Темушент;35.297;-1.14;46;87
Uwajima;;;يواجيما|Увадзима;33.224;132.56;84;132
Ejura;;;;7.386;-1.356;61;105
Poyang;;;Поянху;28.992;116.668;34;73
Yongfeng;;;;27.455;112.169;34;73
Lahraouyine;;;;33.541;-7.528;102;156
Kopeysk;Копейск;;;55.117;61.618;143;208
Eha Amufu;;;;6.659;7.76;122;185
Fatehābād;;;;29.515;75.456;77;125
Bāpatla;;;;15.904;80.467;77;125
Södertälje;;;سودرتاليا|Сьодертале;59.196;17.625;147;233
Gongchangling;;;;41.117;123.45;34;73
Beypore;;;;11.172;75.806;77;125
Bir el Ater;;بئر العاتر;;34.745;8.06;46;87
Jimo;;;;36.39;120.462;34;73
Malumfashi;;;;11.789;7.621;122;185
Cổ Đô;;;;21.28;105.364;176;247
Janaúba;;;;-15.803;-43.309;20;44
Koppal;;;Коппал;15.345;76.155;77;125
Buenavista;;;;8.977;125.409;132;195
Al Qanāyāt;;القنايات;Al Qanayat|El-Qanayat;30.619;31.462;49;90
Pala;;;PLF|Palla|بالا|Пала;9.365;14.907;159;245
Tongyeong;;;;34.85;128.428;90;138
Badvel;;;;14.745;79.063;77;125
Antanifotsy;;;;-19.65;47.317;105;159
Dialakorodji;;;Dialakoroji;12.704;-7.965;107;161
Sherwood Park;;;شيروود بارك|Шервуд Парк;53.517;-113.319;26;57
Dādri;;;;28.553;77.554;77;125
Kurortnyy;;;;60.166;29.908;143;103
Chingford;;;;51.63;0.001;58;101
Samar;;;Самар;48.629;35.259;170;256
Thenkasi;;;;8.96;77.315;77;125
New Braunfels;;;نيو براونفيلز|Нью-Браунфелс;29.703;-98.124;172;259
Pabianice;;;Пабьянице;51.664;19.355;134;197
Altamura;;;Алтамура;40.827;16.55;81;129
Berekum;;;;7.453;-2.584;61;105
Suratgarh;;;Суратгарх;29.322;73.9;77;125
Santa María Chimalhuacán;;;;19.422;-98.95;116;169
Mariano;;;;8.833;125.117;132;195
Brumado;;;Брумаду;-14.204;-41.665;20;41
Auraiya;;;Аурайя;26.465;79.509;77;125
Lamezia Terme;;;;38.963;16.309;81;129
Vol’sk;Вольск;;;52.042;47.383;143;212
Nungua;;;;5.601;-0.077;61;105
Bailundo;;;Байлунду;-9.575;15.994;4;4
Halmstad;;;هالمستاد|Халмстад;56.674;12.857;147;233
Cherry Hill;;;;39.935;-75.031;172;260
Mykytivskyi;;;;48.314;38.004;170;256
Baiquan;;;;47.607;126.082;34;73
Beloretsk;Белорецк;;بيلوريتسك;53.962;58.4;143;208
Palani;;;Палани;10.45;77.521;77;125
Benidorm;;;بنيدورم|Бенидорм;38.538;-0.131;52;93
Contramaestre;;;;20.299;-76.245;37;78
Nabeul;;نابل;Nabel|Naboel|Набел;36.456;10.738;165;251
Ishimbay;Ишимбай;;;53.448;56.039;143;208
Alamata;;;;12.416;39.56;53;96
Capanema;;;;-1.196;-47.181;20;38
Pagar Alam;;;PXA|Pageralam;-4.025;103.247;74;118
Grande Prairie;;;غراند براري|Гранд Прери;55.167;-118.803;26;57
Linares;;;Линарес;24.858;-99.568;116;171
Bayramaly;Байрамали;;Bahram Ali|Bairam Ali|Bajramali|Bayram-Ali;37.619;62.167;164;250
Jiangyan;;;;32.506;120.143;34;73
Maidenhead;;;Мейденхед;51.523;-0.72;58;101
Shiguai;;;;40.706;110.286;34;73
Faro;;;فارو|Фару;37.019;-7.927;137;201
Maebaru-chūō;;;;33.559;130.201;84;132
Eniwa;;;;42.894;141.576;84;132
Flagstaff;;;فلاغستاف|Флагстафф;35.198;-111.651;172;264
Rittō;;;;35.027;136.0;84;132
Chivacoa;;;;10.16;-68.895;175;273
Farroupilha;;;;-29.225;-51.348;20;44
Anan;;;أنان|Анан;33.917;134.65;84;132
Martil;;;Rio Martin|Rio Martine;35.617;-5.275;102;156
Danao;;;;10.521;124.027;132;195
Gniezno;;;Гнезно;52.535;17.583;134;197
Alphen aan den Rijn;;;;52.129;4.655;124;187
Kadirli;;;Gars|Gars Bazar|Gars Pʻazar;37.374;36.096;166;252
Goya;;;جويا|Гойя;-29.14;-59.263;5;6
Châu Đốc;;;;10.7;105.117;176;122
Phaya Thai;;;;13.78;100.543;161;247
Dārāb;;;City of Darius|Darab|Darab-e Do|داراب;28.752;54.541;79;127
Şirvan;Ширван;;Ali Bairamly|Ali Bayramli|Ali-Bairamli|سروان;39.938;48.929;8;24
Schweizer-Reneke;;;;-27.189;25.329;179;275
Adler;Адлер;;;43.429;39.924;143;103
Dimbokro;;;ديمبوكرو|Димбокро;6.647;-4.705;31;69
Confederation;;;;52.139;-106.704;26;60
Fuyang;;;Фуянь;30.053;119.952;34;73
Faranah;;;FAA;10.04;-10.743;63;107
Haining;;;;30.536;120.686;34;73
Doğubayazıt;;;Baiazid|Bajaset|Bajasid|Догубаязит;39.547;44.084;166;252
Alcalá de Guadaira;;;Алькала-де-Гвадаира;37.338;-5.84;52;93
Shankou;;;;21.6;109.717;34;73
Chapayevsk;Чапаевск;;تشاباييفسك;52.977;49.709;143;210
Stafford;;;Стаффорд;52.805;-2.116;58;101
Mauban;;;;14.191;121.731;132;195
Tsurugashima;;;;35.96;139.403;84;132
Nallūr;;;;11.1;77.391;77;125
Taungdwingyi;;;;20.006;95.545;108;162
Inaruwa;;;;26.607;87.148;126;189
Indang;;;;14.195;120.877;132;195
Muncie;;;مونسي|Манси;40.193;-85.386;172;261
Mineiros;;;;-17.569;-52.551;20;44
Pan’an;;;;34.755;105.112;34;73
Cahama;;;Каама;-16.286;14.31;4;4
Bamberg;;;بامبرغ|Бамберг;49.899;10.901;42;83
Khāliş;;خالص;Al Khalis|Al'-Khalisa|Diltawah|Аль-Халиса;33.808;44.533;78;126
Ayvalık;;;Aivali|Ajvalyk|Ayvalik|Айвалык;39.319;26.693;166;252
Uxbridge;;;Ъксбридж;51.549;-0.482;58;101
Baikonur;Байконур;;Байқониур|Байқоңыр|Ленинск|BXY|Baikonour|Bajkonur|Baykonur|Bayqomir|بايكونور;45.617;63.317;92;146
Dainava (Kaunas);;;;54.915;23.968;98;152
Rabwah;;;Chenab Nagar;31.755;72.914;133;196
Fordon;;;;53.148;18.17;134;197
Vikindu;;;;-7.007;39.298;169;255
Mira Mesa;;;;32.916;-117.144;172;265
Woodland Hills;;;;34.168;-118.606;172;265
Linh Đàm;;;;20.964;105.831;176;247
Raha;;;Raba;-4.838;122.721;74;119
Duyên Hải;;;;9.635;106.492;176;122
Weston;;;وستون|Вестон;26.1;-80.4;172;260
Imola;;;Имола;44.359;11.713;81;129
Aigáleo;;;;37.983;23.683;65;109
Izmayil;;;Измаил;45.351;28.838;170;256
Mengcheng Chengguanzhen;;;;33.266;116.566;34;73
San Joaquín;;;;10.261;-67.793;175;273
Abhar;;;Abkhar|ابهر|Абхар;36.147;49.218;79;127
Xinhe;;;;36.925;119.593;34;73
Moquegua;;;موكيجوا|Мокегуа;-17.197;-70.936;130;193
Shima;;;;28.988;105.924;34;73
Güira de Melena;;;;22.797;-82.507;37;78
Chamrajnagar;;;;11.923;76.939;77;125
Mertoyudan;;;Mertajoedan|Mertojoedan|Mertojudan;-7.52;110.226;74;118
Votuporanga;;;;-20.423;-49.973;20;44
Consolación del Sur;;;;22.505;-83.513;37;78
Mīthepur;;;;28.497;77.319;77;125
Vaasa;;;فآسا|Вааса;63.096;21.616;54;97
Segamat;;;;2.515;102.816;117;179
Rājbirāj;;;;26.54;86.748;126;189
Ciro;;;;7.833;38.233;53;96
Vidradnyi;;;;50.432;30.422;170;256
Mérignac;;;;44.842;-0.645;56;99
Bondowoso;;;Bandawasa|Bandowoso|Bondawasa;-7.913;113.821;74;118
Satpayev;Сатпаев;;Никольский|Сатпаеў|Сәтбаев|Nikol'skij|Nikol'skiy|Nikol’skiy|Satbaev|Satbayev|Satpaeu;47.904;67.541;92;144
Santa Cruz de Mara;;;;10.793;-71.685;175;273
Māngrol;;;;21.123;70.115;77;125
Kahror Pakka;;;Kahror|Kehror Pakka Town;29.624;71.914;133;196
Kaura Namoda;;;;12.594;6.586;122;185
Basavakalyan;;;Басавакальян;17.874;76.95;77;125
Planeta Rica;;;Планета-Рики;8.412;-75.585;35;76
Āsosa;;;Асоса;10.067;34.533;53;96
Las Piedras;;;Лас Пиедрас;-34.73;-56.219;173;270
Kladno;;;كلادنو|Кладно;50.147;14.103;41;82
Pul Pehlad;;;;28.499;77.291;77;125
Tacarigua;;;;10.086;-67.92;175;273
Abū ‘Arīsh;;;Abi ʻArish|Abu ʻArish|Abu al ʻArish;16.969;42.833;145;231
Bairro Parque Nossa Senhora do Carmo;;;;-23.406;-46.316;20;44
Khāsh;;;Kavash|Khash|Kwash|خاش|Хаш;28.221;61.216;79;127
Fengping;;;;24.397;98.518;34;73
Brossard;;;بروسار|Броссар;45.45;-73.466;26;56
Chāībāsa;;;;22.55;85.802;77;125
Dougnane;;;Douniane;14.959;-16.87;152;238
Tournai;;;تورناي|Турне;50.607;3.389;12;28
Yokota;;;;35.75;139.383;84;132
Linares;;;Линарес;-35.847;-71.593;32;70
Rhondda;;;رونتا|Ронда;51.659;-3.449;58;101
Karonga;;;Каронга;-9.933;33.933;115;168
Frederick;;;فريدريك|Фредерик;39.414;-77.411;172;260
Fuefuki;;;;35.635;138.639;84;132
Frontera;;;Вилла-Фронтера;26.928;-101.452;116;171
Minamiarupusu;;;;35.609;138.465;84;132
Villa Carlos Paz;;;فيلا كارلوس باز|Вилья-Карлос-Пас;-31.418;-64.49;5;6
Pasco;;;باسكو|Паско;46.24;-119.101;172;265
Mobārakeh;;;Mobarakeh|Mubarakeh;32.346;51.502;79;127
Thanlyin;;;;16.769;96.245;108;162
Dobrich;;;دوبريتش|Добрич;43.565;27.831;14;30
Chengxian Chengguanzhen;;;;33.748;105.733;34;73
Pittsburg;;;بيتسبورج|Питтсбург;38.028;-121.885;172;265
Luquembo;;;;-10.739;17.718;4;4
Núi Thành;;;;15.432;108.659;176;122
Sayyān;;سيان;Saiyan|Sayyan|Seijan;15.172;44.324;178;274
Tripunittura;;;;9.943;76.333;77;125
Alenquer;;;;-1.942;-54.738;20;40
Bongabon;;;;15.632;121.145;132;195
Gujar Khan;;;Gudzar Khan|Gudzhar Khan|Гуджар Хан;33.254;73.304;133;196
Kungsholmen;;;;59.332;18.041;147;233
Xininglu;;;مايتاغ;44.34;84.904;34;74
Kot Malik Barkhurdar;;;Kot Malik;30.204;66.987;133;196
Chuhar Kana;;;Chuchar-kana Mandi|Chuhar Kand;31.75;73.8;133;196
Ridgewood;;;;40.7;-73.906;172;260
Palatine;;;بلاتين|Палатин;42.11;-88.034;172;259
Kampung Baru Balakong;;;Balakong|Kampong Baharu Balakong;3.029;101.747;117;179
Toyoake;;;;35.038;136.999;84;132
Bitola;;;بيتولا|Битола;41.032;21.336;106;160
Ambovombe;;;امبوفومبي|Амбовомбе;-25.178;46.087;105;159
Shājāpur;;;;23.426;76.278;77;125
Anseong;;;Ансон;37.011;127.27;90;138
Xuantan;;;;29.209;105.57;34;73
Jiehu;;;;35.543;118.455;34;73
Bargny;;;Bargny Gouddou|Bargny-Gouddau;14.697;-17.23;152;238
Ōdate;;;أوداته|Одате;40.272;140.558;84;132
Verdun;;;Верден;45.46;-73.571;26;56
Suwałki;;;Сувалки;54.112;22.931;134;197
Mettupalayam;;;;11.3;76.935;77;125
North Richland Hills;;;;32.834;-97.229;172;259
San Leonardo;;;;15.363;120.964;132;195
Valdefuentes;;;;40.494;-3.636;52;93
Union City;;;يونيون سيتي|Юнион Сити;40.78;-74.024;172;260
Kissimmee;;;كيسيمي|Киссимми;28.305;-81.417;172;260
Linjiang;;;Линьцзяне;41.807;126.908;34;73
Hunedoara;;;Хунедоара;45.75;22.9;141;206
Las Cumbres;;;;9.092;-79.539;129;192
San Carlo All'Arena;;;;40.865;14.263;81;129
Khlong Kum;;;;13.788;100.68;161;247
Sunām;;;;30.129;75.799;77;125
Tantou;;;;26.03;119.597;34;73
Bhawānipatna;;;;19.907;83.167;77;125
Sōja;;;;34.675;133.751;84;132
Mindelo;;;مندلو|Миндело;16.89;-24.98;38;79
Ostend;;;اوستنده|Остенде;51.216;2.927;12;28
Nganjuk;;;Ngandjoek|Ngandjuk;-7.605;111.903;74;118
Sint-Niklaas;;;Синт-Никлас;51.165;4.144;12;28
Chicoutimi;;;Шикутими;48.42;-71.064;26;56
Calauag;;;;13.957;122.288;132;195
Xiaoshi;;;;41.297;124.121;34;73
Ziauddin Pur;;;;28.709;77.277;77;125
Boconó;;;;9.254;-70.251;175;273
Magalang;;;;15.215;120.66;132;195
Ihnāsyā al Madīnah;;;Heracleopolis Magna|Herakleouspolis Megale|Ihnasiyat al Madinah;29.09;30.943;49;90
Jamkhandi;;;;16.505;75.291;77;125
Bogale;;;Богале;16.294;95.397;108;162
Güines;;;Гуинес;22.838;-82.027;37;78
Royal Tunbridge Wells;;;;51.133;0.263;58;101
Walnut Creek;;;والنوت كريك|Волнат Крик;37.906;-122.065;172;265
Ad Dilinjāt;;الدلنجات;Ad Dilinjat|Delingat|Ed Delengat;30.828;30.536;49;90
Darnytskyi Masyv;;;Дарницький масив;50.443;30.628;170;256
Koson;Касан;;Косон|Kasan|Kassan;39.038;65.585;174;271
Cantaura;;;;9.306;-64.358;175;273
Granada;;;Гренада;3.546;-73.707;35;76
Inongo;;;إينونجو|Инонго;-1.927;18.288;27;65
Hoorn;;;هورن|Хорн;52.642;5.06;124;187
Basmat;;;;19.329;77.157;77;125
Libon;;;;13.3;123.439;132;195
Assen;;;آسن|Ассен;52.997;6.562;124;187
Chulucanas;;;Чулуканаса;-5.093;-80.162;130;193
Tuymazy;Туймазы;;;54.606;53.712;143;208
Taj Pul;;;;28.495;77.306;77;125
Enugu-Ukwu;;;Enugu|Enugwu-Ukwu;6.171;7.005;122;185
Cordova;;;;35.156;-89.776;172;259
Moriya;;;موريا|Мория;35.933;140.0;84;132
Itō;;;إتو|Ито;34.967;139.083;84;132
Yachimata;;;ياتشيماتا|Ячимата;35.65;140.317;84;132
Venâncio Aires;;;;-29.606;-52.192;20;44
Ponferrada;;;بونفيرادا|Понферрада;42.547;-6.596;52;93
Jinjiang;;;;19.729;110.009;34;73
Lupon;;;;6.898;126.01;132;195
Gion;;;;34.433;132.467;84;132
Idah;;;;7.113;6.739;122;185
Yunmen;;;;30.083;106.324;34;73
Lys’va;Лысьва;;;58.107;57.811;143;208
Knysna;;;كنيسنا|Книсна;-34.036;23.047;179;275
Wushan;;;;34.721;104.886;34;73
Kayamkulam;;;;9.182;76.501;77;125
Mount Vernon;;;ماونت فيرنون|Маунт Вернон;40.913;-73.837;172;260
Darya Khan;;;Darva Khan|Darya Khan Daggar|دريا خان;31.784;71.102;133;196
Dharmapuri;;;Дхармапури;12.128;78.158;77;125
Heishan;;;;41.689;122.113;34;73
Conroe;;;كونروي|Конро;30.312;-95.456;172;259
Borisoglebsk;Борисоглебск;;بوريسوغليبسك;51.369;42.098;143;103
Obonoma;;;Abonnema|Obonema;4.711;6.791;122;185
Dothan;;;دوثان|Дотан;31.223;-85.39;172;259
Sosnovyy Bor;Сосновый Бор;;;59.9;29.086;143;103
Feodosiya;Феодосия;;;45.032;35.382;170;257
Porto Nacional;;;;-10.708;-48.417;20;43
Aschaffenburg;;;أشافنبورغ|Ашаффенбург;49.977;9.152;42;83
Bouïra;;البويرة;Bouira|Buira|QBZ|Буира;36.375;3.902;46;87
Chinchiná;;;Чинчины;4.982;-75.604;35;76
Budapest XVI. kerület;;;;47.515;19.17;73;117
Tsuruga;;;تسوروغا|Тсуруга;35.653;136.063;84;132
Hämeenlinna;;;هامينلينا|Хямеэнлинна;60.996;24.464;54;97
Northridge;;;;34.228;-118.537;172;265
Waterloo;;;واترلو|Ватерло;42.493;-92.343;172;259
Tanauan;;;;14.086;121.15;132;195
Pengcheng;;;;36.431;114.17;34;73
Wenjiang;;;;28.388;104.563;34;73
Al Balyanā;;البلينا;Al Balyana|Balyana|El Balyana;26.236;32.004;49;90
Rivas-Vaciamadrid;;;Васиамадрид;40.326;-3.511;52;93
Sheki;Шеки;;Nucha|Nukha|Nuxa|شكي;41.192;47.171;8;24
Nakivale Refugee Camp;;;;-0.741;30.996;171;258
Maple Grove;;;مابل جروف|Мэйпл Гроув;45.072;-93.456;172;259
Baranoa;;;;10.794;-74.916;35;76
Shima;;;Шима;24.446;117.812;34;73
Aparri;;;;18.357;121.641;132;195
Bīsalpur;;;Бисалпур;28.293;79.805;77;125
Peruíbe;;;Перуиби;-24.32;-46.998;20;44
Mingguang;;;;32.78;117.964;34;73
Ninghai;;;;29.289;121.425;34;73
Framingham;;;فرامينغهام|Фрамингхам;42.279;-71.416;172;260
San Isidro;;;;-12.097;-77.043;130;193
Sabae;;;;35.946;136.185;84;132
Oriximiná;;;;-1.766;-55.866;20;40
Al Faḩāḩīl;;الفحاحيل;Al Fahahil|Al Fuhaihil|Al Fuhayhil;29.082;48.13;91;139
Saldanha;;;Салдана;-33.012;17.944;179;275
Adrar;;أدرار;AZR|Adraras|Адрар;27.874;-0.294;46;87
Issia;;;;6.492;-6.586;31;69
Dolgoprudnyy;Долгопрудный;;;55.95;37.502;143;103
Formiga;;;Формига;-20.464;-45.426;20;44
Söke;;;Sjoke|So'ke|Sok|Соьке;37.748;27.406;166;252
Altagracia de Orituco;;;;9.86;-66.381;175;273
Nghĩa Lộ;;;;21.6;104.517;176;122
Attili;;;;16.7;81.6;77;125
Wimbledon;;;ويمبلدون|Вимблдон;51.422;-0.208;58;101
Ina;;;إنا|Ина;35.828;137.954;84;132
Redondo Beach;;;ريدوندو بيتش|Редондо Бич;33.849;-118.388;172;265
Corby;;;Корби;52.496;-0.689;58;101
Aïn Harrouda;;;Ain Harrouda|Ain el Harrouda;33.637;-7.45;102;156
Notre-Dame-de-Grâce;;;;45.477;-73.614;26;56
Langarūd;;;Langarood|Langarud|Langerud;37.195;50.153;79;127
Guiglo;;;;6.544;-7.494;31;69
Cadereyta Jiménez;;;;25.591;-100.001;116;171
Majadahonda;;;ماجاداهوندا|Махадаонда;40.474;-3.872;52;93
Bossier City;;;بوسير سيتي|Божер Сити;32.516;-93.732;172;259
Cumbum;;;;9.736;77.285;77;125
Morón;;;;10.487;-68.201;175;273
Neubrandenburg;;;Нойбранденбург;53.557;13.261;42;83
Artemisa;;;أرتيميسا|Артемиса;22.814;-82.758;37;78
Valle de Santiago;;;Валье-де-Сантьяго;20.391;-101.191;116;169
Stamford Hill;;;Стамфърд Хил;51.569;-0.073;58;101
Sanlúcar de Barrameda;;;شلوقة|Санлукар де Барамеда;36.778;-6.351;52;93
Bir el Djir;;;Arcole;35.72;-0.545;46;87
Bungoma;;;Бунгома;0.564;34.561;85;133
Macenta;;;MCA|Magenta|Масента;8.544;-9.471;63;107
Munnar;;;مونار|Муннар;10.088;77.062;77;125
Dorogomilovo;Дорогомилово;;;55.742;37.547;143;103
Balanbale;;;Balan-bale|Balan-balle|Balanbal;5.769;45.763;153;96
Panipat Taraf Makhdum Zadgan;;;;29.416;76.988;77;125
Cadereyta;;;;25.583;-99.983;116;171
Bourges;;;بورجيز|Бурж;47.083;2.4;56;99
Yorba Linda;;;يوربا ليندا|Йорба Линда;33.889;-117.813;172;265
Nābha;;;;30.376;76.153;77;125
Mustamäe;;;Мустамяэ;59.405;24.681;48;89
Ardeşen;;;Ardasen|Ardesen|Ardeshen|Ардешен;41.191;40.979;166;252
Chaihe;;;;44.76;129.678;34;73
Budyonnovsk;Будённовск;;;44.784;44.166;143;103
Bihāt;;;;25.425;86.021;77;125
Minggang;;;;32.459;114.049;34;73
Tangzhai;;;;34.433;116.591;34;73
Xunyang;;;;32.824;109.365;34;73
Barberton;;;;-25.788;31.053;179;275
Samāstipur;;;;25.862;85.78;77;125
Calbayog City;;;Калбейог Сити;12.067;124.596;132;195
Belogorsk;Белогорск;;بيلوغورسك;50.912;128.512;143;223
Hashima;;;هاشيما|Хасима;35.329;136.681;84;132
Kāranja;;;Каранджа;20.483;77.489;77;125
Stróvolos;;;Строволос;35.149;33.334;40;81
Campiña;;;;38.219;-2.981;52;93
Yanghe;;;;38.279;106.248;34;73
Gode;;;;5.951;43.552;53;96
Concepción del Uruguay;;;كونسبسيون ديل أوروغواي|Консепсьон-дель-Уругвай;-32.485;-58.232;5;6
San Mateo Atenco;;;;19.268;-99.532;116;169
Angat;;;;14.928;121.03;132;195
Woodbury;;;وودبوري|Вудбюри;44.924;-92.959;172;259
San Fernando;;;;-8.398;-74.538;130;193
Tanjung Selor;;;TJS|Tandjoeng Seilor|Tandjoengseloe;2.837;117.365;74;119
Conceição do Coité;;;;-11.564;-39.283;20;41
Dongfeng;;;;42.674;125.529;34;73
Roman;;;رومان|Роман;46.921;26.926;141;206
Sītāmarhi;;;;26.594;85.491;77;125
Bârlad;;;برله|Бърлад;46.232;27.669;141;206
Blagoevgrad;;;بلاغويفغراد|Благоевград;42.015;23.098;14;30
Deva;;;دوا|Дева;45.883;22.9;141;206
Kamuli;;;;0.947;33.12;171;258
Xoʻjayli;Ходжейли;;Xo‘jayli Shahri|Gorod Khodzheyli|Khodzheili|Khodzhejli|Khodzheyli|Khojeili|Khujayli;42.409;59.445;174;271
Rājsamand;;;;25.071;73.88;77;125
Huamak;;;;13.758;100.647;161;247
Kaga;;;;36.3;136.333;84;132
Tamano;;;تامانو|Тамано;34.517;133.946;84;132
Quillota;;;Кильота;-32.883;-71.249;32;70
Eau Claire;;;أو كلير|Оу Клер;44.811;-91.498;172;259
Jiang’an;;;;28.733;105.068;34;73
Kesklinn;;;Кесклинн;59.435;24.757;48;89
Saraburi;;;سارابوري|Сарабури;14.533;100.917;161;247
Ishim;Ишим;;إيشيم;56.113;69.487;143;208
Zhenlai;;;;45.85;123.198;34;73
Velsen-Zuid;;;;52.46;4.65;124;187
Waldorf;;;Валдоф;38.625;-76.939;172;260
Dessau;;;دسائو|Дессау;51.839;12.246;42;83
Malkāpur;;;;20.886;76.199;77;125
La Carlota;;;لا كارلوتا|Ла-Карлота;10.424;122.921;132;195
Santo Domingo Tehuantepec;;;Санто-Доминго-Теуантепек;16.325;-95.241;116;169
Shuangfengqiao;;;;29.719;106.627;34;73
Forest Hills;;;;40.716;-73.85;172;260
Apac;;;;1.976;32.539;171;258
Dāmghān;;;Damghan|دامغان;36.168;54.343;79;127
Mococa;;;;-21.468;-47.005;20;44
Hwadae;;;;40.838;129.497;89;137
Songjianghe;;;;42.186;127.479;34;73
Ede;;;Эде;52.033;5.658;124;187
Davis;;;دافيس|Дейвис;38.545;-121.741;172;265
Subic;;;;14.879;120.232;132;195
Şırnak;;;Shirnak|Sirnak|Ширнак;37.514;42.454;166;252
Tsushima;;;Цусима;35.167;136.717;84;132
Yan Besar;;;Yan|Yen;5.799;100.373;117;179
Pālang;;;;23.218;90.351;11;27
Modāsa;;;;23.463;73.299;77;125
Glen Burnie;;;Глэн Бюрни;39.163;-76.625;172;260
Arenella;;;;40.857;14.223;81;129
Banepā;;;Банепа;27.633;85.522;126;189
Agbor;;;Afbor|Agbor-BoIIboji|Агбор;6.254;6.194;122;185
Camarillo;;;كاماريلو|Камарило;34.216;-119.038;172;265
Jaisalmer;;;Джайсалмер;26.918;70.904;77;125
Xaçmaz;Хачмаз;;Chatschmas|Hacimaz|Hacmaz|خاشماز;41.464;48.806;8;24
Luorong;;;;24.406;109.609;34;73
Tomé-Açu;;;;-2.419;-48.152;20;38
Kovel;;;Ковель;51.215;24.701;170;256
Victoria;;;فيكتوريا|Виктория;28.805;-97.004;172;259
Trapani;;;Трапани;38.018;12.536;81;129
Paignton;;;Пейнтон;50.436;-3.568;58;101
Rosales;;;;15.894;120.633;132;195
Lüeyang Chengguanzhen;;;;33.332;106.155;34;73
Tejen;Теджен;;Tedjen|Tedzen|Tedzhen|Tejend;37.383;60.505;164;250
Gaithersburg;;;غايثرسبيرغ|Гейзэрсбург;39.143;-77.201;172;260
Babati;;;بابتي|Бабати;-4.217;35.75;169;255
Shorkot;;;Shorko;31.91;70.878;133;196
Wenling;;;;28.375;121.384;34;73
Chaguanas;;;تشاغوانياس|Чагуанас;10.517;-61.417;167;253
Buldāna;;;;20.529;76.185;77;125
Montemorelos;;;;25.189;-99.829;116;171
Omīdīyeh;;;Omidiyeh|Omidiyeh Sherkat-e Naft|Sherkat-e Naft;30.763;49.702;79;127
Liepāja;;;ليبايا|Лиепая;56.505;21.011;100;154
Huajing;;;;31.122;121.449;34;73
Dhenkānāl;;;;20.657;85.597;77;125
Ezza-Ohu;;;;6.441;8.084;122;185
Ixtapa-Zihuatanejo;;;Сиуатанехо;17.643;-101.552;116;169
Rossendale;;;;53.685;-2.277;58;101
Fuqing;;;Фуцинь;25.729;119.375;34;73
Urun-Islāmpur;;;;17.05;74.267;77;125
Caohe;;;;30.23;115.433;34;73
Eskilstuna;;;إسكيلستونا|Эскильстуна;59.367;16.508;147;233
Jacksonville;;;جاكسونفيل|Джексонвилл;34.754;-77.43;172;260
Kiyosu;;;كيوسو|Киёсу;35.217;136.833;84;132
Kostyantynivka;;;Константиновка;48.527;37.706;170;256
Gaoliu;;;;36.8;118.5;34;73
Gopālganj;;;;26.467;84.44;77;125
City of Isabela;;;Изабела;6.704;121.971;132;195
Bongaigaon;;;;26.477;90.558;77;125
Xinzhou;;;;19.714;109.311;34;73
Zadar;;;زادار|Задар;44.116;15.225;71;115
Sangamner;;;Сангамнер;19.568;74.212;77;125
San Luis;;;;20.188;-75.85;37;78
Caicara del Orinoco;;;;7.635;-66.168;175;273
Pingzhuang;;;;42.037;119.289;34;73
South San Francisco;;;سووث سان فرانسيسكو|Саут Сан Франциско;37.655;-122.408;172;265
Sousa;;;;-6.759;-38.228;20;39
Kstovo;Кстово;;كستوفو;56.148;44.199;143;103
Shiojiri;;;شيوجيري|Сиодзири;36.1;137.967;84;132
Lippstadt;;;ليبشتات|Липпштадт;51.674;8.345;42;83
Oum el Bouaghi;;أم البواقي;Canrobert|Oum-el-Bouachi|Умм-эль-Бувайи;35.875;7.114;46;87
Tomaszów Mazowiecki;;;Томашов Мазовецки;51.531;20.009;134;197
Tianliu;;;;37.0;118.783;34;73
Minchinabad;;;Manchinabad|Minchianabad;30.164;73.569;133;196
Lushar;;;;36.484;101.563;34;73
Ödemiş;;;Eudemish|Hypaepa|OEdemis;38.228;27.97;166;252
Köpenick;;;Кёпеник;52.446;13.575;42;83
Wanggou;;;;34.671;116.492;34;73
Fengkou;;;;30.083;113.333;34;73
Néa Ionía;;;;38.036;23.757;65;109
Iranduba;;;;-3.285;-60.186;20;42
Hāveri;;;;14.794;75.404;77;125
Dolores Hidalgo;;;Долорес-Идальго;21.156;-100.933;116;169
Shajing Town;;;;22.738;113.808;34;73
Kenner;;;كينير|Кеннер;29.994;-90.242;172;259
Melati;;;Mlati;-7.733;110.367;74;118
Santa Cruz Xoxocotlán;;;;17.03;-96.735;116;169
Aalen;;;آلن|Аален;48.838;10.093;42;83
Washington;;;Вашингтон;54.9;-1.517;58;101
Jackson Heights;;;جاكسون هايتس|Джексон-Хайтс;40.756;-73.885;172;260
Saint-Nazaire;;;سن نزر|Сен-Назер;47.275;-2.218;56;99
Fukutsu;;;;33.783;130.491;84;132
Przemyśl;;;Перемышль;49.785;22.767;134;197
Estepona;;;إستيبونا|Естепона;36.428;-5.146;52;93
Nunukan;;;NNX|Noenoekan|Nunukan Barat;4.138;117.651;74;119
Mannargudi;;;;10.666;79.451;77;125
Dinslaken;;;دينسلاكن|Динслакен;51.562;6.743;42;83
Nizhyn;;;Нежын;51.048;31.888;170;256
Rockville;;;روكفيل|Роквилл;39.084;-77.153;172;260
Liuhe;;;Люхэ;42.285;125.745;34;73
Jackson;;;جاكسون|Джаксън;35.615;-88.814;172;259
Embu-Guaçu;;;;-23.832;-46.811;20;44
Târgovişte;;;تارغوفيشتي|Тырговиште;44.925;25.457;141;206
Lincoln Park;;;;41.922;-87.648;172;259
Kashima-shi;;;;35.965;140.645;84;132
Abū al Maţāmīr;;;Abu ʻelwet-Matamir|Abu al Matamir|Abu el Matamir;30.91;30.174;49;90
Yuba City;;;يوبا سيتي|Юба Сити;39.14;-121.617;172;265
Hanyin Chengguanzhen;;;;32.891;108.505;34;73
Tataouine;;تطاوين;Foum Tatahouine|Foum Tataouine|Fum Tatawin|Татауин;32.93;10.452;165;251
Jhālāwār;;;;24.596;76.165;77;125
Solna;;;Сольна;59.36;18.001;147;233
Aleksin;Алексин;;أليكسين;54.505;37.067;143;103
Portland;;;بورتلاند|Портланд;43.657;-70.259;172;260
Sidi Aïssa;;;Sid Aissa|Sidi Aissa|Sidi-Aissa|Сиди-Аисса;35.885;3.772;46;87
Palo Alto;;;بالو ألتو|Пало Алто;37.442;-122.143;172;265
Saiki;;;Саики;32.95;131.9;84;132
Wacheng Neighborhood;;;;33.783;114.517;34;73
Seinäjoki;;;سينايوكي|Сейняйоки;62.794;22.828;54;97
Tarn Taran;;;;31.452;74.928;77;125
General Pico;;;جينرال بيكو|Генерал Пико;-35.659;-63.758;5;8
Neuwied;;;نويفيد|Нойвид;50.434;7.471;42;83
Ferrol;;;;43.485;-8.233;52;93
Casas Adobes;;;كاساس أدوبز|Касас Адобес;32.323;-110.995;172;264
Bajos de Haina;;;;18.415;-70.033;45;86
Point Cook;;;;-37.915;144.751;7;22
Marysville;;;ماريسفيلي|Мерисвил;48.052;-122.177;172;265
Duoba;;;;36.658;101.534;34;73
Siddipet;;;;18.105;78.849;77;125
Unna;;;اونا|Унна;51.538;7.69;42;83
Shaozhuang;;;;36.747;118.317;34;73
Dambulla;;;Дамбулла;7.86;80.652;95;149
Trang;;;Транг;7.556;99.611;161;247
Baní;;;باني|Бан;18.28;-70.332;45;86
Sayhāt;;سيهات;As Saihat|As Sayhat|Saihat;26.483;50.048;145;231
Tēpī;;;;7.2;35.45;53;96
Parnas;Парнас;;;60.07;30.349;143;103
Bakıxanov;;;Bakichanof|Bakichanov|Bakihanov|باكيسنوف|Бакиханов;40.419;49.967;8;24
Chiyoda;;;;35.684;139.751;84;132
Karlskrona;;;كارلسكرونا|Карлскруна;56.162;15.587;147;233
Dinalupihan;;;;14.878;120.452;132;195
Bellampalli;;;;19.056;79.493;77;125
Focșani;;;فوكساني|Фокшани;45.7;27.183;141;206
South Jordan;;;جوردن الجنوبية|Саут-Джордан;40.562;-111.93;172;266
Santa Cruz;;;Санта-Крус;15.765;119.909;132;195
Tailai;;;;46.39;123.408;34;73
Lishi;;;;29.079;106.262;34;73
Quartu Sant'Elena;;;;39.229;9.25;81;129
La Mohammedia;;;Al Muhammadiyah|Mohamedia;36.674;10.156;165;251
Jidd Ḩafş;;;Djidd Hafs|Jadd Hafs|Jid Hafs;26.219;50.548;15;31
Chengyang;;;;35.579;118.833;34;73
Aluche;;;;40.392;-3.757;52;93
Sanchazi;;;;42.082;126.6;34;73
Fort McMurray;;;فورت ماكموراي|Форт-МакМеррей;56.727;-111.381;26;57
Kurihara;;;;38.75;141.0;84;132
Daxu;;;;34.282;117.553;34;73
Oshkosh;;;أوشكوش|Ошкош;44.025;-88.543;172;259
Ramos Arizpe;;;Рамос-Ариспе;25.539;-100.947;116;171
Aflao;;;;6.12;1.19;61;105
Qaraqash;;;قاراقاش;37.272;79.734;34;74
Barbil;;;;22.102;85.378;77;125
Cabedelo;;;Кабеделу;-6.981;-34.834;20;39
Taihe;;;;30.099;106.049;34;73
Lençóis Paulista;;;;-22.599;-48.8;20;44
Koratla;;;;18.822;78.712;77;125
North Little Rock;;;نورث ليتل روك|Норт Литл Рок;34.77;-92.267;172;259
Lianyuan;;;;27.688;111.664;34;73
Goba;;;Гоба;7.017;39.983;53;96
Stalowa Wola;;;Сталова Вола;50.583;22.053;134;197
Mansehra;;;Mansekhra|Мансехра;34.33;73.197;133;196
Sokaraja;;;Soekaradja|Sukaradja;-7.458;109.288;74;118
Smila;;;Смила;49.233;31.884;170;256
Bayside;;;;40.768;-73.777;172;260
Bununka Kunda;;;;13.427;-16.685;62;106
Wuxi;;;;26.584;111.859;34;73
Vicálvaro;;;Викальваро;40.4;-3.6;52;93
Folkestone;;;فولكستون|Фолкстон;51.082;1.167;58;101
Qipan;;;;34.245;118.221;34;73
Plauen;;;بلاوين|Плауен;50.497;12.138;42;83
Napier;;;نابيير|Напье;-39.493;176.912;127;190
San Antonio del Táchira;;;;7.811;-72.444;175;273
Rishīkesh;;;Ришикеш;30.108;78.293;77;125
Kungur;Кунгур;;كونغور;57.414;56.972;143;208
Kituku;;;;-7.582;30.206;27;64
Castelldefels;;;;41.278;1.97;52;93
Goyerkāta;;;;26.7;89.026;77;125
Klintsy;Клинцы;;كلينتسي;52.76;32.239;143;103
Tōgane;;;توغانه|Тогане;35.55;140.367;84;132
Tangxiang;;;;29.702;105.724;34;73
Neryungri;Нерюнгри;;;56.658;124.725;143;223
Huinan;;;;42.623;126.261;34;73
Bayonne;;;Байонн;40.669;-74.114;172;260
Brixton;;;Брикстон;51.466;-0.107;58;101
Hounslow;;;هونسلو;51.468;-0.361;58;101
Besbes;;;Randon;36.702;7.847;46;87
Eagan;;;إيجان|Иган;44.804;-93.167;172;259
Beimeng;;;;36.604;119.496;34;73
Leninogorsk;Лениногорск;;لنينوغورسك;54.597;52.451;143;103
Cataguases;;;Катагуазис;-21.389;-42.697;20;44
Bergen op Zoom;;;بيرخن أوب زووم|Берген оп Зоом;51.495;4.292;124;187
Delray Beach;;;دلراي بيتش|Делрей-Бич;26.461;-80.073;172;260
Algueirão;;;;38.798;-9.344;137;201
Loures;;;;38.831;-9.168;137;201
Sosnovka;Сосновка;;;60.017;30.35;143;103
Rajin;;;راجين|Радзин;42.256;130.283;89;137
Granby;;;غرانبي|Гранби;45.4;-72.732;26;56
Marondera;;;مارونديرا;-18.185;31.552;181;277
Gama;;;;-8.568;13.476;4;4
Luoyang;;;Лоян;24.959;118.683;34;73
Mandamarri;;;;18.965;79.475;77;125
Jesus Maria;;;;-12.07;-77.045;130;193
Muling;;;;44.916;130.517;34;73
Viladecans;;;فيلاديكانس|Виладеканс;41.314;2.014;52;93
Castellammare di Stabia;;;;40.702;14.487;81;129
Cheria;;;;35.273;7.752;46;87
Kasungu;;;Касунгу;-13.033;33.483;115;168
Huanren;;;;41.265;125.367;34;73
Qionghu;;;;28.841;112.355;34;73
I‘zāz;;أعزاز;Aʻzaz|Aazaz|Azaz|Азаз;36.587;37.046;157;243
Thái Hòa;;;;18.92;104.974;176;122
Camucuio;;;;-14.114;13.241;4;4
Gamping Lor;;;;-7.796;110.326;74;118
Nikki;;;Никки;9.94;3.211;17;33
Tanjong Malim;;;Tanjung Malim;3.681;101.52;117;179
Oued Lill;;;Oued Ellil|Wadi al Layl;36.834;10.041;165;251
Beruniy;Беруни;;Беруний|Beruni|Berunij|Biruni|Biruniy|Shabbaz;41.691;60.752;174;271
Huanan;;;;46.236;130.546;34;73
Tissemsilt;;فيالار;Tissemsil|Vialar|Тиссемсилт;35.607;1.811;46;87
Wamena;;;WMX;-4.096;138.948;74;120
Gukovo;Гуково;;;48.051;39.93;143;103
Sagunto;;;Сагунто;39.683;-0.267;52;93
Morón;;;Морон;22.109;-78.627;37;78
Liberdade;;;الحرية|Либердаде;-23.563;-46.632;20;44
Puliyankudi;;;;9.175;77.398;77;125
Zamość;;;Замосць;50.723;23.252;134;197
Xiaolingwei;;;;32.032;118.854;34;73
Ambilobe;;;;-13.2;49.05;105;159
Johnson City;;;جونسون سيتي;36.313;-82.353;172;260
Kitamoto;;;;36.033;139.538;84;132
Gwa;;;;17.594;94.58;108;162
Ţurayf;;;Turaif|Turayf;31.672;38.663;145;231
Calapan;;;Калапан;13.412;121.18;132;195
Johor Jaya;;;Rou fu zai ye|Roufu zaiye|Taman Johor Jaya;1.539;103.809;117;179
Kherson;Херсон;;خرسون;46.637;32.615;170;256
Ganshui;;;;28.742;106.711;34;73
Dale City;;;Дейл Сити;38.637;-77.311;172;260
Namyang-nodongjagu;;;;42.954;129.857;89;137
Silvan;;;Farqin|Martyropolis|Miepherkeim|ميافارقين|Силван;38.137;41.008;166;252
Lesosibirsk;Лесосибирск;;لسوسيبيرسك;58.235;92.484;143;218
Cedar Park;;;سيدار بارك|Сидар Парк;30.505;-97.82;172;259
Jablah;;جبلة;Ceble|Djeble|Dschabla|Джабла;35.362;35.928;157;243
Waterfront Communities-The Island;;;;43.634;-79.377;26;56
Niitsu-honchō;;;;37.8;139.122;84;132
Lahat;;;PXA;-3.785;103.543;74;118
Tanabe;;;;34.822;135.766;84;132
Rotorua;;;روتوروا|Роторуа;-38.139;176.245;127;190
Duramē;;;;7.233;37.883;53;96
Itapetinga;;;;-15.249;-40.248;20;41
Yaoji;;;;34.067;117.817;34;73
Qiantang;;;;30.184;106.317;34;73
Vilanova i la Geltrú;;;;41.224;1.725;52;93
Mengyin;;;;35.707;117.926;34;73
Parkchester;;;;40.839;-73.86;172;260
Palín;;;;14.404;-90.697;66;110
Lichtenburg;;;Лихтенбурге;-26.152;26.16;179;275
Tatabánya;;;Татабанья;47.592;18.381;73;117
Atascocita;;;أتاسكوكيتا|Атаскосита;29.999;-95.177;172;259
Jietou;;;;25.427;98.653;34;73
Saint Cloud;;;;45.561;-94.162;172;259
Ellicott City;;;Элликот Сити;39.267;-76.798;172;260
Xiangcheng;;;;33.854;113.487;34;73
Palāsa;;;;18.773;84.41;77;125
Bayiji;;;;34.267;117.683;34;73
Finchley;;;;51.601;-0.195;58;101
Laguna Niguel;;;لاغونا نيغويل|Лагуна Нигел;33.523;-117.708;172;265
Polewali;;;;-3.432;119.344;74;119
Chegutu;;;;-18.13;30.141;181;277
Myŏngch’ŏn;;;;41.071;129.429;89;137
Saint Charles;;;Сент Чарлс;38.784;-90.481;172;259
Harlingen;;;هارلينغن|Харлинген;26.191;-97.696;172;259
Shangkou;;;;36.966;118.883;34;73
Polevskoy;Полевской;;;56.442;60.188;143;208
Pavia;;;Павия;45.192;9.159;81;129
Montenegro;;;Монтенегру;-29.689;-51.461;20;44
Maués;;;;-3.384;-57.719;20;42
Ligezhuang;;;;36.358;120.143;34;73
Mitoyo;;;;34.211;133.675;84;132
Gohāna;;;;29.138;76.702;77;125
Pulivendla;;;;14.421;78.225;77;125
Từ Sơn;;;;21.1;105.967;176;247
Wrexham;;;Рексъм;53.047;-2.991;58;101
Quwaysinā;;قويسنا;Kuesnah|Kuvejsina|Kuweisna|Кувейсина;30.565;31.158;49;90
Chengalpattu;;;;12.692;79.977;77;125
Dashitou;;;;43.307;128.511;34;73
Rovaniemi;;;روفانييمي|Рованиеми;66.499;25.689;54;97
San Ildefonso;;;;15.081;120.941;132;195
San Miguel;;;;15.142;120.976;132;195
Huanghua;;;;35.889;119.458;34;73
Kędzierzyn-Koźle;;;Кендзежин-Козле;50.35;18.226;134;197
Tulcea;;;تولتشيا|Тулча;45.179;28.805;141;206
Qingyang;;;;37.496;121.258;34;73
Wadgaon Kolhati;;;;19.843;75.236;77;125
Babu;;;Бабу;24.417;111.517;34;73
Souq Sebt Oulad Nemma;;;Es Sebt|Souk Sebt des Oulad Nemaa|Souk es Sebt;32.297;-6.703;102;156
Barreirinhas;;;;-2.756;-42.826;20;39
Chivilcoy;;;تشيفيلكوي|Чивилкой;-34.897;-60.019;5;5
Lādnūn;;;;27.653;74.4;77;125
Ioánnina;;;Янина;39.663;20.852;65;109
Wufeng;;;Уфэн;24.064;120.698;168;254
Fleetwood;;;;49.167;-122.8;26;55
Bom Jesus da Lapa;;;Бон-Жезус-да-Лапа;-13.255;-43.418;20;41
Nūrābād;;;Nurabad|نور آباد|Нурабад;34.073;47.972;79;127
Korba;;;Curubis|Kourba|Корба;36.579;10.859;165;251
Basirpur;;;;30.578;73.839;133;196
Piripiri;;;;-4.273;-41.777;20;39
Yebaishou;;;;41.398;119.641;34;73
Huaiyuan Chengguanzhen;;;;32.959;117.166;34;73
San Clemente;;;سان كليمينتي|Сан Клементе;33.427;-117.612;172;265
West Lynchburg;;;;37.403;-79.178;172;260
Iganga;;;Иганга;0.609;33.469;171;258
Al Manşūrah;;;Al Mansurah;25.268;51.532;139;204
Middletown;;;;40.394;-74.117;172;260
Burām;;;;10.858;25.159;146;232
Dār Kulayb;;;Dar Chulaib|Dar Kulaib|Dar Kulayb;26.069;50.504;15;31
Afgooye;;;Afgoi|Afgoje|Афгойе;2.138;45.121;153;239
Torremolinos;;;توريمولينوس|Торремолинос;36.62;-4.5;52;93
Sattahip;;;;12.666;100.902;161;247
Sokhumi;Сухум;;;43.007;40.989;59;103
Supaul;;;;26.115;86.595;77;125
Ellesmere Port Town;;;Елсмир Порт;53.279;-2.901;58;101
Narok;;;;-1.081;35.871;85;133
Fort Garry South;;;;49.792;-97.164;26;61
São Félix do Xingu;;;;-6.645;-51.995;20;38
Fīrūzābād;;;Firuzabad;28.845;52.572;79;127
Framingham Center;;;;42.297;-71.437;172;260
Xincheng;;;;33.633;115.183;34;73
Itapoã;;;;-15.749;-47.769;20;44
Colmar;;;كولمار|Колмар;48.081;7.356;56;99
Ārān Bīdgol;;;Aran|Aran Bidgol|Aran va Bidgol|آران;34.058;51.483;79;127
Głogów;;;Глогов;51.664;16.084;134;197
Tendō;;;Тендо;38.354;140.37;84;132
Torquay;;;Торквей;50.462;-3.525;58;101
Bāqershahr;;;Baqerabad|Baqerabad-e Baqerof|Baqershahr|باقر آباد باقراف;35.532;51.405;79;127
Bianzhuang;;;;34.849;118.045;34;73
Pankow;;;Панков;52.569;13.402;42;83
Aïn M’Lila;;;Ain M'Lila|Aine Mlila;36.037;6.572;46;87
Meleuz;Мелеуз;;ملئوز;52.965;55.933;143;208
Ban Khoan;;;Золотий Трикутник;20.35;100.09;93;147
Tultepec;;;;19.685;-99.128;116;169
Suyangshan;;;;34.393;117.756;34;73
Kumertau;Кумертау;;كومرتاو;52.765;55.788;143;208
Gangārāmpur;;;;25.401;88.53;77;125
Ramanathapuram;;;Раманатхапурам;9.372;78.831;77;125
Herten;;;هرتن|Хертен;51.596;7.144;42;83
Jagraon;;;;30.788;75.474;77;125
Schenectady;;;سكنيكتادي|Шинетади;42.814;-73.94;172;260
Perai;;;Prai;5.383;100.383;117;179
Urgut;Ургут;;Urgut Shahri|Gorod Urgut;39.419;67.261;174;271
Sinnar;;;سنار|Синнар;19.845;73.999;77;125
Hepingjie;;;;42.06;126.916;34;73
Salamá;;;;15.102;-90.319;66;110
Bairro Militar;;;;11.875;-15.616;67;111
Kopargaon;;;Копаргаон;19.882;74.476;77;125
Skhirate;;;Ac Ckhirat|Kasba Skira|Minaret de Skhirat;33.853;-7.032;102;156
Acaraú;;;Акарау;-2.886;-40.12;20;39
Nioko I;;;Nyoko;12.395;-1.439;13;29
Tulungagung;;;Toeloengagoeng|Toeloengoeng;-8.066;111.903;74;118
Liuxin;;;;34.369;117.115;34;73
Capelle aan den IJssel;;;كابيلا آن دن آيسل|Капелле-ан-ден-Эйссел;51.929;4.578;124;187
Gushikawa;;;;26.359;127.867;84;132
Ouricuri;;;;-7.883;-40.082;20;36
Caoqiao;;;;34.34;118.11;34;73
Manhiça;;;;-25.402;32.807;118;181
Alīpur Duār;;;;26.483;89.523;77;125
Belize City;;;مدينة بليز|Белиз Сити;17.5;-88.198;25;54
Lala Musa;;;Lalamusa;32.701;73.957;133;196
Slavyansk-na-Kubani;Славянск-на-Кубани;;;45.251;38.121;143;103
Longshan;;;;24.601;98.704;34;73
Craigieburn;;;;-37.6;144.95;7;22
Irpin;;;Ирпень;50.522;30.24;170;256
Villa de Vallecas;;;;40.367;-3.601;52;93
Januária;;;;-15.479;-44.365;20;44
Fengrun;;;;39.827;118.138;34;73
Pinheiros;;;;-23.567;-46.692;20;44
Cheyenne;;;شايان|Шайенн;41.14;-104.82;172;266
Lalmonirhat;;;LLJ|Lalmanir Hat|Lalmanirat|لال منير هات|Лалмониргат;25.917;89.446;11;27
Aquiraz;;;;-3.901;-38.391;20;39
Tandur;;;;17.248;77.577;77;125
Ambarawa;;;Ambarava;-7.263;110.397;74;118
Ouezzane;;;Ouazzane|Quazzane;34.796;-5.578;102;156
Kalush;;;Калуш;49.024;24.372;170;256
Villasis;;;;15.902;120.588;132;195
Estância;;;;-11.268;-37.438;20;37
Itaberaba;;;;-12.527;-40.307;20;41
Broomfield;;;;39.921;-105.087;172;266
Ames;;;أميس|Эймес;42.035;-93.62;172;259
Park Slope;;;;40.67;-73.986;172;260
Shawnee;;;شاوني|Шани;39.042;-94.72;172;259
Mecheria;;;MZW|Mechria;33.545;-0.281;46;87
Kunyang;;;;27.666;120.566;34;73
Bāzār-e Yakāwlang;;;Bazar-e Yakavlang|Bazar-e Yakawlang|Bazar-e Yekawlang;34.735;66.974;1;1
Bāzārak;;;Bazarak|بازاراك|Базарак;35.313;69.515;1;1
Ganda;;;Ганда;-13.016;14.635;4;4
Patuakhali;;;;22.368;90.346;11;27
Cricklewood;;;;51.557;-0.215;58;101
Wrzeszcz;;;;54.376;18.608;134;197
King Faisal Military City;;;;28.45;45.967;145;231
Reseda;;;;34.201;-118.536;172;265
Itauguá;;;Итаугуа;-25.393;-57.354;138;203
Guildford;;;;49.192;-122.8;26;55
Pampatar;;;;11.001;-63.793;175;273
Conway;;;كونوي|Конвей;35.089;-92.442;172;259
Embu;;;Ембу;-0.54;37.457;85;133
Sumusţā al Waqf;;سمسطا الوقف;Sumusta al Waqf|Sumusta al-Waqf|Sumusta el Waqf;28.921;30.854;49;90
Tianzhuang;;;;36.796;119.737;34;73
Villa del Rosario;;;Вилья-дель-Росарио;7.834;-72.474;35;76
East Orange;;;;40.767;-74.205;172;260
Khulm;;;Bazar-e Khulm|Kholm|بازار خلم|Кулм;36.697;67.698;1;1
Gitega;;;Гитеге;-3.427;29.925;16;32
Sodegaura;;;;35.414;140.021;84;132
Bodītī;;;;6.967;37.867;53;96
Busia;;;;0.466;34.092;171;258
Oas;;;;13.259;123.496;132;195
Kolonnawa;;;;6.933;79.885;95;149
Azul;;;آسول|Азул;-36.778;-59.858;5;5
Loughborough;;;لافبورو|Лъфбъроу;52.767;-1.2;58;101
Herford;;;هرفورد|Херфорд;52.115;8.673;42;83
Lingao;;;Линьчэн;19.909;109.687;34;73
Hita;;;Хита;33.321;130.941;84;132
Portage Park;;;;41.958;-87.765;172;259
Igarapé Miri;;;;-1.975;-48.96;20;38
Tongaat;;;;-29.574;31.116;179;275
Skokie;;;سكوكي|Скоки;42.033;-87.733;172;259
Shikang;;;;21.767;109.317;34;73
Bezerros;;;Безеррус;-8.233;-35.797;20;36
Massa;;;Масса;44.035;10.139;81;129
Grevenbroich;;;غرفنبرويش|Гревенброих;51.091;6.583;42;83
Čair;;;Чаир;42.015;21.441;106;160
Tecate;;;Текате;32.566;-116.632;116;174
Valverde;;;;40.5;-3.679;52;93
Dishnā;;دشنا;Dashna|Dechna|Deshna;26.122;32.467;49;90
Rechytsa;Рэчыца;;;52.362;30.392;24;53
Khatauli;;;Кхатаули;29.278;77.733;77;125
Weimar;;;فايمر|Веймар;50.98;11.329;42;83
Bertioga;;;Бертиога;-23.854;-46.139;20;44
Hwawŏn;;;;35.802;128.501;90;138
Fenggang;;;;27.546;116.215;34;73
Vīrarāghavapuram;;;;13.073;80.108;77;125
Ahlat;;;Akhlat|Erkizan|Ахлат;38.749;42.48;166;252
Asahi;;;آساهي|Асахи;35.717;140.65;84;132
West Bloomfield Township;;;بلدة ويست بلومفيلد;42.569;-83.384;172;263
Tamarac;;;تاماراك|Тамарак;26.213;-80.25;172;260
Yendi;;;;9.443;-0.01;61;105
Monte Mor;;;;-22.947;-47.316;20;44
Siuri;;;;23.908;87.528;77;125
Rāipur;;;Deyanatpur|Raipur|Rajpur|Райпур;23.039;90.768;11;27
Itaitinga;;;;-3.969;-38.528;20;39
Meulaboh;;;MEQ|Melabokha|Мелабоха;4.144;96.127;74;118
Dondo;;;;-9.685;14.428;4;4
Dondo;;;;-9.05;15.317;4;4
Malanville;;;Маланвилем;11.868;3.383;17;33
Usta Muhammad;;;Ushda|Usta;28.177;68.044;133;196
Youngstown;;;يونغزتاون|Йонгстаун;41.1;-80.65;172;260
Taunton;;;تاونتون|Тонтон;51.015;-3.103;58;101
Tomigusuku;;;;26.186;127.682;84;132
Talavera;;;Талавера;15.588;120.919;132;195
Chacao;;;;10.496;-66.854;175;273
Guasdualito;;;;7.242;-70.732;175;273
Crotone;;;كروتوني|Кротоне;39.081;17.128;81;129
Lodi;;;لودى|Лоди;38.13;-121.272;172;265
La Línea de la Concepción;;;لا يينا دي لا كونسيبسيون|Линеа де Консепсион;36.168;-5.348;52;93
North Hollywood;;;Северный Голливуд;34.172;-118.379;172;265
Picheng;;;;34.467;117.967;34;73
Greenville;;;غرينفيل|Гринвилл;34.853;-82.394;172;260
Renzhao;;;;36.639;120.204;34;73
Kotikawatta;;;;6.927;79.909;95;149
Haskovo;;;هاسكوفو|Хасково;41.934;25.556;14;30
Puerto Madryn;;;بويرتو مادرين|Пуэрто-Мадрин;-42.768;-65.038;5;7
Fujioka;;;فوجيوكا|Фудзиока;36.246;139.072;84;132
Muncar;;;Moentjar|Muntjar;-8.433;114.333;74;118
Bīna;;;;24.172;78.188;77;125
Koboko;;;;3.414;30.96;171;258
Pālitāna;;;Палитана;21.525;71.823;77;125
Taman Senawang Indah;;;Senawang;2.691;101.989;117;179
Changli;;;Чанли;39.706;119.16;34;73
Yanagawa;;;ياناغاوا|Янагава;33.167;130.4;84;132
Afragola;;;Афрагола;40.923;14.309;81;129
Preaek Prasab;;;;12.354;106.036;87;135
Akşehir;;;Agsehr|Ak Shehr|Aksehir;38.358;31.416;166;252
Sahuayo de Morelos;;;;20.057;-102.716;116;169
Celina;;;سيلنيا|Селина;33.325;-96.784;172;259
Chaumu;;;;27.17;75.722;77;125
Bandar Seri Begawan;Бандар-Сери-Бегаван;;BWN|Banda Seri|Bandar Seri Begauan|بندر سري بكاوان;4.89;114.94;18;34
Kaihua;;;;23.369;104.277;34;73
Yunmeng Chengguanzhen;;;;31.063;113.765;34;73
Tikhoretsk;Тихорецк;;تيخورتسك;45.853;40.119;143;103
Gelang Patah;;;Glang Patah;1.448;103.587;117;179
Bantul;;;Bantoel;-7.888;110.329;74;118
Waterlooville;;;Вотерлувил;50.881;-1.03;58;101
Yangzhou;;;Янчжоу;33.222;107.543;34;73
Sandefjord;;;Саннефьорд;59.131;10.217;125;188
Imaichi;;;;36.717;139.683;84;132
Rossosh’;Россошь;;;51.121;38.512;143;103
Maison Blanche;;;;48.826;2.351;56;99
Gimbi;;;;9.17;35.835;53;96
Sheptytskyi;;;Шептицкий;50.394;24.239;170;256
Tamana;;;تامانا|Тамана;32.947;130.574;84;132
Enrique B. Magalona;;;;10.879;122.977;132;195
Kaposvár;;;Капошвар;46.367;17.8;73;117
Mansfield;;;مانسفيلد|Менсфилд;32.563;-97.142;172;259
Hālol;;;;22.503;73.472;77;125
T’aet’an-ŭp;;;;38.088;125.298;89;137
Taloqan;;;Khanabad|TQN|Taikhan|تالقان|Талокан;36.736;69.535;1;1
Ongjin;;;Ончжин;37.935;125.362;89;137
Punta Alta;;;بونتا ألتا|Пунта-Альта;-38.88;-62.075;5;5
Kodār;;;;16.998;79.966;77;125
Tuapse;Туапсе;;توابسي;44.101;39.083;143;103
Alba Iulia;;;ألبا يوليا|Алба Юлия;46.067;23.583;141;206
Kerpen;;;كربن|Керпен;50.87;6.697;42;83
Skanes;;;Chekanes|Saqanis;35.775;10.795;165;251
Santa Cruz;;;سانتا كروز|Санта Круз;36.974;-122.031;172;265
Pico Rivera;;;بيكو ريفيرا|Пико Ривера;33.983;-118.097;172;265
Bāngarda Chhota;;;;22.744;75.814;77;125
Tshela;;;;-4.997;12.948;27;65
Madera;;;ماديرا|Мадера;36.961;-120.061;172;265
Vacaria;;;Вакария;-28.512;-50.934;20;44
Qinggang;;;;46.698;126.092;34;73
Uga;;;;5.936;7.079;122;185
Fria;;;FIG|Firiya|Фриа;10.367;-13.583;63;107
Tādepalle;;;;16.483;80.6;77;125
Koulikoro;;;Koulikoro-Liberte|Kulikoras|كوليكورو|Куликоро;12.863;-7.56;107;161
Tirupattur;;;;12.492;78.568;77;125
Janesville;;;جاينسفيل|Джейнсвилл;42.683;-89.019;172;259
Surubim;;;;-7.833;-35.755;20;36
Ali Mendjeli;;;;36.246;6.567;46;87
Boryspil;;;Борисполь;50.351;30.953;170;256
West Des Moines;;;ويسانت دى موينز|Вэст Дэс Мойнэс;41.577;-93.711;172;259
Villa Elisa;;;;-25.368;-57.593;138;203
Aleksandrov;Александров;;أليكساندروف;56.397;38.714;143;103
Narutochō-mitsuishi;;;;34.199;134.609;84;132
Santiago;;;;-13.527;-71.984;130;193
Sibi;;;Ibis|SBQ|سبي|Сиби;29.543;67.877;133;196
Molina de Segura;;;مولينا دي سيغورا|Молина де Сегура;38.055;-1.208;52;93
Ihnāsīyah;;;Ihnasiyah|Ihnasiyah al Khadra'|Ihnasya el Khadra;29.093;31.02;49;90
Mutengene;;;;4.091;9.314;33;72
Chinnachowk;;;;14.475;78.835;77;125
Bishnupur;;;Бишнупур;23.074;87.32;77;125
Paterna;;;Патерна;39.503;-0.441;52;93
Āmūr;;;;18.793;78.277;77;125
Palaió Fáliro;;;;37.928;23.701;65;109
Wik’ro;;;;13.795;39.603;53;96
Kotlovka;Котловка;;;55.659;37.604;143;103
Polomolok;;;;6.222;125.064;132;195
Ensenada;;;إنسينادا|Энсенада;-34.861;-57.912;5;5
Baheri;;;;28.774;79.497;77;125
Nawalgarh;;;Навалгарх;27.852;75.274;77;125
Tupã;;;Тупа;-21.935;-50.514;20;44
Paranoá;;;;-15.776;-47.781;20;44
Montebello;;;مونتيبيلو|Монтебелло;34.009;-118.105;172;265
Ānaiyūr;;;;9.962;78.112;77;125
Kunnamkulam;;;;10.647;76.067;77;125
Tulangan Utara;;;Toelangan|Tulangan;-7.474;112.65;74;118
Bognor Regis;;;;50.782;-0.68;58;101
Ambanja;;;;-13.669;48.453;105;159
Colón;;;Колон;22.721;-80.904;37;78
Rāghogarh;;;;24.443;77.198;77;125
San Antonio de Los Altos;;;;10.389;-66.952;175;273
Tohāna;;;;29.713;75.904;77;125
Kangar;;;Perlis|Poelit|كانجار|Кангар;6.441;100.199;117;179
Valence;;;;44.926;4.91;56;99
Newtownabbey;;;Ньютонэббей;54.66;-5.909;58;101
Cosenza;;;كشنتة|Козенца;39.299;16.253;81;129
Quimper;;;كامبار|Кемпер;47.996;-4.098;56;99
Pateros;;;;14.539;121.073;132;195
San Pedro de Copán;;;;14.617;-88.867;70;114
Thành Phố Uông Bí;;;;21.034;106.77;176;122
Dengbu;;;;28.208;116.817;34;73
Pindi Gheb;;;;33.241;72.265;133;196
Machakos;;;Мачакос;-1.522;37.265;85;133
Kulai;;;Kuli;1.656;103.603;117;179
Fulda;;;فولدا|Фулда;50.552;9.675;42;83
Yangcun;;;;39.364;117.06;34;73
Zhicheng;;;;31.008;119.909;34;73
Shendi;;شندى;Chendi|Schandi|Sendi|Шенди;16.692;33.434;146;232
Magong;;;ماغونغ|Магун;23.565;119.586;168;254
Mpika;;;Мпика;-11.834;31.453;180;276
Boké;;;BKJ|Boke|Boque;10.932;-14.291;63;107
Georgetown;;;جورجتاون|Джорджтаун;30.633;-97.677;172;259
Mangai;;;;-4.023;19.534;27;65
As Safīrah;;السفيرة;Al-Safira|As Safirah|Safir;36.077;37.373;157;243
Lulou;;;;34.717;116.767;34;73
Hull;;;;45.428;-75.711;26;56
‘Alemaya;;;;9.393;42.01;53;96
Bongor;;;OGR|بنقور|Бонгор;10.281;15.374;159;245
Kanchanaburi;;;Канчанабури;14.004;99.548;161;247
Jatani;;;;20.16;85.707;77;125
Chokwé;;;;-24.533;32.983;118;181
Alpharetta;;;ألفاريتا|Альфаретта;34.075;-84.294;172;260
Fujiidera;;;;34.568;135.597;84;132
Arni;;;;12.668;79.285;77;125
Genk;;;Генк;50.965;5.501;12;28
Shimodate;;;;36.3;139.983;84;132
Yambol;;;يامبول|Ямбол;42.482;26.5;14;30
Chik Ballāpur;;;;13.435;77.728;77;125
Kilju;;;Кильджу;40.964;129.328;89;137
Lorain;;;لورين|Лорен;41.453;-82.182;172;260
Baihecun;;;;22.113;107.236;34;73
Dédougou;;;DGU|Dedougou|Dedugu|ديدوغو|Дедугу;12.464;-3.461;13;29
Bowling Green;;;بولينغ غرين|Боулинг Грин;36.99;-86.444;172;259
Nong Khai;;;نونج خاي|Нонгкхай;17.878;102.742;161;247
Guanyin;;;;29.099;104.394;34;73
Flatlands;;;;40.621;-73.935;172;260
Dundalk;;;Дандалк;39.251;-76.521;172;260
Capão da Canoa;;;;-29.746;-50.01;20;44
New Halfa;;حلفا الجديدة;Halfa Aj Jadida|Halfa Aljadida|Halfa al Gadidah|Хальфа-эль-Джадида;15.33;35.599;146;232
Dormagen;;;دورماغن|Дормаген;51.097;6.832;42;83
Zarechnyy;Заречный;;;53.204;45.192;143;103
Užice;;;Ужице;43.859;19.849;142;207
Buckley;;;Бъкли;53.167;-3.083;58;101
Mabai;;;;23.013;104.451;34;73
Benevides;;;;-1.361;-48.245;20;38
Leszno;;;Лешно;51.84;16.575;134;197
Bergheim;;;Бергем;50.956;6.64;42;83
Nago;;;Наго;26.615;127.985;84;132
El Mgarsa;;;Al Maqarisah;33.817;10.992;165;251
Ganta;;;;7.235;-8.984;96;150
Jelutong;;;Ri luo dong;5.39;100.319;117;179
Samut Sakhon;;;سامت ساخون|Самут Сахон;13.548;100.274;161;247
Eden Prairie;;;إيدن بريري|Иден Прери;44.855;-93.471;172;259
Jitra;;;;6.268;100.422;117;179
Slatina;;;سلاتينا|Слатина;44.433;24.367;141;206
North Bergen;;;;40.804;-74.012;172;260
Zayed City;;مدينة زايد;Bid' Zayed|Bid’ Zayed|Madinat Za'id;23.654;53.705;0;0
Pittwater;;;;-33.666;151.302;7;20
Most;;;Мост;50.503;13.636;41;82
Korydallós;;;;37.985;23.647;65;109
Great Yarmouth;;;Грейт-Ярмут;52.608;1.731;58;101
Buin;;;Буин;-33.733;-70.743;32;70
El Prat de Llobregat;;;إل بارت دي يوبريغات|Эль-Прат-де-Льобрегат;41.328;2.095;52;93
Nanlong;;;;31.353;106.063;34;73
Mitcham;;;;51.403;-0.168;58;101
Dhubri;;;;26.019;89.986;77;125
Florence-Graham;;;Флоренс-Грем;33.968;-118.244;172;265
Youxi;;;;29.209;106.144;34;73
Waltham;;;والثام|Волтам;42.376;-71.236;172;260
Borsad;;;;22.408;72.898;77;125
Budapest XX. kerület;;;;47.437;19.101;73;117
Feltham;;;;51.446;-0.414;58;101
Siddharthanagar;;;;27.5;83.45;126;189
Garbsen;;;Гарбсен;52.414;9.59;42;83
Zagné;;;;6.21;-7.483;31;69
Pavlovo;Павлово;;بافلوفو;55.969;43.091;143;103
Mirassol;;;;-20.819;-49.521;20;44
Margate;;;Маргит;51.381;1.386;58;101
Githunguri;;;;-1.058;36.776;85;133
Githunguri;;;;-1.3;36.99;85;133
Kenge;;;;-5.765;13.657;27;65
Xiazhuang;;;;34.916;118.639;34;73
Mercedes;;;Мерседес;-34.651;-59.431;5;5
West Hartford;;;Вест Хартфорд;41.762;-72.742;172;260
Kelaa Kebira;;;Al Qalʻah al Kabirah|Al Qalʻah al Kubra|Kalaa K'bira;35.873;10.537;165;251
Ōjima;;;;35.689;139.833;84;132
Mila;;ميلة;Мила;36.45;6.264;46;87
Padre Hurtado;;;;-33.568;-70.806;32;70
Põhja-Tallinn;;;Пыхья-Таллинн;59.449;24.698;48;89
Cajazeiras;;;Кажазейрас;-6.89;-38.555;20;39
Buduburam;;;;5.523;-0.477;61;105
Gorno-Altaysk;Горно-Алтайск;;غورنو ألتايسك;51.961;85.919;143;216
Changcheng;;;;36.091;119.452;34;73
Shanwang;;;;36.545;118.711;34;73
Lugano;;;لوغانو|Лугано;46.01;8.96;30;68
Gadwāl;;;;16.235;77.796;77;125
Kuşadası;;;Efes|Kusadasi|Kush Adasi|Кушадасъ;37.86;27.257;166;252
Tetovo;;;تتوفو|Тетово;42.01;20.971;106;160
Hod HaSharon;;;هود هشارون|Ход Хашарон;32.159;34.893;76;124
Żory;;;Жоры;50.045;18.701;134;197
Godean;;;Godejan;-7.77;110.294;74;118
Rogers;;;روجرز|Роджерс;36.332;-94.119;172;259
Medicine Hat;;;مدسين هات|Медисин Хат;50.039;-110.677;26;57
Lushnjë;;;Liusne|Ljushna Cod a Gomares|Ljushnja|لوشنيه|Лушня;40.942;19.705;2;2
Qurayyāt;;قريات;Al Quraiyat|Al Qurayyat|Karyat al Kabira;23.263;58.92;128;191
Fredericton;;;فريدريكتن|Фредериктон;45.945;-66.666;26;59
Pidugurālla;;;;16.479;79.886;77;125
Melipilla;;;Мелипилья;-33.689;-71.215;32;70
Novaya Balakhna;Балахна;;;56.49;43.601;143;103
Limón;;;ليمون|Лимон;9.991;-83.036;36;77
Collado-Villalba;;;Кольядо-Вильяльба;40.635;-4.005;52;93
Botou;;;Бота;38.074;116.567;34;73
Orion;;;Орион;14.621;120.582;132;195
Uiwang;;;;37.365;126.948;90;138
Vaslui;;;فاسلوي|Васлуй;46.633;27.733;141;206
Carol City;;;;25.941;-80.246;172;260
Pubal;;;;37.292;127.508;90;138
Agnibilékrou;;;;7.131;-3.204;31;69
Liuku;;;;25.851;98.856;34;73
Los Andes;;;Лос-Андес;-32.834;-70.598;32;70
Florida;;;Флорида;21.526;-78.226;37;78
Kélibia;;قليبية;Clupea|Gallipia|Kelibia|Келибия;36.848;11.094;165;251
Baoqing;;;Баоцин;46.325;132.19;34;73
Urla;;;Vourla|Vourlah Skala|Урла;38.323;26.764;166;252
Horad Zhodzina;Жодино;;;54.099;28.333;24;53
Nkwerre;;;;5.759;7.104;122;185
Mong Kok;;;;22.319;114.171;69;113
Al Bājūr;;الباجور;Al Bajur|El Baqur|El-Bagur;30.43;31.037;49;90
Shizhai;;;;34.806;116.639;34;73
Halton Hills;;;;43.64;-79.931;26;56
Encinitas;;;إنسينيتاس|Енсинитас;33.037;-117.292;172;265
Sheikhpura;;;;25.14;85.841;77;125
Jinggou;;;;36.282;119.552;34;73
Māhdāsht;;;Mahdasht|Mardabad|ماهدشت;35.728;50.813;79;127
Auchi;;;;7.068;6.264;122;185
Bełchatów;;;Белхатов;51.369;19.357;134;197
Graaff Reinet;;;Храфф-Рейнет;-32.252;24.531;179;275
Campo Bom;;;;-29.679;-51.053;20;44
Sirsi;;;;14.621;74.836;77;125
Nipāni;;;;16.399;74.383;77;125
Sorgun;;;Buyukkohne|Kohne|Соргуне;39.81;35.186;166;252
Fanlou;;;;34.481;116.852;34;73
Nasugbu;;;;14.067;120.632;132;195
Brighouse-City Centre;;;;49.167;-123.133;26;55
Pueblo Nuevo;;;;40.426;-3.635;52;93
Kannur;;;كانور|Каннур;11.868;75.358;77;125
East Village;;;Ист-Виллидж;40.729;-73.987;172;260
Tagajō-shi;;;;38.3;141.0;84;132
Butare;;;Бутаре;-2.597;29.739;144;230
Trnava;;;ترنافا|Трнава;48.378;17.586;150;236
Randers;;;راندرس|Рандерс;56.461;10.036;44;85
Moknine;;;Al Muknin|Moknin;35.633;10.9;165;251
Caltanissetta;;;Кальтаниссетта;37.49;14.062;81;129
Ashford;;;Ешфорд;51.146;0.874;58;101
Haverhill;;;هافر هيل|Хаверхилл;42.776;-71.077;172;260
Changle;;;;21.833;109.417;34;73
Sumbawa Besar;;;SWQ|Soembawa|Soembawa-besar;-8.493;117.42;74;119
Gus’-Khrustal’nyy;Гусь-Хрустальный;;;55.612;40.65;143;103
Pesqueira;;;;-8.358;-36.696;20;36
Bāri;;;;26.647;77.616;77;125
Jupiter;;;Юпитер;26.934;-80.094;172;260
Nokha;;;;27.562;73.471;77;125
Santa Lucía;;;سانتا لوسيا|Санта-Люсия;-31.541;-68.498;5;9
Dovzhansk;;;Довжанськ;48.076;39.647;170;256
Puerto Peñasco;;;Пуэрто-Пеньяско;31.317;-113.538;116;176
Buynaksk;Буйнакск;;;42.818;47.127;143;103
Tiquipaya;;;;-17.338;-66.216;19;35
Icó;;;;-6.401;-38.862;20;39
Semporna;;;SMM|Semporna Settlement|Семпорна;4.482;118.611;117;180
Çubuk;;;Chubuk|Chubuku|Cubuk|Чубук;40.239;33.032;166;252
Krasnoturinsk;Краснотурьинск;;;59.767;60.209;143;208
Council Bluffs;;;كونسيل بلوفس|Коунсл Блаффс;41.262;-95.861;172;259
Phitsanulok;;;فتسانولوك|Пхитсанулок;16.825;100.259;161;247
Belebey;Белебей;;بيليبي;54.108;54.117;143;208
Pedro Leopoldo;;;;-19.618;-44.043;20;44
Nyunzu;;;;-5.956;28.016;27;64
Wellington;;;ويلنغتون|Веллингтон;26.659;-80.241;172;260
Sale;;;Сейл;53.425;-2.324;58;101
Vinukonda;;;;16.053;79.74;77;125
Tonypandy;;;Тонъпанди;51.622;-3.455;58;101
Miaojie;;;;25.312;100.28;34;73
Kaitong;;;;44.809;123.081;34;73
West Coon Rapids;;;;45.16;-93.35;172;259
Colón;;;;8.031;-72.261;175;273
Portel;;;;-1.936;-50.821;20;38
Zhangjiachuan;;;;34.988;106.209;34;73
Drancy;;;درانسي|Дранси;48.926;2.445;56;99
Pingnan;;;;23.542;110.389;34;73
Acton;;;Актон;51.509;-0.276;58;101
Phalia;;;;32.431;73.579;133;196
Kosong;;;;38.379;128.468;90;138
Ntoum;;;;0.391;9.761;57;100
Shiroi;;;شيروي|Широи;35.8;140.067;84;132
North Miami;;;نورث ميامى|Норт-Майами;25.89;-80.187;172;260
Pervomaysk;;;Первомайск;48.045;30.848;170;256
Noisy-le-Grand;;;نوازي لو غران|Нуази-ле-Гран;48.85;2.563;56;99
Fochville;;;;-26.489;27.494;179;275
Renukūt;;;;24.216;83.036;77;125
Mohammadia;;;Perregaux|QMW;35.589;0.069;46;87
Érd;;;Ерд;47.395;18.914;73;117
Hamilton;;;هاملتن|Хамилтон;39.4;-84.561;172;260
Dêqên;;;Дечен;29.962;90.719;34;73
Villeneuve-d'Ascq;;;فيلينوف داسك;50.617;3.167;56;99
San Francisco Tesistán;;;;20.797;-103.477;116;169
Songyang;;;;34.455;113.032;34;73
Salgueiro;;;Салгейру;-8.074;-39.119;20;36
Grao de Murviedro;;;;39.642;-0.239;52;93
Yucheng;;;Юйчэн;34.929;116.465;34;73
Benslimane;;;Ben Sliman|Bouhault;33.616;-7.122;102;156
North Port;;;نورث بورت|Норт-Порт;27.044;-82.236;172;260
Marechal Deodoro;;;;-9.71;-35.895;20;37
La Seyne-sur-Mer;;;لسن سور مر|Ла-Сейн-сюр-Мер;43.103;5.878;56;99
Camocim;;;;-2.902;-40.841;20;39
Shuikou;;;;23.984;115.896;34;73
Tulare;;;تولارى|Тулар;36.208;-119.347;172;265
Ras Tanura;;رحيمة;Cape Tannura|Ra's Tannurah|Ra's Tanura|Рас-Танура;26.707;50.067;145;231
Humaitá;;;Умайта;-7.517;-63.031;20;42
Kogon;Каган;;Kogon Shahri|Kagan|Novaya Bukhara;39.727;64.555;174;271
Nagari;;;;13.321;79.586;77;125
Escada;;;;-8.359;-35.224;20;36
Abepura;;;;-2.596;140.632;74;120
Sopron;;;شوبرون|Шопрон;47.685;16.59;73;117
Rzhev;Ржев;;رجيف;56.263;34.329;143;103
Coon Rapids;;;كون رابيدز|Кун Рапидс;45.12;-93.288;172;259
Berat;;;Belgrad|Beligrad|برات|Берат;40.706;19.952;2;2
Camaquã;;;;-30.851;-51.812;20;44
Chistopol’;Чистополь;;;55.366;50.644;143;103
Holosiyiv;;;Голосеев;50.344;30.552;170;256
Shulyavka;;;Шулявка;50.454;30.453;170;256
Asaka;Асака;;Asake|Assake|Leninsk|Zelensk;40.642;72.239;174;272
Levallois-Perret;;;لوفالوا-بيري|Леваллуа-Перре;48.894;2.289;56;99
Huaral;;;اوارال|Уараль;-11.495;-77.208;130;193
Inhulets;;;;47.73;33.252;170;256
Boituva;;;;-23.283;-47.672;20;44
Viareggio;;;Виареджио;43.867;10.25;81;129
Nioki;;;Ниоки;-2.72;17.69;27;65
Chidambaram;;;Чидамбарам;11.399;79.691;77;125
Tanba;;;;35.16;135.039;84;132
Tinongan;;;;10.215;123.035;132;195
Zarechnyy;Заречный;;;53.133;46.583;143;103
Millcreek;;;ميلكريك|Миллкрик;40.687;-111.875;172;266
Shuangyang;;;;43.523;125.659;34;73
Nianzishan;;;;47.513;122.888;34;73
La Habra;;;لا حابرا|Ла Хабра;33.932;-117.946;172;265
Blaine;;;;45.161;-93.235;172;259
Dabwāli;;;;29.949;74.738;77;125
Sibsāgar;;;Сибсагар;26.984;94.638;77;125
Asakusa;;;أساكوسا|Асакуса;35.717;139.796;84;132
Narwāna;;;;29.599;76.119;77;125
Yangambi;;;يانجامبى;0.768;24.44;27;64
Tikhvin;Тихвин;;تيخفين;59.639;33.526;143;103
Sagua la Grande;;;;22.806;-80.074;37;78
Auburn;;;أوبورن|Оберн;32.61;-85.481;172;259
Minglanilla;;;;10.245;123.796;132;195
Okha;;;Оха;22.468;69.07;77;125
Kiffa;;كيفة;KFA|Kifa|Kifah|Киффа;16.621;-11.402;112;165
Pingyin;;;;36.283;116.445;34;73
Lār;;;LRR|Lar|Larestan|لار;27.683;54.342;79;127
Floriano;;;Флориан;-6.767;-43.023;20;39
Sanghar;;;Sangar;26.047;68.949;133;196
Korogwe;;;;-5.15;38.483;169;255
Downtown Vancouver;;;;49.283;-123.119;26;55
Nova Odessa;;;;-22.777;-47.296;20;44
Łomża;;;Ломжа;53.178;22.059;134;197
Bin Xian;;;;45.743;127.461;34;73
Kempas;;;;1.549;103.697;117;179
Angyalföld;;;;47.548;19.08;73;117
Meshkīn Dasht;;;Meshginabad|Meshkin Dasht|Meshkinabad;35.75;50.944;79;127
Qingshuping;;;;27.381;112.021;34;73
Mīzan Teferī;;;;6.999;35.589;53;96
Erzsébetváros;;;;47.502;19.072;73;117
Nani Daman;;;;20.414;72.832;77;125
Seremban 2;;;;2.69;101.908;117;179
Smederevo;;;اسمدرفو|Смедерево;44.664;20.928;142;207
Rossosh’;Россошь;;;50.196;39.566;143;103
gorod Solnetchnogorsk;;;;56.186;36.976;143;103
Irun;;;Ирун;43.339;-1.789;52;93
Lake Elsinore;;;لاك إلسينوري|Лейк Елзинор;33.668;-117.327;172;265
Zhaobaoshan;;;;29.97;121.688;34;73
Hushitai;;;;41.942;123.503;34;73
Petrodvorets;Петродворец;;;59.896;29.801;143;103
Kuchāman;;;;27.147;74.857;77;125
Miyoshi;;;;35.09;137.09;84;132
Nīmbāhera;;;;24.622;74.68;77;125
Labinsk;Лабинск;;لاباينسك;44.636;40.736;143;103
Tenkodogo;;;TEG|Tenkodogas|تنكودوغو;11.784;-0.372;13;29
Zhangji;;;;34.138;117.376;34;73
Marseille 14;;;;43.344;5.38;56;99
Picpus;;;;48.843;2.4;56;99
Maputsoe;;;;-28.887;27.899;97;151
Asker;;;Аскер;59.833;10.437;125;188
Huoqiu Chengguanzhen;;;;32.355;116.294;34;73
Mudu;;;Муду;31.256;120.519;34;73
Zalaegerszeg;;;Залаегерсег;46.837;16.844;73;117
Fengyi;;;;25.584;100.312;34;73
Nandu;;;;22.852;110.823;34;73
Pisco;;;Писко;-13.71;-76.205;130;193
Siddhapur;;;;23.918;72.372;77;125
Bāmyān;;;BIN|Bamian|Bamion|باميان|Бомиён;34.822;67.827;1;1
Longfeng;;;;30.388;109.507;34;73
Taoluo;;;;35.274;119.37;34;73
Bassar;;;باسار|Басар;9.25;0.782;160;246
Moca;;;موكا|Мока;19.393;-70.523;45;86
Zamora;;;زامورا|Самора;41.506;-5.745;52;93
Iskitim;Искитим;;إيسكيتيم;54.643;83.304;143;220
Kiryat Gat;;;قسطينة أ|Кирьят-Гат;31.61;34.764;76;124
Svetlogorsk;Светлогорск;;;52.633;29.739;24;53
Carazinho;;;Каразинью;-28.284;-52.786;20;44
Diphu;;;;25.843;93.431;77;125
Attur;;;اتتور|Аттур;11.594;78.601;77;125
Darāw;;;Daraw;24.408;32.923;49;90
Beni Enzar;;;Beni Anzar|Beni Ensar;35.26;-2.93;102;156
Revda;Ревда;;ريفدا;56.802;59.938;143;208
Long Mỹ;;;;9.681;105.572;176;122
Kōshi;;;;32.893;130.776;84;132
Lobnya;Лобня;;;56.027;37.468;143;103
Yingshang Chengguanzhen;;;;32.629;116.27;34;73
Tempelhof;;;Темпельхоф;52.467;13.4;42;83
San Andrés Tuxtla;;;;18.449;-95.213;116;169
Carmichael;;;Кармайкл;38.617;-121.328;172;265
Songkhla;;;سونجخلا|Сонгкхла;7.199;100.595;161;247
Kokstad;;;;-30.547;29.424;179;275
Kampong Cham;;;كامبونج تشام|Кампонг Чам;11.993;105.463;87;135
Scarborough;;;سكاربورو|Скарборо;54.28;-0.404;58;101
Rāyadrug;;;;14.7;76.852;77;125
Xiangzhou;;;;36.164;119.419;34;73
Yamato-Takada;;;;34.517;135.75;84;132
Rāth;;;Рата;25.595;79.567;77;125
Ngozi;;;نقوزي|Нгози;-2.908;29.831;16;32
Al Shamkhah City;;مدينة الشامخة;;24.393;54.708;0;0
Lakshmīpur;;;Lakshmipur|Lakshmipur Jela|Lakshmipur Zila;22.944;90.83;11;27
Yangiyoʻl;Янгиюль;;Yangiyŭl|Янгийўл|Jangijul|Jangijul'|Kaunchi|Yangiyo'l|Yangiyul;41.112;69.047;174;272
Yongning;;;;22.761;108.484;34;73
Wesel;;;وزل|Везел;51.667;6.62;42;83
Penápolis;;;Пенаполис;-21.42;-50.078;20;44
Vyksa;Выкса;;فيكسا;55.321;42.174;143;103
Cortazar;;;Кортасар;20.483;-100.964;116;169
Tríkala;;;ترحاله|Трикала;39.555;21.768;65;109
Kolea;;;;36.639;2.768;46;87
Chambéry;;;شامبيري|Шамберы;45.566;5.921;56;99
Kolding;;;كولدنغ|Колдинг;55.49;9.472;44;85
Extremoz;;;Эстремос;-5.706;-35.307;20;39
Xinye;;;;32.529;112.365;34;73
Cheruvannur;;;;11.19;75.828;77;125
Budapest XIX. kerület;;;;47.453;19.149;73;117
Ad Dir‘īyah;;الدرعية;Ad Dir'iyah|Ad Dirʻiyah|Ad Dir’iyah;24.752;46.539;145;231
Dmitrov;Дмитров;;دمتروف;56.345;37.52;143;103
Ueno-ebisumachi;;;;34.759;136.131;84;132
Sibay;Сибай;;;52.718;58.667;143;208
Faqirwali;;;Fagirwali|Faqirwala;29.468;73.035;133;196
Lishu;;;Лишать;43.307;124.334;34;73
Oroqen Zizhiqi;;;Алихэ;50.567;123.717;34;73
Béja;;باجة;Bace|Badza|Badzha|Баджа;36.726;9.182;165;251
Taylor;;;تايلور|Тейлор;42.241;-83.27;172;263
La Fría;;;;8.215;-72.249;175;273
Alcoy;;;ألكوي|Алькой;38.705;-0.474;52;93
Cayenne;;;كايين|Кайеннэ;4.938;-52.335;60;104
Hasuda;;;;35.971;139.649;84;132
Gaya;;;;11.884;3.449;121;184
Xianju;;;;28.855;120.732;34;73
Aş Şaff;;الصف;As Saff|El-Saff|Es Saff;29.565;31.281;49;90
Malaybalay;;;Малайбалай;8.158;125.128;132;195
Mora;;;Море;11.046;14.14;33;72
Porirua;;;بوريريوا|Порируа;-41.133;174.85;127;190
Vriddhāchalam;;;;11.518;79.324;77;125
Korosten;;;كورستين|Коростень;50.951;28.639;170;256
Karlstad;;;كارلستاد|Карлстад;59.379;13.504;147;233
Nieuwegein;;;;52.029;5.081;124;187
Burnsville;;;بورنسفيل|Бурнсвилл;44.768;-93.278;172;259
Andradina;;;;-20.896;-51.379;20;44
Tamba;;;;35.175;135.031;84;132
Bārh;;;Барх;25.483;85.709;77;125
Jianguang;;;;28.194;115.784;34;73
Monterey Park;;;مونتيري بارك|Монтерей Парк;34.063;-118.123;172;265
Widnes;;;Виднес;53.362;-2.734;58;101
Djibo;;;Dzhibo|Jibo|جيبو|Джибо;14.099;-1.627;13;29
Euclides da Cunha;;;Евклид-да-Кунья;-10.508;-39.016;20;41
Kispest;;;;47.452;19.14;73;117
Issy-les-Moulineaux;;;Исси-ле-Мулино;48.821;2.277;56;99
Morada Nova;;;;-5.107;-38.373;20;39
Dongning;;;;44.084;131.118;34;73
Aketi;;;أكيتي|Акети;2.739;23.783;27;64
Dashi;;;;30.094;106.222;34;73
Stryi;;;Стрий;49.261;23.848;170;256
Kempten (Allgäu);;;;47.727;10.314;42;83
Mdiq;;;Al Mediq|El Medik|El Rincon|Мдик;35.683;-5.329;102;156
Abū Ḩummuş;;أبو حمص;Abou Hommos|Abu Huminus|Abu Hummus;31.093;30.314;49;90
Castro Valley;;;Кастро Вали;37.694;-122.086;172;265
Mariana;;;Мариана;-20.378;-43.416;20;44
Shāhāda;;;;21.545;74.471;77;125
Tunasan;;;;14.379;121.052;132;195
Sig;;;QIL|Saint-Denis-du-Sig;35.528;-0.194;46;87
San Salvador Tizatlalli;;;;19.26;-99.591;116;169
Coroatá;;;;-4.13;-44.124;20;39
Arrecife;;;Аресифе;28.963;-13.548;52;94
Savona;;;Савона;44.309;8.477;81;129
Mushie;;;موشى;-3.017;16.922;27;65
Irvington;;;;40.732;-74.235;172;260
Sindelfingen;;;زيندلفينغن|Зинделфинген;48.7;9.017;42;83
Výronas;;;;37.961;23.753;65;109
Mojo;;;;8.587;39.121;53;96
Neuilly-sur-Seine;;;نويي-سور-سين|Нейи-сюр-Сен;48.885;2.27;56;99
Tianchang;;;;37.998;114.016;34;73
Mizusawa;;;Мидзусава;39.133;141.133;84;132
Dabra;;;;25.886;78.332;77;125
Veenendaal;;;;52.029;5.559;124;187
Mateare;;;;12.235;-86.428;123;186
La Chorrera;;;لا تشوريرا|Ла-Чоррера;8.878;-79.78;129;192
Kuroiso;;;;36.967;140.05;84;132
Tauá;;;;-6.003;-40.293;20;39
Nova Mutum;;;;-13.829;-56.082;20;45
Schwäbisch Gmünd;;;شفايبيش غموند|Швебиш Гминд;48.799;9.798;42;83
Rocklin;;;روكلين|Роклин;38.791;-121.236;172;265
Slawi;;;Selawi|Slawj;-6.982;109.141;74;118
Gaalkacyo;;;GLK|Gaal Kacyo|جالكعيو|Галкайо;6.77;47.431;153;239
Apatity;Апатиты;;أباتيتي;67.583;33.413;143;103
Chichibu;;;تشيتشيبو|Чичибу;35.99;139.076;84;132
Kesennuma;;;Кесеннума;38.901;141.577;84;132
Caicó;;;Кайко;-6.458;-37.098;20;39
Runcorn;;;Ранкорн;53.342;-2.731;58;101
Udumalaippettai;;;;10.588;77.248;77;125
Dembī Dolo;;;;8.533;34.8;53;96
Utica;;;أوتيكا|Утика;43.101;-75.233;172;260
Gubat;;;;12.921;124.123;132;195
Dar Naim;;دار النعيم;Dar-Naim|Дар-Наим;18.108;-15.927;112;165
Xifeng;;;;42.737;124.722;34;73
Datong;;;Датун;32.621;117.063;34;73
Punta de Mata;;;;9.691;-63.609;175;273
Horsens;;;هورزنس|Хорсенс;55.861;9.85;44;85
Banfield;;;Банфилд;-34.746;-58.394;5;5
Malden;;;مالدن|Малдэн;42.425;-71.066;172;260
Biga;;;Big|Biga i Canakkale|Бига;40.228;27.242;166;252
Hashimoto;;;هاشيموتو|Хасимото;34.317;135.617;84;132
National City;;;ناشنال سيتى|Нашонал Сити;32.678;-117.099;172;265
Novoaltaysk;Новоалтайск;;;53.414;83.941;143;216
Pecangaan;;;Pecangakan|Petjangaan;-6.698;110.711;74;118
Bury;;;Бери;53.6;-2.3;58;101
Dewsbury;;;Дюсбъри;53.691;-1.629;58;101
Valjevo;;;فاليفو|Валево;44.275;19.898;142;207
Nanhu;;;;35.488;119.346;34;73
Yicheng;;;;31.705;112.256;34;73
Svobodnyy;Свободный;;;51.375;128.14;143;223
Bangor;;;Бангор;54.661;-5.668;58;101
Ban Tha Kham;;;;13.637;100.441;161;247
Itoman;;;;26.126;127.669;84;132
Felege Neway;;;;6.3;36.883;53;96
Villa Poeta José Gálvez Barrenechea;;;;-12.213;-76.905;130;193
Sal’sk;Сальск;;;46.475;41.542;143;103
Stupino;Ступино;;ستوبينو;54.897;38.068;143;103
Fier-Çifçi;;;;40.717;19.567;2;2
Nekā;;;Naranj Bagh|Neka|Neka'|نكا|Нека;36.651;53.299;79;127
Parit;;;;4.483;100.917;117;179
Kampong Sidam;;;Sidam;5.533;100.567;117;179
Granollers;;;;41.608;2.288;52;93
Fano;;;Фано;43.841;13.017;81;129
Financial District;;;;40.708;-74.009;172;260
Chinch'ŏn;;;;36.857;127.443;90;138
Tiptūr;;;;13.256;76.478;77;125
Sahaswān;;;;28.072;78.751;77;125
Wanparti;;;;16.367;78.069;77;125
Zeist;;;زايست|Зейст;52.09;5.233;124;187
Sidi Bennour;;;;32.652;-8.428;102;156
Anuradhapura;;;أنورادابورا|Анурадхапура;8.312;80.413;95;149
Tarnowskie Góry;;;Тарновске Гори;50.445;18.861;134;197
Xiema;;;;29.774;106.369;34;73
Buluan;;;;6.72;124.802;132;195
Grosseto;;;Гроссето;42.763;11.109;81;129
Kırıkhan;;;Kirikhan|قري خان;36.499;36.358;166;252
Soroti;;;;1.715;33.611;171;258
Yanliang;;;;34.659;109.229;34;73
União dos Palmares;;;;-9.163;-36.032;20;37
Tahe;;;;52.321;124.698;34;73
Springfield;;;سبرينغفيلد|Спрингфилд;44.046;-123.022;172;265
Mbinga;;;;-10.933;35.017;169;255
Bethesda;;;بيثيسدا|Бетесда;38.981;-77.1;172;260
San Miguel;;;;-15.478;-70.125;130;193
Uyovu;;;;-3.283;31.526;169;255
Norfolk County;;;;42.833;-80.383;26;56
Sirhind;;;;30.643;76.384;77;125
Dayr Mawās;;دير مواس;Dayr Mawas|Deir Mawas;27.641;30.85;49;90
Jōsō;;;;36.036;139.961;84;132
Erdaojiang;;;;41.776;126.032;34;73
Aisai;;;آيساي|Аисаи;35.163;136.732;84;132
Terre Haute;;;تير هوت|Тере Хоут;39.467;-87.414;172;261
Bārdoli;;;Бардоли;21.123;73.112;77;125
Kolomyia;;;Коломия;48.525;25.037;170;256
Tartagal;;;تارتغال|Тартагал;-22.517;-63.806;5;8
Vineland;;;Вайнланд;39.486;-75.026;172;260
West Hollywood;;;;26.021;-80.184;172;260
Prokhladnyy;Прохладный;;;43.757;44.03;143;103
Fort Portal;;;Форт-Портал;0.662;30.275;171;258
Tianpeng;;;;30.987;103.939;34;73
Troyes;;;تروا|Троа;48.301;4.085;56;99
Kertosono;;;Pelem;-7.583;112.1;74;118
North Delta;;;;49.167;-122.917;26;55
Stodůlky;;;;50.05;14.317;41;82
Sarandí;;;;-34.682;-58.346;5;5
Xixiang;;;;35.163;112.865;34;73
Beckenham;;;;51.409;-0.025;58;101
Yazman;;;يزمان;29.121;71.745;133;196
Seraing;;;سرن|Серен;50.584;5.501;12;28
San Marcos;;;;8.66;-75.128;35;76
Chicacao;;;;14.543;-91.326;66;110
Novo Repartimento;;;;-4.331;-49.796;20;38
El Wak;;;;2.809;40.929;85;133
Republica;;;;-23.545;-46.641;20;44
Gilgil;;;;-0.504;36.318;85;133
Upper Gilgil;;;;-0.212;36.272;85;133
Shuya;Шуя;;شوايا;56.849;41.387;143;103
Shchëkino;Щёкино;;;54.007;37.506;143;103
Ban Lam Luk Ka;;;;13.977;100.778;161;247
Towada;;;تووادا|Товада;40.62;141.211;84;132
San Marcos;;;سان ماركوس|Сан Маркос;29.883;-97.941;172;259
Mokameh;;;;25.397;85.922;77;125
Yaowan;;;;34.183;118.067;34;73
Brentwood;;;برنتوود|Брентуд;40.781;-73.246;172;260
Farnborough;;;فارنبرة|Фарнборо;51.294;-0.756;58;101
Bor;Бор;;بور;56.359;44.073;143;103
Givatayim;;;جفعاتايم|Гиватаим;32.072;34.813;76;124
Arāmbāgh;;;;22.883;87.783;77;125
Lakeville;;;ليكفيل|Лейквилл;44.65;-93.243;172;259
Mujiayingzi;;;;42.117;118.783;34;73
West Allis;;;ويست أليس|Вест Алис;43.017;-88.007;172;259
Yame;;;;33.228;130.649;84;132
Poonamalle;;;;13.049;80.115;77;125
Tynemouth;;;;55.018;-1.426;58;101
Akim Oda;;;Ода;5.927;-0.986;61;105
Dubna;Дубна;;دوبنا;56.74;37.186;143;103
Redmond;;;ردموند|Редмонд;47.674;-122.122;172;265
Motril;;;موتريل|Мотрил;36.751;-3.518;52;93
Kinokawa;;;كينوكاوا|Кинокава;34.27;135.41;84;132
Keonjhargarh;;;;21.632;85.597;77;125
Tacuarembó;;;تاكواريمبو|Такуарембо;-31.719;-55.979;173;270
Dingjia;;;;29.409;106.142;34;73
Mene Grande;;;;9.846;-70.927;175;273
Lokoja;;;Lairdstown|Lokodzha|لوكوجا|Локоджа;7.797;6.74;122;185
Canoga Park;;;;34.201;-118.598;172;265
Cupertino;;;كوبيرتينو|Купертино;37.323;-122.032;172;265
Bhadravati;;;;20.1;79.114;77;125
Ualog;;;;10.574;123.393;132;195
Langzhong;;;;31.55;105.994;34;73
Ciudad Hidalgo;;;Сьюдад-Идальго;19.69;-100.555;116;169
Taylorsville;;;تايلورزفيل|Тейлорсвилл;40.668;-111.939;172;266
Takaishi;;;;34.517;135.433;84;132
Liancheng;;;;25.718;116.749;34;73
Jiangbei;;;;29.728;106.635;34;73
Moramanga;;;;-18.949;48.23;105;159
Bristol;;;بريستول|Бристол;41.672;-72.949;172;260
Moore;;;مور|Мур;35.34;-97.487;172;259
Gardena;;;جاردينا|Гардена;33.888;-118.309;172;265
Longgang;;;;37.652;120.331;34;73
Itapecuru Mirim;;;;-3.393;-44.359;20;39
Petaluma;;;بيتالوما|Петалума;38.232;-122.637;172;265
Fethiye;;;Fethieh|Fethiye-Calis|فتحية|Фетхие;36.64;29.128;166;252
Bensalem;;;;40.105;-74.951;172;260
District of Taher;;;;36.772;5.898;46;87
Zacapa;;;Сакапа;14.969;-89.527;66;110
Hereford;;;هرفورد|Херефорд;52.057;-2.715;58;101
Matera;;;Матера;40.666;16.605;81;129
Midelt;;;;32.685;-4.745;102;156
Grand Junction;;;غراند جنكشن|Гранд Джънкшън;39.064;-108.551;172;266
Taitou;;;;37.027;118.634;34;73
Świdnica;;;Свидница;50.844;16.489;134;197
Cruz das Almas;;;;-12.67;-39.102;20;41
Olbia;;;Ольбия;40.923;9.498;81;129
Mangochi;;;Мангочи;-14.478;35.264;115;168
Gushu;;;;31.561;118.481;34;73
Sanyōonoda;;;;34.032;131.16;84;132
Panruti;;;;11.777;79.553;77;125
Al Burj;;البرج;Burg|Burj al-Barlus;31.582;30.981;49;90
Fenshui;;;;30.72;108.083;34;73
Mirdif;;مردف;;25.224;55.414;0;0
Casper;;;كاسبر|Каспер;42.867;-106.313;172;266
Monze;;;;-16.271;27.477;180;276
Setia Tropika;;;;1.546;103.718;117;179
Shimotsuke;;;شيموتسوكا|Симоцуке;36.413;139.866;84;132
Wujing;;;;36.45;118.4;34;73
Opava;;;أوبافا|Опава;49.939;17.903;41;82
Ilkal;;;;15.959;76.114;77;125
Rowlett;;;;32.903;-96.564;172;259
Vejle;;;فيلي|Вейле;55.709;9.536;44;85
Chełm;;;Хелм;51.143;23.472;134;197
Cogan;;;Кармен;10.593;124.018;132;195
Kīratpur;;;;29.507;78.206;77;125
Wucheng;;;;29.601;118.175;34;73
Cristalina;;;Кристалина;-16.768;-47.615;20;44
Yuxia;;;;34.062;108.629;34;73
Trinidad;;;Тринидад;21.8;-79.983;37;78
Tahara;;;تاهارا|Тахара;34.668;137.267;84;132
Runan;;;;33.0;114.346;34;73
Parkent;Паркент;;Пәркәнт|Parkentas;41.294;69.676;174;272
Vrindāvan;;;Вриндаван;27.581;77.697;77;125
Douane;;;;36.448;10.756;165;251
Kodungallūr;;;;10.233;76.195;77;125
Penedo;;;;-10.29;-36.586;20;37
Bandar-e Kangān;;;Bandar-e Kangan|KNR|Kangan;27.834;52.063;79;127
Vavuniya;;;Вавуния;8.751;80.497;95;149
Ech Chettia;;;Ech Chetia;36.196;1.255;46;87
Zhijiang;;;;30.421;111.753;34;73
Rosenheim;;;Розенхайм;47.856;12.122;42;83
Nagakute;;;;35.173;137.057;84;132
Nedumangād;;;;8.603;77.001;77;125
Stroud;;;Страуд;51.75;-2.2;58;101
Gucheng;;;;36.953;118.762;34;73
Bambang;;;;16.387;121.107;132;195
Taozhuang;;;;34.85;117.333;34;73
Tczew;;;Тчев;54.092;18.778;134;197
Sandaohezi;;;;44.326;85.62;34;74
Pokrovsk;;;Покровск;48.28;37.177;170;256
Hpākān;;;;25.614;96.315;108;162
Ābyek;;;Abiak|Abiak Sarai|Abyek;36.04;50.531;79;127
Sennan;;;;34.348;135.268;84;132
Laascaanood;;;Laascanood|Laaskaanud|لاسكانود|Лааскаануд;8.477;47.36;153;239
Yongbei;;;;26.646;100.781;34;73
Halesowen;;;Хейлсовен;52.449;-2.049;58;101
La Mesa;;;لا ميسا|Ла Меса;32.768;-117.023;172;265
Waterford;;;واترفورد|Вотерфорд;52.258;-7.112;75;123
Pine Hills;;;;28.558;-81.453;172;260
Martínez de la Torre;;;;20.071;-97.061;116;169
Kuwait City;Эль-Кувейт;مدينة الكويت;Al Kuwait|Al Kuwayt|Al-Kuwait;29.367;47.974;91;139
Melbourne City Centre;;;;-37.815;144.967;7;22
Zushi;;;;35.295;139.578;84;132
Pavlovskiy Posad;Павловский Посад;;;55.782;38.65;143;103
Hyūga;;;;32.423;131.641;84;132
Dazeshan;;;;36.989;119.922;34;73
Ibitinga;;;;-21.758;-48.829;20;44
Bela Vista;;;;-23.561;-46.648;20;44
São Borja;;;Сан-Борха;-28.661;-56.004;20;44
Sarāvān;;;Saravan|سراوان;27.371;62.331;79;127
Monte Alegre;;;Монти-Алегри;-2.001;-54.081;20;40
Villa Vicente Guerrero;;;;19.121;-98.166;116;169
Nzagi;;;;-8.385;15.301;4;4
Hurlingham;;;هورلينغهام|Хурлингем;-34.59;-58.629;5;5
Zhujiajiao;;;Чжуцзяцзяо;31.108;121.057;34;73
Wuzhen;;;;30.745;120.485;34;73
Gamonal;;;;42.357;-3.673;52;93
Santutxu;;;;43.253;-2.916;52;93
Juan-les-Pins;;;جوان لي بان|Жюан-ле-Пен;43.569;7.113;56;99
Chelsea;;;تشيلسى|Челси;51.488;-0.169;58;101
Bangaon;;;;25.867;86.512;77;125
Mbale;;;;0.082;34.721;85;133
Néma;;النعمة;An Naʻmah|An Na‘mah|EMN|Нема;16.617;-7.256;112;165
Colonia Nativitas;;;;19.381;-99.137;116;169
Putra Heights;;;;2.994;101.573;117;179
Ara Damansara;;;;3.119;101.587;117;179
Bukit Indah;;;;1.48;103.66;117;179
Faruka;;;Farooka;31.886;72.414;133;196
Sviblovo;Свиблово;;;55.85;37.633;143;103
Ostankinskiy;Останкинский;;;55.83;37.616;143;103
Bensonhurst;;;Бенсонхерст;40.602;-73.994;172;260
Coney Island;;;كوني آيلاند|Кони-Айленд;40.578;-73.994;172;260
Rancho Penasquitos;;;;32.959;-117.115;172;265
Valley Glen;;;;34.186;-118.42;172;265
Vinhomes Ocean Park;;;;20.995;105.947;176;247
Temerluh;;;Temerloh;3.451;102.418;117;179
Boyolali;;;Bajalali|Bajalili|Bojolali;-7.533;110.596;74;118
Ksar el Boukhari;;;Boghari|Borhari;35.889;2.749;46;87
Ekpoma;;;;6.743;6.14;122;185
Nag Hammâdi;;نجع حمادى;Chinovoskion|Gebel el Hagif|Nag Hamadi;26.049;32.241;49;90
Sengkang;;;Singkang;-4.128;120.03;74;119
Dayr al Balaḩ;;دير البلح;Belar|Dayr al Balah|Deir el-Balah;31.418;34.349;136;199
Ferizaj;;;Ferezaj|Ferizovic|فيريزاج|Феризай;42.371;21.155;177;207
Esfarāyen;;;Esfarayen|Meyanabad|Mianabad;37.076;57.51;79;127
Azrou;;أزرو;Azru|Азру;33.434;-5.221;102;156
Aş Şāliḩīyah al Jadīdah;;الصالحية الجديدة;As Salihiyah al Jadidah|As-Salihiyyah al-Jadidah;30.631;31.939;49;90
Lamongan;;;;-7.117;112.417;74;118
Nabarūh;;نبروه;Nabaroh|Nabaruh;31.098;31.303;49;90
Mikhaylovsk;Михайловск;;;45.131;42.027;143;103
Kotlas;Котлас;;كوتلاس;61.257;46.654;143;103
Oltinko‘l;;;Altynkul'|Altynkul’|Oltinkoʻl|Oltinkul;43.069;58.904;174;271
Ābādeh;;;Abadeh|آباده;28.835;53.173;79;127
Abadeh;;;Abade|آباده|Абаде;31.161;52.651;79;127
Al Warqaa;;;;25.193;55.42;0;0
Umm Al Quwain City;;أم القيوين;Oumm al Qaiwain|Um al Kawain|Um al Quweim|Умм-аль-Кувейн;25.565;55.555;0;0
Dilling;;;Ad Dalanj|Диллинг;12.05;29.65;146;232
Verkhnyaya Pyshma;Верхняя Пышма;;فيرخنيايا بيشما;56.97;60.582;143;208
As-Suwayda;;السويداء;Al-Sueyda|As Sougouainta|As Suwaydah|Ес-Сувейда;32.709;36.57;157;243
Talnakh;Талнах;;;69.487;88.397;143;218
Simpang Renggam;;;Simpang Rengam;1.825;103.311;117;179
Mbera;;;;15.856;-5.791;112;165
Zarand;;;زرند;30.813;56.564;79;127
Goz Beida;;;Goz-Beida|Goz-Bejda|قوز ألبيض|Гоз-Бейда;12.226;21.41;159;245
Golpāyegān;;;Golpayagan|Golpayegan|Gulpaigan;33.454;50.288;79;127
Torbat-e Jām;;;Torbat-e Jam|Torbat-e Sheykh Jam|Turbat-i-Shaikh Jam|تربت جام;35.244;60.623;79;127
Baki;;;;-7.613;110.784;74;118
Mikhaylovka;Михайловка;;ميخايلوفكا;50.062;43.233;143;209
Solnechnogorsk;Солнечногорск;;سولنتشنوغورسك;56.175;36.971;143;103
Ardakān;;;Ardakan|Ardekan;32.31;54.017;79;127
Menzel Bourguiba;;منزل بورقيبة;Bourguiba|Ferryville|Manzil Bu Ruqaybah;37.154;9.786;165;251
Tessaoua;;;;13.757;7.987;121;184
Er Roseires;;الروصيرص;Ar Roseris|Ar Rusayris|Ar Ruseris|Эр-Росейрес;11.866;34.387;146;232
Arsen’yev;Арсеньев;;;44.157;133.273;143;224
Ṣāleḥīeh;;;Shahrak-e Salehabad;35.505;51.191;79;127
Kampong Dungun;;;Dungun|Kampong Dungan;3.217;101.317;117;179
Mnihla;;;;36.848;10.111;165;251
Padangpanjang;;;Padangpandjang|Pandangrandjang;-0.456;100.405;74;118
Glogovac;;;Drenas|Drenasi|Gllogoc|Глоговац;42.628;20.894;177;207
Guerara;;;Guerrara|Guerrera;32.792;4.499;46;87
Ouled Djellal;;أولاد جلال;Oulad Djellal|Oulad Jellal|Улед-Джеллаль;34.43;5.061;46;87
Uzlovaya;Узловая;;أوزلوفايا;53.984;38.16;143;103
Weleri;;;;-6.971;110.067;74;118
Al Ḩāmūl;;الحامول;Al Hamul|El-Hamul;31.311;31.148;49;90
Larbaâ;;;Arba|El-Arba|L'Arba|Ларба;36.565;3.154;46;87
Korçë;;;Corce|Coritsa|Coritza|قورتشة|Корча;40.619;20.781;2;2
Kırklareli;;;Kirk Kilise|Kirk Kilisse|Kirk-Kilissa|قرقلر ايلي|Кыркларели;41.735;27.225;166;252
Arzew;;أرزيو;Arzen|Arzeu;35.85;-0.318;46;87
Ar Rumaythīyah;;الرميثية;Ar Rumaythiyah|Rumaithiya;29.312;48.074;91;139
Serian;;;Serian Bazaar;1.167;110.567;117;180
Simpang Empat;;;Semanggol|Simpang Ampat;4.95;100.633;117;179
Volzhsk;Волжск;;;55.867;48.359;143;103
Jatiwangi;;;Djatiwangi;-6.734;108.263;74;118
Baekrajan;;;Bae|Beh;-6.767;110.854;74;118
Al Wāsiţah;;;Al Wasitah|El Wasta|Wasta;29.338;31.206;49;90
Kogalym;Когалым;;كوغاليم;62.265;74.479;143;208
Ksar;;;;18.099;-15.957;112;165
Ash Shāmīyah;;الشامية;Ash Shamiya|Ash Shamiyah|Shamiya;31.963;44.601;78;126
Harsīn;;;Harsin;34.272;47.586;79;127
Ālbū Kamāl;;البو كمال;Abou Kemal|Abu Kamal|Abu Kemal|Абу-Камаль;34.452;40.919;157;243
Krymsk;Крымск;;كريمسك;44.926;37.99;143;103
Maulavi Bāzār;;;Maulavi Bazar|Maulvi Bazar|Moulvi Bazar;24.489;91.771;11;27
Kentau;Кентау;;Kentaou|Kentaw|كنتاو;43.517;68.505;92;144
Cheremkhovo;Черемхово;;;53.147;103.082;143;221
El Menia;;المنيعة;Al-Mania|ELG|Ehl'-Golea|Эль-Мения;30.576;2.884;46;87
Halabja;;حلبجة;Halabdscha|Halabdza|Халабджа;35.178;45.986;78;126
Kaffrine;;;Kaffrin|كافرين|Каффрин;14.106;-15.551;152;238
Garoowe;;;GGR|Garoe|غاروه|Гарове;8.402;48.483;153;239
Kota Sambas;;;;1.363;109.301;74;122
Kolaboui;;;;10.796;-14.4;63;107
Bergama;;;Pergam|Pergame|Пергам;39.121;27.181;166;252
Boufarik;;;QFD;36.574;2.912;46;87
Chitral;;;CJL|Chetrar|Читрал;35.852;71.786;133;196
Anamur;;;Anemur|Anemurium|آنامور|Анамур;36.075;32.837;166;252
Mafraq;;المفرق;Al Mafraq|Al-Mafrak|Ehl'-Mafrak|Эль-Мафрак;32.343;36.208;83;131
Zhigulëvsk;Жигулёвск;;;53.403;49.511;143;210
Kāmyārān;;;Kamyaran;34.795;46.937;79;127
Borūjen;;;Amrujan|Beroojen|Borujan|بروجن;31.965;51.287;79;127
As Sawānī;;;;32.717;13.067;101;155
Nūrābād;;;Nurabad|نور آباد;30.114;51.522;79;127
Dehdasht;;;Dehdast|Kuhgiluyeh|دهدشت;30.793;50.565;79;127
Jahangira;;;Dzehangira|Dzhakhangira|Джахангира;33.964;72.221;133;196
Sokol’niki;Сокольники;;;55.802;37.672;143;103
Sokol;Сокол;;;55.8;37.517;143;103
Reyhanlı;;;Airandji|Airanndji|Airinge|الريحانية|Рейханлы;36.268;36.567;166;252
Haripur;;;Kharipur|Харипур;33.998;72.935;133;196
Roslavl’;Рославль;;;53.954;32.864;143;103
Bayt Lāhyā;;بيت لاهيا;Bayt Lahiya|Bayt Lahiyah|Bayt Lahya;31.546;34.495;136;199
Purbalingga;;;Poerbalingga|Poerbolinggo;-7.388;109.364;74;118
Umm Ruwaba;;أم روابة;Um Ruaba|Um Ruwwaba|Умм-Руваба;12.906;31.216;146;232
Fana;;;;12.779;-6.956;107;161
Battir;;;Beitar Illit|Betar;31.7;35.117;136;124
Malārd;;;Malar|Malard|Melard|ملارد;35.666;50.977;79;127
Jamrud;;;Dzamrud|Dzhamrud|جمرود|Джамруд;34.002;71.38;133;196
Borovichi;Боровичи;;بوروفيتشي;58.394;33.919;143;103
Dörtyol;;;Dortyol;36.839;36.23;166;252
Sukuta;;;Dembadu|Sabiji|Сукута;13.41;-16.708;62;106
Balai Pungut;;;Balaipoengoet;1.059;101.291;74;118
Chernaya Rechka;Черная речка;;;59.986;30.303;143;103
Boudouaou;;بودواو;Alma|L'Alma;36.727;3.41;46;87
Pul-e Khumrī;;;Pol-e Khomri|Poul-e Khoumri|Pul'-i-Khumri|Пул-е Хумри;35.945;68.715;1;1
Fier;;;Fearica|Fieri|فيير|Фиер;40.725;19.558;2;2
Kaédi;;كيهيدي;KED|Kaedi|Kaedis|Каэди;16.151;-13.506;112;165
Mendaha;;;Mandahara|Mendahara;-1.016;103.593;74;118
Kūt-e ‘Abdollāh;;;Kut Abdullah|Kut ʻAbdollah|Kut-e ʻAbdollah;31.239;48.656;79;127
Sleman;;;Suleman;-7.716;110.356;74;118
Kirishi;Кириши;;كيريشي;59.474;32.04;143;103
Gölcük;;;Geulzuk|Goelcuek;40.715;29.818;166;252
Dongola;;دنقلا;Ciutat de Dongola|DOG|Dangola|Донгола;19.182;30.477;146;232
Pandak;;;;-7.913;110.294;74;118
Al Badārī;;البداري;Al Badari|El Badari;26.993;31.416;49;90
Ezhva;Эжва;;;61.813;50.728;143;103
Barabai;;;;-2.583;115.383;74;119
Liski;Лиски;;ليسكي;50.982;39.504;143;103
Kuala Selangor;;;Kuala-Selangor|Selangor|Куала-Селангор;3.35;101.25;117;179
Bolvadin;;;;38.711;31.049;166;252
Tirhanimîne;;;;35.236;-3.955;102;156
Zarrīn Shahr;;;Qalʻeh Riz|Riz|Riz-e Lanjan;32.391;51.377;79;127
Berrouaghia;;;Berrouarhia;36.135;2.911;46;87
Aïn Touta;;;Ain Touta|Mac Mahon;35.377;5.9;46;87
Asadābād;;;Asadabad|Asadabada|اسد آباد|Асадабада;34.782;48.12;79;127
Zile;;;Zil|Зил;40.303;35.886;166;252
Kampung Bukit Baharu;;;Kampong Bukit Baru;2.215;102.285;117;179
Kawm Ḩamādah;;كوم حماده;Kawm Hamadah|Kom Hamada;30.761;30.7;49;90
Shibirghān;;;Chibirchan|Markaz-e Wilayat-e Shibirghan|Schibirgan|شبرغان|Шибирган;36.668;65.753;1;1
Hashtgerd;;;Ashjird|Hashtjerd;35.962;50.68;79;127
'Ārdamatā;;;;13.475;22.485;146;232
My Drarga;;;;30.377;-9.473;102;156
Dakhla;;;Dajla|Villa Cisneros;30.411;-9.553;102;156
At Tall;;التل;Al-Tal|Ett Tell;33.61;36.311;157;243
Amuntai;;;Amoentai;-2.418;115.249;74;119
Eminönü;;;Ehminjonju|Saray|Seraglio|Эминёню;41.018;28.971;166;252
Vyaz’ma;Вязьма;;;55.21;34.297;143;103
Besuki;;;Besoeki;-7.734;113.698;74;118
Oued Rhiou;;وادي رهيو;Inkermann|Oued Riou;35.961;0.919;46;87
Ksar Hellal;;;Kassar el Hal|Kesser el Hal;35.648;10.89;165;251
Beledweyne;;;BLW|Balad Weyn|Belai-Wen|بلد وين|Беледвейне;4.736;45.204;153;239
Bozüyük;;;Bozoyuk|Bozujuk|Bozuyuk;39.908;30.037;166;252
Taliwang;;;Talavang;-8.745;116.853;74;119
Wedi;;;Wed;-7.743;110.579;74;118
Djemmal;;جمال;Djemal|Djemmel|Джамаль;35.622;10.757;165;251
Aïn Defla;;عين الدفلة;Ain Defla|Duperre|Ehjn-Defla|Эйн-Дефла;36.264;1.968;46;87
Kas;;;;12.51;24.285;146;232
Nazarovo;Назарово;;نازاروفو;56.011;90.417;143;218
Hulu Langat;;;Ulu Langat;3.114;101.814;117;179
Rāmganj;;;Ramganj|Ratanpur;23.101;90.85;11;27
Klimovsk;Климовск;;كليموفسك;55.364;37.53;143;103
Zouérat;;الزويرات;Az Zuwayrat|Azuwayrat|OUZ|Зуэрат;22.735;-12.471;112;165
Drean;;;Mondovi;36.685;7.751;46;87
Ābyek;;;Abiak;36.067;50.55;79;127
Narail;;;Aladatpur|Narajl|Нарайл;23.155;89.495;11;27
Lesnoy;Лесной;;;57.62;63.078;143;208
Rybatskoye;Рыбацкое;;;59.839;30.499;143;103
Eqbālīyeh;;;Eqbaliyeh|Soltanabad|Soltanabad-e Eqbaliyeh;36.231;49.925;79;127
Cepu;;;CPF|Chepu;-7.147;111.591;74;118
Uritsk;Урицк;;;59.839;30.175;143;103
Sharifabad;;;Hajian ki Dhok;33.434;73.363;133;196
Zamoskvorech’ye;Замоскворечье;;;55.733;37.633;143;103
Pokrovskoye-Streshnëvo;Покровское-Стрешнёво;;;55.808;37.458;143;103
Berëzovskiy;Берёзовский;;;55.67;86.275;143;217
Waterloo;;;Gouoterlou|Uoterlu|Vaterloo|واترلو|Ватерлоо;8.339;-13.071;151;237
Dompu;;;Dompo|Dompoe;-8.537;118.463;74;119
Reghaïa;;;La Reghaia|La Reghia-Alma|Reghaia;36.736;3.34;46;87
Al Khafjī;;;Al Khafji|Ra's al Khafji;28.439;48.491;145;231
Sangarédi;;;Sangaredi|Sangarehedi|Sangaridi;11.1;-13.767;63;107
Bandar Labuan;;;;5.283;115.254;117;180
Boghni;;بوغني;Boghari|Borhni;36.542;3.953;46;87
Al Mayādīn;;الميادين;Al Mayadin|Al-Mayadeen|Audattha;35.02;40.452;157;243
Belorechensk;Белореченск;;بيلوريتشينسك;44.77;39.872;143;103
Dumyāţ al Jadīdah;;دمياط الجديدة;Dumyat al Jadidah;31.435;31.675;49;90
Chelghoum el Aïd;;;Chateaudun|Chateaudun de Rhumel|Chateaudun-du Rummel;36.163;6.167;46;87
Pirojpur;;;Perijpur|Perojpur Municipality;22.58;89.975;11;27
Bukit Tengah;;;;5.346;100.439;117;179
Ain El Aouda;;;Ain el Aouda|Ain el Apuda;33.803;-6.795;102;156
Javānrūd;;;Javanrud|Juanru|Qalʻa Juanrud|جوانرود;34.807;46.491;79;127
Az̧ Z̧a‘āyin;;الزعيم;Ad Daʻayin|Al Daʻain|Al Da‘ain|Аз-Заайин;25.577;51.483;139;204
Bahlā’;;بهلاء;Bahla'|Bahlah;22.979;57.305;128;191
Krasnokamensk;Краснокаменск;;كراسنوكامنسك;50.093;118.032;143;225
Dullewala;;;Dull-wali|Dullewali;31.834;71.436;133;196
Pir Jo Goth;;;Kingri|Pir Goth;27.592;68.618;133;196
Pemangkat;;;Pamangka|Pamangkat;1.167;108.967;74;121
Dhanmondi;;;;23.74;90.385;11;27
Kupchino;Купчино;;;59.859;30.388;143;103
Koumra;;;Koumbra|Коумра;8.916;17.55;159;245
As Sāḩil;;الساحل;As Sahil|As-Sahil|El Sahil;27.063;31.344;49;90
Diffa;;;Difa|ديفا|Диффа;13.315;12.611;121;184
Altuf’yevskiy;Алтуфьевский;;;55.883;37.583;143;103
Şabbāshahr;;;Qasemabad|Sabbashahr|صباشهر;35.58;51.114;79;127
Bandar-e Torkaman;;;Bandar Shah|Bandar-e Shah|بندر تركمن;36.901;54.072;79;127
Timashyovsk;Тимашёвск;;;45.617;38.945;143;103
Severomorsk;Североморск;;سفيرومورسك;69.069;33.408;143;103
Pandamaran;;;;3.011;101.421;117;179
Domodedovo;Домодедово;;دوموددوفو;55.442;37.754;143;103
Chenārān;;;Chanaran|Chenaran|Chinaran;36.645;59.121;79;127
Pīshvā;;;Pichva|Pishva|Pishyan;35.308;51.727;79;127
Vyshniy Volochëk;Вышний Волочёк;;;57.589;34.569;143;103
Al Ibrāhīmīyah;;الإبراهيمية;Al Ibrahimiyah|El-Ibrahimiya|Ibrahimiya;30.719;31.563;49;90
Mongo;;;MVO|Munqu|منقو|Монго;12.185;18.688;159;245
Markala;;;Marakala;13.684;-6.074;107;161
Assi Bou Nif;;;Hassi Bou Nif;35.692;-0.499;46;87
Charikar;;;Caharikar|Carikar|Carikaras|Чарикар;35.014;69.171;1;1
Al Marāghah;;المراغة;Al Maraghah|El Maragha;26.7;31.605;49;90
Safaga;;سفاجا;Bur Safaga|Bur Safajah|Port Safaga|Сафага;26.749;33.939;49;90
Kongoussi;;;Kongusi|كونغوسي|Конгуси;13.326;-1.535;13;29
Anapa;Анапа;;أنابا;44.895;37.316;143;103
El Kef;;الكاف;Al Kaf|Chakbanaria|Chikka Benar|Эль-Кеф;36.174;8.705;165;251
Buguruslan;Бугуруслан;;بوغوروسلان;53.655;52.442;143;208
Menemen;;;Distretto di Menemen|Menemeni|Менемен;38.608;27.069;166;252
Chortoq;Чартак;;Chartak|Chertak;41.069;71.824;174;272
Sampang;;;Sampand;-7.187;113.239;74;118
Fryazevo;Фрязево;;;55.733;38.465;143;103
Silivri;;;Selibria|Selymbria|Siliviri;41.074;28.246;166;252
Ar Rastan;;الرستن;Al-Rastan|Arethousa;34.927;36.732;157;243
Tanjungagung;;;Tandjoengagoeag|Tandjoengagoeng|Tandjungagung;-3.937;103.805;74;118
Al Sajaah;;;;25.315;55.632;0;0
Lahbab;;لهباب;Lehbab;25.038;55.591;0;0
‘Izbat ‘Alī as Sayyid;;عزبة علي السيد;;31.157;30.148;49;90
Nāyf;;نايف;Naif|Nayf;25.271;55.303;0;0
Ben Jerrar;;;Ben Jarrar Ait Amira|Ben Jerra;30.262;-9.504;102;156
Bitlis;;;Bages|Bagesh|Bidlis|بتليس|Битлис;38.401;42.108;166;252
'Alī Ābād-e Katūl;;;Aliabad|Алиабад;36.91;54.867;79;127
Bordj el Bahri;;ماتيفو;Cap Matifou|Matifou;36.791;3.25;46;87
Adilcevaz;;;Adeljivaz|Adildzhevaz|عادالجواز|Адилджеваз;38.799;42.732;166;252
Bandar-e Genāveh;;;Bandar Ganaveh|Bandar-e Ganaveh|Bandar-e Genaveh;29.579;50.517;79;127
Kota Tinggi;;;Bandar Kota Tinggi|Kota Tuiggi;1.738;103.9;117;179
Yartsevo;Ярцево;;;55.065;32.697;143;103
Pabbi;;;;34.01;71.794;133;196
Krasnokamsk;Краснокамск;;كراسنوكامسك;58.079;55.756;143;208
Ergani;;;Arghana|Ehgrani|Эграни;38.269;39.754;166;252
Ridder;Риддер;;Лениногорск|Ріддер|Leninogor|Leninogorsk|Ridderskiy|Rideras|ريدر;50.345;83.516;92;144
Bau;;;;1.417;110.15;117;180
Kahnūj;;;Kahnuj;27.94;57.7;79;127
Ţūkh;;طوخ;Toukh|Toukkh|Tuch|Тух;30.355;31.201;49;90
Zabīd;;زبيد;Zabid|Zebid|Забид;14.195;43.315;178;274
Niono;;;Нионо;14.251;-5.987;107;161
Terbanggi Besar;;;Terbanggi-besar;-4.879;105.218;74;118
Lalian;;;;31.825;72.801;133;196
Qabula;;;Qabala;30.178;73.065;133;196
Pir Mahal;;;;30.767;72.435;133;196
Tarhuna;;;El-Buerat|El-Ubberat|Gasr Tarhuna|Тархуны;32.435;13.633;101;155
Al ‘Azīzīyah;;العزيزية;Al 'Aziziyah|Al Aziziya|Al Aziziyah|Эль-Азизия;32.532;13.018;101;155
Mithi;;;Mitti;24.737;69.797;133;196
Mansoûra;;;Mansoura|Mansourah|Mansura|Мансура;34.862;-1.339;46;87
Fryazino;Фрязино;;;55.961;38.046;143;103
Zarinsk;Заринск;;زارينسك;53.708;84.943;143;216
Erbaa;;;Ehrba|Herek|Эрба;40.669;36.568;166;252
Tavşanlı;;;Taushanli|Tavsanli;39.542;29.499;166;252
Sandwīp;;;Sandvip|Sandwip|Сандвип;22.514;91.455;11;27
Nyagan;Нягань;;;62.141;65.394;143;208
Sar-e Pul;;;Sar-e Pol|Sar-e Poul|Сари Пул;36.215;65.932;1;1
Ad Darwa;;;Deroua|Derroua;33.375;-7.536;102;156
Dobo;;;DOB;-5.761;134.234;74;120
Kimry;Кимры;;كيمري;56.875;37.36;143;103
Ar Riqqah;;الرقة;Al-Riqqah|Reqqa;29.146;48.095;91;139
Sātkania;;;Satkania;22.076;92.05;11;27
Levoberezhnyy;Левобережный;;;55.865;37.473;143;103
Al Aaroui;;;Mont Arrouit|Mont-Aroui;35.011;-3.009;102;156
Nioro;;;NIX|Nioro du Sahel;15.231;-9.594;107;161
Kepanjen;;;Kepandjen;-8.13;112.573;74;118
Gjilan;;;Gilan|Gillan|جيلان|Гилан;42.46;21.47;177;207
Meybod;;;Maibud|ميبد;32.25;54.017;79;127
Sa'dah;;صعدة;Caadah|SYE|Sa'da|Сада;16.94;43.764;178;274
Blora;;;;-6.97;111.419;74;118
Mahdia;;المهدية;Africa|Al Mahdiyah|Al Mantigia|Махдия;35.505;11.062;165;251
Orhangazi;;;Pazarkoy;40.489;29.309;166;252
Baljurashi;;بلجرشي;Baljarshi|Baljurshi;19.859;41.557;145;231
Léo;;;Leo|Lev|XLU|ليو|Лев;11.1;-2.107;13;29
Būlāq Abū al ‘Ilā;;بولاق;Boulac|Boulak|Boulaq;30.06;31.231;49;90
Ijebu-Jesa;;;Ijebu-Ijesa|Ijebu-Ijesha;7.683;4.818;122;185
Vidnoye;Видное;;;55.552;37.709;143;103
Qoryooley;;;Coriole|Coriolei|Koriolay;1.788;44.53;153;239
Kasba Tadla;;;Kasbah Tadla|Tadla;32.598;-6.268;102;156
En Nedjma;;;Chteibo|L'Etoile;35.648;-0.57;46;87
Shahr-e Bābak;;;Shahr Babak|Shahr-e Babak|Shahr-i-Babak;30.116;55.119;79;127
Takāb;;;Takab|Takan Tepe;36.401;47.113;79;127
Ksar Chellala;;;Chellala|Chellala-Reibell;35.212;2.319;46;87
Sūsangerd;;;Dasht-e Azadegan|Dasht-i-Mishan|Dashte' Mishan;31.564;48.19;79;127
Jendouba;;جندوبة;Dzhenduba|Jenduba|Джендуба;36.501;8.78;165;251
Nurafshon;Нурафшан;;Tŭytepa|Нурафшон|Нурәфшан|Тойтепа|Nurafshan|Nurafson|Toi-Tjube|Toi-Tyube|Tojtepa|نورافشون;41.032;69.363;174;272
Bol;;;Bol I|Bol'|بول|Боль;13.467;14.714;159;245
Patiya;;;Patia;22.295;91.979;11;27
Kangāvar;;;Kangavar;34.504;47.965;79;127
Gopālganj;;;Gopalganj;23.223;90.06;11;27
Tulun;Тулун;;تولون;54.568;100.577;143;221
Balţīm;;بلطيم;Baltim;31.556;31.089;49;90
Kabbasin;;قباسين;Koulessine|Koulissine|Qabbasin;36.433;37.569;157;243
Qulsary;Кульсары;;Құлсары|Kol'sary|Kul'sari|Kul'sary;46.953;54.02;92;143
Aïn Oulmene;;;Ain Oulmene|Colbert;35.923;5.296;46;87
Bejaâd;;;;32.771;-6.392;102;156
Krujë;;;Akcehisar|Croia|Cruja|كروجا|Круя;41.509;19.793;2;2
Bargny Guèdj;;;Bargny Guedj|Guedj;14.687;-17.228;152;238
Bargny Ngoude;;;;14.694;-17.235;152;238
Comal;;;Chiomal|Chomal;-6.905;109.535;74;118
Seydişehir;;;Seydisehir;37.419;31.845;166;252
Ivanteyevka;Ивантеевка;;;55.971;37.921;143;103
Sidi Taibi;;;;34.187;-6.682;102;156
Khalkhāl;;;Harau|Harowabad|Herau|خلخال;37.618;48.529;79;127
Kot Mumin;;;Kot Mamin|Kot-Moman;32.188;73.03;133;196
Tadmur;;تدمر;PMS|Pal'mira|Palmira|Палмира;34.562;38.284;157;243
Ţarīf Kalbā;;;Tarif Kalba;25.07;56.331;0;0
Ubauro;;;اباؤرو|Убауро;28.164;69.731;133;196
Gombong;;;;-7.607;109.514;74;118
Az̧ Z̧ulayl;;الضليل;Ad Dalil|Ad Dulayl|Az Zalil;32.121;36.28;83;131
Birkat as Sab‘;;بركة السبح;Birkat as Sabʻ|Birket el-Sabʻ;30.629;31.082;49;90
Kosonsoy;Касансай;;Kasansay|Kassan-Sai|Kassansay;41.249;71.547;174;272
Gurlan;Гурлен;;Гурлан|Gurlek|Gurlen;41.841;60.393;174;271
Babīlā;;ببيلا;Bab Bila|Babila;33.471;36.331;157;243
Donetsk;Донецк;;;48.337;39.952;143;103
Padang Serai;;;;5.513;100.554;117;179
Gelendzhik;Геленджик;;غيلينجيك;44.58;38.066;143;103
Rajanpur;;;;29.104;70.33;133;196
Mao;;;AMO|ماؤ|Мао;14.123;15.312;159;245
Sidikalang;;;;2.749;98.313;74;118
Oshnavīyeh;;;Ashnooyeh|Oshnaviyeh|Oshnovie|اشنويه|Ошнуйе;37.04;45.098;79;127
Merzifon;;;Marsivan|Phazemon|Мерзифон;40.873;35.463;166;252
Al Ḩusaynīyah;;الحسينية;Al Husayniyah|Al Huseiniya|El Huseiniya;30.862;31.918;49;90
Lytkarino;Лыткарино;;ليتكرينو;55.577;37.912;143;103
Sangkapura;;;Sangkapoera;-5.845;112.652;74;118
Tolga;;;Толга;34.722;5.378;46;87
Kingisepp;Кингисепп;;كينغيسيب;59.376;28.614;143;103
Kizlyar;Кизляр;;;43.847;46.71;143;103
Pèlèngana;;;Flangana|Palenguena|Pelengana;13.427;-6.222;107;161
Kawalu;;;Kawaloe;-7.382;108.208;74;118
Zhob;;;Apozai|Fort Sandeman|Fort Sanderman;31.341;69.449;133;196
Khorramdarreh;;;Khorramdareh|Khurramdarreh|خرمدره;36.208;49.195;79;127
Kavaklı;;;Fetekoy|Kavakli|Kavakly|Каваклы;41.093;28.332;166;252
Deçan;;;Decan|Decani|Dekan|Декан;42.54;20.288;177;207
Amahai;;;AHI|Amahei;-3.34;128.92;74;120
Çarşamba;;;Carsamba|Carsampa|Carsanba|Чаршамба;41.199;36.722;166;252
Tūyserkān;;;Tooyserkan|Tuisarkan|Tuysarkan;34.551;48.444;79;127
Matli;;;ماتلى|Матли;25.043;68.656;133;196
Khagrachhari;;;Changrachhari|Khabangpari|Khagrachari|Кхаграчари;23.108;91.97;11;27
Ma'an;;معان;Ahamant|MPQ;30.196;35.734;83;131
Jahanian;;;Jahania;30.039;71.817;133;196
Torbalı;;;Tepekoey|Torbali|Torbaly|Торбалы;38.182;27.335;166;252
Al Khābūrah;;الخابورة;Al Khabura|Al Khaburah|Al-Khabourah;23.971;57.093;128;191
Chusovoy;Чусовой;;تشوسوفوي;58.289;57.813;143;208
Mellit;;;Millit;14.133;25.55;146;232
Otradnyy;Отрадный;;;53.376;51.345;143;210
Déressia;;;Deresia|Deressia;9.76;16.27;159;245
Snezhinsk;Снежинск;;سنجينسك;56.078;60.748;143;208
Jatiroto;;;Djatiroto;-7.883;111.117;74;118
Dogondoutchi;;;Dogonduchi;13.64;4.026;121;184
Bījār;;;Bidzhar|Bijar|بيجار|Биджар;35.867;47.605;79;127
Ali Sabih;;;AII|Ali Sabie|Ali Sabieh|علي صبيح|Али Сабих;11.156;42.712;43;84
Al-Hamdaniya;;قضاء الحمدانية;Al Hamdaniya|Al Hamdaniyah|Al-Hamdaniya District;36.271;43.378;78;126
Aarsâl;;عرسال;Aarsal;34.179;36.421;94;148
Ghazieh;;الغازية;Al Ghaziyah|El Ghaziye|El Rhaziye;33.517;35.369;94;148
Putrajaya;;;;2.935;101.691;117;179
Sri Petaling;;;Bandar Baru Sri Petaling|Seri Petaling;3.069;101.69;117;179
Taman Melati;;;;3.221;101.723;117;179
Kuchai Lama;;;Kuchai|Taman Kuchai;3.085;101.691;117;179
Rawalakot;;;RAZ|Ravalakot|Равалакот;33.858;73.76;133;196
Buni;;;;36.273;72.259;133;196
Novovladykino;Нововладыкино;;;55.85;37.583;143;103
Vatutino;Ватутино;;;55.884;37.691;143;103
Vagonoremont;Вагоноремонт;;;55.9;37.55;143;103
Semënovskoye;Семёновское;;;55.683;37.55;143;103
Novokuz’minki;Новокузьминки;;;55.717;37.783;143;103
Novokhovrino;Новоховрино;;;55.867;37.5;143;103
Nikol’skoye;Никольское;;;55.683;37.483;143;103
Likhobory;Лихоборы;;;55.85;37.567;143;103
Kozhukhovo;Кожухово;;;55.706;37.676;143;103
Kozeyevo;Козеево;;;55.867;37.617;143;103
Akademgorodok;Академгородок;;أكاديمجورودوك;54.852;83.106;143;220
Metrogorodok;Метрогородок;;;55.81;37.787;143;103
Untolovo;Юнтолово;;;60.012;30.209;143;103
‘Ayn al ‘Arab;;عرب بينار;Aarab Peunar|Ain el Aarab|Ajn-ehl'-Arab|Айн-эль-Араб;36.891;38.353;157;243
Merter Keresteciler;;;;41.013;28.886;166;252
Güngören Merter;;;Merter;41.007;28.888;166;252
Tabas;;;Golshan|Gulshan|TCX|طبس|Табас;33.596;56.924;79;127
Chahār Dangeh;;;Chahar Dangeh;35.603;51.31;79;127
Sayanogorsk;Саяногорск;;;53.1;91.407;143;218
Kanash;Канаш;;كاناش;55.51;47.491;143;103
Kabba;;;;7.827;6.075;122;185
Monchegorsk;Мончегорск;;مونتشيغورسك;67.94;32.874;143;103
Niksar;;;Cabeira|Diospolis|Neocaesarea|Никсар;40.592;36.952;166;252
Zaranj;;;Sarandsch|ZAJ|Zaranas|زرنج|Зарани;30.96;61.86;1;1
Falāvarjān;;;Falavar Jan|Falavarjan|Felavarjan|فلاورجان;32.555;51.51;79;127
Chilmāri;;;Chillmari|Chilmari;25.556;89.671;11;27
Keskin;;;Denek|Denekmadeni|Кескин;39.673;33.614;166;252
Labuhan Deli;;;Deli|Laboean Deli|Laboehan;3.879;98.633;74;118
Hadali;;;;32.64;74.569;133;196
Qaşr al Qarabūllī;;قصر القربولي;Castelverde|Gasr Garabulli|Gasr el Gharabulli;32.745;13.715;101;155
Karapınar;;;Karapinar|Sultaniye;37.716;33.551;166;252
Īstgāh-e Rāh Āhan-e Garmsār;;;Istgah-e Garmsar|Istgah-e Rah Ahan Garmsar|Istgah-e Rah Ahan-e Garmsar;35.235;52.309;79;127
Nageswari;;;Nagasewari|Nageshawari|Nageshwari;25.968;89.692;11;27
Uzgen;Узген;;Өзген|Өзгөн|Өзгөн шаары|O'zgan|OEsgoen|OEzcent|OEzgoen|Owzgen|Ozgon;40.77;73.301;86;134
Mut;;;;36.644;33.439;166;252
Satka;Сатка;;ساتكا;55.041;59.047;143;208
Frenda;;;;35.065;1.049;46;87
Koupéla;;;Koupela|Kupela|كوبيلا|Купела;12.179;-0.351;13;29
An Nabk;;النبك;Al-Nabek|En Nebk;34.024;36.728;157;243
Sillanwali;;;Silanvali|سلانوالي|Силанвали;31.825;72.541;133;196
Ruzayevka;Рузаевка;;;54.06;44.949;143;103
Salekhard;Салехард;;سالخارد;66.534;66.61;143;208
Bentong Town;;;;3.522;101.909;117;179
Qayroqqum;;;Қайроққум|Kaikak Kum|Kayrakkum|Kayrakum|Khodzhent|Qayraqqum;40.266;69.796;162;248
Paghmān;;;Paghman|Paghman Palace|Pagman|Пагман;34.588;68.951;1;1
Teluk Panglima Garang;;;Telok Panglima Garang;2.908;101.469;117;179
Rehnān;;;Rahnan|Rehnan|Renan|رنان;32.683;51.602;79;127
Gampengrejo;;;Gampeng|Gampengredja|Gampengredjo;-7.764;112.035;74;118
Sungai Siput;;;Selatan|Sungei Sipid;4.394;101.195;117;179
Verkhnyaya Salda;Верхняя Салда;;فيرخنيايا سالدا;58.045;60.551;143;208
Khān Shaykhūn;;خان شيخون;Khan Cheykoun|Khan Shaykhun|Khan Sheikhun;35.442;36.651;157;243
Sh'īarīah;;;;12.439;25.581;146;232
Pejë;;;Pec|Pecas|Pech|بيجا|Печ;42.659;20.288;177;207
Gatak;;;;-7.591;110.704;74;118
Tanjung Balai;;;TJB|Tandjoengbalai|Tandjung;1.0;103.422;74;118
Osinniki;Осинники;;أوسينيكي;53.604;87.332;143;217
Novyy Turtkul’;;;Novyy Turtkul';41.55;61.017;174;271
Singaparna;;;;-7.351;108.111;74;118
Niah;;;Kampong Niah;3.862;113.715;117;180
Aïn Fakroun;;;Ain Fakroun|Aine Fakroun;35.971;6.874;46;87
Kolokani;;;Kokolani|Колокани;13.574;-8.033;107;161
Al Muteena;;;Muteena;25.274;55.323;0;0
‘Afrīn;;عفرين;Aafrine|Afrin|Afrine;36.512;36.87;157;243
Megion;Мегион;;ميجون;61.034;76.107;143;208
Talinding;;;;13.426;-16.673;62;106
Garmsār;;;Garmsar|Qeshlaq|Qishlaq;35.218;52.341;79;127
Nushki;;;NHS;29.552;66.023;133;196
Gyzylarbat;Кизыл-Арват;;Кизил-Арват|Kizil-Arvat|Kizyl-Arvat|Kyzyl-Arvat|Serdar;38.976;56.276;164;250
Bandar Sri Damansara;;;Sri Damansara City;3.19;101.611;117;179
Torzhok;Торжок;;تورجوك;57.044;34.962;143;103
Panchagarh;;;Pachagar|Pachagarh;26.333;88.558;11;27
Al Badā’i‘ al Wusţá;;;Al Bada'iʻ|Al Bada'iʻ al Wusta|Al Badaeya;25.985;43.737;145;231
Guemar;;;ELU;33.485;6.797;46;87
Asadābād;;;Asadabad|Asadabada|Asadabadas|اسد آباد|Асадабад;34.873;71.147;1;1
Al Qusais 1;;;Al Qusais First;25.279;55.37;0;0
Banyumas;;;Banjoemas|Banjumas;-7.514;109.294;74;118
Kuybyshev;Куйбышев;;كويبشيف;55.448;78.319;143;220
Uttar Char Fasson;;;Dakshin Char Fasson|South Char Fashion;22.226;90.713;11;27
Pameungpeuk;;;;-7.018;107.604;74;118
Kara-Balta;Кара-Балта;;Imeni Mikoyana|Kara-Balty|Karabalto;42.814;73.848;86;134
Sosnovaya Polyana;Сосновая Поляна;;;59.835;30.147;143;103
Berastagi;;;Берастаги;3.195;98.509;74;118
Titao;;;تيتاو|Титао;13.767;-2.067;13;29
Banting;;;;2.814;101.502;117;179
Qillīn;;قلين;Qallin|Qillin;31.047;30.855;49;90
Vsevolozhsk;Всеволожск;;فسيفولوجسك;60.015;30.673;143;103
Bājil;;باجل;Badjil|Bagil|Bajil;15.059;43.287;178;274
Kefamenanu;;;Kefannanoe|Kefannanu;-9.447;124.478;74;119
Ust’-Kut;Усть-Кут;;;56.798;105.787;143;221
Mīt Salsīl;;ميت سلسيل;Mit Salsil;31.168;31.801;49;90
Buduran;;;;-7.428;112.723;74;118
Alaşehir;;;Ala Shehr|Alachehir|Alachehr|آلاشهر|Алашехир;38.351;28.517;166;252
Tevragh Zeina;;تفرغ زينه;Tafragh Zaynah|Tevrag-Zejna|Тевраг-Зейна;18.099;-15.988;112;165
Bābolsar;;;Babolsar|Babul Sar|Mashhad-i-Sar|بابلسر;36.699;52.65;79;127
Bayburt;;;Baberd|Baiburt|Baimpourt|بايبورت|Байбурт;40.256;40.223;166;252
Parbatipur;;;Parvatipur;25.664;88.931;11;27
Shināş;;شناص;Al Shinas|Ash Shinas|Shinas;24.743;56.467;128;191
Iriba;;;إريبا|Ириба;15.117;22.25;159;245
Nguékhokh;;;Nguekhokh|Nguekoh|Nguekohe;14.513;-17.004;152;238
Aībak;;;Aibak|Ajbak|Aybak|آي بك|Айбак;36.265;68.016;1;1
Luwuk;;;LUW|Loewoek;-0.952;122.787;74;119
Diamniadio;;;Diam Niadia|Diamnadio|ديامينياديو;14.721;-17.182;152;238
Sungai Raya;;;Soengai Raya|Soengairaja;0.7;108.9;74;121
Saonré;;;;12.275;-1.577;13;29
Sufālat Samā’il;;;Sama'il|Sifalat Samail|Sufalat Sama'il;23.317;58.017;128;191
Kurganinsk;Курганинск;;كورغاننسك;44.884;40.589;143;103
Raduzhny;Радужный;;رادوجني;62.096;77.475;143;208
Bireun;;;Bireuen|Biroen;5.203;96.701;74;118
Merouana;;;Corneille;35.631;5.912;46;87
Balung;;;Baloeng;-7.733;113.917;74;118
Mtsensk;Мценск;;متسنسك;53.279;36.58;143;103
Sidi Bouzid;;سيدي بوزيد;Gammouda|Qamudah|Sidi Bou Zid|Сиди-Бузид;35.038;9.485;165;251
Āzādshahr;;;Azadshahr|Shah Pasand|آزاد شهر;37.086;55.172;79;127
Bedong;;;Bedung;5.727;100.509;117;179
Suluova;;;Suluca;40.831;35.648;166;252
Belaya Kalitva;Белая Калитва;;بيلايا كاليتفا;48.179;40.779;143;103
Jerada;;;Djerada|Dzherada|Jarada|Джерада;34.31;-2.16;102;156
Rūdsar;;;Rud-i-Sar|Rudsar|رودسر;37.137;50.292;79;127
Aznā;;;Azna|Ezna|ازنا;33.456;49.456;79;127
Aznā;;;Azna|ازنا;33.609;48.931;79;127
Poso;;;PSJ|Posso|Посо;-1.396;120.752;74;119
Shelekhov;Шелехов;;شلخوف;52.216;104.099;143;221
Aïn Sefra;;;Ain Sefra|Aine Sefra;32.75;-0.583;46;87
Gryazi;Грязи;;;52.495;39.94;143;103
Al Hasaheisa;;;Al Hasahisa|El Hasaheisa;14.753;33.298;146;232
Şebin Karahisar;;;Agavnajor|Aghavnadzor|Colonia|Шебинкарахисар;40.288;38.424;166;252
Sri Aman;;;Bandar Sri Aman|SGG|Simanggang;1.247;111.453;117;180
Ouenza;;;Quenza;35.953;8.129;46;87
Shchuchinsk;Щучинск;;Shchuch'ye|Shchuch’ye|Shhuchinsk;52.936;70.189;92;144
Chabahar;;;Cabahar|Cahbahar|تشابهار|Чабахар;25.292;60.643;79;127
Mozhga;Можга;;;56.446;52.216;143;210
Ar Rumaythah;;الرميثة;Al-Rumitha|Rumaith;31.528;45.204;78;126
Tire;;;Arcadiopolis|Teira|Theda;38.089;27.735;166;252
Kafr al Baţţīkh;;كفر البطيخ;Kafr al Battikh|Kafr el-Battikh|Watermelon Village;31.404;31.738;49;90
Abu Jibeha;;;Abu Gibeyah|Abu Gubeiha;11.456;31.229;146;232
Karanganom;;;;-7.649;110.625;74;118
Dzerzhinsky;Дзержинский;;;55.627;37.858;143;103
Jatoi Shimali;;;Jatoi Shumali;29.518;70.845;133;196
Jawhar;;;Cavcavcal|Dzhavkhar|Giohar|جوهر|Джавхар;2.781;45.5;153;239
Şowme‘eh Sarā;;;Somee Sara|Sowmaʻeh Sara|Sowmeʻeh Sara|صومعه سرا;37.301;49.315;79;127
Nawá;;نوا;Naoua|Nava|Nawa|Нава;32.886;36.039;157;243
Kulu;;;;39.095;33.08;166;252
Aga;;أجا;Aja|Айа;30.942;31.29;49;90
Beryozovsky;Берёзовский;;;56.908;60.802;143;208
El Hamma;;الحامة;Al Hammah|Ehl'-Khamma|Эль-Хамма;33.892;9.796;165;251
Ilaro;;;;6.889;3.014;122;185
Zaafarana;;;Az Zaʻfaranah|Zaʻfaranah|Zafarana;29.11;32.66;49;90
Amursk;Амурск;;أمورسك;50.232;136.897;143;224
Khemis el Khechna;;;Fondouk|Khemis El Khechma;36.65;3.331;46;87
At Tall al Kabīr;;التل الكبير;At Tall al Kabir|At Tell al Kebir|El-Tell el-Kebir;30.543;31.785;49;90
Vitina;;;Viti|Витина;42.321;21.358;177;207
Kotli;;;Котли;33.518;73.902;133;196
Al Jubayhah;;الجبيهة;Al Jubeiha|Al-Jubaiha;32.011;35.898;83;131
Singkil;;;FSH|Nieuw Singkel|Nieuw Singkil|Сингкил;2.287;97.788;74;118
Livny;Ливны;;ليفني;52.424;37.6;143;103
Stepnogorsk;Степногорск;;Степногор|Степногорськ|Stepnogor|Stepnogors'k|Stepnogorskas|Stiepnogorsk|ستيبنوغورسك;52.351;71.882;92;144
Chefchaouen;;شفشاون;Chaouen|Chauen|Chechaouen|Шефшауен;35.169;-5.264;102;156
Mrirt;;;Djemaa de Mrirt|Ej Jema de Mrirt|Jema de Mrirt;33.164;-5.567;102;156
Muara Teweh;;;HMS|MTW|Moearatewe;-0.947;114.896;74;121
Kurchatov;Курчатов;;;51.654;35.687;143;103
Maku;;;IMQ|ماكو|Маку;39.29;44.46;79;127
Makū;;;Mahkuh|Makku|Makon|مكو;27.849;52.423;79;127
Erdemli;;;Ehrdemli|إيرديملي|Эрдемли;36.605;34.308;166;252
Dori;;;DOR|Doris|دوري|Дори;14.033;-0.033;13;29
Chebarkul’;Чебаркуль;;;54.978;60.366;143;208
Sarakhs;;;CKT|Sarahs|سرخس|Сарахс;36.545;61.158;79;127
Sardasht;;;سردشت;36.155;45.479;79;127
Quva;Кува;;Kuva|Quwa;40.522;72.073;174;272
Nadym;Надым;;ناديم;65.533;72.517;143;208
Staryy Malgobek;Старый Малгобек;;;43.544;44.596;143;103
Douéra;;بلدية دويرة;Ddwira|Douera;36.67;2.944;46;87
Curup;;;Churup|Tjoeroep;-3.47;102.521;74;118
Batu Gajah;;;Batu Gaah;4.469;101.041;117;179
Pechora;Печора;;بيتشورا;65.147;57.224;143;103
Pogradec;;;Opshtina Pogradec|Podgradec|بوغرادتش|Поградец;40.903;20.652;2;2
Banī ‘Ubayd;;بني عبيد;Bani ʻUbayd|Beni Ibeid;27.952;30.781;49;90
At Tāj;;;At Taj|Et Tag;24.205;23.286;101;155
Dehlorān;;;Deh Lovan|Deh Luran|Dehloran|دهلران|Дехлорана;32.694;47.268;79;127
Damaturu;;;داماتورو|Даматуру;11.747;11.961;122;185
Safonovo;Сафоново;;سافونوفو;55.111;33.237;143;103
Koumbia;;;;11.8;-13.5;63;107
Rasskazovo;Рассказово;;راسكازوفو;52.664;41.889;143;103
El Milia;;;;36.755;6.272;46;87
Ranyah;;رنية;;21.25;42.848;145;231
Kol’chugino;Кольчугино;;;56.304;39.377;143;103
Paotana Hat;;;Shibdeb;25.665;89.503;11;27
Tinghir;;;Tineghir|Tinerhir;31.515;-5.533;102;156
Joal;;;Fadiout|Fadiouth;14.173;-16.849;152;238
Şafwá;;صفوى;Safwa|Safwah;26.65;49.955;145;231
Burj al ‘Arab al Jadīdah;;برج العرب الجديدة;Burj al ʻArab al Jadidah;30.885;29.577;49;90
Aribinda;;;Arbinda|XAR;14.23;-0.865;13;29
As Sanţah;;السنطه;As Santah|As-Santah|El-Santa;30.746;31.13;49;90
Mustafabad;;;;30.892;73.499;133;196
Al ‘Ayyāţ;;;Al ʻAyyat|Ayat|El ʻAyyat;29.62;31.258;49;90
Faji Kunda;;;;13.418;-16.667;62;106
Kamra;;;;33.855;72.394;133;196
Bani Walid;;بني وليد;Baeni Vaelid|Bani Ualid|Bani Valid|Бани Валид;31.746;13.984;101;155
La Goulette;;حلق الوادي;Chalk el Uedas|El Aouina|Goleta|Хальк-эль-Уэд;36.819;10.306;165;251
Vahdat;Вахдат;;Ваҳдат|Кофарнихона|Kofarnihon|Kofarnikhon|Kofarnikhona|Ordhonikidzeabad|Ordzhonikidzeabad|Orjonikidzeabad;38.556;69.014;162;248
El Aïoun;;;Aioun Sidi Mellouk|Al 'Youn|Al ’Youn;34.583;-2.506;102;156
Volkhov;Волхов;;فولخوف;59.923;32.34;143;103
Burhānuddin;;;Barahanuddin|Burhanuddin;22.495;90.724;11;27
Chak Thirty-one -Eleven Left;;;Hasan Abdal|Hasanabad;30.424;72.697;133;196
Obukhovo;Обухово;;;59.844;30.451;143;103
Çumra;;;Cumra;37.573;32.774;166;252
Kafranbel;;كفرنبل;Kafr Anbel|Kafr Nabl|Kafr Nubl|Кафранбель;35.614;36.564;157;243
Kālīganj;;;Aliganj|Kaliganj|Kaliganja;23.41;89.138;11;27
Tindouf;;تندوف;Provinsi Tindouf|TIN|Тиндуф;27.671;-8.147;46;87
Argungu;;;;12.745;4.525;122;185
Aş Şalāḩāt;;الصلاحات;As Salahat|As-Salahat|El-Salahat;31.002;31.626;49;90
Al ‘Ayn as Sukhnah;;;Ain Sokhna|Ain Soukna|Ain Sukhna;29.589;32.336;49;90
Ain Sukhna;;العين السخنة;Ain El Sukhna|Ajn-Sukhna|Айн-Сухна;29.6;32.317;49;90
Dohār;;;Dohai|Dohar|Sutarpara;23.593;90.143;11;27
Dara;;;Dahra|Dakhra|Dar|دارا|Дара;15.348;-15.48;152;238
Afif;;;Афиф;23.907;42.917;145;231
Neyrīz;;;Neyriz|Niriz;29.199;54.328;79;127
Yefremov;Ефремов;;ييفريموف;53.138;38.119;143;103
Sarpol-e Z̄ahāb;;;Pol-e Zahab|Pol-e Zohab|Sar-e Pol-e Zahab;34.461;45.863;79;127
Kireçocağı;;;Kirecocagi|Kirecocagi Koyu;37.05;35.233;166;252
Bāfq;;;Bafk|Bafq|بافق|Бафк;31.604;55.402;79;127
Vélingara;;;Velingara;13.15;-14.117;152;238
Kanevskaya;Каневская;;;46.095;38.977;143;103
Hashtpar;;;Gashpar|Hashtpar-e Tavalesh;37.797;48.905;79;127
Sedrata;;;;36.129;7.534;46;87
Gaoua;;;Gaua|Gava|Гауа;10.331;-3.182;13;29
Spassk-Dal’niy;Спасск-Дальний;;;44.601;132.82;143;224
Shebekino;Шебекино;;;50.413;36.925;143;103
Chernyakhovsk;Черняховск;;;54.633;21.816;143;211
Sidi Amar;;;;36.82;7.716;46;87
Fouchana;;;Fushanah;36.7;10.168;165;251
Akçaabat;;;Akcaabat|Akchaabad|Hermonassus|Акчаабад;41.021;39.571;166;252
Soliman;;;Gumis|Sulayman;36.696;10.492;165;251
Bangi;;;Kampong Bangi;2.9;101.783;117;179
Sarāb;;;Sarab|سراب;37.941;47.537;79;127
Taman Permas Jaya;;;Permas Jaya;1.511;103.82;117;179
Elmina;;;;3.185;101.525;117;179
Kanganpur;;;;30.765;74.123;133;196
Jedeïda;;;Al Judayyidah|Djedeia|Djedeida;36.831;9.924;165;251
Koysinceq;;كوية;Kawiyah|Koi Sanjaq|Koisnjaq;36.083;44.629;78;126
Kampung Perak;;;Perak;3.868;102.586;117;179
Râs el Oued;;توكفيل;Ras el Oued|Ras-ehl'-Uehd|Rass el Oued|Рас-эль-Уэд;35.944;5.031;46;87
Āstāneh-ye Ashrafīyeh;;;Astane|Astaneh|Astaneh-ye Ashrafiyeh;37.263;49.943;79;127
Altay;Алтай;;Зырян|Зыряновск|Altaj|Ziryanovsk|Zyranovsk|Zyranovskoye|Zyrjan;49.736;84.254;92;144
Candi Prambanan;;;Prambanan;-7.75;110.494;74;118
Kafr al Kurdī;;الكردي;Al Kurdi|Al Kurdy|El-Kurdi;31.168;31.765;49;90
Port Loko;;;Port Loka|Port Lokko|بورت لوكو|Порт-Локо;8.766;-12.787;151;237
Āz̄arshahr;;;Azarshahr|Dehkhvareqan|آذرشهر;37.759;45.978;79;127
Aliağa;;;Aliaga|Aliagaciftligi|Алиага;38.8;26.972;166;252
Ras Gharib;;;Ra's Gharib;28.358;33.078;49;90
Aksu;Аксу;;Ақсу|Ермак|Aqsu|Ermak|Yermak;52.04;76.927;92;144
Strezhevoy;Стрежевой;;;60.733;77.589;143;219
Sentani;;;DJJ|Koejaboe|Kojaboeti;-2.569;140.513;74;120
Al ‘Azīzīyah;;العزيزية;Al ʻAziziya|Al ʻAziziyah|Al ‘Aziziya;32.909;45.064;78;126
Bambanglipuro;;;;-7.95;110.283;74;118
Sīdī Sālim;;سيدي سالم;Sidi Salim;31.271;30.786;49;90
Azemmour;;;Azamor|Azimur;33.29;-8.342;102;156
Avtovo;Автово;;;59.872;30.266;143;103
Keşan;;;Kesan|Keshan|Kessani|Кешан;40.855;26.633;166;252
Bordj Menaïel;;;Bordj Menaiel|ZZM;36.743;3.717;46;87
Kamen’-na-Obi;Камень-на-Оби;;;53.789;81.332;143;216
Akhtubinsk;Ахтубинск;;;48.283;46.165;143;215
Mach;;;;29.864;67.33;133;196
Kafr Şaqr;;كفر صقر;Kafr Saqr;30.793;31.626;49;90
Oued Fodda;;واد فدة;;36.185;1.533;46;87
Lukavac;;;Lukavac Muslimanski|Lukavacas|Лукавац;44.542;18.526;9;25
Magdanly;;;Gaurdak|Gaurdakstroy|Gaurdstroi|Gaurdstroy|Gowurdak;37.812;66.047;164;250
Ar Raḩmānīyah;;الرحمانية;Al Rahmaniyah|Ar Rahmaniyah|Ar Rahmaniyyah;31.105;30.641;49;90
Hassi Messaoud;;حاسي مسعود;HME|Khasi Mesaud|Хасси-Мессауд;31.68;6.073;46;87
Beyşehir;;;Bejshekhir|Beysehir|Klavdiokaisareia|Бейшехир;37.677;31.725;166;252
Madīnat Khalīfah;;;Madinat Khalifah;25.32;51.478;139;204
Fayzabad;;;FBD|Faizabad|Fajzabad|Файзабад;37.117;70.58;1;1
Bandar Baharu;;;Bandar Bahru|Bandar Bharu;5.134;100.495;117;179
Kandiaro;;;;27.059;68.21;133;196
Zouila;;;Az Zawilah|Zuila;35.501;11.061;165;251
Hājīganj;;;;23.252;90.855;11;27
Eqlīd;;;Eklid|Eqlid|Iqlid;30.899;52.697;79;127
Krasnoye Selo;Красное Село;;;59.738;30.089;143;103
Thatta;;;Tata|Tatta|Татта;24.747;67.924;133;196
Ketanggungan;;;Ketanggoengan;-6.938;108.891;74;118
Birecik;;;Apamea|Biredzhik|Биреджик;37.026;37.978;166;252
Sonqor;;;Sanghur|Sunqur|سنقر;34.782;47.599;79;127
Karacabey;;;Karadzhabej|Mihalic|Караджабей;40.213;28.361;166;252
Kalaa Srira;;;Al Qalʻah as Saghirah|Al Qalʻah as Sughra|Kalaa Seghira;35.822;10.557;165;251
Rafaḩ;;رفح;Er Rafa|Rafa|Rafaa;31.282;34.239;49;90
Hammam-Lif;;حمام الأنف;Hammam al Anf|Hamman-Lif|Хаммам-Лиф;36.729;10.342;165;251
Yangiyer;Янгиер;;Jangier|Ungi-Yere|Yangier;40.275;68.823;174;272
Ţūlkarm;;طولكرم;Keram|Toelkarem|Toulkarm|Тулкарм;32.312;35.027;136;200
Boû Arfa;;;Bou Arfa;36.463;2.815;46;87
Krasnyy Sulin;Красный Сулин;;;47.892;40.072;143;103
Şereflikoçhisar;;;Kochisar|Serefli|Sereflikochisar|Шерефликочхисар;38.939;33.539;166;252
Ust’-Labinsk;Усть-Лабинск;;;45.214;39.688;143;103
Fatehpur;;;Chak Two Hundred Forty-Nine TDA|Chak Two Hundred Forty-nine Thal Development Authority|Fateh Pur;31.178;71.205;133;196
Myski;Мыски;;ميسكي;53.716;87.797;143;217
Usinsk;Усинск;;أوسينسك;66.009;57.531;143;103
Souq Larb’a al Gharb;;;El Arba du Gharb|El Arba du Rharb|El Arbaa du Rharb;34.687;-6.003;102;156
Sarikei;;;Seriki|Siriki;2.117;111.517;117;180
Rembangan;;;Rembang;-6.704;111.342;74;118
Rtishchevo;Ртищево;;رتيشتشيفو;52.26;43.787;143;212
Faya-Largeau;;;FYT|Faja Larzo|Faja-Larzho|فايا لارجو|Фая-Ларжо;17.926;19.104;159;245
Alapayevsk;Алапаевск;;;57.85;61.694;143;208
Xonobod;Ханабад;;Советабад|Хонобод|Karabagish|Khanabad|Khanabadskiy|Khonobod|Sovetabad;40.803;72.975;174;272
Sour el Ghozlane;;;Aumale|Aumale-d'Algerie|Aumate;36.148;3.691;46;87
Kachkanar;Качканар;;;58.7;59.484;143;208
Naţanz;;;Natanz|نطنز;33.511;51.918;79;127
Sayansk;Саянск;;;54.113;102.178;143;221
Lashkar Gāh;;;BST|Bist|Bost|Лашкаргах;31.594;64.372;1;1
Ḩasanābād;;;Hasanabad|Hasanabad-e Fashafuyeh|حسن آباد;35.367;51.235;79;127
Muţūbas;;مطوبس;Matubas|Mutubas|Mutubis;31.294;30.522;49;90
Ramallah;;رام الله;Rahm Alla|Ram Allah|Ramala|Рамаллах;31.9;35.204;136;200
Tutayev;Тутаев;;;57.873;39.53;143;103
Kamra;;;Kamara;33.747;73.512;133;196
Gebog;;;;-6.735;110.844;74;118
Zagora;;;OZG|Загора;30.332;-5.838;102;156
An Najmah;;;;25.267;51.543;139;204
Jilib;;;Dzhilib|Gelib|Jeelib|Джилиб;0.488;42.785;153;239
Bulancak;;;Akkoy|Bulancik|Буланджак;40.938;38.231;166;252
Pashkovskiy;Пашковский;;;45.024;39.104;143;103
Sertolovo;Сертолово;;سرتولوفو;60.144;30.202;143;103
Gereshk;;;Geresk|Girishk|Герешк;31.821;64.57;1;1
Farah;;;FAH|Farahas|فراه|Фарах;32.375;62.116;1;1
Ḩajjah;;حجة;Hacca|Haccah|Hage|Хадж;15.694;43.606;178;274
Sabang;;;Kota Sabang|Kuta Sabang|Kutha Sabang|سابانغ|Сабанг;5.89;95.316;74;118
Pasni;;;PSI|Pansi|Пасни;25.263;63.469;133;196
Gonābād;;;Gonabad|Gunabad|Juymand;34.353;58.684;79;127
Fāraskūr;;فارسكور;Faraskur|Fariskur;31.33;31.715;49;90
Malgobek;Малгобек;;مالغوبك;43.511;44.591;143;103
Gʻijduvon;Гиждуван;;G’ijduvon Shahri|Akmal'-Abad|Akmal’-Abad|G'ijduvon Shahri|Ghijduwon|Gidzhduvan|Gijduvan;40.102;64.682;174;271
Miliana;;مليانة;Milianah;36.306;2.225;46;87
El Ain;;;Al ʻAyn|Al ‘Ayn;34.8;10.783;165;251
Morshansk;Моршанск;;;53.443;41.811;143;103
Sovetsk;Советск;;سوفتسك;55.084;21.879;143;211
Konārak;;;Kenarak|Konarak|Kumarak;25.36;60.4;79;127
Maḩallāt;;;Mahallat|Mahallat Bala|Mahallat-e Bala|محلات;33.911;50.453;79;127
Al Bukayrīyah;;;Al Bukayriyah|Bukayriyah|Keriya;26.139;43.658;145;231
Qalqīlyah;;قلقيلية;Kal Kiliya|Kal'kilija|Kalkilieh|Калькилия;32.19;34.971;136;200
Bhanga;;;;23.392;89.984;11;27
Milas;;;BJV|Mylasa|ضلع ملاس|Милас;37.316;27.784;166;252
Mariinsk;Мариинск;;ماريانسك;56.21;87.732;143;217
Krasnoufimsk;Красноуфимск;;كراسنوفايمسك;56.614;57.769;143;208
Zhitikara;Житикара;;Джетыгара|Жітіқара|Dzhetygara|Dzhetygora|Dzhetygorinskiy Sovkhoz|Jetygara|Zhetikara|Zhetiqara;52.19;61.199;92;146
Bakau;;;باكاو;13.478;-16.682;62;106
Kencong;;;Kentjong|Ketjong;-8.283;113.367;74;118
Kronstadt;Кронштадт;;كرنشتات;59.992;29.776;143;103
Abū Ḩammād;;أبو حماد;Abu Hammad|Abu Hammad al Mahattah|Abu Hammad el Mahatta;30.538;31.679;49;90
Sandıklı;;;Sandikli|Sandykly|Сандикли;38.465;30.269;166;252
Kundian;;;Kundian Pacca|كونديان;32.458;71.479;133;196
Zavolzh’ye;Заволжье;;;56.641;43.394;143;103
Novodvinsk;Новодвинск;;نوفودفينسك;64.416;40.817;143;103
Khashm al Qirbah;;خشم القربة;Abu Deleig|Chaszm al-Kirba|GBU|Хашм-эль-Кирба;14.967;35.917;146;232
Lakhdaria;;الأخضرية;Palestro;36.565;3.593;46;87
Balykchy;Балыкчи;;Балагч|Баликчи|Баликчі|Балиқчӣ|Balagch|Balikchi|Balikci|Balikcsi|Baliksi|Baliktsi|باليكتشى;42.46;76.187;86;134
Sébikhotane;;;Sebikhotane|Sebikhoutane|Sebikotane;14.745;-17.138;152;238
Panji;;;Pandji|Pandji-lor;-7.725;114.1;74;118
Sharypovo;Шарыпово;;شاريبوفو;55.54;89.201;143;218
Gumel;;;;12.627;9.388;122;185
Ait Ourir;;;Ait Urir|Et Tleta;31.565;-7.662;102;156
Hammam Sousse;;;Hadrumete|Hammam Susa|Хаммам Сус;35.861;10.603;165;251
Bhātpāra Abhaynagar;;;Abhaynagar|Bhatpara Abhaynagar;23.015;89.439;11;27
Boujdour;;بوجدور;Bu Jaydur|Bujdur;26.131;-14.485;50;91
Koryazhma;Коряжма;;;61.312;47.148;143;103
Sukheke Mandi;;;;31.865;73.509;133;196
Jamjamāl;;جمجمال;Cemcemal|Chamchamal|Chemchemal;35.534;44.834;78;126
Novozybkov;Новозыбков;;نوفوزايبكوف;52.537;31.937;143;103
Saran;Сарань;;Саран|Соран|Saran'|Saran’|Soran|Sorang;49.802;72.832;92;144
Lomonosov;Ломоносов;;لومونوسوف;59.906;29.773;143;103
Göyçay;;;Gekchai|Geogcʻay|Geokchai|جويجاي|Геокчай;40.651;47.742;8;24
Indralaya;;;Inderalaja|Inderalaya|Indralaja;-3.252;104.676;74;118
Partizansk;Партизанск;;بارتيزانسك;43.12;133.123;143;224
Tikrīt;;تكريت;Tekrit|Tikret|Tikrit|Тикрит;34.616;43.679;78;126
‘Irbīn;;عربين;Aarbil|Arbine|Irbin;33.537;36.366;157;243
Suakin;;سواكن;Savakine|Sawakin|Sevakin|Савакине;19.106;37.332;146;232
Baturaden;;;Baturraden;-7.3;109.217;74;118
Kabkābīyah;;;Kabkabiyah|Kabkabiyya|Kebkabiya;13.65;24.083;146;232
Bourem;;;Burem;16.955;-0.349;107;161
Kotabumi;;;Kotaboemi;-4.825;104.882;74;118
Sangarébougou;;;;12.706;-7.903;107;161
Jamaame;;;Giamama|Giamame|Giamana;0.07;42.745;153;239
Baardheere;;;;2.345;42.276;153;239
Konakovo;Конаково;;كوناكوفو;56.702;36.773;143;103
Lālmohan;;;Char Lalmohan|Char Lalmohun|Dhar Lalmohan;22.338;90.737;11;27
Bilajari;;;Baku-Baladshary|Baladjary|Baladzhary|Баладжары;40.444;49.806;8;24
Talghar;Талгар;;Талғар|Talgar;43.302;77.238;92;144
Durian Tunggal;;;Liulian Dongge;2.312;102.281;117;179
‘Irqah;;عرقة;Arqa;24.68;46.611;145;231
Sokol;Сокол;;سوكول;59.462;40.121;143;103
Mentakab;;;Mentekab|Ментекаб;3.485;102.348;117;179
Poldasht;;;Araplar|Pol Dasht|Pol'desht;39.348;45.071;79;127
Konayev;Конаев;;Капчагай|Капшагай|Қапшағай|Қонаев|Ili|Iliisk|Ilijek|Iliysk|Iliyskoye|Kapchagaj|كونايف;43.867;77.063;92;144
Alatyr’;Алатырь;;;54.842;46.581;143;103
Dar Chabanne;;;Dar Chabane|Dar Shaʻban;36.468;10.752;165;251
Amangarh;;;Aman Garh;34.006;71.93;133;196
Izberbash;Избербаш;;;42.567;47.875;143;103
Balad;;بلد;Balada|Belad|Балада;34.015;44.146;78;126
Al Jawf;;الجوف;AKF|Al Gawf|Эль-Джауф;24.199;23.291;101;155
Azilal;;;Arilal|Asila|Asilal;31.962;-6.571;102;156
Smara;;السمارة;Asmara|Es-Semara|Es-Smara|Смара;26.738;-11.672;102;156
Zainsk;Заинск;;زاينسك;55.319;52.069;143;103
Arkalyk;Аркалык;;Арқалық|AYK|Arkalik|Arkalykas|Arqalyk|Arqalyq|أركاليك;50.25;66.904;92;146
Jhingergācha;;;Jhikargacha|Jhikargachha|Jhikergacha;23.111;89.091;11;27
Rompin;;;;2.708;102.505;117;179
Besni;;;Bahisni|Behesni|Behisni|Бесни;37.693;37.861;166;252
Bitkine;;;Bitkin|بتكين|Биткине;11.98;18.214;159;245
Tadjenanet;;;Saint-Donat;36.121;5.987;46;87
Sali;;;Sali Poulang|Saly;14.441;-17.019;152;238
Tullus;;;Tulus;11.09;24.53;146;232
Lesozavodsk;Лесозаводск;;لسوزافودسك;45.472;133.398;143;224
Shādegān;;;Fallabiyeh|Fallahiyeh|Fallehiyeh|Шадеганские;30.649;48.665;79;127
Biak;;;BIK|Biak Kota;-1.177;136.082;74;120
Teboulba;;ريج;Tabulbah|Tebulba;35.64;10.967;165;251
Diwek;;;;-7.579;112.231;74;118
Taman Greenwood;;;Greenwood|Greenwood Park;3.232;101.705;117;179
Korenovsk;Кореновск;;كورنوفسك;45.467;39.449;143;103
Irbit;Ирбит;;إيربيت;57.669;63.071;143;208
Uryupinsk;Урюпинск;;;50.806;42.009;143;209
Tazoult-Lambese;;;Lambese|Tazoult;35.482;6.261;46;87
Kyshtym;Кыштым;;;55.716;60.551;143;208
Gay;Гай;;;51.473;58.452;143;208
Shakhtinsk;Шахтинск;;Tentek;49.707;72.593;92;144
Barda;;;Bard|Bardaa|بردع|Барда;40.376;47.126;8;24
Dunyapur;;;;29.803;71.743;133;196
Niakoul Rab;;;Niacoulrab|Niakoul Rap;14.784;-17.274;152;238
Jaxaay Parcelle Niakoul Rap;;;;14.775;-17.28;152;238
Ruteng;;;RTG|Roeteng|Roeting|Рутенг;-8.611;120.464;74;119
Pyt-Yakh;Пыть-Ях;;;60.75;72.858;143;208
Urus-Martan;Урус-Мартан;;أوروس-مارتان;43.131;45.538;143;103
Sidi Yahia El Gharb;;;Sidi Yahia al Gharb|Sidi Yahia del Garb;34.305;-6.304;102;156
Shāhīn Dezh;;;Sa'in Dezh|Sa'in Qalʻeh|Sahin Dazh;36.679;46.567;79;127
Yaţţā;;يطا;Jatta|Yatta|Yattah;31.446;35.094;136;200
Tine Biougra;;;;30.209;-9.379;102;156
Istālif;;;Estalef|Istalef|Istalif|إستالف|Исталиф;34.833;69.078;1;1
Lyudinovo;Людиново;;;53.866;34.448;143;103
Bugojno;;;Bugoinas|Bugojne|Бугойно;44.057;17.451;9;25
Pugachëv;Пугачёв;;;52.017;48.799;143;212
Geidam;;;Gaidam;12.894;11.926;122;185
Massiogo;;;;10.306;-6.11;107;161
Zelenokumsk;Зеленокумск;;زيلينوكومسك;44.41;43.88;143;103
Shamkhir;;;Anenfelt|Anino|Annenfel'd|شامخور|Шамкир;40.83;46.018;8;24
Draa el Mizan;;;Dra el Mizan|Dra el Mizane|Dra-ehl'-Mizan|Дра-эль-Мизан;36.536;3.833;46;87
Mankhūl;;منخول;Al Mankhool|Mankhool|Mankhul;25.246;55.292;0;0
Shubrākhīt;;شبراخيت;Shubra Khet|Shubra Khit|Shubrakhit;31.028;30.715;49;90
Aghjabadi;;;Agcabadi|Agcabedi|Agdzhabedi|أغجابيدي|Агжабеди;40.05;47.459;8;24
Raḩīmah;;;Rahaima|Rahimah;26.708;50.062;145;231
Madīnat Wādī an Naţrūn;;مدينة وادي النطرون;Madinat Wadi an Natrun|Wadi an Natrun City;30.377;30.35;49;90
Naryn;Нарын;;Narin|Naron|نارين;41.428;75.996;86;134
Timizart;;;;36.8;4.267;46;87
Sehwan;;;SYW|Sehwan Sharif|سيوستان|Севан-Шариф;26.425;67.861;133;196
Dzerzhinskiy;Дзержинский;;;55.629;37.844;143;103
Mirzāpur;;;Mirzapur|Mrizapur|Мирзапур;24.103;90.098;11;27
Washuk;;;;27.727;64.81;133;196
Tebesbest;;;;33.117;6.083;46;87
Taounate;;;Taounat|Taunat|Таунат;34.537;-4.64;102;156
Al Quşayr;;القصير;Al Qusayr|Al'-Kusajra|Al-Kuseir|Аль-Кусайра;34.508;36.58;157;243
Birsk;Бирск;;بيرسك;55.42;55.542;143;208
Bazar-Korgon;Базар-Коргон;;Bazar|Bozor-Qoʻrgʻon|Bozor-Qo‘rg‘on;41.038;72.746;86;134
Karachi University Employees Co-operative Housing Society;;;;24.963;67.119;133;196
As Saţwah;;السطوه;Al Satwa|As Satwah|Satwa;25.222;55.275;0;0
Bou Ismaïl;;;Bou Ismael|Bou Ismail|Bu-Ismail|Бу-Исмаил;36.643;2.69;46;87
Sengkurong;;;Kampong Sengkurong|Sangkurong;4.883;114.833;18;34
Salwá;;سلوى;Sal'va|Salwa|Сальва;29.296;48.079;91;139
Frolovo;Фролово;;فرولوف;49.769;43.654;143;209
Meftah;;;Meftakh|Rivet|Мефтах;36.62;3.222;46;87
Sakhipur;;;;24.32;90.169;11;27
Gremda;;;Al Qarmadah;34.791;10.721;165;251
Naushahra Virkan;;;Naushahra Virkhan|Naushehra Werkan;31.963;73.971;133;196
Mozdok;Моздок;;موزدوك;43.74;44.652;143;103
Turaif;;;At Turayf|Et Turaif|Mahattat al Turayf;31.673;38.664;145;231
Mboro;;;Bono;15.141;-16.887;152;238
Kitob;Китаб;;Китоб|Kitab;39.122;66.886;174;271
Sinjai;;;Sindjai|Sinjay;-5.124;120.253;74;119
Edremit;;;Adramyti|Adramyttio|Adramyttium|إدرميت|Эдремит;39.596;27.024;166;252
Gönen;;;Gonan|Gonen|Гонен;40.105;27.654;166;252
Souma;;;;36.518;2.905;46;87
Khūrmūj;;;Khormoj|Khormuj|Khowr Muj|خورموج;28.654;51.38;79;127
Ouled Moussa;;;Saint Pierre|Saint-Pierre-Saint-Paul;36.684;3.367;46;87
Yelizovo;Елизово;;;53.189;158.383;143;226
Khawr Fakkān;;مدينة خور فكان;Fakkan|Khawr Fakkan|Khawr al Fakkan|Хор-Факкан;25.331;56.342;0;0
Bouznika;;;Bouzhika|Bouzniqa|Бузнике;33.789;-7.16;102;156
Pontian Besar;;;Pontian;1.506;103.382;117;179
Méhana;;;At Mamoun|At Mamu|At-Mamou;14.394;1.134;121;184
Teknāf;;;Teknaaf|Teknaf;20.858;92.298;11;27
Lordegān;;;Lord Jan|Lordagan|Lordajan;31.513;50.827;79;127
Arkadag;Аркадаг;;Arkadaga|Arqadag';38.071;58.066;164;250
Gaurnadi;;;Gournadi;22.974;90.224;11;27
Yabrūd;;يبرود;Gebru|Jabrud|Jebru|Ябруд;33.969;36.657;157;243
Kālia;;;Bara Kalia|Kalia|Kalija|Калия;23.043;89.631;11;27
Djenné;;;Djenne|Jene|جنه|Джене;13.906;-4.553;107;161
Apsheronsk;Апшеронск;;أبشيرونسك;44.46;39.73;143;103
Rantepao;;;;-2.97;119.898;74;119
Al Mijlad;;;Al Mujlad|El Muglad;11.033;27.733;146;232
Garango;;;Гаранго;11.8;-0.551;13;29
Reuleuet;;;;5.217;96.283;74;118
Bol'šoj Kamen';Большой Камень;;;43.111;132.35;143;224
Bentung;;;Benton|Bentong;3.532;101.904;117;179
Bougadoum;;;Bou Gadoum;15.867;-7.369;112;165
Talas;Талас;;Dmitriyevka|Dmitriyevskoye|Talass|تالاس;42.523;72.242;86;134
Mirny;Мирней;;ميرني;62.535;113.961;143;223
Shamakhi;;;Samahi|Samaxi|Schemacha|شماخي|Шамаха;40.631;48.641;8;24
Bébédja;;;Bebedja|Bebedjia|Bebeidja;8.676;16.566;159;245
Pereslavl’-Zalesskiy;Переславль-Залесский;;;56.739;38.86;143;103
Rouached;;;;36.458;6.043;46;87
Saḩāb;;سحاب;Sahab|Sakhab|Sehab|Сахаб;31.87;36.005;83;131
Tosno;Тосно;;توسنو;59.54;30.878;143;103
Soe;;;SoE|Su|Сое;-9.861;124.284;74;119
Juwana;;;Djoeana|Djoewana|Djoewono;-6.715;111.151;74;118
Rāvar;;;Ravar|راور;31.266;56.805;79;127
Qā’en;;;Qa'en|Qain|Qayen|قائن;33.727;59.184;79;127
Dohazāri;;;Dohazari;22.164;92.073;11;27
Had Soualem;;;;33.42;-7.852;102;156
Gourcy;;;Goursi|Gursi|غورسي|Гурси;13.208;-2.359;13;29
Héliopolis;;;Heliopolis;36.504;7.443;46;87
Luga;Луга;;لوغا;58.739;29.848;143;103
Boumhel El Bassatine;;;;36.725;10.235;165;251
Maştağa;;;Mashtaga|Mashtaghy|Mashtagi|Маштага;40.53;50.006;8;24
Kashira;Кашира;;كاشيرا;54.848;38.182;143;103
Khairpur;;;Khairpur Daherki|Khajrpura|Хайрпура;28.064;69.704;133;196
Nibong Tebal;;;Nibon Tebal|Nibong Tebai|نيبون تيبال|Нибонг-Тебал;5.166;100.478;117;179
Korkino;Коркино;;;54.892;61.392;143;208
Kidal;;;Kidal'|Kidali|كيدال|Кидал;18.443;1.409;107;161
Raub;;;;3.79;101.857;117;179
Ţubarjal;;طبرجل;Tabarjal|Tubarjal;30.5;38.216;145;231
Pekan Bahapal;;;;3.113;99.174;74;118
Nowshahr;;;Bandar-e Now Shahr|NSH|Nau Shahr|نوشهر;36.649;51.496;79;127
Lisakovsk;Лисаковск;;Лисаков|Lisakov|Lisakovka;52.545;62.499;92;146
Imzouren;;;Ain Zoren|Amzourhen-Khemis-Mrabten|Eimoren;35.146;-3.851;102;156
Bukit Gambir;;;;2.211;102.655;117;179
Bangsar;;;;3.129;101.67;117;179
Bandar Tun Hussein Onn;;;Tun Hussein Onn;3.055;101.759;117;179
Taman Sri Sinar;;;;3.187;101.651;117;179
Choa Saidan Shah;;;Choa Saidanshah|Saidan Shah;32.72;72.986;133;196
Chak;;;;27.858;68.834;133;196
Yagry;Ягры;;;64.594;39.81;143;103
Langepas;Лангепас;;;61.254;75.212;143;208
Njala;;;;8.232;-12.016;151;237
Uchqoʻrgʻon;Учкурган;;Uchqŭrghon Shahri|Уч-Курган|Gorod Uchkurgan|Uch-Kurgan|Uchkurgan|Uchqurghon|Uchqurghon Shahri;41.114;72.079;174;272
Istok;;;Burim|Burimi|Istog|Исток;42.781;20.488;177;207
Kolomyagi;Коломяги;;;60.024;30.285;143;103
Massakory;;;Dagana|Massakori|مسكوري|Массакори;12.998;15.732;159;245
Tighenif;;;Palikao|Tighennif;35.417;0.33;46;87
Kampong Pangkal Kalong;;;;5.917;102.217;117;179
Kord Kūy;;;Kord Ku|Kord Kuy|Kordkuy;36.793;54.112;79;127
Uray;Урай;;;60.13;64.789;143;208
Kīsh;;;KIH|Kish|كيش|Киш;26.558;54.019;79;127
Alexeyevka;Алексеевка;;;50.631;38.69;143;103
Rajapolah;;;Radjapolah|Radjapoloh;-7.221;108.19;74;118
Shu;;;Чу|Шу|Chu;43.605;73.762;92;144
Al ‘Unayzah;;العنيزة;Al ʻUnayzah|Anaiza;25.338;51.51;139;204
Ladhewala Waraich;;;;32.157;74.116;133;196
Beni Saf;;بني صاف;Bani Saf|Beni Sat;35.301;-1.382;46;87
El Hadjira;;;;32.613;5.513;46;87
Svetlograd;Светлоград;;سفتلوغراد;45.327;42.856;143;103
Qal‘at Şāliḩ;;قلعة صالح;Kala Salih|Kalaat Saleh|Kale Sale;31.528;47.294;78;126
Gorod Shebekino;Город Шебекино;;;50.417;36.917;143;103
Çatalca;;;Catalca|Chataldja|Chatalja;41.141;28.46;166;252
Dakoro;;;;14.511;6.765;121;184
Afşin;;;Afsin|Efsus|Yarpus;38.248;36.914;166;252
Bera;;;Berah|Beru|Беру;24.078;89.633;11;27
Lumut;;;;4.232;100.63;117;179
Cimin;;;Uzumlu;39.709;39.7;166;252
Metlili Chaamba;;;Metlili|Metlili-les Chaamba;32.267;3.633;46;87
Benoa;;;Tanjung Benoa|Tanjungbenoa|Танжунг Беноа;-8.755;115.218;74;119
Vyatskiye Polyany;Вятские Поляны;;;56.229;51.061;143;213
Boldumsaz;Болдумсаз;;Болдумсоз|Булдымсаз|Boldumsoz|Bolntoumsaz|Buldymsaz|Kalinin|Kalininsk|بولدوم ساز;42.128;59.671;164;250
Karasu Mahallesi;;;Aksu|Karasu|Карасу;41.071;30.785;166;252
Tarutung;;;Taroeloeng|Taroetoeng;2.015;98.965;74;118
Abadan;Абаданский этрап;;Безмеин|Abadanskij ehtrap|Bezmein|Buezmeyin;38.054;58.197;164;250
Tavda;Тавда;;تافدا;58.042;65.272;143;208
Umm Ghuwaylīnah;;;Umm Ghuwaylina|Umm Ghuwaylinah;25.587;51.15;139;204
Mehendiganj;;;Mehdigunj;22.823;90.529;11;27
Téra;;;Tera|Тера;14.008;0.753;121;184
Wiradesa;;;Wirodeso;-6.892;109.619;74;118
Fatick;;;Fatik|فاتيك|Фатик;14.332;-16.405;152;238
Chhāgalnāiya;;;Chhagainaya|Chhagalnaia|Chhagalnaiya;23.025;91.511;11;27
Kuala Kangsar;;;Kangsar|Kouala Kan'nksar|Kuala Kangsa|كوالا كنغسار|Куала-Кангсар;4.767;100.933;117;179
Mentiri;;;Kampong Mentiri|Kampung Mentiri;4.971;115.021;18;34
Kirov;Киров;;كيروف;54.069;34.299;143;103
Sampsonievskiy;Сампсониевский;;;59.985;30.343;143;103
Bodrum;Бодрум;;Alikarnassos|BJV|BXN|بودروم;37.038;27.429;166;252
Jisr ash Shughūr;;جسر الشغور;Djisr el Choghour|Jisr Al-Shughour|Jisr Shagour;35.814;36.32;157;243
Sipitang;;;SPT|Sipitong;5.079;115.55;117;180
El Abiodh Sidi Cheikh;;;El Abiod Sidi Cheikh|El Abiod Sidi Cheiki|El Abiod Sidi Cheikr;32.893;0.548;46;87
Vyazniki;Вязники;;;56.242;42.149;143;103
Chhātak;;;Cehatak|Chatak|Chattakbazar;25.039;91.67;11;27
Gümüşhane;;;Argyropolis|Argyroupoli|Gjumjushane|جوموشخانة|Гюмюшане;40.46;39.472;166;252
Yuzhnoural’sk;Южноуральск;;;54.448;61.264;143;208
Khalabat;;;;34.06;72.89;133;196
Yalvaç;;;Jalvach|Yalvac|Ялвач;38.296;31.178;166;252
Muravlenko;Муравленко;;ميورافلنكو;63.79;74.523;143;208
Manggar;;;;-2.883;108.267;74;118
El Meghaïer;;المغير;Ehl'-Megajer|El M'Ghair|El Meghaier|Эль-Мегайер;33.951;5.922;46;87
Zaïo;;;Toumiat Zaio|Tumiat|Tumiat Zaio;34.943;-2.733;102;156
Jumayrā;;جميرا;Jimeirah|Jumaira|Jumairah;25.208;55.25;0;0
Vichuga;Вичуга;;;57.215;41.926;143;103
Bāniyās;;بانياس;Banias|Banigias|Banijas|Банияс;35.182;35.949;157;243
Āstārā;;;Astara|آستارا|Астара;38.431;48.87;79;127
Es Senia;;;As-Saniyya|La Senia;35.648;-0.624;46;87
Talata Mafara;;;;12.568;6.062;122;185
Al Manqaf;;المنقف;Al Manjaf|Al-Mangaf;29.096;48.133;91;139
Izobil’nyy;Изобильный;;;45.367;41.709;143;103
Metlaoui;;متلوي;Al Metlaoui|Matlaoui|Metlaoni;34.321;8.402;165;251
Kamar Mushani;;;;32.843;71.362;133;196
Bandar Country Homes;;;Country Homes|Country Homes City;3.328;101.531;117;179
Sidi Khaled;;سيدي خالد;Sidi Kraled;34.387;4.988;46;87
Brčko;;;Bercka|Brchko|Brckas|برتشكو|Брчко;44.872;18.816;9;25
Menzel Temime;;;Manzil Tamim|Mennzel Temine|Menzel Jemime;36.782;10.988;165;251
Majenang;;;Madjenang;-7.298;108.764;74;118
Aţ Ţārif;;الطارف;Al-Qarnuh al-Jadidah|At Tarif|At-Tarif;25.738;32.637;49;90
Aksay;Аксай;;;47.263;39.869;143;103
Kampung Setia;;;Gombak Setia|Setia;3.242;101.533;117;179
New Badah;;;;27.342;68.032;133;196
Buaran;;;Boearan;-7.05;109.55;74;118
Beypazarı;;;Baibazar|Bejpazary|Beypazari|Бейпазары;40.167;31.921;166;252
Gummi;;;Gunmi|Kunmi|Кунми;12.145;5.118;122;185
Nizhneudinsk;Нижнеудинск;;نيجنيوديسك;54.907;99.034;143;221
Leningradskaya;Ленинградская;;;46.321;39.386;143;103
Nālchiti;;;Nalchhiti|Nalchiti;22.637;90.272;11;27
Pīrmām;;صلاح الدين;Pirmam|Selahedin;36.385;44.197;78;126
Yako;;;Jako|ياكو|Яко;12.959;-2.261;13;29
Klebang Besar;;;Kelebang Besar;2.219;102.2;117;179
Aourir;;;;30.492;-9.636;102;156
Kampung Baharu Nilai;;;Kampong Baharu Nilai|Kampong Bahru Nilai|Kampong Nilai;2.803;101.797;117;179
Krian;;;Kerian|Krijan;-7.41;112.579;74;118
El Hajeb;;;;33.688;-5.371;102;156
Millerovo;Миллерово;;ميليروفو;48.925;40.4;143;103
Tallbīsah;;تلبيسة;Talbisah|Talbiseh|Tall Bisih;34.841;36.731;157;243
Tank;;;;32.217;70.383;133;196
Sharm el-Sheikh;Шарм-эш-Шейх;شرم الشيخ;Awfir|Charm el-Cheikh|Cherm;27.916;34.33;49;90
Mirriah;;;Miria|Mirria|Мирриа;13.707;9.15;121;184
Kandalaksha;Кандалакша;;;67.151;32.413;143;103
Wonopringgo;;;Wanapringga;-6.983;109.617;74;118
Ar Rāshidīyah;;الراشدية;Al Rashidiya|Ar Rashidiyah|Rashdia;25.225;55.389;0;0
Dalnegorsk;Дальнегорск;;;44.557;135.621;143;224
Furmanov;Фурманов;;فورمانوف;57.254;41.111;143;103
Bougara;;;Bouguera|Bouguerra;36.542;3.081;46;87
Oqtosh;Акташ;;Оқтош|Aktas|Aktasas|Aktash|Aktasj|آقتاش;39.921;65.925;174;271
Sinjār;;سنجار;Shengal|Shingal|Sincar|Синджар;36.321;41.877;78;126
Padang Rengas;;;Rengas;4.767;100.85;117;179
Akbou;;أقبو;Aqbu|Metz;36.458;4.535;46;87
El-Tor;;الطور;Al-Tur|At Tur|At-Tur;28.242;33.622;49;90
Tandlianwala;;;تاندليانوالا;31.034;73.133;133;196
Sīdī Barānī;;سيدى برانى;El Bomba|SQK|Sidi Barani;31.612;25.925;49;90
Chak Azam Sahu;;;Chak Azam Saffo|Chak Azam Saho;30.752;73.028;133;196
Lyantor;Лянтор;;;61.619;72.155;143;208
Kampung Alor Mengkudu;;;;6.088;100.392;117;179
Ma‘ale Adummim;;;Maʻale Adummim|Maʻale Haʻadumim;31.777;35.299;136;124
Al Bīrah;;البيرة;Al Bira|Al Birah|Al'-Bira|Аль-Бира;31.91;35.216;136;200
Bherāmāra;;;Bhairamara|Bheramara;24.025;88.992;11;27
Kadiolo;;;Kajolo;10.55;-5.767;107;161
Limbang;;;LMN|Лимбанг;4.755;115.01;117;180
Madīnat ‘Īsá;;مدينة عيسى;Isa|Isa Town|Isa by|Мадинат-Иса;26.174;50.548;15;31
Burhaniye;;;Kemer;39.5;26.973;166;252
Masamba;;;MXB|Masambe;-2.554;120.328;74;119
Dār as Salām;;دار السلام;Dar as Salam;26.278;32.056;49;90
Abū Qīr;;أبو قير;Abokir|Abou Kir|Aboukir|Абу Кир;31.311;30.061;49;90
Dhī as Sufāl;;ذي سفال;Dhi Sifal|Dhi Sufal|Dhi as Sufal;13.834;44.115;178;274
Phultala;;;;22.717;89.512;11;27
’Aïn Azel;;;Ajn-Azel'|Ampere|Айн-Азель;35.818;5.511;46;87
‘Izbat al Burj;;عزبة البرج;Ezbet el-Burg;31.508;31.841;49;90
Umm Hājar;;;OUM|Oum Hadjer|Umm Hadschar|أم هاجر;13.295;19.697;159;245
Andkhoy;;;Andkho'y|Andkhoi|Andkhoj|Андхой;36.953;65.124;1;1
Dukuria;;;;23.711;90.374;11;27
Karatau;Каратау;;Қаратау|Chulak-Tau|Qaratau;43.18;70.459;92;144
Namlea;;;NAM|Nam' Lea;-3.262;127.093;74;120
Madaoua;;;Madawa;14.073;5.96;121;184
Al Bayda;;البيضاء;Al Bayda'|Al Baydha|Альбайда;13.985;45.573;178;274
Baniachang;;;Banivachong|Baniyachong;24.519;91.358;11;27
Saray;;;Sarai|Saraj|Сарай;40.533;49.717;8;24
Uchaly;Учалы;;;54.358;59.436;143;208
Loralai;;;LRG|Loraiar;30.371;68.598;133;196
Ohangaron;Ахангаран;;Akhangaran|Akhangaron|Kurama|Okhangaron;40.906;69.638;174;272
Otan Ayegbaju;;;Ota|Otan|Otan Aiyegbaju;7.948;4.788;122;185
Tayshet;Тайшет;;;55.933;97.99;143;221
Uglich;Углич;;;57.523;38.323;143;103
Vakfıkebir;;;Vakfikebir;41.046;39.276;166;252
Qaşr-e Qand;;;Barqan|Borgan|Qasr Qand;26.248;60.752;79;127
Kampung Ayer Keroh;;;Air Keruh|Ayer Keroh;2.265;102.28;117;179
Yolöten;Ёлётен;;Иолотань|Iolotan'|Iolotan’|Joljoten|Joloten|Yoloeten|Yolotan;37.299;62.36;164;250
Aghdam;;;Ag'dam|Agdam|Agdamas|آغدام|Агдам;39.991;46.927;8;24
Bijeljina;;;Beline|Bielina|Bieline|بلنه|Биелина;44.759;19.214;9;25
Ksour Essaf;;قصور الساف;Ksour Essef|Ksursef;35.418;10.995;165;251
Kulebaki;Кулебаки;;كولباكي;55.413;42.532;143;103
Troitsk;Троицк;;ترويتسك;55.485;37.307;143;103
Bäherden;Бахерден;;Бахарден|Бахарлй|Бахердэн|Баҳарден|Baeherden|Baharli|Baharly|Bakharden|Bakharlj|Bakherdehn|بهاردن;38.436;57.432;164;250
Taymā’;;;Taima|Taimah|Tayma';27.622;38.539;145;231
Kalbā;;;Ghalla|Ghallah|Kalba;25.051;56.354;0;0
Kahrīzak;;;Kahrizak|Kahrizak-e Mandekan|كهريزك;35.346;51.844;79;127
Kahrīzak;;;Kahrizak;35.517;51.361;79;127
Sungurlu;;;Сунгурлу;40.167;34.374;166;252
Jekulo;;;Djekoela|Djekoelo|Djekolo;-6.806;110.926;74;118
Baksan;Баксан;;باكسان;43.684;43.535;143;103
Tāybād;;;Taiabad|Taybad|Tayebad|تايباد;34.74;60.776;79;127
Havelian;;;Gavelian|Khavelian|Хавелиан;34.053;73.16;133;196
Tonekābon;;;Shahsavar|Shahsawar|Tonekabon|Тонекабон;36.816;50.874;79;127
Taman Tun Dr Ismail;;;Ttdi;3.145;101.626;117;179
Ogoja;;;;6.658;8.799;122;185
Dorcheh Pīāz;;;Darcheh Piaz|Dorcheh Peyaz|Dorcheh Piaz;32.615;51.556;79;127
Karangnongko;;;;-7.796;110.587;74;118
Rezh;Реж;;;57.371;61.404;143;208
Bayt Ḩānūn;;بيت حنون;Bait Hanun|Bajt Hanun|Bayt Hanun|Бейт-Ханун;31.535;34.536;136;199
Novovoronezh;Нововоронеж;;;51.315;39.219;143;103
Matamey;;;Matameye;13.423;8.475;121;184
Bambey;;;;14.701;-16.459;152;238
Tozeur;;توزر;TOE|Tauzar|Tauzaras|Тозер;33.92;8.134;165;251
Ḩarastā;;حرستا;Arasta Bassal|Harasta|Harasta al Basal;33.559;36.365;157;243
Tynda;Тында;;تيندا;55.149;124.737;143;223
Protvino;Протвино;;بروتفينو;54.868;37.216;143;103
Ataq;;عتق;AXK|Aataq|Atak|Атак;14.538;46.832;178;274
Dar el Beïda;;الدار البيضاء;Dar El Baida|Dar el Beida|Dar-ehl'-Bejda|Дар-эль-Бейда;36.713;3.212;46;87
Tanjung;;;TJG|Tandjoeng|Tandjung;-2.171;115.408;74;119
Banjul;;;BJL|Bandzhul|Bandzul|بانجول|Банжул;13.453;-16.578;62;106
Sumusţā as Sulţānī;;;Sumusta as Sultani|Sumusta el Sultani;28.917;30.85;49;90
Sestroretsk;Сестрорецк;;سسترورتسك;60.098;29.964;143;103
Aïn el Bya;;;Ain el Bya|Damesme;35.804;-0.302;46;87
Köneürgenç;Куня-Ургенч;;Koeneuergenc|Koneurgench|Konye-Urgench|Kounia-Ourguentch|Kuhna Gurganj|Kunja-Urgench;42.328;59.154;164;250
Zeghanghane;;;Segangan|Segangane;35.156;-3.002;102;156
Tokār;;طوكر;Taukar|Tawkar|Tokar;18.425;37.729;146;232
Douentza;;;Douenza|Duwanza;15.006;-2.952;107;161
Rostokino;Ростокино;;;55.833;37.667;143;103
Tursunzoda;Турсунзаде;;Турсунзода|Tursunsoda|Tursunzade|Turszunzoda|تورسونزاده;38.513;68.232;162;248
Beşikdüzü;;;Besikduzu|Sarli;41.052;39.233;166;252
Serik;;;Kokes|Koles|Kukes|Серик;36.917;31.105;166;252
Buston;Бустон;;Бӯстон|Чкалов|Chkalov|Chkalovsk|بوستان;40.234;69.695;162;248
Talas;;;Tafas|Талас;38.691;35.554;166;252
Golbahār;;;Sayeban Goli|Shahrak-e Golbahar;36.57;59.19;79;127
Debila;;;;33.517;6.95;46;87
Chetouane;;;Negrier;34.921;-1.295;46;87
Dargaz;;;Darreh Gaz|Mohammadabad;37.444;59.108;79;127
Katsina-Ala;;;Katsena Ala;7.169;9.285;122;185
Eqbālīyeh;;;Eqbaliyeh;35.302;51.536;79;127
Simpang;;;;-1.264;104.097;74;118
Serdobsk;Сердобск;;سردوبسك;52.459;44.217;143;103
Bogorodsk;Богородск;;بوغورودسك;56.101;43.51;143;103
Arris;;;;35.259;6.347;46;87
Jawi;;;;5.215;100.492;117;179
Yylanly;Ильялы;;Andalyp|Gorbansoltan|Gorbansoltan Eje adyndaky|Gurbansoltan|Gurbansoltan Eje adyndaky|Il'jaly;41.833;59.65;164;250
Médina Gounas;;;Gonasse|Medina Gonasse|Medina Gounas;13.136;-13.756;152;238
Salyan;;;Sal'jan|Sal'yany|Salian|ساليان|Сальян;39.596;48.985;8;24
Temryuk;Темрюк;;;45.269;37.398;143;103
Ar Rahad;;الرهد;Ar-Rahad|Ehr-Rakhad|Эр-Рахад;12.717;30.65;146;232
Dashtobod;Даштабад;;Даштобод|Дащобод|Дәштабад|Dashhobod|Dashtabad|Ul'yanovo|Ulyanovo|Ul’yanovo|دشت آباد;40.127;68.494;174;272
Zhetysay;Жетысай;;Джетысай|Жетісай|Dzhetysaj|Dzhetysay|Jetisoy|Zhetisaj|Zhetisay|Zhetysaj;40.776;68.328;92;144
Sarankhola;;;Dakshin Rajapur;22.31;89.791;11;27
Uzunköprü;;;Ivanski|Ouzoun Kioprou|Uzunk'oprju|Узункепрю;41.269;26.686;166;252
Ar Rābiyah;;;Ar Rabiyah;29.295;47.933;91;139
Igangan;;;;7.681;3.184;122;185
Qīāmdasht;;;Qiam Dasht|Shahin Dasht|Shahin Shahr|قيام دشت;35.524;51.651;79;127
Osmancık;;;Osmancik|Pimolisa;40.978;34.805;166;252
Masohi;;;;-3.298;128.969;74;120
Estahbān;;;Estahban|Estahbanat|Estehbanat|استهبان;29.127;54.042;79;127
Novokubansk;Новокубанск;;نوفوكيوبانسك;45.113;41.036;143;103
Lakki;;;Laki-Marwat|Lakki Marwat;32.607;70.912;133;196
Sheybān;;;Sheyban;31.408;48.795;79;127
Itu;;;;5.201;7.984;122;185
M’Daourouch;;;Dourouche|M'Daourouch|Madauros;36.078;7.82;46;87
Prijedor;;;Grad Prijedor|Priboj|Priedor|بريجيدور|Приедор;44.98;16.714;9;25
Sukhoy Log;Сухой Лог;;;56.908;62.034;143;208
’Aïn el Turk;;عين الترك;Ain-et-Turk|Aine et Turk|Ajn-ehl'-Terk|Айн-эль-Терк;35.744;-0.769;46;87
Betong;;;Beton'nk|Betonga|بيتونج|Бетонг;1.4;111.517;117;180
Kouroussa;;;Kurussa;10.65;-9.883;63;107
Hövsan;;;Chiovsan|Gousan|Gousany|هؤوسان|Говсан;40.374;50.085;8;24
Arys;Арысь;;Арись|Арыс|Aris|Aris'|Arys'|Arysas|Arys’|أريس;42.43;68.809;92;144
Srono;;;;-8.4;114.267;74;118
Jalilabad;;;Astrahanka|Astrakhan-Bazar|Astrakhanka|جليلاباد|Джалилабад;39.21;48.492;8;24
Kamunting;;;Kemunting;4.883;100.733;117;179
Qahā;;قها;Qaha;30.28;31.205;49;90
Slantsy;Сланцы;;سلانتسي;59.118;28.088;143;103
Izkī;;إزكي;Azki|Izki|Ziki;22.933;57.767;128;191
Kestel;;;;40.198;29.212;166;252
Hangu;;;;33.532;71.059;133;196
Ben Ahmed;;;Benahmed|Kasba Ben Ahmed;33.066;-7.242;102;156
’Aïn Deheb;;;El Ousseukh|El Ousseukhr|El Ousseukr;34.842;1.547;46;87
Al Qunayţirah;;القنيطرة;Al Qunaytirah|Al-Kuneytra|Cuneitre|Ель-Кунейтра;33.126;35.825;157;243
Kukës;;;Cucus|KFZ|Kukes|كوكيس|Кукъс;42.077;20.422;2;2
An Nuşayrāt;;النصيرات;An Nusayrat|Nusayrat|Nuseira;31.449;34.392;136;199
Rūdān;;;Bala Shahr|Bala Shahr-e Deh Barez|Deh Barez|دهبارز;27.442;57.192;79;127
Gharyan;;غريان;Gaariyaan|Garian|Gariao|Гарян;32.172;13.02;101;155
As Sadd;;;;25.286;51.501;139;204
Risalpur Cantonment;;;Risalpur;34.06;71.993;133;196
Teykovo;Тейково;;تيكوفو;56.859;40.54;143;103
Dubai International Financial Centre;;;;25.211;55.278;0;0
Old City;;القدس القديمة;Altstadt|Citta Vecchia|Hin kʻagakʻ|Старий Город;31.777;35.234;136;200
Dhabad;;;Debet|Dhabat|Dhabbad;6.432;46.462;153;239
Rāmsar;;;RZR|Ramsar|Ransar|رامسر;36.918;50.648;79;127
Blagodarnyy;Благодарный;;;45.098;43.436;143;103
Shibganj;;;Sibganj;24.685;88.156;11;27
Chernushka;Чернушка;;;56.507;56.077;143;208
Waingapu;;;Vajngapu|WGP|Waingapoe|Вайнгапу;-9.657;120.264;74;119
Yalutorovsk;Ялуторовск;;;56.653;66.3;143;208
Valuyki;Валуйки;;;50.197;38.117;143;103
Mulia;;;LII;-3.715;137.985;74;120
Novokazalinsk;Новоказалинск;;Айтеке Бі|Айтеке-Би|Айтэке-Бі|Әйтеке Би|AEiteke Bi|AEjteke Bi|Aiteke Bi|Ajtehke-Bi|Ajteke Bi|Ajteke-Bi;45.848;62.153;92;145
Görükle;;;Gorukle|Gurukle|Korukle;40.231;28.84;166;252
Develi;;;Everek|Evrek;38.391;35.492;166;252
Petagas;;;;5.912;116.05;117;180
Fūman;;;Fowman|Fowmen|Fuman|فومن;37.224;49.312;79;127
Tit Mellil;;;;33.558;-7.486;102;156
Tambolaka;;;TMC;-9.428;119.238;74;119
Saddat al Hindīyah;;سدة الهندية;Al Hindiyah|Hindiya|Nahiyat Saddat al Hindiyah;32.716;44.279;78;126
Kumo;;;;10.048;11.211;122;185
Tangi;;;;34.301;71.652;133;196
Kualakapuas;;;Koealakapoeas;-3.009;114.388;74;118
Sinkat;;;;18.84;36.835;146;232
Beslan;Беслан;;بسلان;43.193;44.533;143;103
‘Afak;;عفك;Afag|Afak|Afaq|Афак;32.064;45.247;78;126
Wangon;;;;-7.516;109.054;74;118
Sidi ech Chahmi;;;Sidi Chami|Sidi Chamy;35.659;-0.522;46;87
Şaḩneh;;;Sahna|Sahneh|Sehneh|صحنه;34.481;47.691;79;127
Hınıs;;;Hinis|Khnus|Хнус;39.358;41.693;166;252
Abay;Абай;;Abaj|Churbay-Nura|Churubay-Nura;49.635;72.865;92;144
El Kala;;القالة;Ehl'-Kaly|La Calle|Эль-Калы;36.896;8.443;46;87
Zorgo;;;Zorgho|Zorogo|زورغو|Зорго;12.249;-0.615;13;29
Ad Dilam;;الدلم;Dilam;23.991;47.162;145;231
Dinar;;;Apamea Cibotus|Celaenae|Динар;38.065;30.166;166;252
Kasimov;Касимов;;كاسيموف;54.944;41.403;143;103
Tahuna;;;NAH|Tahana|Tahoena;3.611;125.486;74;119
Yerköy;;;Yerkoy;39.638;34.467;166;252
Sumberpucung;;;Soemberpoetjoeng|Sumberputjung;-8.159;112.483;74;118
Mehrabpur;;;Mahrabpur;28.108;68.026;133;196
Hendek;;;Khandak;40.799;30.748;166;252
Safranbolu;;;Saframpoli|Safranbalu|ضلع سافرانبولو|Сафранболу;41.251;32.694;166;252
Shumerlya;Шумерля;;شومرلايا;55.501;46.413;143;103
Praya;;;LOP|Praja|Прая;-8.705;116.27;74;119
N’diareme limamoulaye;;;;14.781;-17.384;152;238
Tunceli;;;Kalan|Mameki|Mamekiye|تونجلي|Тунджели;39.099;39.544;166;252
Akçakoca;;;Akcakoca|Akcasehir|Akche Shehr;41.089;31.124;166;252
Āq Qalā;;;Aq Qalʻeh|Aq Qala|Pahlavi Dezh|آق قلا;37.014;54.455;79;127
Tangkak;;;Tangkah;2.267;102.545;117;179
Moussoro;;;Bahr el Ghazal|Musoro|موسورو|Мусоро;13.644;16.49;159;245
Magaria;;;;12.998;8.91;121;184
Korsakov;Корсаков;;كورسكوف;46.634;142.783;143;227
Panjakent;Пенджикент;;Панҷакент|Пәнҗәкәнт|Pandschakent|Pandzakent|Panjkent|Panxaquent|Pendjikent|بنجكنت;39.495;67.609;162;248
Goryachevodskiy;Горячеводский;;;44.024;43.092;143;103
El Affroun;;;El Afroun|El Alfroun;36.47;2.625;46;87
Fāyīd;;;Fa'id|Fayid;30.313;32.309;49;90
Zalinjay;;زالنجي;ZLX|Zalindzhaj|Zalindzi|Залинджай;12.909;23.471;146;232
Denai Alam;;;;3.16;101.515;117;179
Sibu Jaya;;;;2.24;111.971;117;180
Alam Damai;;;;3.06;101.741;117;179
Bukit Kerinchi;;;Bangsar South;3.106;101.668;117;179
Oke Ila;;;;7.95;4.983;122;185
Malakwal City;;;;32.555;73.212;133;196
Shu‘fāţ;;;Shuʻfat;31.817;35.227;136;200
Staraya Derevnya;Старая Деревня;;;59.988;30.243;143;103
Shtime;;;Shtimle|Stimle;42.433;21.04;177;207
Podujeva;;;Besiana|Besiane|Podjeve;42.911;21.193;177;207
Dragash;;;Dagash|Dragas|Драгаш;42.026;20.653;177;207
Ez Zahra;;;;36.746;10.308;165;251
Gul’kevichi;Гулькевичи;;;45.354;40.695;143;103
Al Burayj;;البريج;Al Buraij|Al-Bureij;31.439;34.403;136;199
Khangah Dogran;;;Khanga Dogran|Khangah-Dogra;31.833;73.622;133;196
Sungai Lalang;;;;5.7;100.514;117;179
Qīdar;;;Geydar Palnamnar|Ghaidar Paighambar|Keydar-Peygambar;36.115;48.591;79;127
Djamaa;;جامعة;Djama|Djemaa;33.534;5.993;46;87
Simav;;;Synaus;39.088;28.978;166;252
Piskent;Пскент;;Пескәнт|Пискент|Піскент|Pskent|Pskentas|بشقند;40.897;69.351;174;272
Sinop;;;NOP|SIC|Sanub|سينوب|Синоп;42.027;35.163;166;252
Eruwa;;;;7.539;3.425;122;185
Selama;;;Selamar;5.224;100.693;117;179
Rishton;Риштан;;Imeni Kuybysheva|Kuibyshev|Kuybishewo|Kuybyshe|Kuybyshev|Kuybyshevo;40.357;71.285;174;272
Aqsay;Аксай;;Ақсай|Aksaj|Aksay;51.168;52.998;92;140
Atbasar;Атбасар;;ATX|Atbasa|Atbasaras|Atbassar|Otbosar|آتباسار;51.809;68.358;92;144
Narang Mandi;;;Narang|Наранг;31.904;74.516;133;196
Dungun;;;Kuala Dungun;4.775;103.416;117;179
Aznakayevo;Азнакаево;;;54.858;53.08;143;103
Janīn;;جنين;Djenin|Dschenin|Dzhenin|Дженин;32.459;35.301;136;200
Al Waqf;;الوقف;Al Waqf wa al Qilaminah|Al-Wakf|Эль-Вакф;26.087;32.423;49;90
Le Plateau;;;;14.662;-17.44;152;238
Kutum;;;;14.2;24.667;146;232
Tādif;;تادف;Tadef|Tader|Tadif;36.348;37.531;157;243
Abinsk;Абинск;;أبينسك;44.871;38.158;143;103
Al Maḩmūdīyah;;المحمودية;Al Mahmudiyah|Al-Mahmudiyyah|El-Mahmudiya;31.184;30.524;49;90
Pīrgaaj;;;Pirgaaj|Pirganj;25.856;88.359;11;27
Malakwal;;;;32.554;73.213;133;196
Dinskaya;Динская;;;45.217;39.226;143;103
Bājitpur;;;Bajitpur|Bajutpur;24.216;90.95;11;27
Baltiysk;Балтийск;;;54.655;19.909;143;211
Tibiri;;;;13.563;7.048;121;184
Bāft;;;Baft|بافت;29.233;56.602;79;127
Makouda;;;Macouda;36.786;4.063;46;87
Karabulak;Карабулак;;كارابولاك;43.305;44.899;143;103
Trëkhgornyy;Трёхгорный;;;54.817;58.448;143;208
Gerāsh;;;Gerash|Girash;27.67;54.136;79;127
Nurlat;Нурлат;;نورلات;54.429;50.806;143;103
Char Bhadrāsan;;;;23.309;90.227;11;27
Zharkent;Жаркент;;Панфилов|Djarkent|Dzharkent|Jarkent|Panfilov|Scharkent;44.166;80.007;92;144
’Aïn Merane;;دائرة عين مران;Aine Merane|Rabelais;36.163;0.97;46;87
Ostrogozhsk;Острогожск;;أوستروغوجسك;50.866;39.078;143;103
Paxtaobod;Пахтаабад;;Kokankishlak|Koran-Kishlak|Pakhtaabad|Pakhtaobod|Quqonqishloq;40.929;72.497;174;272
Mechraa Bel Ksiri;;;Ksiri|Mechra Belqsiri|Mechra al Ksiri;34.574;-5.956;102;156
Nema Kunku;;;;13.25;-15.883;62;106
Cherchell;;شرشال;Caesarea Iol|Cercal|Cherche|Шершель;36.605;2.191;46;87
Kondopoga;Кондопога;;كوندوبوغا;62.204;34.269;143;103
Hādīshahr;;;Alamdal|Alamdam|Alamdar;38.848;45.662;79;127
Ranipur;;;Raripur;27.287;68.506;133;196
Kinel’;Кинель;;;53.227;50.626;143;210
Mātuail;;;Matuail;23.712;90.46;11;27
Staraya Russa;Старая Русса;;;57.996;31.36;143;103
Sāqultah;;ساقلتة;Saqulta|Saqulta and el ʻArab|Saqulta and el ‘Arab;26.658;31.671;49;90
Utmanzai;;;Uttamanza|Uttmanzai;34.188;71.763;133;196
Göksun;;;Goksun;38.021;36.497;166;252
Blagoveshchensk;Благовещенск;;بلاغوفيشتشينسك;55.035;55.977;143;208
Mahrīz;;;Mahriz|Mehriz|مهريز;31.584;54.443;79;127
Saraqib;;سراقب;Sarakeb|Saraqeb;35.864;36.806;157;243
Ferdowsīyeh;;;Baratabad|Ferdows|Ferdowsiyeh|برات آباد;35.601;51.065;79;127
Douz;;;Duz|Дуз;33.466;9.02;165;251
Razzakov;Раззаков;;Ісфана|Исфана|Isfana|Isfina|اسفنه;39.839;69.528;86;134
Çay;;;Cay|Kej|Кей;38.592;31.029;166;252
Pangururan;;;Pangoeroeran|Panguruan;2.608;98.696;74;118
Bayt al Faqīh;;بيت الفقيه;Bait al Faqih|Bayt al Fakih Ibn ʻUdjayl|Bayt al Fakih al-Saghir;14.516;43.324;178;274
Zaida;;;;34.059;72.467;133;196
Pandaan;;;Pandakara|Paodakan;-7.653;112.688;74;118
Imishli;;;Emishti|Imishly|إميشلي|Имишли;39.871;48.06;8;24
Gafargaon;;;Gaffargaon|Ghafargaon;24.432;90.558;11;27
Râs el Aïoun;;;Ras el Aioun|Ras el Ayoun|Rass el Aioun;35.674;5.645;46;87
Tobelo;;;;1.728;128.009;74;120
Slavgorod;Славгород;;سلافغورود;53.0;78.647;143;216
Bordj Ghdir;;;Bordj R'dir|Bordj Redir;35.901;4.898;46;87
Fereydūn Kenār;;;Faridun Kinar|Fereidun Kenar|Fereydun Kenar|فريدون كنار;36.685;52.519;79;127
Kushva;Кушва;;كوشفا;58.287;59.748;143;208
Asilah;;صيلة;Arcila|Arcilas|Arsila|Асилах;35.465;-6.034;102;156
Dīvāndarreh;;;Divan Darra|Divandarreh|Diwan Darreh|ديواندره;35.914;47.024;79;127
Ust’-Dzheguta;Усть-Джегута;;;44.083;41.976;143;103
Tabount;;;;30.903;-6.916;102;156
Réo;;;Reo|ريو|Рео;12.32;-2.471;13;29
Zuwarah;;زوارة;WAX|Zouara|Zuara|Зуара;32.931;12.082;101;155
Umluj;;أملج;UHT|Umm Lej;25.021;37.269;145;231
Ceerigaabo;;;Cerigaabo|ERA|سيريجابو|Серигабо;10.616;47.368;153;239
Beni Tamou;;;;36.538;2.822;46;87
Hadjout;;;Marengo;36.513;2.414;46;87
Luuq;;;LGX|Lugh|Lugh Ferrandi|Лук;3.803;42.544;153;239
Bla;;;Bila;12.951;-5.756;107;161
Azzaba;;جماب;Jemmapes|Аззаба;36.739;7.105;46;87
Kashmor;;;Kashmore;28.433;69.584;133;196
Marmaris;;;Mararis|Marmarice|ضلع مرمارس|Мармарис;36.855;28.274;166;252
El Ksar;;;Al Qasr;34.399;8.804;165;251
Kalāleh;;;KLM|Kalalah|Kalaleh|كلاله;37.379;55.493;79;127
Artëmovskiy;Артёмовский;;;57.354;61.871;143;208
Krasnoznamensk;Краснознаменск;;كراسنوزنامنسك;55.595;37.052;143;103
Kuala Tungkal;;;Koealatoengkal|Kualatungkal;-0.816;103.461;74;118
Tabanan;;;;-8.541;115.125;74;119
Petrovsk;Петровск;;بيتروفسك;52.309;45.39;143;212
Beni Douala;;;Beni Doula;36.62;4.083;46;87
Dowlatābād;;;Daulatabad|Dowlatabad|دولت آباد;32.8;51.696;79;127
Lebaksiu;;;Lebaksioe;-7.05;109.144;74;118
Jerantut;;;;3.936;102.363;117;179
Alipur;;;;29.382;70.911;133;196
Labuan;;;Laboean|Laboehan;-6.378;105.83;74;118
Aïn Taya;;عين طاية;Ain Taya|Aine Taya;36.793;3.287;46;87
Ubari;;أوباري;Awbari|Oubari|QUB|Убари;26.59;12.775;101;155
Bāgh;;;Bagh;33.981;73.776;133;196
Mlonggo;;;;-6.533;110.7;74;118
Biltine;;;Biltin|بلتن|Билтин;14.527;20.926;159;245
As Sūkī;;;As Suki|Es Suki;13.317;33.883;146;232
Delījān;;;Dalijan|Delijan|Dilijan|دليجان;33.99;50.684;79;127
Chamrān;;;Chamran|Shahrak-e Shahid Chamran;30.708;49.163;79;127
Severoural’sk;Североуральск;;;60.153;59.952;143;208
Zhangatas;Жанатас;;Жаңатас|Dzhanatas|Dzhanytas|Zhanatas;43.563;69.732;92;144
Ayagoz;Аягоз;;Аягуз|Аягөз|Ajagoz|Ajaguz|Ayaguz|Ayakoz|Sergiopol';47.964;80.434;92;144
Mukah;;;MKM|Muka;2.894;112.091;117;180
Naudero;;;Naundero;27.667;68.361;133;196
Yablonovskiy;Яблоновский;;;44.989;38.943;143;103
Orodara;;;أورودارا|Ородара;10.981;-4.919;13;29
La Sebala du Mornag;;;Cebala-du-Mornag|La Cebala|La Cebala du Mornag;36.679;10.292;165;251
Sidi Abid;;;;34.7;10.695;165;251
Kizilyurt;Кизилюрт;;;43.203;46.866;143;103
Nartkala;Нарткала;;نارت كالا;43.554;43.855;143;103
Istra;Истра;;;55.92;36.869;143;103
Bengkayang;;;Bengkajang|Benkajang;0.832;109.436;74;121
Gökdepe;Геок-Тепе;;Geok-Tepe|Gokdepe;38.159;57.961;164;250
Segezha;Сегежа;;;63.745;34.316;143;103
El Attaf;;;Ehl'-Attafom|Les Attafs|Эль-Аттафом;36.224;1.672;46;87
Al Mithnab;;المذنب;Al Midnab|Al Miznab|Midhnib;25.86;44.222;145;231
Zima;Зима;;زيما;53.92;102.044;143;221
Tondano;;;Тондано;1.305;124.913;74;119
Kaka;Кака;;Каахка|Chaacha|Kaakcha|Kaakhka;37.348;59.614;164;250
Ziniaré;;;Zimare|Zinarie|Ziniare|زينيار|Зиниаре;12.582;-1.298;13;29
Niangoloko;;;N'jangoloko|Нианголоко;10.283;-4.917;13;29
Dobryanka;Добрянка;;;58.465;56.413;143;208
Farīj Kulayb;;فريج كليب;Farij Kulayb;25.313;51.493;139;204
Farīj al Amīr;;فريج الأمير;FarijalAmir;25.287;51.471;139;204
Çeşme;;;Cesme|Cheshme|Chesme|Чешме;38.326;26.306;166;252
Vaḩīdīyeh;;;Dusha|Vahidieh|Vahidiyeh|دوشا;35.714;51.471;79;127
Vaḩīdīyeh;;;Vahidieh|Vahidiyeh|وحيديه;35.607;51.035;79;127
Verkhniy Ufaley;Верхний Уфалей;;;56.055;60.226;143;208
Kerki;Керки;;Атамырат|Керкі|Atamurat|Atamyrat|KEA|Qarki|Zamm;37.836;65.211;164;250
Gerisek;;;Gereck Kampong|Gerisik;2.21;102.71;117;179
Mangʻit;Мангит;;Manghit|Манғит|Manga|Mangit|Mangyt;42.116;60.06;174;271
Khvāf;;;Khaf|Khvaf|Qasabeh-ye Rud|خواف;34.576;60.141;79;127
Trebinje;;;Trebigne|Trebin'e|Trebine|تريبينيه|Требине;42.712;18.344;9;25
Laâttaouia;;;;31.835;-7.314;102;156
Primorsko-Akhtarsk;Приморско-Ахтарск;;بريمورسكو-أختارسك;46.048;38.179;143;103
El Arrouch;;;QHH;36.653;6.836;46;87
Kotovsk;Котовск;;كوتوفسك;52.59;41.503;143;103
Kamenka;Каменка;;كامينكا;53.181;44.049;143;103
Yarīm;;يريم;Jarim|Yarim|Yerim|Ярим;14.298;44.378;178;274
Aral;Арал;;Аралск|Аральск|Аральское Море|Аральськ|Aral Sea|Aral's'k|Aral'sk|Aral'skoe More|Aral'skoye More;46.802;61.663;92;145
Kapit;;;KPI|Kapit Fort|Капит;1.995;112.933;117;180
Asha;Аша;;;55.0;57.255;143;208
Zintan;;الزنتان;As-Sintan|Az Zintan|Ehz-Zintan|Эз-Зинтан;31.932;12.253;101;155
Qorasuv;Карасу;;Il'ichevsk|Il’ichevsk|Imeni Il'icha|Imeni Il’icha|Imeni Voroshilovo|Kara-Soo;40.728;72.886;174;272
Esik;Есик;;Єсік|Иссиқ|Иссык|Ишек|Iessik|Ishek|Isik|Issok|Issyk;43.355;77.452;92;144
Sidi Slimane Echcharaa;;;;34.908;-2.351;102;156
Reggane;;رقان;Reggan|Zaouiet Reggan;26.716;0.171;46;87
El Aouinet;;;Aouinet-ed-Dieb|Aouinet-el-Dieb|Clairefontaine;35.867;7.887;46;87
Ndibène Dahra;;;;15.334;-15.477;152;238
Badr;;;Madinat Badr;30.136;31.715;49;90
Marks;Маркс;;ماركس;51.71;46.746;143;212
Jūybār;;;Baghlu|Juybar|جويبار;36.641;52.912;79;127
Al Başalīyah Baḩrī;;;Al Basaliyah Bahri|El Bisaliya Bahari|Zimam al Basaliyah Bahri;25.15;32.717;49;90
Moninnpébougou;;;Manimpe|Monempe|Monimpe;14.151;-5.521;107;161
Farafenni;;;Farafenis;13.567;-15.6;62;106
’Aïn el Melh;;;Ain Melah|Ain Melh|Ain Mellah|Айн-эль-Мельх;34.841;4.164;46;87
Tanggulangin;;;Tanggoelangin|Tangoelangin;-7.5;112.7;74;118
Awlād Şaqr;;أولاد صقر;Aulad Saqr|Awlad Saqr;30.931;31.699;49;90
Dikhil;;;Dakhil|Dicchil|دخيل|Дикхиль;11.105;42.37;43;84
Gdyel;;قديل;Gdeyel|Gudhiel;35.781;-0.426;46;87
Şarkîkaraağaç;;;Dogukaraagac|Karaagac|Sarkikaraagac;38.079;31.366;166;252
Gudermes;Гудермес;;غوديرميس;43.351;46.101;143;103
Abu Suweir-el-Mahatta;;;Abu Suwayr|Abu Suwayr al Mahattah|Abu Suweir;30.57;32.115;49;90
Babanūsah;;;Babanusa|Babanusah;11.333;27.8;146;232
Oyim;Ойим;;Аим|Aim|Ojim;40.82;72.742;174;272
Léré;;;Lere|ليري;9.645;14.215;159;245
Sungkai;;;Sungkaj|Sungkei|Сунгкай;4.0;101.317;117;179
Kholmsk;Холмск;;;47.046;142.049;143;227
Maloyaroslavets;Малоярославец;;مالوياروسلفتس;55.015;36.472;143;103
Kaïs;;;Edgar-Ouinet|Edgar-Quinet|Kais;35.495;6.925;46;87
Sélibaby;;سيلبابي;SEY|Saylibabi|Seliba|Селиба;15.158;-12.184;112;165
Setharja Old;;;;27.213;68.469;133;196
Velikiy Ustyug;Великий Устюг;;;60.762;46.314;143;103
Badarganj;;;Badarganja;25.674;89.054;11;27
Shaqlāwah;;شقلاوة;Shaglawa|Shaklawa|Shaqlawa;36.404;44.326;78;126
Tamalous;;تمالوس;;36.838;6.64;46;87
Sebdou;;;;34.637;-1.331;46;87
Sik;;;Sik Dalam|Syed;5.833;100.75;117;179
Al Abyār;;;Alabia|El Abiar|Madirat al Abyar;32.19;20.597;101;155
Lola;;;;7.8;-8.533;63;107
Bahārak;;;Bagorak|Baharak|Baharestan|بهارك|Бахарак;37.003;70.907;1;1
Aïn Bessem;;عين بسام;Ain Bessem;36.293;3.673;46;87
In Salah;;إن صالح;Ain Sala|Ajn Salih|Ajn-Salakh|Айн-Салах;27.197;2.479;46;87
Yubileyny;Юбилейный;;يوبيلييني;55.933;37.833;143;103
Mateur;;;Matem|Matir;37.04;9.666;165;251
Ṣafādasht;;;صفادشت;35.692;50.848;79;127
Desnogorsk;Десногорск;;ديسنوغورسك;54.151;33.282;143;103
Bor;;;Bor i Nigde|Distretto di Bor|بور|Бор;37.891;34.559;166;252
Nouna;;;Naunna|XNU|نونا|Наунна;12.729;-3.863;13;29
Al-ʻUla;;العلا;Al Ola|Al ʻUla|Al'-Ula|Аль-Ула;26.609;37.923;145;231
Ḩayy al Quwaysimah;;حي القويسمة;Al Quwaysimah|El Quweisima|El Quweisme;31.91;35.95;83;131
Kudat;;;KUD;6.887;116.824;117;180
Farrokh Shahr;;;Qahferokh|Qahofrokh;32.272;50.98;79;127
Lukhovitsy;Луховицы;;لوخوفايتسي;54.977;39.044;143;103
Jaten;;;Djaten;-7.577;110.897;74;118
Udomlya;Удомля;;;57.876;35.007;143;103
Slobodskoy;Слободской;;;58.731;50.171;143;213
Jayrūd;;جيرود;Djeroud|Djerud|Jairoud;33.807;36.739;157;243
Drozhzhino;Дрожжино;;;55.528;37.599;143;103
Nurota;Нурата;;Нурота|Nurata;40.561;65.689;174;271
Boyolangu;;;Bojolangoe|Bojolangu;-8.118;111.894;74;118
Banī Suwayf al Jadīdah;;;;29.033;31.114;49;90
Bogdanovich;Богданович;;;56.777;62.051;143;208
Maşyāf;;مصياف;Imranie|Massiaf|Massiyaf;35.065;36.341;157;243
Zarqān;;;Zargan|Zarghanak|Zarqan|زرقان;29.772;52.719;79;127
Kawasan Penempatan Ulu Sungai Benut;;;Ulu Benut Sungai;1.754;103.28;117;179
Kawasan Penempatan Ulu Benut Tiga;;;;1.75;103.277;117;179
Kawasan Penempatan Ulu Benut Lima;;;;1.744;103.321;117;179
Demnate;;;Demnat|Demnot;31.734;-7.005;102;156
Shaqra;;شقراء;Ash Shaqra'|Shagra|Shaqra';25.24;45.251;145;231
Kumru;;;Karacali|Кумру;40.874;37.264;166;252
Zaqatala;;;Sakataly|ZTU|Zagatala|زاقاتالا|Закатала;41.632;46.645;8;24
Ḩarir;;حرير;Dayrah Harir|Harir|Herir;36.551;44.353;78;126
Ma‘arratmişrīn;;معرتمصرين;Ma'arrat Shemarin|Maʻarrat Misrin|Maʻarrat Misriyn;36.012;36.672;157;243
Etlik;;;;39.982;32.825;166;252
Kurtalan;;;Misirdic|Misric;37.925;41.685;166;252
Akçakale;;;Akcakale|Akcekale|Akchakale|أقجة قلعة|Акчакале;36.711;38.947;166;252
Inta;Инта;;إنتا;66.032;60.166;143;103
Yeşilli;;;Rismil|Yesilli;37.338;40.817;166;252
Aïn Smara;;عين سمارة;Ain Smara|Aine Smara;36.267;6.501;46;87
Quţūr;;قطور;Kotur|Qotur|Qutur;30.972;30.956;49;90
Nguigmi;;;Ngigmi;14.25;13.109;121;184
Manouba;;منوبة;La Manouba|La Manoumpa|Мануба;36.81;10.096;165;251
Kyzyl-Kyya;Кызыл-Кия;;Кызыл-Кыя|Kizol-Kiva|Kizyl-Kiya|Kyzyl-Kija|Kyzyl-Kiya|Kyzyl-Kyja;40.257;72.128;86;134
Taman Pelangi;;;;2.428;102.68;117;179
Midoun;;;Midun|Мидун;33.808;10.992;165;251
Djidiouia;;;Djidioua|Djidjiouia;35.93;0.829;46;87
Barbacha;;برباشة;Souk et Tleta;36.567;4.967;46;87
Arfoud;;;Ehrfud|Erfoud|Эрфуд;31.435;-4.233;102;156
Donskoy;Донской;;;53.968;38.332;143;103
Of;;;Off|Ophius;40.941;40.259;166;252
Kimovsk;Кимовск;;كيموفسك;53.973;38.535;143;103
Kampung Kerubong;;;Kampong Kerubong|Kampong Krubong;2.296;102.254;117;179
Katobu;;;Kahoboe|Kataboe;-4.83;122.726;74;119
Bougaa;;;Lafayette;36.333;5.088;46;87
Znamensk;Знаменск;;زنامينسك;48.584;45.734;143;215
Maḩallat Damanah;;محلة دمنة;Mahallat Damanah|Mahallat Dimnah|Mahallet Damaha;31.073;31.495;49;90
Tatau;;;;2.883;112.85;117;180
’Aïn el Bell;;;Ain el Ibel|Ajn-ehl'-Bella|Fontaine des Chameaux|Айн-эль-Белла;34.344;3.225;46;87
İmamoğlu;;;Imamoglu;37.265;35.657;166;252
Mamu Kanjan;;;Mamu Kandzan;30.83;72.799;133;196
Hīt;;هيت;Hit;33.637;42.828;78;126
el hed;;الحد;El Maten|Il Maten|Il Matene;36.65;4.774;46;87
Amlapura;;;Karangasem|Karangasem Amlapura|Амлапура;-8.45;115.617;74;119
Amlapura city;;;Amlapura|Karangasem|Амлапура;-8.449;115.606;74;119
Saḩar;;سحر;Sahar;15.316;44.309;178;274
Borj Cedria;;;;36.697;10.387;165;251
Sharqpur Sharif;;;Sharakpur|Shargpur|Sharqpur;31.461;74.101;133;196
Privolzhskiy;Приволжский;;;51.409;46.048;143;212
Maḩmūdābād;;;Mahmudabad|محمود آباد;36.632;52.263;79;127
Remchi;;الرمشي;Montagnac;35.062;-1.434;46;87
Pekan;;;Пекан;3.484;103.4;117;179
Al Qanţarah;;القنطرة;Al Qantarah|Al-Qanatarah East|El Kantara;30.857;32.312;49;90
Bandar Nabawan;;;Nabawan|Nebawan;5.039;116.427;117;180
Gorodets;Городец;;غوروديتس;56.655;43.473;143;103
Bhera;;;Bkhera|Bwera|بهيرة|Бхера;32.482;72.909;133;196
Al Qaryatayn;;القريتين;El Qaryatein|Kariatein;34.23;37.241;157;243
Dursh Khela;;;Bar Durshkhela|Bara Drush Khel;35.0;72.452;133;196
Nakhabino;Нахабино;;;55.849;37.178;143;103
Megarine;;;Meggarine;33.192;6.087;46;87
Kavār;;;Kaval|Kavar;29.205;52.69;79;127
Nabīnagar;;;;23.888;90.968;11;27
Fianga;;;فيانكا|Фианга;9.915;15.14;159;245
Morrelgonj;;;Fakirertakia|Morrelganj;22.456;89.856;11;27
Sosnovoborsk;Сосновоборск;;سوسنوفوبورسك;56.122;93.338;143;218
Salqīn;;سلقين;Salkine|Salqin|Salqine;36.139;36.452;157;243
Sīdī Bin Zīnah;;سيدي بن زينة;Raqdalin|Regdalin|Riqdalin;32.887;11.987;101;155
Youri Kourtéré;;;Youri|Youri Kourtere|Yuri;13.334;2.248;121;184
Kudymkar;Кудымкар;;كوديمكار;59.015;54.653;143;208
Zégoua;;;Zegoua|Zegua|Zeguwa;10.488;-5.649;107;161
Raiwind;;;;31.249;74.215;133;196
Rass el Djebel;;;Ra's al Jabal|Ras Djebel|Ras el Djebel;37.216;10.125;165;251
Mozhaysk;Можайск;;موجايسك;55.502;36.027;143;103
Pankshin;;;;9.325;9.435;122;185
Sédhiou;;;Sedhiou|Sedhiu|Sedzhiu|سيديو|Седжиу;12.708;-15.557;152;238
Barabinsk;Барабинск;;بارابينسك;55.351;78.359;143;220
Bouarfa;;;Bordj de Bou Arfa|Bou Arfa;32.534;-1.962;102;156
Ceylanpınar;;;Ceylanpinar|Cylanpinar|Dzheylanpynar;36.847;40.05;166;252
Airmadidi;;;Airmodidi|Ajer Madidi|Айрмадиди;1.428;124.978;74;119
Bandar;;;;2.05;99.75;74;118
Jam;;;Jam-e Jam|Jamm|جم;27.83;52.325;79;127
Bulanık;;;Bulanik;39.087;42.272;166;252
Bektemir;Бектемир;;Kolkhoz Imeni Akhunbabayeva;41.21;69.334;174;272
Mehdia daira de meghila;;;Burdeau|Mahdia|Makhdija|Махдия;35.431;1.757;46;87
Mangistau;Мангистау;;Мангышлак|Маңғыстау|Mangghyshlaq|Mangghystau|Manghyshlaq|Mangyshlak;43.691;51.322;92;141
Kutoarjo;;;Koeta'ardja|Koeta’ardja|Koetoardjo;-7.717;109.913;74;118
Diré;;;Dire;16.257;-3.401;107;161
Tandaltī;;;Tandalti|Tendelti;13.017;31.867;146;232
Souk et Tnine Jorf el Mellah;;;El Zoco el Tenin de Yorf el-lah|Et Tnine Jorf el Mellah|Jorf-el-Melha;34.492;-5.508;102;156
Kolenté;;;Kolenten;10.286;-12.437;63;107
Al Burayqah;;البريقة;El-Brega|LMQ;30.406;19.574;101;155
Eyvān;;;Aiwan|Bagh-e Shah|Bagh-i-Shah|ايوان;33.827;46.31;79;127
Bahau;;;;2.808;102.405;117;179
Banī Suhaylā;;بني سهيلا;Bani Sueheyla|Bani Suhajla|Bani Suhayl|Бани-Сухайла;31.343;34.323;136;199
Mehdya;;;Mahdia Plage|Media|Mehdaia;34.256;-6.673;102;156
Sarahs;;;Saragt|Sarakhs|Serakhs;36.524;61.215;164;250
Siliana;;سليانة;Silyanah|Souk el Kremis|Силиана;36.085;9.371;165;251
Ţafas;;طفس;Tafas|Tafass|Тафас;32.737;36.067;157;243
Ar-Rawḍah;;;;31.323;31.761;49;90
Karangampel;;;;-6.462;108.452;74;118
Bama;;;;12.036;-4.399;13;29
Bittou;;;Bitou|Bittu;11.258;-0.306;13;29
Al Maḩāwīl;;المحاويل;Al Mahawil|Khan al Mahawil|Mahawil;32.661;44.409;78;126
Kuala Belait;;;Belait|KUB|كوالا بيلايت|Куала-Белаит;4.584;114.231;18;34
Koungheul;;;Koungueul;13.983;-14.8;152;238
Ortaköy;;;Ortakoy;38.737;34.039;166;252
Atar;;آتار;ATR|Atara|Атар;20.519;-13.046;112;165
Pavlovskaya;Павловская;;;46.139;39.786;143;103
Travnik;;;Traunik|Travnikas|ترافنيك|Травник;44.226;17.666;9;25
’Aïn Benian;;;Ain Berrian|Bou Ismail|Castiglione;36.803;2.922;46;87
Likino-Dulevo;Ликино-Дулево;;;55.708;38.954;143;103
Kula;;;Kovla|Kul|Кул;38.547;28.65;166;252
Dyurtyuli;Дюртюли;;;55.487;54.862;143;208
Kuçovë;;;Kuchova|Kucova|Kucove|كوتشوفا|Кучова;40.8;19.917;2;2
Freha;;;Freda;36.752;4.316;46;87
Kuala Kurau;;;Kuala Kura;5.018;100.428;117;179
Rostov Veliky;Ростов Великий;;روستوف;57.191;39.413;143;103
Taman Seremban Jaya;;;Seremban Jaya;2.683;101.97;117;179
Mimarsinan;;;Kalikratya|Мимарсинан;41.015;28.561;166;252
Şān al Ḩajar al Qiblīyah;;صان الحجر القبلية;San al Hajar|San al Hajar al Qibliyah|San al-Hajar al-Qibliyyah|Танис;30.975;31.872;49;90
Khairpur Tamewah;;;Khairpur;29.581;72.238;133;196
Nasarawa;;;Nassarava|Nassarawa|Нассарава;8.539;7.708;122;185
Kafr Shukr;;;;30.55;31.244;49;90
Goré;;;Gore|جوري;8.65;16.517;159;245
Kesabpur;;;Keshabpur;22.907;89.22;11;27
Ḩadīthah;;حديثة;Al Hadithah|Haditha|Hadithah|Хадита;34.137;42.377;78;126
Baalbek;;بعلبك;Baʻalbak|Baʻlabak|Baʻlabakk|Баалбек;34.006;36.218;94;148
Nahiyat Ghammas;;غماس;Al Ghammas|Ghammas;31.743;44.62;78;126
Kachia;;;;9.873;7.954;122;185
Aïn Taoujdat;;;Ain Taoudjad|Ain Taoudjat|Ain Taoujat;33.936;-5.213;102;156
Sidi Moussa;;;;36.606;3.088;46;87
Gumdag;Гумдаг;;Гумдаге|Комтау|Gumdage|Khudaidag|Khuday-Dag|Komtau|Kum-Dag|قومداغ;39.206;54.591;164;250
Yugorsk;Югорск;;;61.312;63.331;143;208
Gerik;;;Grik;5.417;101.133;117;179
Jubayt;;جبيت;Dzubajt|Gabet|Gebeit|Гебейт;18.953;36.834;146;232
Kharan;;;Kharan Kalat|Kharon Kalat;28.585;65.415;133;196
Tillabéri;;;Tillaberi|Tillabery|تيلابيري|Тиллабери;14.207;1.454;121;184
Ţūd;;طود;At-Tud|Iod|Tawd;25.583;32.533;49;90
Panarukan;;;Panaroekan;-7.702;113.918;74;118
Karasu;;;Incili|Incirli;41.104;30.697;166;252
Chak Five Hundred Seventy-five;;;Uorberton|Warburton|Уорбертон;31.545;73.829;133;196
Sorochinsk;Сорочинск;;;52.429;53.15;143;208
Ḥawṭah Banī Tamīm;;;;23.496;46.878;145;231
Dahmani;;الدهماني;Abbah Qusur|Ebba Ksour;35.944;8.828;165;251
Şūrān;;صوران;Sawran|Soran|Souran|Суран;35.292;36.748;157;243
Tamesna;;;;33.818;-6.917;102;156
Lokbatan;;;Lo'kbatan|Loekbatan|Локбатан;40.326;49.734;8;24
Lahat;;;;4.539;101.037;117;179
Zarhalol;Коммунизм;;Бошқалъа|Зарҳалол|Bashkala|Bishkala|Boshkala|Kommunizm;37.465;68.169;162;248
Mednogorsk;Медногорск;;مدنوغورسك;51.406;57.588;143;208
Vushtrri;;;Vicianum|Vicitirin|Vuchitrn|Вучитрн;42.823;20.968;177;207
Mont Kiara;;;;3.169;101.651;117;179
Bayān;;بيان;Bajan|Bayan|Баян;29.303;48.049;91;139
Al-Fāw;;;;14.108;34.092;146;232
Nok Kundi;;;Kondi|Kundi|Nag Kundi;28.827;62.75;133;196
Sabirabad;;;Petropavlovka|Petropavlovskoye|صابرآباد|Сабирабад;40.009;48.477;8;24
L’Arbaa Naït Irathen;;;Fort National|L'Arbaa Irathen Nait|L'Arbaa Nait Irathen;36.631;4.199;46;87
Nowshera Cantonment;;;;33.998;71.998;133;196
Diéma;;;Diema|Diena|Jema;14.54;-9.192;107;161
Banamba;;;Bananba;13.548;-7.448;107;161
Aïn Kercha;;;Ain Kercha|Ain Kercka|Aine Kercha;35.925;6.695;46;87
Topki;Топки;;;55.277;85.614;143;217
Kirzhach;Киржач;;كيرجاتش;56.153;38.855;143;103
Suzak;Сузак;;;40.898;72.905;86;134
Oadar Temsia;;;Temsia;30.365;-9.41;102;156
Karamürsel;;;Karamursel|Karamusal;40.691;29.616;166;252
Şaḩnāyā;;صحنايا;Sahnaiya|Sahnaya;33.425;36.226;157;243
Oued Sly;;مالاكف;Malakoff|Malakoft|Oued Sli;36.101;1.199;46;87
Fārsān;;;Farsa|Farsan|Farsian|فارسان;32.257;50.561;79;127
Khorugh;Хорог;;Хоруғ|Khorog|Khorug|Xorog|خروغ;37.49;71.553;162;248
Murzuk;;مرزق;Marzuq|Mourzouk|Mursuk|Мурзук;25.916;13.918;101;155
Amīr Kolā;;;Amir Kala|Amir Kola|Amir Qalʻen|امير كلا;36.597;52.666;79;127
Chemor;;;Cemur|Chemur;4.721;101.119;117;179
Starominskaya;Староминская;;;46.531;39.052;143;103
Robbah;;;;33.28;6.91;46;87
İncirli;;;Incirli;39.984;32.843;166;252
Illéla;;;Ilella|Illela|Illeta;14.46;5.244;121;184
Bandar-e Lengeh;;;BDH|Bandar Langeh;26.562;54.884;79;127
Chichaoua;;;Chichaua|Mzala Chichaoua;31.544;-8.763;102;156
Mehar;;;;27.18;67.821;133;196
Borzya;Борзя;;;50.391;116.534;143;225
Kemalpaşa;;;Karabel|Kemal'pasha|Kemalpasa|Кемальпаша;38.426;27.417;166;252
Görele;;;Elehu|Elevi|Gerele|Гереле;41.031;39.003;166;252
Binnish;;بنش;Binnesh|Binnich;35.957;36.714;157;243
Beykonak;;;;36.326;30.303;166;252
Bakau New Town;;;;13.473;-16.685;62;106
Sidareja;;;Sidaredja;-7.485;108.792;74;118
Télimélé;;;Telimele;10.9;-13.033;63;107
Toʻraqoʻrgʻon;Туракурган;;To‘rqao‘rg‘on|Тўрақўрғон|Toʻrqaoʻrgʻon|Turagurghon|Turakurgan|Tyurya-Kurgan;41.0;71.512;174;272
Khairpur Nathan Shah;;;Khairpur|Khairpur Nathoshah;27.091;67.735;133;196
Jāsim;;جاسم;Dzhasim|Jacem|Jasem|Джасим;32.991;36.061;157;243
Bakri;;;Bakeri|Bukit Bakri|Бакри;2.044;102.653;117;179
Tahla;;;El Ayba Tahalla|Tahala;34.05;-4.422;102;156
Bouinan;;;Bouinane;36.532;2.992;46;87
Şidfā;;صدفا;Sidfa|Sidfah;26.966;31.38;49;90
Dalung;;;;-8.626;115.17;74;119
Bhāndāria;;;Bhandaria;22.489;90.063;11;27
Bogoroditsk;Богородицк;;بوغوروديتسك;53.772;38.123;143;103
Pakisaji;;;Pakisadji|Pakisadji l;-8.066;112.598;74;118
Kuah;;;Kuakh|Kuan|Куах;6.326;99.843;117;179
Balabanovo;Балабаново;;;55.182;36.661;143;103
Al Ḩawātah;;;Al Hawatah|Al Hawwata|El Hawata;13.417;34.633;146;232
Selogiri;;;;-7.783;110.867;74;118
Berriane;;;Berrian|ZBI;32.826;3.767;46;87
Bankass;;;Bankas|Bankasse;14.078;-3.516;107;161
Lewoleba;;;LWE;-8.372;123.418;74;119
Kifrī;;كفرى;Kiffri|Kifri|Kufri|Кифри;34.69;44.961;78;126
Kostomuksha;Костомукша;;;64.571;30.577;143;103
Muborak;Мубарек;;Муборак|Мөбарәк|Maburek|Mubarek|Mubarekas;39.255;65.153;174;271
Seria;;;Serija|Сериа;4.606;114.325;18;34
Mīnūdasht;;;Minudasht|مينودشت;37.23;55.372;79;127
Meskiana;;;La Meskiana;35.631;7.666;46;87
Karpinsk;Карпинск;;كاربينسك;59.768;60.006;143;208
Shatura;Шатура;;شاتورا;55.573;39.534;143;103
Nīlī;;;Nili|Qaryah-e Nili|نيلي|Нили;33.722;66.13;1;1
Kédougou;;;KGG|Kedougou|Kedugu|كيدوغو|Кедугу;12.556;-12.181;152;238
Divnogorsk;Дивногорск;;ديفنوغورسك;55.957;92.378;143;218
Bidur;;;Bidor;4.117;101.283;117;179
Kavajë;;;Cavaia|Cavaja|Kavaia|كافاجا|Кавайе;41.186;19.557;2;2
Kuta;;;Koeta|Кута;-8.723;115.172;74;119
Dibba Al-Fujairah;;دبا الفجيرة;Al-Fujairah|BYB;25.592;56.262;0;0
Ghormach;;;Garmak|Ghormac|Гормач;35.731;63.783;1;1
Lardjem;;;;35.749;1.548;46;87
Rais Hamidou;;الرئيس حميدو;Pointe-Pescade;36.817;3.013;46;87
Maros;;;Maroesoe;-5.006;119.573;74;119
Chmistâr;;شمسطار;Chemestar|Chmistar|Shmistar;33.965;36.017;94;148
Tokai;;;;6.029;100.407;117;179
Taman Universiti;;;University Town;1.533;103.615;117;179
Taman Scientex;;;Scientex|Scientex Park;1.512;103.917;117;179
Vostryakovo;Востряково;;;55.667;37.45;143;103
Vorob’yovo;Воробьево;;;55.717;37.533;143;103
Annino;Аннино;;;55.583;37.6;143;103
Petrovskaya;Петровская;;;55.55;37.783;143;103
Nikulino;Никулино;;;55.669;37.466;143;103
Mikhalkovo;Михалково;;;55.683;37.433;143;103
Matveyevskoye;Матвеевское;;;55.711;37.475;143;103
Luzhniki;Лужники;;;55.716;37.554;143;103
Leonovo;Леоново;;;55.85;37.65;143;103
Leninskiye Gory;Ленинские горы;;;55.7;37.567;143;103
Lazarevskoye;Лазаревское;;;43.909;39.331;143;103
Kuskovo;Кусково;;;55.738;37.795;143;103
Kur’yanovo;Курьяново;;;55.656;37.701;143;103
Kudrovo;Кудрово;;;59.903;30.511;143;103
Kolomenskoye;Коломенское;;;55.667;37.683;143;103
Davydkovo;Давыдково;;;55.718;37.473;143;103
Amin’yevo;Аминьево;;;55.7;37.467;143;103
Annino;Аннино;;;55.583;37.26;143;103
Zagor’ye;Загорье;;;55.577;37.667;143;103
Burj Islām;;برج إسلام;Borj Islam|Bourj Islam|Burdz Islam;35.674;35.803;157;243
Kushchyovskaya;Кущёвская;;;46.56;39.632;143;103
Sasovo;Сасово;;ساسوفو;54.354;41.92;143;103
Yemanzhelinsk;Еманжелинск;;يمنجلنسك;54.755;61.321;143;208
Shiyeli;Шиели;;Чиили|Шиелі|Chiili|Shieli;44.171;66.734;92;145
Shar’ya;Шарья;;;58.368;45.516;143;103
Sovetskaya Gavan’;Советская Гавань;;;48.972;140.289;143;224
Uychi;Уйчи;;Uichi|Ujchi;41.029;71.85;174;272
Kirovsk;Кировск;;كيروفسك;67.615;33.673;143;103
Kapotnya;Капотня;;;55.638;37.793;143;103
Sosnogorsk;Сосногорск;;سوسنغورسك;63.597;53.892;143;103
Morozovsk;Морозовск;;موروزوفسك;48.351;41.829;143;103
Zernograd;Зерноград;;زيرنوغراد;46.849;40.312;143;103
Bulungʻur;Булунгур;;Bulung’ur Shahri|Bulung'ur|Bulung'ur Shahri|Bulunghur|Bulung’ur|Krasnogvardeiskoye;39.76;67.274;174;271
Ipatovo;Ипатово;;إيباتوفو;45.718;42.906;143;103
Shelek;Шелек;;Чилик|Chilik|Chiliksk|Schelek|Selek;43.596;78.257;92;144
Unecha;Унеча;;;52.843;32.688;143;103
Krasnoarmeyskaya;Красноармейская;;;45.366;38.212;143;103
Kokhma;Кохма;;كوخما;56.932;41.095;143;103
Gagarin;Гагарин;;غاغارين;55.553;34.997;143;103
Sirdaryo;Сырдарья;;Сирдарё|Сырдарьинская|Сырдәрья|Sidare|Sirdar'ja|Sirdarjo|Sirdarya|Sirderya|سيحون;40.844;68.662;174;272
Inozemtsevo;Иноземцево;;;44.093;43.091;143;103
Uvarovo;Уварово;;;51.982;42.262;143;103
Kuvandyk;Кувандык;;كوفانديك;51.485;57.358;143;208
Gusev;Гусев;;غوسيف;54.592;22.2;143;211
Änew;Аенью;;Аннау|Aen'ju|Aenew|Anau|Anev|Anew|Annau|آب نو;37.888;58.516;164;250
Karasuk;Карасук;;كاراسوك;53.74;78.044;143;220
Buturlinovka;Бутурлиновка;;;50.826;40.598;143;103
Isakogorka;Исакогорка;;;64.446;40.653;143;103
Toshbuloq;;;Tashbulak;40.916;71.578;174;272
Kartaly;Карталы;;كارتالي;53.06;60.641;143;208
Kochubeyevskoye;Кочубеевское;;;44.644;41.845;143;103
Zheleznogorsk-Ilimskiy;Железногорск-Илимский;;;56.577;104.13;143;221
Yangiqoʻrgʻon;Янгикурган;;Yangiqo‘rg‘on|Yangikurgan|Yangiqoʻrgʻon|Yangiqurghon;41.195;71.724;174;272
Tomilino;Томилино;;;55.656;37.947;143;103
Pokhvistnevo;Похвистнево;;بوخفيستنيفو;53.652;52.127;143;210
Dalnerechensk;Дальнереченск;;;45.931;133.739;143;224
Kandyagash;Кандыагаш;;Кандыагач|Октябрьск|Қандыағаш|Kandagach|Kandagash|Kandyagach|Oktjabr'sk|Oktyabr';49.469;57.419;92;142
Bezhetsk;Бежецк;;بيجيتسك;57.784;36.701;143;103
Argun;Аргун;;أرغن;43.293;45.867;143;103
Poykovskiy;Пойковский;;;61.001;71.892;143;208
Goryachiy Klyuch;Горячий Ключ;;;44.634;39.136;143;103
Shcherbinka;Щербинка;;;55.498;37.558;143;103
Polysayevo;Полысаево;;;54.603;86.276;143;217
Aleysk;Алейск;;أليسك;52.496;82.775;143;216
Aleksandrovskoye;Александровское;;;44.714;43.001;143;103
Kamyshlov;Камышлов;;كاميشلوف;56.847;62.712;143;208
Mirnyy;Мирный;;;62.764;40.339;143;103
Pop;Пап;;Поп|Пәп|Pap|Papas;40.874;71.109;174;272
Yanaul;Янаул;;;56.272;54.93;143;208
Kolpashevo;Колпашево;;;58.32;82.903;143;219
Dagestanskiye Ogni;Дагестанские Огни;;;42.116;48.192;143;103
Muchun;Мучун;;Mudshum|Mudzhum|Mujum|Muzhyun;39.881;69.182;162;248
Zarechnyy;Заречный;;;56.811;61.325;143;208
Qibray;Кибрай;;Kibrai|Kibraj|Kibray;41.39;69.465;174;272
Batken;Баткен;;Batkena|Batkenas|Botken|باتكن;40.06;70.819;86;134
Neftekumsk;Нефтекумск;;نفتكومسك;44.756;44.992;143;103
Rodniki;Родники;;رودنيكي;57.105;41.736;143;103
Iskandar;Искандар;;Iskander;41.554;69.701;174;272
Novoaleksandrovsk;Новоалександровск;;نوفوالكسندروفسك;45.497;41.225;143;103
Kotel’nich;Котельнич;;;58.303;48.337;143;213
Atkarsk;Аткарск;;أتكارسك;51.881;45.006;143;212
Kalach-na-Donu;Калач-на-Дону;;كالاتش-نا-دونو;48.691;43.526;143;209
Sol’-Iletsk;Соль-Илецк;;;51.162;54.992;143;208
Shalqar;Шалкар;;Челкар|Шалқар|Chelkar|Shalkar;47.832;59.619;92;142
Kayyerkan;Кайеркан;;;69.379;87.744;143;218
Krasnoural’sk;Красноуральск;;;58.364;60.041;143;208
Nikolayevsk-on-Amure;Николаевск-на-Амуре;;;53.147;140.723;143;224
Zomin;Заамин;;Zomin Shaharchasi|Зомин|OMN|Saamin|Zaamin;39.961;68.396;174;271
Shalkar;Шалкар;;Chalkhar;48.033;48.9;92;143
Asino;Асино;;أسينو;56.999;86.155;143;219
Labytnangi;Лабытнанги;;لابيتنانغي;66.657;66.418;143;208
Dedovsk;Дедовск;;ديدوفسك;55.869;37.122;143;103
Zarya;Заря;;;55.755;38.096;143;103
Zeya;Зея;;;53.736;127.256;143;223
Tara;Тара;;تارا;56.896;74.369;143;222
Kotovo;Котово;;كوتوفو;50.316;44.81;143;209
Shovot;Шават;;Shakh-abad|Shavat|Showot;41.658;60.295;174;271
Boysun;Байсун;;Байсын|Бойсун|Бојсун|Baisuk|Baisun|Baisunas|Bajsun|Bajsyn|Baysun|بايسون;38.208;67.207;174;271
Kara-Kul’;Кара-Куль;;Kara-Kel'|Kara-Kol|Kara-Kul';41.628;72.67;86;134
Uchquduq;Учкудук;;Uchkuduk;41.05;62.783;174;271
Görogly;;;Goerogly|Gorogly|Tagta|Takhta;41.65;59.916;164;250
Tekeli;Текели;;Tekely;44.868;78.728;92;144
Kara Suu;Кара Суу;;Кара-Суу|Kara-Su|Kara-Suu|Qora-Suu;40.705;72.867;86;134
Gubakha;Губаха;;غوباخا;58.839;57.553;143;208
Pavlovsk;Павловск;;بافلوفسك;50.454;40.124;143;103
Okha;Оха;;;53.595;142.953;143;227
Shofirkon;Шафиркан;;Shofirkon Shahri|Baumana|Khodzha-arif|Shafirkan|Shafrikan|Shafrikent;40.12;64.501;174;271
Salor;;;Chirchik|Salar;41.375;69.352;174;272
Buy;Буй;;;58.48;41.536;143;103
Metallostroy;Металлострой;;;59.801;30.548;143;103
Oktyabr’sk;Октябрьск;;;53.167;48.697;143;210
Semiluki;Семилуки;;سميليوكي;51.682;39.03;143;103
Haqqulobod;Хаккулабад;;Хаққулобод|Khakkulabad|Khakulabad|Naron|Naryn|Xaqqulobod;40.917;72.117;174;272
Iradan;Ирадан;;Radinan;40.267;72.1;86;134
Aksu;Аксу;;Ақсу|Белые Воды|Aqsu|Belye Vody|Belyye Vody;42.422;69.827;92;144
Dardoq;Дардак;;Dardak|Dartak;40.816;72.832;174;272
Ishqoshim;Ишкашим;;Ишқошим|Ishkashim|Ishkashim Post|Nud|Nuda;36.725;71.613;162;248
Poytugʻ;Пайтуг;;Poytug‘|Baytok|Pajtug|Paytok|Paytug|Poytugʻ|Poytugh;40.898;72.245;174;272
Kubinka;Кубинка;;كوبينكا;55.58;36.704;143;103
Kaltan;Калтан;;;53.528;87.276;143;217
Ozëry;Озёры;;;54.86;38.551;143;103
Nev’yansk;Невьянск;;;57.492;60.214;143;208
Qoʻrgʻontepa;Кургантепа;;Qo‘rg‘ontepa|Kurgan Tyube|Kurgan-Tepe|Kurgantepa|Kyzyl-Tepa|Qoʻrgʻontepa;40.732;72.762;174;272
Krasnoarmeysk;Красноармейск;;كراسنوارميسك;51.023;45.697;143;212
Fokino;Фокино;;فوكينو;42.971;132.41;143;224
Severobaykal’sk;Северобайкальск;;;55.638;109.327;143;221
Krasnoarmeysk;Красноармейск;;كراسنوارميسك;56.1;38.133;143;103
Zavodoukovsk;Заводоуковск;;زافودوكوفسك;56.503;66.547;143;208
Ekazhevo;Экажево;;;43.212;44.823;143;103
Oltiariq;Алтыарык;;Altyaryk;40.392;71.474;174;272
Kireyevsk;Киреевск;;كيرييفسك;53.93;37.921;143;103
Omutninsk;Омутнинск;;أوموتنينسك;58.67;52.193;143;213
Shardara;Шардара;;Чардара|Chardara|Syrdar'inskiy|Syrdar’inskiy;41.258;67.97;92;144
Nerekhta;Нерехта;;نرختا;57.458;40.572;143;103
Nelidovo;Нелидово;;نليدوفو;56.228;32.775;143;103
Yushkovo;Юшково;;;55.557;36.972;143;103
Vilyuchinsk;Вилючинск;;فيلوتشنسك;52.932;158.406;143;226
Mostovskoy;Мостовской;;;44.411;40.793;143;103
Tatarsk;Татарск;;تاتارسك;55.221;75.982;143;220
Bologoye;Бологое;;;57.886;34.053;143;103
Saryaghash;Сарыагаш;;Сарыагач|Сарыағаш|Saryagach|Saryagash|Ssary-Agatsch;41.46;69.168;92;144
Ust’-Katav;Усть-Катав;;;54.937;58.176;143;208
Volokolamsk;Волоколамск;;فولوكولامسك;56.034;35.969;143;103
Shali;Шали;;شالي;43.148;45.902;143;103
Dyat’kovo;Дятьково;;;53.598;34.338;143;103
Gur’yevsk;Гурьевск;;;54.284;85.948;143;217
Shoʻrchi;Шурчи;;Sho‘rchi|Chourtchi|Dzhalair|Kul'-Tepe|Kul’-Tepe|Shoʻrchi;37.999;67.787;174;271
Zverevo;Зверево;;زفيريفو;48.027;40.123;143;103
Yaypan;Яйпан;;Bazar-Yaypan|Jajpan|Yaipan;40.376;70.816;174;272
Yangiobod;Янгиабад;;Янгиобод|Янгіабад|Яңыабад|Jangiabad|Jangiobod|Yangiabad|Yangiabod;41.119;70.094;174;272
Gagarin;Гагарин;;Gagarin Shahri|Erjar|Yerzhar;40.665;68.168;174;271
Zafar;Зафар;;Almazar|Olmazor|Vrevskiy;40.983;68.9;174;272
Payshanba;Пайшанба;;Payshamba Shahri|Pajshanba|Payshmba;40.011;66.231;174;271
Gʻallaorol;Галляарал;;G’allaorol Shahri|G'allaorol Shahri|Gʻallaorol|Gallia-Aral|Gallyaaral|Ghallaorol|G‘allaorol;40.027;67.588;174;271
Kirovsk;Кировск;;كيروفسك;59.88;30.995;143;103
Zaraysk;Зарайск;;;54.763;38.881;143;103
Zheleznovodsk;Железноводск;;;44.143;43.005;143;103
Ostrov;Остров;;أوستروف;57.344;28.354;143;103
Bereket;Газанджык;;Gazandzhyk|Gazanjyk|Kasandshik|Kazandzhik|Kazanjik;39.245;55.515;164;250
Gʻuzor;Гузар;;G‘uzor|Гузор|Ғузор|G'uzor|Gʻuzor|Ghuzor|Gusar|Guzar|Guzor;38.621;66.252;174;271
Tbilisskaya;Тбилисская;;;45.365;40.197;143;103
Aldan;Алдан;;;58.612;125.4;143;223
Novopavlovsk;Новопавловск;;نوفوبافلوفسك;43.959;43.632;143;103
Skopin;Скопин;;سكوبين;53.825;39.553;143;103
Tayga;Тайга;;;56.065;85.622;143;217
Semënov;Семёнов;;;56.788;44.496;143;103
Nikol’sk;Никольск;;;53.719;46.071;143;103
Ob’;Обь;;;54.989;82.713;143;220
Gusinoozyorsk;Гусиноозёрск;;;51.283;106.5;143;221
Kalachinsk;Калачинск;;كالاتشينسك;55.052;74.579;143;222
Abay;Абай;;Abaj|Abay-Bazar;41.347;68.95;92;144
Jalaquduq;Джалакудук;;Jalolquduq|Джалалкудук|Жалақудуқ|Dzhalakuduk|Dzhalakunduk|Dzhalalkuduk|Dzhalya-Kuduk|Dzhalyal'-Kuduk|Dzhalyal’-Kuduk;40.689;72.609;174;272
Chinobod;Чинобод;;Chinabad|Chinovat|Tschinabad;40.877;71.973;174;272
Hisor;Гиссар;;Ҳисор|Gissar|Khisor|Staryy Gissar;38.525;68.551;162;248
Davlekanovo;Давлеканово;;دافليكانوفو;54.218;55.031;143;208
Nizhniy Lomov;Нижний Ломов;;;53.53;43.677;143;103
Lesnoy;Лесной;;;58.639;59.79;143;208
Troitskaya;Троицкая;;;43.307;44.984;143;103
Raychikhinsk;Райчихинск;;رايتشيخينسك;49.796;129.403;143;223
Bezenchuk;Безенчук;;بيزينتشوك;52.981;49.432;143;210
Khromtau;Хромтау;;Khrom-Tai;50.252;58.436;92;142
Chinoz;Чиназ;;Чиноз|Чыназ|Chinaz|Chynaz|Cinaz|Tschin;40.936;68.761;174;272
Boshkengash;;;Bashkyngash|Boshkengosh;38.466;68.805;162;248
Lensk;Ленск;;لينسك;60.724;114.934;143;223
Sovetskiy;Советский;;;61.361;63.584;143;208
Yershov;Ершов;;ييرشوف;51.356;48.273;143;212
Olenegorsk;Оленегорск;;أولنغورسك;68.143;33.253;143;103
Dalyoni Bolo;Далёни Боло;;Dal'yan Bolo|Daljoni Bolo|Dal’yan Bolo|Verkhm Dalyan|Verkhni Dalyan;39.749;68.996;162;248
Bogotol;Боготол;;بوغوتول;56.204;89.533;143;218
Dudinka;Дудинка;;دودينكا;69.406;86.178;143;218
Tash-Kumyr;Таш-Кумыр;;Naryn|Tash-Komur|Tashkumor;41.346;72.217;86;134
Semikarakorsk;Семикаракорск;;سميكاراكورسك;47.517;40.808;143;103
Lyskovo;Лысково;;ليسكوفو;56.029;45.042;143;103
L’govskiy;Льговский;;;51.631;35.278;143;103
Kabanovo;Кабаново;;;55.748;38.935;143;103
Fedorovskiy;Федоровский;;;61.606;73.714;143;208
Lermontov;Лермонтов;;لرمونتوف;44.107;42.978;143;103
Osa;Оса;;أوسا;57.284;55.459;143;208
Vel’sk;Вельск;;;61.069;42.099;143;103
Belovodskoye;Беловодское;;Belovodskoe|Stalinskoye;42.829;74.108;86;134
Otradnaya;Отрадная;;;44.393;41.519;143;103
Bavly;Бавлы;;;54.398;53.251;143;103
Lebedyan’;Лебедянь;;;53.015;39.145;143;103
Il’skiy;Ильский;;;44.842;38.567;143;103
Mendeleyevsk;Менделеевск;;;55.897;52.311;143;103
Dankov;Данков;;دانكوف;53.25;39.144;143;103
Narian-Mar;;;;67.668;53.098;143;213
Shahriston;;;Шаҳристон|Shakhrislan|Shakhristan|Verkhne-Dal'yan|Verkhne-Dal’yan;39.774;68.809;162;248
Severskaya;Северская;;;44.854;38.679;143;103
Danghara;Дангара;;Данғара|Dangar|Dangara;38.096;69.34;162;248
Tashtagol;Таштагол;;;52.768;87.888;143;217
Koz’modem’yansk;Козьмодемьянск;;;56.332;46.561;143;103
Onega;Онега;;;63.906;38.099;143;103
Kirovgrad;Кировград;;كيروفغراد;57.431;60.062;143;208
Novotitarovskaya;Новотитаровская;;;45.238;38.981;143;103
Kant;Кант;;;42.891;74.851;86;134
Nizhnyaya Tura;Нижняя Тура;;نيجنيايا تورا;58.624;59.852;143;208
Medvedevo;Медведево;;;56.634;47.803;143;103
Gorelovo;Горелово;;;59.772;30.135;143;103
Vikhorevka;Вихоревка;;;56.121;101.178;143;221
Qorakoʻl;Каракуль;;Karakul’|Kara Kal|Karakul'|Qorakul|Stantslya-Karakul;39.533;63.833;174;271
Vereshchagino;Верещагино;;;58.078;54.656;143;208
Shakhun’ya;Шахунья;;;57.676;46.612;143;103
Sergach;Сергач;;;55.528;45.457;143;103
Bryukhovetskaya;Брюховецкая;;;45.8;38.997;143;103
Nyandoma;Няндома;;;61.672;40.212;143;103
Novaya Usman’;Новая Усмань;;;51.644;39.411;143;103
Lodeynoye Pole;Лодейное Поле;;;60.726;33.561;143;103
Svetlyy;Светлый;;;54.675;20.135;143;211
Losino-Petrovskiy;Лосино-Петровский;;;55.87;38.193;143;103
Moskovskiy;Московский;;Moskovskij;37.609;68.581;162;248
Staraya Kupavna;Старая Купавна;;;55.808;38.181;143;103
Pikalëvo;Пикалёво;;;59.518;34.166;143;103
Kalbatau;Калбатау;;Георгиевка|Қалбатау|Georgievka|Georgievskaya|Georgiyevka|Qalbatau;49.33;81.573;92;144
Ryazhsk;Ряжск;;راياجسك;53.706;40.08;143;103
Igra;Игра;;;57.555;53.054;143;210
Chishmy;Чишмы;;;54.59;55.382;143;208
Roshal’;Рошаль;;;55.669;39.875;143;103
Sysert’;Сысерть;;;56.502;60.82;143;208
Toguchin;Тогучин;;;55.238;84.403;143;220
Luchegorsk;Лучегорск;;;46.445;134.293;143;224
Linëvo;Линёво;;;54.459;83.376;143;220
Kizel;Кизел;;كيزل;59.047;57.648;143;208
Bakal;Бакал;;باكال;54.942;58.808;143;208
Hulbuk;Восеъ;;Ҳулбук|Aral|Imeni Vose|Kal Khaz|Kolkhozabad|Paytok;37.805;69.645;162;248
Farkhor;Фархор;;Parkbar|Parkhar;37.492;69.404;162;248
Khadyzhensk;Хадыженск;;خاديجينسك;44.426;39.536;143;103
Gʻazalkent;Газалкент;;G‘azalkent|Gʻazalkent|Gasalkent|Gazalkent|Ghazalkent;41.558;69.771;174;272
Juma;Джума;;Juma Shahri|Dzhuma;39.716;66.664;174;271
Shimanovsk;Шимановск;;شيمانوفسك;52.003;127.676;143;223
Kovylkino;Ковылкино;;كوفيلكينو;54.037;43.919;143;103
Otradnoye;Отрадное;;;59.778;30.818;143;103
Paxtakor;Пахтакор;;Paxtakor Shahri|Pakhtakor;40.312;67.957;174;271
Zhangaqorghan;Жанакорган;;Жаңақорған|Яныкурган|Janykurgan|Yani-Kurgan|Yany-Kurian|Yanykurgan|Zhanakorgan;43.907;67.246;92;145
Lenger;Ленгер;;Ленгір|Kopi-Lenger|Lenger-Ugol'|Lenger-Ugol’|Lengeras|Lengerskaya|لنجر;42.182;69.886;92;144
Sheksna;Шексна;;;59.21;38.511;143;103
Abdulino;Абдулино;;أبدولينو;53.686;53.655;143;208
Yarovoye;Яровое;;;52.927;78.575;143;216
Terek;Терек;;;43.483;44.138;143;103
Oýrat;;;Kyzyl-Oktyabr'|Kyzyl-Oktyabr’|Oktyabr'|Oktyabr’|Oyrat;41.946;59.909;164;250
Lebedinovka;Лебединовка;;Lebedinka;42.885;74.678;86;134
Zelenchukskaya;Зеленчукская;;;43.855;41.59;143;103
Suvorov;Суворов;;;54.122;36.497;143;103
Novy Oskol;Новый Оскол;;;50.763;37.864;143;103
Gazojak;Газучак;;Газаджак|Газаҷак|Gaz-Achak|Gazadzhak|Gazajak|Gazuchak|Qazocaq;41.187;61.404;164;250
Burunday;Бурундай;;Боралдай|Baranday|Boraldaj|Boralday|Burundaj;43.356;76.855;92;144
Dugulubgey;Дугулубгей;;;43.663;43.537;143;103
Berëzovka;Берёзовка;;;56.037;93.127;143;218
Kurchaloy;Курчалой;;;43.205;46.088;143;103
Khot'kovo;Хотьково;;;56.257;37.995;143;103
Priyutovo;Приютово;;;53.9;53.933;143;208
Novomichurinsk;Новомичуринск;;;54.038;39.748;143;103
Halaç;Халач;;Хәләч|Halac|Jalach|Khalach|خلج;38.072;64.879;164;250
Sortavala;Сортавала;;سورتافالا;61.712;30.71;143;103
Elektrogorsk;Электрогорск;;إيليكتروغورسك;55.884;38.786;143;103
Surovikino;Суровикино;;سوروفيكينو;48.61;42.857;143;209
Bobrov;Бобров;;بوبروف;51.098;40.03;143;103
Toktogul;Токтогул;;;41.874;72.942;86;134
Nytva;Нытва;;نيتفا;57.938;55.341;143;208
Ushtobe;Уштобе;;Үштөбе|Ush-Tyube;45.253;77.983;92;144
Chernogolovka;Черноголовка;;تشيرنوغولوفكا;56.001;38.365;143;103
Gubkinskiy;Губкинский;;;64.434;76.503;143;208
Kirguli;;;Kirgili;40.436;71.767;174;272
Sobinka;Собинка;;سوبينكا;55.99;40.021;143;103
Kalach;Калач;;;50.425;41.016;143;103
Buinsk;Буинск;;بوينسك;54.974;48.291;143;103
Karachayevsk;Карачаевск;;;43.772;41.914;143;103
Xoʻjaobod;Ходжаабад;;Xo‘jaobod|Khodzhaabad|Khodzhavat|Khodzhiabad|Khoji-Abad|Khujaobod|Kojo-Abad;40.669;72.56;174;272
Sredneuralsk;Среднеуральск;;سريدنورالسك;56.989;60.467;143;208
Cherepanovo;Черепаново;;;54.224;83.381;143;220
Tyrnyauz;Тырныауз;;تيرنياوز;43.383;42.918;143;103
Shemonaikha;Шемонаиха;;;50.629;81.911;92;144
Beloyarskiy;Белоярский;;;63.712;66.672;143;208
Pushchino;Пущино;;بوشتشينو;54.834;37.611;143;103
Zhosaly;Жосалы;;Джусалы|Dzhusaly|Jusaly|Karmakchi|Zhusaly;45.488;64.078;92;145
Rayevskiy;Раевский;;;54.064;54.934;143;208
Isil’kul’;Исилькуль;;;54.912;71.272;143;222
Zavety Il’icha;Заветы Ильича;;;56.043;37.852;143;103
Slobodka;Слободка;;;55.867;37.583;143;103
Setun’;Сетунь;;;55.717;37.417;143;103
Rublëvo;Рублёво;;;55.785;37.355;143;103
Novaya Derevnya;Новая деревня;;;59.987;30.287;143;103
Khosta;Хоста;;;43.515;39.868;143;103
Kastanayevo;Кастанаево;;;55.717;37.5;143;103
Elektrougli;Электроугли;;إيليكتروغلي;55.724;38.209;143;103
Bol’shaya Setun’;Большая Сетунь;;;55.717;37.417;143;103
Andreyevskoye;Андреевское;;;55.555;37.926;143;103
Dagomys;Дагомыс;;;43.67;39.669;143;103
Vnukovo;Внуково;;;55.612;37.296;143;103
Vrangel’;Врангель;;;42.73;133.084;143;224
Krestovskiy ostrov;Крестовский остров;;;59.971;30.258;143;103
Sultonobod;Султонобод;;Султанабад|Sultanabad;40.765;72.976;174;272
Yessentukskaya;Ессентукская;;;44.026;42.875;143;103
Yeniseysk;Енисейск;;;58.451;92.172;143;218
Usman’;Усмань;;;52.045;39.726;143;103
Yur’yev-Pol’skiy;Юрьев-Польский;;;56.505;39.679;143;103
Monino;Монино;;;55.842;38.194;143;103
Kusa;Куса;;;55.345;59.44;143;208
Massy;Массы;;Ленин-Джол|Lenin-Dzhol|Leninjol;41.06;72.633;86;134
Karachev;Карачев;;;53.123;34.985;143;103
Inza;Инза;;إنزا;53.853;46.351;143;214
Petrovsk-Zabaykal’skiy;Петровск-Забайкальский;;;51.276;108.847;143;225
Zhukovka;Жуковка;;;53.534;33.731;143;103
Alagir;Алагир;;ألاغير;43.043;44.22;143;103
Bikin;Бикин;;بيكين;46.813;134.25;143;224
Bo‘ka;;;Boʻka|Buka;40.811;69.194;174;272
Kotel’nikovo;Котельниково;;;47.63;43.142;143;209
Borodino;Бородино;;بورودينو;55.908;94.912;143;218
Podporozh’ye;Подпорожье;;;60.91;34.162;143;103
Ostashkov;Осташков;;أوستاشكوف;57.147;33.107;143;103
Chubek;Чубек;;Moskovskiy;37.615;69.705;162;248
Yaransk;Яранск;;;57.305;47.874;143;213
Neftegorsk;Нефтегорск;;;52.801;51.166;143;210
Kovdor;Ковдор;;كوفدور;67.566;30.478;143;103
Yuzhnyy;Южный;;;53.254;83.694;143;216
Gorodishche;Городище;;;48.803;44.475;143;209
Kozel’sk;Козельск;;;54.037;35.771;143;103
Proletarsk;Пролетарск;;بروليتارسك;46.702;41.725;143;103
Akhtyrskiy;Ахтырский;;;44.855;38.303;143;103
Ivdel’;Ивдель;;;60.691;60.421;143;208
Chiroqchi;;;Chirakchi|Chirakchya;39.034;66.572;174;271
Novopokrovskaya;Новопокровская;;;45.958;40.698;143;103
Katav-Ivanovsk;Катав-Ивановск;;كاتاف-آيفانوفسك;54.753;58.201;143;208
Orlovskiy;Орловский;;;46.874;42.052;143;103
Yelizavetinskaya;Елизаветинская;;;45.046;38.795;143;103
Nikol’skoye;Никольское;;;59.701;30.785;143;103
Balykshi;Балыкши;;Балықшы|Balyqshy|Belykshi;47.067;51.867;92;143
Novoanninskiy;Новоаннинский;;;50.528;42.675;143;209
Agidel’;Агидель;;;55.909;53.934;143;208
Shchigry;Щигры;;شتشيغري;51.876;36.905;143;103
Nesterovskaya;Нестеровская;;;43.239;45.05;143;103
Kurovskoye;Куровское;;كوروفسكوي;55.582;38.92;143;103
Rybnoye;Рыбное;;;54.725;39.513;143;103
Anna;Анна;;;51.49;40.422;143;103
Uva;Ува;;;56.991;52.185;143;210
Talitsa;Талица;;;56.88;60.021;143;208
Vorgashor;Воргашор;;;67.584;63.794;143;103
Tal’menka;Тальменка;;;53.821;83.571;143;216
Beshkent;Бешкент;;Bish-Kent;38.821;65.653;174;271
Skhodnya;Сходня;;;55.948;37.298;143;103
Konstantinovsk;Константиновск;;كونستانتينوفسك;47.581;41.093;143;103
Otegen Batyra;Отеген Батыра;;Энергетический|Өтеген Батыр|Ehnergeticheskij|Energeticheskiy|Otegen Batyr;43.418;77.022;92;144
Manturovo;Мантурово;;مانتروفو;58.326;44.759;143;103
Slyudyanka;Слюдянка;;;51.662;103.71;143;221
Staroshcherbinovskaya;Старощербиновская;;;46.63;38.664;143;103
Shushenskoye;Шушенское;;;53.324;91.936;143;218
Embi;Эмба;;Емба|Җимбе|Amba|Ehmba|Emba|Jembi|Jemby;48.83;58.15;92;142
Maqanshy;Маканчи;;Мақаншы|Makanchi|Makanshi;46.782;82.023;92;144
Vyselki;Выселки;;;45.581;39.657;143;103
Kalininsk;Калининск;;كالينينسك;51.498;44.477;143;212
Bronnitsy;Бронницы;;برونيتسي;55.421;38.262;143;103
Stroitel;Строитель;;;50.788;36.478;143;103
Vanino;Ванино;;فانينو;49.098;140.252;143;224
Talitsa;Талица;;تاليتسا;57.011;63.733;143;208
Agryz;Агрыз;;أغريز;56.523;52.994;143;103
Toshloq;;;Tashlak;40.477;71.768;174;272
Galich;Галич;;غاليتش;58.379;42.346;143;103
Tarko-Sale;Тарко-Сале;;تاركو-سال;64.916;77.775;143;208
Turinsk;Туринск;;تورينسك;58.046;63.696;143;208
Valday;Валдай;;;57.977;33.252;143;103
Barysh;Барыш;;باريش;53.65;47.127;143;214
Starodub;Стародуб;;استارودوب;52.585;32.763;143;103
Chigiri;Чигири;;;50.336;127.512;143;223
Shumikha;Шумиха;;شوميخا;55.229;63.286;143;208
Trudovoye;Трудовое;;;43.303;132.079;143;224
Kolkhozobod;Колхозобод;;Kaganovichabad|Kaganowtschab|Kolkhozabad|Tugalan|Tugolan;37.588;68.659;162;248
Kyakhta;Кяхта;;;50.35;106.451;143;221
Turar Ryskulov;Турара Рыскулова;;Тұрар Рысқұлов|Turar Rysqulov|Turara Ryskulova|Vannovka|Vannovskoye;42.533;70.35;92;144
Nezlobnaya;Незлобная;;;44.118;43.403;143;103
Malakhovka;Малаховка;;;55.648;38.025;143;103
Kinel’-Cherkassy;Кинель-Черкассы;;;53.467;51.494;143;210
Avtury;Автуры;;;43.163;46.002;143;103
Ardon;Ардон;;أردون;43.179;44.295;143;103
Priozërsk;Приозёрск;;;61.04;30.139;143;103
Kotel’niki;Котельники;;;55.654;37.862;143;103
Do’stlik Shahri;;;Do'stlik|Do'stlik Shahri|Do’stlik|Dustlik;40.529;68.032;174;271
Beloozyorskiy;Белоозёрский;;;55.46;38.444;143;103
Nookat;;;Eski-Nookat|Iski-Naukat;40.266;72.618;86;134
Kharabali;Харабали;;خارابالي;47.408;47.254;143;215
Afipskiy;Афипский;;;44.9;38.843;143;103
Krasnovishersk;Красновишерск;;;60.407;57.083;143;208
Sel’tso;Сельцо;;;53.368;34.103;143;103
Norak;Норак;;Nurek;38.389;69.323;162;248
Abaza;Абаза;;آبازا;52.653;90.095;143;218
Nar'yan-Mar;Нарьян-Мар;;نريان مار;67.639;53.004;143;103
Yasnogorsk;Ясногорск;;;54.481;37.698;143;103
Povorino;Поворино;;بوفورينو;51.198;42.246;143;103
Otradnoye;Отрадное;;;55.867;37.6;143;103
Chegem;Чегем;;;43.567;43.585;143;103
Izluchinsk;Излучинск;;;60.979;76.924;143;208
Belaya Glina;Белая Глина;;;46.081;40.874;143;103
Yegorlykskaya;Егорлыкская;;;46.566;40.657;143;103
Kirsanov;Кирсанов;;كيرسانوف;52.651;42.735;143;103
Kurtamysh;Куртамыш;;كورتامايش;54.91;64.432;143;208
Kasli;Касли;;كاسلي;55.888;60.755;143;208
Zhirnovsk;Жирновск;;;50.979;44.779;143;209
Sovetsk;Советск;;سوفتسك;57.589;48.955;143;213
Privolzhsk;Приволжск;;بريفولجسك;57.384;41.292;143;103
Kosaya Gora;Косая Гора;;;54.119;37.545;143;103
Nevel’;Невель;;;56.02;29.928;143;103
Raduzhnyy;Радужный;;;56.004;40.339;143;103
Vobkent Shahri;;;Vabkend|Vabkent|Wobkent;40.0;64.502;174;271
Qo’shko’pir;;;Kosh Kunir|Koshkupyr|Qo'shko'pir|Qushkupir;41.533;60.347;174;271
Zapolyarnyy;Заполярный;;;69.426;30.811;143;103
Aprelevka;Апрелевка;;أبريليفكا;55.552;37.08;143;103
Seydi;Сейди;;Neftezavodsk|Sejdi;39.482;62.914;164;250
Saýat;;;Sayat;38.784;63.88;164;250
Markova;Маркова;;;52.207;104.218;143;221
Kedrovka;Кедровка;;;55.521;86.095;143;217
Makinsk;Макинск;;;52.633;70.419;92;144
Bolotnoye;Болотное;;;55.673;84.395;143;220
Volgorechensk;Волгореченск;;;57.444;41.163;143;103
Zimovniki;Зимовники;;;47.146;42.47;143;103
Reftinskiy;Рефтинский;;;57.09;61.677;143;208
Enem;Энем;;;44.926;38.906;143;103
Svobody;Свободы;;;44.026;43.05;143;103
Hazorasp;;;Khazarasp;41.319;61.074;174;271
Zaysan;Зайсан;;Зәйсән|SZI|Saissan|Zaisan|Zaisanas|Zaissan|Zajsan|زايسان;47.467;84.871;92;144
Istiqlol;Табошар;;Истиқлол|Taboshar|Taboshary;40.57;69.642;162;248
Ivanovka;Ивановка;;Ivanovna;42.888;75.085;86;134
Aginskoye;Агинское;;;51.108;114.542;143;225
Kholmskiy;Холмский;;;44.847;38.385;143;103
Baymak;Баймак;;;52.592;58.311;143;208
Nizhnyaya Salda;Нижняя Салда;;;58.078;60.72;143;208
Yovon;Ёвон;;Jovon|Yavan|Yovan;38.314;69.038;162;248
Saraktash;Саракташ;;;51.787;56.36;143;208
Chudovo;Чудово;;تشودوفو;59.122;31.681;143;103
Boksitogorsk;Бокситогорск;;بوكسيتوغورسك;59.478;33.85;143;103
Kantyshevo;Кантышево;;;43.228;44.633;143;103
Yasnyy;Ясный;;;51.035;59.872;143;208
Kommunar;Коммунар;;كومونار;59.621;30.39;143;103
Gavrilov-Yam;Гаврилов-Ям;;;57.303;39.853;143;103
Polyarnyy;Полярный;;;69.203;33.437;143;103
Suvorovskaya;Суворовская;;;44.19;42.66;143;103
Arsk;Арск;;أرسك;56.093;49.878;143;103
Gribanovskiy;Грибановский;;;51.45;41.962;143;103
Promyshlennaya;Промышленная;;;54.914;85.64;143;217
Kochkor-Ata;Кочкор-Ата;;Кучкар-Ата|Қучқор-Ота|Kockor Ata|Kockor-Ata|Koczkorata|Kotchkor-Ata|Kotschkor-Ata;41.037;72.483;86;134
Pallasovka;Палласовка;;بالاسوفكا;50.049;46.886;143;209
Novoul’yanovsk;Новоульяновск;;;54.148;48.386;143;214
Gubadag;;;Imeni Tel'mana|Imeni Tel’mana|Tel'mansk|Tel’mansk;42.079;59.95;164;250
Pokachi;Покачи;;;61.72;75.368;143;208
Plast;Пласт;;بلاست;54.369;60.814;143;208
Ryl’sk;Рыльск;;;51.571;34.683;143;103
Kudepsta;Кудепста;;;43.495;39.893;143;103
Nevel’sk;Невельск;;;46.68;141.856;143;227
Yangirabot;;;Yangirabad|Yangirabod;40.025;65.961;174;271
Kavalerovo;Кавалерово;;ريف كافاليروفو;44.272;135.051;143;224
Medvedovskaya;Медведовская;;;45.452;39.025;143;103
Novouzensk;Новоузенск;;نوفويوزنسك;50.463;48.142;143;212
Pridonskoy;Придонской;;;51.683;39.068;143;103
Krasnoobsk;Краснообск;;;54.92;82.991;143;220
Menzelinsk;Мензелинск;;منزيلينسك;55.728;53.102;143;103
Tuchkovo;Тучково;;;55.601;36.468;143;103
Danilov;Данилов;;دانيلوف;58.191;40.171;143;103
Vasil’yevo;Васильево;;;55.83;48.717;143;103
Druzhba;Питнак;;Drujba|Pitnak|Sharlauk;41.222;61.307;174;271
Kukmor;Кукмор;;;56.186;50.894;143;103
Achkhoy-Martan;Ачхой-Мартан;;;43.192;45.283;143;103
Akkol’;Акколь;;Ақкөл|Akkol|Akkol'|Alexeyevka|Aqkol;53.296;69.6;92;144
Belyy Yar;Белый Яр;;;61.265;73.241;143;208
Plavsk;Плавск;;بلافسك;53.708;37.295;143;103
Chelak;;;Chelak Shahri|Chelek|Chelekskiy Rayon|Payaryk;39.92;66.862;174;271
Lakinsk;Лакинск;;لاكينسك;56.019;39.948;143;103
Türkmengala;Туркменгала;;Туркмен-Кала|Tuerkmengala|Tuerkmengala District|Turkmen-Kala|Turkmengala;37.425;62.338;164;250
Poronaysk;Поронайск;;;49.22;143.091;143;227
Ilanskiy;Иланский;;;56.235;96.067;143;218
Balezino;Балезино;;باليزينو;57.979;53.014;143;210
Kashin;Кашин;;كاشين;57.359;37.608;143;103
Severo-Zadonsk;Северо-Задонск;;;54.035;38.402;143;103
Medvezh’yegorsk;Медвежьегорск;;;62.914;34.459;143;103
Vostryakovo;Востряково;;;55.399;37.808;143;103
Tasbuget;Тасбугет;;Тасбогет|Тасбөгет|Tasboget;44.77;65.555;92;145
Kochenëvo;Коченёво;;;55.014;82.208;143;220
Proletar;Пролетар;;Мехрабад|Dragomirovo|Jabar Rasulov|Jabbor Rasulov|Mekhrabad|Proletarsk;40.167;69.502;162;248
Yemva;Емва;;;62.588;50.863;143;103
Zvenigorod;Звенигород;;زفينيغورود;55.734;36.859;143;103
Kupino;Купино;;;54.367;77.307;143;220
Surkhakhi;Сурхахи;;;43.188;44.902;143;103
Chunskiy;Чунский;;;56.092;99.636;143;221
Kamyzyak;Камызяк;;;46.105;48.078;143;215
Krasnogvardeyskoye;Красногвардейское;;;45.845;41.517;143;103
Shilovo;Шилово;;;54.32;40.88;143;103
Gryazovets;Грязовец;;;58.88;40.252;143;103
Trubchevsk;Трубчевск;;;52.58;33.766;143;103
Sukhinichi;Сухиничи;;سوخينيتشي;54.1;35.343;143;103
Pavlovsk;Павловск;;بافلوفسك;59.683;30.435;143;103
Belidzhi;Белиджи;;;41.892;48.412;143;103
Golitsyno;Голицыно;;غوليتسينو;55.609;36.982;143;103
Nikolayevsk;Николаевск;;;50.028;45.461;143;209
Zherdevka;Жердевка;;;51.854;41.455;143;103
Tsotsin-Yurt;Цоцин-Юрт;;;43.242;46.0;143;103
Merke;Мерке;;Меркі|Merki;42.872;73.196;92;144
Bodaybo;Бодайбо;;;57.853;114.204;143;221
Pestovo;Пестово;;بيستوفو;58.594;35.802;143;103
Melenki;Меленки;;ملينكي;55.336;41.627;143;103
Pokrov;Покров;;بوكروف;55.918;39.172;143;103
Petushki;Петушки;;بيتوشكي;55.927;39.461;143;103
Mezgor'e;Межгорье;;;54.05;57.817;143;208
Arzgir;Арзгир;;;45.374;44.22;143;103
Svetogorsk;Светогорск;;سفتوغورسك;61.112;28.863;143;103
Persianovka;Персиановка;;;47.527;39.419;143;103
Venëv;Венёв;;فينيوف;54.351;38.263;143;103
Divnoye;Дивное;;;45.91;43.349;143;103
Semender;Семендер;;;42.986;47.404;143;103
Kodinsk;Кодинск;;كودينسك;58.606;99.174;143;218
Gornyak;Горняк;;;50.995;81.467;143;216
Zelenogradsk;Зеленоградск;;زيلينوغرادسك;54.959;20.477;143;211
Uzhur;Ужур;;أوجور;55.318;89.831;143;218
Sim;Сим;;;54.993;57.698;143;208
Karabash;Карабаш;;كاراباش;55.49;60.209;143;208
Kataysk;Катайск;;;56.289;62.581;143;208
Kara-Kulja;Кара-Кульджа;;Kara Kuldja|Kara-Kul'dzha|Kara-Kul’dzha;40.632;73.592;86;134
Karabanovo;Карабаново;;كارابانوفو;56.311;38.703;143;103
Anadyr;Анадырь;;أنادير;64.734;177.51;143;229
Baykal’sk;Байкальск;;;51.515;104.14;143;221
Nikel;Никель;;;69.413;30.222;143;103
Razumnoye;Разумное;;;50.534;36.685;143;103
Shushary;Шушары;;;59.809;30.382;143;103
Aleksandrovsk;Александровск;;أليكساندروفيسك;59.158;57.571;143;208
Strunino;Струнино;;سترونينو;56.373;38.583;143;103
Çaşgyn;Чашкент;;Коммунизм|Casgyn|Caskent|Chashkent|Kommunizm;37.797;61.549;164;250
Donskoye;Донское;;;45.453;41.972;143;103
Moskovskiy;Московский;;;55.599;37.355;143;103
Mayma;Майма;;;52.003;85.897;143;216
Ala-Buka;Ала-Бука;;Ola-Boʻka|Ola-Boʻqa|Ola-Bo‘ka|Ola-Bo‘qa;41.41;71.486;86;134
Borovskiy;Боровский;;;57.041;65.72;143;208
Ochër;Очёр;;;57.882;54.718;143;208
Magtymguly;Махтумкули;;Кара-Кала|Garrygala|Kara-Kala|Makhtumkuli;38.437;56.281;164;250
Suzun;Сузун;;;53.785;82.316;143;220
Nerchinsk;Нерчинск;;نيرتشينسك;51.98;116.587;143;225
Kulunda;Кулунда;;;52.565;78.939;143;216
Tsimlyansk;Цимлянск;;;47.648;42.093;143;103
Belëv;Белёв;;;53.812;36.133;143;103
Bagayevskaya;Багаевская;;;47.32;40.385;143;103
Degtyarsk;Дегтярск;;;56.704;60.088;143;208
Aykhal;Айхал;;أيخال;65.934;111.483;143;223
Udachny;Удачный;;أوداتشني;66.43;112.402;143;223
Sofrino;Софрино;;;56.15;37.933;143;103
Chernyanka;Чернянка;;;50.938;37.815;143;103
Vyazemskiy;Вяземский;;;47.533;134.758;143;224
Novosilikatnyy;Новосиликатный;;;53.31;83.624;143;216
Aramil;Арамиль;;أراميل;56.698;60.837;143;208
Dubovka;Дубовка;;دوبوفكا;49.056;44.829;143;209
Vakhsh;Вахш;;Vakhshstroi|Vakhshstroy;37.715;68.835;162;248
Nizhnesortymskiy;Нижнесортымский;;;62.44;71.76;143;208
Yashkino;Яшкино;;;55.874;85.434;143;217
Yelan’;Елань;;;50.949;43.737;143;209
Giaginskaya;Гиагинская;;غياغينسكايا;44.862;40.072;143;103
Leninsk;Ленинск;;لنينسك;48.703;45.196;143;209
Sarykemer;Сарыкемер;;Михайловка|Mikhajlovka|Mikhaylovka|Sarykamar;43.009;71.51;92;144
Uchkeken;Учкекен;;;43.945;42.517;143;103
Pochep;Почёп;;;52.933;33.447;143;103
Polyarnyye Zori;Полярные Зори;;;67.366;32.498;143;103
Kyzyl-Suu;Кызыл-Суу;;Покровка|Leninskoye|Nov Pokrovka|Novo-Pokrovskoye|Pokrovka;42.342;78.006;86;134
Jebel;;;BKN|Dzhebel;39.634;54.231;164;250
Boguchar;Богучар;;;49.935;40.554;143;103
Suluktu;Сулюкта;;Сүлүктү|Seluka|Selukta|Suljukta|Sulyukta;39.937;69.568;86;134
Peresvet;Пересвет;;بيرسفت;56.423;38.176;143;103
Urzhar;Урджар;;UZR|Urdjar|Urdzhar|Urdzharsk|Urdzharskaya|Urdzharskoye;47.093;81.629;92;144
Murgap;;;Murgab|Stalino;37.497;61.971;164;250
Kazygurt;Казыгурт;;Ленинское|Қазығұрт|Қазықұрт|Kazyghurt|Kazykurt|Lenin|Leninskoe|Leninskoye;41.756;69.384;92;144
Uch-Korgon;Уч-Коргон;;Үч-Коргон|Molotovabad|Uch-Kurgan|Uch-Qoʻrgʻon|Uch-Qo‘rg‘on|Uchkorgon;40.229;72.059;86;134
Hazar;Хазар;;Celeken|Cheleken|Khazar;39.406;53.128;164;250
At-Bashi;Ат-Баши;;Ат-Башы|At-Bashy;41.17;75.801;86;134
Marhamat;Мархамат;;Markhamat|Markhamat Pervyy;40.48;72.314;174;272
Farap;Фарап;;Farab|فرب;39.17;63.612;164;250
Jomboy Shahri;;;Dzhambay|Jomboy|Khashdala|Khoshdala;39.699;67.093;174;271
Bokombayevskoye;Бокомбаевское;;Бөкөнбай|Boekoenbaev|Bokombaevskoe|Bokonbayevo|Bokonbayevskoye|Kol'tsovka;42.118;76.993;86;134
Beyneu;Бейнеу;;Bejneu;45.317;55.2;92;141
Cholpon-Ata;Чолпон-Ата;;Chalpan-Ata|Stanovishche Chalpan-Ata;42.649;77.082;86;134
Zhalagash;Жалагаш;;Джалагаш|Жалағаш|Dzhalagash|Zhalaghash;45.08;64.682;92;145
Akdepe;Акдепе;;Ak-Tepe|Ak-Tyube|Leninsk;42.055;59.379;164;250
Yereymentau;Ерейментау;;Ерментау|Erejmentau|Ereymentau|Ermentau|Yermentau;51.624;73.103;92;144
Kerben;Кербен;;Караван|Karavan;41.494;71.758;86;134
Yangi Marg‘ilon;;;Gorchakovo|Komsomol'skiy|Komsomol’skiy|Stantsiya Gorchakovo|Yangi Margʻilon;40.427;71.719;174;272
Maqat;Макат;;Мақат|Makat|Makat Severnyy;47.65;53.343;92;143
Ŭrtaowul;Уртааул;;Ўртаовул|O'rtaovul|Oʻrtaovul|Urtaaul|Urtaovul|Urtaowul;41.187;69.145;174;272
Ak-Suu;Ак-Суу;;Теплоключенка|Teplokljuchenka|Teploklyuchenka|Teploklyuchinka;42.499;78.527;86;134
Shumanay;Шуманай;;Shamenay|Shamonay|Shomanay|Shumanai|Shumanaj;42.643;58.913;174;271
Saryozek;Сарыозек;;Сарыөзек|Saro-Ozak|Sary-Uzek|Sary-Uzekskiy;44.362;77.973;92;144
Derzhavinsk;Державинск;;Державин|Derzhavin|Derzhavinskiy;51.097;66.319;92;144
Nov;Нов;;Nau;40.152;69.371;162;248
Qarazhal;Каражал;;Қаражал|Kara-Dzhal|Karazhal;48.011;70.801;92;144
Charxin;Чархин;;Charkhin;39.694;66.827;174;271
Gul’cha;Гульча;;Гүлчө|Guelchoe|Gul'cha|Gulcho|Gultscha;40.314;73.444;86;134
Altyn asyr;Алтын асыр;;совхоз Теджен|Altyn asyr saeheri|Bereket|Tedzhen Sovkhoz;37.282;60.704;164;250
Dostluk;Достлук;;Yuzhnyy;37.745;65.338;164;250
Jıbek joly;Жибек Жолы;;Жібек жолы|Чемолган|Шамалган|Chemolgan|Jibek joly|Shamalgan|Ushkonyr|Zhibek Zholy|Zhibek zholy;43.375;76.624;92;144
Kyzyl-Adyr;Кызыл-Адыр;;Кировское|Aleksandrovka|Aleksandrovskiy|Aleksandrovskoye|Kirov|Kirovskoe|Kirovskoye;42.62;71.589;86;134
Esil;Есиль;;Есіл|Esil'|Yesil'|Yesil’;51.955;66.408;92;144
Mŭynoq;Муйнак;;Мўйноқ|MOK|Mo'ynoq|Moynaq|Moʻynoq|Muinak|Mujnak;43.768;59.021;174;271
Hojambaz;Ходжамбаз;;Хуҗамбаз|Hocambaz|Joyambaz|Khodzhambas|Khodzhambass|Khodzhambaz;38.116;65.003;164;250
Hamza;;;Imeni Khamzy Khakimzade|Khamza|Khamza Khakimzada|Khamzy Khakimzade|Vannovskiy;40.428;71.505;174;272
Tinchlik;Тинчлик;;Hamza|Vodkhoz;40.476;71.551;174;272
Priozersk;Приозерск;;Приозерськ|Приозёр|Прыазёрск|Priosersk|Priozers'k|Priozerska|Prioziorsk|Prioziorskas;46.031;73.702;92;144
Babadaykhan;;;Baba-Deykhan|Baba-Deykhan Vtoroy|Baba-Deykhan-Pervyy|Babadaykhan Vtoroy;37.683;60.433;164;250
Babadaýhan;Бабадайхан;;Babadaihanas|Babadaijan|Babadajkhan|Babadayhan|Bampantaichan|Kirovsk|بابادهقان;37.689;60.394;164;250
Amondara;Амондара;;Amandara;39.514;67.811;162;248
Adrasmon;Адрасмон;;Адрасман|Adrasman|أدراسمون;40.649;69.985;162;248
Shakhan;Шахан;;Шақан|Shakan|Shakanskiye Vyselki|Shaqan;49.82;72.654;92;144
Inderbor;Индербор;;Индерборский|Inder|Inderborskij|Inderborskiy|Inderborstroy|Indero;48.55;51.783;92;143
Olot Shahri;;;Alat|Alata;39.415;63.803;174;271
Zhangaarqa;Жанаарка;;Атасу|Жаңаарқа|Atasu|Atasuskiy|Stantsiya Atasu|Zhanaarka;48.687;71.645;92;144
Sovetskoye;Советское;;Совет|Sovet|Sovetskoe;41.052;72.74;86;134
Taiynsha;Тайынша;;Красноармейск|Krasnoarmejsk|Krasnoarmeysk|Taincha|Taiynsa|Tajynsha;53.848;69.768;92;144
Kulan;Кулан;;Луговое|Құлан|Lugovaya|Lugovoe|Lugovoy|Lugovoye|Qulan;42.91;72.716;92;144
Bŭston;;;Бӯстон|Bustan|Buston|Yantak;40.523;69.333;162;248
Shahritus;;;Шаҳритус|Shaarfuz|Shaartuz|Shahrtuz;37.262;68.138;162;248
Ishtixon Shahri;;;Ishtihon|Ishtikhon|Ishtykhan;39.966;66.486;174;271
Turgen;Турген;;Түрген|Turgen'|Turgen’;43.401;77.593;92;144
Romitan Shahri;;;Kal'ty-Mauri|Kal’ty-Mauri|Ramitan|Rometan|Romiton;39.929;64.379;174;271
Esenguly;Есенгули;;Гасан-Кули|Әсәнколый|Aul Gassan-Kuli|Esenguli|Gasan-Kuli|Gassan-Kuli|Hasan Quili;37.468;53.978;164;250
Atakent;Атакент;;Ильич|Il'ich|Ilyich|Il’ich;40.848;68.506;92;144
Galaosiyo Shahri;;;Galaasiya|Galaassiya|Gallya-Asiya|Gallya-Assiya;39.857;64.446;174;271
Etrek;;;Bayat-Khadzhi|Gyzyletrek|Kizel-Atrek|Kizil-Atrek|Kizyl-Atrek;37.661;54.766;164;250
Kegeyli Shahar;;;Kegayli|Kegeyli;42.777;59.608;174;271
Tyup;Тюп;;Preobrazhenskoye|Tjup|Tuep|Tup;42.728;78.365;86;134
Payariq Shahri;;;Fedorovskoye|Narimanovka|Narimanovo|Narimanowka|Pai Aryk|Pay-Aruk;39.992;66.85;174;271
Marhamat;Мархамат;;Markhamat|Markhamat Vtoroy|Myan-Tyube|Russkoe Selo|Russkoye Selo;40.502;72.326;174;272
G’oliblar Qishlog’i;;;G'oliblar Qishlog'i|Gʻoliblar|Gholiblar|G‘oliblar|Imeni Yuliusa Fuchika;40.495;67.876;174;271
Temirlanovka;Темирлановка;;Темірлан|Tamerlanovka|Temirlan;42.6;69.258;92;144
Qiziltepa;Кызылтепа;;Қизилтепа|Kizil-Tepe|Kyzyl Tepe|Kyzyltepa;40.033;64.85;174;271
Mŭ’minobod;;;Мӯминобод|Мӯъминобод|Leningrad|Leningradskiy|Mu'minobod|Muminabad|Muminobod|Mumynabad;38.107;70.032;162;248
Oqqo‘rg‘on;Аккурга;;Оққўрғон|Akkurga|Akkurgan|Oqqo'rg'on|Oqqoʻrgʻon|Oqqo’rg’on;40.877;69.046;174;272
Aydarken;Айдаркен;;Хайдаркан|Aidarken|Ajdarken|Khaidarkan|Khajdarkan|Khaydarkan;39.943;71.342;86;134
Shetpe;Шетпе;;;44.139;52.153;92;141
Kuryk;Курык;;Ералиев|Құрық|Eraliev|Quryq|Yeraliyev|Yeraliyevo|Yeraly;43.18;51.681;92;141
Balpyk Bi;Балпык Би;;Балпык-Би|Балпық Би|Кировский|Balpyk-Bi|Balpyq Bi|Kirovskij|Kirovskiy;44.901;78.229;92;144
Shubarkuduk;Шубаркудук;;Шұбарқұдық|Chubar Kuduk|Shuba Kuduk|Shubarqudyq;49.144;56.482;92;142
Zhetybay;Жетыбай;;Жетібай|Zhetibaj|Zhetibay|Zhetybaj;43.589;52.103;92;141
Shaydon;Шайдон;;Asht|Shaidan|Shajdon|Shaydan;40.67;70.35;162;248
Asyqata;Кировский;;Асықата|Asykata|Kirov|Kirovskij|Kirovskiy|Kirovskoye;40.895;68.364;92;144
Glubokoye;Глубокое;;Glubokoe;50.139;82.311;92;144
Kazarman;Казарман;;;41.405;74.028;86;134
Moyynkum;Мойынкум;;Мойынқұм|Furmanovka|Mojynkum|Moyynqum;44.283;72.944;92;144
Sholakkorgan;Шолаккорган;;Чулаккурган|Шолаққорған|Chalak-Kurgan|Chulakkurgan|Sholaqqkorghan|Sholaqqorghan|Tschulak-Kurgan;43.765;69.179;92;144
Murghob;;;Мурғоб|Margab|Murgab|Murghab|Murghabi|Murgob;38.17;73.967;162;248
Tyul’kubas;Тюлькубас;;Түлкібас|Tjul'kubas|Tulkibas|Tyul'kubas;42.486;70.296;92;144
Rasht;Рашт;;Garm|Gharm;39.029;70.374;162;248
Nizhnyaya Ala-Archa;Нижняя Ала-Арча;;Nizhnjaja Ala-Archa;42.922;74.567;86;134
Kurchatov;Курчатов;;Konechnaya|Maldar|Moldar|Moldary;50.756;78.542;92;144
Baetovo;Баетово;;Баетов|Дюрбельджин|Baetov|Bayetovo|Djurbel'dzhin|Durbel'jin|Durbel’jin;41.267;74.957;86;134
Nishon Tumani;;;Nishon District|Yangi-Nishan|Yangi-Nishon;38.694;65.675;174;271
Mayevka;Маевка;;Maevka;42.909;74.569;86;134
Ýagtyýol;;;Yagty-yel;37.803;62.023;164;250
Lugovoy;Луговой;;Lugovka|Lugovoe|Lugovoj|Lugovoye|Lugowaja;42.942;72.761;92;144
Avzikent;Авзикент;;Навбаҳор|Navbahor;37.803;69.277;162;248
Kemin;Кемин;;Быстровка|Bostrorechenskoye|Bystrorechenskoye|Bystrovka;42.786;75.692;86;134
Nijoní;;;Ниҷонӣ|Nidzhani|Nidzhoni|Nijoni|Nizan'|Nizany|Nizan’;39.959;68.924;162;248
Qashar;Качар;;Қашар|Kachar;53.368;62.868;92;146
Kantagi;Кантаги;;Хантағы|Khantaghy|Khantagy|Kontagi|Tastak;43.528;68.583;92;144
Kegen;Кеген;;;43.015;79.226;92;144
Aktau;Актау;;;48.033;72.833;92;144
Belousovka;Белоусовка;;Belousovskoye|Belusovka|Rud Bylousovskiy;50.133;82.525;92;144
Abdurahmoni Jomí;Куйбишев;;Абдураҳмони Ҷомӣ|Кӯйбишев|Abdurahmoni Jomi|Aral|Kuibyshevabad|Kujbishev|Kuybishev|Kuybishevsk;37.946;68.809;162;248
Aktas;Актас;;Ақтас|Aqtas;49.78;72.961;92;144
Bulayevo;Булаево;;Булаев|Bulaev|Bulaevo;54.906;70.442;92;144
Qarabalyq;Карабалык;;Комсомолец|Қарабалық|Karabalyk|Komsomolec|Komsomolets;53.75;62.058;92;146
Oytal;Ойтал;;Ojtal;42.906;73.27;92;144
Korday;Кордай;;Георгиевка|Қордай|Georgievka|Georgiyevka|Kordaj;43.039;74.713;92;144
Bagtyýarlyk;Багтыярлык;;Москва|Bagtyjarlyk|Bagtyyarlyk|Moskva|Moskwa;37.412;60.435;164;250
Khodzha-Maston;;;;38.745;68.627;162;248
Myrzakent;Мырзакент;;Славянка|Mirzakent|Slavjanka|Slavyanka|Slavyanski|Slavyanskiy;40.663;68.545;92;144
Aqadyr;Агадырь;;Ақадыр|Agadyr'|Agadyr’;48.26;72.859;92;144
Babaarap;Баба-Араб;;Baba-Arab|Babarabkala|Babarap;38.097;58.108;164;250
Terenozek;Теренозек;;Тереңөзек|Teren'-Uzyak|Terengozek|Terenuzek|Teren’-Uzyak;45.05;64.983;92;145
Borovskoy;Боровской;;Borovo|Borovoye|Borovskoj|Borovskoye;53.793;64.183;92;146
Aşyr Kakabaýew;имени Ашыра Какабаева;;посёлок имени Ашыра Какабаева|Akjadepe|Ashyr Kakabayev|Asyr Kakabayew|Asyr Kakabayew adyndaky|Gyzyl-Baydak;42.282;58.719;164;250
Kaindy;Каинды;;Kainda|Kayyngdy|Molotovsk|Molotovskiy;42.825;73.676;86;134
Tyuratam;Торетам;;Төретам|Toeretam|Toretam;45.65;63.312;92;146
Shayan;Шаян;;Чаян|Chajan|Chayan|Shajan;43.034;69.38;92;144
Dossor;Доссор;;Bos-Sor;47.532;52.971;92;143
Aktau;Актау;;Ақтау|Aqtau;50.235;73.067;92;144
Saksaul’skiy;Саксаульский;;Saksaul'skij|Saksaul'skiy|Saksaul'skoye|Saksaulskaya|Saksauly;47.082;61.152;92;145
Irtyshsk;Иртышск;;Ертіс|Ertis|Irtysch|Irtysh|Irtyshskoye;53.334;75.458;92;144
Qorovulbozor;Караулбазар;;Каравылбазар|Қоровулбозор|Karaulbazar|Karaulbazaras|Karaulpazar|Karavylbazar|Qarovulbazar|قاراوول بازار;39.501;64.794;174;271
Shar;Шар;;Чарск|Charsk|Charskiy;49.587;81.049;92;144
Garadepe;Карадепе;;Karadepe;38.032;54.036;164;250
Terengköl;Теренколь;;Качиры|Тереңкөл|Қашыр|Kachirski|Kachirskiy|Kachiry|Kashir|Qashyr|Terengkol;53.066;76.105;92;144
Makhambet;Махамбет;;Yamanka|Yamankhalinka|Yamankhalinski|Yamankhalinskiy;47.671;51.586;92;143
Karaton;Каратон;;Қаратон|Karatan|Qaraton;46.437;53.489;92;143
Zhezkent;Жезкент;;;50.931;81.362;92;144
Sergeyevka;Сергеевка;;Сергеев|Sergeev|Sergeevka;53.881;67.409;92;144
Kurchum;Курчум;;Күршім|Kumashenkino|Kumashkino|Kurshim;48.566;83.661;92;144
G‘ozg‘on;Газган;;Ғозғон|G'ozg'on|Gʻozgʻon|Gazgan|Gozgon|Gʻozgʻon;40.591;65.495;174;271
Eskiarab;Эскиараб;;Ehskiarab;40.37;71.419;174;272
Dŭstí;;;Дӯстӣ|Dusti|Dusty|Molotovabad|Pyandzh;37.348;68.664;162;248
Sovet;Совет;;Kizyl-Mazar|Kizyl-Mazar-Bolo|Kyzul-Mazar-Bolo|Kyzyl-Mazar|Kyzyl-Mazar-Bolo|Kzyl-Mazar;38.047;69.588;162;248
Garaşsyzlyk;Гарашсызлык;;Комсомол|Garashsyzlyk|Garassyzlyk|Komsomol;37.392;60.435;164;250
Ýaňgala;Янгала;;Колхоз Комсомол|Jangala|Kolkhoz Komsomol|Yak-Kala|Yangala|Yankala;38.123;57.947;164;250
Köýtendag;;;Carsanny|Charshanga|Charshangngy|Charshangu|Charshangy|Koeytendag;37.516;66.013;164;250
Shubarshi;Шубарши;;;48.58;57.183;92;142
Leninskiy;Ленинский;;Атамекен|Atameken|Aul Sed'moy|Aul Sed’moy|Bayer|Leninskij;52.253;76.782;92;144
Aksu;Аксу;;Ақсу|Aqsu|Karasuk|Stalinskiy;52.444;71.958;92;144
Pokrovka;Покровка;;Pokrovskoye;42.736;71.61;86;134
Akkistau;Аккистау;;Аккыстау|Аққыстау|Akkstau|Akkystau|Aqqystau;47.221;51.006;92;143
Gharavŭtí;;;Ғаравӯтӣ|Garavuti|Gharavuti;37.567;68.447;162;248
Duşak;;;Dusak|Duschak|Dushak;37.195;60.025;164;250
Maloye Ganyushkino;;;Құрманғазы|Qurmangazy;46.6;49.267;92;143
Fyodorov;Фёдоровка;;Fedorov|Fedorovka|Fedorovskiy|Fjodorovka|Fyodorovka;53.638;62.697;92;146
Kulundu;Кулунду;;;40.106;69.641;86;134
Pakhtakoron;Пахтакорон;;Paxtakoron;40.157;68.747;162;248
Zhanibek;Жанибек;;Джаныбек|Жәнібек|Djanibek|Djanybek|Djiembet|Dzhanibek|Dzhanybek|Janybek;49.423;46.846;92;140
Qarqaraly;Каркаралинск;;Қарқаралы|Karkaralinsk;49.412;75.472;92;144
Ýaşlyk;Яшлык;;Jashlyk|Yashlyk|Yaslyk;37.78;58.889;164;250
Gazli;;;;40.131;63.457;174;271
Qusmuryn;Кушмурун;;Құсмұрын|Kushmura|Kushmurun;52.451;64.617;92;146
Dahbed;;;Dagbid|Dagbit|Dakhbed|Dakhbet|Daxbet;39.764;66.916;174;271
Panj;;;Панҷ|Baumanabad|Kirovabad|Kirowabad|Pyandzh|Sarai;37.236;69.099;162;248
Samarkandyk;Самаркандык;;;39.998;70.546;86;134
Andarak;Андарак;;;39.768;69.464;86;134
20-solagii Istiḳlolijati Toçikiston;;;;37.547;68.461;162;248
Galkynyş;Дянев;;Динәү|Daenew|Danew|Deanew|Deinach|Deinau|Deynau;39.263;63.184;164;250
Bokhtariyon;Бохтариён;;Бокхтарийон|Bokhtarijon|Bokhtariyo|Bokkhtarijon|Kuybishevskiy|Kuybyshevsk;37.882;68.73;162;248
Garabogaz;Гарабогаз;;Бекдаш|Карабугаз|Bek-Dafh|Bekdash|Bik-Dafh|Bik-Dash|Garabogazas;41.54;52.573;164;250
Pervomayka;Первомайка;;Первомайский|Первомайское|Imeni Pervaya Maya|Kolkhoz Imeni Pervaya Maya|Pervomajka|Pervomajskij|Pervomajskoe;43.374;76.94;92;144
Martuk;Мартук;;Мәртөк|Martok|Martu|Mortyq;50.747;56.506;92;142
Narynkol;Нарынкол;;Нарынқол|Naron Kol|Narynqol;42.726;80.175;92;144
Roghun;;;Ragun|Rogun;38.783;69.871;162;248
Bokurdak;;;Bakhardok|Bokhurdok;38.763;58.493;164;250
Kirov;Киров;;Imeni Kirova|Kirovskiy|Sovkhoz Imeni Kirova;37.819;68.859;162;248
Mayqayyng;Майкайн;;Майқайың|Majkajn|Maykain|Maykainskiy|Maykayn;51.46;75.802;92;144
Kazalinsk;Казалинск;;Қазалы|Kasalinsk|Qazaly;45.763;62.103;92;145
Bayganin;Байганин;;Bajganin|Bayghanin|Karaulkel'dy|Karaulkel’dy;48.69;55.875;92;142
Gökçäge;;;Gokchage;42.017;59.855;164;250
Zhibek Zholy;Жибек Жолы;;Жибек Жоли|Жібек Жолы|Черняевка|Җебек Җолы|Chernjaevka|Chernyayevka|Poltoratskoye|Zhibek Zholi;41.476;69.365;92;144
Kyzyl-Bel’;Кызыл-Бель;;Кызыл-Бел|Kyzyl-Bel|Kyzyl-Bel';40.1;70.741;86;134
Obigarm;Обигарм;;;38.717;69.709;162;248
Türkmenbaşy;Джанга;;Dzhanga|Jangnga|Tuerkmenbasy;40.012;53.115;164;250
Osakarovka;Осакаровка;;Oskarovka;50.563;72.573;92;144
Nyyazow;;;Andreyevsk|Imeni Andreyeva|Sabat|Shabat|Taezebazar;41.839;60.132;164;250
Po‘loti;;;Bul'mas|Bul’mas|Poʻloti|Pulaty;39.034;65.729;174;271
Birata;Дарганата;;Darganata|Darganatinskiy;40.482;62.159;164;250
Bestobe;Бестобе;;Бестөбе|Bestoebe|Bestyube;52.498;73.096;92;144
Tobol;Тобол;;Тобыл|Tobyl;52.694;62.591;92;146
Katran;Катран;;;39.844;70.015;86;134
Nura;Нура;;Нұра|Kievka|Kiewskaja|Kiyevka|Kiyevskoye;50.262;71.548;92;144
Shatlyk;;;Satlyk;37.607;61.594;164;250
Tasqala;Таскала;;Каменка|Тасқала|Kamenka|Kamennyy|Taskala;51.111;50.295;92;140
Shortandy;Шортанды;;Shartandy|Shortandinskiy;51.699;70.991;92;144
Bakanas;Баканас;;Бақанас|Baqanas;44.806;76.275;92;144
Zholymbet;Жолымбет;;Dzhalambet|Dzholonbet|Dzhoronbet;51.743;71.71;92;144
Zhumysker;;;;49.333;49.4;92;140
Sastobe;Састобе;;Састөбе|Sas-Tyube|Sastyvbe;42.553;69.998;92;144
Izboskan;Избаскан;;Isbaskent|Izbaskan|Izbaskent|Madaniyat;41.038;72.337;174;272
Kishkenekol’;Кишкенеколь;;КЗЫЛТУ|Кзылту|Кішкенекөл|KZYLTU|Kishkenekol|Kishkenekol'|Kyzl Tau|Kzyltu;53.636;72.341;92;144
Saparmurat Turkmenbashy;;;Leningrad|Oktyabr'sk|Oktyabr’sk|Saparmyrat Tuerkmenbasy|Saparmyrat Tuerkmenbasy adyndaky;42.38;58.814;164;250
Gökdepe;Гёкдепе;;Колхоз имени Куйбышева|Севдагер|Gjokdepe|Goekdepe|Kolkhoz imeni Kujbysheva|Sevdager|Soewdaegaer;37.515;62.023;164;250
Akdaş;;;Akdas;40.042;53.126;164;250
Tughyl;Тугыл;;Приозерный|Тогыл|Тугил|Тұғыл|Priozernyj|Priozernyy|Tarbagatay|Togyl|Tug'il;47.725;84.206;92;144
Aksuat;;;;48.717;83.7;92;144
Yzgant;Изгант;;Izgant;38.182;58.113;164;250
Būrabay;Бурабай;;Боровое|Borovoe|Borovoye|Burabaj|Burabay|Kurort Borovoye;53.084;70.314;92;144
Oyyl;Ойыл;;Уил|Ojyl|Uil|Uilskoe;49.072;54.663;92;142
Astrakhanka;Астраханка;;Астрахан|Astrakhan|Astrakhanskiy|Astrakhanskoye;51.531;69.797;92;144
Qabilanbek;;;Қабыланбек|Қапланбек|Qaplanbek;41.494;69.276;92;144
Oguzhan;;;Gulanly|Kulanly;37.319;61.086;164;250
Daroot-Korgon;Дароот-Коргон;;Daraut-Korgan|Daraut-Korgon|Daraut-Kurgan|Daroot-Korgan;39.553;72.205;86;134
Vahdat;;;Ҷирғатол|Dzhergatol|Dzhirgatal'|Dzhirgatal’|Dzhirgital'|Dzhirgital’|Jirgatal';39.22;71.192;162;248
Kyzyl-Jol;Кызыл-Жол;;Кызыл-Джол|Kyzyl-Dzhol|Kyzyl-Zhol;40.042;70.812;86;134
Chorbogh;Чорбог;;Чорбоғ|Charbak|Chorbog|Chorbok;39.426;67.76;162;248
Khalmion;Халмион;;Halmion|Kalmion|Xalmion;40.212;71.633;86;134
Zhympity;Жымпиты;;Джамбейты|Dzhambeita|Dzhambejty|Dzhambeyta|Dzhambeytinskaya Stavka|Dzhambeyty;50.256;52.597;92;140
Shyngyrlau;Шынгырлау;;Чингарлау|Чингирлау|Шыңғырлау|Chingarlau|Chingirlau|Shyngghyrlau;51.1;54.084;92;140
Miyaly;Миялы;;Mijaly|Miyala;48.885;53.792;92;143
Balkashino;Балкашино;;Balkashinskoye;52.518;68.752;92;144
Ūst’-Talovka;Усть-Таловка;;Ust'-Talovka|Ust’-Talovka;50.551;81.848;92;144
Tavildara;Тавилдара;;Tavil'-Dara|Tavil’-Dara|Tovil'-Dora|Tovildara|Tovil’-Dora;38.695;70.484;162;248
Novoishimskiy;Новоишимский;;Novoishimskij;53.198;66.769;92;144
Zavodskoy;Заводской;;Zavodskoj;52.47;72.015;92;144
Novaya Bukhtarma;Новая Бухтарма;;Жаңа Бұқтырма|Novaja Bukhtarma|Zhanga Buqtyrma;49.629;83.521;92;144
Arçman;Арчман;;Archman|Arcman;38.543;57.157;164;250
Chapayev;Чапаев;;Chapaev|Chapayevo|Lbishchensk|Lbishchenski|Lbishchenskoye;50.189;51.17;92;140
Konsoy;Консой;;Kaindisoy|Kansai|Kansay|Konsoj|Svints;40.492;69.702;162;248
Orzu;Орзу;;;37.558;68.82;162;248
Zhangaqala;Жангала;;Джангала|Жаңақала|Dzhangala|Kisik-Kamishen|Kisyk-Kamysh|Kisyk-Kamyshskiy|Kisykkamys|Kysykkamys;49.215;50.29;92;140
Borodulikha;Бородулиха;;;50.718;80.93;92;144
Takhta-Bazar;Тахта-Базар;;Тагтабазар|Tagtabazar;35.956;62.918;164;250
Hazratishoh;;;Khazratsho|Khazret-Sha|Xazratisho|Xazratishoh;41.395;71.789;174;272
Sarikhosor;Сарихосор;;Сарикхосор|Sarikkhosor|Sary-Khasor|Sarykhosor;38.539;69.831;162;248
Sosnovka;Сосновка;;;42.637;73.896;86;134
Smirnovo;Смирново;;Smiirnovo|Smirnovskiy;54.515;69.427;92;144
Bayanaul;Баянаул;;Баянауыл|Bajanaul|Bajanauyl|Bayan-Aul'skoye|Bayan-Aulskaya|Bayan-Aul’skoye;50.793;75.701;92;144
Badamsha;Бадамша;;Бадамшы|Батамшинский|Badamshy|Batamshinskij|Batamshinskiy;50.562;58.277;92;142
Asubulak;Асубулак;;Асубұлақ|Asubulaq;49.54;82.995;92;144
Ashchysay;Ащысай;;Ачисай|Ащисай|Achi-Sai|Achisaj|Achisay|Achisayskiy|Ashhisaj;43.554;68.898;92;144
Shantobe;Шантобе;;Шаңтөбе|Shangtobe|Shantyube;52.454;68.175;92;144
Ak-Dzhar;Ак-Джар;;Ak-Jar;41.174;75.789;86;134
Kolkhoz Imeni Kirova;Колхоз Имени Кирова;;Imeni Pervogo Maya;41.837;72.898;86;134
Karabekaul;;;Garabekewuel|Garabekewul;38.485;64.151;164;250
Jilikŭl;;;Ҷиликӯл|Dzhil'kul'|Dzhilikol|Dzhilikul'|Dzhilikul’|Dzhil’kul’|Jilikul;37.492;68.531;162;248
Bishkul;Бишкуль;;Beskol|Bishkul';54.778;69.1;92;144
Kalkaman;Калкаман;;Қалқаман|Kalkamak|Kol'-Koman|Kol’-Koman|Qalqaman;51.953;76.027;92;144
Shahrinav;;;Шаҳринав|Cheptura|Schachrinau|Shahr-e Now|Shakhrinau|Shakhrinav|شهر نو;38.571;68.335;162;248
Novobod;Навобод;;Navabad|Navobod|Novabad|Nusratobod|Nusstatobad|نوآباد;39.011;70.151;162;248
Terekti;Теректы;;Теректі|Фёдоровка|Fedorovka|Fjodorovka|Fyodorovka|Terekty;51.222;51.957;92;140
Panji Poyon;;;Панҷи Поён|Kizyl-Kala|Nizhni Pyandzh|Nizhniy Pandzh|Nizhniy Pyandza|Nizhniy Pyandzh|Nizhny Panj;37.194;68.577;162;248
Torghay;Торгай;;Торғай|Тургай|Torgaj|Torgay|Turgai|Turgaj|Turgay;49.631;63.49;92;146
Karaaul;Карааул;;Караул|Қараауыл|Қарауыл|Abay|Karaul|Qaraauyl|Qarauyl;48.945;79.255;92;144
Boz-Beshik;Боз-Бешик;;Basbeshik|Bos-Beshik|Peschanoye;42.432;77.952;86;134
Ulken Naryn;Улкен Нарын;;Большенарымское|Bol'shenarym|Bol'shenarymskoe|Bol'shenarymskoye|Bol'shoy Narymskoye|Bol'shoye Narymskoye|Bol’shenarym;49.212;84.508;92;144
Zhelezinka;Железинка;;Zhelezinskaya|Zheleznenka;53.539;75.313;92;144
Fort-Shevchenko;Форт-Шевченко;;Fort Aleksandrovsk|Fort Aleksandrovskiy|Fort Uritskogo|Fort-Schewtschenko;44.507;50.264;92;141
Serhetabat;Серхетабат;;Gusgy|Gushgy|Kushk Post|Kushka|Kushkinskiy Post|سرحد آباد;35.28;62.344;164;250
Täze eýýam;;;Taeze eyyam;38.172;58.047;164;250
Novodolinskiy;Новодолинский;;Novodolinskij;49.706;72.708;92;144
Kokpekty;;;Көкпекті|Koekpekti;48.75;82.4;92;144
Shohimardon;Шахимардан;;Шахімардан|Шоҳимардон|Chakhimardan|Khamzaabad|Kurort Khamza-Abad|Kurort Shakhimardan|Sahimerdan|Shahimardan|شاة مردان;39.983;71.805;174;134
Atameken;Атамекен;;Пенджим|Пәнжим|Paenzhim|Pedzhim|Pendzhim|Penjim|Pidzhim;44.213;80.206;92;144
Zhaksy;Жаксы;;Жақсы|Dzhaksy|Zhaqsy;51.911;67.317;92;144`};
