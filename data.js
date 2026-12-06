/* ===== EDIT HERE: contact info, products, reviews, translations ===== */
const SITE = {
  whatsapp: "905000000000",            // phone number, no + or spaces
  instagram: "https://instagram.com/senminik",
  facebook: "https://facebook.com/senminik",
  email: "info@senminik.com",
  currency: "₺"
};

/* PRODUCTS – to add a product, copy one block. Images go in /images */
const PRODUCTS = [
  { id:"p1", price:890, featured:true, cat:"dress", sizes:["2-3","4-5","6-7"],
    images:["images/p1-1.jpg","images/p1-2.jpg"],
    name:{tr:"Pamuklu Pötikare Elbise", ru:"Хлопковое платье «Гусиная лапка»", en:"Cotton Houndstooth Dress"} },
  { id:"p2", price:1150, featured:true, cat:"set", sizes:["1-2","3-4","5-6"],
    images:["images/p2-1.jpg","images/p2-2.jpg"],
    name:{tr:"Bebek Takım – Krem", ru:"Комплект для малышей – молочный", en:"Baby Set – Cream"} },
  { id:"p3", price:790, featured:true, cat:"dress", sizes:["3-4","5-6","7-8"],
    images:["images/p3-1.jpg","images/p3-2.jpg"],
    name:{tr:"Keten Yazlık Elbise", ru:"Льняное летнее платье", en:"Linen Summer Dress"} },
  { id:"p4", price:980, featured:true, cat:"set", sizes:["2-3","4-5","6-7"],
    images:["images/p4-1.jpg","images/p4-2.jpg"],
    name:{tr:"Örme Hırka & Pantolon Seti", ru:"Вязаный кардиган с брюками", en:"Knit Cardigan & Trousers Set"} }
];

/* REVIEWS – one text per language */
const REVIEWS = [
  { name:"Ayşe H.", city:"Mersin",
    text:{tr:"Torunum için aldığım elbise tam beklediğim gibi: kumaşı yumuşacık, dikişleri çok düzgün.",
          ru:"Платье для внучки именно такое, как я хотела: мягкая ткань и очень аккуратные швы.",
          en:"The dress I bought for my granddaughter is just as I hoped: soft fabric and neat stitching."} },
  { name:"Elena K.", city:"Mersin",
    text:{tr:"Siparişim aynı gün kargoya verildi. Kalite ve ilgi için çok teşekkürler!",
          ru:"Заказ отправили в тот же день. Спасибо за качество и внимание!",
          en:"My order shipped the same day. Thank you for the quality and the care!"} },
  { name:"Fatma D.", city:"Adana",
    text:{tr:"Yıllardır güvenerek alışveriş yapıyorum. Bedenler tam, yıkamada şekil bozmuyor.",
          ru:"Покупаю здесь много лет с доверием. Размеры точные, после стирки вещи не садятся.",
          en:"I've shopped here with confidence for years. Sizes are accurate and nothing loses shape in the wash."} }
];

/* TRANSLATIONS – data-i18n="key" in HTML pulls from here */
const I18N = {
tr:{ "nav.home":"Ana Sayfa","nav.catalog":"Ürünler","nav.reviews":"Yorumlar","nav.about":"Hakkımızda & İletişim",
 "hero.eyebrow":"Mersin'den sevgiyle","hero.title":"Minikleriniz için özenle seçilmiş kaliteli giyim",
 "hero.text":"Yumuşak kumaşlar, şık kesimler ve yılların tecrübesi. Sevdikleriniz için güvenle alışveriş yapın.",
 "hero.cta1":"Ürünleri Keşfet","hero.cta2":"Bizi Tanıyın",
 "feat.title":"Öne Çıkan Ürünler","feat.sub":"Bu sezonun en sevilen parçaları","feat.all":"Tüm Ürünleri Gör",
 "ben.title":"Neden Şen Minik?",
 "ben.1t":"Yüksek Kalite","ben.1d":"Çocuk cildine uygun, dayanıklı ve yumuşak kumaşlar.",
 "ben.2t":"Güvenilirlik","ben.2d":"Söz verdiğimiz gibi, açık ve dürüst hizmet.",
 "ben.3t":"Tecrübe","ben.3d":"Yıllardır annelerin ve babaannelerin tercihi.",
 "ben.4t":"Hızlı Servis","ben.4d":"Siparişleriniz aynı gün hazırlanır, hızla ulaşır.",
 "rev.title":"Müşterilerimiz Ne Diyor?","rev.sub":"Aileler bizimle mutlu","rev.all":"Tüm Yorumlar",
 "cta.title":"Sorularınız mı var?","cta.text":"Beden ve model seçiminde size yardımcı olmaktan mutluluk duyarız.","cta.btn":"WhatsApp ile Yazın",
 "foot.text":"Mersin'de çocuk giyimde kalite ve güven.","foot.rights":"Tüm hakları saklıdır.",
 "wa.msg":"Merhaba, Şen Minik hakkında bilgi almak istiyorum." },
ru:{ "nav.home":"Главная","nav.catalog":"Каталог","nav.reviews":"Отзывы","nav.about":"О нас и контакты",
 "hero.eyebrow":"С любовью из Мерсина","hero.title":"Качественная одежда, тщательно подобранная для малышей",
 "hero.text":"Мягкие ткани, элегантный крой и многолетний опыт. Покупайте для любимых с уверенностью.",
 "hero.cta1":"Смотреть каталог","hero.cta2":"О магазине",
 "feat.title":"Популярные модели","feat.sub":"Любимые вещи этого сезона","feat.all":"Весь каталог",
 "ben.title":"Почему Şen Minik?",
 "ben.1t":"Высокое качество","ben.1d":"Мягкие, прочные ткани, подходящие для детской кожи.",
 "ben.2t":"Надёжность","ben.2d":"Честный и открытый сервис — мы держим слово.",
 "ben.3t":"Опыт","ben.3d":"Многие годы нас выбирают мамы и бабушки.",
 "ben.4t":"Быстрый сервис","ben.4d":"Заказы собираем в тот же день и быстро доставляем.",
 "rev.title":"Что говорят наши клиенты","rev.sub":"Семьи довольны нами","rev.all":"Все отзывы",
 "cta.title":"Остались вопросы?","cta.text":"Мы с радостью поможем с выбором размера и модели.","cta.btn":"Написать в WhatsApp",
 "foot.text":"Качество и доверие в детской одежде. Мерсин.","foot.rights":"Все права защищены.",
 "wa.msg":"Здравствуйте, хочу узнать больше о Şen Minik." },
en:{ "nav.home":"Home","nav.catalog":"Shop","nav.reviews":"Reviews","nav.about":"About & Contact",
 "hero.eyebrow":"Made with love in Mersin","hero.title":"Quality clothing, thoughtfully chosen for little ones",
 "hero.text":"Soft fabrics, elegant cuts and years of experience. Shop with confidence for the ones you love.",
 "hero.cta1":"Explore Products","hero.cta2":"Our Story",
 "feat.title":"Featured Products","feat.sub":"This season's most loved pieces","feat.all":"View All Products",
 "ben.title":"Why Şen Minik?",
 "ben.1t":"High Quality","ben.1d":"Soft, durable fabrics gentle on children's skin.",
 "ben.2t":"Reliability","ben.2d":"Honest, transparent service — we keep our word.",
 "ben.3t":"Experience","ben.3d":"Trusted by mothers and grandmothers for years.",
 "ben.4t":"Fast Service","ben.4d":"Orders are prepared the same day and arrive quickly.",
 "rev.title":"What Our Customers Say","rev.sub":"Families are happy with us","rev.all":"All Reviews",
 "cta.title":"Have questions?","cta.text":"We're happy to help you choose the right size and style.","cta.btn":"Chat on WhatsApp",
 "foot.text":"Quality and trust in children's clothing, Mersin.","foot.rights":"All rights reserved.",
 "wa.msg":"Hello, I'd like to know more about Şen Minik." }
};
