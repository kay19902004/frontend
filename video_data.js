// 视频数据配置
const videoData = [
    {
        file: '咖啡店白天.mp4',
        title: '☕ 咖啡店白天',
        description: '温馨的咖啡馆，阳光透过窗户洒进来',
        thumbnail: 'pic/咖啡店白天.png'
    },
    {
        file: '图书馆白天.mp4',
        title: '📚 图书馆白天',
        description: '安静的图书馆，书香与知识的海洋',
        thumbnail: 'pic/图书馆白天.png'
    },
    {
        file: '园林微雨.mp4',
        title: '🌧️ 园林微雨',
        description: '细雨中的园林，宁静而诗意',
        thumbnail: 'pic/园林微雨.png'
    },
    {
        file: '夕阳海边.mp4',
        title: '🌅 夕阳海边',
        description: '金色的夕阳映照在海面上',
        thumbnail: 'pic/夕阳海边.png'
    },
    {
        file: '城市高楼.mp4',
        title: '🏙️ 城市高楼',
        description: '现代都市的摩天大楼与繁华',
        thumbnail: 'pic/城市高楼.png'
    },
    {
        file: '意大利的街巷.mp4',
        title: '🇮🇹 意大利的街巷',
        description: '古老的石板路与欧式建筑',
        thumbnail: 'pic/意大利的街巷.png'
    },
    {
        file: '热带度假村.mp4',
        title: '🏝️ 热带度假村',
        description: '热带海岛的度假天堂',
        thumbnail: 'pic/热带度假村.png'
    },
    {
        file: '霓虹灯下的繁华街道.mp4',
        title: '🌃 霓虹灯下的繁华街道',
        description: '夜晚的都市，霓虹闪烁',
        thumbnail: 'pic/霓虹灯下的繁华街道.png'
    },
    {
        file: '从火车的窗户向外看的视角.mp4',
        title: '🚂 火车窗外',
        description: '从火车窗户看风景流动',
        thumbnail: 'pic/从火车的窗户向外看的视角.png'
    },
    {
        file: '梦幻泡影热气球之旅.mp4',
        title: '🎈 热气球之旅',
        description: '梦幻般的热气球飞行体验',
        thumbnail: 'pic/梦幻泡影热气球之旅.png'
    },
    {
        file: '雪山公路漫游.mp4',
        title: '🏔️ 雪山公路',
        description: '雪山间蜿蜒的公路之旅',
        thumbnail: 'pic/雪山公路漫游.png'
    },
    {
        file: '暮染威尼斯.mp4',
        title: '🌆 暮染威尼斯',
        description: '黄昏时分的威尼斯水城',
        thumbnail: 'pic/暮染威尼斯.png'
    },
    {
        file: '繁忙的街头小吃摊.mp4',
        title: '🍜 街头小吃摊',
        description: '热闹的街头美食场景',
        thumbnail: 'pic/繁忙的街头小吃摊.png'
    },
    {
        file: '涌动的海浪.mp4',
        title: '🌊 涌动的海浪',
        description: '海浪拍打岸边的自然之声',
        thumbnail: 'pic/涌动的海浪.png'
    },
    {
        file: '一家无人的自助洗衣房.mp4',
        title: '🧺 自助洗衣房',
        description: '无人的自助洗衣房，洗衣机运转的声音',
        thumbnail: 'pic/一家无人的自助洗衣房.png'
    },
    {
        file: '二手黑胶唱片店.mp4',
        title: '🎵 黑胶唱片店',
        description: '复古的二手唱片店，音乐的宝库',
        thumbnail: 'pic/二手黑胶唱片店.png'
    },
    {
        file: '正在行驶的老式木制电车内部.mp4',
        title: '🚃 老式电车',
        description: '行驶中的老式木制电车',
        thumbnail: 'pic/正在行驶的老式木制电车内部.png'
    },
    {
        file: '狭窄石板路巷子.mp4',
        title: '🏘️ 石板路巷子',
        description: '狭窄的石板路小巷',
        thumbnail: 'pic/狭窄石板路巷子.png'
    },
    {
        file: '繁忙时段地铁站台.mp4',
        title: '🚇 地铁站台',
        description: '繁忙时段的地铁站台',
        thumbnail: 'pic/繁忙时段地铁站台.png'
    },
    {
        file: '老式手工面包房.mp4',
        title: '🍞 手工面包房',
        description: '老式手工面包房的温暖',
        thumbnail: 'pic/老式手工面包房.png'
    },
    {
        file: '花店门口.mp4',
        title: '🌸 花店门口',
        description: '花店门口的芬芳',
        thumbnail: 'pic/花店门口.png'
    },
    {
        file: '蜿蜒在悬崖边的沿海公路.mp4',
        title: '🛣️ 沿海公路',
        description: '蜿蜒在悬崖边的沿海公路',
        thumbnail: 'pic/蜿蜒在悬崖边的沿海公路.png'
    },
    {
        file: '街道人群来回走动.mp4',
        title: '🚶 街道人群',
        description: '街道上人群来回走动',
        thumbnail: 'pic/街道人群来回走动.png'
    },
    {
        file: '充满创造性混乱的角落。画架上未完成的画作、.mp4',
        title: '🎨 创作角落',
        description: '充满创造性混乱的画室角落',
        thumbnail: 'pic/充满创造性混乱的角落。画架上未完成的画作、.png'
    },
    {
        file: '云海.mp4',
        title: '☁️ 云海',
        description: '壮观的云海景观',
        thumbnail: null
    },
    {
        file: '城市日出.mp4',
        title: '🌄 城市日出',
        description: '城市的清晨日出',
        thumbnail: null
    },
    {
        file: '夜晚塔景.mp4',
        title: '🗼 夜晚塔景',
        description: '夜晚的塔楼景观',
        thumbnail: null
    },
    {
        file: '夜景摩天轮.mp4',
        title: '🎡 夜景摩天轮',
        description: '夜晚的摩天轮',
        thumbnail: null
    },
    {
        file: '山水相依的家园.mp4',
        title: '🏡 山水家园',
        description: '山水相依的美丽家园',
        thumbnail: null
    },
    {
        file: '摩天轮下的欧式风情.mp4',
        title: '🎠 欧式风情',
        description: '摩天轮下的欧式风情',
        thumbnail: null
    },
    {
        file: '橘色海平线.mp4',
        title: '🌇 橘色海平线',
        description: '橘色的海平线日落',
        thumbnail: null
    },
    {
        file: '海面日落.mp4',
        title: '🌅 海面日落',
        description: '海面上的日落美景',
        thumbnail: null
    },
    {
        file: '深海游龟.mp4',
        title: '🐢 深海游龟',
        description: '深海中游动的海龟',
        thumbnail: null
    },
    {
        file: '湖畔楼阁.mp4',
        title: '🏯 湖畔楼阁',
        description: '湖畔的楼阁建筑',
        thumbnail: null
    },
    {
        file: '湖畔海边白楼.mp4',
        title: '🏛️ 湖畔白楼',
        description: '湖畔海边的白色楼房',
        thumbnail: null
    },
    {
        file: '湖边树荫小道.mp4',
        title: '🌳 湖边小道',
        description: '湖边树荫下的小道',
        thumbnail: null
    },
    {
        file: '热带水岸的小屋.mp4',
        title: '🏖️ 热带水岸',
        description: '热带水岸的小屋',
        thumbnail: null
    },
    {
        file: '热带风景.mp4',
        title: '🌴 热带风景',
        description: '美丽的热带风景',
        thumbnail: null
    },
    {
        file: '热气球奇遇.mp4',
        title: '🎈 热气球奇遇',
        description: '热气球的奇妙之旅',
        thumbnail: null
    },
    {
        file: '璀璨红桥之夜.mp4',
        title: '🌉 璀璨红桥',
        description: '夜晚璀璨的红桥',
        thumbnail: null
    },
    {
        file: '落日海边.mp4',
        title: '🌄 落日海边',
        description: '落日时分的海边',
        thumbnail: null
    },
    {
        file: '连绵山景.mp4',
        title: '⛰️ 连绵山景',
        description: '连绵起伏的山景',
        thumbnail: null
    },
    {
        file: '酒店阳台.mp4',
        title: '🏨 酒店阳台',
        description: '酒店阳台的景观',
        thumbnail: 'pic/酒店阳台.png'
    },
    {
        file: '雪天峭壁.mp4',
        title: '🏔️ 雪天峭壁',
        description: '雪天的峭壁景观',
        thumbnail: null
    },
    {
        file: '静谧自然水景.mp4',
        title: '💧 静谧水景',
        description: '静谧的自然水景',
        thumbnail: null
    }
];
