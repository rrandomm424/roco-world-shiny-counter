const POKEMON_DATA = {
    seasonal: [
        {
            id: 'fen-fen-xing',
            name: '粉粉星',
            emoji: '⭐',
            type: 'seasonal',
            description: 'S1赛季奇遇限定异色精灵',
            family: '粉粉星',
            note: '赛季奇遇精灵，果实需第6周获取'
        },
        {
            id: 'fen-xing-zai',
            name: '粉星仔',
            emoji: '🌟',
            type: 'seasonal',
            description: 'S1赛季奇遇限定异色精灵',
            family: '粉星仔',
            note: '推荐在庇护所放怖哭菇和不挂蝌果实，比例1:1'
        },
        {
            id: 'bei-se',
            name: '贝瑟',
            emoji: '🔩',
            type: 'seasonal',
            description: 'S1赛季奇遇限定异色精灵',
            family: '贝古斯',
            note: '赛季奇遇精灵，进化形态为贝古斯'
        },
        {
            id: 'yue-ya-xue-xiong',
            name: '月牙雪熊',
            emoji: '❄️',
            type: 'seasonal',
            description: 'S1赛季奇遇限定异色精灵',
            family: '月牙雪熊',
            note: '赛季奇遇精灵'
        },
        {
            id: 'kong-kong-lu',
            name: '空空颅',
            emoji: '💀',
            type: 'seasonal',
            description: 'S1赛季奇遇限定异色精灵',
            family: '空空颅',
            note: '赛季奇遇精灵'
        },
        {
            id: 'shuang-deng-yu',
            name: '双灯鱼',
            emoji: '💡',
            type: 'seasonal',
            description: 'S1赛季奇遇限定异色精灵',
            family: '利灯鱼',
            note: '赛季奇遇精灵，进化形态为利灯鱼'
        },
        {
            id: 'chai-zha-chong',
            name: '柴渣虫',
            emoji: '🔥',
            type: 'seasonal',
            description: 'S1赛季奇遇限定异色精灵',
            family: '燃薪虫',
            note: '赛季奇遇精灵，进化形态为燃薪虫'
        },
        {
            id: 'shi-guang-weng-weng',
            name: '嗜光嗡嗡',
            emoji: '🐝',
            type: 'seasonal',
            description: 'S1赛季奇遇限定异色精灵',
            family: '嗜光嗡嗡',
            note: '赛季奇遇精灵'
        }
    ],
    regular: [
        {
            id: 'e-mo-ding',
            name: '粉色恶魔叮',
            emoji: '👿',
            type: 'regular',
            description: '常驻异色精灵',
            family: '恶魔叮',
            note: '游戏内常驻异色'
        },
        {
            id: 'e-mo-lang',
            name: '异色恶魔狼',
            emoji: '🐺',
            type: 'regular',
            description: '常驻异色精灵',
            family: '恶魔狼',
            note: '游戏内常驻异色'
        },
        {
            id: 'da-er-mao-dou',
            name: '异色大耳帽兜',
            emoji: '🧸',
            type: 'regular',
            description: '常驻异色精灵',
            family: '大耳帽兜',
            note: '游戏内常驻异色'
        },
        {
            id: 'zhi-yu-tu',
            name: '治愈兔',
            emoji: '🐰',
            type: 'regular',
            description: '常驻异色精灵',
            family: '治愈兔',
            note: '游戏内常驻异色'
        },
        {
            id: 'la-te',
            name: '拉特',
            emoji: '⚡',
            type: 'regular',
            description: '常驻异色精灵',
            family: '拉特',
            note: '游戏内常驻异色'
        },
        {
            id: 'li-deng-yu',
            name: '利灯鱼',
            emoji: '💡',
            type: 'regular',
            description: '常驻异色精灵',
            family: '利灯鱼',
            note: '游戏内常驻异色'
        },
        {
            id: 'ran-xin-chong',
            name: '燃薪虫',
            emoji: '🔥',
            type: 'regular',
            description: '常驻异色精灵',
            family: '燃薪虫',
            note: '游戏内常驻异色'
        },
        {
            id: 'bei-gu-si',
            name: '贝古斯',
            emoji: '🔩',
            type: 'regular',
            description: '常驻异色精灵',
            family: '贝古斯',
            note: '游戏内常驻异色'
        }
    ],
    battlepass: [
        {
            id: 'battlepass-1',
            name: '战令异色精灵1',
            emoji: '🎖️',
            type: 'battlepass',
            description: '战令专属异色精灵',
            family: '战令1',
            note: '通过购买战令获取'
        },
        {
            id: 'battlepass-2',
            name: '战令异色精灵2',
            emoji: '🏆',
            type: 'battlepass',
            description: '战令专属异色精灵',
            family: '战令2',
            note: '通过购买战令获取'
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
