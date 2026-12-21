/**
 * 模块职责：6 大核心交互地标元数据、相机聚焦机位、空间音源参数与手绘纸艺风 SVG 插画（数据层）。
 * 对应设计图 Sheet [01/10], [03/10], [07/10], [09/10]。
 */

/**
 * 为弹出式折纸故事卡生成轻量内联 SVG 纸艺插画（离线可用、无外部图片依赖）。
 * @param {string} id 地标 ID
 * @returns {string} SVG 字符串
 */
export function getLandmarkIllustration(id) {
  const frameStart = `<svg viewBox="0 0 260 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="纸艺插画">`;
  const frameEnd = `</svg>`;
  switch (id) {
    case 'tree':
      return `${frameStart}
        <rect width="260" height="120" fill="#F2E7D5"/>
        <path d="M0 96 Q65 82 130 96 T260 92 L260 120 L0 120Z" fill="#FAF6F0"/>
        <g stroke="#233446" stroke-width="1.2" stroke-linejoin="round">
          <polygon points="130,18 96,52 164,52" fill="#3D6A53"/>
          <polygon points="130,18 130,52 164,52" fill="#2F5441"/>
          <polygon points="130,36 86,74 174,74" fill="#46795E"/>
          <polygon points="130,36 130,74 174,74" fill="#315945"/>
          <polygon points="130,56 76,96 184,96" fill="#3D6A53"/>
          <polygon points="130,56 130,96 184,96" fill="#2B4E3C"/>
          <rect x="122" y="96" width="16" height="14" fill="#7D5438"/>
          <polygon points="130,6 133,14 141,14 135,19 137,27 130,22 123,27 125,19 119,14 127,14" fill="#D9A04B"/>
        </g>
        <circle cx="114" cy="48" r="3.2" fill="#9E4A3B"/>
        <circle cx="144" cy="64" r="3.4" fill="#D9A04B"/>
        <circle cx="104" cy="80" r="3.4" fill="#D9A04B"/>
        <circle cx="154" cy="84" r="3.2" fill="#9E4A3B"/>
        <rect x="92" y="94" width="16" height="14" rx="2" fill="#9E4A3B" stroke="#233446" stroke-width="1"/>
        <rect x="150" y="96" width="14" height="12" rx="2" fill="#D9A04B" stroke="#233446" stroke-width="1"/>
        <circle cx="54" cy="30" r="2" fill="#FAF6F0"/>
        <circle cx="204" cy="28" r="2.6" fill="#FAF6F0"/>
        <path d="M40 50 L44 50 M42 48 L42 52" stroke="#D9A04B" stroke-width="1.2"/>
        <path d="M214 58 L220 58 M217 55 L217 61" stroke="#3D6A53" stroke-width="1.2"/>
      ${frameEnd}`;
    case 'train':
      return `${frameStart}
        <rect width="260" height="120" fill="#ECE1CF"/>
        <path d="M12 96 L248 96" stroke="#7D5438" stroke-width="3"/>
        <g stroke="#7D5438" stroke-width="2">
          <line x1="28" y1="92" x2="28" y2="100"/><line x1="52" y1="92" x2="52" y2="100"/>
          <line x1="76" y1="92" x2="76" y2="100"/><line x1="100" y1="92" x2="100" y2="100"/>
          <line x1="124" y1="92" x2="124" y2="100"/><line x1="148" y1="92" x2="148" y2="100"/>
          <line x1="172" y1="92" x2="172" y2="100"/><line x1="196" y1="92" x2="196" y2="100"/>
          <line x1="220" y1="92" x2="220" y2="100"/>
        </g>
        <g fill="#FAF6F0" opacity="0.92" stroke="#B6A58C" stroke-width="0.8">
          <circle cx="196" cy="40" r="8"/><circle cx="182" cy="28" r="10"/><circle cx="164" cy="22" r="7"/><circle cx="146" cy="18" r="5"/>
        </g>
        <g stroke="#233446" stroke-width="1.2" stroke-linejoin="round">
          <rect x="44" y="56" width="52" height="28" rx="3" fill="#9E4A3B"/>
          <rect x="52" y="62" width="12" height="10" fill="#F2C86B"/>
          <rect x="72" y="62" width="12" height="10" fill="#F2C86B"/>
          <rect x="104" y="56" width="52" height="28" rx="3" fill="#3D6A53"/>
          <rect x="112" y="62" width="12" height="10" fill="#F2C86B"/>
          <rect x="132" y="62" width="12" height="10" fill="#F2C86B"/>
          <rect x="164" y="48" width="24" height="36" rx="2" fill="#3D6A53"/>
          <rect x="188" y="60" width="32" height="24" rx="2" fill="#9E4A3B"/>
          <rect x="196" y="46" width="8" height="14" fill="#233446"/>
          <polygon points="220,76 232,84 220,84" fill="#D9A04B"/>
          <line x1="96" y1="78" x2="104" y2="78" stroke-width="2"/>
          <line x1="156" y1="78" x2="164" y2="78" stroke-width="2"/>
          <circle cx="58" cy="88" r="6" fill="#233446"/>
          <circle cx="82" cy="88" r="6" fill="#233446"/>
          <circle cx="118" cy="88" r="6" fill="#233446"/>
          <circle cx="142" cy="88" r="6" fill="#233446"/>
          <circle cx="176" cy="88" r="7" fill="#D9A04B"/>
          <circle cx="204" cy="88" r="7" fill="#D9A04B"/>
        </g>
      ${frameEnd}`;
    case 'cottage':
      return `${frameStart}
        <rect width="260" height="120" fill="#EFE4D2"/>
        <path d="M0 98 Q80 86 160 98 T260 92 L260 120 L0 120Z" fill="#FAF6F0"/>
        <g stroke="#233446" stroke-width="1.2" stroke-linejoin="round">
          <rect x="78" y="54" width="104" height="46" fill="#C9A276"/>
          <polygon points="66,58 130,22 194,58" fill="#FAF6F0"/>
          <polygon points="130,22 194,58 182,62 130,32" fill="#E8D5B5"/>
          <rect x="158" y="24" width="14" height="22" fill="#9E4A3B"/>
          <rect x="120" y="70" width="20" height="30" rx="2" fill="#7D5438"/>
          <rect x="90" y="66" width="18" height="16" fill="#F2C86B"/>
          <rect x="152" y="66" width="18" height="16" fill="#F2C86B"/>
          <line x1="99" y1="66" x2="99" y2="82"/><line x1="90" y1="74" x2="108" y2="74"/>
          <line x1="161" y1="66" x2="161" y2="82"/><line x1="152" y1="74" x2="170" y2="74"/>
          <polygon points="44,98 30,98 37,70" fill="#3D6A53"/>
          <polygon points="222,98 206,98 214,66" fill="#3D6A53"/>
        </g>
        <path d="M165 20 Q176 12 168 4" fill="none" stroke="#FAF6F0" stroke-width="4" stroke-linecap="round"/>
      ${frameEnd}`;
    case 'market':
      return `${frameStart}
        <rect width="260" height="120" fill="#F2E7D5"/>
        <path d="M0 98 L260 98 L260 120 L0 120Z" fill="#FAF6F0"/>
        <path d="M62 42 Q130 58 198 42" fill="none" stroke="#635B51" stroke-width="1"/>
        <polygon points="94,48 102,49 98,59" fill="#D9A04B"/>
        <polygon points="118,52 126,52 122,62" fill="#9E4A3B"/>
        <polygon points="142,51 150,50 146,61" fill="#3D6A53"/>
        <polygon points="166,47 174,45 170,56" fill="#D9A04B"/>
        <g stroke="#233446" stroke-width="1.2" stroke-linejoin="round">
          <rect x="34" y="64" width="60" height="34" fill="#D2B086"/>
          <rect x="30" y="76" width="68" height="22" fill="#A98258"/>
          <polygon points="24,64 104,64 96,42 32,42" fill="#9E4A3B"/>
          <polygon points="44,42 54,42 49,64 38,64" fill="#FAF6F0"/>
          <polygon points="74,42 84,42 88,64 78,64" fill="#FAF6F0"/>
          <rect x="166" y="64" width="60" height="34" fill="#D2B086"/>
          <rect x="162" y="76" width="68" height="22" fill="#A98258"/>
          <polygon points="156,64 236,64 228,42 164,42" fill="#3D6A53"/>
          <polygon points="178,42 188,42 184,64 172,64" fill="#FAF6F0"/>
          <polygon points="206,42 216,42 220,64 210,64" fill="#FAF6F0"/>
        </g>
        <circle cx="130" cy="82" r="7" fill="#9E4A3B" stroke="#233446" stroke-width="1"/>
        <circle cx="130" cy="70" r="5" fill="#E8D5B5" stroke="#233446" stroke-width="1"/>
      ${frameEnd}`;
    case 'pond':
      return `${frameStart}
        <rect width="260" height="120" fill="#EBE2D4"/>
        <ellipse cx="130" cy="72" rx="92" ry="30" fill="#C6DDE8" stroke="#89AAB9" stroke-width="3"/>
        <ellipse cx="130" cy="72" rx="74" ry="20" fill="#DCECF4" stroke="#FAF6F0" stroke-width="1.2" opacity="0.8"/>
        <path d="M88 76 Q116 58 148 74 T182 68" fill="none" stroke="#FFFFFF" stroke-width="1.2" stroke-dasharray="4 3"/>
        <g stroke="#233446" stroke-width="1.2">
          <circle cx="102" cy="54" r="5" fill="#E8D5B5"/>
          <path d="M96 60 L108 60 L105 74 L99 74Z" fill="#9E4A3B"/>
          <circle cx="158" cy="58" r="5" fill="#E8D5B5"/>
          <path d="M152 64 L164 64 L161 78 L155 78Z" fill="#3D6A53"/>
          <line x1="216" y1="28" x2="216" y2="74" stroke-width="2"/>
          <circle cx="216" cy="26" r="6" fill="#F2C86B"/>
        </g>
      ${frameEnd}`;
    case 'carousel':
    default:
      return `${frameStart}
        <rect width="260" height="120" fill="#EFE4D2"/>
        <g stroke="#233446" stroke-width="1.2" stroke-linejoin="round">
          <rect x="38" y="88" width="96" height="12" rx="4" fill="#9E4A3B"/>
          <line x1="56" y1="54" x2="56" y2="88" stroke="#D9A04B" stroke-width="2"/>
          <line x1="86" y1="50" x2="86" y2="88" stroke="#D9A04B" stroke-width="2.4"/>
          <line x1="116" y1="54" x2="116" y2="88" stroke="#D9A04B" stroke-width="2"/>
          <polygon points="30,54 86,24 142,54" fill="#9E4A3B"/>
          <polygon points="58,54 86,24 114,54" fill="#FAF6F0"/>
          <circle cx="86" cy="22" r="4" fill="#D9A04B"/>
          <rect x="184" y="54" width="34" height="46" fill="#C9A276"/>
          <polygon points="180,54 201,34 222,54" fill="#FAF6F0"/>
          <g transform="translate(201,56) rotate(24)">
            <line x1="-26" y1="0" x2="26" y2="0" stroke="#7D5438" stroke-width="2.4"/>
            <line x1="0" y1="-26" x2="0" y2="26" stroke="#7D5438" stroke-width="2.4"/>
            <rect x="8" y="-8" width="16" height="7" fill="#E8D5B5"/>
            <rect x="-24" y="1" width="16" height="7" fill="#E8D5B5"/>
          </g>
        </g>
      ${frameEnd}`;
  }
}

/**
 * 6 大核心地标定义数组。
 * 坐标系约定：Y 向上，书脊沿 Z 轴穿过原点 (0, 0, 0)；左页 X<0，右页 X>0，前侧 Z>0。
 */
export const LANDMARKS = [
  {
    id: 'tree',
    code: '01',
    name: '折纸手风琴圣诞树',
    shortName: '圣诞树',
    category: '中心地标 · 音乐盒',
    hotspotPos: [0, 5.2, -0.3],
    target: [0, 2.2, -0.3],
    cameraPos: [4.8, 4.9, 7.6],
    story:
      '跨坐于精装立体书中央书脊上，由 5 层 12 折手风琴卡纸层叠撑起。翻开书页时褶皱如琴风箱般舒展，顶端烫金五角星随八音盒旋律轻轻旋转，树下摆满手工扎带的纸礼盒。',
    craftNote: '工艺：12 折放射手风琴铰链 · 烫金星饰 · 呼吸灯串',
    actionLabel: '奏响八音盒并旋转',
    actionKind: 'tree-music',
    audioPos: [0, 2.0, -0.3],
    audioHint: '八音盒圣诞旋律 · 发条轻响',
  },
  {
    id: 'train',
    code: '02',
    name: '蒸汽纸板小火车',
    shortName: '小火车',
    category: '动态机械 · 轨道',
    hotspotPos: [-2.0, 1.35, 3.95],
    target: [-0.8, 0.75, 2.8],
    cameraPos: [-6.8, 3.8, 8.6],
    story:
      '采用红绿双色瓦楞卡纸拼搭而成，配备车头暖光探照灯、往复联动驱动连杆与两节亮窗客车厢。沿着书页上的折痕木轨缓缓穿行，烟囱吐出蓬松的棉花纸烟团。',
    craftNote: '工艺：闭合样条折痕轨道 · 连杆车轮 · 棉花蒸汽',
    actionLabel: '拉响蒸汽汽笛',
    actionKind: 'train-whistle',
    audioPos: [-2.0, 0.8, 3.8],
    audioHint: '蒸汽节奏 · 黄铜双音汽笛',
  },
  {
    id: 'cottage',
    code: '03',
    name: '纸雕暖心小屋',
    shortName: '暖心小屋',
    category: '建筑交互 · 翻顶',
    hotspotPos: [4.48, 2.25, -3.85],
    target: [4.0, 0.85, -3.85],
    cameraPos: [6.8, 5.8, 3.0],
    story:
      '五栋覆着象牙雪毡的暖木色小屋环抱圣诞广场。03 号主屋采用双面铰链屋顶设计——点击下方按钮即可掀开厚雪屋顶，窥见屋内温暖跳动的微缩壁炉、扶手椅与圣诞袜。',
    craftNote: '工艺：双折痕翻盖屋顶 · 透光窗膜 · 微缩壁炉',
    actionLabel: '翻开/合上小屋屋顶',
    actionKind: 'cottage-roof',
    audioPos: [4.6, 1.1, -1.75],
    audioHint: '暖炉柴火轻爆 · 室内低语',
  },
  {
    id: 'market',
    code: '04',
    name: '羊毛毡冬日市集',
    shortName: '冬日市集',
    category: '群落细节 · 摊位',
    hotspotPos: [3.25, 2.1, 2.25],
    target: [3.25, 0.85, 2.25],
    cameraPos: [7.4, 4.2, 7.6],
    story:
      '四座红白与森林绿条纹遮阳篷摊位错落排开，篷顶覆雪并配圆弧波浪垂边与彩色三角纸旗串。柜台上摆着热可可杯与蝴蝶结礼盒，戴着绒球毛线帽的羊毛毡村民正凑在灯影下互道节日祝福。',
    craftNote: '工艺：压制羊毛毡波浪篷布 · 彩旗串 · 柜台微缩道具',
    actionLabel: '点亮市集串灯与铃声',
    actionKind: 'market-cheer',
    audioPos: [3.05, 0.9, 2.05],
    audioHint: '市集铜铃 · 温暖节日喧嚣',
  },
  {
    id: 'pond',
    code: '05',
    name: '冰封溜冰场',
    shortName: '溜冰场',
    category: '景观切面 · 轨迹',
    hotspotPos: [-3.05, 1.4, 2.05],
    target: [-3.05, 0.45, 2.05],
    cameraPos: [-7.2, 4.8, 7.8],
    story:
      '从左书页剪裁出的有机肾形双层叠纸冰湖，四周环绕木栅栏、长椅与复古暖光路灯。三位毛毡滑冰小人交替蹬冰、舒展双臂，沿相位错开的花样轨迹轻盈滑行且永不相撞。',
    craftNote: '工艺：肾形双层雪岸 · 参数化无碰撞轨迹 · 复古路灯',
    actionLabel: '花样滑冰旋转加速',
    actionKind: 'pond-twirl',
    audioPos: [-3.05, 0.5, 2.05],
    audioHint: '冰刀划冰 · 轻盈风铃声',
  },
  {
    id: 'carousel',
    code: '06',
    name: '旋转木马与纸风车',
    shortName: '木马风车',
    category: '动力学 · 双机关',
    hotspotPos: [-4.15, 2.1, -4.08],
    target: [-4.15, 0.9, -4.08],
    cameraPos: [-8.2, 4.6, 2.8],
    story:
      '广场西侧矗立着八角条纹顶棚的纸艺旋转木马，五匹小马随乐律上下起伏；东后方雪丘上的四叶木格风车借着冬日微风缓缓转动，共同构成立体书的童话机械心脏。',
    craftNote: '工艺：分层圆锥伞顶 · 曲柄上下起伏 · 四叶风轮',
    actionLabel: '开启木马华尔兹加速',
    actionKind: 'carousel-boost',
    audioPos: [-3.9, 1.2, -1.65],
    audioHint: '游园风琴 · 齿轮轻转声',
  },
];

/**
 * 立体爆炸拆解视图的 6 大结构层级标签（Sheet [02/10]）。
 */
export const EXPLODED_LAYERS = [
  { id: 'book', name: '01 · 精装书壳与书脊', offsetY: 0, labelPos: [3.2, 0.2, 3.8] },
  { id: 'terrain', name: '02 · 折痕地形与冰湖切层', offsetY: 0.95, labelPos: [-3.8, 1.2, 2.0] },
  { id: 'arch', name: '03 · 小屋、市集与围栏群', offsetY: 2.1, labelPos: [3.8, 2.5, -0.8] },
  { id: 'tree', name: '04 · 中心手风琴圣诞树', offsetY: 3.4, labelPos: [0.0, 5.2, -0.3] },
  { id: 'kinetic', name: '05 · 小火车与滑冰人', offsetY: 4.5, labelPos: [-3.4, 4.8, 2.4] },
  { id: 'fx', name: '06 · 飘雪粒子与光晕层', offsetY: 5.6, labelPos: [2.4, 5.9, 0.0] },
];
