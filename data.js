/* Kuranlı Oyun - Veriler (Çolak Yapım) - TAM METİNLER */

const SURAHS = [
  {
    id: 'fil',
    name: 'سورة الفيل',
    nameTr: 'Fil Suresi',
    verses: [
      'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
      'أَلَمْ تَرَ كَيْفَ فَعَلَ رَبُّكَ بِأَصْحَابِ الْفِيلِ',
      'أَلَمْ يَجْعَلْ كَيْدَهُمْ فِي تَضْلِيلٍ',
      'وَأَرْسَلَ عَلَيْهِمْ طَيْرًا أَبَابِيلَ',
      'تَرْمِيهِمْ بِحِجَارَةٍ مِنْ سِجِّيلٍ',
      'فَجَعَلَهُمْ كَعَصْفٍ مَأْكُولٍ'
    ],
    turkishRead: 'Bismillahirrahmanirrahim. Elem tere keyfe feale rabbuke bi ashabil fil. Elem yec\'al keydehum fi tadlil. Ve ersele aleyhim tayran ebabil. Termihim bi hicaretin min siccil. Fe cealehum ke asfin mekul.',
    meaning: 'Rahman ve Rahim olan Allah\'ın adıyla. Rabbinin fil sahiplerine ne yaptığını görmedin mi? Onların tuzaklarını boşa çıkarmadı mı? Üzerlerine sürü sürü kuşlar gönderdi. Onlara çamurdan taşlar atıyorlardı. Sonunda onları yenik ekin yaprağı gibi yaptı.',
    requiredStars: 0
  },
  {
    id: 'kureys',
    name: 'سورة قريش',
    nameTr: 'Kureyş Suresi',
    verses: [
      'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
      'لِإِيلَافِ قُرَيْشٍ',
      'إِيلَافِهِمْ رِحْلَةَ الشِّتَاءِ وَالصَّيْفِ',
      'فَلْيَعْبُدُوا رَبَّ هَٰذَا الْبَيْتِ',
      'الَّذِي أَطْعَمَهُمْ مِنْ جُوعٍ وَآمَنَهُمْ مِنْ خَوْفٍ'
    ],
    turkishRead: 'Bismillahirrahmanirrahim. Li ilafi Kureyş. İlafihim rihleteş şitai ves sayf. Felya\'budu rabbe hazel beyt. Ellezı at\'amahum min cuın ve amenehum min havf.',
    meaning: 'Rahman ve Rahim olan Allah\'ın adıyla. Kureyş\'in güvenliği için. Kış ve yaz yolculuğunda güvenlikleri için. Bu evin (Kabe\'nin) Rabbine kulluk etsinler. O ki onları açlıktan doyurdu ve korkudan güvene kavuşturdu.',
    requiredStars: 0
  },
  {
    id: 'kevser',
    name: 'سورة الكوثر',
    nameTr: 'Kevser Suresi',
    verses: [
      'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
      'إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ',
      'فَصَلِّ لِرَبِّكَ وَانْحَرْ',
      'إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ'
    ],
    turkishRead: 'Bismillahirrahmanirrahim. İnna a\'taynakel kevser. Fesalli li rabbike venhar. İnne şanieke huvel ebter.',
    meaning: 'Rahman ve Rahim olan Allah\'ın adıyla. Şüphesiz biz sana Kevser\'i verdik. Rabbin için namaz kıl ve kurban kes. Asıl soyu kesik olan sana kin duyandır.',
    requiredStars: 0
  },
  {
    id: 'kafirun',
    name: 'سورة الكافرون',
    nameTr: 'Kafirun Suresi',
    verses: [
      'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
      'قُلْ يَا أَيُّهَا الْكَافِرُونَ',
      'لَا أَعْبُدُ مَا تَعْبُدُونَ',
      'وَلَا أَنْتُمْ عَابِدُونَ مَا أَعْبُدُ',
      'لَكُمْ دِينُكُمْ وَلِيَ دِينِ'
    ],
    turkishRead: 'Bismillahirrahmanirrahim. Kul ya eyyuhel kafirun. La a\'budu ma ta\'budun. Ve la entum abidune ma a\'bud. Lekum dinukum ve liye din.',
    meaning: 'Rahman ve Rahim olan Allah\'ın adıyla. De ki: Ey kafirler! Ben sizin taptıklarınıza tapmam. Siz de benim taptığıma tapanlardan değilsiniz. Ben sizin taptıklarınıza tapacak değilim. Siz de benim taptığıma tapacak değilsiniz. Sizin dininiz size, benim dinim bana.',
    requiredStars: 0
  },
  {
    id: 'nasr',
    name: 'سورة النصر',
    nameTr: 'Nasr Suresi',
    verses: [
      'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
      'إِذَا جَاءَ نَصْرُ اللَّهِ وَالْفَتْحُ',
      'وَرَأَيْتَ النَّاسَ يَدْخُلُونَ فِي دِينِ اللَّهِ أَفْوَاجًا',
      'فَسَبِّحْ بِحَمْدِ رَبِّكَ وَاسْتَغْفِرْهُ إِنَّهُ كَانَ تَوَّابًا'
    ],
    turkishRead: 'Bismillahirrahmanirrahim. İza cae nasrullahi vel feth. Ve reeyten nase yedhulune fi dinillahi efvaca. Fe sebbih bi hamdi rabbike vestagfirh. İnnehu kane tevvaba.',
    meaning: 'Rahman ve Rahim olan Allah\'ın adıyla. Allah\'ın yardımı ve fetih geldiğinde, insanların Allah\'ın dinine bölük bölük girdiklerini gördüğünde, Rabbini överek tesbih et ve O\'ndan bağışlama dile. Şüphesiz O, tövbeleri çok kabul edendir.',
    requiredStars: 0
  },
  {
    id: 'tebbet',
    name: 'سورة المسد',
    nameTr: 'Tebbet Suresi',
    verses: [
      'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
      'تَبَّتْ يَدَا أَبِي لَهَبٍ وَتَبَّ',
      'مَا أَغْنَىٰ عَنْهُ مَالُهُ وَمَا كَسَبَ',
      'سَيَصْلَىٰ نَارًا ذَاتَ لَهَبٍ',
      'وَامْرَأَتُهُ حَمَّالَةَ الْحَطَبِ',
      'فِي جِيدِهَا حَبْلٌ مِنْ مَسَدٍ'
    ],
    turkishRead: 'Bismillahirrahmanirrahim. Tebbet yeda ebi lehebin ve tebb. Ma agna anhu maluhu ve ma keseb. Seyasla naran zate leheb. Vemraetuhu hammaletel hatab. Fi cicliha hablun min mesed.',
    meaning: 'Rahman ve Rahim olan Allah\'ın adıyla. Ebu Leheb\'in iki eli kurusun, kurudu da. Malı ve kazandığı ona fayda vermedi. Alevli bir ateşe girecektir. Karısı da odun taşıyıcı olacak. Boynunda fitillenmiş bir ip olacak.',
    requiredStars: 0
  },
  {
    id: 'ihlas',
    name: 'سورة الإخلاص',
    nameTr: 'İhlas Suresi',
    verses: [
      'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
      'قُلْ هُوَ اللَّهُ أَحَدٌ',
      'اللَّهُ الصَّمَدُ',
      'لَمْ يَلِدْ وَلَمْ يُولَدْ',
      'وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ'
    ],
    turkishRead: 'Bismillahirrahmanirrahim. Kul huvallahu ehad. Allahus samed. Lem yelid ve lem yuled. Ve lem yekun lehu kufuven ehad.',
    meaning: 'Rahman ve Rahim olan Allah\'ın adıyla. De ki: O Allah birdir. Allah sameddir. Doğurmamış ve doğurulmamıştır. Hiçbir şey O\'na denk değildir.',
    requiredStars: 0
  },
  {
    id: 'felak',
    name: 'سورة الفلق',
    nameTr: 'Felak Suresi',
    verses: [
      'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
      'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ',
      'مِنْ شَرِّ مَا خَلَقَ',
      'وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ',
      'وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ',
      'وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ'
    ],
    turkishRead: 'Bismillahirrahmanirrahim. Kul euzu bi rabbil felak. Min şerri ma halak. Ve min şerri gasikin iza vekab. Ve min şerrin neffasati fil ukad. Ve min şerri hasidin iza hased.',
    meaning: 'Rahman ve Rahim olan Allah\'ın adıyla. De ki: Sabahın Rabbine sığınırım. Yarattığı şeylerin şerrinden. Karanlığı çöktüğünde gecenin şerrinden. Düğümlere üfleyenlerin şerrinden. Haset ettiğinde hasetçinin şerrinden.',
    requiredStars: 0
  },
  {
    id: 'nas',
    name: 'سورة الناس',
    nameTr: 'Nas Suresi',
    verses: [
      'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
      'قُلْ أَعُوذُ بِرَبِّ النَّاسِ',
      'مَلِكِ النَّاسِ',
      'إِلَٰهِ النَّاسِ',
      'مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ',
      'الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ',
      'مِنَ الْجِنَّةِ وَالنَّاسِ'
    ],
    turkishRead: 'Bismillahirrahmanirrahim. Kul euzu bi rabbin nas. Melikin nas. İlahin nas. Min şerril vesvasil hannas. Ellezi yuvesvisu fi sudurin nas. Minel cinneti ven nas.',
    meaning: 'Rahman ve Rahim olan Allah\'ın adıyla. De ki: İnsanların Rabbine sığınırım. İnsanların melikine. İnsanların ilahına. İnsanların göğüslerine vesvese veren, cin ve insanlardan olan sinsi vesvesecinin şerrinden.',
    requiredStars: 0
  },
  {
    id: 'kadir',
    name: 'سورة القدر',
    nameTr: 'Kadir Suresi',
    verses: [
      'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
      'إِنَّا أَنْزَلْنَاهُ فِي لَيْلَةِ الْقَدْرِ',
      'وَمَا أَدْرَاكَ مَا لَيْلَةُ الْقَدْرِ',
      'لَيْلَةُ الْقَدْرِ خَيْرٌ مِنْ أَلْفِ شَهْرٍ',
      'تَنَزَّلُ الْمَلَائِكَةُ وَالرُّوحُ فِيهَا بِإِذْنِ رَبِّهِمْ مِنْ كُلِّ أَمْرٍ',
      'سَلَامٌ هِيَ حَتَّىٰ مَطْلَعِ الْفَجْرِ'
    ],
    turkishRead: 'Bismillahirrahmanirrahim. İnna enzelnahu fi leyletil kadr. Ve ma edrake ma leyletul kadr. Leyletul kadri hayrun min elfi şehr. Tenezzelul melaiketu ver ruhu fiha bi izni rabbihim. Min kulli emr. Selamun hiye hatta matlaıl fecr.',
    meaning: 'Rahman ve Rahim olan Allah\'ın adıyla. Şüphesiz biz onu Kadir gecesinde indirdik. Kadir gecesinin ne olduğunu sen ne bilirsin? Kadir gecesi bin aydan hayırlıdır. Melekler ve Ruh, Rablerinin izniyle o gecede her iş için iner. O gece tan yerinin ağarmasına kadar bir selamettir.',
    requiredStars: 0
  }
];

const DUAS = [
  {
    id: 'ayetel_kursi',
    name: 'آيَةُ الْكُرْسِي',
    nameTr: 'Ayetel Kürsi',
    arabic: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ',
    turkishRead: 'Allahü la ilahe illa hüvel hayyül kayyum. La te\'huzühu sinetün ve la nevm. Lehu ma fissemavati ve ma fil ard. Men zellezi yeşfeu indehu illa bi iznih. Ya\'lemü ma beyne eydihim ve ma halfehüm. Ve la yühitune bi şey\'in min ilmihi illa bima şae. Vesia kürsiyyühüssemavati vel ard. Ve la yeuduhu hıfzuhüma. Ve hüvel aliyyül azim.',
    meaning: 'Allah, O\'ndan başka ilah yoktur. O, daima yaşayan, daima duran, her şeyi ayakta tutandır. O\'nu ne uyuklama tutar ne uyku. Göklerdeki ve yerdeki her şey O\'nundur. O\'nun izni olmadan katında kim şefaat edebilir? Önlerinde ve arkalarında ne varsa hepsini bilir. Onlar O\'nun dilediği kadarından başka ilminden hiçbir şey kavrayamazlar. O\'nun kürsüsü gökleri ve yeri kucaklar. İkisini korumak O\'na ağır gelmez. O, yücedir, büyüktür.',
    requiredStars: 0,
    parts: [
      'Allahü la ilahe illa hüvel hayyül kayyum',
      'La te\'huzühu sinetün ve la nevm. Lehu ma fissemavati ve ma fil ard',
      'Men zellezi yeşfeu indehu illa bi iznih. Ya\'lemü ma beyne eydihim ve ma halfehüm',
      'Ve la yühitune bi şey\'in min ilmihi illa bima şae. Vesia kürsiyyühüssemavati vel ard',
      'Ve la yeuduhu hıfzuhüma. Ve hüvel aliyyül azim'
    ]
  },
  {
    id: 'amenerrasulu',
    name: 'آمَنَ الرَّسُولُ',
    nameTr: 'Amenerrasulu',
    arabic: 'آمَنَ الرَّسُولُ بِمَا أُنْزِلَ إِلَيْهِ مِنْ رَبِّهِ وَالْمُؤْمِنُونَ ۚ كُلٌّ آمَنَ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِنْ رُسُلِهِ ۚ وَقَالُوا سَمِعْنَا وَأَطَعْنَا ۖ غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ الْمَصِيرُ. لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا ۚ لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْ ۗ رَبَّنَا لَا تُؤَاخِذْنَا إِنْ نَسِينَا أَوْ أَخْطَأْنَا ۚ رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَا إِصْرًا كَمَا حَمَلْتَهُ عَلَى الَّذِينَ مِنْ قَبْلِنَا ۚ رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِ ۖ وَاعْفُ عَنَّا وَاغْفِرْ لَنَا وَارْحَمْنَا ۚ أَنْتَ مَوْلَانَا فَانْصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ',
    turkishRead: 'Amenerrasulu bima unzile ileyhi min rabbihi vel mü\'minun. Küllün amene billahi ve melaiketihi ve kütübihi ve rusulih. La nüferriku beyne ehadin min rusulih. Ve kalü semi\'na ve ata\'na gufraneke rabbena ve ileykel masır. La yükellifullahü nefsen illa vüs\'aha. Leha ma kesebet ve aleyha mektesebet. Rabbena la tüahizna in nesina ev ahta\'na. Rabbena ve la tahmil aleyna isran kema hameltehu alellezine min kablena. Rabbena ve la tühammilna ma la takate lena bih. Va\'fu anna vağfir lena verhamna. Ente mevlana fensurna alel kavmil kafirin.',
    meaning: 'Peygamber, Rabbi tarafından kendisine indirilene iman etti, mü\'minler de. Hepsi Allah\'a, meleklerine, kitaplarına ve peygamberlerine iman etti. Peygamberlerinden hiçbiri arasında ayrım yapmayız. Dediler ki: İşittik ve itaat ettik. Rabbimiz, bağışlamanı dileriz, dönüş sanadır. Allah hiçbir nefse gücünün yeteceğinden fazlasını yüklemez. Kazandığı lehine, kazandırdığı aleyhinedir. Rabbimiz, unutursak veya hata edersek bizi hesaba çekme. Rabbimiz, bizden öncekilere yüklediğin gibi bize de ağır yük yükleme. Rabbimiz, gücümüzün yetmediği şeyi bize taşıtma. Bizi affet, bizi bağışla, bize rahmet et. Sen mevlamızsın, kafir topluluğa karşı bize yardım et.',
    requiredStars: 0,
    parts: [
      'Amenerrasulu bima unzile ileyhi min rabbihi vel mü\'minun. Küllün amene billahi ve melaiketihi ve kütübihi ve rusulih',
      'La nüferriku beyne ehadin min rusulih. Ve kalü semi\'na ve ata\'na gufraneke rabbena ve ileykel masır',
      'La yükellifullahü nefsen illa vüs\'aha. Leha ma kesebet ve aleyha mektesebet',
      'Rabbena la tüahizna in nesina ev ahta\'na. Rabbena ve la tahmil aleyna isran kema hameltehu alellezine min kablena',
      'Rabbena ve la tühammilna ma la takate lena bih. Va\'fu anna vağfir lena verhamna. Ente mevlana fensurna alel kavmil kafirin'
    ]
  },
  {
    id: 'subhaneke',
    name: 'سُبْحَانَكَ',
    nameTr: 'Subhaneke',
    arabic: 'سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ وَتَبَارَكَ اسْمُكَ وَتَعَالَىٰ جَدُّكَ وَلَا إِلَٰهَ غَيْرُكَ',
    turkishRead: 'Subhanekallahumme ve bi hamdik. Ve tebarekesmuk. Ve teala ceddük. Ve la ilahe gayruk.',
    meaning: 'Allah\'ım! Seni tenzih ve hamd ile anarım. Adın mübarektir. Senin şanın yücedir. Senden başka ilah yoktur.',
    requiredStars: 0,
    parts: ['Subhanekallahumme ve bi hamdik', 'Ve tebarekesmuk', 'Ve teala ceddük', 'Ve la ilahe gayruk']
  },
  {
    id: 'ettehiyyatu',
    name: 'التَّحِيَّاتُ',
    nameTr: 'Ettehiyyatu',
    arabic: 'التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ ۚ السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ ۚ السَّلَامُ عَلَيْنَا وَعَلَىٰ عِبَادِ اللَّهِ الصَّالِحِينَ ۗ أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ',
    turkishRead: 'Ettehiyyatü lillahi vessalevatü vettayyibat. Esselamü aleyke eyyuhen nebiyyü ve rahmetullahi ve berakatuh. Esselamü aleyna ve ala ibadillahis salihin. Eşhedü en la ilahe illallah ve eşhedü enne Muhammeden abduhu ve resuluh.',
    meaning: 'Dil ile, beden ile ve mal ile yapılan bütün ibadetler Allah içindir. Ey Peygamber! Allah\'ın selamı, rahmeti ve bereketi senin üzerine olsun. Selam bize ve Allah\'ın salih kullarının üzerine olsun. Şahitlik ederim ki Allah\'tan başka ilah yoktur ve yine şahitlik ederim ki Muhammed O\'nun kulu ve elçisidir.',
    requiredStars: 0,
    parts: [
      'Ettehiyyatü lillahi vessalevatü vettayyibat',
      'Esselamü aleyke eyyuhen nebiyyü ve rahmetullahi ve berakatuh',
      'Esselamü aleyna ve ala ibadillahis salihin',
      'Eşhedü en la ilahe illallah ve eşhedü enne Muhammeden abduhu ve resuluh'
    ]
  },
  {
    id: 'salli',
    name: 'الصَّلَاةُ عَلَى النَّبِي',
    nameTr: 'Salli Duası',
    arabic: 'اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَىٰ إِبْرَاهِيمَ وَعَلَىٰ آلِ إِبْرَاهِيمَ ۚ إِنَّكَ حَمِيدٌ مَجِيدٌ',
    turkishRead: 'Allahümme salli ala Muhammedin ve ala ali Muhammed. Kema sallayte ala İbrahime ve ala ali İbrahim. İnneke hamidün mecid.',
    meaning: 'Allah\'ım! Muhammed\'e ve Muhammed\'in ailesine rahmet et. Tıpkı İbrahim\'e ve İbrahim\'in ailesine rahmet ettiğin gibi. Şüphesiz sen övülmüşsün, yücesin.',
    requiredStars: 0,
    parts: ['Allahümme salli ala Muhammedin ve ala ali Muhammed', 'Kema sallayte ala İbrahime ve ala ali İbrahim', 'İnneke hamidün mecid']
  },
  {
    id: 'barik',
    name: 'اللَّهُمَّ بَارِكْ',
    nameTr: 'Barik Duası',
    arabic: 'اللَّهُمَّ بَارِكْ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَىٰ إِبْرَاهِيمَ وَعَلَىٰ آلِ إِبْرَاهِيمَ ۚ إِنَّكَ حَمِيدٌ مَجِيدٌ',
    turkishRead: 'Allahümme barik ala Muhammedin ve ala ali Muhammed. Kema barekte ala İbrahime ve ala ali İbrahim. İnneke hamidün mecid.',
    meaning: 'Allah\'ım! Muhammed\'e ve Muhammed\'in ailesine bereket ver. Tıpkı İbrahim\'e ve İbrahim\'in ailesine bereket verdiğin gibi. Şüphesiz sen övülmüşsün, yücesin.',
    requiredStars: 0,
    parts: ['Allahümme barik ala Muhammedin ve ala ali Muhammed', 'Kema barekte ala İbrahime ve ala ali İbrahim', 'İnneke hamidün mecid']
  },
  {
    id: 'amentu',
    name: 'آمَنْتُ',
    nameTr: 'Amentü Duası',
    arabic: 'آمَنْتُ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ وَالْيَوْمِ الْآخِرِ وَبِالْقَدَرِ خَيْرِهِ وَشَرِّهِ مِنَ اللَّهِ تَعَالَىٰ وَالْبَعْثِ بَعْدَ الْمَوْتِ',
    turkishRead: 'Amentü billahi ve melaiketihi ve kütübihi ve rusulihi vel yevmil ahiri ve bil kaderi hayrihi ve şerrihi minallahü teala vel ba\'si ba\'del mevt.',
    meaning: 'Allah\'a, meleklerine, kitaplarına, peygamberlerine, ahiret gününe, kadere (hayır ve şerriyle) inandım. Hepsi Allah\'tandır. Öldükten sonra dirilmeye inandım.',
    requiredStars: 0,
    parts: [
      'Amentü billahi ve melaiketihi ve kütübihi ve rusulihi',
      'Vel yevmil ahiri ve bil kaderi hayrihi ve şerrihi minallahü teala',
      'Vel ba\'si ba\'del mevt'
    ]
  },
  {
    id: 'kunut',
    name: 'دُعَاءُ الْقُنُوت',
    nameTr: 'Kunut Duası',
    arabic: 'اللَّهُمَّ اهْدِنَا فِيمَنْ هَدَيْتَ وَعَافِنَا فِيمَنْ عَافَيْتَ وَتَوَلَّنَا فِيمَنْ تَوَلَّيْتَ وَبَارِكْ لَنَا فِيمَا أَعْطَيْتَ وَقِنَا شَرَّ مَا قَضَيْتَ إِنَّكَ تَقْضِي وَلَا يُقْضَىٰ عَلَيْكَ وَإِنَّهُ لَا يَذِلُّ مَنْ وَالَيْتَ وَلَا يَعِزُّ مَنْ عَادَيْتَ تَبَارَكْتَ رَبَّنَا وَتَعَالَيْتَ',
    turkishRead: 'Allahümmehdina fi men hedayt. Ve afina fi men afeyt. Ve tevellena fi men tevelleyt. Ve barik lena fi ma a\'tayt. Ve kına şerre ma kadayt. İnneke takdi ve la yukda aleyk. Ve innehu la yezillü men valeyt. Ve la yeizzü men adeyt. Tebarekte rabbena ve tealayt.',
    meaning: 'Allah\'ım! Bizi hidayet ettiklerinle birlikte hidayet et. Bizi afiyet verdiklerinle birlikte afiyette kıl. Bizi dost edindiklerinle birlikte dost tut. Bize verdiklerinde bereket ver. Takdir ettiğin şerrin şerrinden bizi koru. Şüphesiz sen hükmedersin, sana hükmedilmez. Senin dost edindiğin zelil olmaz. Senin düşman edindiğin aziz olmaz. Rabbimiz, mübareksin ve yücesin.',
    requiredStars: 0,
    parts: [
      'Allahümmehdina fi men hedayt. Ve afina fi men afeyt. Ve tevellena fi men tevelleyt',
      'Ve barik lena fi ma a\'tayt. Ve kına şerre ma kadayt',
      'İnneke takdi ve la yukda aleyk. Ve innehu la yezillü men valeyt. Ve la yeizzü men adeyt',
      'Tebarekte rabbena ve tealayt'
    ]
  },
  {
    id: 'yemek_duasi',
    name: 'دُعَاءُ الطَّعَام',
    nameTr: 'Yemek Duası',
    arabic: 'بِسْمِ اللَّهِ وَعَلَى بَرَكَةِ اللَّهِ',
    turkishRead: 'Bismillahi ve ala berakatillah.',
    meaning: 'Allah\'ın adıyla ve Allah\'ın bereketiyle.',
    requiredStars: 0,
    parts: ['Bismillahi', 've ala berakatillah']
  },
  {
    id: 'araba_duasi',
    name: 'دُعَاءُ الرُّكُوب',
    nameTr: 'Arabaya Binerken Dua',
    arabic: 'سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَٰذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَىٰ رَبِّنَا لَمُنْقَلِبُونَ',
    turkishRead: 'Subhanellezi sahhara lena haza ve ma kunna lehu mukrinin. Ve inna ila rabbina le münkalibun.',
    meaning: 'Bunu bize musahhar kılan Allah\'ı tesbih ederiz. Yoksa buna gücümüz yetmezdi. Şüphesiz biz Rabbimize döneceğiz.',
    requiredStars: 0,
    parts: ['Subhanellezi sahhara lena haza ve ma kunna lehu mukrinin', 'Ve inna ila rabbina le münkalibun']
  }
];

const GAMES = [
  { id: 'kelime_tamamlama', nameTr: 'Kelime Tamamlama', desc: 'Eksik kelimeyi tamamla', icon: '📝', requiredStars: 0, region: 'cami_bahcesi', order: 1 },
  { id: 'sesi_tahmin', nameTr: 'Sesi Tahmin Et', desc: 'Duyduğun sureyi seç', icon: '🎧', requiredStars: 0, region: 'cami_bahcesi', order: 2 },
  { id: 'ayet_siralama', nameTr: 'Ayet Sıralama', desc: 'Ayetleri doğru sıraya koy', icon: '🧩', requiredStars: 0, region: 'cami_bahcesi', order: 3 },
  { id: 'dogru_okunus', nameTr: 'Doğru Okunuşu Seç', desc: 'Doğru telaffuzu seç', icon: '🎯', requiredStars: 0, region: 'cami_bahcesi', order: 4 },
  { id: 'boyama', nameTr: 'Boyama Oyunu', desc: 'Hilal ve yıldız boya', icon: '🎨', requiredStars: 0, region: 'cami_bahcesi', order: 5 },
  { id: 'hafiza_karti', nameTr: 'Hafıza Kartı', desc: 'Dua ve anlamı eşleştir', icon: '🧩', requiredStars: 0, region: 'col_macerasi', order: 6 },
  { id: 'kosu', nameTr: 'Koşu Oyunu', desc: 'Doğru kelimeyi seç', icon: '🏃', requiredStars: 0, region: 'col_macerasi', order: 7 },
  { id: 'hizli_secme', nameTr: 'Hızlı Seçme', desc: 'Doğru duayı hızlı seç', icon: '🧠', requiredStars: 0, region: 'col_macerasi', order: 8 },
  { id: 'yapboz', nameTr: 'Yapboz', desc: 'Sayıları sıraya getir', icon: '🧩', requiredStars: 0, region: 'ramazan_sehri', order: 9 },
  { id: 'balon', nameTr: 'Balon Patlatma', desc: 'Doğru dua balonunu patlat', icon: '🎮', requiredStars: 0, region: 'ramazan_sehri', order: 10 },
  { id: 'harf_bulmaca', nameTr: 'Harf Bulmaca', desc: 'Kelimeyi harflerden oluştur', icon: '🔤', requiredStars: 0, region: 'ramazan_sehri', order: 11 },
  { id: 'dinle_sec', nameTr: 'Dinle ve Seç', desc: 'Sesi dinle, sureyi seç', icon: '🎧', requiredStars: 0, region: 'yildizli_gece', order: 12 },
  { id: 'eslestirme', nameTr: 'Eşleştirme', desc: 'Dua ve okunuşu eşleştir', icon: '🃏', requiredStars: 0, region: 'yildizli_gece', order: 13 },
  { id: 'soru_cevap', nameTr: 'Soru Cevap', desc: 'Soruyu doğru cevapla', icon: '❓', requiredStars: 0, region: 'yildizli_gece', order: 14 }
];

const REGIONS = {
  cami_bahcesi: { name: 'Cami Bahçesi', emoji: '🕌' },
  col_macerasi: { name: 'Çöl Macerası', emoji: '🏜️' },
  ramazan_sehri: { name: 'Ramazan Şehri', emoji: '🌙' },
  yildizli_gece: { name: 'Yıldızlı Gece', emoji: '⭐' }
};

const MOTIVATION = [
  'Bugün yeni bir dua öğrenelim! 🌙',
  'Harika gidiyorsun! ⭐',
  '1 oyun daha oynarsan yeni sure açılacak! 🎮',
  'Dualarını tekrarla, ezberle! 🤲',
  'Minik Kuş seninle gurur duyuyor! 🐦',
  'Bilge Dede: Bugün hangi sureyi öğrenelim? 📖',
  'Yıldızların çoğalsın! ✨',
  'Cami bahçesinde yeni oyunlar seni bekliyor! 🕌'
];

const QUIZ_QUESTIONS = [
  { q: 'Yemek duası hangisidir?', options: ['Subhaneke', 'Yemek Duası', 'Ayetel Kürsi'], correct: 1 },
  { q: 'Namazda okunan tahiyyat duası hangisidir?', options: ['Amenerrasulu', 'Ettehiyyatu', 'Kunut'], correct: 1 },
  { q: 'Arabaya binerken okunacak dua hangisidir?', options: ['Yemek Duası', 'Arabaya Binerken Dua', 'Amentü'], correct: 1 },
  { q: 'Salli ve Barik duaları ne için okunur?', options: ['Yemek', 'Peygambere salavat', 'Yolculuk'], correct: 1 },
  { q: 'En kısa surelerden biri hangisidir?', options: ['Bakara', 'Kevser', 'Nas'], correct: 1 }
];

const WORD_QUESTIONS = [
  { stem: 'Bismillahirrahmanirra____', options: ['him', 'ham', 'hun'], correct: 0 },
  { stem: 'Subhanekallahumme ve bi ____', options: ['hamdik', 'hamduk', 'hamdek'], correct: 0 },
  { stem: 'Allahümme salli ala ____', options: ['Muhammedin', 'Muhammed', 'Muhammeden'], correct: 0 },
  { stem: 'Kul huvallahu ____', options: ['ehad', 'ahad', 'ehadun'], correct: 0 },
  { stem: 'Bismillahi ve ala ____', options: ['berakatillah', 'bereketullah', 'berakatullah'], correct: 0 }
];

const LETTER_WORDS = ['Kevser', 'İhlas', 'Fil', 'Nas', 'Felak', 'Subhaneke', 'Amentü', 'Kunut'];
