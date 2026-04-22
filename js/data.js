const POKEMON_DATA = {
    seasonal: [
        {
            id: 'fen-fen-xing',
            name: '粉粉星',
            emoji: '⭐',
            type: 'seasonal',
            description: 'S1赛季奇遇限定异色精灵',
            family: '粉粉星',
            note: '赛季奇遇精灵，果实需第6周获取',
            imageDesc: '洛克王国粉粉星，可爱的粉色星星形状精灵，闪闪发光，Q版卡通风格'
        },
        {
            id: 'fen-xing-zai',
            name: '粉星仔',
            emoji: '🌟',
            type: 'seasonal',
            description: 'S1赛季奇遇限定异色精灵',
            family: '粉星仔',
            note: '推荐在庇护所放怖哭菇和不挂蝌果实，比例1:1',
            imageDesc: '洛克王国粉星仔，蓝色星星精灵，异色版本为粉色，可爱Q版风格'
        },
        {
            id: 'kong-kong-lu',
            name: '空空颅',
            emoji: '💀',
            type: 'seasonal',
            description: 'S1赛季奇遇限定异色精灵',
            family: '空空颅',
            note: '赛季奇遇精灵，原蓝灰配色',
            imageDesc: '洛克王国空空颅，可爱的骷髅头精灵，Q版卡通风格，带点幽灵气质'
        },
        {
            id: 'yue-ya-xue-xiong',
            name: '月牙雪熊',
            emoji: '❄️',
            type: 'seasonal',
            description: 'S1赛季奇遇限定异色精灵',
            family: '月牙雪熊',
            note: '赛季奇遇精灵，原蓝白配色，异色为粉色',
            imageDesc: '洛克王国月牙雪熊，可爱的白色北极熊精灵，异色为粉色，Q版毛茸茸风格'
        },
        {
            id: 'bei-se',
            name: '贝瑟',
            emoji: '🔩',
            type: 'seasonal',
            description: 'S1赛季奇遇限定异色精灵',
            family: '贝古斯',
            note: '赛季奇遇精灵，进化形态为贝古斯/机械方方',
            imageDesc: '洛克王国贝瑟，可爱的机械蜗牛精灵，Q版卡通风格，金属质感'
        },
        {
            id: 'shuang-deng-yu',
            name: '双灯鱼',
            emoji: '💡',
            type: 'seasonal',
            description: 'S1赛季奇遇限定异色精灵',
            family: '利灯鱼',
            note: '赛季奇遇精灵，进化形态为利灯鱼',
            imageDesc: '洛克王国双灯鱼，可爱的灯笼鱼精灵，头顶发光，Q版卡通风格'
        },
        {
            id: 'chai-zha-chong',
            name: '柴渣虫',
            emoji: '🔥',
            type: 'seasonal',
            description: 'S1赛季奇遇限定异色精灵',
            family: '燃薪虫',
            note: '赛季奇遇精灵，进化形态为燃薪虫',
            imageDesc: '洛克王国柴渣虫，可爱的小火虫精灵，身体燃烧火焰，Q版卡通风格'
        },
        {
            id: 'qie-guang-wen',
            name: '窃光纹',
            emoji: '🐝',
            type: 'seasonal',
            description: 'S1赛季奇遇限定异色精灵',
            family: '窃光纹',
            note: '赛季奇遇精灵，也叫嗜光嗡嗡',
            imageDesc: '洛克王国窃光纹，可爱的蜜蜂精灵，嗜光嗡嗡，Q版卡通风格，黄黑条纹'
        }
    ],
    regular: [
        {
            id: 'zhi-yu-tu',
            name: '治愈兔',
            emoji: '🐰',
            type: 'regular',
            description: '常驻异色精灵',
            family: '治愈兔',
            note: '原白色，异色为红色',
            imageDesc: '洛克王国治愈兔，可爱的白色兔子精灵，异色为红色，Q版萌系风格'
        },
        {
            id: 'ku-la',
            name: '酷拉',
            emoji: '⚡',
            type: 'regular',
            description: '常驻异色精灵',
            family: '酷拉',
            note: '原蓝黄配色，异色为黑黄配色，也叫拉特',
            imageDesc: '洛克王国酷拉，电系精灵，黄色身体蓝色闪电，Q版卡通风格'
        },
        {
            id: 'ran-xin-chong',
            name: '燃薪虫',
            emoji: '🔥',
            type: 'regular',
            description: '常驻异色精灵',
            family: '燃薪虫',
            note: '游戏内常驻异色，火系精灵',
            imageDesc: '洛克王国燃薪虫，可爱的火虫精灵，身体燃烧橙色火焰，Q版卡通风格'
        },
        {
            id: 'e-mo-lang',
            name: '异色恶魔狼',
            emoji: '🐺',
            type: 'regular',
            description: '常驻异色精灵',
            family: '恶魔狼',
            note: '原黑红配色，异色为白紫配色',
            imageDesc: '洛克王国恶魔狼，可爱的小狼精灵，黑色身体红色眼睛，异色为白色紫色，Q版风格'
        },
        {
            id: 'ji-xie-fang-fang',
            name: '机械方方',
            emoji: '🤖',
            type: 'regular',
            description: '常驻异色精灵',
            family: '机械方方',
            note: '原蓝橙配色，异色为白橙配色，也叫立方人、贝古斯',
            imageDesc: '洛克王国机械方方，可爱的方形机器人精灵，蓝色橙色配色，Q版卡通风格'
        },
        {
            id: 'li-deng-yu',
            name: '利灯鱼',
            emoji: '🐟',
            type: 'regular',
            description: '常驻异色精灵',
            family: '利灯鱼',
            note: '游戏内常驻异色，双灯鱼进化形态',
            imageDesc: '洛克王国利灯鱼，可爱的灯笼鱼精灵，头顶大灯笼发光，Q版卡通风格'
        },
        {
            id: 'hu-hu-zhu',
            name: '呼呼猪',
            emoji: '🐷',
            type: 'regular',
            description: '常驻异色精灵',
            family: '呼呼猪',
            note: '原蓝白配色，异色为棕黄配色，进化为獠牙猪',
            imageDesc: '洛克王国呼呼猪，可爱的小猪精灵，蓝色身体粉色鼻子，Q版卡通风格'
        },
        {
            id: 'xue-ying-wa-wa',
            name: '雪影蛙蛙',
            emoji: '🐸',
            type: 'regular',
            description: '常驻异色精灵',
            family: '雪影蛙蛙',
            note: '游戏内常驻异色，冰系青蛙精灵',
            imageDesc: '洛克王国雪影蛙蛙，可爱的冰系青蛙精灵，浅蓝色身体，Q版卡通风格'
        }
    ],
    battlepass: [
        {
            id: 'rong-xian-zi',
            name: '绒仙子',
            emoji: '🧚',
            type: 'battlepass',
            description: 'S1战令专属异色精灵',
            family: '绒仙子',
            note: '开通高级战令获得，原白黄配色，异色为粉紫渐变，仙气十足',
            imageDesc: '洛克王国绒仙子，可爱的仙子精灵，粉色紫色渐变翅膀，仙气飘飘，Q版萌系风格'
        },
        {
            id: 'ji-guang-qian-shou',
            name: '极光千兽',
            emoji: '🦄',
            type: 'battlepass',
            description: 'S1战令专属异色精灵',
            family: '极光千兽',
            note: '开通高级战令获得，也叫疾光千兽，战令二选一',
            imageDesc: '洛克王国极光千兽，梦幻独角兽精灵，彩虹色鬃毛，极光特效，Q版卡通风格'
        }
    ]
};

const GUARANTEE_COUNT = 80;

const SHINY_PROBABILITY = 0.018;

const MECHANISM_INFO = {
    title: '异色刷取机制',
    description: '了解如何高效刷取异色精灵',
    steps: [
        {
            title: '触发噩梦枷锁',
            content: '连续抓同系/同家族精灵，会刷出发黑、带护盾的污染怪。'
        },
        {
            title: '打破污染盾',
            content: '打破污染盾 = 1次保底计数。每次破盾约有1.8%概率直接出异色。'
        },
        {
            title: '保底机制',
            content: `同家族累计${GUARANTEE_COUNT}次破盾，第${GUARANTEE_COUNT}次必出异色。保底不清零、不重置，跨家族才会重置。`
        },
        {
            title: '推荐刷法',
            content: '推荐使用"3×3 双系循环刷法"可以高效刷取异色精灵。'
        }
    ]
};

function getAllPokemon() {
    return [
        ...POKEMON_DATA.seasonal,
        ...POKEMON_DATA.regular,
        ...POKEMON_DATA.battlepass
    ];
}

function getPokemonById(id) {
    const allPokemon = getAllPokemon();
    return allPokemon.find(p => p.id === id);
}

function getTypeLabel(type) {
    const labels = {
        seasonal: '赛季限定',
        regular: '常驻异色',
        battlepass: '战令异色'
    };
    return labels[type] || type;
}

function getTypeClass(type) {
    return type;
}

function getImageUrl(pokemon) {
    if (pokemon.imageDesc) {
        const encoded = encodeURIComponent(pokemon.imageDesc);
        return `https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=${encoded}&image_size=square_hd`;
    }
    return null;
}
