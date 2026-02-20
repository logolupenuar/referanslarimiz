import { useState, useEffect, useRef } from 'react';
import { supabase } from './supabase';

// ─── VERİ ─────────────────────────────────────────────────────────────────────
const ILLER = [
  {no:"01",ad:"Adana"},{no:"02",ad:"Adıyaman"},{no:"03",ad:"Afyonkarahisar"},
  {no:"04",ad:"Ağrı"},{no:"05",ad:"Amasya"},{no:"06",ad:"Ankara"},
  {no:"07",ad:"Antalya"},{no:"08",ad:"Artvin"},{no:"09",ad:"Aydın"},
  {no:"10",ad:"Balıkesir"},{no:"11",ad:"Bilecik"},{no:"12",ad:"Bingöl"},
  {no:"13",ad:"Bitlis"},{no:"14",ad:"Bolu"},{no:"15",ad:"Burdur"},
  {no:"16",ad:"Bursa"},{no:"17",ad:"Çanakkale"},{no:"18",ad:"Çankırı"},
  {no:"19",ad:"Çorum"},{no:"20",ad:"Denizli"},{no:"21",ad:"Diyarbakır"},
  {no:"22",ad:"Edirne"},{no:"23",ad:"Elazığ"},{no:"24",ad:"Erzincan"},
  {no:"25",ad:"Erzurum"},{no:"26",ad:"Eskişehir"},{no:"27",ad:"Gaziantep"},
  {no:"28",ad:"Giresun"},{no:"29",ad:"Gümüşhane"},{no:"30",ad:"Hakkari"},
  {no:"31",ad:"Hatay"},{no:"32",ad:"Isparta"},{no:"33",ad:"Mersin"},
  {no:"34",ad:"İstanbul"},{no:"35",ad:"İzmir"},{no:"36",ad:"Kars"},
  {no:"37",ad:"Kastamonu"},{no:"38",ad:"Kayseri"},{no:"39",ad:"Kırklareli"},
  {no:"40",ad:"Kırşehir"},{no:"41",ad:"Kocaeli"},{no:"42",ad:"Konya"},
  {no:"43",ad:"Kütahya"},{no:"44",ad:"Malatya"},{no:"45",ad:"Manisa"},
  {no:"46",ad:"Kahramanmaraş"},{no:"47",ad:"Mardin"},{no:"48",ad:"Muğla"},
  {no:"49",ad:"Muş"},{no:"50",ad:"Nevşehir"},{no:"51",ad:"Niğde"},
  {no:"52",ad:"Ordu"},{no:"53",ad:"Rize"},{no:"54",ad:"Sakarya"},
  {no:"55",ad:"Samsun"},{no:"56",ad:"Siirt"},{no:"57",ad:"Sinop"},
  {no:"58",ad:"Sivas"},{no:"59",ad:"Tekirdağ"},{no:"60",ad:"Tokat"},
  {no:"61",ad:"Trabzon"},{no:"62",ad:"Tunceli"},{no:"63",ad:"Şanlıurfa"},
  {no:"64",ad:"Uşak"},{no:"65",ad:"Van"},{no:"66",ad:"Yozgat"},
  {no:"67",ad:"Zonguldak"},{no:"68",ad:"Aksaray"},{no:"69",ad:"Bayburt"},
  {no:"70",ad:"Karaman"},{no:"71",ad:"Kırıkkale"},{no:"72",ad:"Batman"},
  {no:"73",ad:"Şırnak"},{no:"74",ad:"Bartın"},{no:"75",ad:"Ardahan"},
  {no:"76",ad:"Iğdır"},{no:"77",ad:"Yalova"},{no:"78",ad:"Karabük"},
  {no:"79",ad:"Kilis"},{no:"80",ad:"Osmaniye"},{no:"81",ad:"Düzce"}
];

const ILCELER = {
  "Adana":["Aladağ","Ceyhan","Çukurova","Feke","İmamoğlu","Karaisalı","Karataş","Kozan","Pozantı","Saimbeyli","Sarıçam","Seyhan","Tufanbeyli","Yumurtalık","Yüreğir"],
  "Adıyaman":["Besni","Çelikhan","Gerger","Gölbaşı","Kahta","Merkez","Samsat","Sincik","Tut"],
  "Afyonkarahisar":["Başmakçı","Bayat","Bolvadin","Çay","Çobanlar","Dazkırı","Dinar","Emirdağ","Evciler","Hocalar","İhsaniye","İscehisar","Kızılören","Merkez","Sandıklı","Sinanpaşa","Sultandağı","Şuhut"],
  "Ağrı":["Diyadin","Doğubayazıt","Eleşkirt","Hamur","Merkez","Patnos","Taşlıçay","Tutak"],
  "Amasya":["Göynücek","Gümüşhacıköy","Hamamözü","Merkez","Merzifon","Suluova","Taşova"],
  "Ankara":["Akyurt","Altındağ","Ayaş","Bala","Beypazarı","Çamlıdere","Çankaya","Çubuk","Elmadağ","Etimesgut","Evren","Gölbaşı","Güdül","Haymana","Kalecik","Kazan","Keçiören","Kızılcahamam","Mamak","Nallıhan","Polatlı","Pursaklar","Sincan","Şereflikoçhisar","Yenimahalle"],
  "Antalya":["Akseki","Aksu","Alanya","Demre","Döşemealtı","Elmalı","Finike","Gazipaşa","Gündoğmuş","İbradı","Kale","Kaş","Kemer","Kepez","Konyaaltı","Korkuteli","Kumluca","Manavgat","Muratpaşa","Serik"],
  "Artvin":["Ardanuç","Arhavi","Borçka","Hopa","Kemalpaşa","Merkez","Murgul","Şavşat","Yusufeli"],
  "Aydın":["Bozdoğan","Buharkent","Çine","Didim","Efeler","Germencik","İncirliova","Karacasu","Karpuzlu","Koçarlı","Köşk","Kuşadası","Kuyucak","Nazilli","Söke","Sultanhisar","Yenipazar"],
  "Balıkesir":["Altıeylül","Ayvalık","Balya","Bandırma","Bigadiç","Burhaniye","Dursunbey","Edremit","Erdek","Gömeç","Gönen","Havran","İvrindi","Karesi","Kepsut","Manyas","Marmara","Savaştepe","Sındırgı","Susurluk"],
  "Bilecik":["Bozüyük","Gölpazarı","İnhisar","Merkez","Osmaneli","Pazaryeri","Söğüt","Yenipazar"],
  "Bingöl":["Adaklı","Genç","Karlıova","Kiğı","Merkez","Solhan","Yayladere","Yedisu"],
  "Bitlis":["Adilcevaz","Ahlat","Güroymak","Hizan","Merkez","Mutki","Tatvan"],
  "Bolu":["Dörtdivan","Gerede","Göynük","Kıbrıscık","Mengen","Merkez","Mudurnu","Seben","Yeniçağa"],
  "Burdur":["Ağlasun","Altınyayla","Bucak","Çavdır","Çeltikçi","Gölhisar","Karamanlı","Kemer","Merkez","Tefenni","Yeşilova"],
  "Bursa":["Büyükorhan","Gemlik","Gürsu","Harmancık","İnegöl","İznik","Karacabey","Keles","Kestel","Mudanya","Mustafakemalpaşa","Nilüfer","Orhaneli","Orhangazi","Osmangazi","Yenişehir","Yıldırım"],
  "Çanakkale":["Ayvacık","Bayramiç","Biga","Bozcaada","Çan","Eceabat","Ezine","Gelibolu","Gökçeada","Lapseki","Merkez","Yenice"],
  "Çankırı":["Atkaracalar","Bayramören","Çerkeş","Eldivan","Ilgaz","Kızılırmak","Korgun","Kurşunlu","Merkez","Orta","Şabanözü","Yapraklı"],
  "Çorum":["Alaca","Bayat","Boğazkale","Dodurga","İskilip","Kargı","Laçin","Mecitözü","Merkez","Oğuzlar","Ortaköy","Osmancık","Sungurlu","Uğurludağ"],
  "Denizli":["Acıpayam","Babadağ","Baklan","Bekilli","Beyağaç","Bozkurt","Buldan","Çal","Çameli","Çardak","Çivril","Güney","Honaz","Kale","Merkez","Pamukkale","Sarayköy","Serinhisar","Tavas"],
  "Diyarbakır":["Bağlar","Bismil","Çermik","Çınar","Çüngüş","Dicle","Eğil","Ergani","Hani","Hazro","Kayapınar","Kocaköy","Kulp","Lice","Silvan","Sur","Yenişehir"],
  "Edirne":["Enez","Havsa","İpsala","Keşan","Lalapaşa","Meriç","Merkez","Süloğlu","Uzunköprü"],
  "Elazığ":["Ağın","Alacakaya","Arıcak","Baskil","Karakoçan","Keban","Kovancılar","Maden","Merkez","Palu","Sivrice"],
  "Erzincan":["Çayırlı","İliç","Kemah","Kemaliye","Merkez","Otlukbeli","Refahiye","Tercan","Üzümlü"],
  "Erzurum":["Aşkale","Aziziye","Çat","Hınıs","Horasan","İspir","Karaçoban","Karayazı","Köprüköy","Merkez","Narman","Oltu","Olur","Palandöken","Pasinler","Pazaryolu","Şenkaya","Tekman","Tortum","Uzundere","Yakutiye"],
  "Eskişehir":["Alpu","Beylikova","Çifteler","Günyüzü","Han","İnönü","Mahmudiye","Merkez","Mihalgazi","Mihalıççık","Odunpazarı","Sarıcakaya","Seyitgazi","Sivrihisar","Tepebaşı"],
  "Gaziantep":["Araban","İslahiye","Karkamış","Merkez","Nizip","Nurdağı","Oğuzeli","Şahinbey","Şehitkamil","Yavuzeli"],
  "Giresun":["Alucra","Bulancak","Çamoluk","Çanakçı","Dereli","Doğankent","Espiye","Eynesil","Görele","Güce","Keşap","Merkez","Piraziz","Şebinkarahisar","Tirebolu","Yağlıdere"],
  "Gümüşhane":["Kelkit","Köse","Kürtün","Merkez","Şiran","Torul"],
  "Hakkari":["Çukurca","Derecik","Merkez","Şemdinli","Yüksekova"],
  "Hatay":["Altınözü","Antakya","Arsuz","Belen","Defne","Dörtyol","Erzin","Hassa","İskenderun","Kırıkhan","Kumlu","Payas","Reyhanlı","Samandağ","Yayladağı"],
  "Isparta":["Aksu","Atabey","Eğirdir","Gelendost","Gönen","Keçiborlu","Merkez","Senirkent","Sütçüler","Şarkikaraağaç","Uluborlu","Yalvaç","Yenişarbademli"],
  "Mersin":["Akdeniz","Anamur","Aydıncık","Bozyazı","Çamlıyayla","Erdemli","Gülnar","Mezitli","Mut","Silifke","Tarsus","Toroslar","Yenişehir"],
  "İstanbul":["Adalar","Arnavutköy","Ataşehir","Avcılar","Bağcılar","Bahçelievler","Bakırköy","Başakşehir","Bayrampaşa","Beşiktaş","Beykoz","Beylikdüzü","Beyoğlu","Büyükçekmece","Çatalca","Çekmeköy","Esenler","Esenyurt","Eyüpsultan","Fatih","Gaziosmanpaşa","Güngören","Kadıköy","Kağıthane","Kartal","Küçükçekmece","Maltepe","Pendik","Sancaktepe","Sarıyer","Silivri","Sultanbeyli","Sultangazi","Şile","Şişli","Tuzla","Ümraniye","Üsküdar","Zeytinburnu"],
  "İzmir":["Aliağa","Balçova","Bayındır","Bayraklı","Bergama","Beydağ","Bornova","Buca","Çeşme","Çiğli","Dikili","Foça","Gaziemir","Güzelbahçe","Karabağlar","Karaburun","Karşıyaka","Kemalpaşa","Kınık","Kiraz","Konak","Menderes","Menemen","Narlıdere","Ödemiş","Seferihisar","Selçuk","Tire","Torbalı","Urla"],
  "Kars":["Akyaka","Arpaçay","Digor","Kağızman","Merkez","Sarıkamış","Selim","Susuz"],
  "Kastamonu":["Abana","Ağlı","Araç","Azdavay","Bozkurt","Cide","Çatalzeytin","Daday","Devrekani","Doğanyurt","Hanönü","İhsangazi","İnebolu","Küre","Merkez","Pınarbaşı","Seydiler","Şenpazar","Taşköprü","Tosya"],
  "Kayseri":["Akkışla","Bünyan","Develi","Felahiye","Hacılar","İncesu","Kocasinan","Melikgazi","Özvatan","Pınarbaşı","Sarıoğlan","Sarız","Talas","Tomarza","Yahyalı","Yeşilhisar"],
  "Kırklareli":["Babaeski","Demirköy","Kofçaz","Lüleburgaz","Merkez","Pehlivanköy","Pınarhisar","Vize"],
  "Kırşehir":["Akçakent","Akpınar","Boztepe","Çiçekdağı","Kaman","Merkez","Mucur"],
  "Kocaeli":["Başiskele","Çayırova","Darıca","Derince","Dilovası","Gebze","Gölcük","İzmit","Kandıra","Karamürsel","Kartepe","Körfez"],
  "Konya":["Ahırlı","Akören","Akşehir","Altınekin","Beyşehir","Bozkır","Cihanbeyli","Çeltik","Çumra","Derbent","Derebucak","Doğanhisar","Emirgazi","Ereğli","Güneysınır","Hadim","Halkapınar","Hüyük","Ilgın","Kadınhanı","Karapınar","Karatay","Kulu","Meram","Sarayönü","Selçuklu","Seydişehir","Taşkent","Tuzlukçu","Yalıhüyük","Yunak"],
  "Kütahya":["Altıntaş","Aslanapa","Çavdarhisar","Domaniç","Dumlupınar","Emet","Gediz","Hisarcık","Merkez","Pazarlar","Simav","Şaphane","Tavşanlı"],
  "Malatya":["Akçadağ","Arapgir","Arguvan","Battalgazi","Darende","Doğanşehir","Doğanyol","Hekimhan","Kale","Kuluncak","Pütürge","Yazıhan","Yeşilyurt"],
  "Manisa":["Ahmetli","Akhisar","Alaşehir","Demirci","Gölmarmara","Gördes","Kırkağaç","Köprübaşı","Kula","Merkez","Salihli","Sarıgöl","Saruhanlı","Selendi","Soma","Turgutlu","Yunusemre"],
  "Kahramanmaraş":["Afşin","Andırın","Çağlayancerit","Dulkadiroğlu","Ekinözü","Elbistan","Göksun","Merkez","Nurhak","Onikişubat","Pazarcık","Türkoğlu"],
  "Mardin":["Artuklu","Dargeçit","Derik","Kızıltepe","Mazıdağı","Merkez","Midyat","Nusaybin","Ömerli","Savur","Yeşilli"],
  "Muğla":["Bodrum","Dalaman","Datça","Fethiye","Kavaklıdere","Köyceğiz","Marmaris","Menteşe","Milas","Ortaca","Seydikemer","Ula","Yatağan"],
  "Muş":["Bulanık","Hasköy","Korkut","Malazgirt","Merkez","Varto"],
  "Nevşehir":["Acıgöl","Avanos","Derinkuyu","Gülşehir","Hacıbektaş","Kozaklı","Merkez","Ürgüp"],
  "Niğde":["Altunhisar","Bor","Çamardı","Çiftlik","Merkez","Ulukışla"],
  "Ordu":["Akkuş","Altınordu","Aybastı","Çamaş","Çatalpınar","Çaybaşı","Fatsa","Gölköy","Gülyalı","Gürgentepe","İkizce","Kabadüz","Kabataş","Korgan","Kumru","Mesudiye","Perşembe","Ulubey","Ünye"],
  "Rize":["Ardeşen","Çamlıhemşin","Çayeli","Derepazarı","Fındıklı","Güneysu","Hemşin","İkizdere","İyidere","Kalkandere","Merkez","Pazar"],
  "Sakarya":["Adapazarı","Akyazı","Arifiye","Erenler","Ferizli","Geyve","Hendek","Karapürçek","Karasu","Kaynarca","Kocaali","Mithatpaşa","Pamukova","Sapanca","Serdivan","Söğütlü","Taraklı"],
  "Samsun":["Alaçam","Asarcık","Atakum","Ayvacık","Bafra","Canik","Çarşamba","Havza","İlkadım","Kavak","Ladik","Ondokuzmayıs","Salıpazarı","Tekkeköy","Terme","Vezirköprü","Yakakent"],
  "Siirt":["Baykan","Eruh","Kurtalan","Merkez","Pervari","Şirvan","Tillo"],
  "Sinop":["Ayancık","Boyabat","Dikmen","Durağan","Erfelek","Gerze","Merkez","Saraydüzü","Türkeli"],
  "Sivas":["Akıncılar","Altınyayla","Divriği","Doğanşar","Gemerek","Gölova","Görün","Hafik","İmranlı","Kangal","Koyulhisar","Merkez","Suşehri","Şarkışla","Ulaş","Yıldızeli","Zara"],
  "Tekirdağ":["Çerkezköy","Çorlu","Ergene","Hayrabolu","Kapaklı","Malkara","Marmara Ereğlisi","Muratlı","Saray","Süleymanpaşa","Şarköy"],
  "Tokat":["Almus","Artova","Başçiftlik","Erbaa","Merkez","Niksar","Pazar","Reşadiye","Sulusaray","Turhal","Yeşilyurt","Zile"],
  "Trabzon":["Akçaabat","Araklı","Arsin","Beşikdüzü","Çarşıbaşı","Çaykara","Dernekpazarı","Düzköy","Hayrat","Köprübaşı","Maçka","Merkez","Of","Sürmene","Şalpazarı","Tonya","Vakfıkebir","Yomra"],
  "Tunceli":["Çemişgezek","Hozat","Mazgirt","Merkez","Nazimiye","Ovacık","Pertek","Pülümür"],
  "Şanlıurfa":["Akçakale","Birecik","Bozova","Ceylanpınar","Eyyübiye","Halfeti","Haliliye","Harran","Hilvan","Karaköprü","Merkez","Siverek","Suruç","Viranşehir"],
  "Uşak":["Banaz","Eşme","Karahallı","Merkez","Sivaslı","Ulubey"],
  "Van":["Bahçesaray","Başkale","Çaldıran","Çatak","Edremit","Erciş","Gevaş","Gürpınar","İpekyolu","Merkez","Muradiye","Özalp","Saray","Tuşba"],
  "Yozgat":["Akdağmadeni","Aydıncık","Boğazlıyan","Çandır","Çayıralan","Çekerek","Kadışehri","Merkez","Saraykent","Sarıkaya","Şefaatli","Sorgun","Yenifakılı","Yerköy"],
  "Zonguldak":["Alaplı","Çaycuma","Devrek","Ereğli","Gökçebey","Kilimli","Kozlu","Merkez"],
  "Aksaray":["Ağaçören","Eskil","Gülağaç","Güzelyurt","Merkez","Ortaköy","Sarıyahşi","Sultanhanı"],
  "Bayburt":["Aydıntepe","Demirözü","Merkez"],
  "Karaman":["Ayrancı","Başyayla","Ermenek","Kazımkarabekir","Merkez","Sarıveliler"],
  "Kırıkkale":["Bahşılı","Balışeyh","Çelebi","Delice","Karakeçili","Keskin","Merkez","Sulakyurt","Yahşihan"],
  "Batman":["Beşiri","Gercüş","Hasankeyf","Kozluk","Merkez","Sason"],
  "Şırnak":["Beytüşşebap","Cizre","Güçlükonak","İdil","Merkez","Silopi","Uludere"],
  "Bartın":["Amasra","Kurucaşile","Merkez","Ulus"],
  "Ardahan":["Çıldır","Damal","Göle","Hanak","Merkez","Posof"],
  "Iğdır":["Aralık","Karakoyunlu","Merkez","Tuzluca"],
  "Yalova":["Altınova","Armutlu","Çınarcık","Çiftlikköy","Merkez","Termal"],
  "Karabük":["Eflani","Eskipazar","Merkez","Ovacık","Safranbolu","Yenice"],
  "Kilis":["Elbeyli","Merkez","Musabeyli","Polateli"],
  "Osmaniye":["Bahçe","Düziçi","Hasanbeyli","Kadirli","Merkez","Sumbas","Toprakkale"],
  "Düzce":["Akçakoca","Cumayeri","Çilimli","Gölyaka","Gümüşova","Kaynaşlı","Merkez","Yığılca"],
};

const ADMIN_PASSWORD = 'Can3622808';
const F = "'Ubuntu', sans-serif";

function getIlceler(il) { return ILCELER[il] || ['Merkez']; }
function norm(s = '') {
  return s.toLowerCase()
    .replace(/ı/g,'i').replace(/ğ/g,'g').replace(/ü/g,'u')
    .replace(/ş/g,'s').replace(/ö/g,'o').replace(/ç/g,'c')
    .replace(/İ/g,'i').replace(/Ğ/g,'g').replace(/Ü/g,'u')
    .replace(/Ş/g,'s').replace(/Ö/g,'o').replace(/Ç/g,'c');
}

const C = {
  bg:'#f2f3f5', card:'#fff', hero:'#eaecf0', muted:'#f7f8fa',
  border:'#dde0e8', borderH:'#9aa0b8',
  text:'#181c2e', sub:'#5a5f78', faint:'#9298b0',
  acc:'#3d5af1', accDk:'#2a44d6', accLt:'#eef0fd', accBadge:'#dde3fc',
  plaka:'#6b7280', activeCard:'#e8eaed', activeBorder:'#9aa0b8',
  ok:'#1aab6d', err:'#e5404a',
  sh:'0 1px 4px rgba(30,40,90,.07),0 2px 10px rgba(30,40,90,.05)',
  shM:'0 4px 20px rgba(30,40,90,.11)',
  shL:'0 8px 36px rgba(30,40,90,.15)',
};

// ─── SUPABASE FONKSİYONLARI ───────────────────────────────────────────────────
async function dbGetRefs() {
  const { data, error } = await supabase
    .from('referanslar')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) { console.error(error); return []; }
  return data;
}

async function dbAddRef(obj) {
  const { data, error } = await supabase
    .from('referanslar')
    .insert([{ ad: obj.ad, soyad: obj.soyad, aciklama: obj.aciklama, il: obj.il, ilce: obj.ilce }])
    .select()
    .single();
  if (error) { console.error(error); return null; }
  return data;
}

async function dbDelRef(id) {
  const { error } = await supabase.from('referanslar').delete().eq('id', id);
  if (error) console.error(error);
}

async function dbGetAyar(key) {
  const { data } = await supabase.from('ayarlar').select('value').eq('key', key).single();
  return data?.value || null;
}

async function dbSetAyar(key, value) {
  const { error } = await supabase.from('ayarlar').upsert({ key, value });
  if (error) console.error(error);
}

// ─── BİLEŞENLER ──────────────────────────────────────────────────────────────
function AutoComplete({ label, value, onChange, suggestions, placeholder, disabled }) {
  const [q, setQ] = useState(value || '');
  const [open, setOpen] = useState(false);
  useEffect(() => setQ(value || ''), [value]);
  const list = q.length > 0 ? suggestions.filter(s => norm(s).startsWith(norm(q))) : [];
  const pick = s => { setQ(s); onChange(s); setOpen(false); };
  return (
    <div style={{ flex: 1, minWidth: 180, position: 'relative' }}>
      <label style={{ display: 'block', fontSize: '0.71rem', fontWeight: 600, color: C.faint, letterSpacing: '0.09em', textTransform: 'uppercase', marginBottom: 6, fontFamily: F }}>{label}</label>
      <input value={q} disabled={disabled} placeholder={placeholder}
        onChange={e => { setQ(e.target.value); onChange(''); setOpen(true); }}
        onFocus={e => { setOpen(true); if (!disabled) { e.target.style.borderColor = C.acc; e.target.style.boxShadow = `0 0 0 3px ${C.accLt}`; } }}
        onBlur={e => { e.target.style.borderColor = C.border; e.target.style.boxShadow = 'none'; setTimeout(() => setOpen(false), 160); }}
        style={{ width: '100%', background: disabled ? C.muted : C.card, border: `1.5px solid ${C.border}`, color: disabled ? C.faint : C.text, padding: '10px 13px', borderRadius: 8, fontFamily: F, fontSize: '0.93rem', outline: 'none', cursor: disabled ? 'not-allowed' : 'text' }}
      />
      {open && list.length > 0 && (
        <div style={{ position: 'absolute', top: 'calc(100% + 4px)', left: 0, right: 0, zIndex: 999, background: C.card, border: `1.5px solid ${C.border}`, borderRadius: 8, maxHeight: 200, overflowY: 'auto', boxShadow: C.shL }}>
          {list.map(s => (
            <div key={s} onMouseDown={() => pick(s)}
              style={{ padding: '9px 14px', cursor: 'pointer', fontSize: '0.88rem', color: C.text, borderBottom: `1px solid ${C.border}`, fontFamily: F }}
              onMouseEnter={e => e.currentTarget.style.background = C.accLt}
              onMouseLeave={e => e.currentTarget.style.background = ''}>{s}</div>
          ))}
        </div>
      )}
    </div>
  );
}

function Slider({ images }) {
  const [idx, setIdx] = useState(0);
  const t = useRef();
  useEffect(() => {
    if (images.length < 2) return;
    t.current = setInterval(() => setIdx(i => (i + 1) % images.length), 4500);
    return () => clearInterval(t.current);
  }, [images.length]);
  const go = d => { clearInterval(t.current); setIdx(i => (i + d + images.length) % images.length); t.current = setInterval(() => setIdx(i => (i + 1) % images.length), 4500); };
  if (!images.length) return (
    <div style={{ width: '100%', height: 300, borderRadius: 16, background: 'linear-gradient(135deg,#dfe2ec,#cdd2e0)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12 }}>
      <div style={{ fontSize: '2.8rem', opacity: .35 }}>🖼</div>
      <div style={{ fontSize: '0.84rem', color: C.faint, fontFamily: F }}>Admin panelinden slider görseli ekleyebilirsiniz</div>
    </div>
  );
  return (
    <div style={{ position: 'relative', borderRadius: 16, overflow: 'hidden', height: 340, background: '#dde0ea', boxShadow: C.shM }}>
      {images.map((s, i) => <img key={i} src={s} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: i === idx ? 1 : 0, transition: 'opacity .85s ease' }} />)}
      {images.length > 1 && <>
        <button onClick={() => go(-1)} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', background: 'rgba(255,255,255,.88)', border: 'none', color: C.text, fontSize: '1.3rem', width: 40, height: 40, borderRadius: '50%', cursor: 'pointer', zIndex: 5 }}>‹</button>
        <button onClick={() => go(1)} style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', background: 'rgba(255,255,255,.88)', border: 'none', color: C.text, fontSize: '1.3rem', width: 40, height: 40, borderRadius: '50%', cursor: 'pointer', zIndex: 5 }}>›</button>
        <div style={{ position: 'absolute', bottom: 14, left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: 6, zIndex: 5 }}>
          {images.map((_, i) => <div key={i} onClick={() => setIdx(i)} style={{ width: i === idx ? 22 : 8, height: 8, borderRadius: 999, background: i === idx ? C.acc : 'rgba(255,255,255,.65)', cursor: 'pointer', transition: 'all .3s' }} />)}
        </div>
      </>}
    </div>
  );
}

function LoginModal({ onSuccess, onClose }) {
  const [pw, setPw] = useState('');
  const [err, setErr] = useState(false);
  const [shake, setShake] = useState(false);
  const try_ = () => {
    if (pw === ADMIN_PASSWORD) { onSuccess(); }
    else { setErr(true); setShake(true); setTimeout(() => setShake(false), 500); setTimeout(() => setErr(false), 2500); setPw(''); }
  };
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 9000, background: 'rgba(20,24,50,.45)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <style>{`@keyframes slideUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}@keyframes shake{0%,100%{transform:translateX(0)}20%,60%{transform:translateX(-8px)}40%,80%{transform:translateX(8px)}}`}</style>
      <div style={{ background: C.card, borderRadius: 18, padding: '44px 38px 34px', width: '100%', maxWidth: 380, boxShadow: C.shL, border: `1.5px solid ${C.border}`, animation: shake ? 'shake .4s ease' : 'slideUp .25s ease' }}>
        <div style={{ textAlign: 'center', marginBottom: 30 }}>
          <div style={{ width: 54, height: 54, borderRadius: '50%', background: C.accLt, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', fontSize: '1.6rem' }}>🔐</div>
          <div style={{ fontFamily: F, fontSize: '1.25rem', fontWeight: 700, color: C.text, marginBottom: 7 }}>Admin Girişi</div>
          <div style={{ fontFamily: F, fontSize: '0.84rem', color: C.faint }}>Yönetim paneline erişmek için şifrenizi girin</div>
        </div>
        <input type="password" value={pw} autoFocus onChange={e => setPw(e.target.value)} onKeyDown={e => e.key === 'Enter' && try_()}
          placeholder="••••••••••"
          style={{ width: '100%', background: err ? '#fff5f5' : C.muted, border: `1.5px solid ${err ? C.err : C.border}`, color: C.text, padding: '13px 14px', borderRadius: 10, fontFamily: F, fontSize: '1.05rem', outline: 'none', marginBottom: 8, textAlign: 'center', letterSpacing: '0.18em' }}
        />
        {err && <div style={{ textAlign: 'center', fontSize: '0.8rem', color: C.err, marginBottom: 10, fontFamily: F }}>⚠ Hatalı şifre, tekrar deneyin.</div>}
        <div style={{ display: 'flex', gap: 10, marginTop: err ? 4 : 16 }}>
          <button onClick={onClose} style={{ flex: 1, background: 'none', border: `1.5px solid ${C.border}`, color: C.sub, padding: '11px', borderRadius: 9, cursor: 'pointer', fontFamily: F, fontSize: '0.88rem' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = C.borderH; e.currentTarget.style.color = C.text; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.color = C.sub; }}>İptal</button>
          <button onClick={try_} style={{ flex: 2, background: C.acc, border: 'none', color: '#fff', padding: '11px', borderRadius: 9, cursor: 'pointer', fontFamily: F, fontSize: '0.92rem', fontWeight: 600 }}
            onMouseEnter={e => e.currentTarget.style.background = C.accDk}
            onMouseLeave={e => e.currentTarget.style.background = C.acc}>Giriş Yap →</button>
        </div>
      </div>
    </div>
  );
}

function Analytics({ refs }) {
  if (!refs.length) return <div style={{ textAlign: 'center', padding: '60px 20px', color: C.faint, fontFamily: F }}>Henüz veri yok.</div>;
  const total = refs.length;
  const illerUniq = [...new Set(refs.map(r => r.il))].length;
  const ilcelerUniq = [...new Set(refs.filter(r => r.ilce).map(r => r.ilce))].length;
  const withIlce = refs.filter(r => r.ilce).length;
  const ilCount = {};
  refs.forEach(r => { ilCount[r.il] = (ilCount[r.il] || 0) + 1; });
  const topIller = Object.entries(ilCount).sort((a, b) => b[1] - a[1]).slice(0, 10);
  const maxIl = topIller[0]?.[1] || 1;
  const ilceCount = {};
  refs.forEach(r => { if (r.ilce) { const k = `${r.il} / ${r.ilce}`; ilceCount[k] = (ilceCount[k] || 0) + 1; } });
  const topIlceler = Object.entries(ilceCount).sort((a, b) => b[1] - a[1]).slice(0, 10);
  const maxIlce = topIlceler[0]?.[1] || 1;
  const now = new Date();
  const monthly = {};
  for (let i = 11; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    monthly[`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`] = 0;
  }
  refs.forEach(r => {
    if (r.created_at) {
      const d = new Date(r.created_at);
      const k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      if (k in monthly) monthly[k]++;
    }
  });
  const months = Object.entries(monthly);
  const maxM = Math.max(...months.map(([, v]) => v), 1);
  const ml = { '01': 'Oca', '02': 'Şub', '03': 'Mar', '04': 'Nis', '05': 'May', '06': 'Haz', '07': 'Tem', '08': 'Ağu', '09': 'Eyl', '10': 'Eki', '11': 'Kas', '12': 'Ara' };
  const SC = ({ icon, label, value, sub }) => (
    <div style={{ background: C.card, border: `1.5px solid ${C.border}`, borderRadius: 12, padding: '20px 22px', boxShadow: C.sh, flex: '1 1 140px' }}>
      <div style={{ fontSize: '1.6rem', marginBottom: 8 }}>{icon}</div>
      <div style={{ fontSize: '1.8rem', fontWeight: 700, color: C.text, fontFamily: F, lineHeight: 1 }}>{value}</div>
      <div style={{ fontSize: '0.78rem', color: C.faint, fontFamily: F, marginTop: 4, fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase' }}>{label}</div>
      {sub && <div style={{ fontSize: '0.74rem', color: C.sub, fontFamily: F, marginTop: 3 }}>{sub}</div>}
    </div>
  );
  return (
    <div>
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 28 }}>
        <SC icon="📦" label="Toplam Referans" value={total} />
        <SC icon="🗺️" label="Farklı İl" value={illerUniq} sub={`${total} referanstan`} />
        <SC icon="📍" label="Farklı İlçe" value={ilcelerUniq} sub={`${withIlce} ilçe bilgili`} />
        <SC icon="📊" label="İl Başına Ort." value={(total / Math.max(illerUniq, 1)).toFixed(1)} sub="referans" />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 24 }}>
        <div style={{ background: C.card, border: `1.5px solid ${C.border}`, borderRadius: 12, padding: '22px 24px', boxShadow: C.sh }}>
          <div style={{ fontFamily: F, fontSize: '0.88rem', fontWeight: 700, color: C.sub, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 18 }}>🏆 En Çok — İller</div>
          {topIller.map(([il, cnt], i) => (
            <div key={il} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 9 }}>
              <span style={{ fontSize: '0.72rem', fontWeight: 700, color: i < 3 ? C.acc : C.faint, fontFamily: F, width: 18, textAlign: 'right' }}>#{i + 1}</span>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
                  <span style={{ fontSize: '0.84rem', fontWeight: 500, color: C.text, fontFamily: F }}>{il}</span>
                  <span style={{ fontSize: '0.82rem', fontWeight: 700, color: C.acc, fontFamily: F }}>{cnt}</span>
                </div>
                <div style={{ height: 6, background: C.bg, borderRadius: 99, overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${(cnt / maxIl) * 100}%`, background: i === 0 ? '#3d5af1' : i === 1 ? '#6b7ef5' : i === 2 ? '#98a6f8' : '#c5cbfb', borderRadius: 99 }} />
                </div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ background: C.card, border: `1.5px solid ${C.border}`, borderRadius: 12, padding: '22px 24px', boxShadow: C.sh }}>
          <div style={{ fontFamily: F, fontSize: '0.88rem', fontWeight: 700, color: C.sub, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 18 }}>🏆 En Çok — İlçeler</div>
          {topIlceler.length === 0
            ? <div style={{ color: C.faint, fontSize: '0.84rem', fontFamily: F, textAlign: 'center', padding: '20px 0' }}>İlçe bilgisi olan referans yok.</div>
            : topIlceler.map(([ilce, cnt], i) => (
              <div key={ilce} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 9 }}>
                <span style={{ fontSize: '0.72rem', fontWeight: 700, color: i < 3 ? C.ok : C.faint, fontFamily: F, width: 18, textAlign: 'right' }}>#{i + 1}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
                    <span style={{ fontSize: '0.82rem', fontWeight: 500, color: C.text, fontFamily: F }}>{ilce}</span>
                    <span style={{ fontSize: '0.82rem', fontWeight: 700, color: C.ok, fontFamily: F }}>{cnt}</span>
                  </div>
                  <div style={{ height: 6, background: C.bg, borderRadius: 99, overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${(cnt / maxIlce) * 100}%`, background: i === 0 ? '#1aab6d' : i === 1 ? '#22c47e' : '#4dd49a', borderRadius: 99 }} />
                  </div>
                </div>
              </div>
            ))
          }
        </div>
      </div>
      <div style={{ background: C.card, border: `1.5px solid ${C.border}`, borderRadius: 12, padding: '22px 24px', boxShadow: C.sh, marginBottom: 20 }}>
        <div style={{ fontFamily: F, fontSize: '0.88rem', fontWeight: 700, color: C.sub, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 20 }}>📅 Aylık Dağılım (Son 12 Ay)</div>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 100 }}>
          {months.map(([k, v]) => {
            const [, m] = k.split('-');
            const pct = (v / maxM) * 100;
            return (
              <div key={k} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                <div style={{ fontSize: '0.65rem', fontWeight: 700, color: v > 0 ? C.acc : C.faint, fontFamily: F }}>{v || ''}</div>
                <div style={{ width: '100%', background: C.bg, borderRadius: '4px 4px 0 0', height: 72, display: 'flex', alignItems: 'flex-end', overflow: 'hidden' }}>
                  <div style={{ width: '100%', height: `${Math.max(pct, v > 0 ? 8 : 0)}%`, background: C.acc, borderRadius: '3px 3px 0 0', opacity: v > 0 ? 1 : 0.15 }} />
                </div>
                <div style={{ fontSize: '0.62rem', color: C.faint, fontFamily: F }}>{ml[m]}</div>
              </div>
            );
          })}
        </div>
      </div>
      <div style={{ background: C.card, border: `1.5px solid ${C.border}`, borderRadius: 12, padding: '22px 24px', boxShadow: C.sh }}>
        <div style={{ fontFamily: F, fontSize: '0.88rem', fontWeight: 700, color: C.sub, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 16 }}>🌍 Coğrafi Kapsam</div>
        <div style={{ marginBottom: 8, display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ fontSize: '0.84rem', color: C.text, fontFamily: F }}>81 ilin kaçında referansınız var</span>
          <span style={{ fontSize: '0.84rem', fontWeight: 700, color: C.acc, fontFamily: F }}>{illerUniq} / 81</span>
        </div>
        <div style={{ height: 10, background: C.bg, borderRadius: 99, overflow: 'hidden', marginBottom: 6 }}>
          <div style={{ height: '100%', width: `${(illerUniq / 81) * 100}%`, background: `linear-gradient(90deg,${C.acc},${C.ok})`, borderRadius: 99 }} />
        </div>
        <div style={{ fontSize: '0.74rem', color: C.faint, fontFamily: F }}>Türkiye'nin %{Math.round((illerUniq / 81) * 100)}'ini kapsıyor</div>
        <div style={{ marginTop: 18, borderTop: `1px solid ${C.border}`, paddingTop: 16, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {Object.entries(ilCount).sort((a, b) => b[1] - a[1]).map(([il, cnt]) => {
            const bg = cnt >= 5 ? '#3d5af1' : cnt >= 3 ? '#6b7ef5' : cnt >= 2 ? '#98a6f8' : '#dde3fc';
            const tc = cnt >= 3 ? '#fff' : C.acc;
            return <div key={il} style={{ background: bg, color: tc, padding: '4px 10px', borderRadius: 99, fontSize: '0.74rem', fontFamily: F, fontWeight: 600 }}>{il} {cnt}</div>;
          })}
        </div>
      </div>
    </div>
  );
}

// ─── ANA UYGULAMA ─────────────────────────────────────────────────────────────
export default function App() {
  const [loading, setLoading] = useState(true);
  const [refs, setRefs] = useState([]);
  const [logo, setLogo] = useState(null);
  const [sliderImgs, setSliderImgs] = useState([]);
  const [filterIl, setFilterIl] = useState(null);
  const [filterIlce, setFilterIlce] = useState(null);
  const [showLogin, setShowLogin] = useState(false);
  const [adminAuth, setAdminAuth] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [tab, setTab] = useState('add');
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState(null);
  const [fAd, setFAd] = useState('');
  const [fSoyad, setFSoyad] = useState('');
  const [fDesc, setFDesc] = useState('');
  const [fIl, setFIl] = useState('');
  const [fIlce, setFIlce] = useState('');
  const refsRef = useRef(null);

  useEffect(() => {
    (async () => {
      setLoading(true);
      const [refsData, logoData, sliderData] = await Promise.all([
        dbGetRefs(),
        dbGetAyar('logo'),
        dbGetAyar('slider'),
      ]);
      setRefs(refsData);
      if (logoData) setLogo(logoData);
      if (sliderData) {
        try { setSliderImgs(JSON.parse(sliderData)); } catch {}
      }
      setLoading(false);
    })();
  }, []);

  const toast = (t, ok = true) => { setMsg({ t, ok }); setTimeout(() => setMsg(null), 3500); };

  const selIl = il => {
    if (filterIl === il) { setFilterIl(null); setFilterIlce(null); }
    else { setFilterIl(il); setFilterIlce(null); setTimeout(() => refsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60); }
  };
  const selIlce = ilce => {
    setFilterIlce(p => p === ilce ? null : ilce);
    setTimeout(() => refsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
  };

  const visible = filterIl
    ? refs.filter(r => r.il === filterIl && (!filterIlce || r.ilce === filterIlce))
    : refs;

  const ilcelerInIl = filterIl
    ? [...new Set(refs.filter(r => r.il === filterIl && r.ilce).map(r => r.ilce))].sort()
    : [];

  const cntByIl = {};
  refs.forEach(r => { cntByIl[r.il] = (cntByIl[r.il] || 0) + 1; });

  const addRef = async () => {
    if (!fAd.trim() || !fSoyad.trim()) return toast('Ad ve soyad zorunludur.', false);
    if (!fIl.trim()) return toast('Lütfen il seçin.', false);
    setSaving(true);
    const result = await dbAddRef({ ad: fAd.trim(), soyad: fSoyad.trim(), aciklama: fDesc.trim(), il: fIl, ilce: fIlce });
    if (result) {
      setRefs(p => [result, ...p]);
      setFAd(''); setFSoyad(''); setFDesc(''); setFIl(''); setFIlce('');
      toast('✓ Referans kaydedildi.');
    } else {
      toast('Kayıt sırasında hata oluştu.', false);
    }
    setSaving(false);
  };

  const delRef = async r => {
    if (!window.confirm(`${r.ad} ${r.soyad} silinsin mi?`)) return;
    await dbDelRef(r.id);
    setRefs(p => p.filter(x => x.id !== r.id));
    toast('Referans silindi.');
  };

  const upLogo = async e => {
    const f = e.target.files[0]; if (!f) return; setSaving(true);
    const rd = new FileReader();
    rd.onload = async ev => {
      await dbSetAyar('logo', ev.target.result);
      setLogo(ev.target.result); setSaving(false); toast('Logo güncellendi.');
    };
    rd.readAsDataURL(f);
  };

  const upSlider = async e => {
    const files = Array.from(e.target.files); setSaving(true);
    let n = [...sliderImgs];
    for (const f of files) await new Promise(res => { const rd = new FileReader(); rd.onload = ev => { n.push(ev.target.result); res(); }; rd.readAsDataURL(f); });
    await dbSetAyar('slider', JSON.stringify(n));
    setSliderImgs(n); setSaving(false); toast('Slider güncellendi.');
  };

  const rmSlide = async i => {
    const n = sliderImgs.filter((_, j) => j !== i);
    await dbSetAyar('slider', JSON.stringify(n));
    setSliderImgs(n);
  };

  if (loading) return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh', background: C.bg, gap: 16, fontFamily: F }}>
      <div style={{ width: 38, height: 38, border: `3px solid ${C.border}`, borderTopColor: C.acc, borderRadius: '50%', animation: 'spin .75s linear infinite' }} />
      <style>{`@keyframes spin{to{transform:rotate(360deg)}} @import url('https://fonts.googleapis.com/css2?family=Ubuntu:wght@300;400;500;700&display=swap');`}</style>
      <div style={{ fontSize: '0.8rem', color: C.faint, letterSpacing: '0.1em' }}>VERİLER YÜKLENİYOR...</div>
    </div>
  );

  const IS = { width: '100%', background: C.card, border: `1.5px solid ${C.border}`, color: C.text, padding: '10px 13px', borderRadius: 8, fontFamily: F, fontSize: '0.93rem', outline: 'none' };
  const LS = { display: 'block', fontSize: '0.71rem', fontWeight: 600, color: C.faint, letterSpacing: '0.09em', textTransform: 'uppercase', marginBottom: 6, fontFamily: F };
  const fi = e => { e.target.style.borderColor = C.acc; e.target.style.boxShadow = `0 0 0 3px ${C.accLt}`; };
  const bi = e => { e.target.style.borderColor = C.border; e.target.style.boxShadow = 'none'; };

  return (
    <div style={{ fontFamily: F, background: C.bg, color: C.text, minHeight: '100vh' }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Ubuntu:wght@300;400;500;700&display=swap');`}</style>

      {showLogin && <LoginModal onSuccess={() => { setShowLogin(false); setAdminAuth(true); setAdminOpen(true); }} onClose={() => setShowLogin(false)} />}

      {msg && (
        <div style={{ position: 'fixed', top: 20, right: 20, zIndex: 9999, background: C.card, border: `1.5px solid ${msg.ok ? C.ok : C.err}`, color: msg.ok ? C.ok : C.err, padding: '11px 22px', borderRadius: 10, fontSize: '0.86rem', fontWeight: 600, boxShadow: C.shM, fontFamily: F }}>
          {msg.t}
        </div>
      )}

      {/* HERO */}
      <div style={{ background: C.hero, borderBottom: `1px solid ${C.border}` }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '34px 32px 22px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {logo
            ? <img src={logo} alt="Logo" style={{ maxHeight: 84, maxWidth: 320, objectFit: 'contain' }} />
            : <div style={{ fontFamily: F, fontSize: '2rem', fontWeight: 700, color: C.text }}>Referans<span style={{ color: C.acc }}>larımız</span></div>
          }
        </div>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 32px 36px' }}>
          <Slider images={sliderImgs} />
        </div>
      </div>

      {/* 81 İL */}
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '52px 24px 32px' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 6 }}>
          <h2 style={{ fontFamily: F, fontSize: '1.4rem', fontWeight: 700, color: C.text, margin: 0 }}>İllere Göre Referanslar</h2>
          <span style={{ fontSize: '0.78rem', color: C.faint }}>— bir ile tıklayın</span>
        </div>
        <div style={{ width: 44, height: 3, background: C.acc, borderRadius: 2, marginBottom: 28 }} />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: 7 }}>
          {ILLER.map(il => {
            const cnt = cntByIl[il.ad] || 0;
            const isActive = filterIl === il.ad;
            return (
              <div key={il.no} onClick={() => selIl(il.ad)} style={{
                background: isActive ? C.activeCard : C.card,
                border: `1.5px solid ${isActive ? C.activeBorder : C.border}`,
                borderRadius: 10, padding: '12px 7px 11px', cursor: 'pointer', textAlign: 'center',
                transition: 'all .17s', boxShadow: isActive ? '0 2px 10px rgba(100,110,130,.18)' : C.sh, userSelect: 'none',
              }}
                onMouseEnter={e => { if (!isActive) { e.currentTarget.style.borderColor = C.borderH; e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = C.shM; e.currentTarget.style.background = '#f0f1f4'; } }}
                onMouseLeave={e => { if (!isActive) { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = C.sh; e.currentTarget.style.background = C.card; } }}>
                <div style={{ fontSize: '1.15rem', fontWeight: 700, color: C.plaka, marginBottom: 5, fontFamily: F, lineHeight: 1 }}>{il.no}</div>
                <div style={{ fontSize: '0.79rem', fontWeight: 500, color: isActive ? '#1a1a2e' : C.text, fontFamily: F, lineHeight: 1.25 }}>{il.ad}</div>
                {adminAuth && cnt > 0 && (
                  <div style={{ marginTop: 6, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: isActive ? 'rgba(100,110,130,.15)' : C.accBadge, color: isActive ? C.sub : C.acc, borderRadius: 99, fontSize: '0.61rem', fontWeight: 700, padding: '2px 8px', fontFamily: F }}>{cnt}</div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* REFERANSLAR */}
      <div ref={refsRef} style={{ maxWidth: 1280, margin: '0 auto', padding: '16px 24px 80px', scrollMarginTop: 24 }}>
        <div style={{ marginBottom: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, marginBottom: 8 }}>
            <div>
              <h2 style={{ fontFamily: F, fontSize: '1.4rem', fontWeight: 700, color: C.text, margin: 0 }}>
                {filterIl ? (filterIlce ? `${filterIl} / ${filterIlce} Referansları` : `${filterIl} — Tüm Referanslar`) : 'Tüm Referanslarımız'}
              </h2>
              <div style={{ width: 44, height: 3, background: C.acc, borderRadius: 2, marginTop: 8 }} />
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
              <span style={{ fontSize: '0.79rem', color: C.faint, background: C.card, border: `1px solid ${C.border}`, borderRadius: 99, padding: '4px 13px', fontFamily: F }}>{visible.length} referans</span>
              {filterIlce && <button onClick={() => setFilterIlce(null)} style={{ background: 'none', border: `1.5px solid ${C.border}`, color: C.sub, padding: '4px 13px', borderRadius: 8, cursor: 'pointer', fontFamily: F, fontSize: '0.79rem' }}>İlçe × Kaldır</button>}
              {filterIl && <button onClick={() => { setFilterIl(null); setFilterIlce(null); }} style={{ background: 'none', border: `1.5px solid ${C.border}`, color: C.sub, padding: '4px 13px', borderRadius: 8, cursor: 'pointer', fontFamily: F, fontSize: '0.79rem' }}>Tümünü Göster ×</button>}
            </div>
          </div>
          {filterIl && ilcelerInIl.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 14, padding: '14px 16px', background: C.card, borderRadius: 10, border: `1px solid ${C.border}` }}>
              <span style={{ fontSize: '0.74rem', color: C.faint, fontFamily: F, alignSelf: 'center', marginRight: 6, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase' }}>İlçe:</span>
              {ilcelerInIl.map(ilce => {
                const sel = filterIlce === ilce;
                const cnt = refs.filter(r => r.il === filterIl && r.ilce === ilce).length;
                return (
                  <button key={ilce} onClick={() => selIlce(ilce)} style={{ background: sel ? C.acc : C.muted, border: `1.5px solid ${sel ? C.acc : C.border}`, color: sel ? '#fff' : C.sub, padding: '5px 13px', borderRadius: 99, cursor: 'pointer', fontFamily: F, fontSize: '0.8rem', fontWeight: sel ? 600 : 400, display: 'flex', alignItems: 'center', gap: 5 }}>
                    {ilce} <span style={{ background: sel ? 'rgba(255,255,255,.25)' : C.accBadge, color: sel ? '#fff' : C.acc, borderRadius: 99, fontSize: '0.68rem', padding: '1px 6px', fontWeight: 700 }}>{cnt}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
        {visible.length === 0
          ? <div style={{ textAlign: 'center', padding: '80px 20px', background: C.card, borderRadius: 14, border: `1.5px dashed ${C.border}`, color: C.faint, fontSize: '0.92rem', fontFamily: F }}>
            {filterIl ? (filterIlce ? `${filterIl} / ${filterIlce} için referans bulunamadı.` : `${filterIl} iline ait referans bulunamadı.`) : 'Henüz referans eklenmedi.'}
          </div>
          : <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 14 }}>
            {visible.map(r => (
              <div key={r.id} style={{ background: C.card, border: `1.5px solid ${C.border}`, borderRadius: 12, padding: '20px 22px', boxShadow: C.sh, transition: 'all .18s' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = '#b8c2f0'; e.currentTarget.style.boxShadow = C.shM; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.boxShadow = C.sh; e.currentTarget.style.transform = ''; }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: r.aciklama ? 12 : 0 }}>
                  <div style={{ width: 42, height: 42, borderRadius: '50%', background: C.accLt, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: C.acc, fontSize: '0.95rem', flexShrink: 0, fontFamily: F }}>
                    {r.ad[0]}{r.soyad[0]}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '1rem', color: C.text, lineHeight: 1.2, fontFamily: F }}>{r.ad} {r.soyad}</div>
                    <div style={{ fontSize: '0.74rem', color: C.acc, fontWeight: 500, marginTop: 3, fontFamily: F }}>📍 {r.il}{r.ilce ? ` / ${r.ilce}` : ''}</div>
                  </div>
                </div>
                {r.aciklama && <div style={{ fontSize: '0.84rem', color: C.sub, lineHeight: 1.55, paddingTop: 12, borderTop: `1px solid ${C.border}`, fontFamily: F }}>{r.aciklama}</div>}
              </div>
            ))}
          </div>
        }
      </div>

      {/* ADMİN */}
      <div style={{ borderTop: `1px solid ${C.border}`, background: C.card }}>
        <div style={{ maxWidth: 960, margin: '0 auto', padding: '48px 24px 60px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: adminOpen ? 32 : 0 }}>
            <div style={{ width: 4, height: 26, background: C.acc, borderRadius: 2 }} />
            <div style={{ fontFamily: F, fontSize: '0.85rem', fontWeight: 700, color: C.faint, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Yönetim Paneli</div>
            <button onClick={() => adminAuth ? setAdminOpen(o => !o) : setShowLogin(true)}
              style={{ background: adminOpen ? C.acc : 'none', border: `1.5px solid ${adminOpen ? C.acc : C.border}`, color: adminOpen ? '#fff' : C.sub, padding: '7px 20px', borderRadius: 8, cursor: 'pointer', fontFamily: F, fontSize: '0.82rem', fontWeight: 500 }}>
              {adminAuth ? (adminOpen ? 'Kapat' : 'Paneli Aç') : 'Giriş Yap'}
            </button>
            {adminAuth && <button onClick={() => { setAdminAuth(false); setAdminOpen(false); }} style={{ background: 'none', border: `1.5px solid ${C.border}`, color: C.faint, padding: '7px 16px', borderRadius: 8, cursor: 'pointer', fontFamily: F, fontSize: '0.79rem' }}>Çıkış</button>}
            {saving && <span style={{ fontSize: '0.78rem', color: C.acc, fontFamily: F }}>⟳ Kaydediliyor...</span>}
          </div>

          {adminOpen && adminAuth && (
            <div>
              <div style={{ display: 'flex', borderBottom: `2px solid ${C.border}`, marginBottom: 30, flexWrap: 'wrap' }}>
                {[['add', '+ Referans Ekle'], ['list', 'Referans Listesi'], ['analytics', '📊 Raporlar'], ['media', 'Logo & Slider']].map(([k, l]) => (
                  <button key={k} onClick={() => setTab(k)} style={{ background: 'none', border: 'none', borderBottom: `2.5px solid ${tab === k ? C.acc : 'transparent'}`, color: tab === k ? C.acc : C.sub, padding: '10px 20px', cursor: 'pointer', fontFamily: F, fontSize: '0.87rem', fontWeight: tab === k ? 600 : 400, marginBottom: -2 }}>{l}</button>
                ))}
              </div>

              {tab === 'add' && (
                <div style={{ maxWidth: 680 }}>
                  <div style={{ display: 'flex', gap: 14, marginBottom: 16, flexWrap: 'wrap' }}>
                    <div style={{ flex: 1, minWidth: 180 }}><label style={LS}>Ad *</label><input value={fAd} onChange={e => setFAd(e.target.value)} placeholder="Müşteri adı" style={IS} onFocus={fi} onBlur={bi} /></div>
                    <div style={{ flex: 1, minWidth: 180 }}><label style={LS}>Soyad *</label><input value={fSoyad} onChange={e => setFSoyad(e.target.value)} placeholder="Müşteri soyadı" style={IS} onFocus={fi} onBlur={bi} /></div>
                  </div>
                  <div style={{ marginBottom: 16 }}>
                    <label style={LS}>Açıklama (İsteğe Bağlı)</label>
                    <textarea value={fDesc} onChange={e => setFDesc(e.target.value)} placeholder="Açıklama..." rows={3} style={{ ...IS, resize: 'vertical', minHeight: 88 }} onFocus={fi} onBlur={bi} />
                  </div>
                  <div style={{ display: 'flex', gap: 14, marginBottom: 24, flexWrap: 'wrap' }}>
                    <AutoComplete label="İl *" value={fIl} onChange={v => { setFIl(v); setFIlce(''); }} suggestions={ILLER.map(i => i.ad)} placeholder="Harf yazın..." />
                    <AutoComplete label="İlçe" value={fIlce} onChange={setFIlce} suggestions={fIl ? getIlceler(fIl) : []} placeholder={fIl ? 'Harf yazın...' : 'Önce il seçin'} disabled={!fIl} />
                  </div>
                  <button onClick={addRef} disabled={saving} style={{ background: saving ? C.border : C.acc, color: '#fff', border: 'none', padding: '11px 28px', borderRadius: 9, fontFamily: F, fontSize: '0.92rem', fontWeight: 600, cursor: saving ? 'not-allowed' : 'pointer', boxShadow: `0 4px 14px rgba(61,90,241,.25)` }}
                    onMouseEnter={e => { if (!saving) e.currentTarget.style.background = C.accDk; }}
                    onMouseLeave={e => { if (!saving) e.currentTarget.style.background = C.acc; }}>
                    {saving ? 'Kaydediliyor...' : 'Kaydet →'}
                  </button>
                </div>
              )}

              {tab === 'list' && (
                <div>
                  {!refs.length
                    ? <div style={{ textAlign: 'center', color: C.faint, padding: 50, fontFamily: F }}>Henüz referans eklenmedi.</div>
                    : refs.map(r => (
                      <div key={r.id} style={{ background: C.bg, border: `1.5px solid ${C.border}`, borderRadius: 10, padding: '15px 80px 15px 18px', marginBottom: 9, position: 'relative' }}>
                        <button onClick={() => delRef(r)} style={{ position: 'absolute', top: 12, right: 14, background: 'none', border: `1.5px solid ${C.err}`, color: C.err, padding: '4px 13px', borderRadius: 7, cursor: 'pointer', fontFamily: F, fontSize: '0.76rem', fontWeight: 600 }}
                          onMouseEnter={e => { e.currentTarget.style.background = C.err; e.currentTarget.style.color = '#fff'; }}
                          onMouseLeave={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = C.err; }}>Sil</button>
                        <div style={{ fontWeight: 600, fontSize: '0.95rem', color: C.text, marginBottom: 3, fontFamily: F }}>{r.ad} {r.soyad}</div>
                        <div style={{ fontSize: '0.77rem', color: C.acc, fontWeight: 500, marginBottom: r.aciklama ? 3 : 0, fontFamily: F }}>📍 {r.il}{r.ilce ? ` / ${r.ilce}` : ''}</div>
                        {r.aciklama && <div style={{ fontSize: '0.82rem', color: C.sub, fontFamily: F }}>{r.aciklama}</div>}
                      </div>
                    ))
                  }
                </div>
              )}

              {tab === 'analytics' && <Analytics refs={refs} />}

              {tab === 'media' && (
                <div>
                  <div style={{ marginBottom: 40 }}>
                    <h3 style={{ fontFamily: F, fontSize: '0.86rem', fontWeight: 700, color: C.faint, letterSpacing: '0.08em', textTransform: 'uppercase', margin: '0 0 14px' }}>Logo</h3>
                    <label style={{ display: 'block', border: `2px dashed ${C.border}`, borderRadius: 12, padding: '36px 20px', textAlign: 'center', cursor: 'pointer', background: C.bg }}
                      onMouseEnter={e => { e.currentTarget.style.borderColor = C.acc; e.currentTarget.style.background = C.accLt; }}
                      onMouseLeave={e => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.background = C.bg; }}>
                      <input type="file" accept="image/*" onChange={upLogo} style={{ display: 'none' }} />
                      <div style={{ fontSize: '2.2rem', marginBottom: 8 }}>🖼</div>
                      <div style={{ color: C.faint, fontSize: '0.85rem', fontFamily: F }}>Logo dosyasını seçin</div>
                      {logo && <img src={logo} alt="logo" style={{ maxHeight: 65, marginTop: 14, borderRadius: 6 }} />}
                    </label>
                  </div>
                  <div>
                    <h3 style={{ fontFamily: F, fontSize: '0.86rem', fontWeight: 700, color: C.faint, letterSpacing: '0.08em', textTransform: 'uppercase', margin: '0 0 14px' }}>Slider Görselleri</h3>
                    <label style={{ display: 'block', border: `2px dashed ${C.border}`, borderRadius: 12, padding: '36px 20px', textAlign: 'center', cursor: 'pointer', background: C.bg }}
                      onMouseEnter={e => { e.currentTarget.style.borderColor = C.acc; e.currentTarget.style.background = C.accLt; }}
                      onMouseLeave={e => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.background = C.bg; }}>
                      <input type="file" accept="image/*" multiple onChange={upSlider} style={{ display: 'none' }} />
                      <div style={{ fontSize: '2.2rem', marginBottom: 8 }}>🎞</div>
                      <div style={{ color: C.faint, fontSize: '0.85rem', fontFamily: F }}>Görselleri seçin — <span style={{ color: C.acc, fontWeight: 600 }}>çoklu seçim</span></div>
                    </label>
                    {sliderImgs.length > 0 && (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 16 }}>
                        {sliderImgs.map((src, i) => (
                          <div key={i} style={{ position: 'relative', width: 110, height: 75, borderRadius: 8, overflow: 'hidden', border: `1.5px solid ${C.border}` }}>
                            <img src={src} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            <button onClick={() => rmSlide(i)} style={{ position: 'absolute', top: 4, right: 4, background: 'rgba(229,64,74,.88)', border: 'none', color: '#fff', width: 22, height: 22, borderRadius: '50%', cursor: 'pointer', fontSize: '0.68rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>✕</button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <div style={{ background: C.hero, borderTop: `1px solid ${C.border}`, padding: '18px 24px', textAlign: 'center' }}>
        <span style={{ fontSize: '0.76rem', color: C.faint, fontFamily: F }}>Tüm veriler Supabase veritabanında güvenle saklanır</span>
      </div>
    </div>
  );
}
