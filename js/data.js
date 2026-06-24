const surnameData = {
    '李': {
        char: '李',
        population: '1.01亿',
        ranking: '2',
        history: '3000+',
        origin: [
            '李姓源出嬴姓，血缘先祖为皋陶（一作咎繇，偃姓或赢姓），皋陶曾被任命为舜的大理（掌管刑法的官），遂以官命族为理氏（"理""李"古字相通），先为理氏，后为李氏。',
            '商朝末年，皋陶后裔理徵，在朝为官，因直谏得罪了商纣王，而被处死，其妻契和氏带着儿子利贞逃难时，因食李子充饥，才得以活命，故不敢称理，便改姓李氏。',
            '另有一说，据史籍记载，周朝以前未见有李氏，自从有老子姓李，名耳，为利贞的后裔，因祖上世代为理官，理、李两字古音相通，便也以李为氏。'
        ],
        migration: [
            { dynasty: '先秦时期', place: '河南鹿邑', desc: '李姓最早活动于豫东地区' },
            { dynasty: '秦汉时期', place: '甘肃、陕西', desc: '李姓向西北迁徙，陇西李氏成为望族' },
            { dynasty: '唐朝时期', place: '全国', desc: '李姓成为国姓，皇室分封各地，人口激增' },
            { dynasty: '宋元时期', place: '江南、福建', desc: '靖康之变后，李姓大规模南迁' },
            { dynasty: '明清时期', place: '海外', desc: '东南沿海李氏开始迁居台湾及东南亚' }
        ],
        counties: ['陇西郡', '赵郡', '顿丘郡', '中山郡', '广汉郡', '渤海郡'],
        halls: ['陇西堂', '青莲堂', '太白堂', '西平堂']
    },
    '王': {
        char: '王',
        population: '1.05亿',
        ranking: '1',
        history: '3000+',
        origin: [
            '王姓源出姬姓。周灵王之子太子晋，称王子晋，因直谏而被废为平民。其子宗敬仍在朝中任司徒之职，时人因其是王族的后代便称为"王家"，这支族人遂以王为氏。',
            '先秦时期，这支王姓一直活跃于河南洛阳一带，秦末汉初，王离之子王元和王威，为避战乱分别迁徙至山东琅琊、山西太原，最终发展成琅琊王氏和太原王氏的两大王姓望族。',
            '此外，还有部分王姓源自子姓、妫姓，以及少数民族改姓或赐姓。'
        ],
        migration: [
            { dynasty: '先秦时期', place: '河南洛阳', desc: '王姓发源于中原地区' },
            { dynasty: '秦汉时期', place: '山东、山西', desc: '形成琅琊、太原两大望族' },
            { dynasty: '魏晋南北朝', place: '江南', desc: '永嘉之乱后，琅琊王氏随晋室南渡' },
            { dynasty: '隋唐时期', place: '全国', desc: '王姓已遍布全国各地' },
            { dynasty: '明清时期', place: '海外', desc: '王姓族人向海外拓展' }
        ],
        counties: ['太原郡', '琅琊郡', '北海郡', '陈留郡', '东海郡'],
        halls: ['太原堂', '琅琊堂', '三槐堂', '槐荫堂']
    },
    '张': {
        char: '张',
        population: '9500万',
        ranking: '3',
        history: '5000+',
        origin: [
            '张姓源自黄帝之孙挥。据《新唐书·宰相世系表》所载："黄帝子少昊青阳氏第五子挥为弓正，始制弓矢，子孙赐姓张氏。"',
            '挥是古代弓的发明者，他担任弓正（监管制造弓箭的官职），观弧星，始制弓矢，被赐姓张。其活动地点在当时的都城青阳，即今天的河北清河一带。',
            '张姓是一个典型的多民族、多源流姓氏，除源自挥公外，还有源自姬姓、改姓等。'
        ],
        migration: [
            { dynasty: '上古时期', place: '河北清河', desc: '张姓始祖挥公发明弓矢，受封于清河' },
            { dynasty: '西周时期', place: '陕西、河南', desc: '张姓开始向黄河流域扩散' },
            { dynasty: '秦汉时期', place: '全国', desc: '张姓成为北方大姓，张良、张耳等闻名于世' },
            { dynasty: '唐宋时期', place: '江南', desc: '张姓随南迁浪潮进入江南地区' },
            { dynasty: '明清时期', place: '海外', desc: '东南沿海张姓迁居台湾及东南亚' }
        ],
        counties: ['清河郡', '南阳郡', '吴郡', '安定郡', '敦煌郡'],
        halls: ['清河堂', '百忍堂', '金鉴堂', '孝友堂']
    },
    '刘': {
        char: '刘',
        population: '7000万',
        ranking: '4',
        history: '4000+',
        origin: [
            '刘姓最早一支源自尧的后裔刘累，故刘累为刘姓得姓始祖。刘累生于夏朝后期，是陶唐氏帝尧的后裔，因擅长养龙，被夏王孔甲封为御龙氏。',
            '刘累的后裔在商代为豕韦氏，在周代为唐杜氏。周宣王时，杜伯之子隰叔逃到晋国，其后代士会因迎立公子雍之事留在秦国，后虽归晋，但有部分族人留在秦国，恢复刘姓。',
            '汉朝是刘姓的鼎盛和发展时期，汉高祖刘邦建立西汉王朝后，分封同姓于各地，刘姓成为国姓，人口急剧增长。'
        ],
        migration: [
            { dynasty: '夏朝', place: '河南偃师', desc: '刘累为夏帝孔甲养龙，居河南' },
            { dynasty: '战国时期', place: '江苏沛县', desc: '刘邦家族居于沛' },
            { dynasty: '汉朝', place: '全国', desc: '汉朝建立，刘姓皇室分封各地' },
            { dynasty: '魏晋南北朝', place: '江南', desc: '部分刘姓随晋室南渡' },
            { dynasty: '唐宋以后', place: '东南沿海', desc: '刘姓向闽粤及海外发展' }
        ],
        counties: ['彭城郡', '沛郡', '弘农郡', '河间郡', '中山郡'],
        halls: ['彭城堂', '藜照堂', '中山堂', '蒲编堂']
    },
    '陈': {
        char: '陈',
        population: '6300万',
        ranking: '5',
        history: '3000+',
        origin: [
            '陈姓源自妫姓，是舜帝的后裔。周武王灭商后，追封前代圣王的后人妫满于陈（今河南淮阳），建立陈国，妫满为陈胡公。',
            '陈胡公满的子孙便以国为姓，称陈氏。陈姓在春秋中期因陈国内乱，陈厉公之子陈完逃到齐国，改姓田，其后代后来取代姜姓齐国，建立田氏齐国。',
            '陈姓还有一支源自少数民族改姓，以及其他支系，但都以陈胡公为始祖。'
        ],
        migration: [
            { dynasty: '西周', place: '河南淮阳', desc: '陈胡公满受封于陈，建立陈国' },
            { dynasty: '春秋战国', place: '山东、河南', desc: '陈完奔齐，陈氏（田氏）在齐发展' },
            { dynasty: '西晋末年', place: '福建', desc: '陈姓入闽，成为闽地大姓' },
            { dynasty: '唐宋时期', place: '广东、江西', desc: '陈姓成为南方第一大姓' },
            { dynasty: '明清时期', place: '台湾、海外', desc: '陈姓族人大量迁居台湾及南洋' }
        ],
        counties: ['颍川郡', '汝南郡', '下邳郡', '广陵郡', '东海郡'],
        halls: ['颍川堂', '德星堂', '德聚堂', '三恪堂']
    }
};

const familyData = [
    {
        id: 1,
        name: '湖南长沙李氏家族',
        surname: '李',
        memberCount: 156,
        generationCount: 7,
        origin: '江西吉安',
        generations: '永,昌,世,德,光,宗,耀',
        desc: '明洪武年间由江西吉安迁至长沙，已传7代',
        tree: {
            id: 'gen1_li',
            name: '李永茂',
            gender: 'male',
            birth: '1920-03-15',
            death: '2005-10-08',
            deceased: true,
            generation: '永',
            generationNum: 1,
            spouse: {
                id: 'gen1_li_spouse',
                name: '张玉兰',
                gender: 'female',
                birth: '1922-07-22',
                death: '2010-02-14',
                deceased: true
            },
            tombLocation: '湖南省长沙市岳麓区莲花镇',
            children: [
                {
                    id: 'gen2_li_1',
                    name: '李昌华',
                    gender: 'male',
                    birth: '1945-05-10',
                    deceased: false,
                    generation: '昌',
                    generationNum: 2,
                    spouse: {
                        id: 'gen2_li_1_spouse',
                        name: '王淑芬',
                        gender: 'female',
                        birth: '1947-09-03',
                        deceased: false
                    },
                    children: [
                        {
                            id: 'gen3_li_1',
                            name: '李世明',
                            gender: 'male',
                            birth: '1968-01-20',
                            deceased: false,
                            generation: '世',
                            generationNum: 3,
                            isSelf: true,
                            spouse: {
                                id: 'gen3_li_1_spouse',
                                name: '刘芳',
                                gender: 'female',
                                birth: '1970-04-12',
                                deceased: false
                            },
                            children: [
                                {
                                    id: 'gen4_li_1',
                                    name: '李德文',
                                    gender: 'male',
                                    birth: '1993-08-25',
                                    deceased: false,
                                    generation: '德',
                                    generationNum: 4,
                                    spouse: null,
                                    children: []
                                },
                                {
                                    id: 'gen4_li_2',
                                    name: '李德武',
                                    gender: 'male',
                                    birth: '1996-12-03',
                                    deceased: false,
                                    generation: '德',
                                    generationNum: 4,
                                    spouse: null,
                                    children: []
                                }
                            ]
                        },
                        {
                            id: 'gen3_li_2',
                            name: '李小红',
                            gender: 'female',
                            birth: '1972-06-18',
                            deceased: false,
                            generation: '世',
                            generationNum: 3,
                            spouse: null,
                            children: []
                        }
                    ]
                },
                {
                    id: 'gen2_li_2',
                    name: '李昌荣',
                    gender: 'male',
                    birth: '1948-11-25',
                    deceased: false,
                    generation: '昌',
                    generationNum: 2,
                    spouse: {
                        id: 'gen2_li_2_spouse',
                        name: '陈秀兰',
                        gender: 'female',
                        birth: '1950-03-08',
                        deceased: true,
                        death: '2018-07-20',
                        tombLocation: '湖南省长沙市望城区'
                    },
                    children: [
                        {
                            id: 'gen3_li_3',
                            name: '李世强',
                            gender: 'male',
                            birth: '1975-09-12',
                            deceased: false,
                            generation: '世',
                            generationNum: 3,
                            spouse: {
                                id: 'gen3_li_3_spouse',
                                name: '赵敏',
                                gender: 'female',
                                birth: '1977-11-30',
                                deceased: false
                            },
                            children: [
                                {
                                    id: 'gen4_li_3',
                                    name: '李德馨',
                                    gender: 'female',
                                    birth: '2001-02-14',
                                    deceased: false,
                                    generation: '德',
                                    generationNum: 4,
                                    spouse: null,
                                    children: []
                                }
                            ]
                        }
                    ]
                },
                {
                    id: 'gen2_li_3',
                    name: '李昌秀',
                    gender: 'female',
                    birth: '1952-04-07',
                    deceased: false,
                    generation: '昌',
                    generationNum: 2,
                    spouse: null,
                    children: []
                }
            ]
        }
    },
    {
        id: 2,
        name: '浙江杭州王氏家族',
        surname: '王',
        memberCount: 89,
        generationCount: 5,
        origin: '浙江绍兴',
        generations: '家,传,忠,孝,诗',
        desc: '书香门第，世代耕读',
        tree: {
            id: 'gen1_wang',
            name: '王家桢',
            gender: 'male',
            birth: '1930-02-10',
            death: '2015-05-20',
            deceased: true,
            generation: '家',
            generationNum: 1,
            spouse: {
                id: 'gen1_wang_spouse',
                name: '李慧娟',
                gender: 'female',
                birth: '1932-08-15',
                deceased: false
            },
            tombLocation: '浙江省杭州市余杭区径山镇',
            children: [
                {
                    id: 'gen2_wang_1',
                    name: '王传福',
                    gender: 'male',
                    birth: '1955-04-18',
                    deceased: false,
                    generation: '传',
                    generationNum: 2,
                    spouse: {
                        id: 'gen2_wang_1_spouse',
                        name: '张桂英',
                        gender: 'female',
                        birth: '1957-12-03',
                        deceased: false
                    },
                    children: [
                        {
                            id: 'gen3_wang_1',
                            name: '王忠国',
                            gender: 'male',
                            birth: '1982-07-22',
                            deceased: false,
                            generation: '忠',
                            generationNum: 3,
                            spouse: {
                                id: 'gen3_wang_1_spouse',
                                name: '陈雅琪',
                                gender: 'female',
                                birth: '1985-03-15',
                                deceased: false
                            },
                            children: [
                                {
                                    id: 'gen4_wang_1',
                                    name: '王孝轩',
                                    gender: 'male',
                                    birth: '2010-10-01',
                                    deceased: false,
                                    generation: '孝',
                                    generationNum: 4,
                                    spouse: null,
                                    children: []
                                }
                            ]
                        }
                    ]
                }
            ]
        }
    },
    {
        id: 3,
        name: '广东梅州张氏家族',
        surname: '张',
        memberCount: 234,
        generationCount: 8,
        origin: '福建宁化',
        generations: '化,云,腾,起,风,秀,书,香',
        desc: '客家张氏，由闽入粤',
        tree: {
            id: 'gen1_zhang',
            name: '张化孙',
            gender: 'male',
            birth: '1900-01-01',
            death: '1985-08-15',
            deceased: true,
            generation: '化',
            generationNum: 1,
            spouse: {
                id: 'gen1_zhang_spouse',
                name: '黄氏',
                gender: 'female',
                birth: '1902-03-20',
                death: '1988-11-10',
                deceased: true
            },
            tombLocation: '广东省梅州市梅县区松口镇',
            children: []
        }
    },
    {
        id: 4,
        name: '四川成都刘氏家族',
        surname: '刘',
        memberCount: 112,
        generationCount: 6,
        origin: '湖北麻城',
        generations: '国,正,天,心,顺,清',
        desc: '湖广填四川时迁入',
        tree: {
            id: 'gen1_liu',
            name: '刘国栋',
            gender: 'male',
            birth: '1925-10-05',
            death: '2008-04-22',
            deceased: true,
            generation: '国',
            generationNum: 1,
            spouse: {
                id: 'gen1_liu_spouse',
                name: '周淑华',
                gender: 'female',
                birth: '1928-06-18',
                deceased: false
            },
            tombLocation: '四川省成都市郫都区安德镇',
            children: []
        }
    }
];

const memorialData = {
    ancestors: [
        {
            id: 'ancestor1',
            name: '李永茂',
            birth: '1920-03-15',
            death: '2005-10-08',
            location: '湖南省长沙市岳麓区莲花镇',
            photo: '👴'
        },
        {
            id: 'ancestor2',
            name: '张玉兰',
            birth: '1922-07-22',
            death: '2010-02-14',
            location: '湖南省长沙市岳麓区莲花镇',
            photo: '👵'
        },
        {
            id: 'ancestor3',
            name: '陈秀兰',
            birth: '1950-03-08',
            death: '2018-07-20',
            location: '湖南省长沙市望城区',
            photo: '👵'
        }
    ],
    upcoming: [
        {
            id: 'up1',
            date: '2026-07-15',
            title: '李永茂忌日',
            desc: '农历六月初十，周年祭'
        },
        {
            id: 'up2',
            date: '2026-08-22',
            title: '中元节祭祖',
            desc: '传统节日，合家祭扫'
        }
    ]
};

const birthdayReminders = [
    { name: '李昌华', birthday: '1945-05-10', days: 7, relation: '父亲' },
    { name: '王淑芬', birthday: '1947-09-03', days: 70, relation: '母亲' },
    { name: '刘芳', birthday: '1970-04-12', days: -40, relation: '配偶' },
    { name: '李德文', birthday: '1993-08-25', days: 61, relation: '儿子' },
    { name: '李德武', birthday: '1996-12-03', days: 161, relation: '儿子' }
];

const clanSearchResults = [
    { name: '湖南长沙李氏家族', surname: '李', members: 156, region: '湖南长沙', generationMatch: true },
    { name: '湖南岳阳李氏家族', surname: '李', members: 89, region: '湖南岳阳', generationMatch: true },
    { name: '湖南湘潭李氏家族', surname: '李', members: 67, region: '湖南湘潭', generationMatch: false },
    { name: '湖北武汉李氏家族', surname: '李', members: 201, region: '湖北武汉', generationMatch: false }
];
