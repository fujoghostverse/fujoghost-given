/* =========================================
   GIVEN NIGHT — HANGİ GIVEN KARAKTERİSİN?
   - 4 Bölüm x 4 Soru = 16 Soru
   - 8 Karakter x 8 Seçenek = 64 Şık (Tam Eşit Temsil)
   - Seçenekler soru bazında karıştırılmış düzenle gelir
   - Eşitlik bozma sorusu yalnızca en yüksek puanda eşit kalan karakterleri sunar
   - Bölüm eğilimleri normal skordan ayrı tutulur
   ========================================= */

const CHAPTERS = [
    { id: 1, key: "everyday", label: "BÖLÜM I — GÜNLÜK HAYAT", shortName: "Günlük Hayat" },
    { id: 2, key: "soundtrack", label: "BÖLÜM II — MÜZİK VE YARATICILIK", shortName: "Müzik ve Yaratıcılık" },
    { id: 3, key: "connections", label: "BÖLÜM III — İLİŞKİLER VE KARARLAR", shortName: "İlişkiler ve Kararlar" },
    { id: 4, key: "afterHours", label: "BÖLÜM IV — GECE VE ÖZGÜR ZAMAN", shortName: "Gece ve Özgür Zaman" }
];

const CHARACTERS = {
    mafuyu: {
        name: "Mafuyu Sato",
        roleTag: "Sessizliğin İçindeki Derinlik",
        slogan: "Kelimelerin yetmediği yerde kendi sesini bul.",
        quote: "“Kalbimdeki o sesi dışarı çıkarabilmem için bana yeni bir tel verdin. Artık yalnız değilim.”",
        image: "assets/characters/mafuyu.jpg",
        tieOption: "Bazen anlatamadığın şeyleri kelimeler yerine başka bir yolla ifade etmeyi seçersin.",
        chapterFocus: {
            everyday: "Günlük hayatta çevrendeki atmosferi ve küçük duygusal izleri erken fark ediyorsun.",
            soundtrack: "Yaratıcılık ve müzik sende iç dünyayı açan en samimi kapı gibi çalışıyor.",
            connections: "Yakınlık kurarken güvene ve sessiz bir anlayışa öncelik veriyorsun.",
            afterHours: "Gece ve yalnız kaldığın anlarda gürültüden uzaklaşıp iç sesini dinliyorsun."
        },
        narrative:
            "İç dünyanda kolayca kelimelere dökemediğin yoğun duygular taşıyorsun. Kendini ifade etmek için her zaman çok konuşman gerekmiyor; bazen bir melodide, bir bakışta ya da tam zamanında söylenen tek bir cümlede kendini ele veriyorsun. Güçlü yanın derin sezgin ve kurduğun bağlara verdiğin gerçek değer; zorlanabildiğin nokta ise kendi ihtiyacını ve sınırını erken dile getirmekte gecikmek olabiliyor."
    },
    ritsuka: {
        name: "Ritsuka Uenoyama",
        roleTag: "Üretici ve Doğrudan Ruh",
        slogan: "Tutkuna el uzattığında yol kendi kendine açılır.",
        quote: "“Farkında bile olmadan, bir anlığına da olsa kalbinin tellerini titreştirdim. O karşılaşmadan beri dünyam hızlanmaya başladı.”",
        image: "assets/characters/ritsuka.jpg",
        tieOption: "Bir şeye inandığında tereddüt etmeden elini taşın altına koyarsın.",
        chapterFocus: {
            everyday: "Günlük akışta somut adımlar atmak ve işleri ilerletmek sana iyi geliyor.",
            soundtrack: "Üretirken emeğe, çalışmaya ve parçanın içindeki gerçek kıvılcıma odaklanıyorsun.",
            connections: "İlişkilerde dürüst ve doğrudan bir yaklaşımın var; saklamaktan çok paylaşmak istiyorsun.",
            afterHours: "Boş zamanlarda bile aklında yeni bir fikir ya da tamamlamak istediğin bir detay belirebiliyor."
        },
        narrative:
            "Bir şeye ilgi duyduğunda onu yarım bırakmak yerine kolları sıvayıp içine girmeyi seven üretken bir yapın var. Emek vermekten çekinmiyor, samimiyeti ve doğrudanlığı ön planda tutuyorsun. Güçlü tarafın kararlılığın ve başkalarına da yol açabilen enerjin; zaman zaman duygusal karmaşalar karşısında ne yapacağını şaşırmak seni biraz yorabiliyor."
    },
    haruki: {
        name: "Haruki Nakayama",
        roleTag: "Denge ve Dayanışma Unsuru",
        slogan: "Herkesin yanında dururken kendi yerini de unutma.",
        quote: "“Lütfen kalbin kırılıyormuş gibi bakma. Sorun ne? Söyle bana... Senin için her şeyi yaparım.”",
        image: "assets/characters/haruki.jpg",
        tieOption: "Herkesin sesini duymaya çalışırken kendi iç dengeni korumaya özen gösterirsin.",
        chapterFocus: {
            everyday: "Ortamın huzuru ve insanların kendini rahat hissetmesi senin için önemli bir gösterge.",
            soundtrack: "Müzik ve üretimde paylaşımı, uyumu ve sıcak bir ortaklığı öne çıkarıyorsun.",
            connections: "Güvenilir, kapsayıcı ve karşındakine alan açan bir tutumun var.",
            afterHours: "Gecenin sonunda sevdiklerinle kurduğun sıcak bağ ve huzur hissi sana yetiyor."
        },
        narrative:
            "Çevrendeki insanların neye ihtiyaç duyduğunu çabuk fark eden, toparlayıcı ve güven veren bir duruşun var. İnsanları bir arada tutmak ve ortamı yumuşatmak senin doğal yeteneklerin arasında. Yine de başkalarının yükünü omuzlarken kendi isteklerini ve kırılganlıklarını geri plana atmamaya dikkat etmen en kıymetli dengen."
    },
    akihiko: {
        name: "Akihiko Kaji",
        roleTag: "Çok Yönlü ve Bağımsız",
        slogan: "Kendi çizginde durmaktan ve yeniden başlamaktan çekinme.",
        quote: "“Aşkın sadece nazik ve tatlı bir şey olduğunu sanırdım; ta ki ilk kez gerçekten âşık olana dek.”",
        image: "assets/characters/akihiko.jpg",
        tieOption: "Geçmiş deneyimlerinden öğrenip kendi yolunu özgürce yeniden çizersin.",
        chapterFocus: {
            everyday: "Kendi alanını koruyarak hareket etmek ve bunaltıcı kalıplardan uzak durmak istiyorsun.",
            soundtrack: "Becerini, deneyimini ve kendine has yaklaşımını ortaya koymak senin için belirleyici.",
            connections: "Yakınlıkta çekim kadar karşılıklı özgürlük ve sınır saygısı arıyorsun.",
            afterHours: "Özgür zaman ve gece saatleri, kendi ritmine dönüp yeni ihtimalleri tarttığın anlar."
        },
        narrative:
            "Dışarıdan rahat ve kendinden emin görünen yapının ardında güçlü bir bağımsızlık ve çok yönlülük taşıyorsun. Tek bir kalıba sıkışmak yerine kendi deneyiminle yolunu bulmayı tercih ediyorsun. Güçlü yanın değişime uyum sağlaman ve kendi sınırını bilmen; zorlayıcı yanın ise yakınlık ile mesafe arasındaki ince çizgiyi korumak olabiliyor."
    },
    yuki: {
        name: "Yuki Yoshida",
        roleTag: "Özgür ve İçgüdüsel Melodi",
        slogan: "Kendi ritmini takip eden hiç kimse gerçekten kaybolmaz.",
        quote: "“Bir dahaki sefere buraya geldiğinde ya da kış rüzgârı sert estiğinde, benimle burada olduğunu hatırlamanı istiyorum.”",
        image: "assets/characters/yuki.jpg",
        tieOption: "İçinden gelen kıvılcımı izler, kendi hikâyeni kendi kararlarınla şekillendirirsin.",
        chapterFocus: {
            everyday: "Katı planlar yerine anın akışına ve içindeki doğal kıvılcıma güveniyorsun.",
            soundtrack: "Üretirken kuraldan çok samimiyet, doğallık ve yeni bir deneme hissi arıyorsun.",
            connections: "İlişkilerde sahicilik ve karşılıklı bir özgürlük alanı senin için temel.",
            afterHours: "Sınırlar kalktığında yola çıkmak, denemek ve kendi ritminde yaşamak seni canlandırıyor."
        },
        narrative:
            "Hayata ve üretime kalıpların dışından, sezgisel ve özgür bir yerden bakıyorsun. Hazır bir rotayı takip etmekten çok o an içinde yankılanan fikrin ve duygunun peşinden gitmeyi seçiyorsun. Güçlü yönün sahiciliğin ve ilham veren doğallığın; zorlanabildiğin yer ise dağınık veya belirsiz anlarda ayaklarını yere sağlam basmak olabiliyor."
    },
    ugetsu: {
        name: "Ugetsu Murata",
        roleTag: "Sanat ve Yoğunluk",
        slogan: "Tutkunun en saf hâli bazen en sessiz yerde yaşar.",
        quote: "“Birbirimizin varlığı, bu dünyada en çok peşinden koştuğumuz tek şeydi; ama müziğimle özgür kalabilmek için onu bırakmalıydım.”",
        image: "assets/characters/ugetsu.jpg",
        tieOption: "Kendini bütünüyle verebildiğin bir şeyin peşinden tüm yoğunluğunla gidersin.",
        chapterFocus: {
            everyday: "Kendi iç dünyan ve zihnindeki berraklık, dış dünyadaki kalabalıktan önce geliyor.",
            soundtrack: "Sanatsal standardın ve derinliğe inme isteğin üretimde seni yönlendiriyor.",
            connections: "Bağ kurarken yoğun bir duygu arıyor ama aynı anda özgürlüğünü kaybetmekten çekiniyorsun.",
            afterHours: "Gece saatleri ve derin odak anları, düşüncelerini en berrak yakaladığın zamanlar."
        },
        narrative:
            "Dünyayı derin bir yoğunluk ve estetik duyarlılıkla algılayan, tutkusunu sonuna kadar hisseden bir yapın var. Bir şeye bağlandığında yüzeyde kalmak yerine tüm katmanlarıyla içine giriyorsun. Güçlü yanın sanatsal/duygusal derinliğin; dikkat etmen gereken nokta ise yoğun tutkunun çevrendeki insanlarla arana mesafe koymaması."
    },
    hiiragi: {
        name: "Hiiragi Kashima",
        roleTag: "Canlı ve Bağ Kurucu Enerji",
        slogan: "Sahne ışığı, birlikte paylaştığın insanlarla parlar.",
        quote: "“Bu kadar acı verici ve zor duyguları birinin gerçekten anlamasını istedim.”",
        image: "assets/characters/hiiragi.jpg",
        tieOption: "Önemsediğin insanlar ve tutkuların için ortamın enerjisini yükseltmekten çekinmezsin.",
        chapterFocus: {
            everyday: "İnsanlarla bir arada olmak ve ortamın temposunu canlı tutmak seni harekete geçiriyor.",
            soundtrack: "Ürettiğin şeyin başkalarına dokunması ve ortak bir heyecan yaratması önemli.",
            connections: "Açık, paylaşımcı ve birlikte hareket etmeyi seven bir bağ kurma biçimin var.",
            afterHours: "Sevdiğin insanlarla geçirilen canlı, enerjik ve paylaşımı bol anlar seni besliyor."
        },
        narrative:
            "Bulunduğu ortama canlılık, hareket ve paylaşım getiren, insanlarla kolay bağ kurabilen bir enerjin var. Bir fikri veya sahneyi tek başına yaşamak yerine başkalarıyla ortak bir deneyime dönüştürmeyi seviyorsun. Güçlü yanın sosyal enerjin ve cesaretin; zaman zaman her şeyi tek başına sırtlanıp yorulmak seni zorlayabilir."
    },
    shizusumi: {
        name: "Shizusumi Yagi",
        roleTag: "Gözlemci ve Kararlı Duruş",
        slogan: "Az sözle çok şey gören, gerektiğinde net duran bir denge.",
        quote: "“Müzik yapmamın tek sebebi senin yanında kalabilmek. Bunun dışında hiçbir şeye ihtiyacım yok.”",
        image: "assets/characters/shizusumi.jpg",
        tieOption: "Gürültüye kapılmadan gözlemler, önem verdiğin şeylerin arkasında sağlam durursun.",
        chapterFocus: {
            everyday: "Olayları aceleyle yargılamak yerine gözlemleyip en tutarlı adımı seçiyorsun.",
            soundtrack: "Hazırlıklı olmak, net durmak ve işin sağlam akmasını sağlamak öne çıkıyor.",
            connections: "Sözden çok tutarlılığa ve güvene dayalı, ölçülü bir yakınlık kuruyorsun.",
            afterHours: "Sessizlik içinde yarım kalan işleri toparlamak ve iç dengeni kurmak sana iyi geliyor."
        },
        narrative:
            "Çok konuşmadan çevresini dikkatle okuyan, detayları kaçırmayan ve gerektiğinde net kararlar alabilen bir yapın var. Duygusal dalgalanmaların ortasında bile soğukkanlılığını ve bağlılığını koruyabiliyorsun. Güçlü yanın gözlem gücün ve kararlılığın; bazen duygularını dışarıya açmakta çok temkinli davranmak seni mesafeli gösterebilir."
    }
};

/* 16 Soru — Her karakter 8'er şıkta tam eşit dağılmıştır */
const QUESTIONS = [
    // BÖLÜM I — GÜNLÜK HAYAT (1–4)
    {
        id: 1,
        chapterKey: "everyday",
        text: "Arkadaşlarınla çıktığın bir gün planlandığı gibi gitmedi. Ne yaparsın?",
        options: [
            { letter: "A", character: "yuki", text: "Planı bırakır, günün akışına göre hareket ederim." },
            { letter: "B", character: "ritsuka", text: "Hemen alternatif bir plan oluştururum." },
            { letter: "C", character: "haruki", text: "Herkesin ne istediğini öğrenip ortak bir çözüm bulurum." },
            { letter: "D", character: "shizusumi", text: "Ortamdaki havayı okuyup durumu toparlayacak en mantıklı adımı atarım." }
        ]
    },
    {
        id: 2,
        chapterKey: "everyday",
        text: "Bir kafede tek başına oturuyorsun. Masanda ne var?",
        options: [
            { letter: "A", character: "mafuyu", text: "Kulaklığım, bir içecek ve kenarına fark etmeden şarkı sözleri karaladığım bir kâğıt." },
            { letter: "B", character: "ritsuka", text: "Gitar egzersizlerim için notlar, kalem ve yarım kalmış bir çalışma listesi." },
            { letter: "C", character: "shizusumi", text: "Düzenli duran birkaç eşya, bir kitap ve çevrede olup biteni izlerken içtiğim kahve." },
            { letter: "D", character: "ugetsu", text: "Üzerinde notlar aldığım bir nota kâğıdı ve tekrar tekrar dinlediğim bir beste." }
        ]
    },
    {
        id: 3,
        chapterKey: "everyday",
        text: "Kalabalık bir buluşmada birden kendini geri çekilmiş buldun. Nasıl tepki verirsin?",
        options: [
            { letter: "A", character: "mafuyu", text: "Gürültü artınca sessizce kendi iç dünyama dönerim." },
            { letter: "B", character: "akihiko", text: "Kısa bir nefes arası verip kendi alanımda toparlanırım." },
            { letter: "C", character: "shizusumi", text: "Sohbete hemen atlamak yerine etrafı sakin bir gözlemci gibi izlerim." },
            { letter: "D", character: "hiiragi", text: "Ortamın temposunu canlandıracak yeni bir sohbet ya da hareket ararım." }
        ]
    },
    {
        id: 4,
        chapterKey: "everyday",
        text: "Sabah uyandığında günün nasıl geçeceğini en çok ne belirler?",
        options: [
            { letter: "A", character: "mafuyu", text: "Uyandığımda içimde kalan ve henüz adını koyamadığım duygu." },
            { letter: "B", character: "ritsuka", text: "Aklımdaki işler ve bugün ilerletmek istediğim hedef." },
            { letter: "C", character: "hiiragi", text: "Gün içinde göreceğim insanlar ve birlikte yaşayacağımız şeyler." },
            { letter: "D", character: "ugetsu", text: "Zihnimin ne kadar berrak olduğu ve kendimi neye verebildiğim." }
        ]
    },

    // BÖLÜM II — MÜZİK VE YARATICILIK (5–8)
    {
        id: 5,
        chapterKey: "soundtrack",
        text: "Hayatının şu anki dönemine bir müzik türü seçmen gerekse hangisi olurdu?",
        options: [
            { letter: "A", character: "mafuyu", text: "Sözleri içine işleyen, yavaş ve duygusal bir indie parça." },
            { letter: "B", character: "hiiragi", text: "Enerjisi yüksek, ritmi güçlü bir rock şarkısı." },
            { letter: "C", character: "haruki", text: "Sıcak, nostaljik ve huzurlu bir akustik parça." },
            { letter: "D", character: "ugetsu", text: "Deneysel, karmaşık ve alışılmışın dışında bir beste." }
        ]
    },
    {
        id: 6,
        chapterKey: "soundtrack",
        text: "Bir müzik grubuna katıldın ama ilk provada işler yolunda gitmedi. İlk tepkin ne olur?",
        options: [
            { letter: "A", character: "mafuyu", text: "Önce parçanın bende uyandırdığı hissi anlamaya çalışırım." },
            { letter: "B", character: "ritsuka", text: "Tekrar dener, nerede aksadığımızı bulurum." },
            { letter: "C", character: "haruki", text: "Herkesin kendini rahat hissetmesini sağlamaya çalışırım." },
            { letter: "D", character: "yuki", text: "Alışılmış yöntemi bırakıp farklı bir şey denerim." }
        ]
    },
    {
        id: 7,
        chapterKey: "soundtrack",
        text: "Bir şarkıyı veya fikri “tamamlanmış” sayman için ne gerekir?",
        options: [
            { letter: "A", character: "mafuyu", text: "İçimde anlatmak istediğim şeyi sonunda ifade edebilmiş olmak." },
            { letter: "B", character: "ritsuka", text: "Her ayrıntısının üzerine çalışılmış, teknik açıdan içime sinen bir iş olması." },
            { letter: "C", character: "hiiragi", text: "Dinleyene bir şey hissettirmesi ve akılda kalması." },
            { letter: "D", character: "ugetsu", text: "Kendi sanatsal standartlarımın altında kalmaması." }
        ]
    },
    {
        id: 8,
        chapterKey: "soundtrack",
        text: "Sahneye ya da ürettiğin işin karşısına çıkarken en çok neyi önemsersin?",
        options: [
            { letter: "A", character: "yuki", text: "Kendimi saklamadan, içimden geldiği gibi ortaya koyabilmek." },
            { letter: "B", character: "shizusumi", text: "Hazırlıklı olmak ve gerektiğinde sorumluluğu üstlenebilmek." },
            { letter: "C", character: "hiiragi", text: "Sahnedeki enerji ve birlikte çaldığım insanlarla kurduğum bağ." },
            { letter: "D", character: "akihiko", text: "Teknik becerimi ve deneyimimi ortaya koyabilmek." }
        ]
    },

    // BÖLÜM III — İLİŞKİLER VE KARARLAR (9–12)
    {
        id: 9,
        chapterKey: "connections",
        text: "Birisi sana hiç beklemediğin bir anda çok kişisel bir sırrını anlattı. Nasıl yaklaşırsın?",
        options: [
            { letter: "A", character: "shizusumi", text: "Hemen cevap vermek yerine onu dikkatle dinlerim." },
            { letter: "B", character: "ritsuka", text: "Ne yapabileceğimizi açıkça konuşurum." },
            { letter: "C", character: "haruki", text: "Ona güvenli ve yargısız bir alan sunmaya çalışırım." },
            { letter: "D", character: "akihiko", text: "Konuyu hafife almadan ama kendisini sıkıştırmadan yaklaşırım." }
        ]
    },
    {
        id: 10,
        chapterKey: "connections",
        text: "Yakın olduğun biriyle aranda sessiz bir mesafe oluştu. Ne yaparsın?",
        options: [
            { letter: "A", character: "mafuyu", text: "Hemen üzerine gitmem, doğru anın gelmesini beklerim." },
            { letter: "B", character: "ritsuka", text: "Ne olduğunu açıkça sormak isterim." },
            { letter: "C", character: "haruki", text: "İncitmeden aradaki buzları eritmeye çalışırım." },
            { letter: "D", character: "akihiko", text: "Karşı tarafın alanına saygı duyarak kendi çizgimde dururum." }
        ]
    },
    {
        id: 11,
        chapterKey: "connections",
        text: "Bir ilişkide veya ortaklıkta seni en çok rahatsız eden şey nedir?",
        options: [
            { letter: "A", character: "yuki", text: "Samimiyetsizlik ya da yarım yamalak bağlar." },
            { letter: "B", character: "haruki", text: "Sorumluluğun tek tarafa yıkılması." },
            { letter: "C", character: "akihiko", text: "Sınırların belirsizliği ve bunaltıcı yakınlık." },
            { letter: "D", character: "ugetsu", text: "Kendi kararlarımı verememek." }
        ]
    },
    {
        id: 12,
        chapterKey: "connections",
        text: "Büyük bir karar alırken nasıl ilerlersin?",
        options: [
            { letter: "A", character: "yuki", text: "İçimdeki güçlü isteği takip eder, kendi seçimimin arkasında dururum." },
            { letter: "B", character: "shizusumi", text: "Önce durumu değerlendirir, sonuçlarını düşünür ve kararımı netleştiririm." },
            { letter: "C", character: "haruki", text: "Etkilenecek insanları da düşünür, sonra kendi kararımı veririm." },
            { letter: "D", character: "akihiko", text: "Bazen alıştığım düzenin dışına çıkmayı göze alırım." }
        ]
    },

    // BÖLÜM IV — GECE VE ÖZGÜR ZAMAN (13–16)
    {
        id: 13,
        chapterKey: "afterHours",
        text: "Bir gece boyunca istediğin her şeyi yapabileceksin. Hangisini seçersin?",
        options: [
            { letter: "A", character: "mafuyu", text: "Şehrin ışıklarından uzakta, sessiz bir yerde müzik dinlemek." },
            { letter: "B", character: "ugetsu", text: "Gece boyunca üretip yeni bir şey ortaya çıkarmak." },
            { letter: "C", character: "hiiragi", text: "Sevdiğim insanlarla uzun ve canlı bir gece geçirmek." },
            { letter: "D", character: "yuki", text: "Hiç plan yapmadan yola çıkmak." }
        ]
    },
    {
        id: 14,
        chapterKey: "afterHours",
        text: "Gece yarısı tek başına yürürken aklından en çok ne geçer?",
        options: [
            { letter: "A", character: "shizusumi", text: "Gün içinde fark etmediğim küçük ayrıntılar." },
            { letter: "B", character: "ritsuka", text: "Gelecek planları ve yarın atacağım adımlar." },
            { letter: "C", character: "akihiko", text: "Geçmişte kalan anılar ve yeni başlangıç ihtimalleri." },
            { letter: "D", character: "ugetsu", text: "İçimde biriken ama henüz adını koyamadığım düşünceler." }
        ]
    },
    {
        id: 15,
        chapterKey: "afterHours",
        text: "Kendine ait, kimsenin senden bir şey beklemediği uzun bir zamanın var. Bu zamanı nasıl değerlendirirsin?",
        options: [
            { letter: "A", character: "yuki", text: "Aklıma gelen fikrin peşinden gider, kendi ritmimde yeni bir şey yaratırım." },
            { letter: "B", character: "hiiragi", text: "Sevdiğim insanlarla bir araya gelir, birlikte unutulmaz bir şey yaşarım." },
            { letter: "C", character: "ugetsu", text: "Bütün dikkatimi tek bir konuya verir, derinlemesine çalışırım." },
            { letter: "D", character: "shizusumi", text: "Sessizce kendi işlerime odaklanır, yarım kalan şeyleri tamamlarım." }
        ]
    },
    {
        id: 16,
        chapterKey: "afterHours",
        text: "Gecenin sonunda geriye dönüp baktığında seni en çok tatmin eden şey nedir?",
        options: [
            { letter: "A", character: "haruki", text: "Bağ kurduğum insanlarla paylaştığımız o sıcak anlar." },
            { letter: "B", character: "akihiko", text: "Kendi çizgimden sapmadan durabilmiş olmak." },
            { letter: "C", character: "hiiragi", text: "Gecenin enerjisini sonuna kadar hissetmiş olmak." },
            { letter: "D", character: "shizusumi", text: "Sessizce kendi içimde dengeyi kurabilmiş olmak." }
        ]
    }
];

function shuffleArray(list) {
    const arr = [...list];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

const LETTERS = ["A", "B", "C", "D", "E", "F", "G", "H"];

let preparedQuestions = [];
let currentStep = 0;
let selectedMainAnswers = [];
let tiedCandidates = [];
let tieOptions = [];
let selectedTieCharacter = null;
let lastComputedResult = null;
let resultRenderToken = 0;

// DOM Elemanları
const introScreen = document.getElementById("intro-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const backBtn = document.getElementById("back-btn");
const nextBtn = document.getElementById("next-btn");
const retryBtn = document.getElementById("retry-btn");
const shareBtn = document.getElementById("share-btn");

const chapterBadge = document.getElementById("chapter-badge");
const stepCounter = document.getElementById("step-counter");
const progressFill = document.getElementById("progress-fill");
const progressTrack = document.querySelector(".string-progress-track");
const questionAnimWrap = document.getElementById("question-anim-wrap");
const questionTitle = document.getElementById("question-title");
const questionSubtitle = document.getElementById("question-subtitle");
const optionsContainer = document.getElementById("options-container");

const resultImage = document.getElementById("result-image");
const resultRoleTag = document.getElementById("result-role-tag");
const resultName = document.getElementById("result-name");
const resultSlogan = document.getElementById("result-slogan");
const resultQuote = document.getElementById("result-quote");
const whyHeading = document.getElementById("why-heading");
const resultNarrative = document.getElementById("result-narrative");
const chapterBreakdown = document.getElementById("chapter-breakdown");
const shareFeedback = document.getElementById("share-feedback");

function buildShuffledQuestions() {
    return QUESTIONS.map((q) => {
        const shuffled = shuffleArray(q.options).map((opt, idx) => ({
            ...opt,
            displayLetter: LETTERS[idx]
        }));
        return { ...q, shuffledOptions: shuffled };
    });
}

function updateWireProgress(stepIndex) {
    const total = preparedQuestions.length || 16;
    const clampedStep = Math.max(0, Math.min(stepIndex, total));
    const pct = Math.round((clampedStep / total) * 100);

    if (progressFill) {
        progressFill.style.width = `${pct}%`;
    }
    if (progressTrack) {
        progressTrack.setAttribute("aria-valuenow", String(pct));
    }
}

function triggerQuestionAnimation() {
    if (!questionAnimWrap) return;
    questionAnimWrap.classList.remove("question-anim-wrap");
    void questionAnimWrap.offsetWidth;
    questionAnimWrap.classList.add("question-anim-wrap");
}

function computeScoresFromMain() {
    const totals = {};
    const byChapter = {};

    Object.keys(CHARACTERS).forEach((charKey) => {
        totals[charKey] = 0;
        byChapter[charKey] = {
            everyday: 0,
            soundtrack: 0,
            connections: 0,
            afterHours: 0
        };
    });

    preparedQuestions.forEach((q, idx) => {
        const chosenChar = selectedMainAnswers[idx];
        if (chosenChar && totals[chosenChar] !== undefined) {
            totals[chosenChar] += 1;
            byChapter[chosenChar][q.chapterKey] += 1;
        }
    });

    return { totals, byChapter };
}

function getTiedTopCharacters(totals) {
    const maxScore = Math.max(...Object.values(totals));
    return Object.keys(totals).filter((k) => totals[k] === maxScore);
}

function renderQuestion() {
    triggerQuestionAnimation();

    if (currentStep === preparedQuestions.length && tiedCandidates.length > 1) {
        updateWireProgress(preparedQuestions.length);
        chapterBadge.textContent = "EŞİTLİK BOZMA SORUSU";
        stepCounter.textContent = "Ek Seçim";
        questionTitle.textContent = "En yüksek puanda eşitlik oluştu. Şu an sana en yakın duran ifade hangisi?";
        questionSubtitle.hidden = false;
        questionSubtitle.textContent = `Eşit puanlı adaylar (${tiedCandidates.length}): Yalnızca bu seçenekler gösteriliyor.`;

        optionsContainer.innerHTML = "";
        tieOptions.forEach((opt) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "option-btn";
            btn.setAttribute("role", "radio");
            btn.setAttribute("aria-checked", String(selectedTieCharacter === opt.characterKey));
            if (selectedTieCharacter === opt.characterKey) {
                btn.classList.add("is-selected");
            }

            const letterSpan = document.createElement("span");
            letterSpan.className = "option-letter";
            letterSpan.textContent = opt.displayLetter;

            const textSpan = document.createElement("span");
            textSpan.textContent = opt.text;

            btn.appendChild(letterSpan);
            btn.appendChild(textSpan);

            btn.addEventListener("click", () => {
                selectedTieCharacter = opt.characterKey;
                renderQuestion();
            });

            optionsContainer.appendChild(btn);
        });

        backBtn.disabled = false;
        nextBtn.disabled = selectedTieCharacter === null;
        nextBtn.textContent = "SONUCU GÖR";
        return;
    }

    const q = preparedQuestions[currentStep];
    const chapter = CHAPTERS.find((c) => c.key === q.chapterKey);

    updateWireProgress(currentStep);
    chapterBadge.textContent = chapter ? chapter.label : "";
    stepCounter.textContent = `Soru ${currentStep + 1} / ${preparedQuestions.length}`;
    questionTitle.textContent = `${q.id}. ${q.text}`;
    questionSubtitle.hidden = true;
    questionSubtitle.textContent = "";

    optionsContainer.innerHTML = "";
    const currentChoice = selectedMainAnswers[currentStep];

    q.shuffledOptions.forEach((opt) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "option-btn";
        btn.setAttribute("role", "radio");
        btn.setAttribute("aria-checked", String(currentChoice === opt.character));
        if (currentChoice === opt.character) {
            btn.classList.add("is-selected");
        }

        const letterSpan = document.createElement("span");
        letterSpan.className = "option-letter";
        letterSpan.textContent = opt.displayLetter;

        const textSpan = document.createElement("span");
        textSpan.textContent = opt.text;

        btn.appendChild(letterSpan);
        btn.appendChild(textSpan);

        btn.addEventListener("click", () => {
            selectedMainAnswers[currentStep] = opt.character;
            renderQuestion();
        });

        optionsContainer.appendChild(btn);
    });

    backBtn.disabled = currentStep === 0;
    nextBtn.disabled = currentChoice === null;
    nextBtn.textContent = currentStep === preparedQuestions.length - 1 ? "SONUCU GÖR" : "İLERİ";
}

function buildPersonalizedNarrative(charKey, charChapterScores) {
    const profile = CHARACTERS[charKey];
    const rankedChapters = [...CHAPTERS]
        .map((ch) => ({
            ...ch,
            score: charChapterScores[ch.key] || 0
        }))
        .sort((a, b) => b.score - a.score);

    const topChapter = rankedChapters[0];
    const secondChapter = rankedChapters[1];

    const chapterSentences = [];
    if (topChapter && topChapter.score > 0) {
        chapterSentences.push(profile.chapterFocus[topChapter.key]);
    }
    if (secondChapter && secondChapter.score > 0 && secondChapter.key !== topChapter.key) {
        chapterSentences.push(profile.chapterFocus[secondChapter.key]);
    }

    return `${profile.narrative} ${chapterSentences.join(" ")}`.trim();
}

function renderResult(winnerKey, byChapter) {
    const profile = CHARACTERS[winnerKey];

    if (!profile) {
        console.error("Geçersiz karakter sonucu:", winnerKey);
        return;
    }

    const activeToken = ++resultRenderToken;
    const scoresForWinner = byChapter[winnerKey] || {
        everyday: 0,
        soundtrack: 0,
        connections: 0,
        afterHours: 0
    };

    updateWireProgress(preparedQuestions.length);

    // Tüm metin ve bölüm alanlarını önce asıl kazanan karaktere göre güncelle
    resultRoleTag.textContent = profile.roleTag;
    resultName.textContent = profile.name;
    resultSlogan.textContent = `“${profile.slogan}”`;

    if (resultQuote) {
        resultQuote.textContent = profile.quote || "";
        resultQuote.hidden = !profile.quote;
    }

    whyHeading.textContent = `Sen neden bir ${profile.name}’sın?`;
    resultNarrative.textContent = buildPersonalizedNarrative(winnerKey, scoresForWinner);

    chapterBreakdown.innerHTML = "";
    CHAPTERS.forEach((ch) => {
        const val = scoresForWinner[ch.key] || 0;
        const pct = (val / 4) * 100;

        const item = document.createElement("div");
        item.className = "breakdown-item";
        item.innerHTML = `
            <div class="breakdown-top">
                <span>${ch.shortName}</span>
                <span class="breakdown-score">${val} / 4</span>
            </div>
            <div class="mini-bar">
                <div class="mini-bar-fill" style="width: ${pct}%;"></div>
            </div>
        `;
        chapterBreakdown.appendChild(item);
    });

    lastComputedResult = {
        characterKey: winnerKey,
        name: profile.name,
        slogan: profile.slogan,
        scores: scoresForWinner
    };

    // Görseli eski karakterle çakışmadan, yalnızca aktif sonuca ait görsel hazır olunca göster
    let fallbackAttempted = false;
    resultImage.onload = null;
    resultImage.onerror = null;
    resultImage.hidden = true;
    resultImage.alt = `${profile.name} görseli`;

    resultImage.onload = () => {
        if (activeToken !== resultRenderToken) return;
        resultImage.hidden = false;
    };

    resultImage.onerror = () => {
        if (activeToken !== resultRenderToken) return;
        if (!fallbackAttempted) {
            fallbackAttempted = true;
            resultImage.alt = "Given karakterleri";
            resultImage.src = "assets/given-characters-group.jpg";
        } else {
            resultImage.hidden = true;
        }
    };

    resultImage.src = profile.image;
    if (resultImage.complete && resultImage.naturalWidth > 0) {
        resultImage.hidden = false;
    }

    shareFeedback.textContent = "";
    quizScreen.hidden = true;
    resultScreen.hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function finishMainQuestions() {
    const { totals, byChapter } = computeScoresFromMain();
    const topCandidates = getTiedTopCharacters(totals);

    if (topCandidates.length === 1) {
        renderResult(topCandidates[0], byChapter);
        return;
    }

    tiedCandidates = topCandidates;
    tieOptions = shuffleArray(topCandidates).map((charKey, idx) => ({
        characterKey: charKey,
        displayLetter: LETTERS[idx],
        text: CHARACTERS[charKey].tieOption
    }));
    selectedTieCharacter = null;
    currentStep = preparedQuestions.length;
    renderQuestion();
}

function startQuiz() {
    resultRenderToken += 1;
    resultImage.onload = null;
    resultImage.onerror = null;
    resultImage.hidden = true;
    resultImage.removeAttribute("src");

    preparedQuestions = buildShuffledQuestions();
    currentStep = 0;
    selectedMainAnswers = Array(preparedQuestions.length).fill(null);
    tiedCandidates = [];
    tieOptions = [];
    selectedTieCharacter = null;
    lastComputedResult = null;

    updateWireProgress(0);
    introScreen.hidden = true;
    resultScreen.hidden = true;
    quizScreen.hidden = false;
    renderQuestion();
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function drawWrappedText(ctx, text, x, y, maxWidth, lineHeight) {
    const words = String(text || "").split(/\s+/).filter(Boolean);
    let line = "";
    let currentY = y;

    for (let i = 0; i < words.length; i++) {
        const testLine = line ? `${line} ${words[i]}` : words[i];
        const metrics = ctx.measureText(testLine);
        if (metrics.width > maxWidth && line) {
            ctx.fillText(line, x, currentY);
            line = words[i];
            currentY += lineHeight;
        } else {
            line = testLine;
        }
    }

    if (line) {
        ctx.fillText(line, x, currentY);
        currentY += lineHeight;
    }

    return currentY;
}

function drawRoundedRect(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
}

function loadImageForCanvas(src) {
    return new Promise((resolve) => {
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = () => resolve(img);
        img.onerror = () => resolve(null);
        img.src = src;
    });
}

function triggerPngDownload(canvas, characterName) {
    const slug = String(characterName || "karakter")
        .toLowerCase()
        .replace(/[^a-z0-9ğüşıöç]+/gi, "-")
        .replace(/^-|-$/g, "");

    canvas.toBlob((blob) => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.download = `given-sonuc-${slug || "karakter"}.png`;
        link.href = url;
        document.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1500);
    }, "image/png");
}

async function handleShareResult() {
    if (!lastComputedResult) return;

    const originalText = shareBtn.textContent;
    shareBtn.textContent = "GÖRSEL HAZIRLANIYOR...";
    shareBtn.disabled = true;

    try {
        const profile = CHARACTERS[lastComputedResult.characterKey] || CHARACTERS.mafuyu;
        const scores = lastComputedResult.scores || {
            everyday: 0,
            soundtrack: 0,
            connections: 0,
            afterHours: 0
        };

        const width = 1080;
        const height = 1350;
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");

        // Gökyüzü ve gün batımı arka planı
        const bgGrad = ctx.createLinearGradient(0, 0, width, height);
        bgGrad.addColorStop(0, "#dcebfa");
        bgGrad.addColorStop(0.55, "#f4f6f9");
        bgGrad.addColorStop(1, "#f9dfc7");
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, width, height);

        // Ana beyaz kart
        const cardX = 64;
        const cardY = 64;
        const cardW = width - 128;
        const cardH = height - 128;

        ctx.save();
        ctx.shadowColor = "rgba(22, 34, 56, 0.12)";
        ctx.shadowBlur = 32;
        ctx.shadowOffsetY = 12;
        ctx.fillStyle = "#ffffff";
        drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 20);
        ctx.fill();
        ctx.restore();

        // Kart üstündeki 3 renkli şerit (Mavi -> Sarı -> Turuncu)
        const barGrad = ctx.createLinearGradient(cardX, cardY, cardX + cardW, cardY);
        barGrad.addColorStop(0, "#2b7de9");
        barGrad.addColorStop(0.52, "#f4b43a");
        barGrad.addColorStop(1, "#e86f2c");
        ctx.fillStyle = barGrad;
        drawRoundedRect(ctx, cardX, cardY, cardW, 8, 8);
        ctx.fill();

        // Üst başlık & rol etiketi
        ctx.fillStyle = "#2b7de9";
        ctx.font = "800 16px 'Plus Jakarta Sans', Arial, sans-serif";
        ctx.fillText("GIVEN · KARAKTER SONUCU", cardX + 44, cardY + 52);

        ctx.fillStyle = "#1c62c2";
        ctx.font = "700 15px 'Plus Jakarta Sans', Arial, sans-serif";
        const tagText = (profile.roleTag || "").toUpperCase();
        const tagWidth = ctx.measureText(tagText).width;
        ctx.fillText(tagText, cardX + cardW - 44 - tagWidth, cardY + 52);

        // Sol fotokart çerçevesi ve görsel
        const photoX = cardX + 44;
        const photoY = cardY + 84;
        const photoW = 290;
        const photoH = 385;

        ctx.fillStyle = "#f4f7fb";
        ctx.strokeStyle = "rgba(22, 34, 56, 0.14)";
        ctx.lineWidth = 2;
        drawRoundedRect(ctx, photoX, photoY, photoW, photoH, 12);
        ctx.fill();
        ctx.stroke();

        const loadedImg = await loadImageForCanvas(profile.image);
        if (loadedImg) {
            ctx.save();
            drawRoundedRect(ctx, photoX + 12, photoY + 12, photoW - 24, photoH - 48, 8);
            ctx.clip();

            const innerX = photoX + 12;
            const innerY = photoY + 12;
            const innerW = photoW - 24;
            const innerH = photoH - 48;

            const imgRatio = loadedImg.width / loadedImg.height;
            const boxRatio = innerW / innerH;
            let drawW = innerW;
            let drawH = innerH;
            let drawX = innerX;
            let drawY = innerY;

            if (imgRatio > boxRatio) {
                drawW = innerH * imgRatio;
                drawX = innerX - (drawW - innerW) / 2;
            } else {
                drawH = innerW / imgRatio;
                drawY = innerY;
            }
            ctx.drawImage(loadedImg, drawX, drawY, drawW, drawH);
            ctx.restore();
        }

        ctx.fillStyle = "#536174";
        ctx.font = "700 12px 'Plus Jakarta Sans', Arial, sans-serif";
        ctx.fillText("GIVEN ARCHIVE", photoX + 98, photoY + photoH - 12);

        // Sağ tarafta karakter adı, slogan ve alıntı
        const infoX = photoX + photoW + 36;
        const infoW = cardX + cardW - 44 - infoX;

        ctx.fillStyle = "#162238";
        ctx.font = "700 54px 'Cormorant Garamond', Georgia, serif";
        const afterNameY = drawWrappedText(ctx, profile.name, infoX, photoY + 46, infoW, 58);

        ctx.fillStyle = "#e86f2c";
        ctx.font = "700 19px 'Plus Jakarta Sans', Arial, sans-serif";
        const afterSloganY = drawWrappedText(ctx, `“${profile.slogan}”`, infoX, afterNameY + 10, infoW, 28);

        if (profile.quote) {
            const quoteTop = afterSloganY + 16;
            const quoteBoxH = Math.max(96, photoY + photoH - quoteTop);
            ctx.fillStyle = "rgba(43, 125, 233, 0.08)";
            ctx.fillRect(infoX, quoteTop, infoW, quoteBoxH);

            ctx.fillStyle = "#2b7de9";
            ctx.fillRect(infoX, quoteTop, 5, quoteBoxH);

            ctx.fillStyle = "#334155";
            ctx.font = "italic 22px 'Cormorant Garamond', Georgia, serif";
            drawWrappedText(ctx, profile.quote, infoX + 20, quoteTop + 30, infoW - 36, 30);
        }

        // Analiz kutusu
        const expY = photoY + photoH + 34;
        const expW = cardW - 88;
        const expH = 270;

        ctx.fillStyle = "#fbfcfd";
        ctx.strokeStyle = "rgba(22, 34, 56, 0.12)";
        ctx.lineWidth = 1.5;
        drawRoundedRect(ctx, cardX + 44, expY, expW, expH, 12);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#162238";
        ctx.font = "700 28px 'Cormorant Garamond', Georgia, serif";
        ctx.fillText(`Sen neden bir ${profile.name}’sın?`, cardX + 70, expY + 44);

        ctx.fillStyle = "#475569";
        ctx.font = "500 17px 'Plus Jakarta Sans', Arial, sans-serif";
        const narrativeText = buildPersonalizedNarrative(lastComputedResult.characterKey, scores);
        drawWrappedText(ctx, narrativeText, cardX + 70, expY + 80, expW - 52, 26);

        // Bölüm eğilimleri kutusu
        const brkY = expY + expH + 28;
        const brkW = cardW - 88;
        const brkH = 250;

        ctx.fillStyle = "#fbfcfd";
        ctx.strokeStyle = "rgba(22, 34, 56, 0.12)";
        drawRoundedRect(ctx, cardX + 44, brkY, brkW, brkH, 12);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#162238";
        ctx.font = "800 15px 'Plus Jakarta Sans', Arial, sans-serif";
        ctx.fillText("BÖLÜM EĞİLİMLERİN", cardX + 70, brkY + 38);

        const colGap = 24;
        const rowGap = 18;
        const itemW = (brkW - 140 - colGap) / 2;
        const itemH = 74;

        CHAPTERS.forEach((ch, idx) => {
            const col = idx % 2;
            const row = Math.floor(idx / 2);
            const ix = cardX + 70 + col * (itemW + colGap);
            const iy = brkY + 62 + row * (itemH + rowGap);
            const val = scores[ch.key] || 0;
            const ratio = Math.max(0, Math.min(1, val / 4));

            ctx.fillStyle = "#f4f7fb";
            drawRoundedRect(ctx, ix, iy, itemW, itemH, 8);
            ctx.fill();

            ctx.fillStyle = "#162238";
            ctx.font = "700 16px 'Plus Jakarta Sans', Arial, sans-serif";
            ctx.fillText(ch.shortName, ix + 14, iy + 27);

            ctx.fillStyle = "#e86f2c";
            ctx.font = "800 16px 'Plus Jakarta Sans', Arial, sans-serif";
            const scoreLabel = `${val} / 4`;
            const scoreWidth = ctx.measureText(scoreLabel).width;
            ctx.fillText(scoreLabel, ix + itemW - 14 - scoreWidth, iy + 27);

            const miniTrackX = ix + 14;
            const miniTrackY = iy + 46;
            const miniTrackW = itemW - 28;
            const miniTrackH = 8;

            ctx.fillStyle = "rgba(22, 34, 56, 0.12)";
            drawRoundedRect(ctx, miniTrackX, miniTrackY, miniTrackW, miniTrackH, 4);
            ctx.fill();

            if (ratio > 0) {
                ctx.fillStyle = barGrad;
                drawRoundedRect(ctx, miniTrackX, miniTrackY, miniTrackW * ratio, miniTrackH, 4);
                ctx.fill();
            }
        });

        // Alt bilgi
        ctx.fillStyle = "#77869a";
        ctx.font = "700 13px 'Plus Jakarta Sans', Arial, sans-serif";
        ctx.fillText("FUJOGHOST · GIVEN KARAKTER TESTİ", cardX + 44, cardY + cardH - 22);

        triggerPngDownload(canvas, lastComputedResult.name);

        shareFeedback.textContent = "Sonuç kartı PNG olarak indirildi.";
        shareBtn.textContent = "GÖRSEL İNDİRİLDİ ✓";
    } catch (err) {
        console.error("Görsel oluşturulamadı:", err);
        shareFeedback.textContent = "Görsel oluşturulurken bir hata oluştu.";
    } finally {
        setTimeout(() => {
            shareBtn.textContent = originalText;
            shareBtn.disabled = false;
        }, 2200);
    }
}

startBtn.addEventListener("click", startQuiz);
retryBtn.addEventListener("click", startQuiz);
shareBtn.addEventListener("click", handleShareResult);

backBtn.addEventListener("click", () => {
    if (currentStep === preparedQuestions.length && tiedCandidates.length > 1) {
        currentStep = preparedQuestions.length - 1;
        renderQuestion();
        return;
    }

    if (currentStep > 0) {
        currentStep -= 1;
        renderQuestion();
    }
});

nextBtn.addEventListener("click", () => {
    if (currentStep === preparedQuestions.length && tiedCandidates.length > 1) {
        if (!selectedTieCharacter) return;
        const { byChapter } = computeScoresFromMain();
        renderResult(selectedTieCharacter, byChapter);
        return;
    }

    if (!selectedMainAnswers[currentStep]) return;

    if (currentStep < preparedQuestions.length - 1) {
        currentStep += 1;
        renderQuestion();
    } else {
        finishMainQuestions();
    }
});
document.addEventListener("DOMContentLoaded", () => {
    const browserWarning = document.getElementById("browser-warning");

    if (!browserWarning) return;

    const userAgent = navigator.userAgent || "";

    const isInstagram = /Instagram/i.test(userAgent);
    const isTikTok = /TikTok|BytedanceWebview/i.test(userAgent);

    if (isInstagram || isTikTok) {
        browserWarning.hidden = false;
    }
});