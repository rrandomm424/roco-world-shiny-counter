const WIKI_BASE_URL = 'https://wiki.lcx.cab/lk/imgs/';

function getWikiImageUrl(name, isShiny = false) {
    const suffix = isShiny ? '异色' : '';
    return `${WIKI_BASE_URL}${name}${suffix}.webp`;
}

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
            imageUrl: getWikiImageUrl('粉粉星'),
            shinyImageUrl: getWikiImageUrl('粉粉星', true)
        },
        {
            id: 'fen-xing-zai',
            name: '粉星仔',
            emoji: '🌟',
            type: 'seasonal',
            description: 'S1赛季奇遇限定异色精灵',
            family: '粉星仔',
            note: '推荐在庇护所放怖哭菇和不挂蝌果实，比例1:1',
            imageUrl: getWikiImageUrl('粉星仔'),
            shinyImageUrl: getWikiImageUrl('粉星仔', true)
        },
        {
            id: 'kong-kong-lu',
            name: '空空颅',
            emoji: '💀',
            type: 'seasonal',
            description: 'S1赛季奇遇限定异色精灵',
            family: '空空颅',
            note: '赛季奇遇精灵，原蓝灰配色',
            imageUrl: getWikiImageUrl('空空颅'),
            shinyImageUrl: getWikiImageUrl('空空颅', true)
        },
        {
            id: 'yue-ya-xue-xiong',
            name: '月牙雪熊',
            emoji: '❄️',
            type: 'seasonal',
            description: 'S1赛季奇遇限定异色精灵',
            family: '月牙雪熊',
            note: '赛季奇遇精灵，原蓝白配色，异色为粉色',
            imageUrl: getWikiImageUrl('月牙雪熊'),
            shinyImageUrl: getWikiImageUrl('月牙雪熊', true)
        },
        {
            id: 'bei-se',
            name: '贝瑟',
            emoji: '🔩',
            type: 'seasonal',
            description: 'S1赛季奇遇限定异色精灵',
            family: '贝古斯',
            note: '赛季奇遇精灵，进化形态为贝古斯/机械方方',
            imageUrl: getWikiImageUrl('贝瑟'),
            shinyImageUrl: getWikiImageUrl('贝瑟', true)
        },
        {
            id: 'shuang-deng-yu',
            name: '双灯鱼',
            emoji: '💡',
            type: 'seasonal',
            description: 'S1赛季奇遇限定异色精灵',
            family: '利灯鱼',
            note: '赛季奇遇精灵，进化形态为利灯鱼',
            imageUrl: getWikiImageUrl('双灯鱼'),
            shinyImageUrl: getWikiImageUrl('双灯鱼', true)
        },
        {
            id: 'chai-zha-chong',
            name: '柴渣虫',
            emoji: '🔥',
            type: 'seasonal',
            description: 'S1赛季奇遇限定异色精灵',
            family: '燃薪虫',
            note: '赛季奇遇精灵，进化形态为燃薪虫',
            imageUrl: getWikiImageUrl('柴渣虫'),
            shinyImageUrl: getWikiImageUrl('柴渣虫', true)
        },
        {
            id: 'qie-guang-wen',
            name: '窃光纹',
            emoji: '🐝',
            type: 'seasonal',
            description: 'S1赛季奇遇限定异色精灵',
            family: '窃光纹',
            note: '赛季奇遇精灵，也叫嗜光嗡嗡',
            imageUrl: getWikiImageUrl('窃光纹'),
            shinyImageUrl: getWikiImageUrl('窃光纹', true)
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
            imageUrl: getWikiImageUrl('治愈兔'),
            shinyImageUrl: getWikiImageUrl('治愈兔', true)
        },
        {
            id: 'ku-la',
            name: '酷拉',
            emoji: '⚡',
            type: 'regular',
            description: '常驻异色精灵',
            family: '酷拉',
            note: '原蓝黄配色，异色为黑黄配色，也叫拉特',
            imageUrl: getWikiImageUrl('酷拉'),
            shinyImageUrl: getWikiImageUrl('酷拉', true)
        },
        {
            id: 'ran-xin-chong',
            name: '燃薪虫',
            emoji: '🔥',
            type: 'regular',
            description: '常驻异色精灵',
            family: '燃薪虫',
            note: '游戏内常驻异色，火系精灵，柴渣虫进化形态',
            imageUrl: getWikiImageUrl('燃薪虫'),
            shinyImageUrl: getWikiImageUrl('燃薪虫', true)
        },
        {
            id: 'e-mo-lang',
            name: '异色恶魔狼',
            emoji: '🐺',
            type: 'regular',
            description: '常驻异色精灵',
            family: '恶魔狼',
            note: '原黑红配色，异色为白紫配色',
            imageUrl: getWikiImageUrl('恶魔狼'),
            shinyImageUrl: getWikiImageUrl('恶魔狼', true)
        },
        {
            id: 'ji-xie-fang-fang',
            name: '机械方方',
            emoji: '🤖',
            type: 'regular',
            description: '常驻异色精灵',
            family: '机械方方',
            note: '原蓝橙配色，异色为白橙配色，也叫立方人、贝古斯',
            imageUrl: getWikiImageUrl('机械方方'),
            shinyImageUrl: getWikiImageUrl('机械方方', true)
        },
        {
            id: 'li-deng-yu',
            name: '利灯鱼',
            emoji: '🐟',
            type: 'regular',
            description: '常驻异色精灵',
            family: '利灯鱼',
            note: '游戏内常驻异色，双灯鱼进化形态',
            imageUrl: getWikiImageUrl('利灯鱼'),
            shinyImageUrl: getWikiImageUrl('利灯鱼', true)
        },
        {
            id: 'hu-hu-zhu',
            name: '呼呼猪',
            emoji: '🐷',
            type: 'regular',
            description: '常驻异色精灵',
            family: '呼呼猪',
            note: '原蓝白配色，异色为棕黄配色，进化为獠牙猪',
            imageUrl: getWikiImageUrl('呼呼猪'),
            shinyImageUrl: getWikiImageUrl('呼呼猪', true)
        },
        {
            id: 'xue-ying-wa-wa',
            name: '雪影蛙蛙',
            emoji: '🐸',
            type: 'regular',
            description: '常驻异色精灵',
            family: '雪影蛙蛙',
            note: '游戏内常驻异色，冰系青蛙精灵',
            imageUrl: getWikiImageUrl('雪影蛙蛙'),
            shinyImageUrl: getWikiImageUrl('雪影蛙蛙', true)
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
            imageUrl: getWikiImageUrl('绒仙子'),
            shinyImageUrl: getWikiImageUrl('绒仙子', true)
        },
        {
            id: 'ji-guang-qian-shou',
            name: '极光千兽',
            emoji: '🦄',
            type: 'battlepass',
            description: 'S1战令专属异色精灵',
            family: '极光千兽',
            note: '开通高级战令获得，也叫疾光千兽，战令二选一',
            imageUrl: getWikiImageUrl('极光千兽'),
            shinyImageUrl: getWikiImageUrl('极光千兽', true)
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
    return pokemon.shinyImageUrl || pokemon.imageUrl || null;
}
