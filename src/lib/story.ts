import scene1 from '@/assets/nezha-scene-1.asset.json';
import scene2 from '@/assets/nezha-scene-2.asset.json';
import scene3 from '@/assets/nezha-scene-3.asset.json';
import scene4 from '@/assets/nezha-scene-4.asset.json';
import scene5 from '@/assets/nezha-scene-5.asset.json';
import scene6 from '@/assets/nezha-scene-6.asset.json';
import scene7 from '@/assets/nezha-scene-7.asset.json';
import scene8 from '@/assets/nezha-scene-8.asset.json';
import scene9 from '@/assets/nezha-scene-9.asset.json';
import scene10 from '@/assets/nezha-scene-10.asset.json';
import scene11 from '@/assets/nezha-scene-11.asset.json';
import scene12 from '@/assets/nezha-scene-12.asset.json';
import scene13 from '@/assets/nezha-scene-13.asset.json';
import scene14 from '@/assets/nezha-scene-14.asset.json';
import scene15 from '@/assets/nezha-scene-15.asset.json';
import scene16 from '@/assets/nezha-scene-16.asset.json';
import scene17 from '@/assets/nezha-scene-17.asset.json';
import scene18 from '@/assets/nezha-scene-18.asset.json';
import scene19 from '@/assets/nezha-scene-19.asset.json';
import scene20 from '@/assets/nezha-scene-20.asset.json';

export type Language = 'zh-CN' | 'en-SG' | 'yue-HK' | 'ms-MY';
export const languages: { code: Language; label: string; name: string; short: string }[] = [
  { code: 'zh-CN', label: '华语', name: 'Mandarin', short: 'ZH' },
  { code: 'en-SG', label: 'English', name: 'English', short: 'EN' },
  { code: 'yue-HK', label: '粵語', name: 'Cantonese', short: '粵' },
  { code: 'ms-MY', label: 'Bahasa Melayu', name: 'Malay', short: 'BM' },
];
export const acts = [
  { name: 'Birth & Defiance', zh: '灵珠初现', caption: 'A spark of courage', icon: 'spark', range: '01—05' },
  { name: 'Lotus Rebirth', zh: '莲花新生', caption: 'A beautiful new beginning', icon: 'lotus', range: '06—10' },
  { name: 'Trials & Reconciliation', zh: '历练归心', caption: 'Finding strength in kindness', icon: 'heart', range: '11—15' },
  { name: 'Hero of the Realm', zh: '守望人间', caption: 'A little hero, a big heart', icon: 'sun', range: '16—20' },
];
const images = [scene1,scene2,scene3,scene4,scene5,scene6,scene7,scene8,scene9,scene10,scene11,scene12,scene13,scene14,scene15,scene16,scene17,scene18,scene19,scene20];
const titles = ['灵珠转世','闹海抽鳞','射杀碧云','龙王问罪','断臂剖腹','逐父索命','托塔天王','莲花化身','再世为师','赐赠法宝','修炼神通','大战四海','降龙缚龙','劝父归心','重回陈塘关','城门立威','助周伐纣','战功赫赫','肉身成圣','守望人间'];
const englishTitles = ['The Spirit Pearl','A Splash in the Eastern Sea','The Magical Arrow','The Dragon Kings Arrive','A Brave Promise','A Restless Spirit','The Golden Pagoda','Born from a Lotus','A Welcome from Master Taiyi','Gifts for a Hero','Practice Makes Courage','Across the Four Seas','The Red Silk Sash','A Father’s Embrace','Home to Chentang Pass','Guardian of the Gates','Helping a Just King','Courage Together','The Sacred Lotus','Watching Over Our World'];
const zh = [
  '陈塘关的一个清晨，一颗灵珠带来了小哪吒。他有两只可爱的发髻，和一颗充满好奇的心。新的冒险，就从这里开始。',
  '哪吒来到东海，把红绸轻轻一挥，海浪便跳起了舞。小龙跃出水面，哪吒发现：勇敢，也要学会尊重别人。',
  '一支神奇的箭飞过山谷，带来意想不到的误会。哪吒收起弓箭，决定向师父学习怎样谨慎地使用力量。',
  '龙王们来到陈塘关。哪吒看见父亲忧愁的眼睛，终于明白：每一次行动，都需要承担责任。',
  '为了保护陈塘关，哪吒勇敢地站了出来。他像一颗星星，暂时离开大家，却把爱留在每一个人的心里。',
  '哪吒的灵魂随云飘荡，心里还有许多不解。他寻找父亲，希望有一天，他们能听懂彼此的心。',
  '一座金色宝塔照亮天空，也让纷乱的心慢慢平静。哪吒停下来，学着把愤怒变成理解。',
  '太乙真人在清澈的莲池边施展法术。莲花绽放，小哪吒再次睁开眼睛，带着新的希望回到世界。',
  '哪吒向师父深深一拜。师父微笑着说：真正的英雄，不只是有力气，更要有一颗善良的心。',
  '火尖枪闪着光，风火轮轻轻转动。哪吒接过新法宝，答应师父：要用它们保护需要帮助的人。',
  '每天清晨，哪吒都在山间练习。跌倒了就再站起来，一点一点，勇气和本领都长大了。',
  '四海掀起巨浪，哪吒踏着风火轮前来。他穿过风雨，努力让大家重新拥有平静的生活。',
  '红色混天绫在空中画了一个圆，轻轻缠住巨龙。哪吒没有炫耀胜利，而是邀请它一起守护海洋。',
  '哪吒终于站到父亲面前，轻声说出心里的话。父亲张开双臂，误会像云一样散开了。',
  '陈塘关的城门打开了，熟悉的笑脸迎接哪吒。经过漫长的旅程，他知道：家，就是有人等你的地方。',
  '哪吒站在城门旁，守护来来往往的人。他的红绸在风里飘扬，像一面让人安心的小旗。',
  '哪吒帮助周武王，让更多人过上安宁的生活。一路上，他记得师父的话：力量要用在善良的地方。',
  '哪吒和伙伴们并肩前行。他发现，最珍贵的胜利，是大家平安归来，笑着拥抱彼此。',
  '一朵金色莲花缓缓升起，温柔的光包围了哪吒。他的善意和勇气，成为人们心中永不熄灭的星光。',
  '哪吒站在云端，看着山川、村庄和快乐的孩子。他轻轻微笑：童心不降，浩气长存。每一颗善良的心，都可以成为英雄。',
];
const en = [
  'One morning in Chentang Pass, a spirit pearl brought little Nezha into the world. With two tiny hair buns and a curious heart, he was ready for a wonderful adventure.',
  'Nezha waved his red silk sash beside the Eastern Sea. The waves danced and a dragon appeared. Being brave, he learned, also means respecting others.',
  'A magical arrow flew across the valley and caused a misunderstanding. Nezha put away his bow and asked his master how to use his power carefully.',
  'The Dragon Kings arrived at Chentang Pass. Looking into his father’s worried eyes, Nezha learned that our choices come with responsibilities.',
  'To protect his home, Nezha made a brave promise. Like a little star, he stepped away for a while, leaving his love in everyone’s heart.',
  'Nezha’s spirit wandered among the clouds. He had so many questions for his father. Perhaps one day they would truly understand each other.',
  'A golden pagoda lit up the sky. Its gentle light helped Nezha find calm and turn his anger into understanding.',
  'Beside a clear pond, Master Taiyi worked a little magic. A lotus bloomed, and Nezha opened his eyes again, ready for a new beginning.',
  'Nezha bowed to Master Taiyi. “A true hero needs more than strength,” his master said. “A kind heart is the most powerful gift of all.”',
  'A shining spear and two wind-fire wheels awaited Nezha. He promised to use his wonderful new gifts to help people in need.',
  'Every morning, Nezha practiced in the mountains. When he fell, he tried again. Little by little, his skills and courage grew.',
  'Great waves rolled across the Four Seas. Nezha rode through the storm, determined to bring peace back to everyone’s home.',
  'The red sash circled gently around the dragon. Instead of boasting, Nezha invited the dragon to help him protect the sea.',
  'Nezha spoke softly to his father and shared his feelings. His father opened his arms. Their misunderstanding drifted away like a cloud.',
  'The gates of Chentang Pass opened wide. Familiar smiles welcomed Nezha home. Home, he knew, is where someone is waiting for you.',
  'Nezha stood beside the city gates, keeping everyone safe. His red sash fluttered like a little flag of hope.',
  'Nezha joined King Wu to help families live in peace. He remembered his master’s words: always put your strength on the side of kindness.',
  'Nezha and his friends stood together. The best victory was coming home safely and giving one another a great big hug.',
  'A golden lotus rose into the sky. Nezha’s kindness and courage became a light that would shine in people’s hearts forever.',
  'From the clouds, Nezha watched over mountains, villages, and laughing children. Stay curious. Stay kind. Every good heart can be a hero.',
];
const yue = ['陳塘關有個可愛嘅小朋友，佢叫哪吒。佢帶住一顆好奇心，準備出發喇。','哪吒喺東海揮動紅綢，海浪跳起舞嚟。勇敢之餘，都要尊重大家。','神奇嘅箭飛過山谷。哪吒學會，小心使用力量好重要。','龍王嚟到陳塘關。哪吒明白，要為自己嘅選擇負責。','哪吒勇敢守護屋企。佢暫時化作星光，將愛留喺大家心入面。','哪吒嘅靈魂喺雲間飄蕩，希望同爸爸互相理解。','金色寶塔照亮天空，哪吒慢慢平靜落嚟。','蓮花開咗，哪吒再次睜開眼，帶住希望重新出發。','師父話，真正嘅英雄，要有一顆善良嘅心。','哪吒得到火尖槍同風火輪，答應用佢哋幫助大家。','跌低就再企起身。哪吒每日練習，一日比一日勇敢。','哪吒穿過四海風雨，努力令大家平安。','紅綢輕輕圍住巨龍。哪吒邀請佢一齊守護海洋。','哪吒同爸爸講心事。爸爸張開雙手，佢哋終於和好喇。','大家打開城門，歡迎哪吒返屋企。','哪吒企喺城門邊，保護每一個經過嘅人。','哪吒幫助武王，令更多家庭過上平安嘅生活。','朋友們一齊努力，平安返屋企就係最好嘅勝利。','金色蓮花升起，哪吒嘅勇氣照亮大家嘅心。','哪吒喺雲端微笑。保持童心，每顆善良嘅心都可以成為英雄。'];
const ms = ['Pada suatu pagi di Chentang Pass, mutiara sakti membawa Nezha ke dunia. Dengan hati yang ingin tahu, dia bersedia untuk pengembaraan.','Nezha mengibaskan selendang merah di Laut Timur. Ombak menari. Dia belajar bahawa keberanian juga bermakna menghormati orang lain.','Anak panah sakti terbang merentasi lembah. Nezha belajar menggunakan kuasanya dengan berhati-hati.','Raja-raja Naga tiba di Chentang Pass. Nezha belajar bertanggungjawab atas pilihannya.','Untuk melindungi rumahnya, Nezha membuat janji berani. Dia pergi sebentar seperti bintang, meninggalkan kasih di hati semua.','Roh Nezha mengembara di antara awan. Dia berharap dapat memahami ayahnya.','Pagoda emas menerangi langit. Nezha menenangkan hati dan belajar memahami orang lain.','Bunga teratai mekar. Nezha membuka matanya semula, penuh harapan untuk permulaan baharu.','Guru Taiyi berkata, seorang wira sejati mesti mempunyai hati yang baik.','Nezha menerima tombak dan roda api. Dia berjanji menggunakannya untuk membantu orang.','Nezha berlatih setiap pagi. Apabila jatuh, dia bangun semula. Keberaniannya semakin bertambah.','Nezha merentas ribut di Empat Laut untuk membawa keamanan kepada semua.','Selendang merah melingkari naga dengan lembut. Nezha mengajaknya melindungi laut bersama.','Nezha berkongsi perasaan dengan ayahnya. Ayah memeluknya, dan mereka berbaik semula.','Pintu kota terbuka. Senyuman menyambut Nezha pulang ke rumah.','Nezha menjaga pintu kota dan memastikan semua orang selamat.','Nezha membantu Raja Wu supaya lebih banyak keluarga hidup aman.','Nezha dan rakan-rakannya bekerjasama. Kemenangan terbaik ialah pulang dengan selamat.','Teratai emas naik ke langit. Kebaikan dan keberanian Nezha menerangi hati semua.','Nezha menjaga dunia dari awan. Kekal ingin tahu dan baik hati. Setiap hati yang baik boleh menjadi wira.'];
const phonetics = ['líng zhū zhuǎn shì','nào hǎi chōu lín','shè shā bì yún','lóng wáng wèn zuì','duàn bì pōu fù','zhú fù suǒ mìng','tuō tǎ tiān wáng','lián huā huà shēn','zài shì wéi shī','cì zèng fǎ bǎo','xiū liàn shén tōng','dà zhàn sì hǎi','xiáng lóng fù lóng','quàn fù guī xīn','chóng huí chén táng guān','chéng mén lì wēi','zhù zhōu fá zhòu','zhàn gōng hè hè','ròu shēn chéng shèng','shǒu wàng rén jiān'];
const jyutping = ['ling4 zyu1 zyun2 sai3','naau6 hoi2 cau1 leon4','se6 saat3 bik1 wan4','lung4 wong4 man6 zeoi6','dyun6 bei3 fau2 fuk1','zuk6 fu6 sok3 ming6','tok3 taap3 tin1 wong4','lin4 faa1 faa3 san1','zoi3 sai3 wai4 si1','ci3 zang6 faat3 bou2','sau1 lin6 san4 tung1','daai6 zin3 sei3 hoi2','hong4 lung4 bok3 lung4','hyun3 fu6 gwai1 sam1','cung4 wui4 can4 tong4 gwaan1','sing4 mun4 lap6 wai1','zo6 zau1 fat6 zau6','zin3 gung1 hak1 hak1','juk6 san1 sing4 sing3','sau2 mong6 jan4 gaan1'];
export const scenes = titles.map((title, index) => ({
  pageNumber: index + 1,
  actNumber: Math.floor(index / 5) + 1,
  sceneTitleZh: title,
  title: englishTitles[index] ?? title,
  image: images[index]?.url ?? scene1.url,
  phonetic: phonetics[index] ?? '',
  jyutping: jyutping[index] ?? '',
  location: index < 5 ? 'Chentang Pass & the Eastern Sea' : index < 10 ? 'The Sacred Lotus Mountains' : index < 15 ? 'The Four Seas & Chentang Pass' : 'The Mortal Realm',
  storySegments: [
    { text: zh[index] ?? '', lang: 'zh-CN' as Language },
    { text: en[index] ?? '', lang: 'en-SG' as Language },
    { text: yue[index] ?? '', lang: 'yue-HK' as Language },
    { text: ms[index] ?? '', lang: 'ms-MY' as Language },
  ],
}));
export function journeyPages(length: 4 | 20) {
  return length === 20 ? scenes : scenes.filter((scene) => [1,8,14,20].includes(scene.pageNumber));
}
export type StoryPage = (typeof scenes)[number];