const cityData = [
  {
    id: 101000,
    prefectureId: 1,
    name: '札幌市',
  },
  {
    id: 101001,
    prefectureId: 1,
    name: '函館市',
  },
  {
    id: 101002,
    prefectureId: 1,
    name: '小樽市',
  },
  {
    id: 101003,
    prefectureId: 1,
    name: '旭川市',
  },
  {
    id: 101004,
    prefectureId: 1,
    name: '室蘭市',
  },
  {
    id: 101005,
    prefectureId: 1,
    name: '釧路市',
  },
  {
    id: 101006,
    prefectureId: 1,
    name: '帯広市',
  },
  {
    id: 101007,
    prefectureId: 1,
    name: '北見市',
  },
  {
    id: 101008,
    prefectureId: 1,
    name: '夕張市',
  },
  {
    id: 101009,
    prefectureId: 1,
    name: '岩見沢市',
  },
  {
    id: 101010,
    prefectureId: 1,
    name: '網走市',
  },
  {
    id: 101011,
    prefectureId: 1,
    name: '留萌市',
  },
  {
    id: 101012,
    prefectureId: 1,
    name: '苫小牧市',
  },
  {
    id: 101013,
    prefectureId: 1,
    name: '稚内市',
  },
  {
    id: 101014,
    prefectureId: 1,
    name: '美唄市',
  },
  {
    id: 101015,
    prefectureId: 1,
    name: '芦別市',
  },
  {
    id: 101016,
    prefectureId: 1,
    name: '江別市',
  },
  {
    id: 101017,
    prefectureId: 1,
    name: '赤平市',
  },
  {
    id: 101018,
    prefectureId: 1,
    name: '紋別市',
  },
  {
    id: 101019,
    prefectureId: 1,
    name: '士別市',
  },
  {
    id: 101020,
    prefectureId: 1,
    name: '名寄市',
  },
  {
    id: 101021,
    prefectureId: 1,
    name: '三笠市',
  },
  {
    id: 101022,
    prefectureId: 1,
    name: '根室市',
  },
  {
    id: 101023,
    prefectureId: 1,
    name: '千歳市',
  },
  {
    id: 101024,
    prefectureId: 1,
    name: '滝川市',
  },
  {
    id: 101025,
    prefectureId: 1,
    name: '砂川市',
  },
  {
    id: 101026,
    prefectureId: 1,
    name: '歌志内市',
  },
  {
    id: 101027,
    prefectureId: 1,
    name: '深川市',
  },
  {
    id: 101028,
    prefectureId: 1,
    name: '富良野市',
  },
  {
    id: 101029,
    prefectureId: 1,
    name: '登別市',
  },
  {
    id: 101030,
    prefectureId: 1,
    name: '恵庭市',
  },
  {
    id: 101031,
    prefectureId: 1,
    name: '伊達市',
  },
  {
    id: 101032,
    prefectureId: 1,
    name: '北広島市',
  },
  {
    id: 101033,
    prefectureId: 1,
    name: '石狩市',
  },
  {
    id: 101034,
    prefectureId: 1,
    name: '北斗市',
  },
  {
    id: 101035,
    prefectureId: 1,
    name: '当別町',
  },
  {
    id: 101036,
    prefectureId: 1,
    name: '新篠津村',
  },
  {
    id: 101037,
    prefectureId: 1,
    name: '松前町',
  },
  {
    id: 101038,
    prefectureId: 1,
    name: '福島町',
  },
  {
    id: 101039,
    prefectureId: 1,
    name: '知内町',
  },
  {
    id: 101040,
    prefectureId: 1,
    name: '木古内町',
  },
  {
    id: 101041,
    prefectureId: 1,
    name: '七飯町',
  },
  {
    id: 101042,
    prefectureId: 1,
    name: '鹿部町',
  },
  {
    id: 101043,
    prefectureId: 1,
    name: '森町',
  },
  {
    id: 101044,
    prefectureId: 1,
    name: '八雲町',
  },
  {
    id: 101045,
    prefectureId: 1,
    name: '長万部町',
  },
  {
    id: 101046,
    prefectureId: 1,
    name: '江差町',
  },
  {
    id: 101047,
    prefectureId: 1,
    name: '上ノ国町',
  },
  {
    id: 101048,
    prefectureId: 1,
    name: '厚沢部町',
  },
  {
    id: 101049,
    prefectureId: 1,
    name: '乙部町',
  },
  {
    id: 101050,
    prefectureId: 1,
    name: '奥尻町',
  },
  {
    id: 101051,
    prefectureId: 1,
    name: '今金町',
  },
  {
    id: 101052,
    prefectureId: 1,
    name: 'せたな町',
  },
  {
    id: 101053,
    prefectureId: 1,
    name: '島牧村',
  },
  {
    id: 101054,
    prefectureId: 1,
    name: '寿都町',
  },
  {
    id: 101055,
    prefectureId: 1,
    name: '黒松内町',
  },
  {
    id: 101056,
    prefectureId: 1,
    name: '蘭越町',
  },
  {
    id: 101057,
    prefectureId: 1,
    name: 'ニセコ町',
  },
  {
    id: 101058,
    prefectureId: 1,
    name: '真狩村',
  },
  {
    id: 101059,
    prefectureId: 1,
    name: '留寿都村',
  },
  {
    id: 101060,
    prefectureId: 1,
    name: '喜茂別町',
  },
  {
    id: 101061,
    prefectureId: 1,
    name: '京極町',
  },
  {
    id: 101062,
    prefectureId: 1,
    name: '倶知安町',
  },
  {
    id: 101063,
    prefectureId: 1,
    name: '共和町',
  },
  {
    id: 101064,
    prefectureId: 1,
    name: '岩内町',
  },
  {
    id: 101065,
    prefectureId: 1,
    name: '泊村',
  },
  {
    id: 101066,
    prefectureId: 1,
    name: '神恵内村',
  },
  {
    id: 101067,
    prefectureId: 1,
    name: '積丹町',
  },
  {
    id: 101068,
    prefectureId: 1,
    name: '古平町',
  },
  {
    id: 101069,
    prefectureId: 1,
    name: '仁木町',
  },
  {
    id: 101070,
    prefectureId: 1,
    name: '余市町',
  },
  {
    id: 101071,
    prefectureId: 1,
    name: '赤井川村',
  },
  {
    id: 101072,
    prefectureId: 1,
    name: '南幌町',
  },
  {
    id: 101073,
    prefectureId: 1,
    name: '奈井江町',
  },
  {
    id: 101074,
    prefectureId: 1,
    name: '上砂川町',
  },
  {
    id: 101075,
    prefectureId: 1,
    name: '由仁町',
  },
  {
    id: 101076,
    prefectureId: 1,
    name: '長沼町',
  },
  {
    id: 101077,
    prefectureId: 1,
    name: '栗山町',
  },
  {
    id: 101078,
    prefectureId: 1,
    name: '月形町',
  },
  {
    id: 101079,
    prefectureId: 1,
    name: '浦臼町',
  },
  {
    id: 101080,
    prefectureId: 1,
    name: '新十津川町',
  },
  {
    id: 101081,
    prefectureId: 1,
    name: '妹背牛町',
  },
  {
    id: 101082,
    prefectureId: 1,
    name: '秩父別町',
  },
  {
    id: 101083,
    prefectureId: 1,
    name: '雨竜町',
  },
  {
    id: 101084,
    prefectureId: 1,
    name: '北竜町',
  },
  {
    id: 101085,
    prefectureId: 1,
    name: '沼田町',
  },
  {
    id: 101086,
    prefectureId: 1,
    name: '鷹栖町',
  },
  {
    id: 101087,
    prefectureId: 1,
    name: '東神楽町',
  },
  {
    id: 101088,
    prefectureId: 1,
    name: '当麻町',
  },
  {
    id: 101089,
    prefectureId: 1,
    name: '比布町',
  },
  {
    id: 101090,
    prefectureId: 1,
    name: '愛別町',
  },
  {
    id: 101091,
    prefectureId: 1,
    name: '上川町',
  },
  {
    id: 101092,
    prefectureId: 1,
    name: '東川町',
  },
  {
    id: 101093,
    prefectureId: 1,
    name: '美瑛町',
  },
  {
    id: 101094,
    prefectureId: 1,
    name: '上富良野町',
  },
  {
    id: 101095,
    prefectureId: 1,
    name: '中富良野町',
  },
  {
    id: 101096,
    prefectureId: 1,
    name: '南富良野町',
  },
  {
    id: 101097,
    prefectureId: 1,
    name: '占冠村',
  },
  {
    id: 101098,
    prefectureId: 1,
    name: '和寒町',
  },
  {
    id: 101099,
    prefectureId: 1,
    name: '剣淵町',
  },
  {
    id: 101100,
    prefectureId: 1,
    name: '下川町',
  },
  {
    id: 101101,
    prefectureId: 1,
    name: '美深町',
  },
  {
    id: 101102,
    prefectureId: 1,
    name: '音威子府村',
  },
  {
    id: 101103,
    prefectureId: 1,
    name: '中川町',
  },
  {
    id: 101104,
    prefectureId: 1,
    name: '幌加内町',
  },
  {
    id: 101105,
    prefectureId: 1,
    name: '増毛町',
  },
  {
    id: 101106,
    prefectureId: 1,
    name: '小平町',
  },
  {
    id: 101107,
    prefectureId: 1,
    name: '苫前町',
  },
  {
    id: 101108,
    prefectureId: 1,
    name: '羽幌町',
  },
  {
    id: 101109,
    prefectureId: 1,
    name: '初山別村',
  },
  {
    id: 101110,
    prefectureId: 1,
    name: '遠別町',
  },
  {
    id: 101111,
    prefectureId: 1,
    name: '天塩町',
  },
  {
    id: 101112,
    prefectureId: 1,
    name: '猿払村',
  },
  {
    id: 101113,
    prefectureId: 1,
    name: '浜頓別町',
  },
  {
    id: 101114,
    prefectureId: 1,
    name: '中頓別町',
  },
  {
    id: 101115,
    prefectureId: 1,
    name: '枝幸町',
  },
  {
    id: 101116,
    prefectureId: 1,
    name: '豊富町',
  },
  {
    id: 101117,
    prefectureId: 1,
    name: '礼文町',
  },
  {
    id: 101118,
    prefectureId: 1,
    name: '利尻町',
  },
  {
    id: 101119,
    prefectureId: 1,
    name: '利尻富士町',
  },
  {
    id: 101120,
    prefectureId: 1,
    name: '幌延町',
  },
  {
    id: 101121,
    prefectureId: 1,
    name: '美幌町',
  },
  {
    id: 101122,
    prefectureId: 1,
    name: '津別町',
  },
  {
    id: 101123,
    prefectureId: 1,
    name: '斜里町',
  },
  {
    id: 101124,
    prefectureId: 1,
    name: '清里町',
  },
  {
    id: 101125,
    prefectureId: 1,
    name: '小清水町',
  },
  {
    id: 101126,
    prefectureId: 1,
    name: '訓子府町',
  },
  {
    id: 101127,
    prefectureId: 1,
    name: '置戸町',
  },
  {
    id: 101128,
    prefectureId: 1,
    name: '佐呂間町',
  },
  {
    id: 101129,
    prefectureId: 1,
    name: '遠軽町',
  },
  {
    id: 101130,
    prefectureId: 1,
    name: '湧別町',
  },
  {
    id: 101131,
    prefectureId: 1,
    name: '滝上町',
  },
  {
    id: 101132,
    prefectureId: 1,
    name: '興部町',
  },
  {
    id: 101133,
    prefectureId: 1,
    name: '西興部村',
  },
  {
    id: 101134,
    prefectureId: 1,
    name: '雄武町',
  },
  {
    id: 101135,
    prefectureId: 1,
    name: '大空町',
  },
  {
    id: 101136,
    prefectureId: 1,
    name: '豊浦町',
  },
  {
    id: 101137,
    prefectureId: 1,
    name: '壮瞥町',
  },
  {
    id: 101138,
    prefectureId: 1,
    name: '白老町',
  },
  {
    id: 101139,
    prefectureId: 1,
    name: '厚真町',
  },
  {
    id: 101140,
    prefectureId: 1,
    name: '洞爺湖町',
  },
  {
    id: 101141,
    prefectureId: 1,
    name: '安平町',
  },
  {
    id: 101142,
    prefectureId: 1,
    name: 'むかわ町',
  },
  {
    id: 101143,
    prefectureId: 1,
    name: '日高町',
  },
  {
    id: 101144,
    prefectureId: 1,
    name: '平取町',
  },
  {
    id: 101145,
    prefectureId: 1,
    name: '新冠町',
  },
  {
    id: 101146,
    prefectureId: 1,
    name: '浦河町',
  },
  {
    id: 101147,
    prefectureId: 1,
    name: '様似町',
  },
  {
    id: 101148,
    prefectureId: 1,
    name: 'えりも町',
  },
  {
    id: 101149,
    prefectureId: 1,
    name: '新ひだか町',
  },
  {
    id: 101150,
    prefectureId: 1,
    name: '音更町',
  },
  {
    id: 101151,
    prefectureId: 1,
    name: '士幌町',
  },
  {
    id: 101152,
    prefectureId: 1,
    name: '上士幌町',
  },
  {
    id: 101153,
    prefectureId: 1,
    name: '鹿追町',
  },
  {
    id: 101154,
    prefectureId: 1,
    name: '新得町',
  },
  {
    id: 101155,
    prefectureId: 1,
    name: '清水町',
  },
  {
    id: 101156,
    prefectureId: 1,
    name: '芽室町',
  },
  {
    id: 101157,
    prefectureId: 1,
    name: '中札内村',
  },
  {
    id: 101158,
    prefectureId: 1,
    name: '更別村',
  },
  {
    id: 101159,
    prefectureId: 1,
    name: '大樹町',
  },
  {
    id: 101160,
    prefectureId: 1,
    name: '広尾町',
  },
  {
    id: 101161,
    prefectureId: 1,
    name: '幕別町',
  },
  {
    id: 101162,
    prefectureId: 1,
    name: '池田町',
  },
  {
    id: 101163,
    prefectureId: 1,
    name: '豊頃町',
  },
  {
    id: 101164,
    prefectureId: 1,
    name: '本別町',
  },
  {
    id: 101165,
    prefectureId: 1,
    name: '足寄町',
  },
  {
    id: 101166,
    prefectureId: 1,
    name: '陸別町',
  },
  {
    id: 101167,
    prefectureId: 1,
    name: '浦幌町',
  },
  {
    id: 101168,
    prefectureId: 1,
    name: '釧路町',
  },
  {
    id: 101169,
    prefectureId: 1,
    name: '厚岸町',
  },
  {
    id: 101170,
    prefectureId: 1,
    name: '浜中町',
  },
  {
    id: 101171,
    prefectureId: 1,
    name: '標茶町',
  },
  {
    id: 101172,
    prefectureId: 1,
    name: '弟子屈町',
  },
  {
    id: 101173,
    prefectureId: 1,
    name: '鶴居村',
  },
  {
    id: 101174,
    prefectureId: 1,
    name: '白糠町',
  },
  {
    id: 101175,
    prefectureId: 1,
    name: '別海町',
  },
  {
    id: 101176,
    prefectureId: 1,
    name: '中標津町',
  },
  {
    id: 101177,
    prefectureId: 1,
    name: '標津町',
  },
  {
    id: 101178,
    prefectureId: 1,
    name: '羅臼町',
  },
  {
    id: 101179,
    prefectureId: 1,
    name: '色丹村',
  },
  {
    id: 101180,
    prefectureId: 1,
    name: '泊村',
  },
  {
    id: 101181,
    prefectureId: 1,
    name: '留夜別村',
  },
  {
    id: 101182,
    prefectureId: 1,
    name: '留別村',
  },
  {
    id: 101183,
    prefectureId: 1,
    name: '紗那村',
  },
  {
    id: 101184,
    prefectureId: 1,
    name: '蘂取村',
  },
  {
    id: 102000,
    prefectureId: 2,
    name: '青森市',
  },
  {
    id: 102001,
    prefectureId: 2,
    name: '弘前市',
  },
  {
    id: 102002,
    prefectureId: 2,
    name: '八戸市',
  },
  {
    id: 102003,
    prefectureId: 2,
    name: '黒石市',
  },
  {
    id: 102004,
    prefectureId: 2,
    name: '五所川原市',
  },
  {
    id: 102005,
    prefectureId: 2,
    name: '十和田市',
  },
  {
    id: 102006,
    prefectureId: 2,
    name: '三沢市',
  },
  {
    id: 102007,
    prefectureId: 2,
    name: 'むつ市',
  },
  {
    id: 102008,
    prefectureId: 2,
    name: 'つがる市',
  },
  {
    id: 102009,
    prefectureId: 2,
    name: '平川市',
  },
  {
    id: 102010,
    prefectureId: 2,
    name: '平内町',
  },
  {
    id: 102011,
    prefectureId: 2,
    name: '今別町',
  },
  {
    id: 102012,
    prefectureId: 2,
    name: '蓬田村',
  },
  {
    id: 102013,
    prefectureId: 2,
    name: '外ヶ浜町',
  },
  {
    id: 102014,
    prefectureId: 2,
    name: '鰺ヶ沢町',
  },
  {
    id: 102015,
    prefectureId: 2,
    name: '深浦町',
  },
  {
    id: 102016,
    prefectureId: 2,
    name: '西目屋村',
  },
  {
    id: 102017,
    prefectureId: 2,
    name: '藤崎町',
  },
  {
    id: 102018,
    prefectureId: 2,
    name: '大鰐町',
  },
  {
    id: 102019,
    prefectureId: 2,
    name: '田舎館村',
  },
  {
    id: 102020,
    prefectureId: 2,
    name: '板柳町',
  },
  {
    id: 102021,
    prefectureId: 2,
    name: '鶴田町',
  },
  {
    id: 102022,
    prefectureId: 2,
    name: '中泊町',
  },
  {
    id: 102023,
    prefectureId: 2,
    name: '野辺地町',
  },
  {
    id: 102024,
    prefectureId: 2,
    name: '七戸町',
  },
  {
    id: 102025,
    prefectureId: 2,
    name: '六戸町',
  },
  {
    id: 102026,
    prefectureId: 2,
    name: '横浜町',
  },
  {
    id: 102027,
    prefectureId: 2,
    name: '東北町',
  },
  {
    id: 102028,
    prefectureId: 2,
    name: '六ヶ所村',
  },
  {
    id: 102029,
    prefectureId: 2,
    name: 'おいらせ町',
  },
  {
    id: 102030,
    prefectureId: 2,
    name: '大間町',
  },
  {
    id: 102031,
    prefectureId: 2,
    name: '東通村',
  },
  {
    id: 102032,
    prefectureId: 2,
    name: '風間浦村',
  },
  {
    id: 102033,
    prefectureId: 2,
    name: '佐井村',
  },
  {
    id: 102034,
    prefectureId: 2,
    name: '三戸町',
  },
  {
    id: 102035,
    prefectureId: 2,
    name: '五戸町',
  },
  {
    id: 102036,
    prefectureId: 2,
    name: '田子町',
  },
  {
    id: 102037,
    prefectureId: 2,
    name: '南部町',
  },
  {
    id: 102038,
    prefectureId: 2,
    name: '階上町',
  },
  {
    id: 102039,
    prefectureId: 2,
    name: '新郷村',
  },
  {
    id: 103000,
    prefectureId: 3,
    name: '盛岡市',
  },
  {
    id: 103001,
    prefectureId: 3,
    name: '宮古市',
  },
  {
    id: 103002,
    prefectureId: 3,
    name: '大船渡市',
  },
  {
    id: 103003,
    prefectureId: 3,
    name: '花巻市',
  },
  {
    id: 103004,
    prefectureId: 3,
    name: '北上市',
  },
  {
    id: 103005,
    prefectureId: 3,
    name: '久慈市',
  },
  {
    id: 103006,
    prefectureId: 3,
    name: '遠野市',
  },
  {
    id: 103007,
    prefectureId: 3,
    name: '一関市',
  },
  {
    id: 103008,
    prefectureId: 3,
    name: '陸前高田市',
  },
  {
    id: 103009,
    prefectureId: 3,
    name: '釜石市',
  },
  {
    id: 103010,
    prefectureId: 3,
    name: '二戸市',
  },
  {
    id: 103011,
    prefectureId: 3,
    name: '八幡平市',
  },
  {
    id: 103012,
    prefectureId: 3,
    name: '奥州市',
  },
  {
    id: 103013,
    prefectureId: 3,
    name: '滝沢市',
  },
  {
    id: 103014,
    prefectureId: 3,
    name: '雫石町',
  },
  {
    id: 103015,
    prefectureId: 3,
    name: '葛巻町',
  },
  {
    id: 103016,
    prefectureId: 3,
    name: '岩手町',
  },
  {
    id: 103017,
    prefectureId: 3,
    name: '紫波町',
  },
  {
    id: 103018,
    prefectureId: 3,
    name: '矢巾町',
  },
  {
    id: 103019,
    prefectureId: 3,
    name: '西和賀町',
  },
  {
    id: 103020,
    prefectureId: 3,
    name: '金ケ崎町',
  },
  {
    id: 103021,
    prefectureId: 3,
    name: '平泉町',
  },
  {
    id: 103022,
    prefectureId: 3,
    name: '住田町',
  },
  {
    id: 103023,
    prefectureId: 3,
    name: '大槌町',
  },
  {
    id: 103024,
    prefectureId: 3,
    name: '山田町',
  },
  {
    id: 103025,
    prefectureId: 3,
    name: '岩泉町',
  },
  {
    id: 103026,
    prefectureId: 3,
    name: '田野畑村',
  },
  {
    id: 103027,
    prefectureId: 3,
    name: '普代村',
  },
  {
    id: 103028,
    prefectureId: 3,
    name: '軽米町',
  },
  {
    id: 103029,
    prefectureId: 3,
    name: '野田村',
  },
  {
    id: 103030,
    prefectureId: 3,
    name: '九戸村',
  },
  {
    id: 103031,
    prefectureId: 3,
    name: '洋野町',
  },
  {
    id: 103032,
    prefectureId: 3,
    name: '一戸町',
  },
  {
    id: 104000,
    prefectureId: 4,
    name: '仙台市',
  },
  {
    id: 104001,
    prefectureId: 4,
    name: '石巻市',
  },
  {
    id: 104002,
    prefectureId: 4,
    name: '塩竈市',
  },
  {
    id: 104003,
    prefectureId: 4,
    name: '気仙沼市',
  },
  {
    id: 104004,
    prefectureId: 4,
    name: '白石市',
  },
  {
    id: 104005,
    prefectureId: 4,
    name: '名取市',
  },
  {
    id: 104006,
    prefectureId: 4,
    name: '角田市',
  },
  {
    id: 104007,
    prefectureId: 4,
    name: '多賀城市',
  },
  {
    id: 104008,
    prefectureId: 4,
    name: '岩沼市',
  },
  {
    id: 104009,
    prefectureId: 4,
    name: '登米市',
  },
  {
    id: 104010,
    prefectureId: 4,
    name: '栗原市',
  },
  {
    id: 104011,
    prefectureId: 4,
    name: '東松島市',
  },
  {
    id: 104012,
    prefectureId: 4,
    name: '大崎市',
  },
  {
    id: 104013,
    prefectureId: 4,
    name: '富谷市',
  },
  {
    id: 104014,
    prefectureId: 4,
    name: '蔵王町',
  },
  {
    id: 104015,
    prefectureId: 4,
    name: '七ヶ宿町',
  },
  {
    id: 104016,
    prefectureId: 4,
    name: '大河原町',
  },
  {
    id: 104017,
    prefectureId: 4,
    name: '村田町',
  },
  {
    id: 104018,
    prefectureId: 4,
    name: '柴田町',
  },
  {
    id: 104019,
    prefectureId: 4,
    name: '川崎町',
  },
  {
    id: 104020,
    prefectureId: 4,
    name: '丸森町',
  },
  {
    id: 104021,
    prefectureId: 4,
    name: '亘理町',
  },
  {
    id: 104022,
    prefectureId: 4,
    name: '山元町',
  },
  {
    id: 104023,
    prefectureId: 4,
    name: '松島町',
  },
  {
    id: 104024,
    prefectureId: 4,
    name: '七ヶ浜町',
  },
  {
    id: 104025,
    prefectureId: 4,
    name: '利府町',
  },
  {
    id: 104026,
    prefectureId: 4,
    name: '大和町',
  },
  {
    id: 104027,
    prefectureId: 4,
    name: '大郷町',
  },
  {
    id: 104028,
    prefectureId: 4,
    name: '大衡村',
  },
  {
    id: 104029,
    prefectureId: 4,
    name: '色麻町',
  },
  {
    id: 104030,
    prefectureId: 4,
    name: '加美町',
  },
  {
    id: 104031,
    prefectureId: 4,
    name: '涌谷町',
  },
  {
    id: 104032,
    prefectureId: 4,
    name: '美里町',
  },
  {
    id: 104033,
    prefectureId: 4,
    name: '女川町',
  },
  {
    id: 104034,
    prefectureId: 4,
    name: '南三陸町',
  },
  {
    id: 105000,
    prefectureId: 5,
    name: '秋田市',
  },
  {
    id: 105001,
    prefectureId: 5,
    name: '能代市',
  },
  {
    id: 105002,
    prefectureId: 5,
    name: '横手市',
  },
  {
    id: 105003,
    prefectureId: 5,
    name: '大館市',
  },
  {
    id: 105004,
    prefectureId: 5,
    name: '男鹿市',
  },
  {
    id: 105005,
    prefectureId: 5,
    name: '湯沢市',
  },
  {
    id: 105006,
    prefectureId: 5,
    name: '鹿角市',
  },
  {
    id: 105007,
    prefectureId: 5,
    name: '由利本荘市',
  },
  {
    id: 105008,
    prefectureId: 5,
    name: '潟上市',
  },
  {
    id: 105009,
    prefectureId: 5,
    name: '大仙市',
  },
  {
    id: 105010,
    prefectureId: 5,
    name: '北秋田市',
  },
  {
    id: 105011,
    prefectureId: 5,
    name: 'にかほ市',
  },
  {
    id: 105012,
    prefectureId: 5,
    name: '仙北市',
  },
  {
    id: 105013,
    prefectureId: 5,
    name: '小坂町',
  },
  {
    id: 105014,
    prefectureId: 5,
    name: '上小阿仁村',
  },
  {
    id: 105015,
    prefectureId: 5,
    name: '藤里町',
  },
  {
    id: 105016,
    prefectureId: 5,
    name: '三種町',
  },
  {
    id: 105017,
    prefectureId: 5,
    name: '八峰町',
  },
  {
    id: 105018,
    prefectureId: 5,
    name: '五城目町',
  },
  {
    id: 105019,
    prefectureId: 5,
    name: '八郎潟町',
  },
  {
    id: 105020,
    prefectureId: 5,
    name: '井川町',
  },
  {
    id: 105021,
    prefectureId: 5,
    name: '大潟村',
  },
  {
    id: 105022,
    prefectureId: 5,
    name: '美郷町',
  },
  {
    id: 105023,
    prefectureId: 5,
    name: '羽後町',
  },
  {
    id: 105024,
    prefectureId: 5,
    name: '東成瀬村',
  },
  {
    id: 106000,
    prefectureId: 6,
    name: '山形市',
  },
  {
    id: 106001,
    prefectureId: 6,
    name: '米沢市',
  },
  {
    id: 106002,
    prefectureId: 6,
    name: '鶴岡市',
  },
  {
    id: 106003,
    prefectureId: 6,
    name: '酒田市',
  },
  {
    id: 106004,
    prefectureId: 6,
    name: '新庄市',
  },
  {
    id: 106005,
    prefectureId: 6,
    name: '寒河江市',
  },
  {
    id: 106006,
    prefectureId: 6,
    name: '上山市',
  },
  {
    id: 106007,
    prefectureId: 6,
    name: '村山市',
  },
  {
    id: 106008,
    prefectureId: 6,
    name: '長井市',
  },
  {
    id: 106009,
    prefectureId: 6,
    name: '天童市',
  },
  {
    id: 106010,
    prefectureId: 6,
    name: '東根市',
  },
  {
    id: 106011,
    prefectureId: 6,
    name: '尾花沢市',
  },
  {
    id: 106012,
    prefectureId: 6,
    name: '南陽市',
  },
  {
    id: 106013,
    prefectureId: 6,
    name: '山辺町',
  },
  {
    id: 106014,
    prefectureId: 6,
    name: '中山町',
  },
  {
    id: 106015,
    prefectureId: 6,
    name: '河北町',
  },
  {
    id: 106016,
    prefectureId: 6,
    name: '西川町',
  },
  {
    id: 106017,
    prefectureId: 6,
    name: '朝日町',
  },
  {
    id: 106018,
    prefectureId: 6,
    name: '大江町',
  },
  {
    id: 106019,
    prefectureId: 6,
    name: '大石田町',
  },
  {
    id: 106020,
    prefectureId: 6,
    name: '金山町',
  },
  {
    id: 106021,
    prefectureId: 6,
    name: '最上町',
  },
  {
    id: 106022,
    prefectureId: 6,
    name: '舟形町',
  },
  {
    id: 106023,
    prefectureId: 6,
    name: '真室川町',
  },
  {
    id: 106024,
    prefectureId: 6,
    name: '大蔵村',
  },
  {
    id: 106025,
    prefectureId: 6,
    name: '鮭川村',
  },
  {
    id: 106026,
    prefectureId: 6,
    name: '戸沢村',
  },
  {
    id: 106027,
    prefectureId: 6,
    name: '高畠町',
  },
  {
    id: 106028,
    prefectureId: 6,
    name: '川西町',
  },
  {
    id: 106029,
    prefectureId: 6,
    name: '小国町',
  },
  {
    id: 106030,
    prefectureId: 6,
    name: '白鷹町',
  },
  {
    id: 106031,
    prefectureId: 6,
    name: '飯豊町',
  },
  {
    id: 106032,
    prefectureId: 6,
    name: '三川町',
  },
  {
    id: 106033,
    prefectureId: 6,
    name: '庄内町',
  },
  {
    id: 106034,
    prefectureId: 6,
    name: '遊佐町',
  },
  {
    id: 107000,
    prefectureId: 7,
    name: '福島市',
  },
  {
    id: 107001,
    prefectureId: 7,
    name: '会津若松市',
  },
  {
    id: 107002,
    prefectureId: 7,
    name: '郡山市',
  },
  {
    id: 107003,
    prefectureId: 7,
    name: 'いわき市',
  },
  {
    id: 107004,
    prefectureId: 7,
    name: '白河市',
  },
  {
    id: 107005,
    prefectureId: 7,
    name: '須賀川市',
  },
  {
    id: 107006,
    prefectureId: 7,
    name: '喜多方市',
  },
  {
    id: 107007,
    prefectureId: 7,
    name: '相馬市',
  },
  {
    id: 107008,
    prefectureId: 7,
    name: '二本松市',
  },
  {
    id: 107009,
    prefectureId: 7,
    name: '田村市',
  },
  {
    id: 107010,
    prefectureId: 7,
    name: '南相馬市',
  },
  {
    id: 107011,
    prefectureId: 7,
    name: '伊達市',
  },
  {
    id: 107012,
    prefectureId: 7,
    name: '本宮市',
  },
  {
    id: 107013,
    prefectureId: 7,
    name: '桑折町',
  },
  {
    id: 107014,
    prefectureId: 7,
    name: '国見町',
  },
  {
    id: 107015,
    prefectureId: 7,
    name: '川俣町',
  },
  {
    id: 107016,
    prefectureId: 7,
    name: '大玉村',
  },
  {
    id: 107017,
    prefectureId: 7,
    name: '鏡石町',
  },
  {
    id: 107018,
    prefectureId: 7,
    name: '天栄村',
  },
  {
    id: 107019,
    prefectureId: 7,
    name: '下郷町',
  },
  {
    id: 107020,
    prefectureId: 7,
    name: '檜枝岐村',
  },
  {
    id: 107021,
    prefectureId: 7,
    name: '只見町',
  },
  {
    id: 107022,
    prefectureId: 7,
    name: '南会津町',
  },
  {
    id: 107023,
    prefectureId: 7,
    name: '北塩原村',
  },
  {
    id: 107024,
    prefectureId: 7,
    name: '西会津町',
  },
  {
    id: 107025,
    prefectureId: 7,
    name: '磐梯町',
  },
  {
    id: 107026,
    prefectureId: 7,
    name: '猪苗代町',
  },
  {
    id: 107027,
    prefectureId: 7,
    name: '会津坂下町',
  },
  {
    id: 107028,
    prefectureId: 7,
    name: '湯川村',
  },
  {
    id: 107029,
    prefectureId: 7,
    name: '柳津町',
  },
  {
    id: 107030,
    prefectureId: 7,
    name: '三島町',
  },
  {
    id: 107031,
    prefectureId: 7,
    name: '金山町',
  },
  {
    id: 107032,
    prefectureId: 7,
    name: '昭和村',
  },
  {
    id: 107033,
    prefectureId: 7,
    name: '会津美里町',
  },
  {
    id: 107034,
    prefectureId: 7,
    name: '西郷村',
  },
  {
    id: 107035,
    prefectureId: 7,
    name: '泉崎村',
  },
  {
    id: 107036,
    prefectureId: 7,
    name: '中島村',
  },
  {
    id: 107037,
    prefectureId: 7,
    name: '矢吹町',
  },
  {
    id: 107038,
    prefectureId: 7,
    name: '棚倉町',
  },
  {
    id: 107039,
    prefectureId: 7,
    name: '矢祭町',
  },
  {
    id: 107040,
    prefectureId: 7,
    name: '塙町',
  },
  {
    id: 107041,
    prefectureId: 7,
    name: '鮫川村',
  },
  {
    id: 107042,
    prefectureId: 7,
    name: '石川町',
  },
  {
    id: 107043,
    prefectureId: 7,
    name: '玉川村',
  },
  {
    id: 107044,
    prefectureId: 7,
    name: '平田村',
  },
  {
    id: 107045,
    prefectureId: 7,
    name: '浅川町',
  },
  {
    id: 107046,
    prefectureId: 7,
    name: '古殿町',
  },
  {
    id: 107047,
    prefectureId: 7,
    name: '三春町',
  },
  {
    id: 107048,
    prefectureId: 7,
    name: '小野町',
  },
  {
    id: 107049,
    prefectureId: 7,
    name: '広野町',
  },
  {
    id: 107050,
    prefectureId: 7,
    name: '楢葉町',
  },
  {
    id: 107051,
    prefectureId: 7,
    name: '富岡町',
  },
  {
    id: 107052,
    prefectureId: 7,
    name: '川内村',
  },
  {
    id: 107053,
    prefectureId: 7,
    name: '大熊町',
  },
  {
    id: 107054,
    prefectureId: 7,
    name: '双葉町',
  },
  {
    id: 107055,
    prefectureId: 7,
    name: '浪江町',
  },
  {
    id: 107056,
    prefectureId: 7,
    name: '葛尾村',
  },
  {
    id: 107057,
    prefectureId: 7,
    name: '新地町',
  },
  {
    id: 107058,
    prefectureId: 7,
    name: '飯舘村',
  },
  {
    id: 108000,
    prefectureId: 8,
    name: '水戸市',
  },
  {
    id: 108001,
    prefectureId: 8,
    name: '日立市',
  },
  {
    id: 108002,
    prefectureId: 8,
    name: '土浦市',
  },
  {
    id: 108003,
    prefectureId: 8,
    name: '古河市',
  },
  {
    id: 108004,
    prefectureId: 8,
    name: '石岡市',
  },
  {
    id: 108005,
    prefectureId: 8,
    name: '結城市',
  },
  {
    id: 108006,
    prefectureId: 8,
    name: '龍ケ崎市',
  },
  {
    id: 108007,
    prefectureId: 8,
    name: '下妻市',
  },
  {
    id: 108008,
    prefectureId: 8,
    name: '常総市',
  },
  {
    id: 108009,
    prefectureId: 8,
    name: '常陸太田市',
  },
  {
    id: 108010,
    prefectureId: 8,
    name: '高萩市',
  },
  {
    id: 108011,
    prefectureId: 8,
    name: '北茨城市',
  },
  {
    id: 108012,
    prefectureId: 8,
    name: '笠間市',
  },
  {
    id: 108013,
    prefectureId: 8,
    name: '取手市',
  },
  {
    id: 108014,
    prefectureId: 8,
    name: '牛久市',
  },
  {
    id: 108015,
    prefectureId: 8,
    name: 'つくば市',
  },
  {
    id: 108016,
    prefectureId: 8,
    name: 'ひたちなか市',
  },
  {
    id: 108017,
    prefectureId: 8,
    name: '鹿嶋市',
  },
  {
    id: 108018,
    prefectureId: 8,
    name: '潮来市',
  },
  {
    id: 108019,
    prefectureId: 8,
    name: '守谷市',
  },
  {
    id: 108020,
    prefectureId: 8,
    name: '常陸大宮市',
  },
  {
    id: 108021,
    prefectureId: 8,
    name: '那珂市',
  },
  {
    id: 108022,
    prefectureId: 8,
    name: '筑西市',
  },
  {
    id: 108023,
    prefectureId: 8,
    name: '坂東市',
  },
  {
    id: 108024,
    prefectureId: 8,
    name: '稲敷市',
  },
  {
    id: 108025,
    prefectureId: 8,
    name: 'かすみがうら市',
  },
  {
    id: 108026,
    prefectureId: 8,
    name: '桜川市',
  },
  {
    id: 108027,
    prefectureId: 8,
    name: '神栖市',
  },
  {
    id: 108028,
    prefectureId: 8,
    name: '行方市',
  },
  {
    id: 108029,
    prefectureId: 8,
    name: '鉾田市',
  },
  {
    id: 108030,
    prefectureId: 8,
    name: 'つくばみらい市',
  },
  {
    id: 108031,
    prefectureId: 8,
    name: '小美玉市',
  },
  {
    id: 108032,
    prefectureId: 8,
    name: '茨城町',
  },
  {
    id: 108033,
    prefectureId: 8,
    name: '大洗町',
  },
  {
    id: 108034,
    prefectureId: 8,
    name: '城里町',
  },
  {
    id: 108035,
    prefectureId: 8,
    name: '東海村',
  },
  {
    id: 108036,
    prefectureId: 8,
    name: '大子町',
  },
  {
    id: 108037,
    prefectureId: 8,
    name: '美浦村',
  },
  {
    id: 108038,
    prefectureId: 8,
    name: '阿見町',
  },
  {
    id: 108039,
    prefectureId: 8,
    name: '河内町',
  },
  {
    id: 108040,
    prefectureId: 8,
    name: '八千代町',
  },
  {
    id: 108041,
    prefectureId: 8,
    name: '五霞町',
  },
  {
    id: 108042,
    prefectureId: 8,
    name: '境町',
  },
  {
    id: 108043,
    prefectureId: 8,
    name: '利根町',
  },
  {
    id: 109000,
    prefectureId: 9,
    name: '宇都宮市',
  },
  {
    id: 109001,
    prefectureId: 9,
    name: '足利市',
  },
  {
    id: 109002,
    prefectureId: 9,
    name: '栃木市',
  },
  {
    id: 109003,
    prefectureId: 9,
    name: '佐野市',
  },
  {
    id: 109004,
    prefectureId: 9,
    name: '鹿沼市',
  },
  {
    id: 109005,
    prefectureId: 9,
    name: '日光市',
  },
  {
    id: 109006,
    prefectureId: 9,
    name: '小山市',
  },
  {
    id: 109007,
    prefectureId: 9,
    name: '真岡市',
  },
  {
    id: 109008,
    prefectureId: 9,
    name: '大田原市',
  },
  {
    id: 109009,
    prefectureId: 9,
    name: '矢板市',
  },
  {
    id: 109010,
    prefectureId: 9,
    name: '那須塩原市',
  },
  {
    id: 109011,
    prefectureId: 9,
    name: 'さくら市',
  },
  {
    id: 109012,
    prefectureId: 9,
    name: '那須烏山市',
  },
  {
    id: 109013,
    prefectureId: 9,
    name: '下野市',
  },
  {
    id: 109014,
    prefectureId: 9,
    name: '上三川町',
  },
  {
    id: 109015,
    prefectureId: 9,
    name: '益子町',
  },
  {
    id: 109016,
    prefectureId: 9,
    name: '茂木町',
  },
  {
    id: 109017,
    prefectureId: 9,
    name: '市貝町',
  },
  {
    id: 109018,
    prefectureId: 9,
    name: '芳賀町',
  },
  {
    id: 109019,
    prefectureId: 9,
    name: '壬生町',
  },
  {
    id: 109020,
    prefectureId: 9,
    name: '野木町',
  },
  {
    id: 109021,
    prefectureId: 9,
    name: '塩谷町',
  },
  {
    id: 109022,
    prefectureId: 9,
    name: '高根沢町',
  },
  {
    id: 109023,
    prefectureId: 9,
    name: '那須町',
  },
  {
    id: 109024,
    prefectureId: 9,
    name: '那珂川町',
  },
  {
    id: 110000,
    prefectureId: 10,
    name: '前橋市',
  },
  {
    id: 110001,
    prefectureId: 10,
    name: '高崎市',
  },
  {
    id: 110002,
    prefectureId: 10,
    name: '桐生市',
  },
  {
    id: 110003,
    prefectureId: 10,
    name: '伊勢崎市',
  },
  {
    id: 110004,
    prefectureId: 10,
    name: '太田市',
  },
  {
    id: 110005,
    prefectureId: 10,
    name: '沼田市',
  },
  {
    id: 110006,
    prefectureId: 10,
    name: '館林市',
  },
  {
    id: 110007,
    prefectureId: 10,
    name: '渋川市',
  },
  {
    id: 110008,
    prefectureId: 10,
    name: '藤岡市',
  },
  {
    id: 110009,
    prefectureId: 10,
    name: '富岡市',
  },
  {
    id: 110010,
    prefectureId: 10,
    name: '安中市',
  },
  {
    id: 110011,
    prefectureId: 10,
    name: 'みどり市',
  },
  {
    id: 110012,
    prefectureId: 10,
    name: '榛東村',
  },
  {
    id: 110013,
    prefectureId: 10,
    name: '吉岡町',
  },
  {
    id: 110014,
    prefectureId: 10,
    name: '上野村',
  },
  {
    id: 110015,
    prefectureId: 10,
    name: '神流町',
  },
  {
    id: 110016,
    prefectureId: 10,
    name: '下仁田町',
  },
  {
    id: 110017,
    prefectureId: 10,
    name: '南牧村',
  },
  {
    id: 110018,
    prefectureId: 10,
    name: '甘楽町',
  },
  {
    id: 110019,
    prefectureId: 10,
    name: '中之条町',
  },
  {
    id: 110020,
    prefectureId: 10,
    name: '長野原町',
  },
  {
    id: 110021,
    prefectureId: 10,
    name: '嬬恋村',
  },
  {
    id: 110022,
    prefectureId: 10,
    name: '草津町',
  },
  {
    id: 110023,
    prefectureId: 10,
    name: '高山村',
  },
  {
    id: 110024,
    prefectureId: 10,
    name: '東吾妻町',
  },
  {
    id: 110025,
    prefectureId: 10,
    name: '片品村',
  },
  {
    id: 110026,
    prefectureId: 10,
    name: '川場村',
  },
  {
    id: 110027,
    prefectureId: 10,
    name: '昭和村',
  },
  {
    id: 110028,
    prefectureId: 10,
    name: 'みなかみ町',
  },
  {
    id: 110029,
    prefectureId: 10,
    name: '玉村町',
  },
  {
    id: 110030,
    prefectureId: 10,
    name: '板倉町',
  },
  {
    id: 110031,
    prefectureId: 10,
    name: '明和町',
  },
  {
    id: 110032,
    prefectureId: 10,
    name: '千代田町',
  },
  {
    id: 110033,
    prefectureId: 10,
    name: '大泉町',
  },
  {
    id: 110034,
    prefectureId: 10,
    name: '邑楽町',
  },
  {
    id: 111000,
    prefectureId: 11,
    name: 'さいたま市',
  },
  {
    id: 111001,
    prefectureId: 11,
    name: '川越市',
  },
  {
    id: 111002,
    prefectureId: 11,
    name: '熊谷市',
  },
  {
    id: 111003,
    prefectureId: 11,
    name: '川口市',
  },
  {
    id: 111004,
    prefectureId: 11,
    name: '行田市',
  },
  {
    id: 111005,
    prefectureId: 11,
    name: '秩父市',
  },
  {
    id: 111006,
    prefectureId: 11,
    name: '所沢市',
  },
  {
    id: 111007,
    prefectureId: 11,
    name: '飯能市',
  },
  {
    id: 111008,
    prefectureId: 11,
    name: '加須市',
  },
  {
    id: 111009,
    prefectureId: 11,
    name: '本庄市',
  },
  {
    id: 111010,
    prefectureId: 11,
    name: '東松山市',
  },
  {
    id: 111011,
    prefectureId: 11,
    name: '春日部市',
  },
  {
    id: 111012,
    prefectureId: 11,
    name: '狭山市',
  },
  {
    id: 111013,
    prefectureId: 11,
    name: '羽生市',
  },
  {
    id: 111014,
    prefectureId: 11,
    name: '鴻巣市',
  },
  {
    id: 111015,
    prefectureId: 11,
    name: '深谷市',
  },
  {
    id: 111016,
    prefectureId: 11,
    name: '上尾市',
  },
  {
    id: 111017,
    prefectureId: 11,
    name: '草加市',
  },
  {
    id: 111018,
    prefectureId: 11,
    name: '越谷市',
  },
  {
    id: 111019,
    prefectureId: 11,
    name: '蕨市',
  },
  {
    id: 111020,
    prefectureId: 11,
    name: '戸田市',
  },
  {
    id: 111021,
    prefectureId: 11,
    name: '入間市',
  },
  {
    id: 111022,
    prefectureId: 11,
    name: '朝霞市',
  },
  {
    id: 111023,
    prefectureId: 11,
    name: '志木市',
  },
  {
    id: 111024,
    prefectureId: 11,
    name: '和光市',
  },
  {
    id: 111025,
    prefectureId: 11,
    name: '新座市',
  },
  {
    id: 111026,
    prefectureId: 11,
    name: '桶川市',
  },
  {
    id: 111027,
    prefectureId: 11,
    name: '久喜市',
  },
  {
    id: 111028,
    prefectureId: 11,
    name: '北本市',
  },
  {
    id: 111029,
    prefectureId: 11,
    name: '八潮市',
  },
  {
    id: 111030,
    prefectureId: 11,
    name: '富士見市',
  },
  {
    id: 111031,
    prefectureId: 11,
    name: '三郷市',
  },
  {
    id: 111032,
    prefectureId: 11,
    name: '蓮田市',
  },
  {
    id: 111033,
    prefectureId: 11,
    name: '坂戸市',
  },
  {
    id: 111034,
    prefectureId: 11,
    name: '幸手市',
  },
  {
    id: 111035,
    prefectureId: 11,
    name: '鶴ヶ島市',
  },
  {
    id: 111036,
    prefectureId: 11,
    name: '日高市',
  },
  {
    id: 111037,
    prefectureId: 11,
    name: '吉川市',
  },
  {
    id: 111038,
    prefectureId: 11,
    name: 'ふじみ野市',
  },
  {
    id: 111039,
    prefectureId: 11,
    name: '白岡市',
  },
  {
    id: 111040,
    prefectureId: 11,
    name: '伊奈町',
  },
  {
    id: 111041,
    prefectureId: 11,
    name: '三芳町',
  },
  {
    id: 111042,
    prefectureId: 11,
    name: '毛呂山町',
  },
  {
    id: 111043,
    prefectureId: 11,
    name: '越生町',
  },
  {
    id: 111044,
    prefectureId: 11,
    name: '滑川町',
  },
  {
    id: 111045,
    prefectureId: 11,
    name: '嵐山町',
  },
  {
    id: 111046,
    prefectureId: 11,
    name: '小川町',
  },
  {
    id: 111047,
    prefectureId: 11,
    name: '川島町',
  },
  {
    id: 111048,
    prefectureId: 11,
    name: '吉見町',
  },
  {
    id: 111049,
    prefectureId: 11,
    name: '鳩山町',
  },
  {
    id: 111050,
    prefectureId: 11,
    name: 'ときがわ町',
  },
  {
    id: 111051,
    prefectureId: 11,
    name: '横瀬町',
  },
  {
    id: 111052,
    prefectureId: 11,
    name: '皆野町',
  },
  {
    id: 111053,
    prefectureId: 11,
    name: '長瀞町',
  },
  {
    id: 111054,
    prefectureId: 11,
    name: '小鹿野町',
  },
  {
    id: 111055,
    prefectureId: 11,
    name: '東秩父村',
  },
  {
    id: 111056,
    prefectureId: 11,
    name: '美里町',
  },
  {
    id: 111057,
    prefectureId: 11,
    name: '神川町',
  },
  {
    id: 111058,
    prefectureId: 11,
    name: '上里町',
  },
  {
    id: 111059,
    prefectureId: 11,
    name: '寄居町',
  },
  {
    id: 111060,
    prefectureId: 11,
    name: '宮代町',
  },
  {
    id: 111061,
    prefectureId: 11,
    name: '杉戸町',
  },
  {
    id: 111062,
    prefectureId: 11,
    name: '松伏町',
  },
  {
    id: 112000,
    prefectureId: 12,
    name: '千葉市',
  },
  {
    id: 112001,
    prefectureId: 12,
    name: '銚子市',
  },
  {
    id: 112002,
    prefectureId: 12,
    name: '市川市',
  },
  {
    id: 112003,
    prefectureId: 12,
    name: '船橋市',
  },
  {
    id: 112004,
    prefectureId: 12,
    name: '館山市',
  },
  {
    id: 112005,
    prefectureId: 12,
    name: '木更津市',
  },
  {
    id: 112006,
    prefectureId: 12,
    name: '松戸市',
  },
  {
    id: 112007,
    prefectureId: 12,
    name: '野田市',
  },
  {
    id: 112008,
    prefectureId: 12,
    name: '茂原市',
  },
  {
    id: 112009,
    prefectureId: 12,
    name: '成田市',
  },
  {
    id: 112010,
    prefectureId: 12,
    name: '佐倉市',
  },
  {
    id: 112011,
    prefectureId: 12,
    name: '東金市',
  },
  {
    id: 112012,
    prefectureId: 12,
    name: '旭市',
  },
  {
    id: 112013,
    prefectureId: 12,
    name: '習志野市',
  },
  {
    id: 112014,
    prefectureId: 12,
    name: '柏市',
  },
  {
    id: 112015,
    prefectureId: 12,
    name: '勝浦市',
  },
  {
    id: 112016,
    prefectureId: 12,
    name: '市原市',
  },
  {
    id: 112017,
    prefectureId: 12,
    name: '流山市',
  },
  {
    id: 112018,
    prefectureId: 12,
    name: '八千代市',
  },
  {
    id: 112019,
    prefectureId: 12,
    name: '我孫子市',
  },
  {
    id: 112020,
    prefectureId: 12,
    name: '鴨川市',
  },
  {
    id: 112021,
    prefectureId: 12,
    name: '鎌ケ谷市',
  },
  {
    id: 112022,
    prefectureId: 12,
    name: '君津市',
  },
  {
    id: 112023,
    prefectureId: 12,
    name: '富津市',
  },
  {
    id: 112024,
    prefectureId: 12,
    name: '浦安市',
  },
  {
    id: 112025,
    prefectureId: 12,
    name: '四街道市',
  },
  {
    id: 112026,
    prefectureId: 12,
    name: '袖ケ浦市',
  },
  {
    id: 112027,
    prefectureId: 12,
    name: '八街市',
  },
  {
    id: 112028,
    prefectureId: 12,
    name: '印西市',
  },
  {
    id: 112029,
    prefectureId: 12,
    name: '白井市',
  },
  {
    id: 112030,
    prefectureId: 12,
    name: '富里市',
  },
  {
    id: 112031,
    prefectureId: 12,
    name: '南房総市',
  },
  {
    id: 112032,
    prefectureId: 12,
    name: '匝瑳市',
  },
  {
    id: 112033,
    prefectureId: 12,
    name: '香取市',
  },
  {
    id: 112034,
    prefectureId: 12,
    name: '山武市',
  },
  {
    id: 112035,
    prefectureId: 12,
    name: 'いすみ市',
  },
  {
    id: 112036,
    prefectureId: 12,
    name: '大網白里市',
  },
  {
    id: 112037,
    prefectureId: 12,
    name: '酒々井町',
  },
  {
    id: 112038,
    prefectureId: 12,
    name: '栄町',
  },
  {
    id: 112039,
    prefectureId: 12,
    name: '神崎町',
  },
  {
    id: 112040,
    prefectureId: 12,
    name: '多古町',
  },
  {
    id: 112041,
    prefectureId: 12,
    name: '東庄町',
  },
  {
    id: 112042,
    prefectureId: 12,
    name: '九十九里町',
  },
  {
    id: 112043,
    prefectureId: 12,
    name: '芝山町',
  },
  {
    id: 112044,
    prefectureId: 12,
    name: '横芝光町',
  },
  {
    id: 112045,
    prefectureId: 12,
    name: '一宮町',
  },
  {
    id: 112046,
    prefectureId: 12,
    name: '睦沢町',
  },
  {
    id: 112047,
    prefectureId: 12,
    name: '長生村',
  },
  {
    id: 112048,
    prefectureId: 12,
    name: '白子町',
  },
  {
    id: 112049,
    prefectureId: 12,
    name: '長柄町',
  },
  {
    id: 112050,
    prefectureId: 12,
    name: '長南町',
  },
  {
    id: 112051,
    prefectureId: 12,
    name: '大多喜町',
  },
  {
    id: 112052,
    prefectureId: 12,
    name: '御宿町',
  },
  {
    id: 112053,
    prefectureId: 12,
    name: '鋸南町',
  },
  {
    id: 113000,
    prefectureId: 13,
    name: '千代田区',
  },
  {
    id: 113001,
    prefectureId: 13,
    name: '中央区',
  },
  {
    id: 113002,
    prefectureId: 13,
    name: '港区',
  },
  {
    id: 113003,
    prefectureId: 13,
    name: '新宿区',
  },
  {
    id: 113004,
    prefectureId: 13,
    name: '文京区',
  },
  {
    id: 113005,
    prefectureId: 13,
    name: '台東区',
  },
  {
    id: 113006,
    prefectureId: 13,
    name: '墨田区',
  },
  {
    id: 113007,
    prefectureId: 13,
    name: '江東区',
  },
  {
    id: 113008,
    prefectureId: 13,
    name: '品川区',
  },
  {
    id: 113009,
    prefectureId: 13,
    name: '目黒区',
  },
  {
    id: 113010,
    prefectureId: 13,
    name: '大田区',
  },
  {
    id: 113011,
    prefectureId: 13,
    name: '世田谷区',
  },
  {
    id: 113012,
    prefectureId: 13,
    name: '渋谷区',
  },
  {
    id: 113013,
    prefectureId: 13,
    name: '中野区',
  },
  {
    id: 113014,
    prefectureId: 13,
    name: '杉並区',
  },
  {
    id: 113015,
    prefectureId: 13,
    name: '豊島区',
  },
  {
    id: 113016,
    prefectureId: 13,
    name: '北区',
  },
  {
    id: 113017,
    prefectureId: 13,
    name: '荒川区',
  },
  {
    id: 113018,
    prefectureId: 13,
    name: '板橋区',
  },
  {
    id: 113019,
    prefectureId: 13,
    name: '練馬区',
  },
  {
    id: 113020,
    prefectureId: 13,
    name: '足立区',
  },
  {
    id: 113021,
    prefectureId: 13,
    name: '葛飾区',
  },
  {
    id: 113022,
    prefectureId: 13,
    name: '江戸川区',
  },
  {
    id: 113023,
    prefectureId: 13,
    name: '八王子市',
  },
  {
    id: 113024,
    prefectureId: 13,
    name: '立川市',
  },
  {
    id: 113025,
    prefectureId: 13,
    name: '武蔵野市',
  },
  {
    id: 113026,
    prefectureId: 13,
    name: '三鷹市',
  },
  {
    id: 113027,
    prefectureId: 13,
    name: '青梅市',
  },
  {
    id: 113028,
    prefectureId: 13,
    name: '府中市',
  },
  {
    id: 113029,
    prefectureId: 13,
    name: '昭島市',
  },
  {
    id: 113030,
    prefectureId: 13,
    name: '調布市',
  },
  {
    id: 113031,
    prefectureId: 13,
    name: '町田市',
  },
  {
    id: 113032,
    prefectureId: 13,
    name: '小金井市',
  },
  {
    id: 113033,
    prefectureId: 13,
    name: '小平市',
  },
  {
    id: 113034,
    prefectureId: 13,
    name: '日野市',
  },
  {
    id: 113035,
    prefectureId: 13,
    name: '東村山市',
  },
  {
    id: 113036,
    prefectureId: 13,
    name: '国分寺市',
  },
  {
    id: 113037,
    prefectureId: 13,
    name: '国立市',
  },
  {
    id: 113038,
    prefectureId: 13,
    name: '福生市',
  },
  {
    id: 113039,
    prefectureId: 13,
    name: '狛江市',
  },
  {
    id: 113040,
    prefectureId: 13,
    name: '東大和市',
  },
  {
    id: 113041,
    prefectureId: 13,
    name: '清瀬市',
  },
  {
    id: 113042,
    prefectureId: 13,
    name: '東久留米市',
  },
  {
    id: 113043,
    prefectureId: 13,
    name: '武蔵村山市',
  },
  {
    id: 113044,
    prefectureId: 13,
    name: '多摩市',
  },
  {
    id: 113045,
    prefectureId: 13,
    name: '稲城市',
  },
  {
    id: 113046,
    prefectureId: 13,
    name: '羽村市',
  },
  {
    id: 113047,
    prefectureId: 13,
    name: 'あきる野市',
  },
  {
    id: 113048,
    prefectureId: 13,
    name: '西東京市',
  },
  {
    id: 113049,
    prefectureId: 13,
    name: '瑞穂町',
  },
  {
    id: 113050,
    prefectureId: 13,
    name: '日の出町',
  },
  {
    id: 113051,
    prefectureId: 13,
    name: '檜原村',
  },
  {
    id: 113052,
    prefectureId: 13,
    name: '奥多摩町',
  },
  {
    id: 113053,
    prefectureId: 13,
    name: '大島町',
  },
  {
    id: 113054,
    prefectureId: 13,
    name: '利島村',
  },
  {
    id: 113055,
    prefectureId: 13,
    name: '新島村',
  },
  {
    id: 113056,
    prefectureId: 13,
    name: '神津島村',
  },
  {
    id: 113057,
    prefectureId: 13,
    name: '三宅村',
  },
  {
    id: 113058,
    prefectureId: 13,
    name: '御蔵島村',
  },
  {
    id: 113059,
    prefectureId: 13,
    name: '八丈町',
  },
  {
    id: 113060,
    prefectureId: 13,
    name: '青ヶ島村',
  },
  {
    id: 113061,
    prefectureId: 13,
    name: '小笠原村',
  },
  {
    id: 114000,
    prefectureId: 14,
    name: '横浜市',
  },
  {
    id: 114001,
    prefectureId: 14,
    name: '川崎市',
  },
  {
    id: 114002,
    prefectureId: 14,
    name: '相模原市',
  },
  {
    id: 114003,
    prefectureId: 14,
    name: '横須賀市',
  },
  {
    id: 114004,
    prefectureId: 14,
    name: '平塚市',
  },
  {
    id: 114005,
    prefectureId: 14,
    name: '鎌倉市',
  },
  {
    id: 114006,
    prefectureId: 14,
    name: '藤沢市',
  },
  {
    id: 114007,
    prefectureId: 14,
    name: '小田原市',
  },
  {
    id: 114008,
    prefectureId: 14,
    name: '茅ヶ崎市',
  },
  {
    id: 114009,
    prefectureId: 14,
    name: '逗子市',
  },
  {
    id: 114010,
    prefectureId: 14,
    name: '三浦市',
  },
  {
    id: 114011,
    prefectureId: 14,
    name: '秦野市',
  },
  {
    id: 114012,
    prefectureId: 14,
    name: '厚木市',
  },
  {
    id: 114013,
    prefectureId: 14,
    name: '大和市',
  },
  {
    id: 114014,
    prefectureId: 14,
    name: '伊勢原市',
  },
  {
    id: 114015,
    prefectureId: 14,
    name: '海老名市',
  },
  {
    id: 114016,
    prefectureId: 14,
    name: '座間市',
  },
  {
    id: 114017,
    prefectureId: 14,
    name: '南足柄市',
  },
  {
    id: 114018,
    prefectureId: 14,
    name: '綾瀬市',
  },
  {
    id: 114019,
    prefectureId: 14,
    name: '葉山町',
  },
  {
    id: 114020,
    prefectureId: 14,
    name: '寒川町',
  },
  {
    id: 114021,
    prefectureId: 14,
    name: '大磯町',
  },
  {
    id: 114022,
    prefectureId: 14,
    name: '二宮町',
  },
  {
    id: 114023,
    prefectureId: 14,
    name: '中井町',
  },
  {
    id: 114024,
    prefectureId: 14,
    name: '大井町',
  },
  {
    id: 114025,
    prefectureId: 14,
    name: '松田町',
  },
  {
    id: 114026,
    prefectureId: 14,
    name: '山北町',
  },
  {
    id: 114027,
    prefectureId: 14,
    name: '開成町',
  },
  {
    id: 114028,
    prefectureId: 14,
    name: '箱根町',
  },
  {
    id: 114029,
    prefectureId: 14,
    name: '真鶴町',
  },
  {
    id: 114030,
    prefectureId: 14,
    name: '湯河原町',
  },
  {
    id: 114031,
    prefectureId: 14,
    name: '愛川町',
  },
  {
    id: 114032,
    prefectureId: 14,
    name: '清川村',
  },
  {
    id: 115000,
    prefectureId: 15,
    name: '新潟市',
  },
  {
    id: 115001,
    prefectureId: 15,
    name: '長岡市',
  },
  {
    id: 115002,
    prefectureId: 15,
    name: '三条市',
  },
  {
    id: 115003,
    prefectureId: 15,
    name: '柏崎市',
  },
  {
    id: 115004,
    prefectureId: 15,
    name: '新発田市',
  },
  {
    id: 115005,
    prefectureId: 15,
    name: '小千谷市',
  },
  {
    id: 115006,
    prefectureId: 15,
    name: '加茂市',
  },
  {
    id: 115007,
    prefectureId: 15,
    name: '十日町市',
  },
  {
    id: 115008,
    prefectureId: 15,
    name: '見附市',
  },
  {
    id: 115009,
    prefectureId: 15,
    name: '村上市',
  },
  {
    id: 115010,
    prefectureId: 15,
    name: '燕市',
  },
  {
    id: 115011,
    prefectureId: 15,
    name: '糸魚川市',
  },
  {
    id: 115012,
    prefectureId: 15,
    name: '妙高市',
  },
  {
    id: 115013,
    prefectureId: 15,
    name: '五泉市',
  },
  {
    id: 115014,
    prefectureId: 15,
    name: '上越市',
  },
  {
    id: 115015,
    prefectureId: 15,
    name: '阿賀野市',
  },
  {
    id: 115016,
    prefectureId: 15,
    name: '佐渡市',
  },
  {
    id: 115017,
    prefectureId: 15,
    name: '魚沼市',
  },
  {
    id: 115018,
    prefectureId: 15,
    name: '南魚沼市',
  },
  {
    id: 115019,
    prefectureId: 15,
    name: '胎内市',
  },
  {
    id: 115020,
    prefectureId: 15,
    name: '聖籠町',
  },
  {
    id: 115021,
    prefectureId: 15,
    name: '弥彦村',
  },
  {
    id: 115022,
    prefectureId: 15,
    name: '田上町',
  },
  {
    id: 115023,
    prefectureId: 15,
    name: '阿賀町',
  },
  {
    id: 115024,
    prefectureId: 15,
    name: '出雲崎町',
  },
  {
    id: 115025,
    prefectureId: 15,
    name: '湯沢町',
  },
  {
    id: 115026,
    prefectureId: 15,
    name: '津南町',
  },
  {
    id: 115027,
    prefectureId: 15,
    name: '刈羽村',
  },
  {
    id: 115028,
    prefectureId: 15,
    name: '関川村',
  },
  {
    id: 115029,
    prefectureId: 15,
    name: '粟島浦村',
  },
  {
    id: 116000,
    prefectureId: 16,
    name: '富山市',
  },
  {
    id: 116001,
    prefectureId: 16,
    name: '高岡市',
  },
  {
    id: 116002,
    prefectureId: 16,
    name: '魚津市',
  },
  {
    id: 116003,
    prefectureId: 16,
    name: '氷見市',
  },
  {
    id: 116004,
    prefectureId: 16,
    name: '滑川市',
  },
  {
    id: 116005,
    prefectureId: 16,
    name: '黒部市',
  },
  {
    id: 116006,
    prefectureId: 16,
    name: '砺波市',
  },
  {
    id: 116007,
    prefectureId: 16,
    name: '小矢部市',
  },
  {
    id: 116008,
    prefectureId: 16,
    name: '南砺市',
  },
  {
    id: 116009,
    prefectureId: 16,
    name: '射水市',
  },
  {
    id: 116010,
    prefectureId: 16,
    name: '舟橋村',
  },
  {
    id: 116011,
    prefectureId: 16,
    name: '上市町',
  },
  {
    id: 116012,
    prefectureId: 16,
    name: '立山町',
  },
  {
    id: 116013,
    prefectureId: 16,
    name: '入善町',
  },
  {
    id: 116014,
    prefectureId: 16,
    name: '朝日町',
  },
  {
    id: 117000,
    prefectureId: 17,
    name: '金沢市',
  },
  {
    id: 117001,
    prefectureId: 17,
    name: '七尾市',
  },
  {
    id: 117002,
    prefectureId: 17,
    name: '小松市',
  },
  {
    id: 117003,
    prefectureId: 17,
    name: '輪島市',
  },
  {
    id: 117004,
    prefectureId: 17,
    name: '珠洲市',
  },
  {
    id: 117005,
    prefectureId: 17,
    name: '加賀市',
  },
  {
    id: 117006,
    prefectureId: 17,
    name: '羽咋市',
  },
  {
    id: 117007,
    prefectureId: 17,
    name: 'かほく市',
  },
  {
    id: 117008,
    prefectureId: 17,
    name: '白山市',
  },
  {
    id: 117009,
    prefectureId: 17,
    name: '能美市',
  },
  {
    id: 117010,
    prefectureId: 17,
    name: '野々市市',
  },
  {
    id: 117011,
    prefectureId: 17,
    name: '川北町',
  },
  {
    id: 117012,
    prefectureId: 17,
    name: '津幡町',
  },
  {
    id: 117013,
    prefectureId: 17,
    name: '内灘町',
  },
  {
    id: 117014,
    prefectureId: 17,
    name: '志賀町',
  },
  {
    id: 117015,
    prefectureId: 17,
    name: '宝達志水町',
  },
  {
    id: 117016,
    prefectureId: 17,
    name: '中能登町',
  },
  {
    id: 117017,
    prefectureId: 17,
    name: '穴水町',
  },
  {
    id: 117018,
    prefectureId: 17,
    name: '能登町',
  },
  {
    id: 118000,
    prefectureId: 18,
    name: '福井市',
  },
  {
    id: 118001,
    prefectureId: 18,
    name: '敦賀市',
  },
  {
    id: 118002,
    prefectureId: 18,
    name: '小浜市',
  },
  {
    id: 118003,
    prefectureId: 18,
    name: '大野市',
  },
  {
    id: 118004,
    prefectureId: 18,
    name: '勝山市',
  },
  {
    id: 118005,
    prefectureId: 18,
    name: '鯖江市',
  },
  {
    id: 118006,
    prefectureId: 18,
    name: 'あわら市',
  },
  {
    id: 118007,
    prefectureId: 18,
    name: '越前市',
  },
  {
    id: 118008,
    prefectureId: 18,
    name: '坂井市',
  },
  {
    id: 118009,
    prefectureId: 18,
    name: '永平寺町',
  },
  {
    id: 118010,
    prefectureId: 18,
    name: '池田町',
  },
  {
    id: 118011,
    prefectureId: 18,
    name: '南越前町',
  },
  {
    id: 118012,
    prefectureId: 18,
    name: '越前町',
  },
  {
    id: 118013,
    prefectureId: 18,
    name: '美浜町',
  },
  {
    id: 118014,
    prefectureId: 18,
    name: '高浜町',
  },
  {
    id: 118015,
    prefectureId: 18,
    name: 'おおい町',
  },
  {
    id: 118016,
    prefectureId: 18,
    name: '若狭町',
  },
  {
    id: 119000,
    prefectureId: 19,
    name: '甲府市',
  },
  {
    id: 119001,
    prefectureId: 19,
    name: '富士吉田市',
  },
  {
    id: 119002,
    prefectureId: 19,
    name: '都留市',
  },
  {
    id: 119003,
    prefectureId: 19,
    name: '山梨市',
  },
  {
    id: 119004,
    prefectureId: 19,
    name: '大月市',
  },
  {
    id: 119005,
    prefectureId: 19,
    name: '韮崎市',
  },
  {
    id: 119006,
    prefectureId: 19,
    name: '南アルプス市',
  },
  {
    id: 119007,
    prefectureId: 19,
    name: '北杜市',
  },
  {
    id: 119008,
    prefectureId: 19,
    name: '甲斐市',
  },
  {
    id: 119009,
    prefectureId: 19,
    name: '笛吹市',
  },
  {
    id: 119010,
    prefectureId: 19,
    name: '上野原市',
  },
  {
    id: 119011,
    prefectureId: 19,
    name: '甲州市',
  },
  {
    id: 119012,
    prefectureId: 19,
    name: '中央市',
  },
  {
    id: 119013,
    prefectureId: 19,
    name: '市川三郷町',
  },
  {
    id: 119014,
    prefectureId: 19,
    name: '早川町',
  },
  {
    id: 119015,
    prefectureId: 19,
    name: '身延町',
  },
  {
    id: 119016,
    prefectureId: 19,
    name: '南部町',
  },
  {
    id: 119017,
    prefectureId: 19,
    name: '富士川町',
  },
  {
    id: 119018,
    prefectureId: 19,
    name: '昭和町',
  },
  {
    id: 119019,
    prefectureId: 19,
    name: '道志村',
  },
  {
    id: 119020,
    prefectureId: 19,
    name: '西桂町',
  },
  {
    id: 119021,
    prefectureId: 19,
    name: '忍野村',
  },
  {
    id: 119022,
    prefectureId: 19,
    name: '山中湖村',
  },
  {
    id: 119023,
    prefectureId: 19,
    name: '鳴沢村',
  },
  {
    id: 119024,
    prefectureId: 19,
    name: '富士河口湖町',
  },
  {
    id: 119025,
    prefectureId: 19,
    name: '小菅村',
  },
  {
    id: 119026,
    prefectureId: 19,
    name: '丹波山村',
  },
  {
    id: 120000,
    prefectureId: 20,
    name: '長野市',
  },
  {
    id: 120001,
    prefectureId: 20,
    name: '松本市',
  },
  {
    id: 120002,
    prefectureId: 20,
    name: '上田市',
  },
  {
    id: 120003,
    prefectureId: 20,
    name: '岡谷市',
  },
  {
    id: 120004,
    prefectureId: 20,
    name: '飯田市',
  },
  {
    id: 120005,
    prefectureId: 20,
    name: '諏訪市',
  },
  {
    id: 120006,
    prefectureId: 20,
    name: '須坂市',
  },
  {
    id: 120007,
    prefectureId: 20,
    name: '小諸市',
  },
  {
    id: 120008,
    prefectureId: 20,
    name: '伊那市',
  },
  {
    id: 120009,
    prefectureId: 20,
    name: '駒ヶ根市',
  },
  {
    id: 120010,
    prefectureId: 20,
    name: '中野市',
  },
  {
    id: 120011,
    prefectureId: 20,
    name: '大町市',
  },
  {
    id: 120012,
    prefectureId: 20,
    name: '飯山市',
  },
  {
    id: 120013,
    prefectureId: 20,
    name: '茅野市',
  },
  {
    id: 120014,
    prefectureId: 20,
    name: '塩尻市',
  },
  {
    id: 120015,
    prefectureId: 20,
    name: '佐久市',
  },
  {
    id: 120016,
    prefectureId: 20,
    name: '千曲市',
  },
  {
    id: 120017,
    prefectureId: 20,
    name: '東御市',
  },
  {
    id: 120018,
    prefectureId: 20,
    name: '安曇野市',
  },
  {
    id: 120019,
    prefectureId: 20,
    name: '小海町',
  },
  {
    id: 120020,
    prefectureId: 20,
    name: '川上村',
  },
  {
    id: 120021,
    prefectureId: 20,
    name: '南牧村',
  },
  {
    id: 120022,
    prefectureId: 20,
    name: '南相木村',
  },
  {
    id: 120023,
    prefectureId: 20,
    name: '北相木村',
  },
  {
    id: 120024,
    prefectureId: 20,
    name: '佐久穂町',
  },
  {
    id: 120025,
    prefectureId: 20,
    name: '軽井沢町',
  },
  {
    id: 120026,
    prefectureId: 20,
    name: '御代田町',
  },
  {
    id: 120027,
    prefectureId: 20,
    name: '立科町',
  },
  {
    id: 120028,
    prefectureId: 20,
    name: '青木村',
  },
  {
    id: 120029,
    prefectureId: 20,
    name: '長和町',
  },
  {
    id: 120030,
    prefectureId: 20,
    name: '下諏訪町',
  },
  {
    id: 120031,
    prefectureId: 20,
    name: '富士見町',
  },
  {
    id: 120032,
    prefectureId: 20,
    name: '原村',
  },
  {
    id: 120033,
    prefectureId: 20,
    name: '辰野町',
  },
  {
    id: 120034,
    prefectureId: 20,
    name: '箕輪町',
  },
  {
    id: 120035,
    prefectureId: 20,
    name: '飯島町',
  },
  {
    id: 120036,
    prefectureId: 20,
    name: '南箕輪村',
  },
  {
    id: 120037,
    prefectureId: 20,
    name: '中川村',
  },
  {
    id: 120038,
    prefectureId: 20,
    name: '宮田村',
  },
  {
    id: 120039,
    prefectureId: 20,
    name: '松川町',
  },
  {
    id: 120040,
    prefectureId: 20,
    name: '高森町',
  },
  {
    id: 120041,
    prefectureId: 20,
    name: '阿南町',
  },
  {
    id: 120042,
    prefectureId: 20,
    name: '阿智村',
  },
  {
    id: 120043,
    prefectureId: 20,
    name: '平谷村',
  },
  {
    id: 120044,
    prefectureId: 20,
    name: '根羽村',
  },
  {
    id: 120045,
    prefectureId: 20,
    name: '下條村',
  },
  {
    id: 120046,
    prefectureId: 20,
    name: '売木村',
  },
  {
    id: 120047,
    prefectureId: 20,
    name: '天龍村',
  },
  {
    id: 120048,
    prefectureId: 20,
    name: '泰阜村',
  },
  {
    id: 120049,
    prefectureId: 20,
    name: '喬木村',
  },
  {
    id: 120050,
    prefectureId: 20,
    name: '豊丘村',
  },
  {
    id: 120051,
    prefectureId: 20,
    name: '大鹿村',
  },
  {
    id: 120052,
    prefectureId: 20,
    name: '上松町',
  },
  {
    id: 120053,
    prefectureId: 20,
    name: '南木曽町',
  },
  {
    id: 120054,
    prefectureId: 20,
    name: '木祖村',
  },
  {
    id: 120055,
    prefectureId: 20,
    name: '王滝村',
  },
  {
    id: 120056,
    prefectureId: 20,
    name: '大桑村',
  },
  {
    id: 120057,
    prefectureId: 20,
    name: '木曽町',
  },
  {
    id: 120058,
    prefectureId: 20,
    name: '麻績村',
  },
  {
    id: 120059,
    prefectureId: 20,
    name: '生坂村',
  },
  {
    id: 120060,
    prefectureId: 20,
    name: '山形村',
  },
  {
    id: 120061,
    prefectureId: 20,
    name: '朝日村',
  },
  {
    id: 120062,
    prefectureId: 20,
    name: '筑北村',
  },
  {
    id: 120063,
    prefectureId: 20,
    name: '池田町',
  },
  {
    id: 120064,
    prefectureId: 20,
    name: '松川村',
  },
  {
    id: 120065,
    prefectureId: 20,
    name: '白馬村',
  },
  {
    id: 120066,
    prefectureId: 20,
    name: '小谷村',
  },
  {
    id: 120067,
    prefectureId: 20,
    name: '坂城町',
  },
  {
    id: 120068,
    prefectureId: 20,
    name: '小布施町',
  },
  {
    id: 120069,
    prefectureId: 20,
    name: '高山村',
  },
  {
    id: 120070,
    prefectureId: 20,
    name: '山ノ内町',
  },
  {
    id: 120071,
    prefectureId: 20,
    name: '木島平村',
  },
  {
    id: 120072,
    prefectureId: 20,
    name: '野沢温泉村',
  },
  {
    id: 120073,
    prefectureId: 20,
    name: '信濃町',
  },
  {
    id: 120074,
    prefectureId: 20,
    name: '小川村',
  },
  {
    id: 120075,
    prefectureId: 20,
    name: '飯綱町',
  },
  {
    id: 120076,
    prefectureId: 20,
    name: '栄村',
  },
  {
    id: 121000,
    prefectureId: 21,
    name: '岐阜市',
  },
  {
    id: 121001,
    prefectureId: 21,
    name: '大垣市',
  },
  {
    id: 121002,
    prefectureId: 21,
    name: '高山市',
  },
  {
    id: 121003,
    prefectureId: 21,
    name: '多治見市',
  },
  {
    id: 121004,
    prefectureId: 21,
    name: '関市',
  },
  {
    id: 121005,
    prefectureId: 21,
    name: '中津川市',
  },
  {
    id: 121006,
    prefectureId: 21,
    name: '美濃市',
  },
  {
    id: 121007,
    prefectureId: 21,
    name: '瑞浪市',
  },
  {
    id: 121008,
    prefectureId: 21,
    name: '羽島市',
  },
  {
    id: 121009,
    prefectureId: 21,
    name: '恵那市',
  },
  {
    id: 121010,
    prefectureId: 21,
    name: '美濃加茂市',
  },
  {
    id: 121011,
    prefectureId: 21,
    name: '土岐市',
  },
  {
    id: 121012,
    prefectureId: 21,
    name: '各務原市',
  },
  {
    id: 121013,
    prefectureId: 21,
    name: '可児市',
  },
  {
    id: 121014,
    prefectureId: 21,
    name: '山県市',
  },
  {
    id: 121015,
    prefectureId: 21,
    name: '瑞穂市',
  },
  {
    id: 121016,
    prefectureId: 21,
    name: '飛騨市',
  },
  {
    id: 121017,
    prefectureId: 21,
    name: '本巣市',
  },
  {
    id: 121018,
    prefectureId: 21,
    name: '郡上市',
  },
  {
    id: 121019,
    prefectureId: 21,
    name: '下呂市',
  },
  {
    id: 121020,
    prefectureId: 21,
    name: '海津市',
  },
  {
    id: 121021,
    prefectureId: 21,
    name: '岐南町',
  },
  {
    id: 121022,
    prefectureId: 21,
    name: '笠松町',
  },
  {
    id: 121023,
    prefectureId: 21,
    name: '養老町',
  },
  {
    id: 121024,
    prefectureId: 21,
    name: '垂井町',
  },
  {
    id: 121025,
    prefectureId: 21,
    name: '関ケ原町',
  },
  {
    id: 121026,
    prefectureId: 21,
    name: '神戸町',
  },
  {
    id: 121027,
    prefectureId: 21,
    name: '輪之内町',
  },
  {
    id: 121028,
    prefectureId: 21,
    name: '安八町',
  },
  {
    id: 121029,
    prefectureId: 21,
    name: '揖斐川町',
  },
  {
    id: 121030,
    prefectureId: 21,
    name: '大野町',
  },
  {
    id: 121031,
    prefectureId: 21,
    name: '池田町',
  },
  {
    id: 121032,
    prefectureId: 21,
    name: '北方町',
  },
  {
    id: 121033,
    prefectureId: 21,
    name: '坂祝町',
  },
  {
    id: 121034,
    prefectureId: 21,
    name: '富加町',
  },
  {
    id: 121035,
    prefectureId: 21,
    name: '川辺町',
  },
  {
    id: 121036,
    prefectureId: 21,
    name: '七宗町',
  },
  {
    id: 121037,
    prefectureId: 21,
    name: '八百津町',
  },
  {
    id: 121038,
    prefectureId: 21,
    name: '白川町',
  },
  {
    id: 121039,
    prefectureId: 21,
    name: '東白川村',
  },
  {
    id: 121040,
    prefectureId: 21,
    name: '御嵩町',
  },
  {
    id: 121041,
    prefectureId: 21,
    name: '白川村',
  },
  {
    id: 122000,
    prefectureId: 22,
    name: '静岡市',
  },
  {
    id: 122001,
    prefectureId: 22,
    name: '浜松市',
  },
  {
    id: 122002,
    prefectureId: 22,
    name: '沼津市',
  },
  {
    id: 122003,
    prefectureId: 22,
    name: '熱海市',
  },
  {
    id: 122004,
    prefectureId: 22,
    name: '三島市',
  },
  {
    id: 122005,
    prefectureId: 22,
    name: '富士宮市',
  },
  {
    id: 122006,
    prefectureId: 22,
    name: '伊東市',
  },
  {
    id: 122007,
    prefectureId: 22,
    name: '島田市',
  },
  {
    id: 122008,
    prefectureId: 22,
    name: '富士市',
  },
  {
    id: 122009,
    prefectureId: 22,
    name: '磐田市',
  },
  {
    id: 122010,
    prefectureId: 22,
    name: '焼津市',
  },
  {
    id: 122011,
    prefectureId: 22,
    name: '掛川市',
  },
  {
    id: 122012,
    prefectureId: 22,
    name: '藤枝市',
  },
  {
    id: 122013,
    prefectureId: 22,
    name: '御殿場市',
  },
  {
    id: 122014,
    prefectureId: 22,
    name: '袋井市',
  },
  {
    id: 122015,
    prefectureId: 22,
    name: '下田市',
  },
  {
    id: 122016,
    prefectureId: 22,
    name: '裾野市',
  },
  {
    id: 122017,
    prefectureId: 22,
    name: '湖西市',
  },
  {
    id: 122018,
    prefectureId: 22,
    name: '伊豆市',
  },
  {
    id: 122019,
    prefectureId: 22,
    name: '御前崎市',
  },
  {
    id: 122020,
    prefectureId: 22,
    name: '菊川市',
  },
  {
    id: 122021,
    prefectureId: 22,
    name: '伊豆の国市',
  },
  {
    id: 122022,
    prefectureId: 22,
    name: '牧之原市',
  },
  {
    id: 122023,
    prefectureId: 22,
    name: '東伊豆町',
  },
  {
    id: 122024,
    prefectureId: 22,
    name: '河津町',
  },
  {
    id: 122025,
    prefectureId: 22,
    name: '南伊豆町',
  },
  {
    id: 122026,
    prefectureId: 22,
    name: '松崎町',
  },
  {
    id: 122027,
    prefectureId: 22,
    name: '西伊豆町',
  },
  {
    id: 122028,
    prefectureId: 22,
    name: '函南町',
  },
  {
    id: 122029,
    prefectureId: 22,
    name: '清水町',
  },
  {
    id: 122030,
    prefectureId: 22,
    name: '長泉町',
  },
  {
    id: 122031,
    prefectureId: 22,
    name: '小山町',
  },
  {
    id: 122032,
    prefectureId: 22,
    name: '吉田町',
  },
  {
    id: 122033,
    prefectureId: 22,
    name: '川根本町',
  },
  {
    id: 122034,
    prefectureId: 22,
    name: '森町',
  },
  {
    id: 123000,
    prefectureId: 23,
    name: '名古屋市',
  },
  {
    id: 123001,
    prefectureId: 23,
    name: '豊橋市',
  },
  {
    id: 123002,
    prefectureId: 23,
    name: '岡崎市',
  },
  {
    id: 123003,
    prefectureId: 23,
    name: '一宮市',
  },
  {
    id: 123004,
    prefectureId: 23,
    name: '瀬戸市',
  },
  {
    id: 123005,
    prefectureId: 23,
    name: '半田市',
  },
  {
    id: 123006,
    prefectureId: 23,
    name: '春日井市',
  },
  {
    id: 123007,
    prefectureId: 23,
    name: '豊川市',
  },
  {
    id: 123008,
    prefectureId: 23,
    name: '津島市',
  },
  {
    id: 123009,
    prefectureId: 23,
    name: '碧南市',
  },
  {
    id: 123010,
    prefectureId: 23,
    name: '刈谷市',
  },
  {
    id: 123011,
    prefectureId: 23,
    name: '豊田市',
  },
  {
    id: 123012,
    prefectureId: 23,
    name: '安城市',
  },
  {
    id: 123013,
    prefectureId: 23,
    name: '西尾市',
  },
  {
    id: 123014,
    prefectureId: 23,
    name: '蒲郡市',
  },
  {
    id: 123015,
    prefectureId: 23,
    name: '犬山市',
  },
  {
    id: 123016,
    prefectureId: 23,
    name: '常滑市',
  },
  {
    id: 123017,
    prefectureId: 23,
    name: '江南市',
  },
  {
    id: 123018,
    prefectureId: 23,
    name: '小牧市',
  },
  {
    id: 123019,
    prefectureId: 23,
    name: '稲沢市',
  },
  {
    id: 123020,
    prefectureId: 23,
    name: '新城市',
  },
  {
    id: 123021,
    prefectureId: 23,
    name: '東海市',
  },
  {
    id: 123022,
    prefectureId: 23,
    name: '大府市',
  },
  {
    id: 123023,
    prefectureId: 23,
    name: '知多市',
  },
  {
    id: 123024,
    prefectureId: 23,
    name: '知立市',
  },
  {
    id: 123025,
    prefectureId: 23,
    name: '尾張旭市',
  },
  {
    id: 123026,
    prefectureId: 23,
    name: '高浜市',
  },
  {
    id: 123027,
    prefectureId: 23,
    name: '岩倉市',
  },
  {
    id: 123028,
    prefectureId: 23,
    name: '豊明市',
  },
  {
    id: 123029,
    prefectureId: 23,
    name: '日進市',
  },
  {
    id: 123030,
    prefectureId: 23,
    name: '田原市',
  },
  {
    id: 123031,
    prefectureId: 23,
    name: '愛西市',
  },
  {
    id: 123032,
    prefectureId: 23,
    name: '清須市',
  },
  {
    id: 123033,
    prefectureId: 23,
    name: '北名古屋市',
  },
  {
    id: 123034,
    prefectureId: 23,
    name: '弥富市',
  },
  {
    id: 123035,
    prefectureId: 23,
    name: 'みよし市',
  },
  {
    id: 123036,
    prefectureId: 23,
    name: 'あま市',
  },
  {
    id: 123037,
    prefectureId: 23,
    name: '長久手市',
  },
  {
    id: 123038,
    prefectureId: 23,
    name: '東郷町',
  },
  {
    id: 123039,
    prefectureId: 23,
    name: '豊山町',
  },
  {
    id: 123040,
    prefectureId: 23,
    name: '大口町',
  },
  {
    id: 123041,
    prefectureId: 23,
    name: '扶桑町',
  },
  {
    id: 123042,
    prefectureId: 23,
    name: '大治町',
  },
  {
    id: 123043,
    prefectureId: 23,
    name: '蟹江町',
  },
  {
    id: 123044,
    prefectureId: 23,
    name: '飛島村',
  },
  {
    id: 123045,
    prefectureId: 23,
    name: '阿久比町',
  },
  {
    id: 123046,
    prefectureId: 23,
    name: '東浦町',
  },
  {
    id: 123047,
    prefectureId: 23,
    name: '南知多町',
  },
  {
    id: 123048,
    prefectureId: 23,
    name: '美浜町',
  },
  {
    id: 123049,
    prefectureId: 23,
    name: '武豊町',
  },
  {
    id: 123050,
    prefectureId: 23,
    name: '幸田町',
  },
  {
    id: 123051,
    prefectureId: 23,
    name: '設楽町',
  },
  {
    id: 123052,
    prefectureId: 23,
    name: '東栄町',
  },
  {
    id: 123053,
    prefectureId: 23,
    name: '豊根村',
  },
  {
    id: 124000,
    prefectureId: 24,
    name: '津市',
  },
  {
    id: 124001,
    prefectureId: 24,
    name: '四日市市',
  },
  {
    id: 124002,
    prefectureId: 24,
    name: '伊勢市',
  },
  {
    id: 124003,
    prefectureId: 24,
    name: '松阪市',
  },
  {
    id: 124004,
    prefectureId: 24,
    name: '桑名市',
  },
  {
    id: 124005,
    prefectureId: 24,
    name: '鈴鹿市',
  },
  {
    id: 124006,
    prefectureId: 24,
    name: '名張市',
  },
  {
    id: 124007,
    prefectureId: 24,
    name: '尾鷲市',
  },
  {
    id: 124008,
    prefectureId: 24,
    name: '亀山市',
  },
  {
    id: 124009,
    prefectureId: 24,
    name: '鳥羽市',
  },
  {
    id: 124010,
    prefectureId: 24,
    name: '熊野市',
  },
  {
    id: 124011,
    prefectureId: 24,
    name: 'いなべ市',
  },
  {
    id: 124012,
    prefectureId: 24,
    name: '志摩市',
  },
  {
    id: 124013,
    prefectureId: 24,
    name: '伊賀市',
  },
  {
    id: 124014,
    prefectureId: 24,
    name: '木曽岬町',
  },
  {
    id: 124015,
    prefectureId: 24,
    name: '東員町',
  },
  {
    id: 124016,
    prefectureId: 24,
    name: '菰野町',
  },
  {
    id: 124017,
    prefectureId: 24,
    name: '朝日町',
  },
  {
    id: 124018,
    prefectureId: 24,
    name: '川越町',
  },
  {
    id: 124019,
    prefectureId: 24,
    name: '多気町',
  },
  {
    id: 124020,
    prefectureId: 24,
    name: '明和町',
  },
  {
    id: 124021,
    prefectureId: 24,
    name: '大台町',
  },
  {
    id: 124022,
    prefectureId: 24,
    name: '玉城町',
  },
  {
    id: 124023,
    prefectureId: 24,
    name: '度会町',
  },
  {
    id: 124024,
    prefectureId: 24,
    name: '大紀町',
  },
  {
    id: 124025,
    prefectureId: 24,
    name: '南伊勢町',
  },
  {
    id: 124026,
    prefectureId: 24,
    name: '紀北町',
  },
  {
    id: 124027,
    prefectureId: 24,
    name: '御浜町',
  },
  {
    id: 124028,
    prefectureId: 24,
    name: '紀宝町',
  },
  {
    id: 125000,
    prefectureId: 25,
    name: '大津市',
  },
  {
    id: 125001,
    prefectureId: 25,
    name: '彦根市',
  },
  {
    id: 125002,
    prefectureId: 25,
    name: '長浜市',
  },
  {
    id: 125003,
    prefectureId: 25,
    name: '近江八幡市',
  },
  {
    id: 125004,
    prefectureId: 25,
    name: '草津市',
  },
  {
    id: 125005,
    prefectureId: 25,
    name: '守山市',
  },
  {
    id: 125006,
    prefectureId: 25,
    name: '栗東市',
  },
  {
    id: 125007,
    prefectureId: 25,
    name: '甲賀市',
  },
  {
    id: 125008,
    prefectureId: 25,
    name: '野洲市',
  },
  {
    id: 125009,
    prefectureId: 25,
    name: '湖南市',
  },
  {
    id: 125010,
    prefectureId: 25,
    name: '高島市',
  },
  {
    id: 125011,
    prefectureId: 25,
    name: '東近江市',
  },
  {
    id: 125012,
    prefectureId: 25,
    name: '米原市',
  },
  {
    id: 125013,
    prefectureId: 25,
    name: '日野町',
  },
  {
    id: 125014,
    prefectureId: 25,
    name: '竜王町',
  },
  {
    id: 125015,
    prefectureId: 25,
    name: '愛荘町',
  },
  {
    id: 125016,
    prefectureId: 25,
    name: '豊郷町',
  },
  {
    id: 125017,
    prefectureId: 25,
    name: '甲良町',
  },
  {
    id: 125018,
    prefectureId: 25,
    name: '多賀町',
  },
  {
    id: 126000,
    prefectureId: 26,
    name: '京都市',
  },
  {
    id: 126001,
    prefectureId: 26,
    name: '福知山市',
  },
  {
    id: 126002,
    prefectureId: 26,
    name: '舞鶴市',
  },
  {
    id: 126003,
    prefectureId: 26,
    name: '綾部市',
  },
  {
    id: 126004,
    prefectureId: 26,
    name: '宇治市',
  },
  {
    id: 126005,
    prefectureId: 26,
    name: '宮津市',
  },
  {
    id: 126006,
    prefectureId: 26,
    name: '亀岡市',
  },
  {
    id: 126007,
    prefectureId: 26,
    name: '城陽市',
  },
  {
    id: 126008,
    prefectureId: 26,
    name: '向日市',
  },
  {
    id: 126009,
    prefectureId: 26,
    name: '長岡京市',
  },
  {
    id: 126010,
    prefectureId: 26,
    name: '八幡市',
  },
  {
    id: 126011,
    prefectureId: 26,
    name: '京田辺市',
  },
  {
    id: 126012,
    prefectureId: 26,
    name: '京丹後市',
  },
  {
    id: 126013,
    prefectureId: 26,
    name: '南丹市',
  },
  {
    id: 126014,
    prefectureId: 26,
    name: '木津川市',
  },
  {
    id: 126015,
    prefectureId: 26,
    name: '大山崎町',
  },
  {
    id: 126016,
    prefectureId: 26,
    name: '久御山町',
  },
  {
    id: 126017,
    prefectureId: 26,
    name: '井手町',
  },
  {
    id: 126018,
    prefectureId: 26,
    name: '宇治田原町',
  },
  {
    id: 126019,
    prefectureId: 26,
    name: '笠置町',
  },
  {
    id: 126020,
    prefectureId: 26,
    name: '和束町',
  },
  {
    id: 126021,
    prefectureId: 26,
    name: '精華町',
  },
  {
    id: 126022,
    prefectureId: 26,
    name: '南山城村',
  },
  {
    id: 126023,
    prefectureId: 26,
    name: '京丹波町',
  },
  {
    id: 126024,
    prefectureId: 26,
    name: '伊根町',
  },
  {
    id: 126025,
    prefectureId: 26,
    name: '与謝野町',
  },
  {
    id: 127000,
    prefectureId: 27,
    name: '大阪市',
  },
  {
    id: 127001,
    prefectureId: 27,
    name: '堺市',
  },
  {
    id: 127002,
    prefectureId: 27,
    name: '岸和田市',
  },
  {
    id: 127003,
    prefectureId: 27,
    name: '豊中市',
  },
  {
    id: 127004,
    prefectureId: 27,
    name: '池田市',
  },
  {
    id: 127005,
    prefectureId: 27,
    name: '吹田市',
  },
  {
    id: 127006,
    prefectureId: 27,
    name: '泉大津市',
  },
  {
    id: 127007,
    prefectureId: 27,
    name: '高槻市',
  },
  {
    id: 127008,
    prefectureId: 27,
    name: '貝塚市',
  },
  {
    id: 127009,
    prefectureId: 27,
    name: '守口市',
  },
  {
    id: 127010,
    prefectureId: 27,
    name: '枚方市',
  },
  {
    id: 127011,
    prefectureId: 27,
    name: '茨木市',
  },
  {
    id: 127012,
    prefectureId: 27,
    name: '八尾市',
  },
  {
    id: 127013,
    prefectureId: 27,
    name: '泉佐野市',
  },
  {
    id: 127014,
    prefectureId: 27,
    name: '富田林市',
  },
  {
    id: 127015,
    prefectureId: 27,
    name: '寝屋川市',
  },
  {
    id: 127016,
    prefectureId: 27,
    name: '河内長野市',
  },
  {
    id: 127017,
    prefectureId: 27,
    name: '松原市',
  },
  {
    id: 127018,
    prefectureId: 27,
    name: '大東市',
  },
  {
    id: 127019,
    prefectureId: 27,
    name: '和泉市',
  },
  {
    id: 127020,
    prefectureId: 27,
    name: '箕面市',
  },
  {
    id: 127021,
    prefectureId: 27,
    name: '柏原市',
  },
  {
    id: 127022,
    prefectureId: 27,
    name: '羽曳野市',
  },
  {
    id: 127023,
    prefectureId: 27,
    name: '門真市',
  },
  {
    id: 127024,
    prefectureId: 27,
    name: '摂津市',
  },
  {
    id: 127025,
    prefectureId: 27,
    name: '高石市',
  },
  {
    id: 127026,
    prefectureId: 27,
    name: '藤井寺市',
  },
  {
    id: 127027,
    prefectureId: 27,
    name: '東大阪市',
  },
  {
    id: 127028,
    prefectureId: 27,
    name: '泉南市',
  },
  {
    id: 127029,
    prefectureId: 27,
    name: '四條畷市',
  },
  {
    id: 127030,
    prefectureId: 27,
    name: '交野市',
  },
  {
    id: 127031,
    prefectureId: 27,
    name: '大阪狭山市',
  },
  {
    id: 127032,
    prefectureId: 27,
    name: '阪南市',
  },
  {
    id: 127033,
    prefectureId: 27,
    name: '島本町',
  },
  {
    id: 127034,
    prefectureId: 27,
    name: '豊能町',
  },
  {
    id: 127035,
    prefectureId: 27,
    name: '能勢町',
  },
  {
    id: 127036,
    prefectureId: 27,
    name: '忠岡町',
  },
  {
    id: 127037,
    prefectureId: 27,
    name: '熊取町',
  },
  {
    id: 127038,
    prefectureId: 27,
    name: '田尻町',
  },
  {
    id: 127039,
    prefectureId: 27,
    name: '岬町',
  },
  {
    id: 127040,
    prefectureId: 27,
    name: '太子町',
  },
  {
    id: 127041,
    prefectureId: 27,
    name: '河南町',
  },
  {
    id: 127042,
    prefectureId: 27,
    name: '千早赤阪村',
  },
  {
    id: 128000,
    prefectureId: 28,
    name: '神戸市',
  },
  {
    id: 128001,
    prefectureId: 28,
    name: '姫路市',
  },
  {
    id: 128002,
    prefectureId: 28,
    name: '尼崎市',
  },
  {
    id: 128003,
    prefectureId: 28,
    name: '明石市',
  },
  {
    id: 128004,
    prefectureId: 28,
    name: '西宮市',
  },
  {
    id: 128005,
    prefectureId: 28,
    name: '洲本市',
  },
  {
    id: 128006,
    prefectureId: 28,
    name: '芦屋市',
  },
  {
    id: 128007,
    prefectureId: 28,
    name: '伊丹市',
  },
  {
    id: 128008,
    prefectureId: 28,
    name: '相生市',
  },
  {
    id: 128009,
    prefectureId: 28,
    name: '豊岡市',
  },
  {
    id: 128010,
    prefectureId: 28,
    name: '加古川市',
  },
  {
    id: 128011,
    prefectureId: 28,
    name: '赤穂市',
  },
  {
    id: 128012,
    prefectureId: 28,
    name: '西脇市',
  },
  {
    id: 128013,
    prefectureId: 28,
    name: '宝塚市',
  },
  {
    id: 128014,
    prefectureId: 28,
    name: '三木市',
  },
  {
    id: 128015,
    prefectureId: 28,
    name: '高砂市',
  },
  {
    id: 128016,
    prefectureId: 28,
    name: '川西市',
  },
  {
    id: 128017,
    prefectureId: 28,
    name: '小野市',
  },
  {
    id: 128018,
    prefectureId: 28,
    name: '三田市',
  },
  {
    id: 128019,
    prefectureId: 28,
    name: '加西市',
  },
  {
    id: 128020,
    prefectureId: 28,
    name: '丹波篠山市',
  },
  {
    id: 128021,
    prefectureId: 28,
    name: '養父市',
  },
  {
    id: 128022,
    prefectureId: 28,
    name: '丹波市',
  },
  {
    id: 128023,
    prefectureId: 28,
    name: '南あわじ市',
  },
  {
    id: 128024,
    prefectureId: 28,
    name: '朝来市',
  },
  {
    id: 128025,
    prefectureId: 28,
    name: '淡路市',
  },
  {
    id: 128026,
    prefectureId: 28,
    name: '宍粟市',
  },
  {
    id: 128027,
    prefectureId: 28,
    name: '加東市',
  },
  {
    id: 128028,
    prefectureId: 28,
    name: 'たつの市',
  },
  {
    id: 128029,
    prefectureId: 28,
    name: '猪名川町',
  },
  {
    id: 128030,
    prefectureId: 28,
    name: '多可町',
  },
  {
    id: 128031,
    prefectureId: 28,
    name: '稲美町',
  },
  {
    id: 128032,
    prefectureId: 28,
    name: '播磨町',
  },
  {
    id: 128033,
    prefectureId: 28,
    name: '市川町',
  },
  {
    id: 128034,
    prefectureId: 28,
    name: '福崎町',
  },
  {
    id: 128035,
    prefectureId: 28,
    name: '神河町',
  },
  {
    id: 128036,
    prefectureId: 28,
    name: '太子町',
  },
  {
    id: 128037,
    prefectureId: 28,
    name: '上郡町',
  },
  {
    id: 128038,
    prefectureId: 28,
    name: '佐用町',
  },
  {
    id: 128039,
    prefectureId: 28,
    name: '香美町',
  },
  {
    id: 128040,
    prefectureId: 28,
    name: '新温泉町',
  },
  {
    id: 129000,
    prefectureId: 29,
    name: '奈良市',
  },
  {
    id: 129001,
    prefectureId: 29,
    name: '大和高田市',
  },
  {
    id: 129002,
    prefectureId: 29,
    name: '大和郡山市',
  },
  {
    id: 129003,
    prefectureId: 29,
    name: '天理市',
  },
  {
    id: 129004,
    prefectureId: 29,
    name: '橿原市',
  },
  {
    id: 129005,
    prefectureId: 29,
    name: '桜井市',
  },
  {
    id: 129006,
    prefectureId: 29,
    name: '五條市',
  },
  {
    id: 129007,
    prefectureId: 29,
    name: '御所市',
  },
  {
    id: 129008,
    prefectureId: 29,
    name: '生駒市',
  },
  {
    id: 129009,
    prefectureId: 29,
    name: '香芝市',
  },
  {
    id: 129010,
    prefectureId: 29,
    name: '葛城市',
  },
  {
    id: 129011,
    prefectureId: 29,
    name: '宇陀市',
  },
  {
    id: 129012,
    prefectureId: 29,
    name: '山添村',
  },
  {
    id: 129013,
    prefectureId: 29,
    name: '平群町',
  },
  {
    id: 129014,
    prefectureId: 29,
    name: '三郷町',
  },
  {
    id: 129015,
    prefectureId: 29,
    name: '斑鳩町',
  },
  {
    id: 129016,
    prefectureId: 29,
    name: '安堵町',
  },
  {
    id: 129017,
    prefectureId: 29,
    name: '川西町',
  },
  {
    id: 129018,
    prefectureId: 29,
    name: '三宅町',
  },
  {
    id: 129019,
    prefectureId: 29,
    name: '田原本町',
  },
  {
    id: 129020,
    prefectureId: 29,
    name: '曽爾村',
  },
  {
    id: 129021,
    prefectureId: 29,
    name: '御杖村',
  },
  {
    id: 129022,
    prefectureId: 29,
    name: '高取町',
  },
  {
    id: 129023,
    prefectureId: 29,
    name: '明日香村',
  },
  {
    id: 129024,
    prefectureId: 29,
    name: '上牧町',
  },
  {
    id: 129025,
    prefectureId: 29,
    name: '王寺町',
  },
  {
    id: 129026,
    prefectureId: 29,
    name: '広陵町',
  },
  {
    id: 129027,
    prefectureId: 29,
    name: '河合町',
  },
  {
    id: 129028,
    prefectureId: 29,
    name: '吉野町',
  },
  {
    id: 129029,
    prefectureId: 29,
    name: '大淀町',
  },
  {
    id: 129030,
    prefectureId: 29,
    name: '下市町',
  },
  {
    id: 129031,
    prefectureId: 29,
    name: '黒滝村',
  },
  {
    id: 129032,
    prefectureId: 29,
    name: '天川村',
  },
  {
    id: 129033,
    prefectureId: 29,
    name: '野迫川村',
  },
  {
    id: 129034,
    prefectureId: 29,
    name: '十津川村',
  },
  {
    id: 129035,
    prefectureId: 29,
    name: '下北山村',
  },
  {
    id: 129036,
    prefectureId: 29,
    name: '上北山村',
  },
  {
    id: 129037,
    prefectureId: 29,
    name: '川上村',
  },
  {
    id: 129038,
    prefectureId: 29,
    name: '東吉野村',
  },
  {
    id: 130000,
    prefectureId: 30,
    name: '和歌山市',
  },
  {
    id: 130001,
    prefectureId: 30,
    name: '海南市',
  },
  {
    id: 130002,
    prefectureId: 30,
    name: '橋本市',
  },
  {
    id: 130003,
    prefectureId: 30,
    name: '有田市',
  },
  {
    id: 130004,
    prefectureId: 30,
    name: '御坊市',
  },
  {
    id: 130005,
    prefectureId: 30,
    name: '田辺市',
  },
  {
    id: 130006,
    prefectureId: 30,
    name: '新宮市',
  },
  {
    id: 130007,
    prefectureId: 30,
    name: '紀の川市',
  },
  {
    id: 130008,
    prefectureId: 30,
    name: '岩出市',
  },
  {
    id: 130009,
    prefectureId: 30,
    name: '紀美野町',
  },
  {
    id: 130010,
    prefectureId: 30,
    name: 'かつらぎ町',
  },
  {
    id: 130011,
    prefectureId: 30,
    name: '九度山町',
  },
  {
    id: 130012,
    prefectureId: 30,
    name: '高野町',
  },
  {
    id: 130013,
    prefectureId: 30,
    name: '湯浅町',
  },
  {
    id: 130014,
    prefectureId: 30,
    name: '広川町',
  },
  {
    id: 130015,
    prefectureId: 30,
    name: '有田川町',
  },
  {
    id: 130016,
    prefectureId: 30,
    name: '美浜町',
  },
  {
    id: 130017,
    prefectureId: 30,
    name: '日高町',
  },
  {
    id: 130018,
    prefectureId: 30,
    name: '由良町',
  },
  {
    id: 130019,
    prefectureId: 30,
    name: '印南町',
  },
  {
    id: 130020,
    prefectureId: 30,
    name: 'みなべ町',
  },
  {
    id: 130021,
    prefectureId: 30,
    name: '日高川町',
  },
  {
    id: 130022,
    prefectureId: 30,
    name: '白浜町',
  },
  {
    id: 130023,
    prefectureId: 30,
    name: '上富田町',
  },
  {
    id: 130024,
    prefectureId: 30,
    name: 'すさみ町',
  },
  {
    id: 130025,
    prefectureId: 30,
    name: '那智勝浦町',
  },
  {
    id: 130026,
    prefectureId: 30,
    name: '太地町',
  },
  {
    id: 130027,
    prefectureId: 30,
    name: '古座川町',
  },
  {
    id: 130028,
    prefectureId: 30,
    name: '北山村',
  },
  {
    id: 130029,
    prefectureId: 30,
    name: '串本町',
  },
  {
    id: 131000,
    prefectureId: 31,
    name: '鳥取市',
  },
  {
    id: 131001,
    prefectureId: 31,
    name: '米子市',
  },
  {
    id: 131002,
    prefectureId: 31,
    name: '倉吉市',
  },
  {
    id: 131003,
    prefectureId: 31,
    name: '境港市',
  },
  {
    id: 131004,
    prefectureId: 31,
    name: '岩美町',
  },
  {
    id: 131005,
    prefectureId: 31,
    name: '若桜町',
  },
  {
    id: 131006,
    prefectureId: 31,
    name: '智頭町',
  },
  {
    id: 131007,
    prefectureId: 31,
    name: '八頭町',
  },
  {
    id: 131008,
    prefectureId: 31,
    name: '三朝町',
  },
  {
    id: 131009,
    prefectureId: 31,
    name: '湯梨浜町',
  },
  {
    id: 131010,
    prefectureId: 31,
    name: '琴浦町',
  },
  {
    id: 131011,
    prefectureId: 31,
    name: '北栄町',
  },
  {
    id: 131012,
    prefectureId: 31,
    name: '日吉津村',
  },
  {
    id: 131013,
    prefectureId: 31,
    name: '大山町',
  },
  {
    id: 131014,
    prefectureId: 31,
    name: '南部町',
  },
  {
    id: 131015,
    prefectureId: 31,
    name: '伯耆町',
  },
  {
    id: 131016,
    prefectureId: 31,
    name: '日南町',
  },
  {
    id: 131017,
    prefectureId: 31,
    name: '日野町',
  },
  {
    id: 131018,
    prefectureId: 31,
    name: '江府町',
  },
  {
    id: 132000,
    prefectureId: 32,
    name: '松江市',
  },
  {
    id: 132001,
    prefectureId: 32,
    name: '浜田市',
  },
  {
    id: 132002,
    prefectureId: 32,
    name: '出雲市',
  },
  {
    id: 132003,
    prefectureId: 32,
    name: '益田市',
  },
  {
    id: 132004,
    prefectureId: 32,
    name: '大田市',
  },
  {
    id: 132005,
    prefectureId: 32,
    name: '安来市',
  },
  {
    id: 132006,
    prefectureId: 32,
    name: '江津市',
  },
  {
    id: 132007,
    prefectureId: 32,
    name: '雲南市',
  },
  {
    id: 132008,
    prefectureId: 32,
    name: '奥出雲町',
  },
  {
    id: 132009,
    prefectureId: 32,
    name: '飯南町',
  },
  {
    id: 132010,
    prefectureId: 32,
    name: '川本町',
  },
  {
    id: 132011,
    prefectureId: 32,
    name: '美郷町',
  },
  {
    id: 132012,
    prefectureId: 32,
    name: '邑南町',
  },
  {
    id: 132013,
    prefectureId: 32,
    name: '津和野町',
  },
  {
    id: 132014,
    prefectureId: 32,
    name: '吉賀町',
  },
  {
    id: 132015,
    prefectureId: 32,
    name: '海士町',
  },
  {
    id: 132016,
    prefectureId: 32,
    name: '西ノ島町',
  },
  {
    id: 132017,
    prefectureId: 32,
    name: '知夫村',
  },
  {
    id: 132018,
    prefectureId: 32,
    name: '隠岐の島町',
  },
  {
    id: 133000,
    prefectureId: 33,
    name: '岡山市',
  },
  {
    id: 133001,
    prefectureId: 33,
    name: '倉敷市',
  },
  {
    id: 133002,
    prefectureId: 33,
    name: '津山市',
  },
  {
    id: 133003,
    prefectureId: 33,
    name: '玉野市',
  },
  {
    id: 133004,
    prefectureId: 33,
    name: '笠岡市',
  },
  {
    id: 133005,
    prefectureId: 33,
    name: '井原市',
  },
  {
    id: 133006,
    prefectureId: 33,
    name: '総社市',
  },
  {
    id: 133007,
    prefectureId: 33,
    name: '高梁市',
  },
  {
    id: 133008,
    prefectureId: 33,
    name: '新見市',
  },
  {
    id: 133009,
    prefectureId: 33,
    name: '備前市',
  },
  {
    id: 133010,
    prefectureId: 33,
    name: '瀬戸内市',
  },
  {
    id: 133011,
    prefectureId: 33,
    name: '赤磐市',
  },
  {
    id: 133012,
    prefectureId: 33,
    name: '真庭市',
  },
  {
    id: 133013,
    prefectureId: 33,
    name: '美作市',
  },
  {
    id: 133014,
    prefectureId: 33,
    name: '浅口市',
  },
  {
    id: 133015,
    prefectureId: 33,
    name: '和気町',
  },
  {
    id: 133016,
    prefectureId: 33,
    name: '早島町',
  },
  {
    id: 133017,
    prefectureId: 33,
    name: '里庄町',
  },
  {
    id: 133018,
    prefectureId: 33,
    name: '矢掛町',
  },
  {
    id: 133019,
    prefectureId: 33,
    name: '新庄村',
  },
  {
    id: 133020,
    prefectureId: 33,
    name: '鏡野町',
  },
  {
    id: 133021,
    prefectureId: 33,
    name: '勝央町',
  },
  {
    id: 133022,
    prefectureId: 33,
    name: '奈義町',
  },
  {
    id: 133023,
    prefectureId: 33,
    name: '西粟倉村',
  },
  {
    id: 133024,
    prefectureId: 33,
    name: '久米南町',
  },
  {
    id: 133025,
    prefectureId: 33,
    name: '美咲町',
  },
  {
    id: 133026,
    prefectureId: 33,
    name: '吉備中央町',
  },
  {
    id: 134000,
    prefectureId: 34,
    name: '広島市',
  },
  {
    id: 134001,
    prefectureId: 34,
    name: '呉市',
  },
  {
    id: 134002,
    prefectureId: 34,
    name: '竹原市',
  },
  {
    id: 134003,
    prefectureId: 34,
    name: '三原市',
  },
  {
    id: 134004,
    prefectureId: 34,
    name: '尾道市',
  },
  {
    id: 134005,
    prefectureId: 34,
    name: '福山市',
  },
  {
    id: 134006,
    prefectureId: 34,
    name: '府中市',
  },
  {
    id: 134007,
    prefectureId: 34,
    name: '三次市',
  },
  {
    id: 134008,
    prefectureId: 34,
    name: '庄原市',
  },
  {
    id: 134009,
    prefectureId: 34,
    name: '大竹市',
  },
  {
    id: 134010,
    prefectureId: 34,
    name: '東広島市',
  },
  {
    id: 134011,
    prefectureId: 34,
    name: '廿日市市',
  },
  {
    id: 134012,
    prefectureId: 34,
    name: '安芸高田市',
  },
  {
    id: 134013,
    prefectureId: 34,
    name: '江田島市',
  },
  {
    id: 134014,
    prefectureId: 34,
    name: '府中町',
  },
  {
    id: 134015,
    prefectureId: 34,
    name: '海田町',
  },
  {
    id: 134016,
    prefectureId: 34,
    name: '熊野町',
  },
  {
    id: 134017,
    prefectureId: 34,
    name: '坂町',
  },
  {
    id: 134018,
    prefectureId: 34,
    name: '安芸太田町',
  },
  {
    id: 134019,
    prefectureId: 34,
    name: '北広島町',
  },
  {
    id: 134020,
    prefectureId: 34,
    name: '大崎上島町',
  },
  {
    id: 134021,
    prefectureId: 34,
    name: '世羅町',
  },
  {
    id: 134022,
    prefectureId: 34,
    name: '神石高原町',
  },
  {
    id: 135000,
    prefectureId: 35,
    name: '下関市',
  },
  {
    id: 135001,
    prefectureId: 35,
    name: '宇部市',
  },
  {
    id: 135002,
    prefectureId: 35,
    name: '山口市',
  },
  {
    id: 135003,
    prefectureId: 35,
    name: '萩市',
  },
  {
    id: 135004,
    prefectureId: 35,
    name: '防府市',
  },
  {
    id: 135005,
    prefectureId: 35,
    name: '下松市',
  },
  {
    id: 135006,
    prefectureId: 35,
    name: '岩国市',
  },
  {
    id: 135007,
    prefectureId: 35,
    name: '光市',
  },
  {
    id: 135008,
    prefectureId: 35,
    name: '長門市',
  },
  {
    id: 135009,
    prefectureId: 35,
    name: '柳井市',
  },
  {
    id: 135010,
    prefectureId: 35,
    name: '美祢市',
  },
  {
    id: 135011,
    prefectureId: 35,
    name: '周南市',
  },
  {
    id: 135012,
    prefectureId: 35,
    name: '山陽小野田市',
  },
  {
    id: 135013,
    prefectureId: 35,
    name: '周防大島町',
  },
  {
    id: 135014,
    prefectureId: 35,
    name: '和木町',
  },
  {
    id: 135015,
    prefectureId: 35,
    name: '上関町',
  },
  {
    id: 135016,
    prefectureId: 35,
    name: '田布施町',
  },
  {
    id: 135017,
    prefectureId: 35,
    name: '平生町',
  },
  {
    id: 135018,
    prefectureId: 35,
    name: '阿武町',
  },
  {
    id: 136000,
    prefectureId: 36,
    name: '徳島市',
  },
  {
    id: 136001,
    prefectureId: 36,
    name: '鳴門市',
  },
  {
    id: 136002,
    prefectureId: 36,
    name: '小松島市',
  },
  {
    id: 136003,
    prefectureId: 36,
    name: '阿南市',
  },
  {
    id: 136004,
    prefectureId: 36,
    name: '吉野川市',
  },
  {
    id: 136005,
    prefectureId: 36,
    name: '阿波市',
  },
  {
    id: 136006,
    prefectureId: 36,
    name: '美馬市',
  },
  {
    id: 136007,
    prefectureId: 36,
    name: '三好市',
  },
  {
    id: 136008,
    prefectureId: 36,
    name: '勝浦町',
  },
  {
    id: 136009,
    prefectureId: 36,
    name: '上勝町',
  },
  {
    id: 136010,
    prefectureId: 36,
    name: '佐那河内村',
  },
  {
    id: 136011,
    prefectureId: 36,
    name: '石井町',
  },
  {
    id: 136012,
    prefectureId: 36,
    name: '神山町',
  },
  {
    id: 136013,
    prefectureId: 36,
    name: '那賀町',
  },
  {
    id: 136014,
    prefectureId: 36,
    name: '牟岐町',
  },
  {
    id: 136015,
    prefectureId: 36,
    name: '美波町',
  },
  {
    id: 136016,
    prefectureId: 36,
    name: '海陽町',
  },
  {
    id: 136017,
    prefectureId: 36,
    name: '松茂町',
  },
  {
    id: 136018,
    prefectureId: 36,
    name: '北島町',
  },
  {
    id: 136019,
    prefectureId: 36,
    name: '藍住町',
  },
  {
    id: 136020,
    prefectureId: 36,
    name: '板野町',
  },
  {
    id: 136021,
    prefectureId: 36,
    name: '上板町',
  },
  {
    id: 136022,
    prefectureId: 36,
    name: 'つるぎ町',
  },
  {
    id: 136023,
    prefectureId: 36,
    name: '東みよし町',
  },
  {
    id: 137000,
    prefectureId: 37,
    name: '高松市',
  },
  {
    id: 137001,
    prefectureId: 37,
    name: '丸亀市',
  },
  {
    id: 137002,
    prefectureId: 37,
    name: '坂出市',
  },
  {
    id: 137003,
    prefectureId: 37,
    name: '善通寺市',
  },
  {
    id: 137004,
    prefectureId: 37,
    name: '観音寺市',
  },
  {
    id: 137005,
    prefectureId: 37,
    name: 'さぬき市',
  },
  {
    id: 137006,
    prefectureId: 37,
    name: '東かがわ市',
  },
  {
    id: 137007,
    prefectureId: 37,
    name: '三豊市',
  },
  {
    id: 137008,
    prefectureId: 37,
    name: '土庄町',
  },
  {
    id: 137009,
    prefectureId: 37,
    name: '小豆島町',
  },
  {
    id: 137010,
    prefectureId: 37,
    name: '三木町',
  },
  {
    id: 137011,
    prefectureId: 37,
    name: '直島町',
  },
  {
    id: 137012,
    prefectureId: 37,
    name: '宇多津町',
  },
  {
    id: 137013,
    prefectureId: 37,
    name: '綾川町',
  },
  {
    id: 137014,
    prefectureId: 37,
    name: '琴平町',
  },
  {
    id: 137015,
    prefectureId: 37,
    name: '多度津町',
  },
  {
    id: 137016,
    prefectureId: 37,
    name: 'まんのう町',
  },
  {
    id: 138000,
    prefectureId: 38,
    name: '松山市',
  },
  {
    id: 138001,
    prefectureId: 38,
    name: '今治市',
  },
  {
    id: 138002,
    prefectureId: 38,
    name: '宇和島市',
  },
  {
    id: 138003,
    prefectureId: 38,
    name: '八幡浜市',
  },
  {
    id: 138004,
    prefectureId: 38,
    name: '新居浜市',
  },
  {
    id: 138005,
    prefectureId: 38,
    name: '西条市',
  },
  {
    id: 138006,
    prefectureId: 38,
    name: '大洲市',
  },
  {
    id: 138007,
    prefectureId: 38,
    name: '伊予市',
  },
  {
    id: 138008,
    prefectureId: 38,
    name: '四国中央市',
  },
  {
    id: 138009,
    prefectureId: 38,
    name: '西予市',
  },
  {
    id: 138010,
    prefectureId: 38,
    name: '東温市',
  },
  {
    id: 138011,
    prefectureId: 38,
    name: '上島町',
  },
  {
    id: 138012,
    prefectureId: 38,
    name: '久万高原町',
  },
  {
    id: 138013,
    prefectureId: 38,
    name: '松前町',
  },
  {
    id: 138014,
    prefectureId: 38,
    name: '砥部町',
  },
  {
    id: 138015,
    prefectureId: 38,
    name: '内子町',
  },
  {
    id: 138016,
    prefectureId: 38,
    name: '伊方町',
  },
  {
    id: 138017,
    prefectureId: 38,
    name: '松野町',
  },
  {
    id: 138018,
    prefectureId: 38,
    name: '鬼北町',
  },
  {
    id: 138019,
    prefectureId: 38,
    name: '愛南町',
  },
  {
    id: 139000,
    prefectureId: 39,
    name: '高知市',
  },
  {
    id: 139001,
    prefectureId: 39,
    name: '室戸市',
  },
  {
    id: 139002,
    prefectureId: 39,
    name: '安芸市',
  },
  {
    id: 139003,
    prefectureId: 39,
    name: '南国市',
  },
  {
    id: 139004,
    prefectureId: 39,
    name: '土佐市',
  },
  {
    id: 139005,
    prefectureId: 39,
    name: '須崎市',
  },
  {
    id: 139006,
    prefectureId: 39,
    name: '宿毛市',
  },
  {
    id: 139007,
    prefectureId: 39,
    name: '土佐清水市',
  },
  {
    id: 139008,
    prefectureId: 39,
    name: '四万十市',
  },
  {
    id: 139009,
    prefectureId: 39,
    name: '香南市',
  },
  {
    id: 139010,
    prefectureId: 39,
    name: '香美市',
  },
  {
    id: 139011,
    prefectureId: 39,
    name: '東洋町',
  },
  {
    id: 139012,
    prefectureId: 39,
    name: '奈半利町',
  },
  {
    id: 139013,
    prefectureId: 39,
    name: '田野町',
  },
  {
    id: 139014,
    prefectureId: 39,
    name: '安田町',
  },
  {
    id: 139015,
    prefectureId: 39,
    name: '北川村',
  },
  {
    id: 139016,
    prefectureId: 39,
    name: '馬路村',
  },
  {
    id: 139017,
    prefectureId: 39,
    name: '芸西村',
  },
  {
    id: 139018,
    prefectureId: 39,
    name: '本山町',
  },
  {
    id: 139019,
    prefectureId: 39,
    name: '大豊町',
  },
  {
    id: 139020,
    prefectureId: 39,
    name: '土佐町',
  },
  {
    id: 139021,
    prefectureId: 39,
    name: '大川村',
  },
  {
    id: 139022,
    prefectureId: 39,
    name: 'いの町',
  },
  {
    id: 139023,
    prefectureId: 39,
    name: '仁淀川町',
  },
  {
    id: 139024,
    prefectureId: 39,
    name: '中土佐町',
  },
  {
    id: 139025,
    prefectureId: 39,
    name: '佐川町',
  },
  {
    id: 139026,
    prefectureId: 39,
    name: '越知町',
  },
  {
    id: 139027,
    prefectureId: 39,
    name: '梼原町',
  },
  {
    id: 139028,
    prefectureId: 39,
    name: '日高村',
  },
  {
    id: 139029,
    prefectureId: 39,
    name: '津野町',
  },
  {
    id: 139030,
    prefectureId: 39,
    name: '四万十町',
  },
  {
    id: 139031,
    prefectureId: 39,
    name: '大月町',
  },
  {
    id: 139032,
    prefectureId: 39,
    name: '三原村',
  },
  {
    id: 139033,
    prefectureId: 39,
    name: '黒潮町',
  },
  {
    id: 140000,
    prefectureId: 40,
    name: '北九州市',
  },
  {
    id: 140001,
    prefectureId: 40,
    name: '福岡市',
  },
  {
    id: 140002,
    prefectureId: 40,
    name: '大牟田市',
  },
  {
    id: 140003,
    prefectureId: 40,
    name: '久留米市',
  },
  {
    id: 140004,
    prefectureId: 40,
    name: '直方市',
  },
  {
    id: 140005,
    prefectureId: 40,
    name: '飯塚市',
  },
  {
    id: 140006,
    prefectureId: 40,
    name: '田川市',
  },
  {
    id: 140007,
    prefectureId: 40,
    name: '柳川市',
  },
  {
    id: 140008,
    prefectureId: 40,
    name: '八女市',
  },
  {
    id: 140009,
    prefectureId: 40,
    name: '筑後市',
  },
  {
    id: 140010,
    prefectureId: 40,
    name: '大川市',
  },
  {
    id: 140011,
    prefectureId: 40,
    name: '行橋市',
  },
  {
    id: 140012,
    prefectureId: 40,
    name: '豊前市',
  },
  {
    id: 140013,
    prefectureId: 40,
    name: '中間市',
  },
  {
    id: 140014,
    prefectureId: 40,
    name: '小郡市',
  },
  {
    id: 140015,
    prefectureId: 40,
    name: '筑紫野市',
  },
  {
    id: 140016,
    prefectureId: 40,
    name: '春日市',
  },
  {
    id: 140017,
    prefectureId: 40,
    name: '大野城市',
  },
  {
    id: 140018,
    prefectureId: 40,
    name: '宗像市',
  },
  {
    id: 140019,
    prefectureId: 40,
    name: '太宰府市',
  },
  {
    id: 140020,
    prefectureId: 40,
    name: '古賀市',
  },
  {
    id: 140021,
    prefectureId: 40,
    name: '福津市',
  },
  {
    id: 140022,
    prefectureId: 40,
    name: 'うきは市',
  },
  {
    id: 140023,
    prefectureId: 40,
    name: '宮若市',
  },
  {
    id: 140024,
    prefectureId: 40,
    name: '嘉麻市',
  },
  {
    id: 140025,
    prefectureId: 40,
    name: '朝倉市',
  },
  {
    id: 140026,
    prefectureId: 40,
    name: 'みやま市',
  },
  {
    id: 140027,
    prefectureId: 40,
    name: '糸島市',
  },
  {
    id: 140028,
    prefectureId: 40,
    name: '那珂川市',
  },
  {
    id: 140029,
    prefectureId: 40,
    name: '宇美町',
  },
  {
    id: 140030,
    prefectureId: 40,
    name: '篠栗町',
  },
  {
    id: 140031,
    prefectureId: 40,
    name: '志免町',
  },
  {
    id: 140032,
    prefectureId: 40,
    name: '須恵町',
  },
  {
    id: 140033,
    prefectureId: 40,
    name: '新宮町',
  },
  {
    id: 140034,
    prefectureId: 40,
    name: '久山町',
  },
  {
    id: 140035,
    prefectureId: 40,
    name: '粕屋町',
  },
  {
    id: 140036,
    prefectureId: 40,
    name: '芦屋町',
  },
  {
    id: 140037,
    prefectureId: 40,
    name: '水巻町',
  },
  {
    id: 140038,
    prefectureId: 40,
    name: '岡垣町',
  },
  {
    id: 140039,
    prefectureId: 40,
    name: '遠賀町',
  },
  {
    id: 140040,
    prefectureId: 40,
    name: '小竹町',
  },
  {
    id: 140041,
    prefectureId: 40,
    name: '鞍手町',
  },
  {
    id: 140042,
    prefectureId: 40,
    name: '桂川町',
  },
  {
    id: 140043,
    prefectureId: 40,
    name: '筑前町',
  },
  {
    id: 140044,
    prefectureId: 40,
    name: '東峰村',
  },
  {
    id: 140045,
    prefectureId: 40,
    name: '大刀洗町',
  },
  {
    id: 140046,
    prefectureId: 40,
    name: '大木町',
  },
  {
    id: 140047,
    prefectureId: 40,
    name: '広川町',
  },
  {
    id: 140048,
    prefectureId: 40,
    name: '香春町',
  },
  {
    id: 140049,
    prefectureId: 40,
    name: '添田町',
  },
  {
    id: 140050,
    prefectureId: 40,
    name: '糸田町',
  },
  {
    id: 140051,
    prefectureId: 40,
    name: '川崎町',
  },
  {
    id: 140052,
    prefectureId: 40,
    name: '大任町',
  },
  {
    id: 140053,
    prefectureId: 40,
    name: '赤村',
  },
  {
    id: 140054,
    prefectureId: 40,
    name: '福智町',
  },
  {
    id: 140055,
    prefectureId: 40,
    name: '苅田町',
  },
  {
    id: 140056,
    prefectureId: 40,
    name: 'みやこ町',
  },
  {
    id: 140057,
    prefectureId: 40,
    name: '吉富町',
  },
  {
    id: 140058,
    prefectureId: 40,
    name: '上毛町',
  },
  {
    id: 140059,
    prefectureId: 40,
    name: '築上町',
  },
  {
    id: 141000,
    prefectureId: 41,
    name: '佐賀市',
  },
  {
    id: 141001,
    prefectureId: 41,
    name: '唐津市',
  },
  {
    id: 141002,
    prefectureId: 41,
    name: '鳥栖市',
  },
  {
    id: 141003,
    prefectureId: 41,
    name: '多久市',
  },
  {
    id: 141004,
    prefectureId: 41,
    name: '伊万里市',
  },
  {
    id: 141005,
    prefectureId: 41,
    name: '武雄市',
  },
  {
    id: 141006,
    prefectureId: 41,
    name: '鹿島市',
  },
  {
    id: 141007,
    prefectureId: 41,
    name: '小城市',
  },
  {
    id: 141008,
    prefectureId: 41,
    name: '嬉野市',
  },
  {
    id: 141009,
    prefectureId: 41,
    name: '神埼市',
  },
  {
    id: 141010,
    prefectureId: 41,
    name: '吉野ヶ里町',
  },
  {
    id: 141011,
    prefectureId: 41,
    name: '基山町',
  },
  {
    id: 141012,
    prefectureId: 41,
    name: '上峰町',
  },
  {
    id: 141013,
    prefectureId: 41,
    name: 'みやき町',
  },
  {
    id: 141014,
    prefectureId: 41,
    name: '玄海町',
  },
  {
    id: 141015,
    prefectureId: 41,
    name: '有田町',
  },
  {
    id: 141016,
    prefectureId: 41,
    name: '大町町',
  },
  {
    id: 141017,
    prefectureId: 41,
    name: '江北町',
  },
  {
    id: 141018,
    prefectureId: 41,
    name: '白石町',
  },
  {
    id: 141019,
    prefectureId: 41,
    name: '太良町',
  },
  {
    id: 142000,
    prefectureId: 42,
    name: '長崎市',
  },
  {
    id: 142001,
    prefectureId: 42,
    name: '佐世保市',
  },
  {
    id: 142002,
    prefectureId: 42,
    name: '島原市',
  },
  {
    id: 142003,
    prefectureId: 42,
    name: '諫早市',
  },
  {
    id: 142004,
    prefectureId: 42,
    name: '大村市',
  },
  {
    id: 142005,
    prefectureId: 42,
    name: '平戸市',
  },
  {
    id: 142006,
    prefectureId: 42,
    name: '松浦市',
  },
  {
    id: 142007,
    prefectureId: 42,
    name: '対馬市',
  },
  {
    id: 142008,
    prefectureId: 42,
    name: '壱岐市',
  },
  {
    id: 142009,
    prefectureId: 42,
    name: '五島市',
  },
  {
    id: 142010,
    prefectureId: 42,
    name: '西海市',
  },
  {
    id: 142011,
    prefectureId: 42,
    name: '雲仙市',
  },
  {
    id: 142012,
    prefectureId: 42,
    name: '南島原市',
  },
  {
    id: 142013,
    prefectureId: 42,
    name: '長与町',
  },
  {
    id: 142014,
    prefectureId: 42,
    name: '時津町',
  },
  {
    id: 142015,
    prefectureId: 42,
    name: '東彼杵町',
  },
  {
    id: 142016,
    prefectureId: 42,
    name: '川棚町',
  },
  {
    id: 142017,
    prefectureId: 42,
    name: '波佐見町',
  },
  {
    id: 142018,
    prefectureId: 42,
    name: '小値賀町',
  },
  {
    id: 142019,
    prefectureId: 42,
    name: '佐々町',
  },
  {
    id: 142020,
    prefectureId: 42,
    name: '新上五島町',
  },
  {
    id: 143000,
    prefectureId: 43,
    name: '熊本市',
  },
  {
    id: 143001,
    prefectureId: 43,
    name: '八代市',
  },
  {
    id: 143002,
    prefectureId: 43,
    name: '人吉市',
  },
  {
    id: 143003,
    prefectureId: 43,
    name: '荒尾市',
  },
  {
    id: 143004,
    prefectureId: 43,
    name: '水俣市',
  },
  {
    id: 143005,
    prefectureId: 43,
    name: '玉名市',
  },
  {
    id: 143006,
    prefectureId: 43,
    name: '山鹿市',
  },
  {
    id: 143007,
    prefectureId: 43,
    name: '菊池市',
  },
  {
    id: 143008,
    prefectureId: 43,
    name: '宇土市',
  },
  {
    id: 143009,
    prefectureId: 43,
    name: '上天草市',
  },
  {
    id: 143010,
    prefectureId: 43,
    name: '宇城市',
  },
  {
    id: 143011,
    prefectureId: 43,
    name: '阿蘇市',
  },
  {
    id: 143012,
    prefectureId: 43,
    name: '天草市',
  },
  {
    id: 143013,
    prefectureId: 43,
    name: '合志市',
  },
  {
    id: 143014,
    prefectureId: 43,
    name: '美里町',
  },
  {
    id: 143015,
    prefectureId: 43,
    name: '玉東町',
  },
  {
    id: 143016,
    prefectureId: 43,
    name: '南関町',
  },
  {
    id: 143017,
    prefectureId: 43,
    name: '長洲町',
  },
  {
    id: 143018,
    prefectureId: 43,
    name: '和水町',
  },
  {
    id: 143019,
    prefectureId: 43,
    name: '大津町',
  },
  {
    id: 143020,
    prefectureId: 43,
    name: '菊陽町',
  },
  {
    id: 143021,
    prefectureId: 43,
    name: '南小国町',
  },
  {
    id: 143022,
    prefectureId: 43,
    name: '小国町',
  },
  {
    id: 143023,
    prefectureId: 43,
    name: '産山村',
  },
  {
    id: 143024,
    prefectureId: 43,
    name: '高森町',
  },
  {
    id: 143025,
    prefectureId: 43,
    name: '西原村',
  },
  {
    id: 143026,
    prefectureId: 43,
    name: '南阿蘇村',
  },
  {
    id: 143027,
    prefectureId: 43,
    name: '御船町',
  },
  {
    id: 143028,
    prefectureId: 43,
    name: '嘉島町',
  },
  {
    id: 143029,
    prefectureId: 43,
    name: '益城町',
  },
  {
    id: 143030,
    prefectureId: 43,
    name: '甲佐町',
  },
  {
    id: 143031,
    prefectureId: 43,
    name: '山都町',
  },
  {
    id: 143032,
    prefectureId: 43,
    name: '氷川町',
  },
  {
    id: 143033,
    prefectureId: 43,
    name: '芦北町',
  },
  {
    id: 143034,
    prefectureId: 43,
    name: '津奈木町',
  },
  {
    id: 143035,
    prefectureId: 43,
    name: '錦町',
  },
  {
    id: 143036,
    prefectureId: 43,
    name: '多良木町',
  },
  {
    id: 143037,
    prefectureId: 43,
    name: '湯前町',
  },
  {
    id: 143038,
    prefectureId: 43,
    name: '水上村',
  },
  {
    id: 143039,
    prefectureId: 43,
    name: '相良村',
  },
  {
    id: 143040,
    prefectureId: 43,
    name: '五木村',
  },
  {
    id: 143041,
    prefectureId: 43,
    name: '山江村',
  },
  {
    id: 143042,
    prefectureId: 43,
    name: '球磨村',
  },
  {
    id: 143043,
    prefectureId: 43,
    name: 'あさぎり町',
  },
  {
    id: 143044,
    prefectureId: 43,
    name: '苓北町',
  },
  {
    id: 144000,
    prefectureId: 44,
    name: '大分市',
  },
  {
    id: 144001,
    prefectureId: 44,
    name: '別府市',
  },
  {
    id: 144002,
    prefectureId: 44,
    name: '中津市',
  },
  {
    id: 144003,
    prefectureId: 44,
    name: '日田市',
  },
  {
    id: 144004,
    prefectureId: 44,
    name: '佐伯市',
  },
  {
    id: 144005,
    prefectureId: 44,
    name: '臼杵市',
  },
  {
    id: 144006,
    prefectureId: 44,
    name: '津久見市',
  },
  {
    id: 144007,
    prefectureId: 44,
    name: '竹田市',
  },
  {
    id: 144008,
    prefectureId: 44,
    name: '豊後高田市',
  },
  {
    id: 144009,
    prefectureId: 44,
    name: '杵築市',
  },
  {
    id: 144010,
    prefectureId: 44,
    name: '宇佐市',
  },
  {
    id: 144011,
    prefectureId: 44,
    name: '豊後大野市',
  },
  {
    id: 144012,
    prefectureId: 44,
    name: '由布市',
  },
  {
    id: 144013,
    prefectureId: 44,
    name: '国東市',
  },
  {
    id: 144014,
    prefectureId: 44,
    name: '姫島村',
  },
  {
    id: 144015,
    prefectureId: 44,
    name: '日出町',
  },
  {
    id: 144016,
    prefectureId: 44,
    name: '九重町',
  },
  {
    id: 144017,
    prefectureId: 44,
    name: '玖珠町',
  },
  {
    id: 145000,
    prefectureId: 45,
    name: '宮崎市',
  },
  {
    id: 145001,
    prefectureId: 45,
    name: '都城市',
  },
  {
    id: 145002,
    prefectureId: 45,
    name: '延岡市',
  },
  {
    id: 145003,
    prefectureId: 45,
    name: '日南市',
  },
  {
    id: 145004,
    prefectureId: 45,
    name: '小林市',
  },
  {
    id: 145005,
    prefectureId: 45,
    name: '日向市',
  },
  {
    id: 145006,
    prefectureId: 45,
    name: '串間市',
  },
  {
    id: 145007,
    prefectureId: 45,
    name: '西都市',
  },
  {
    id: 145008,
    prefectureId: 45,
    name: 'えびの市',
  },
  {
    id: 145009,
    prefectureId: 45,
    name: '三股町',
  },
  {
    id: 145010,
    prefectureId: 45,
    name: '高原町',
  },
  {
    id: 145011,
    prefectureId: 45,
    name: '国富町',
  },
  {
    id: 145012,
    prefectureId: 45,
    name: '綾町',
  },
  {
    id: 145013,
    prefectureId: 45,
    name: '高鍋町',
  },
  {
    id: 145014,
    prefectureId: 45,
    name: '新富町',
  },
  {
    id: 145015,
    prefectureId: 45,
    name: '西米良村',
  },
  {
    id: 145016,
    prefectureId: 45,
    name: '木城町',
  },
  {
    id: 145017,
    prefectureId: 45,
    name: '川南町',
  },
  {
    id: 145018,
    prefectureId: 45,
    name: '都農町',
  },
  {
    id: 145019,
    prefectureId: 45,
    name: '門川町',
  },
  {
    id: 145020,
    prefectureId: 45,
    name: '諸塚村',
  },
  {
    id: 145021,
    prefectureId: 45,
    name: '椎葉村',
  },
  {
    id: 145022,
    prefectureId: 45,
    name: '美郷町',
  },
  {
    id: 145023,
    prefectureId: 45,
    name: '高千穂町',
  },
  {
    id: 145024,
    prefectureId: 45,
    name: '日之影町',
  },
  {
    id: 145025,
    prefectureId: 45,
    name: '五ヶ瀬町',
  },
  {
    id: 146000,
    prefectureId: 46,
    name: '鹿児島市',
  },
  {
    id: 146001,
    prefectureId: 46,
    name: '鹿屋市',
  },
  {
    id: 146002,
    prefectureId: 46,
    name: '枕崎市',
  },
  {
    id: 146003,
    prefectureId: 46,
    name: '阿久根市',
  },
  {
    id: 146004,
    prefectureId: 46,
    name: '出水市',
  },
  {
    id: 146005,
    prefectureId: 46,
    name: '指宿市',
  },
  {
    id: 146006,
    prefectureId: 46,
    name: '西之表市',
  },
  {
    id: 146007,
    prefectureId: 46,
    name: '垂水市',
  },
  {
    id: 146008,
    prefectureId: 46,
    name: '薩摩川内市',
  },
  {
    id: 146009,
    prefectureId: 46,
    name: '日置市',
  },
  {
    id: 146010,
    prefectureId: 46,
    name: '曽於市',
  },
  {
    id: 146011,
    prefectureId: 46,
    name: '霧島市',
  },
  {
    id: 146012,
    prefectureId: 46,
    name: 'いちき串木野市',
  },
  {
    id: 146013,
    prefectureId: 46,
    name: '南さつま市',
  },
  {
    id: 146014,
    prefectureId: 46,
    name: '志布志市',
  },
  {
    id: 146015,
    prefectureId: 46,
    name: '奄美市',
  },
  {
    id: 146016,
    prefectureId: 46,
    name: '南九州市',
  },
  {
    id: 146017,
    prefectureId: 46,
    name: '伊佐市',
  },
  {
    id: 146018,
    prefectureId: 46,
    name: '姶良市',
  },
  {
    id: 146019,
    prefectureId: 46,
    name: '三島村',
  },
  {
    id: 146020,
    prefectureId: 46,
    name: '十島村',
  },
  {
    id: 146021,
    prefectureId: 46,
    name: 'さつま町',
  },
  {
    id: 146022,
    prefectureId: 46,
    name: '長島町',
  },
  {
    id: 146023,
    prefectureId: 46,
    name: '湧水町',
  },
  {
    id: 146024,
    prefectureId: 46,
    name: '大崎町',
  },
  {
    id: 146025,
    prefectureId: 46,
    name: '東串良町',
  },
  {
    id: 146026,
    prefectureId: 46,
    name: '錦江町',
  },
  {
    id: 146027,
    prefectureId: 46,
    name: '南大隅町',
  },
  {
    id: 146028,
    prefectureId: 46,
    name: '肝付町',
  },
  {
    id: 146029,
    prefectureId: 46,
    name: '中種子町',
  },
  {
    id: 146030,
    prefectureId: 46,
    name: '南種子町',
  },
  {
    id: 146031,
    prefectureId: 46,
    name: '屋久島町',
  },
  {
    id: 146032,
    prefectureId: 46,
    name: '大和村',
  },
  {
    id: 146033,
    prefectureId: 46,
    name: '宇検村',
  },
  {
    id: 146034,
    prefectureId: 46,
    name: '瀬戸内町',
  },
  {
    id: 146035,
    prefectureId: 46,
    name: '龍郷町',
  },
  {
    id: 146036,
    prefectureId: 46,
    name: '喜界町',
  },
  {
    id: 146037,
    prefectureId: 46,
    name: '徳之島町',
  },
  {
    id: 146038,
    prefectureId: 46,
    name: '天城町',
  },
  {
    id: 146039,
    prefectureId: 46,
    name: '伊仙町',
  },
  {
    id: 146040,
    prefectureId: 46,
    name: '和泊町',
  },
  {
    id: 146041,
    prefectureId: 46,
    name: '知名町',
  },
  {
    id: 146042,
    prefectureId: 46,
    name: '与論町',
  },
  {
    id: 147000,
    prefectureId: 47,
    name: '那覇市',
  },
  {
    id: 147001,
    prefectureId: 47,
    name: '宜野湾市',
  },
  {
    id: 147002,
    prefectureId: 47,
    name: '石垣市',
  },
  {
    id: 147003,
    prefectureId: 47,
    name: '浦添市',
  },
  {
    id: 147004,
    prefectureId: 47,
    name: '名護市',
  },
  {
    id: 147005,
    prefectureId: 47,
    name: '糸満市',
  },
  {
    id: 147006,
    prefectureId: 47,
    name: '沖縄市',
  },
  {
    id: 147007,
    prefectureId: 47,
    name: '豊見城市',
  },
  {
    id: 147008,
    prefectureId: 47,
    name: 'うるま市',
  },
  {
    id: 147009,
    prefectureId: 47,
    name: '宮古島市',
  },
  {
    id: 147010,
    prefectureId: 47,
    name: '南城市',
  },
  {
    id: 147011,
    prefectureId: 47,
    name: '国頭村',
  },
  {
    id: 147012,
    prefectureId: 47,
    name: '大宜味村',
  },
  {
    id: 147013,
    prefectureId: 47,
    name: '東村',
  },
  {
    id: 147014,
    prefectureId: 47,
    name: '今帰仁村',
  },
  {
    id: 147015,
    prefectureId: 47,
    name: '本部町',
  },
  {
    id: 147016,
    prefectureId: 47,
    name: '恩納村',
  },
  {
    id: 147017,
    prefectureId: 47,
    name: '宜野座村',
  },
  {
    id: 147018,
    prefectureId: 47,
    name: '金武町',
  },
  {
    id: 147019,
    prefectureId: 47,
    name: '伊江村',
  },
  {
    id: 147020,
    prefectureId: 47,
    name: '読谷村',
  },
  {
    id: 147021,
    prefectureId: 47,
    name: '嘉手納町',
  },
  {
    id: 147022,
    prefectureId: 47,
    name: '北谷町',
  },
  {
    id: 147023,
    prefectureId: 47,
    name: '北中城村',
  },
  {
    id: 147024,
    prefectureId: 47,
    name: '中城村',
  },
  {
    id: 147025,
    prefectureId: 47,
    name: '西原町',
  },
  {
    id: 147026,
    prefectureId: 47,
    name: '与那原町',
  },
  {
    id: 147027,
    prefectureId: 47,
    name: '南風原町',
  },
  {
    id: 147028,
    prefectureId: 47,
    name: '渡嘉敷村',
  },
  {
    id: 147029,
    prefectureId: 47,
    name: '座間味村',
  },
  {
    id: 147030,
    prefectureId: 47,
    name: '粟国村',
  },
  {
    id: 147031,
    prefectureId: 47,
    name: '渡名喜村',
  },
  {
    id: 147032,
    prefectureId: 47,
    name: '南大東村',
  },
  {
    id: 147033,
    prefectureId: 47,
    name: '北大東村',
  },
  {
    id: 147034,
    prefectureId: 47,
    name: '伊平屋村',
  },
  {
    id: 147035,
    prefectureId: 47,
    name: '伊是名村',
  },
  {
    id: 147036,
    prefectureId: 47,
    name: '久米島町',
  },
  {
    id: 147037,
    prefectureId: 47,
    name: '八重瀬町',
  },
  {
    id: 147038,
    prefectureId: 47,
    name: '多良間村',
  },
  {
    id: 147039,
    prefectureId: 47,
    name: '竹富町',
  },
  {
    id: 147040,
    prefectureId: 47,
    name: '与那国町',
  },
]

export default cityData
