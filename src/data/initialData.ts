import { BlogPost, ProfileData } from '../types/blog';
import heroPortraitImg from '../assets/images/hero_author_portrait_1796887198004.jpg';
import archImg from '../assets/images/blog_minimalist_architecture_1796887199603.jpg';
import deskImg from '../assets/images/blog_analog_desk_1796887198938.jpg';
import streetImg from '../assets/images/blog_istanbul_street_1796887199928.jpg';

export const HERO_PORTRAIT_URL = heroPortraitImg;

export const INITIAL_PROFILE: ProfileData = {
  name: 'Deniz Karahan',
  role: 'Ürün Tasarımcısı & Yazar',
  location: 'İstanbul',
  headline: 'Sadelik, kod ve siyah beyaz kareler üzerine notlar.',
  shortBio:
    'Merhaba, ben Deniz. İstanbul’da dijital ürünler tasarlıyor, arayüz geliştiriyor ve boş zamanlarımda monokrom sokak fotoğrafları çekip bu günlükte düşüncelerimi biriktiriyorum.',
  aboutParagraphs: [
    'Tasarım ile mühendisliğin kesişiminde çalışmayı seviyorum. Karmaşık problemleri gürültüden arındırıp herkesin sezgisel olarak kullanabileceği net arayüzlere dönüştürmek günlük pratiğimin temelini oluşturuyor.',
    'Bu blogda yalnızca teknik konuları değil; mimariden analog fotoğrafçılığa, okuduğum kitaplardan yavaş yaşama dair gözlemlerime kadar zihnimi meşgul eden her şeyi sade bir dille paylaşıyorum.',
  ],
  experienceYears: '7 Yıl',
  focusArea: 'Tasarım & Web',
  email: 'merhaba@denizkarahan.com',
  portraitCaption: 'Kadıköy çalışma masam · 35mm Tri-X 400',
  details: [
    { id: 'd1', label: 'Yaşadığım Şehir', value: 'İstanbul, Türkiye' },
    { id: 'd2', label: 'Eğitim', value: 'Endüstriyel Tasarım & Bilgisayar' },
    { id: 'd3', label: 'Çalışma Düzeni', value: 'Bağımsız Danışman / Uzaktan' },
    { id: 'd4', label: 'Diller', value: 'Türkçe (Ana Dil), İngilizce' },
    { id: 'd5', label: 'Günlük Araçlar', value: 'Figma, TypeScript, React, Leica M' },
    { id: 'd6', label: 'Şu Sıra Masamda', value: 'Görmek Biçimleri — John Berger' },
  ],
  disciplines: [
    {
      id: 'dis1',
      index: '01.',
      title: 'Arayüz ve Tipografi Tasarımı',
      description:
        'Okunabilirliği merkeze alan, zamansız ve yüksek kontrastlı editoryal web sistemleri kuruyorum.',
    },
    {
      id: 'dis2',
      index: '02.',
      title: 'Ön Yüz Geliştirme',
      description:
        'Tasarlanan her pikselin tarayıcıda akıcı, erişilebilir ve hızlı çalışması için temiz kod yazıyorum.',
    },
    {
      id: 'dis3',
      index: '03.',
      title: 'Monokrom Fotoğrafçılık',
      description:
        'Renklerin dikkat dağıtıcılığını bir kenara bırakıp ışık, gölge ve geometrinin hikayesini kadrajlıyorum.',
    },
    {
      id: 'dis4',
      index: '04.',
      title: 'Uzun Form Yazılar',
      description:
        'Hızlı tüketilen akışlar yerine üzerinde düşünülmüş haftalık denemeler ve okuma notları yayınlıyorum.',
    },
  ],
  accounts: [
    {
      id: 'acc-github',
      platform: 'GitHub',
      handle: '@denizkarahan',
      url: 'https://github.com',
      note: 'Açık kaynak araçlar, tasarım sistemleri ve web deneyleri.',
    },
    {
      id: 'acc-x',
      platform: 'X (Twitter)',
      handle: '@denizkarahan_tr',
      url: 'https://x.com',
      note: 'Günlük kısa notlar, tipografi örnekleri ve yazılım üzerine sohbetler.',
    },
    {
      id: 'acc-instagram',
      platform: 'Instagram',
      handle: '@deniz.monokrom',
      url: 'https://instagram.com',
      note: 'Siyah beyaz sokak ve mimari fotoğraf seçkilerim.',
    },
    {
      id: 'acc-linkedin',
      platform: 'LinkedIn',
      handle: 'in/denizkarahan',
      url: 'https://linkedin.com',
      note: 'İş geçmişim, proje iş birlikleri ve tasarım yönetimi yazıları.',
    },
    {
      id: 'acc-youtube',
      platform: 'YouTube',
      handle: '@denizkarahan',
      url: 'https://youtube.com',
      note: 'Çalışma masası kurulumları ve arayüz tasarım süreçleri.',
    },
    {
      id: 'acc-substack',
      platform: 'Bülten / Substack',
      handle: 'denizkarahan.substack.com',
      url: 'https://substack.com',
      note: 'Her Pazar sabahı e-posta kutunuza gelen haftalık okuma seçkisi.',
    },
  ],
};

export const INITIAL_POSTS: BlogPost[] = [
  {
    id: 'post-1',
    title: 'Brütalist Mimaride Işık, Gölge ve Arayüz Sadeligi',
    excerpt:
      'Beton yüzeylerdeki keskin güneş gölgeleri, dijital ekranlarda boşluk ve hiyerarşi kurma biçimimizi nasıl etkileyebilir?',
    category: 'Tasarım',
    date: '04 Aralık 2026',
    readTime: '6 dk okuma',
    image: archImg,
    imageAlt: 'Siyah beyaz minimalist beton mimari ve keskin gölge geometrisi',
    featured: true,
    content: [
      'İyi bir arayüz tıpkı iyi bir yapı gibi süse ihtiyaç duymaz; taşıyıcı çizgileri, oranları ve ışığı doğru kullandığınızda mekan kendi kendini anlatır. Son birkaç aydır siyah beyaz mimari fotoğraflar incelerken dijital tasarımda sürekli unuttuğumuz bir gerçeği yeniden fark ettim: boşluk bir eksiklik değil, anlamın nefes aldığı alandır.',
      'Ekranlarımız renkli bildirimler, gölgeli kutular ve dikkat çekmeye çalışan etiketlerle doldukça kullanıcının zihinsel yükü artıyor. Oysa sadece siyah mürekkep, temiz bir kâğıt zemini ve iyi seçilmiş iki yazı tipiyle kurulan bir sayfada gözün nereye bakacağı kendiliğinden belirlenir.',
      'Kendi projelerimde uyguladığım temel kural oldukça basit: Eğer bir çizgiyi, kutuyu ya da ikonu kaldırdığımda sayfa hala anlaşılıyorsa onu gerçekten ihtiyacım olmadığı için kaldırmalıyım. Gerçek sadelik azaltmakla değil, yalnızca gerekli olanı doğru yere koymakla başlar.',
    ],
  },
  {
    id: 'post-2',
    title: 'Sabah Rutinim: Dijital Gürültüden Uzak İlk İki Saat',
    excerpt:
      'Güne bildirimlere bakarak değil, deftere kalemle yazarak başlamanın odaklanma ve üretkenlik üzerindeki şaşırtıcı etkisi.',
    category: 'Deneme',
    date: '22 Kasım 2026',
    readTime: '4 dk okuma',
    image: deskImg,
    imageAlt: 'Taş masa üzerinde açık defter, dolma kalem, mekanik klavye ve espresso fincanı',
    content: [
      'Uzun süre boyunca uyandığım ilk dakikada telefonumu elime alıp gece boyunca gelen mesajları ve haber akışını kontrol ettim. Günün geri kalanında zihnimin neden sürekli dağınık olduğunu anlamam birkaç yılımı aldı: Başkalarının gündemini kendi günümün ilk satırına yazıyordum.',
      'Artık sabah kahvemi hazırladıktan sonra bilgisayarı açmadan önce masamdaki keten kaplı defteri açıyorum. O gün bitirmem gereken en önemli tek işi ve aklımda dolaşan ham fikirleri dolma kalemle kâğıda döküyorum. Kâğıdın üzerinde bildirim sesi yok, sekmeler arasında kaybolma tehlikesi yok.',
      'Bu küçük alışkanlık yalnızca daha derin çalışmamı sağlamakla kalmadı, aynı zamanda yaptığım işten aldığım keyfi de geri getirdi.',
    ],
  },
  {
    id: 'post-3',
    title: 'Sisli Bir İstanbul Sabahında Siyah Beyaz Yürüyüş',
    excerpt:
      'Güneş henüz yükselmeden sahil hattında yürümenin ve dünyayı yalnızca gri tonlarıyla görmenin öğrettikleri.',
    category: 'Fotoğraf',
    date: '11 Kasım 2026',
    readTime: '5 dk okuma',
    image: streetImg,
    imageAlt: 'Sisli sahil yürüyüş yolunda siyah beyaz siluetler ve sokak lambaları',
    content: [
      'Renkli fotoğraf çoğu zaman izleyiciyi kıyafetlerin, tabelaların veya gökyüzünün canlılığıyla büyüler. Ancak kamerayı siyah beyaza aldığınızda geriye sadece biçim, ritim ve duygu kalır.',
      'Geçen hafta sabah 06:30’da sahil boyunca yürürken yoğun sis bütün detayları yumuşatmıştı. Uzaktaki sokak lambalarının suya vuran yansımaları ve rıhtımda yürüyen tek tük siluetler şehrin alışıldık telaşını bambaşka bir sessizliğe dönüştürüyordu.',
      'Fotoğraf çekmek benim için anı dondurmaktan çok, günlük hayatta yanından hızla geçtiğimiz sessiz sahneleri fark etme alıştırması.',
    ],
  },
  {
    id: 'post-4',
    title: 'Küçük Web Projelerinde Bakımı Kolay Kod Mimarisi',
    excerpt:
      'Kişisel siteler ve yan projeler için gereksiz soyutlamalardan kaçınarak yıllarca ayakta kalacak sade yapılar kurmak.',
    category: 'Yazılım',
    date: '29 Ekim 2026',
    readTime: '7 dk okuma',
    content: [
      'Bir kişisel blog ya da portfolyo sitesi yaparken en sık düştüğümüz tuzak, yüz binlerce kullanıcılı bir platformmuş gibi karmaşık altyapılar kurmaktır. Altı ay sonra tek bir satırı güncellemek istediğinizde kendi kurduğunuz labirentin içinde kaybolursunuz.',
      'Benim tercihim her zaman az bağımlılık, net tip tanımları ve doğrudan okunabilen bileşenler kullanmak. Veri yapınız basit olduğunda arayüzü yenilemek ya da yeni bir bölüm eklemek dakikalara iner.',
      'İyi kod en zekice yazılan değil, aylar sonra geri döndüğünüzde size kendini hemen anlatan koddur.',
    ],
  },
  {
    id: 'post-5',
    title: 'Kişisel Bir Web Sitesi Neden Hala En İyi Sosyal Ağdır?',
    excerpt:
      'Algoritmaların belirlediği akışların dışında, kontrolün tamamen sizde olduğu kalıcı bir dijital ev inşa etmek.',
    category: 'Deneme',
    date: '14 Ekim 2026',
    readTime: '5 dk okuma',
    content: [
      'Sosyal medya platformları yıllar içinde değişir, bazıları kapanır, bazılarının erişim kuralları bir gecede bambaşka bir yöne evrilir. Ancak kendi alan adınız altında tuttuğunuz sade bir web sitesi sizin dijital hafızanızdır.',
      'Burada kim olduğunuzu, neler ürettiğinizi ve size hangi hesaplardan ulaşılabileceğini kendi kurallarınızla sunabilirsiniz. Beğeni sayıları veya trend etiketler olmadan, yalnızca gerçek meraklılarla kurulan sakin bir bağ.',
    ],
  },
];
