// ===== 万物为什么 / Why Things Run =====
// 数据来源：science.ocaho.com
// 中英双语 | 84 篇文章（含原文插图）
// 内容获授权翻译改编

const articles = [
  {
    id: `why-is-ice-slippery`,
    category: `physics`,
    date: `2026-08-10`,
    readTime: { en: `8`, zh: `8` },
    tags: { en: ["Physics", "Everyday", "Water"], zh: ["\u7269\u7406", "\u65e5\u5e38", "\u6c34"] },
    title: {
      en: `Why is ice slippery?`,
      zh: `冰为什么是滑的？`
    },
    desc: {
      en: `Wet glass is not slippery. Cold metal is not slippery. Ice is, even at temperatures where no liquid water should exist. The real answer is stranger than the one about pressure melting.`,
      zh: `湿玻璃不滑。冰冷的金属也不滑。但冰是滑的——即使在按理说不该有任何液态水的温度下。真正的答案比「压力融化」的说法更奇怪。`
    },
    content: {
      en: `You have been told that ice is slippery because your weight melts a thin layer of water, and that water acts as a lubricant. It is a neat explanation, and it is wrong — or at least not nearly enough. If pressure melting were the whole story, heavy boots on ice would be slippery and light trainers would not, because heavy boots concentrate more weight on a smaller area. They do not behave differently in that way. More tellingly, ice is slippery even when you are standing perfectly still, putting no extra pressure on it at all.</p><p>Another version says the friction of sliding across ice generates enough heat to melt a layer of water. That does happen, but it cannot be the beginning of the story: ice is slippery before anything starts moving.</p><p>The truth has been fought over for more than a century, and a reasonable picture is only now settling. The surface of ice is not quite the same as the ice underneath. Even well below freezing, the outermost layer of water molecules on ice is disordered and only loosely attached to the crystal lattice below. It is not fully liquid, but it is not fully solid either. Scientists call it a "quasi-liquid layer."</p><p>This layer exists because water molecules at the surface have nothing above them to bond to, so they arrange themselves less rigidly. The colder the ice, the thinner this layer becomes — about one nanometre at minus thirty degrees centigrade, a few nanometres at minus one degree. But even a single nanometre of disordered, slippery molecules is enough. When you step onto ice, your shoe or skate lands not on hard crystal but on this thin, messy, almost-liquid film.</p><p>That is the main answer. Pressure melting and friction melting still help once you start sliding, but the reason ice is slippery at all — even standing still — is that frost on the surface of a frozen pond has a built-in lubricant that should not exist according to the simple rules of freezing.</p><p>So the next time someone tells you ice is slippery because your shoes melt it, you can tell them the real answer: ice is slippery because its own surface does not want to be solid.`,
      zh: `你一定听过这样的解释：冰之所以滑，是因为你的体重会让表面薄薄一层冰融化成水，而这层水充当了润滑剂。这个解释听起来很合理，但它其实是错的——或者至少远远不够完整。如果压力融化是全部原因，那厚重的雪地靴在冰上应该比轻便的运动鞋更滑，因为厚重的靴子把重量集中在了更小的面积上。但实际上它们并没有这种区别。更有说服力的证据是：即使是完全静止地站在冰上，根本没有施加额外的压力，冰依然是滑的。</p><p>另一个版本说：在冰上滑动时产生的摩擦热会融化一层水。这个现象确实存在，但它不可能是滑动的起点——因为在任何东西开始移动之前，冰就已经是滑的了。</p><p>真正的答案在过去一百多年里一直争论不休，直到最近才逐渐清晰。冰的表面和冰的内部并不完全相同。即使在远低于冰点的温度下，冰最外层的水分子也是无序的，只是松散地附着在下方的晶体结构上。它不是完全液态的，但也不是完全固态的。科学家把它叫做"准液态层"。</p><p>这一层之所以存在，是因为表面的水分子上方没有其他分子可以和它们结合，所以它们的排列没有那么规整。温度越低，这层就越薄——在零下三十摄氏度时大约只有1纳米，在零下1摄氏度时则有几个纳米。但哪怕是只有几个分子厚度的无序滑腻层，也已经足够让你的鞋底打滑了。当你踏上冰面时，你的鞋或冰刀接触到的其实不是坚硬的晶体，而是这层薄薄的、混乱的、几乎是液态的膜。</p><p>这是主要的答案。压力融化和摩擦融化的确在你开始滑动后起了帮助作用，但冰之所以在你站着一动不动的时候也是滑的真正原因，是冻结池塘表面的那层霜自带了一种按照简单凝固规则本不该存在的润滑剂。</p><p>所以下次有人告诉你冰滑是因为你的鞋把它融化了，你可以告诉他真正的答案：冰之所以滑，是因为它的表面自己就不想当固体。`
    },
    hero: `https://science.ocaho.com/_astro/hero.CNFmeMad_Z1nCLRo.webp`,
    images: ["https://science.ocaho.com/_astro/hero.Dvv-E0rx_5ENYf.webp", "https://science.ocaho.com/_astro/hero.6C1r9NOR_aUigN.webp"],
  },
  {
    id: `why-do-headphones-tangle`,
    category: `mathematics`,
    date: `2026-08-09`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Mathematics", "Everyday", "Probability"], zh: ["\u6570\u5b66", "\u65e5\u5e38", "\u6982\u7387"] },
    title: {
      en: `Why do headphones tangle in your pocket?`,
      zh: `耳机为什么会在口袋里打结？`
    },
    desc: {
      en: `Nobody ties the knots. The cable goes in loose and comes out with a fistful of tangles. Mathematics says it cannot be avoided — and the shorter the cable, the worse it gets.`,
      zh: `没人去打那些结。线明明是顺顺当当放进去的，掏出来却扭成了一团。数学告诉我们这根本无法避免——而且线越短，情况越严重。`
    },
    content: {
      en: `You fold the cable once, slip it into your pocket, walk a short while, pull it out, and it has tied itself into what looks like a fisherman's splice. Every time. You did not tie it. Nobody tied it. The string simply found the knot by itself, and mathematics says it had to.</p><p>This was not always understood. For decades, people said it was about the cable being shaken around and that the earpiece ends flailing about were hitting each other. Then in 2007, two physicists at the University of California decided to test it properly. They put strings in boxes, tumbled the boxes, and counted how many knots formed.</p><p>The results were unnerving. When a string was tumbled for just ten seconds, a knot appeared roughly half the time. By thirty seconds, the string was tangled ninety-five percent of the time. And when the researchers let the experiment run longer, the knots did not just multiply — they became more complicated.</p><p>The mechanism is simple to describe, even if your fingers never believe it. When a cord is jostled, it spontaneously forms loops. Once a loose end passes through a loop, you have a knot. If it passes the wrong way or tugs at the wrong moment, the knot tightens and locks in place.</p><p>Here is the uncomfortable part: short strings knot more than long ones. The physicists found that the sweet spot for tangling is a cord about forty to fifty centimetres from end to end — which is, by coincidence or by someone's quiet cruelty, the exact length of most headphone cables.</p><p>There are only two ways to stop it. The first is to make the cable very short, so there is not enough length for a loop to form and an end to pass through. The second is to make it very long, so the random walking of the free end takes an impossible time to reach the short, safe zone in the middle.</p><p>Everything between those two extremes, and everything in your pocket right now, is doomed by mathematics.`,
      zh: `你把线折一下放进口袋，走一小段路，掏出来一看——它自己打成了一个像是老水手才编得出的结。每次都是。你没打结。没有人打结。那根线是自己找到那个结的，而且数学告诉我们，它是必然会找到的。</p><p>这件事在过去并没有被真正理解。几十年来，人们说那是因为线在口袋里被晃来晃去，两个耳塞甩来甩去互相碰撞。直到2007年，加州大学的两位物理学家决定认真验证一下。他们把绳子在盒子里翻滚，统计有多少个结形成。</p><p>结果令人不安。绳子只翻滚了大约10秒，就有将近一半的时候出现了结。翻滚30秒后，绳子95%的情况下都是打结的。而当实验继续进行更长时间，结不仅越变越多——而且越来越复杂。</p><p>机理说起来简单，即使你的手指不这么觉得。当一根线被颠簸时，它会自发形成环。一旦线头穿过一个环，你就得到了一个结。如果它穿过了环的某个方向、又或者恰好在某个时刻收紧了，结就会锁死。</p><p>令人难以接受的部分是：越短的线越容易打结。物理学家发现最容易打结的长度大约是40到50厘米——而这，不知道是有人的恶意还是偶然，正是大多数耳机线的精确长度。</p><p>只有两种办法可以阻止它。第一种是把线做得很短，短到根本不够形成一个环线头再从中穿过。第二种是把线做得很长，长到线头随机游走永远也走不到中间那段危险区域。</p><p>而这两个极端之间的所有长度——包括此刻在你口袋里的那根——都在数学上是注定了的。`
    },
    hero: `https://science.ocaho.com/_astro/hero.CNFmeMad_Z1nCLRo.webp`,
    images: ["https://science.ocaho.com/_astro/hero.Dvv-E0rx_5ENYf.webp", "https://science.ocaho.com/_astro/hero.6C1r9NOR_aUigN.webp"],
  },
  {
    id: `why-does-a-spinning-coin-whirr`,
    category: `physics`,
    date: `2026-08-08`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Physics", "Sound", "Motion"], zh: ["\u7269\u7406", "\u58f0\u97f3", "\u8fd0\u52a8"] },
    title: {
      en: `Why does a spinning coin whirr before it stops?`,
      zh: `旋转的硬币为什么停止前会发出呜呜声？`
    },
    desc: {
      en: `A coin flattens out, the rattle climbs to a frantic buzz, and then everything ends at once with a slap. Something in there is speeding up while the coin itself is slowing down, and the mathematics says it reaches infinity.`,
      zh: `一枚硬币先是摇晃着倒下，叮当声逐渐变成疯狂的嗡鸣，然后一切突然在「啪」的一声中结束。硬币本身在减速，但某个东西在加速——而且数学告诉我们，那个速度最终达到了无穷大。`
    },
    content: {
      en: `Set a coin on its edge and flick it to spin. At first it whirls smoothly, a silver disc spinning on a point. Then it begins to wobble, the rim dipping and rising, the sound shifting from a low hum to a rising buzz. The coin is slowing down, but the sound is climbing higher and faster — until, in a single instant, it flattens onto the table with a slap. Something strange has just happened.</p><p>The answer lies in how the coin's rotation splits itself. The coin starts spinning around its vertical axis, but that spin is unstable. Once it wobbles, the coin begins to precess — the axis of the spin starts to tilt and sweep out a cone shape, like a slowing top. As it does this, energy flows from the simple spinning motion into the precessing wobble.</p><p>Here is where it gets impossible. The rate of precession — how fast the coin's axis sweeps around the cone — gets faster and faster as the coin loses speed. The mathematics contains a division: as the spin rate drops toward zero, the precession rate heads toward infinity.</p><p>Of course, infinity does not happen in real life. The coin always hits the table before the number can reach infinity. But in that last fraction of a second, the wobble becomes a frantic buzz so fast your ear blends it into a single high-pitched whirr. The coin is slowing to a stop and the sound is trying to escape to infinity in the same breath.</p><p>The sound you hear is the coin's edge striking the table at different points around its cone of wobble. The faster the precession, the more times per second the edge hits the table — which is why the buzz climbs higher. In the final microseconds before the coin drops flat, the edge is striking the table hundreds of times per second.`,
      zh: `让一枚硬币立在桌面上，拨动它让它旋转。起初它平稳地旋转，一枚银色的圆盘绕着它的中心轴转动。然后它开始摇晃，边缘上下起伏，声音也从低低的嗡嗡声变成越来越高的唧唧声。硬币在减速，但声音却在攀升——直到某一瞬间，它突然「啪」的一声倒在桌上。刚才一定发生了什么奇怪的事。</p><p>答案藏在硬币如何分配自己的旋转能量上。硬币一开始绕着垂直轴旋转，但这种旋转状态并不稳定。一旦开始摇晃，硬币就开始了「进动」——旋转轴开始倾斜，绕着锥形轨道扫过，就像逐渐变慢的陀螺。在这个过程中，能量从简单的自转传递到了摇晃摆动之中。</p><p>然后，事情变得不可思议了。进动的速率——也就是硬币的旋转轴绕着锥形轨道扫过的速度——会随着硬币减速而越来越快。数学模型里有一个除法：当自转速率趋向于零时，进动速率趋向于无穷大。</p><p>当然，在真实世界里，无穷大并不会发生。硬币总会在那个数字达到无穷大之前倒在桌上。但在最后那一刹那，摇晃变成了疯狂的嗡鸣，快到你的耳朵把它融合成一个尖厉的「呜呜」声。硬币在趋于静止的那一刻，声音也同时在试图挣脱到无穷大。</p><p>你听到的声音，是硬币的边缘以不同位置不断敲击桌面。进动越快，每秒边缘敲击桌面的次数就越多——这就是嗡嗡声越来越高的原因。在硬币完全倒下的最后那几微秒里，边缘每秒敲击桌面数百次。`
    },
    hero: `https://science.ocaho.com/_astro/hero.CNFmeMad_Z1nCLRo.webp`,
    images: ["https://science.ocaho.com/_astro/hero.Dvv-E0rx_5ENYf.webp", "https://science.ocaho.com/_astro/hero.6C1r9NOR_aUigN.webp"],
  },
  {
    id: `why-does-glue-stick`,
    category: `chemistry`,
    date: `2026-08-07`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Chemistry", "Materials", "Everyday"], zh: ["\u5316\u5b66", "\u6750\u6599", "\u65e5\u5e38"] },
    title: {
      en: `Why does glue stick?`,
      zh: `胶水为什么能粘住东西？`
    },
    desc: {
      en: `A liquid goes on, and a minute later two things cannot be separated. The obvious answer is that glue is sticky, which is also no answer at all. The real forces are extraordinarily small and surprisingly universal.`,
      zh: `液体涂上去了，一分钟后两样东西就分不开了。最明显的回答是「因为胶水是粘的」——但这个回答等于什么都没说。真正让胶水起作用的力极其微小，而且出乎意料地普遍。`
    },
    content: {
      en: `The word "sticky" is just a description of what glue does, not an explanation of how it does it. Saying glue sticks because it is sticky is like saying the sun is hot because it has heat — it shuffles the words around without telling you anything new. The real explanations for why glue works are several, and they operate at a scale so small that you will never feel them with your fingers.</p><p>The first is mechanical interlocking. Most surfaces that look smooth to your eye are landscapes of peaks and valleys under a microscope. Liquid glue flows into the tiny crevices on both surfaces. When it hardens, it has thousands of microscopic fingers reaching into both materials, locking them together the way a jigsaw piece locks into its neighbour.</p><p>The second is chemical bonding. Glue molecules can form weak bonds — Van der Waals forces, hydrogen bonds — with the molecules on the surface of the material. Each individual bond is impossibly weak. But a thin film of glue has trillions of molecules pressed against the surface. Trillions of impossibly weak forces add up to something you cannot pull apart with your hands.</p><p>The third is something called wettability. Good glue spreads itself out like a sheet of water, making contact with every microscopic bump on the surface. If the glue beads up like water on a waxed car, it touches only the highest peaks and the adhesion is poor. A glue that wets the surface properly makes contact with orders of magnitude more of it.</p><p>The last factor is what happens inside the glue as it hardens. Some glues — superglue, for instance — are liquids that contain small molecules. When exposed to moisture in the air, those small molecules link together into long chains. The glue turns from liquid to solid because its molecules have built themselves into enormous, tangled nets.</p><p>Every one of these forces relies on contact at the molecular scale. That is why glue works on almost anything — and why nothing sticky has ever been invented that works in a vacuum, where you cannot press two things into firm enough contact.`,
      zh: `「粘」这个字只是描述了胶水做了什么，并没有解释它是怎么做的。说胶水能粘住东西是因为它是粘的，就像说太阳很热是因为它有热量——只是把词语换了个顺序，并没有告诉你任何新东西。真正让胶水起了好作用的原理，有好几种，而且它们的作用尺度小到你的手指根本感觉不到。</p><p>第一种是「机械啮合」。在你眼里看起来很光滑的表面，放在显微镜下其实是一片山峰和山谷交织的地貌。液态胶水会渗入两个表面的微小缝隙。等它硬化之后，就有成千上万根微观的「手指」伸进了两种材料里，把它们锁定在一起——就像拼图块互相卡住那样。</p><p>第二种是「化学结合」。胶水的分子可以和材料表面的分子形成微弱的化学键——范德华力、氢键。每一个单独的键都弱到不可思议。但一层薄薄的胶水里有数万亿个分子紧贴在表面。数万亿个弱到不可思议的力加在一起，就变成了你用双手无法撕开的东西。</p><p>第三种叫做「润湿能力」。好的胶水会像水一样自己在表面铺展开来，和每一个微观凸起都紧密接触。如果胶水像打在打过蜡的汽车上的水珠那样凝聚成小水珠，那它只和最高处的几个山峰接触，粘附力就很差。而一种能充分润湿表面的胶水，接触面积会大上好几个数量级。</p><p>最后一个因素是胶水硬化时内部发生的变化。有些胶水——比如502——原本是含有小分子的液体。当暴露在空气中的湿气里时，这些小分子会互相连接成长链。胶水之所以从液体变成固体，是因为它的分子把自己编织成了巨大的、纠缠的网。</p><p>所有这些力都依赖分子尺度的接触。这就是为什么胶水几乎能粘住任何东西——也是为什么从来没有人能在真空里发明出真正粘得住的胶：因为在真空中，你无法把两样东西压得足够紧密。`
    },
    hero: `https://science.ocaho.com/_astro/hero.CNFmeMad_Z1nCLRo.webp`,
    images: ["https://science.ocaho.com/_astro/hero.Dvv-E0rx_5ENYf.webp", "https://science.ocaho.com/_astro/hero.6C1r9NOR_aUigN.webp"],
  },
  {
    id: `why-cant-we-feel-earth-spinning`,
    category: `astronomy`,
    date: `2026-08-06`,
    readTime: { en: `8`, zh: `8` },
    tags: { en: ["Astronomy", "Motion", "Physics"], zh: ["\u5929\u6587", "\u8fd0\u52a8", "\u7269\u7406"] },
    title: {
      en: `Why can't we feel the Earth spinning?`,
      zh: `为什么我们感觉不到地球在转？`
    },
    desc: {
      en: `Standing still at the equator, you are being carried eastward faster than the speed of sound. Yet you feel absolutely nothing. The reason is deeper than "you move with it."`,
      zh: `站在赤道上静止不动，你正以超过音速的速度被地球带着向东飞掠。但你完全感觉不到。这个原因比「你和它一起转」要深得多。`
    },
    content: {
      en: `At the equator, the Earth's surface is moving eastward at about 1,670 kilometres per hour — faster than sound travels through air. If a car accelerated that fast straight off, you would feel it in your stomach. If a plane moved that fast, you would feel a gentle pressure against your seat. Yet standing on the equator, you feel absolutely nothing.</p><p>The common answer is that "you move with the Earth, so you don't notice." That is true, but it is not the whole story. Consider this: if the Earth spun twice as fast — or a hundred times as fast — you absolutely would notice. There is something specific about the current speed that makes it invisible to your senses.</p><p>The real secret is not the speed itself. It is the rate at which the speed changes. You do not feel velocity; you feel changes in velocity — what physics calls acceleration. When a car accelerates, you are pushed back into your seat. When a lift starts to move upwards, your stomach drops. But in both cases, it is the change in motion, not the motion itself, that you feel.</p><p>The Earth does spin, and that spin does produce an acceleration: it keeps pulling you along a curved path rather than a straight line. But the Earth is enormous, so that curve is imperceptibly gentle. At the equator, the centripetal acceleration that keeps you on the curved ground is just 0.034 metres per second squared — about three hundredths the strength of gravity. Not enough to notice. Not even close.</p><p>The Earth also takes twenty-four hours to complete each rotation. That is agonisingly slow. The acceleration from any change in the Earth's rotation is so tiny that it has never registered on any human sense. If the Earth were a spinning wheel in a fairground, you would be flung off instantly. But it is the size of a planet, the rate of turning is absurdly low, and your inner ear — the organ that detects rotation — can only feel changes that happen within seconds or fractions of a second.</p><p>So the answer is not just that you move with the Earth. It is that a body this big, turning this slowly, produces changes too gentle for the slow, clumsy machinery of your inner ear to catch.`,
      zh: `在赤道，地球表面正以每小时大约1670公里的速度向东运动——比声音在空气中传播的速度还快。如果是一辆汽车以这个加速度从静止直接冲出去，你的胃会分明地感觉到。如果是一架飞机以这个速度前进，你会感到座椅靠背的轻微推力。然而站在赤道上，你什么都感觉不到。</p><p>最常见的解释是「你和地球一起转，所以你不会注意到。」这话没错，但不是全部事实。请想一想：如果地球转的速度快上一倍——或者快上一百倍——你一定会注意到。当前的这个速度之所以能让你的感官完全无感，是有特定原因的。</p><p>真正的秘密不在于速度本身，而在于速度的变化率。你感觉不到匀速运动，你感觉到的是速度的变更——物理学叫做「加速度」。汽车加速时，你被压在座椅靠背上。电梯开始上升时，你的胃有下坠感。但在两个例子里，你感受到的都是运动的改变，而不是运动本身。</p><p>地球确实在旋转，旋转确实会产生一个加速度：它使得你沿着一条曲线而不是直线运动。但地球实在太大了，这条曲线平缓得几乎无从察觉。在赤道上，让你保持在弯曲地面上的向心加速度只有0.034米每平方秒——大约只有重力的百分之三。远远不够让你注意到。</p><p>地球还需要整整24小时才完成一圈旋转。这慢得令人发指。地球自转产生的任何变化的加速度都太微弱了，人类的感觉器官从来都捕捉不到。如果地球是游乐场里那种飞转的轮盘，你早就被甩出去了。但它是一颗行星的大小，转速又低得离谱，而你那负责感知旋转的内耳器官——只能察觉在几秒或几分之一秒内发生的变化。</p><p>所以答案不只是「你和地球一起转」。真实答案是：一个如此庞大的物体以如此缓慢的速度旋转，产生的变化对于你那笨拙而迟钝的内耳来说太微弱了，根本抓不住。`
    },
    hero: `https://science.ocaho.com/_astro/hero.CNFmeMad_Z1nCLRo.webp`,
    images: ["https://science.ocaho.com/_astro/hero.Dvv-E0rx_5ENYf.webp", "https://science.ocaho.com/_astro/hero.6C1r9NOR_aUigN.webp"],
  },
  {
    id: `why-does-a-mosquito-bite-itch`,
    category: `biology`,
    date: `2026-08-05`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Biology", "Body", "Health"], zh: ["\u751f\u7269", "\u8eab\u4f53", "\u5065\u5eb7"] },
    title: {
      en: `Why does a mosquito bite itch?`,
      zh: `蚊子咬的包为什么会痒？`
    },
    desc: {
      en: `The bite itself is so gentle you sleep through it. Twenty minutes later there is a lump, a fierce itch, and the unmistakable feeling that something is very wrong. The itch is not from the mosquito — it is from you.`,
      zh: `叮咬本身太轻柔了，你在睡梦中根本感觉不到。二十分钟后鼓起了包，开始剧烈痒，清楚地感觉到有什么地方不对劲。痒的不是蚊子造成的——而是你的身体自己产生的。`
    },
    content: {
      en: `You do not feel the bite. When a mosquito lands on your arm and inserts its proboscis — a bundle of six tiny needles — you sleep right through it. It is only fifteen or twenty minutes later that a pink lump rises on your skin, hot and insufferably itchy. The mosquito is long gone. The battle is entirely between your body and itself.</p><p>The mosquito does not actually bite. It injects. When the insect's proboscis finds a blood vessel, it pumps a tiny amount of saliva into your skin before drawing blood. That saliva contains proteins your body has never seen before. Within seconds, your immune system is on high alert.</p><p>Your cells release a chemical called histamine. Its job is to increase blood flow to the area and open gaps between your cells, so that your defences can flood to the scene. The extra fluid is what makes the lump. The histamine stimulates your nerve endings directly, and those nerves send an unmistakable message to your brain: something here demands scratching.</p><p>Here is the strange part. The itch is not a signal from the bite. It is a side effect of your immune system doing its job. The same histamine that helps your defences reach the wound is accidentally tickling alarm bells in your nerves every time it does so.</p><p>The itch gets worse over the next day or two, then fades as your system clears the saliva proteins. But for some people, especially young children, the reaction can be extreme — great swellings, blistering, even a low fever. That is not the mosquito doing more damage. It is an immune system that overreacts to a tiny trespass.</p><p>Mosquitoes have been injecting saliva into other animals for a hundred million years. Your body's reaction is not a flaw — it is a feature. The itch is the price your immune system pays for being ready.`,
      zh: `你没有被咬的感觉。当蚊子落在你手臂上，把它的口器——一束由六根细小针管组成的结构——刺入皮肤时，你仍然在安睡。要到十五或二十分钟后，皮肤上才会鼓起一个粉红色的包，发烫，难以忍受地痒。蚊子早就飞走了。这场战斗完全是在你的身体内部进行的。</p><p>蚊子其实不是「咬你」，而是「注射」。当那根口器找到血管之后，它在吸血之前会先往你的皮肤里注入一点唾液。这些唾液里含有一些你的身体从未见过的蛋白质。不出几秒钟，你的免疫系统就进入了高度警戒。</p><p>你的细胞释放一种叫做「组胺」的化学物质。它的任务是增加那个区域的血流量、让细胞的间隙打开，好让你的防御力量涌向现场。多出来的液体形成了那个包。而组胺同时也直接刺激着你的神经末梢，这些神经向大脑发出一个明确的信号：这里需要抓挠。</p><p>奇怪的部分来了。痒不是来自叮咬本身。它是你免疫系统执行任务时产生的「副作用」。同一种帮助防御力量到达伤口的组胺，每次执行任务时都在无意间拨动了你神经的警报铃铛。</p><p>在接下来的两天里痒会逐渐变得更厉害，然后随着你的身体清除了那些唾液蛋白质而消退。但对某些人——尤其是小孩子——反应可能非常夸张——大片红肿、起水泡、甚至低烧。这不是蚊子造成了更大的伤害，而是一个免疫系统对微小的入侵反应过度了。</p><p>蚊子往其他动物体内注射唾液已经有一亿年了。你身体的反应不是缺陷——而是特性。痒是免疫系统为了时刻保持警惕而付出的代价。`
    },
    hero: `https://science.ocaho.com/_astro/hero.CNFmeMad_Z1nCLRo.webp`,
    images: ["https://science.ocaho.com/_astro/hero.Dvv-E0rx_5ENYf.webp", "https://science.ocaho.com/_astro/hero.6C1r9NOR_aUigN.webp"],
  },
  {
    id: `why-a-rainbow-is-always-in-the-same-place`,
    category: `physics`,
    date: `2026-08-01`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["\u5149\u5b66", "\u5f69\u8679\u51e0\u4f55", "\u89c6\u89c9\u611f\u77e5"], zh: ["\u5149\u5b66", "\u5f69\u8679\u51e0\u4f55", "\u89c6\u89c9\u611f\u77e5"] },
    title: {
      en: `为什么彩虹总是在同一个位置？`,
      zh: `为什么彩虹总是在同一个位置？`
    },
    desc: {
      en: `彩虹从来不会随机出现在天空的某个角落。它每次都正好位于你头部影子的相同角度上，而你旁边的人看到的则是另一道完全不同的彩虹。彩虹其实不在天上——它在你的眼睛里。`,
      zh: `彩虹从来不会随机出现在天空的某个角落。它每次都正好位于你头部影子的相同角度上，而你旁边的人看到的则是另一道完全不同的彩虹。彩虹其实不在天上——它在你的眼睛里。`
    },
    content: {
      en: `<h2>彩虹不在外面</h2><p>我们习惯说「看那边有道彩虹」，好像彩虹是天空中的某个东西，像一朵云或一座山似的待在那里。但事实并非如此。彩虹是一种光学现象（optical phenomenon），发生在观察者的眼睛里，不是天空中的物理物体。当阳光穿过空气中的水滴时，光线会发生折射和反射，在你的视网膜上形成彩色图像。彩虹的位置完全取决于你站在哪里——它和你如影随形。</p><p>这就是为什么你永远追不上彩虹。你走过去，它也跟着走。它不是一个可以到达的地方，而是一个只有在特定角度才能看到的图像——那个角度是从你头部影子的方向算起的42度偏移角。</p><h2>角度永远不变</h2><p>每道彩虹都恰好出现在「反日点」（anti-solar point，即你头部影子的中心）42度的偏移角上。这个角度是由水的折射率（refractive index）决定的：阳光进入水滴时发生折射，在水滴背面反射，再折射出来。红光以约42度角偏转，紫光约40度，其他颜色在这两个角度之间依次排列。</p><p>正是这个固定的偏转角，决定了彩虹的形状——不是一个以天空为中心的圆，而是以一个以你头部影子为中心的圆锥（cone）与你视线范围内的雨幕相交的部分。无论你在地球上哪个地方，这道42度角的几何关系都不会改变，所以彩虹不会随你的位置改变角度。</p><h2>每个人看到的是不同的彩虹</h2><p>你旁边的那个人也在看彩虹，但他看到的其实是一道完全不同的彩虹。因为每道彩虹的中心都在观察者自己的头部影子上，而两个人的影子位置不同，所以两个人看到的光来自不同的水滴。</p><p>更确切地说，你的彩虹是由正在把特定角度光线送入你眼睛的那一组水滴形成的，而他眼睛里的彩虹是由完全不同的一组水滴形成的。你们两个站在几米之外，看到的却是由不同水滴呈现的两道不同的彩虹。彩虹本质上是一个私人的视觉体验。</p><h2>为什么彩虹总是弧形的</h2><p>如果你坐过飞机，你可能见过完整的圆形彩虹。我们平时在地面上看到的弧形，其实只是圆形彩虹被地面挡住了一部分。</p><p>整个几何关系是这样的：阳光、你的眼睛和水滴之间构成一个以你眼睛为顶点、以头部影子为中心的圆锥，圆锥的半顶角是42度。所有恰好能把红光以42度偏转角送入你眼睛的水滴，都分布在这个圆锥面上。这个圆锥与天空中的雨幕相交，就形成了圆（在地面上看就是弧）。地面截断了圆锥的下半部分，所以你只看到上半个圆——也就是我们熟悉的弧形。</p><h2>彩虹没有尽头</h2><p>民间传说彩虹的尽头藏着一罐金子。但既然彩虹的位置完全取决于你的位置，你每走一步，彩虹就退后一步。根本不存在一个固定的「彩虹尽头」——所谓尽头就是你自己的影子方向，而你永远追不上自己的影子。</p><p>就算你真的朝着彩虹走，等你到了之前彩虹所在的那片天空下方，那道光其实已经不再从那个位置射入了。你到达不了彩虹的尽头，就像你到达不了镜子里自己的倒影一样。</p><h2>双重彩虹</h2><p>有时候你会看到彩虹外面还有一道更大但更暗的彩弧，颜色排列和里面那道相反——外面那道紫色在内、红色在外。这就是副虹（secondary rainbow）。</p><p>副虹的形成原理和主虹（primary rainbow）差不多，区别在于光线在水滴内部反射了两次而不是一次。多一次反射使光线的偏转角度增大约8度，所以副虹出现在主虹外面大约8度的位置。同时，每次反射都会损失一些光能，所以副虹比主虹暗得多。两次反射也颠倒了出射光颜色的排列顺序，所以副虹的颜色是反过来的。</p><h2>彩虹是一种个人体验</h2><p>彩虹是物理学，但也是哲学。我们说「我们去看彩虹」，好像它是一件共同发生的事情——但严格来说，每个人看到的都是属于自己的那道彩虹。这是我们身边最常见的现象之一，也是唯一一种你的邻居看到的东西和你完全不同的自然奇观之一。</p><p>下一次看到彩虹的时候，你可以想一想：此刻在这个世界上，没有其他人正在看着你此刻正在看着的色彩排列。那道虹属于你。</p>`,
      zh: `<h2>彩虹不在外面</h2><p>我们习惯说「看那边有道彩虹」，好像彩虹是天空中的某个东西，像一朵云或一座山似的待在那里。但事实并非如此。彩虹是一种光学现象（optical phenomenon），发生在观察者的眼睛里，不是天空中的物理物体。当阳光穿过空气中的水滴时，光线会发生折射和反射，在你的视网膜上形成彩色图像。彩虹的位置完全取决于你站在哪里——它和你如影随形。</p><p>这就是为什么你永远追不上彩虹。你走过去，它也跟着走。它不是一个可以到达的地方，而是一个只有在特定角度才能看到的图像——那个角度是从你头部影子的方向算起的42度偏移角。</p><h2>角度永远不变</h2><p>每道彩虹都恰好出现在「反日点」（anti-solar point，即你头部影子的中心）42度的偏移角上。这个角度是由水的折射率（refractive index）决定的：阳光进入水滴时发生折射，在水滴背面反射，再折射出来。红光以约42度角偏转，紫光约40度，其他颜色在这两个角度之间依次排列。</p><p>正是这个固定的偏转角，决定了彩虹的形状——不是一个以天空为中心的圆，而是以一个以你头部影子为中心的圆锥（cone）与你视线范围内的雨幕相交的部分。无论你在地球上哪个地方，这道42度角的几何关系都不会改变，所以彩虹不会随你的位置改变角度。</p><h2>每个人看到的是不同的彩虹</h2><p>你旁边的那个人也在看彩虹，但他看到的其实是一道完全不同的彩虹。因为每道彩虹的中心都在观察者自己的头部影子上，而两个人的影子位置不同，所以两个人看到的光来自不同的水滴。</p><p>更确切地说，你的彩虹是由正在把特定角度光线送入你眼睛的那一组水滴形成的，而他眼睛里的彩虹是由完全不同的一组水滴形成的。你们两个站在几米之外，看到的却是由不同水滴呈现的两道不同的彩虹。彩虹本质上是一个私人的视觉体验。</p><h2>为什么彩虹总是弧形的</h2><p>如果你坐过飞机，你可能见过完整的圆形彩虹。我们平时在地面上看到的弧形，其实只是圆形彩虹被地面挡住了一部分。</p><p>整个几何关系是这样的：阳光、你的眼睛和水滴之间构成一个以你眼睛为顶点、以头部影子为中心的圆锥，圆锥的半顶角是42度。所有恰好能把红光以42度偏转角送入你眼睛的水滴，都分布在这个圆锥面上。这个圆锥与天空中的雨幕相交，就形成了圆（在地面上看就是弧）。地面截断了圆锥的下半部分，所以你只看到上半个圆——也就是我们熟悉的弧形。</p><h2>彩虹没有尽头</h2><p>民间传说彩虹的尽头藏着一罐金子。但既然彩虹的位置完全取决于你的位置，你每走一步，彩虹就退后一步。根本不存在一个固定的「彩虹尽头」——所谓尽头就是你自己的影子方向，而你永远追不上自己的影子。</p><p>就算你真的朝着彩虹走，等你到了之前彩虹所在的那片天空下方，那道光其实已经不再从那个位置射入了。你到达不了彩虹的尽头，就像你到达不了镜子里自己的倒影一样。</p><h2>双重彩虹</h2><p>有时候你会看到彩虹外面还有一道更大但更暗的彩弧，颜色排列和里面那道相反——外面那道紫色在内、红色在外。这就是副虹（secondary rainbow）。</p><p>副虹的形成原理和主虹（primary rainbow）差不多，区别在于光线在水滴内部反射了两次而不是一次。多一次反射使光线的偏转角度增大约8度，所以副虹出现在主虹外面大约8度的位置。同时，每次反射都会损失一些光能，所以副虹比主虹暗得多。两次反射也颠倒了出射光颜色的排列顺序，所以副虹的颜色是反过来的。</p><h2>彩虹是一种个人体验</h2><p>彩虹是物理学，但也是哲学。我们说「我们去看彩虹」，好像它是一件共同发生的事情——但严格来说，每个人看到的都是属于自己的那道彩虹。这是我们身边最常见的现象之一，也是唯一一种你的邻居看到的东西和你完全不同的自然奇观之一。</p><p>下一次看到彩虹的时候，你可以想一想：此刻在这个世界上，没有其他人正在看着你此刻正在看着的色彩排列。那道虹属于你。</p>`
    },
    callouts_zh: [{"body": "等等——是吗？很多人以为彩虹是「挂在天上的」，就像一幅挂在墙上的画。但其实彩虹不在任何固定位置上——它是光的方向和你的眼睛合作产生的结果。彩虹没有位置，只有方向。"}],
    experiments_zh: [{"body": "自己在家里造一道彩虹：在阳光明媚的日子里，用浇花园的水管背对太阳朝空中喷水雾。你会看到水雾中出现一小道彩虹——而且无论你走到哪里，那道彩虹始终挂在你的头部影子的反方向。试试朝它走过去——它永远保持在相同的角度上。"}],
    hero: `https://science.ocaho.com/_astro/hero.Dvv-E0rx_5ENYf.webp`,
    images: ["https://science.ocaho.com/_astro/globe.CUbMKZEf_1Vy8ez.webp", "https://science.ocaho.com/_astro/fists.DeGr8Ek2_ZEOBF4.webp", "https://science.ocaho.com/_astro/hose.DAje1AkX_20mBgg.webp"],
  },
  {
    id: `why-a-whip-cracks`,
    category: `physics`,
    date: `2026-08-01`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["\u97f3\u7206", "\u6ce2\u52a8\u7269\u7406", "\u80fd\u91cf\u5b88\u6052"], zh: ["\u97f3\u7206", "\u6ce2\u52a8\u7269\u7406", "\u80fd\u91cf\u5b88\u6052"] },
    title: {
      en: `为什么鞭子会啪的一声作响？`,
      zh: `为什么鞭子会啪的一声作响？`
    },
    desc: {
      en: `一个人以散步的速度挥动手臂，一条皮革绳子远端的某个部件却突破了音障。没有任何东西爆炸，也没有任何东西撞击其他物体。那声脆响，是一小块空气被迫以超过它自身移动速度的方式被推开。`,
      zh: `一个人以散步的速度挥动手臂，一条皮革绳子远端的某个部件却突破了音障。没有任何东西爆炸，也没有任何东西撞击其他物体。那声脆响，是一小块空气被迫以超过它自身移动速度的方式被推开。`
    },
    content: {
      en: `<h2>一个正在加速的波</h2><p>当你挥动鞭子的时候，你的手给鞭子的粗端注入了一个波（wave），这个波沿着鞭子的长度向前传播。但鞭子不是均匀的——从手柄到尖端，它越来越细、越来越轻。</p><p>根据能量守恒（conservation of energy），波的能量在整个鞭子中基本保持不变，但随着它移动到越来越细的部分，同样的能量要推动越来越少的质量。结果：波的速度越来越快。你可以把它想象成一队人走过一条越来越窄的通道——同样数量的人挤进更小的空间，速度自然就提上来了。</p><h2>跑向尖端的环</h2><p>鞭子靠近手的一端又粗又重（手柄部分），然后逐渐变细成一条轻柔的长丝。当波向下传播并遇到U形弯曲（turn）时，这个环就像绕圈一样沿着鞭子奔跑，越跑越快。随着波持续传播到鞭子的细端，环变得越来越锐利，移动速度也越来越快。</p><h2>突破音障</h2><p>当这个U形环到达鞭子最细的尖端时，波的能量已经集中在极小的质量上。这个尖端可以达到超过340米/秒的速度——超过了空气中声音的传播速度（约343米/秒）。当物体以超过声速移动时，它会在前方产生一个冲击波（shock wave），这就是那声脆响的来源。</p><p>没有在爆炸。没有在撞击实物。只是一小块皮革尖端把身前的空气挤开，速度快到空气来不及被打扰。</p><h2>这是一次真正的音爆</h2><p>鞭子发出的声响和飞机突破音障时听到的声音本质上是一回事。当鞭子尖端超过音速时，它产生的冲击波从尖端向外扩展，传到你的耳朵就成了「啪」的一声。唯一的区别是规模——鞭子的音爆是由一根不到一克重的皮革丝产生的，而飞机的音爆则来自数千公斤的机身。</p><h2>为什么环会形成</h2><p>鞭子的设计是关键。如果一整条绳子粗细均匀，波在传播过程中不会加速——它会以大致恒定的速度传播。但鞭子逐渐变细的设计意味着，波每传播一小段距离，就要推动更少的质量。这个渐变的锥度（taper）迫使波不断加速，最终在尖端达到超音速。</p><p>这也是为什么用一根普通绳子挥不出同样的声音——一根粗细不变的绳子不会把能量压缩到足以产生超音速运动的程度。</p><h2>一块运动的化石</h2><p>鞭子是人类最早的工具之一，几千年来一直是一种武器、一种乐器和一种牧畜的工具。在现代引擎出现之前的几千年里，它是人类唯一一个可控地制造出超音速运动的方式。没有人知道谁第一个注意到适当形状的鞭子能发出清脆的响声，但今天我们知道了为什么：纯粹是物理，包裹在皮革绳里。</p>`,
      zh: `<h2>一个正在加速的波</h2><p>当你挥动鞭子的时候，你的手给鞭子的粗端注入了一个波（wave），这个波沿着鞭子的长度向前传播。但鞭子不是均匀的——从手柄到尖端，它越来越细、越来越轻。</p><p>根据能量守恒（conservation of energy），波的能量在整个鞭子中基本保持不变，但随着它移动到越来越细的部分，同样的能量要推动越来越少的质量。结果：波的速度越来越快。你可以把它想象成一队人走过一条越来越窄的通道——同样数量的人挤进更小的空间，速度自然就提上来了。</p><h2>跑向尖端的环</h2><p>鞭子靠近手的一端又粗又重（手柄部分），然后逐渐变细成一条轻柔的长丝。当波向下传播并遇到U形弯曲（turn）时，这个环就像绕圈一样沿着鞭子奔跑，越跑越快。随着波持续传播到鞭子的细端，环变得越来越锐利，移动速度也越来越快。</p><h2>突破音障</h2><p>当这个U形环到达鞭子最细的尖端时，波的能量已经集中在极小的质量上。这个尖端可以达到超过340米/秒的速度——超过了空气中声音的传播速度（约343米/秒）。当物体以超过声速移动时，它会在前方产生一个冲击波（shock wave），这就是那声脆响的来源。</p><p>没有在爆炸。没有在撞击实物。只是一小块皮革尖端把身前的空气挤开，速度快到空气来不及被打扰。</p><h2>这是一次真正的音爆</h2><p>鞭子发出的声响和飞机突破音障时听到的声音本质上是一回事。当鞭子尖端超过音速时，它产生的冲击波从尖端向外扩展，传到你的耳朵就成了「啪」的一声。唯一的区别是规模——鞭子的音爆是由一根不到一克重的皮革丝产生的，而飞机的音爆则来自数千公斤的机身。</p><h2>为什么环会形成</h2><p>鞭子的设计是关键。如果一整条绳子粗细均匀，波在传播过程中不会加速——它会以大致恒定的速度传播。但鞭子逐渐变细的设计意味着，波每传播一小段距离，就要推动更少的质量。这个渐变的锥度（taper）迫使波不断加速，最终在尖端达到超音速。</p><p>这也是为什么用一根普通绳子挥不出同样的声音——一根粗细不变的绳子不会把能量压缩到足以产生超音速运动的程度。</p><h2>一块运动的化石</h2><p>鞭子是人类最早的工具之一，几千年来一直是一种武器、一种乐器和一种牧畜的工具。在现代引擎出现之前的几千年里，它是人类唯一一个可控地制造出超音速运动的方式。没有人知道谁第一个注意到适当形状的鞭子能发出清脆的响声，但今天我们知道了为什么：纯粹是物理，包裹在皮革绳里。</p>`
    },
    callouts_zh: [{"body": "等等——是吗？很多人以为鞭子发出的「啪」声是鞭子尾部「抽打」空气的声音，或者鞭子尖端击中了自己前方的某个东西。但其实鞭子尖端击中的什么都不是——它只是移动得比空气分子被推开的速度更快。那就是一次微型的飞机音爆，来自一根皮革绳子的尖端。"}],
    experiments_zh: [{"body": "找一条绳子和一个重的把手（比如一块木头），把它们做成一条长度至少两米的锥形鞭子。先在粗端系一个把手，然后试着在保证手腕不受伤的前提下全力挥动——你能听到一个比用普通绳子响亮得多的「啪」声。但请注意：鞭子的尖端速度很快，可能造成伤害，所以只在宽敞的室外练习。"}],
    hero: `https://science.ocaho.com/_astro/hero.CTNvqi2M_1vNNtc.webp`,
    images: ["https://science.ocaho.com/_astro/loop.BL0fJZIe_ZlaDqD.webp", "https://science.ocaho.com/_astro/shadow.BUboblpr_Z22nzB0.webp", "https://science.ocaho.com/_astro/balls.B9L_daxe_u7K3z.webp"],
  },
  {
    id: `why-birds-dont-fall-off-branches`,
    category: `biology`,
    date: `2026-08-01`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["\u9e1f\u7c7b\u5b66", "\u808c\u8171\u673a\u5236", "\u5e73\u8861\u7269\u7406"], zh: ["\u9e1f\u7c7b\u5b66", "\u808c\u8171\u673a\u5236", "\u5e73\u8861\u7269\u7406"] },
    title: {
      en: `鸟站在树枝上睡觉为什么不会掉下来？`,
      zh: `鸟站在树枝上睡觉为什么不会掉下来？`
    },
    desc: {
      en: `最广为流传的答案是：鸟类的脚趾会在它们蹲下时自动锁紧。但有人认真做了实验——把鸟的锁定肌腱（locking tendons）完全切除后，鸟在栖木上照样睡得稳稳当当。`,
      zh: `最广为流传的答案是：鸟类的脚趾会在它们蹲下时自动锁紧。但有人认真做了实验——把鸟的锁定肌腱（locking tendons）完全切除后，鸟在栖木上照样睡得稳稳当当。`
    },
    content: {
      en: `<h2>著名的锁定机制</h2><p>这个理论是这样的：当鸟落在树枝上蹲下来时，它的关节弯曲，这个动作会通过一组肌腱自动把脚趾收紧在树枝上。换句话说，鸟越用力弯曲腿，脚趾就抓得越紧——而且不需要肌肉持续发力。这个机制被称为「腱锁定机制」（tendon locking mechanism），在许多教科书和科普读物中都能看到。</p><p>这确实是一个令人满意的解释。它似乎能解释为什么鸟能在睡觉时紧抓树枝不掉下来，为什么抓得有多牢靠，而且不需要消耗任何能量。听起来几乎好得有点不真实。</p><h2>打破理论的实验</h2><p>2007年，一组研究人员决定认真测试这个说法。他们做了一个看起来很极端但逻辑清晰的实验：把鸟趾上的相关肌腱完全切除，然后观察鸟是否还能正常站在栖木上睡觉。</p><p>结果呢？这些被切除了肌腱的鸟在栖木上站得稳稳当当，睡觉时和正常鸟一样安稳。它们完全没有掉下来。这个结果直接否定了「腱锁定机制是鸟不掉落的原因」这个广为流传的说法。</p><h2>真正让鸟留在栖木上的是什么</h2><p>答案出乎意料地普通：平衡。大多数鸟类的身体重心（center of gravity）位于其脚爪接触栖木位置的正上方或非常接近正上方。也就是说，鸟只需要像倒立的钟摆一样保持平衡，而不需要用力抓住不放。</p><p>想象一下你用手抓着一根横杆把手松开——如果你的重心刚好在横杆正下方，你不需要抓握也能挂住。鸟的情况本质上是一样的：它们的腿和脚的几何结构让它们的重心自然地落在栖木的正下方，重力帮助它们保持稳定。</p><h2>真正的机制</h2><p>但这并不意味着肌腱毫无作用。肌腱确实与抓握有关——当鸟需要主动抓紧一个物体、攀爬或者在风中保持稳定时，肌腱确实会被用来拉紧脚爪。但在安静地站在栖木上休息时，真正让鸟不掉下来的不是抓紧，而是被动的平衡。</p><p>鸟的脚部结构使得当它蹲下时，脚趾自然会环绕栖木，但这种环绕更多是作为一种被动安全网——万一失去平衡可以抓住，而不是维持站立所必需的。</p><h2>为什么这个神话经久不衰</h2><p>这个解释传播这么久有几个原因。首先，它听起来很合理——确实有一种「腱锁定机制」存在于某些昆虫和部分脊椎动物中。其次，这个故事足够精巧，让人觉得「没有这种精巧的设计，鸟不可能不掉下来」。再者，很少有人真的去做切除肌腱的实验。</p><p>但其实很多科学神话都是这样传播的：一个听起来合理的解释，重复了太多次，就变成了「常识」，直到有人真正去验证它。</p><h2>一种不同的抓握方式</h2><p>值得一提的是，攀爬的鸟类（比如鹦鹉）确实使用了一种更主动的抓紧机制——它们用脚爪握住和挤压来对抗重力向上爬。但即使是攀爬鸟，停在栖木上休息时也主要依靠平衡来维持，而不是紧紧抓住不放。</p><p>另外，一些鸟类的趾骨结构（比如前三趾一后趾的排列）确实有助于环绕栖木，但这是一种被动的稳定性，而不是需要肌肉持续发力的主动抓紧。</p>`,
      zh: `<h2>著名的锁定机制</h2><p>这个理论是这样的：当鸟落在树枝上蹲下来时，它的关节弯曲，这个动作会通过一组肌腱自动把脚趾收紧在树枝上。换句话说，鸟越用力弯曲腿，脚趾就抓得越紧——而且不需要肌肉持续发力。这个机制被称为「腱锁定机制」（tendon locking mechanism），在许多教科书和科普读物中都能看到。</p><p>这确实是一个令人满意的解释。它似乎能解释为什么鸟能在睡觉时紧抓树枝不掉下来，为什么抓得有多牢靠，而且不需要消耗任何能量。听起来几乎好得有点不真实。</p><h2>打破理论的实验</h2><p>2007年，一组研究人员决定认真测试这个说法。他们做了一个看起来很极端但逻辑清晰的实验：把鸟趾上的相关肌腱完全切除，然后观察鸟是否还能正常站在栖木上睡觉。</p><p>结果呢？这些被切除了肌腱的鸟在栖木上站得稳稳当当，睡觉时和正常鸟一样安稳。它们完全没有掉下来。这个结果直接否定了「腱锁定机制是鸟不掉落的原因」这个广为流传的说法。</p><h2>真正让鸟留在栖木上的是什么</h2><p>答案出乎意料地普通：平衡。大多数鸟类的身体重心（center of gravity）位于其脚爪接触栖木位置的正上方或非常接近正上方。也就是说，鸟只需要像倒立的钟摆一样保持平衡，而不需要用力抓住不放。</p><p>想象一下你用手抓着一根横杆把手松开——如果你的重心刚好在横杆正下方，你不需要抓握也能挂住。鸟的情况本质上是一样的：它们的腿和脚的几何结构让它们的重心自然地落在栖木的正下方，重力帮助它们保持稳定。</p><h2>真正的机制</h2><p>但这并不意味着肌腱毫无作用。肌腱确实与抓握有关——当鸟需要主动抓紧一个物体、攀爬或者在风中保持稳定时，肌腱确实会被用来拉紧脚爪。但在安静地站在栖木上休息时，真正让鸟不掉下来的不是抓紧，而是被动的平衡。</p><p>鸟的脚部结构使得当它蹲下时，脚趾自然会环绕栖木，但这种环绕更多是作为一种被动安全网——万一失去平衡可以抓住，而不是维持站立所必需的。</p><h2>为什么这个神话经久不衰</h2><p>这个解释传播这么久有几个原因。首先，它听起来很合理——确实有一种「腱锁定机制」存在于某些昆虫和部分脊椎动物中。其次，这个故事足够精巧，让人觉得「没有这种精巧的设计，鸟不可能不掉下来」。再者，很少有人真的去做切除肌腱的实验。</p><p>但其实很多科学神话都是这样传播的：一个听起来合理的解释，重复了太多次，就变成了「常识」，直到有人真正去验证它。</p><h2>一种不同的抓握方式</h2><p>值得一提的是，攀爬的鸟类（比如鹦鹉）确实使用了一种更主动的抓紧机制——它们用脚爪握住和挤压来对抗重力向上爬。但即使是攀爬鸟，停在栖木上休息时也主要依靠平衡来维持，而不是紧紧抓住不放。</p><p>另外，一些鸟类的趾骨结构（比如前三趾一后趾的排列）确实有助于环绕栖木，但这是一种被动的稳定性，而不是需要肌肉持续发力的主动抓紧。</p>`
    },
    callouts_zh: [{"body": "等等——是吗？很多人以为鸟的脚趾里有某种自动「锁定装置」，蹲下去就会牢牢锁紧。但2007年的实验表明，即使把相关的肌腱完全切除，鸟在栖木上睡觉也完全没问题。真正让鸟不掉下来的，是最简单的东西：让重心保持在栖木正上方的平衡。"}],
    experiments_zh: [{"body": "在家体验「被动平衡」：找一根粗壮的杆子或横杆，让一个朋友在杆子的一侧站起来，双脚的大脚趾和脚跟分别搭在杆子两侧，身体保持直立。现在让朋友只做最小的肌肉发力——大部分稳定性来自重心刚好位于杆子正上方的几何结构。这和鸟停在栖木上的原理是一样的。"}],
    hero: `https://science.ocaho.com/_astro/hero.BJC2Yl0P_Z2wTvVC.webp`,
    images: ["https://science.ocaho.com/_astro/roost.BtCdxS_l_1QWgas.webp", "https://science.ocaho.com/_astro/starling.dHUwdhQV_ZhIail.webp", "https://science.ocaho.com/_astro/ducks.D2DVOkVn_Z1eky5v.webp"],
  },
  {
    id: `why-ten-days-vanished-in-1582`,
    category: `history`,
    date: `2026-08-01`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["\u5386\u6cd5\u53f2", "\u65f6\u95f4\u4fee\u6b63", "\u79d1\u5b66\u8bef\u5dee"], zh: ["\u5386\u6cd5\u53f2", "\u65f6\u95f4\u4fee\u6b63", "\u79d1\u5b66\u8bef\u5dee"] },
    title: {
      en: `1582年的十天去哪里了？`,
      zh: `1582年的十天去哪里了？`
    },
    desc: {
      en: `人们在十月的第四天晚上入睡，在第十五天醒来。太阳没有发生任何异常，也没有任何人丢失了任何时间。一个舍入误差（rounding error）积累了十六个世纪，有人终于把它还清了。`,
      zh: `人们在十月的第四天晚上入睡，在第十五天醒来。太阳没有发生任何异常，也没有任何人丢失了任何时间。一个舍入误差（rounding error）积累了十六个世纪，有人终于把它还清了。`
    },
    content: {
      en: `<h2>日历在漂移</h2><p>儒略历（Julian calendar）——尤利乌斯·凯撒（Julius Caesar）在公元前46年引入的历法——采用365.25天作为一年的长度。为了实现这一点，它规定每四年有一个闰年。但地球绕太阳一圈的实际时间大约是365.2422天。</p><p>这意味着儒略历每年比实际的回归年（tropical year）长了大约11分钟。11分钟听起来不算多——每年只差11分钟，一个人一辈子也感觉不出来。但滴水穿石，时间一长，误差就开始积累。</p><h2>误差在积累</h2><p>每过大约128年，这个11分钟的误差就会累积成1天。到6世纪，儒略历已经在欧洲使用了数百年，教会注意到的一个问题是：用来确定复活节日期的春分（spring equinox）和实际的天文春分不再一致了。</p><p>到16世纪，误差已经累积到了10天。春分从原来确定的3月21日漂移到实际的3月11日。这对教会来说是个严重问题——复活节的日期是相对于春分计算的，如果春分的日期不对，复活节的日期也就不对了。</p><h2>春分位置不对了</h2><p>教会之所以关心这个问题，是因为基督教最重要的节日——复活节——的日期不是固定的。复活节被定在春分后的第一个满月之后的第一个星期日。如果春分的日期计算错了，整个复活节周期（乃至整个教会日历）就会逐渐偏移。</p><p>虽然每年只有十几分钟的偏移，表面上看起来不严重，但经过一千多年的积累，春分的日期已经向后滑了整整10天。也就是说，当教会日历上写着「春分」的时候，真实的天文春分已经在10天前就已经过去了。</p><h2>修正方案</h2><p>教皇格列高利十三世召集了一个委员会来解决这个问题。他们在数学家克里斯托弗·克拉乌斯（Christopher Clavius）的领导下提出了一个两步走的解决方案。</p><p>第一步：跳天。1582年10月4日星期四之后的第二天被直接定为10月15日星期五。这10天从日历上被删除了。</p><p>第二步：修改闰年规则。新规则——即我们今天使用的格里高利历（Gregorian calendar）规则——规定：凡能被4整除的年份是闰年，但是能被100整除的年份不是闰年，除非能被400整除。这意味着1700年、1800年和1900年不是闰年，但1600年和2000年是闰年。</p><p>这使历法的平均年长变成了365.2425天，非常接近实际的回归年长度365.2422天。新的误差缩小到每3236年才差1天。</p><h2>并非所有人都同意</h2><p>新日历只在天主教国家立即生效——意大利、西班牙、葡萄牙和波兰在1582年就采纳了。但新教国家和东正教国家抵制了这一改变，部分原因是它出自教皇之手。</p><p>英国及其美洲殖民地直到1752年才完成转换——那时需要删除11天而不是10天，因为又积累了一天。据报道，转换发生后，一些困惑的民众高呼「还我十一天！」，以为自己的寿命被缩短了。俄罗斯直到1918年才转换，希腊则拖到了1923年——最后一个转换的国家。</p><h2>今天的格里高利历</h2><p>今天全世界使用的就是格里高利历。它是目前最精确的民用历法，但并非完美无缺。由于每年的误差仍有约27秒，大约每3236年，格里高利历就会比实际的地球公转周期多出1天。</p><p>到那个时候，我们可能需要调整某些规定——但那至少是几千年以后的事了。对于我们的日常生活来说，儒略历那次11分钟的偏差提醒我们：即使是看似微不足道的小误差，经过几百年或几千年的积累，也可能变成一件大事。</p>`,
      zh: `<h2>日历在漂移</h2><p>儒略历（Julian calendar）——尤利乌斯·凯撒（Julius Caesar）在公元前46年引入的历法——采用365.25天作为一年的长度。为了实现这一点，它规定每四年有一个闰年。但地球绕太阳一圈的实际时间大约是365.2422天。</p><p>这意味着儒略历每年比实际的回归年（tropical year）长了大约11分钟。11分钟听起来不算多——每年只差11分钟，一个人一辈子也感觉不出来。但滴水穿石，时间一长，误差就开始积累。</p><h2>误差在积累</h2><p>每过大约128年，这个11分钟的误差就会累积成1天。到6世纪，儒略历已经在欧洲使用了数百年，教会注意到的一个问题是：用来确定复活节日期的春分（spring equinox）和实际的天文春分不再一致了。</p><p>到16世纪，误差已经累积到了10天。春分从原来确定的3月21日漂移到实际的3月11日。这对教会来说是个严重问题——复活节的日期是相对于春分计算的，如果春分的日期不对，复活节的日期也就不对了。</p><h2>春分位置不对了</h2><p>教会之所以关心这个问题，是因为基督教最重要的节日——复活节——的日期不是固定的。复活节被定在春分后的第一个满月之后的第一个星期日。如果春分的日期计算错了，整个复活节周期（乃至整个教会日历）就会逐渐偏移。</p><p>虽然每年只有十几分钟的偏移，表面上看起来不严重，但经过一千多年的积累，春分的日期已经向后滑了整整10天。也就是说，当教会日历上写着「春分」的时候，真实的天文春分已经在10天前就已经过去了。</p><h2>修正方案</h2><p>教皇格列高利十三世召集了一个委员会来解决这个问题。他们在数学家克里斯托弗·克拉乌斯（Christopher Clavius）的领导下提出了一个两步走的解决方案。</p><p>第一步：跳天。1582年10月4日星期四之后的第二天被直接定为10月15日星期五。这10天从日历上被删除了。</p><p>第二步：修改闰年规则。新规则——即我们今天使用的格里高利历（Gregorian calendar）规则——规定：凡能被4整除的年份是闰年，但是能被100整除的年份不是闰年，除非能被400整除。这意味着1700年、1800年和1900年不是闰年，但1600年和2000年是闰年。</p><p>这使历法的平均年长变成了365.2425天，非常接近实际的回归年长度365.2422天。新的误差缩小到每3236年才差1天。</p><h2>并非所有人都同意</h2><p>新日历只在天主教国家立即生效——意大利、西班牙、葡萄牙和波兰在1582年就采纳了。但新教国家和东正教国家抵制了这一改变，部分原因是它出自教皇之手。</p><p>英国及其美洲殖民地直到1752年才完成转换——那时需要删除11天而不是10天，因为又积累了一天。据报道，转换发生后，一些困惑的民众高呼「还我十一天！」，以为自己的寿命被缩短了。俄罗斯直到1918年才转换，希腊则拖到了1923年——最后一个转换的国家。</p><h2>今天的格里高利历</h2><p>今天全世界使用的就是格里高利历。它是目前最精确的民用历法，但并非完美无缺。由于每年的误差仍有约27秒，大约每3236年，格里高利历就会比实际的地球公转周期多出1天。</p><p>到那个时候，我们可能需要调整某些规定——但那至少是几千年以后的事了。对于我们的日常生活来说，儒略历那次11分钟的偏差提醒我们：即使是看似微不足道的小误差，经过几百年或几千年的积累，也可能变成一件大事。</p>`
    },
    callouts_zh: [{"body": "等等——是吗？很多人以为那十天「消失」了，有人在1582年10月跳过了某些日子。但日历的改变并没有改变任何人的寿命——天体运行如故，太阳照常升起。改变的是我们给日期贴的标签。10月4日和10月15日之间的那十天从未被任何人的生活经历——它们只是在纸面上被删除了。"}],
    experiments_zh: [{"body": "感受日历积累误差的力量：拿出计算器，用365.25（儒略历年长）乘以1600（从公元前46年到1582年约1600年），再减去365.2422乘以1600。你会得到约12.5天——这就是1582年时儒略历比实际地球公转累积多出的大约天数（考虑到早期漏掉了一些闰年，实际纠正了10天）。"}],
    hero: `https://science.ocaho.com/_astro/hero.C_y_rQyH_Z2dEVmD.webp`,
    images: ["https://science.ocaho.com/_astro/equinox.DfcQtMp0_qFrt4.webp", "https://science.ocaho.com/_astro/decree.CwdRw0pq_2duEiC.webp", "https://science.ocaho.com/_astro/workings.BRWqnPJx_Z1cCiHD.webp"],
  },
  {
    id: `why-the-millennium-bridge-wobbled`,
    category: `technology`,
    date: `2026-08-01`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["\u6865\u6881\u5de5\u7a0b", "\u540c\u6b65\u79d1\u5b66", "\u4f26\u6566\u5343\u79a7\u6865"], zh: ["\u6865\u6881\u5de5\u7a0b", "\u540c\u6b65\u79d1\u5b66", "\u4f26\u6566\u5343\u79a7\u6865"] },
    title: {
      en: `为什么千禧桥会晃动？`,
      zh: `为什么千禧桥会晃动？`
    },
    desc: {
      en: `2000年伦敦千禧桥开放仅两天就因剧烈晃动关闭，设计没有犯错，结构也没问题——真正的设计盲点是人在桥上会做什么。工程师从未考虑过行人步伐自我同步后会对桥面施加怎样的力量，而这个被忽略的因素最终导致了7厘米的横向摆动。`,
      zh: `2000年伦敦千禧桥开放仅两天就因剧烈晃动关闭，设计没有犯错，结构也没问题——真正的设计盲点是人在桥上会做什么。工程师从未考虑过行人步伐自我同步后会对桥面施加怎样的力量，而这个被忽略的因素最终导致了7厘米的横向摆动。`
    },
    content: {
      en: `<h2>一座会动的桥</h2><p>开放当天，行人走到桥中间时，桥面开始明显地左右摇摆。人们停下脚步，抓住栏杆，有些人感到晕船般的恶心。摇晃的幅度越来越大，桥上的人不自觉地调整步伐来适应摆动，而这又让桥晃得更厉害。到了第二天，管理部门决定限流，但情况反而更糟——因为人少了，每个人走得更自由，更容易同步。桥在开放仅48小时后被迫关闭。</p><h2>工程师没有犯错</h2><p>事后检查发现，千禧桥的结构完全没问题。每一根钢索、每一个连接件都符合或超过了当时的工程标准。桥并没有建得太弱，也没有任何零件损坏。这是一座按照最高标准建造的桥，但它就是不应该那样晃——至少工程师们是这么认为的。问题不在于桥本身，而在于桥上的人。</p><h2>同步横向激励</h2><p>这个现象有一个专门的技术名称：同步横向激励（synchronous lateral excitation）。它的原理是这样的：当桥开始轻微晃动时，行人会本能地调整步伐来保持平衡。每个人都在做同一件事——在桥向左晃的时候向右迈步，在桥向右晃的时候向左迈步。这些微小的调整产生的力量会叠加起来。当几个人的步伐开始同步，这种力量就会逐渐放大，最终推动整个桥面产生明显的横向摆动。</p><h2>人为什么会同步</h2><p>这和士兵过桥时要便步走是同一个道理。1831年，英国博彻斯特的一座吊桥因士兵齐步走过桥导致共振而倒塌，此后各国军队都规定过桥时打乱步伐。千禧桥的情况不同——不是外力强迫人们同步，而是人们自己在桥上自发地同步起来。桥晃了一下，一个人调整了步伐，旁边的人跟着调整，然后越来越多的人被「卷入」同一个节奏。这是一种自发同步（spontaneous synchronization）。</p><h2>解决方案</h2><p>工程师最终在桥上安装了91个阻尼器（damper），分为两种：一种是垂直阻尼器，吸收桥面的上下振动；另一种是横向阻尼器，吸收桥面的左右摆动。阻尼器的原理很简单：当桥开始晃动时，阻尼器会产生一个方向相反的力，把晃动的能量「吃掉」。就像汽车的减震器让颠簸路面上的行驶变得平稳，千禧桥上的阻尼器让行人的步伐同步无法再积累足够的能量来推动桥面。修复工程花了两年时间，耗资500万英镑。</p><h2>一堂谦逊的课</h2><p>千禧桥的故事告诉我们一个朴素的道理：工程不只是关于材料、结构和承重的学问。它是关于结构和人之间如何相互作用的学问。工程师可以用最精确的公式计算钢索的强度，却无法在图纸上预测两百个人在晃动的桥上会怎样调整脚步。有时候，最容易忽略的因素恰恰是不在图纸上的那个——人本身。</p><h2>同步的科学</h2><p>自发同步是一种在自然界中广泛存在的现象。1665年，荷兰科学家克里斯蒂安·惠更斯发现挂在同一墙面上的两个摆钟会逐渐同步摆动。后来的科学家用节拍器（metronome）做了更直观的实验：把几十个节拍器放在可以自由移动的平台上，开始时它们各自为政，但用不了多久，所有的节拍器就会完全同步。日本学者仓本久雄（Yoshiki Kuramoto）用数学模型解释了这种同步是如何发生的——当振子之间的耦合足够强时，系统会自发地进入同步状态。萤火虫同步闪烁、心脏起搏细胞同步放电、月球绕地球公转与自转同步，背后都是同一个原理。</p>`,
      zh: `<h2>一座会动的桥</h2><p>开放当天，行人走到桥中间时，桥面开始明显地左右摇摆。人们停下脚步，抓住栏杆，有些人感到晕船般的恶心。摇晃的幅度越来越大，桥上的人不自觉地调整步伐来适应摆动，而这又让桥晃得更厉害。到了第二天，管理部门决定限流，但情况反而更糟——因为人少了，每个人走得更自由，更容易同步。桥在开放仅48小时后被迫关闭。</p><h2>工程师没有犯错</h2><p>事后检查发现，千禧桥的结构完全没问题。每一根钢索、每一个连接件都符合或超过了当时的工程标准。桥并没有建得太弱，也没有任何零件损坏。这是一座按照最高标准建造的桥，但它就是不应该那样晃——至少工程师们是这么认为的。问题不在于桥本身，而在于桥上的人。</p><h2>同步横向激励</h2><p>这个现象有一个专门的技术名称：同步横向激励（synchronous lateral excitation）。它的原理是这样的：当桥开始轻微晃动时，行人会本能地调整步伐来保持平衡。每个人都在做同一件事——在桥向左晃的时候向右迈步，在桥向右晃的时候向左迈步。这些微小的调整产生的力量会叠加起来。当几个人的步伐开始同步，这种力量就会逐渐放大，最终推动整个桥面产生明显的横向摆动。</p><h2>人为什么会同步</h2><p>这和士兵过桥时要便步走是同一个道理。1831年，英国博彻斯特的一座吊桥因士兵齐步走过桥导致共振而倒塌，此后各国军队都规定过桥时打乱步伐。千禧桥的情况不同——不是外力强迫人们同步，而是人们自己在桥上自发地同步起来。桥晃了一下，一个人调整了步伐，旁边的人跟着调整，然后越来越多的人被「卷入」同一个节奏。这是一种自发同步（spontaneous synchronization）。</p><h2>解决方案</h2><p>工程师最终在桥上安装了91个阻尼器（damper），分为两种：一种是垂直阻尼器，吸收桥面的上下振动；另一种是横向阻尼器，吸收桥面的左右摆动。阻尼器的原理很简单：当桥开始晃动时，阻尼器会产生一个方向相反的力，把晃动的能量「吃掉」。就像汽车的减震器让颠簸路面上的行驶变得平稳，千禧桥上的阻尼器让行人的步伐同步无法再积累足够的能量来推动桥面。修复工程花了两年时间，耗资500万英镑。</p><h2>一堂谦逊的课</h2><p>千禧桥的故事告诉我们一个朴素的道理：工程不只是关于材料、结构和承重的学问。它是关于结构和人之间如何相互作用的学问。工程师可以用最精确的公式计算钢索的强度，却无法在图纸上预测两百个人在晃动的桥上会怎样调整脚步。有时候，最容易忽略的因素恰恰是不在图纸上的那个——人本身。</p><h2>同步的科学</h2><p>自发同步是一种在自然界中广泛存在的现象。1665年，荷兰科学家克里斯蒂安·惠更斯发现挂在同一墙面上的两个摆钟会逐渐同步摆动。后来的科学家用节拍器（metronome）做了更直观的实验：把几十个节拍器放在可以自由移动的平台上，开始时它们各自为政，但用不了多久，所有的节拍器就会完全同步。日本学者仓本久雄（Yoshiki Kuramoto）用数学模型解释了这种同步是如何发生的——当振子之间的耦合足够强时，系统会自发地进入同步状态。萤火虫同步闪烁、心脏起搏细胞同步放电、月球绕地球公转与自转同步，背后都是同一个原理。</p>`
    },
    callouts_zh: [{"body": "「等等——桥不是应该很结实的吗？」千禧桥的设计和建造完全符合规范。它不是豆腐渣工程，而是一个教科书般的案例，提醒工程师：规范覆盖不到的地方，才是真正的考验。"}],
    experiments_zh: [{"body": "【实验：用节拍器观察同步】准备3-5个节拍器（手机上的节拍器App也行），把它们放在一个可以轻松移动的平台上——比如一块放在网球或气球上的硬木板。把所有节拍器调到相同的速度，但让它们从不同的起始位置开始摆动。等待大约一分钟。它们会逐渐同步。如果改变平台的阻尼（比如在平台下方垫一本书），你会发现同步的速度会发生变化。这就是千禧桥上发生的事，只不过「平台」是桥面板，「节拍器」是行人的腿。"}],
    hero: `https://science.ocaho.com/_astro/hero.DgjsnR9H_LgMKT.webp`,
    images: ["https://science.ocaho.com/_astro/crowd.BqQnkVnJ_Z2kroAI.webp", "https://science.ocaho.com/_astro/soldiers.Bxbgx8Dg_VuRrp.webp", "https://science.ocaho.com/_astro/ruler.CsgxnhD7_yBlMp.webp"],
  },
  {
    id: `why-the-other-queue-moves-faster`,
    category: `society`,
    date: `2026-08-01`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["\u4ea4\u901a\u5fc3\u7406\u5b66", "\u51b2\u51fb\u6ce2", "\u9519\u89c9\u4e0e\u771f\u5b9e"], zh: ["\u4ea4\u901a\u5fc3\u7406\u5b66", "\u51b2\u51fb\u6ce2", "\u9519\u89c9\u4e0e\u771f\u5b9e"] },
    title: {
      en: `为什么旁边的队伍总是动得更快？`,
      zh: `为什么旁边的队伍总是动得更快？`
    },
    desc: {
      en: `每个司机都有过这种体验，但大多数人以为这不过是牢骚而已。两位日本研究者用实际数据证明：旁边的车道确实更快，而且这跟运气无关——当车流汇入时产生的冲击波会让较长的那个车道真正变得更慢。`,
      zh: `每个司机都有过这种体验，但大多数人以为这不过是牢骚而已。两位日本研究者用实际数据证明：旁边的车道确实更快，而且这跟运气无关——当车流汇入时产生的冲击波会让较长的那个车道真正变得更慢。`
    },
    content: {
      en: `<h2>这是真的</h2><p>日本名古屋大学的研究团队在东京附近的一段高速公路上安装了传感器，同时记录了两条车道的车流量和车速。他们发现，在大多数情况下，车流量更大（也就是排队更长）的那条车道，平均车速确实更低。这不是错觉，不是选择性记忆，而是实实在在的物理事实。排队长的那条车道，就是更慢。</p><h2>原因跟运气无关</h2><p>为什么？罪魁祸首是合流（merge）。当两条车道汇成一条时，一侧的车必须减速让行。这个减速动作会在车流中产生一个「冲击波」（shockwave）——就像在拥挤的房间里有人突然停下，后面的人会一个接一个地跟着减速。这个冲击波会沿着车流倒着传播，让更后面的车也慢下来。而排队的车道因为汇集了更多车辆，受冲击波的影响也更大、更持久。结果就是：排队长的那条车道，真的会变慢。</p><h2>高速公路上的冲击波</h2><p>冲击波的产生过程其实很直观。想象一条三车道的高速公路上，一辆车突然踩刹车——也许是因为前面有只猫。后面的第一辆车跟着轻踩刹车，第二辆车踩得更重一点，第三辆更重……这个减速信号以波的形式向后传播，速度大约每小时15公里。在交通工程学中，这被称为「停车波」或「冲击波」。如果车流足够密集，这个冲击波可以向上游传播几公里。一条车道上排的车越多，冲击波累积的减速效果就越严重。所以你排的那条长队，不是看起来慢，是真的在更慢的状态下运行。</p><h2>最短的队伍永远不是最短的</h2><p>这里还有一个反直觉的结论：你换到「更短」的那条车道之后，并不会真的变快。原因在于，当你换车道时，原来的车道就少了一辆车，冲击波的影响减轻，那条车道反而会加速。而你新加入的车道因为多了一辆车，速度会略微下降。两条车道的差距是动态的——总有一条更长，而长的那条确实更慢。所以你的感觉是对的：旁边的车道更快，只是换了之后不一定还快。</p><h2>你没有在瞎想</h2><p>除了物理层面的原因，还有心理层面的因素。当你被前面的车挡住时，你会不停地看旁边的车道——旁边的车在动，你更觉得自己在等。心理学上这叫「选择性注意」（selective attention）：你花了更多的时间观察旁边车道的「进展」，却忽略了你自己车道也同样在前进的瞬间。你记住的所有「旁边超过了我」的时刻，忘掉的是「我也在超过别人」的时刻。物理效应加上心理效应，让这种感觉格外真实。</p><h2>一条交通定律</h2><p>交通流（traffic flow）在物理学中被归类为一种「集体行为」——每个司机做出的微小决定（踩油门、踩刹车、变道）会累积成宏观的车流波动。当车流密度较低时，车辆之间互不影响，大家都开得很快。但当密度超过某个临界值时，微小的扰动就会被放大，形成持续的拥堵。这就是为什么节假日高速公路堵得水泄不通——不是因为前面出了车祸，而是因为车太多了，任何一个小动作都会引发连锁反应。旁边的车道确实更快，这是交通物理的必然结果，不是你的错觉。</p>`,
      zh: `<h2>这是真的</h2><p>日本名古屋大学的研究团队在东京附近的一段高速公路上安装了传感器，同时记录了两条车道的车流量和车速。他们发现，在大多数情况下，车流量更大（也就是排队更长）的那条车道，平均车速确实更低。这不是错觉，不是选择性记忆，而是实实在在的物理事实。排队长的那条车道，就是更慢。</p><h2>原因跟运气无关</h2><p>为什么？罪魁祸首是合流（merge）。当两条车道汇成一条时，一侧的车必须减速让行。这个减速动作会在车流中产生一个「冲击波」（shockwave）——就像在拥挤的房间里有人突然停下，后面的人会一个接一个地跟着减速。这个冲击波会沿着车流倒着传播，让更后面的车也慢下来。而排队的车道因为汇集了更多车辆，受冲击波的影响也更大、更持久。结果就是：排队长的那条车道，真的会变慢。</p><h2>高速公路上的冲击波</h2><p>冲击波的产生过程其实很直观。想象一条三车道的高速公路上，一辆车突然踩刹车——也许是因为前面有只猫。后面的第一辆车跟着轻踩刹车，第二辆车踩得更重一点，第三辆更重……这个减速信号以波的形式向后传播，速度大约每小时15公里。在交通工程学中，这被称为「停车波」或「冲击波」。如果车流足够密集，这个冲击波可以向上游传播几公里。一条车道上排的车越多，冲击波累积的减速效果就越严重。所以你排的那条长队，不是看起来慢，是真的在更慢的状态下运行。</p><h2>最短的队伍永远不是最短的</h2><p>这里还有一个反直觉的结论：你换到「更短」的那条车道之后，并不会真的变快。原因在于，当你换车道时，原来的车道就少了一辆车，冲击波的影响减轻，那条车道反而会加速。而你新加入的车道因为多了一辆车，速度会略微下降。两条车道的差距是动态的——总有一条更长，而长的那条确实更慢。所以你的感觉是对的：旁边的车道更快，只是换了之后不一定还快。</p><h2>你没有在瞎想</h2><p>除了物理层面的原因，还有心理层面的因素。当你被前面的车挡住时，你会不停地看旁边的车道——旁边的车在动，你更觉得自己在等。心理学上这叫「选择性注意」（selective attention）：你花了更多的时间观察旁边车道的「进展」，却忽略了你自己车道也同样在前进的瞬间。你记住的所有「旁边超过了我」的时刻，忘掉的是「我也在超过别人」的时刻。物理效应加上心理效应，让这种感觉格外真实。</p><h2>一条交通定律</h2><p>交通流（traffic flow）在物理学中被归类为一种「集体行为」——每个司机做出的微小决定（踩油门、踩刹车、变道）会累积成宏观的车流波动。当车流密度较低时，车辆之间互不影响，大家都开得很快。但当密度超过某个临界值时，微小的扰动就会被放大，形成持续的拥堵。这就是为什么节假日高速公路堵得水泄不通——不是因为前面出了车祸，而是因为车太多了，任何一个小动作都会引发连锁反应。旁边的车道确实更快，这是交通物理的必然结果，不是你的错觉。</p>`
    },
    callouts_zh: [{"body": "「旁边的车道更快只是心理作用吧？」不，这次不是。日本研究者的传感器数据证实了：在真实的高速公路上，车流量更大的车道平均车速确实更低。物理和心理两头夹击，让你每次堵车都觉得隔壁更快——因为你确实处在一个更慢的车道上。"}],
    experiments_zh: [{"body": "【实验：用小球模拟冲击波】在桌子上紧密排列一排弹珠（或者其他小圆球），然后用另一颗弹珠从一端撞击它们。观察冲击从一端传到另一端的过程。现在想象每一颗弹珠都是一辆汽车，每一次碰撞都是一次刹车。当车流密集时，一次轻微的减速会像冲击波一样向后方传播——你在高速公路上经历的堵车，本质上就是这个现象的大规模版本。"}],
    hero: `https://science.ocaho.com/_astro/hero.LxTfz_EW_3gpNB.webp`,
    images: ["https://science.ocaho.com/_astro/checkout.D1ws-qAL_Z2cBGI4.webp", "https://science.ocaho.com/_astro/erlang.Cj1QYgdE_GRGwF.webp", "https://science.ocaho.com/_astro/stopwatch.CjqhBXwJ_Z2s7POP.webp"],
  },
  {
    id: `why-time-feels-faster-as-you-get-older`,
    category: `society`,
    date: `2026-08-01`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["\u65f6\u95f4\u611f\u77e5", "\u8bb0\u5fc6\u5bc6\u5ea6", "\u5047\u671f\u6096\u8bba"], zh: ["\u65f6\u95f4\u611f\u77e5", "\u8bb0\u5fc6\u5bc6\u5ea6", "\u5047\u671f\u6096\u8bba"] },
    title: {
      en: `为什么越长大感觉时间过得越快？`,
      zh: `为什么越长大感觉时间过得越快？`
    },
    desc: {
      en: `每个成年人都说时间变快了，每个孩子都觉得暑假长得没有尽头。没有谁的钟表出了问题，季节的长度也始终如一。关键在于你在记忆里记下了多少东西——新鲜经历越多，感觉时间越长；重复 routine 越多，时间越容易被「压扁」。`,
      zh: `每个成年人都说时间变快了，每个孩子都觉得暑假长得没有尽头。没有谁的钟表出了问题，季节的长度也始终如一。关键在于你在记忆里记下了多少东西——新鲜经历越多，感觉时间越长；重复 routine 越多，时间越容易被「压扁」。`
    },
    content: {
      en: `<h2>钟表没有变</h2><p>一周还是七天，一年还是365天，一个小时还是60分钟。不管你多大，时间流逝的速度是一样的。地球不会因为你的年龄而加快自转。那么为什么我们都有一个共识——童年时的时间比成年后慢得多？答案是：钟表量的不是你的感受。</p><h2>假期悖论</h2><p>这被称为「假期悖论」（holiday paradox）：你在度假时觉得很开心、时间过得很快，但回忆起来又觉得假期很「长」，因为留下了很多记忆。相反，如果你每天重复同样的工作、走同样的路、见同样的人，一天会过得很「慢」（因为无聊），但回忆起来却觉得很「短」——因为什么也没记住。我们对时间的感知，不是用眼睛看的，是翻记忆相册时感受的。</p><h2>比例理论</h2><p>19世纪，法国哲学家保罗·让内（Paul Janet）提出了一个简单的想法：我们对时间长短的感受，取决于这段时间在我们已经走过的人生中所占的比例。对一个六岁的孩子来说，一年是他全部生命的六分之一，当然漫长了。对一个六十岁的人来说，一年只是六十分之一，当然转瞬即逝。这就是著名的「比例理论」（proportional theory）。一年对你来说「有多长」，取决于你已经活了多久。</p><h2>记忆密度理论</h2><p>但比例理论还不够完整。20世纪中期，心理学家罗伯特·奥恩斯坦（Robert Ornstein）提出了「记忆密度理论」（memory density theory）：我们对时间长度的判断，取决于记忆中存储了多少件事。新鲜的事——第一次上学、第一次坐飞机、第一次恋爱——每一件都会在你的记忆中「写入」大量的数据。当你在未来回忆这段日子时，丰富的记忆让那段时光显得很长。相反，每天重复同样的事，大脑不会为每一个重复的早晨都写一份新的记录，它们被压缩成了「又一个普通的一天」。回忆时找不到多少细节，感觉时间飞逝。</p><h2>为什么新鲜感如此重要</h2><p>大脑处理新鲜事物的方式和处理熟悉事物完全不同。第一次走一条新路时，你的大脑会高度激活——注意路标、记住转弯、评估周围环境。每一次转弯都是一条新的记忆痕迹（memory trace）。当你在这条路上走了第一百次时，大脑早已进入「自动驾驶」模式，几乎不需要注意任何东西。同样一段500米的路，第一次走感觉很长，走了一百次后感觉很短——不是路变短了，是你的大脑记录了更少的信息。</p><h2>你能做什么</h2><p>如果你希望时间在回忆中更「慢」，答案很简单：多经历新鲜的事。学一种新语言、去一个没去过的地方、换一条上班的路、结交新的朋友。每一次新的体验都会在你的记忆中写入更多的「数据」，当你在未来回头看时，这段时间就会显得更加充实和漫长。不是时间真的会变慢，而是你会拥有更多的回忆。六岁时的暑假之所以漫长，不是因为那时候的时间真的更慢，而是因为六岁的孩子几乎每天都在经历人生的「第一次」。</p>`,
      zh: `<h2>钟表没有变</h2><p>一周还是七天，一年还是365天，一个小时还是60分钟。不管你多大，时间流逝的速度是一样的。地球不会因为你的年龄而加快自转。那么为什么我们都有一个共识——童年时的时间比成年后慢得多？答案是：钟表量的不是你的感受。</p><h2>假期悖论</h2><p>这被称为「假期悖论」（holiday paradox）：你在度假时觉得很开心、时间过得很快，但回忆起来又觉得假期很「长」，因为留下了很多记忆。相反，如果你每天重复同样的工作、走同样的路、见同样的人，一天会过得很「慢」（因为无聊），但回忆起来却觉得很「短」——因为什么也没记住。我们对时间的感知，不是用眼睛看的，是翻记忆相册时感受的。</p><h2>比例理论</h2><p>19世纪，法国哲学家保罗·让内（Paul Janet）提出了一个简单的想法：我们对时间长短的感受，取决于这段时间在我们已经走过的人生中所占的比例。对一个六岁的孩子来说，一年是他全部生命的六分之一，当然漫长了。对一个六十岁的人来说，一年只是六十分之一，当然转瞬即逝。这就是著名的「比例理论」（proportional theory）。一年对你来说「有多长」，取决于你已经活了多久。</p><h2>记忆密度理论</h2><p>但比例理论还不够完整。20世纪中期，心理学家罗伯特·奥恩斯坦（Robert Ornstein）提出了「记忆密度理论」（memory density theory）：我们对时间长度的判断，取决于记忆中存储了多少件事。新鲜的事——第一次上学、第一次坐飞机、第一次恋爱——每一件都会在你的记忆中「写入」大量的数据。当你在未来回忆这段日子时，丰富的记忆让那段时光显得很长。相反，每天重复同样的事，大脑不会为每一个重复的早晨都写一份新的记录，它们被压缩成了「又一个普通的一天」。回忆时找不到多少细节，感觉时间飞逝。</p><h2>为什么新鲜感如此重要</h2><p>大脑处理新鲜事物的方式和处理熟悉事物完全不同。第一次走一条新路时，你的大脑会高度激活——注意路标、记住转弯、评估周围环境。每一次转弯都是一条新的记忆痕迹（memory trace）。当你在这条路上走了第一百次时，大脑早已进入「自动驾驶」模式，几乎不需要注意任何东西。同样一段500米的路，第一次走感觉很长，走了一百次后感觉很短——不是路变短了，是你的大脑记录了更少的信息。</p><h2>你能做什么</h2><p>如果你希望时间在回忆中更「慢」，答案很简单：多经历新鲜的事。学一种新语言、去一个没去过的地方、换一条上班的路、结交新的朋友。每一次新的体验都会在你的记忆中写入更多的「数据」，当你在未来回头看时，这段时间就会显得更加充实和漫长。不是时间真的会变慢，而是你会拥有更多的回忆。六岁时的暑假之所以漫长，不是因为那时候的时间真的更慢，而是因为六岁的孩子几乎每天都在经历人生的「第一次」。</p>`
    },
    callouts_zh: [{"body": "「这是因为人老了所以时间变快了吧？」不，时间本身没有任何变化。你的一秒和牛顿的一秒一样长。真正变的是你的大脑记录信息的方式——年轻时大脑在「高清录像」，年长后在「省流压缩」。同样是60分钟，一个存了几千兆的数据，另一个只存了几千字节，回忆时的「长度感」当然不一样。"}],
    experiments_zh: [{"body": "【实验：记录一天的细节】今晚睡觉前，闭上眼睛试着回忆今天从早上到现在的每一个细节。你能记起多少件事？现在再回忆一下上周的今天——你能想起几件？你会发现，越近的一天记得越多（很正常），但越远的一天记得越少。如果那天恰好是平常的一天、做了平常的事，回忆起来几乎是空白。这就是「时间飞逝」的来源——不是时间本身快了，是记录少了。"}],
    hero: `https://science.ocaho.com/_astro/hero.DRJJXMRF_Z34jvn.webp`,
    images: ["https://science.ocaho.com/_astro/summer.OpC7b2DV_wAf1p.webp", "https://science.ocaho.com/_astro/falling.BHF_fC3L_QqTld.webp", "https://science.ocaho.com/_astro/walk.Ds13v7ak_1X7YY3.webp"],
  },
  {
    id: `why-wet-sand-holds-its-shape`,
    category: `chemistry`,
    date: `2026-08-01`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["\u6bdb\u7ec6\u4f5c\u7528", "\u9897\u7c92\u6750\u6599", "\u6c99\u5821\u79d1\u5b66"], zh: ["\u6bdb\u7ec6\u4f5c\u7528", "\u9897\u7c92\u6750\u6599", "\u6c99\u5821\u79d1\u5b66"] },
    title: {
      en: `为什么湿沙子能保持形状？`,
      zh: `为什么湿沙子能保持形状？`
    },
    desc: {
      en: `干沙子连一个小堆都堆不起来，加少量水却能砌出垂直壁面的沙塔，再加多了又会坍塌成泥浆。最佳水量远比人们猜测的少——只有体积的1%到6%。秘密在于水在沙粒之间形成的「毛细桥」和表面张力，这股力量足以产生好几个大气压的负压。`,
      zh: `干沙子连一个小堆都堆不起来，加少量水却能砌出垂直壁面的沙塔，再加多了又会坍塌成泥浆。最佳水量远比人们猜测的少——只有体积的1%到6%。秘密在于水在沙粒之间形成的「毛细桥」和表面张力，这股力量足以产生好几个大气压的负压。`
    },
    content: {
      en: `<h2>正确的水量很小</h2><p>你大概需要多少水才能让沙子「听话」？大多数人会猜「很多」，大概是沙子体积的一半甚至更多。实际上，要沙堡达到最强的强度，水的体积只需要沙子体积的1%到6%。换算一下：满满六捧沙子，加一汤匙水就够了。多加了反而坏事——这就是沙堡建好后在太阳下暴晒反而更结实的原因：多余的水蒸发掉，剩下的刚好是最佳比例。</p><h2>毛细桥</h2><p>湿沙子能保持形状的秘密在于「毛细桥」（capillary bridge）。当水倒在干沙子上时，水不会均匀地裹住每一颗沙粒，而是会自动聚集在沙粒接触的地方——因为那里空间最小，水的表面张力（surface tension）会把水「拉」到那些微小的缝隙中。每一个水桥都像一颗微小的胶水，把相邻的两颗沙粒粘在一起。数百万颗沙粒之间的数百万个微小水桥，就构成了整个沙堡的强度。</p><h2>负压的力量</h2><p>毛细桥不仅能「粘」住沙粒，还能把它们往一起拉。水桥弯曲的液面会产生一个负压（negative pressure），这股力量的大小相当于好几个大气压。听起来不可思议——毕竟你只是倒了一汤匙水——但这是表面张力的力量。水分子之间的相互吸引力很强（这让水有了表面张力），当水被限制在两个沙粒之间的微小缝隙中时，这种吸引力会把沙粒用力压在一起。正因为这股负压，沙堡才能承受远超自重的压力而不倒塌。</p><h2>为什么水多了就塌</h2><p>那为什么加水太多反而会让沙堡坍塌？答案是：当水太少时，水只存在于沙粒接触点形成毛细桥；当水越来越多，水开始填充沙粒之间的空隙，把沙粒分离开来。水桥变成了「水层」，沙粒之间不再有表面的拉力，而是被一层水膜隔开——就像滚珠轴承里的润滑油，反而让沙粒更容易滑动。当水多到沙粒完全悬浮在水中时，整个混合物就变成了一种流体，没有任何强度可言。</p><h2>颗粒材料的科学</h2><p>沙子是一种典型的「颗粒材料」（granular material），它有一些奇特的物理性质。干沙子像液体一样能倒出来，但又像固体一样能承受一定的压力。湿沙子则更像一种「非牛顿流体」（non-Newtonian fluid）——它的粘度会随外力变化。这就是为什么你用力捏一团湿沙子时它会变硬（剪切增稠，shear thickening），而轻轻捧住时它又会流动。理解这些性质不仅能帮你建更好的沙堡，还是采矿、制药和建筑行业的核心课题。</p><h2>沙堡与工程</h2><p>对湿沙子的研究远不止于海滩游戏。在建筑工程中，工程师需要理解沙土在不同含水量下的力学性质——这关系到地基是否稳固、挡土墙能否承受压力、隧道施工会不会塌方。在石油开采行业，地下油层本质上就是被水或油浸润的多孔砂岩，毛细桥的力量决定了石油在地层中的流动速度，直接关系到采油效率。甚至太空探索也在研究颗粒材料——月球和火星表面的月壤（regolith）就是颗粒材料，未来建造月球基地时要如何压实和加固土壤，湿沙子的科学能提供重要参考。</p>`,
      zh: `<h2>正确的水量很小</h2><p>你大概需要多少水才能让沙子「听话」？大多数人会猜「很多」，大概是沙子体积的一半甚至更多。实际上，要沙堡达到最强的强度，水的体积只需要沙子体积的1%到6%。换算一下：满满六捧沙子，加一汤匙水就够了。多加了反而坏事——这就是沙堡建好后在太阳下暴晒反而更结实的原因：多余的水蒸发掉，剩下的刚好是最佳比例。</p><h2>毛细桥</h2><p>湿沙子能保持形状的秘密在于「毛细桥」（capillary bridge）。当水倒在干沙子上时，水不会均匀地裹住每一颗沙粒，而是会自动聚集在沙粒接触的地方——因为那里空间最小，水的表面张力（surface tension）会把水「拉」到那些微小的缝隙中。每一个水桥都像一颗微小的胶水，把相邻的两颗沙粒粘在一起。数百万颗沙粒之间的数百万个微小水桥，就构成了整个沙堡的强度。</p><h2>负压的力量</h2><p>毛细桥不仅能「粘」住沙粒，还能把它们往一起拉。水桥弯曲的液面会产生一个负压（negative pressure），这股力量的大小相当于好几个大气压。听起来不可思议——毕竟你只是倒了一汤匙水——但这是表面张力的力量。水分子之间的相互吸引力很强（这让水有了表面张力），当水被限制在两个沙粒之间的微小缝隙中时，这种吸引力会把沙粒用力压在一起。正因为这股负压，沙堡才能承受远超自重的压力而不倒塌。</p><h2>为什么水多了就塌</h2><p>那为什么加水太多反而会让沙堡坍塌？答案是：当水太少时，水只存在于沙粒接触点形成毛细桥；当水越来越多，水开始填充沙粒之间的空隙，把沙粒分离开来。水桥变成了「水层」，沙粒之间不再有表面的拉力，而是被一层水膜隔开——就像滚珠轴承里的润滑油，反而让沙粒更容易滑动。当水多到沙粒完全悬浮在水中时，整个混合物就变成了一种流体，没有任何强度可言。</p><h2>颗粒材料的科学</h2><p>沙子是一种典型的「颗粒材料」（granular material），它有一些奇特的物理性质。干沙子像液体一样能倒出来，但又像固体一样能承受一定的压力。湿沙子则更像一种「非牛顿流体」（non-Newtonian fluid）——它的粘度会随外力变化。这就是为什么你用力捏一团湿沙子时它会变硬（剪切增稠，shear thickening），而轻轻捧住时它又会流动。理解这些性质不仅能帮你建更好的沙堡，还是采矿、制药和建筑行业的核心课题。</p><h2>沙堡与工程</h2><p>对湿沙子的研究远不止于海滩游戏。在建筑工程中，工程师需要理解沙土在不同含水量下的力学性质——这关系到地基是否稳固、挡土墙能否承受压力、隧道施工会不会塌方。在石油开采行业，地下油层本质上就是被水或油浸润的多孔砂岩，毛细桥的力量决定了石油在地层中的流动速度，直接关系到采油效率。甚至太空探索也在研究颗粒材料——月球和火星表面的月壤（regolith）就是颗粒材料，未来建造月球基地时要如何压实和加固土壤，湿沙子的科学能提供重要参考。</p>`
    },
    callouts_zh: [{"body": "「沙堡不就是因为水把沙子粘住了吗？」只说对了一半。水确实起到了粘合作用，但不是简单地「像胶水一样裹住沙粒」。水只是在沙粒接触的点上形成了微小的水桥，表面张力把这些桥拉紧，产生了一个指向沙粒中心的拉力。正是这个拉力——而不是「裹住」——让沙堡能站得稳。水多了，水桥消失，拉力也没了，沙堡就塌了。"}],
    experiments_zh: [{"body": "【实验：找出最佳水量】准备一杯干沙子（约200毫升）和一把小勺子。每次往沙子里加半勺水，搅拌均匀，然后试着用沙子捏一个球。如果球一碰就散，说明水还不够。继续一点一点加水，每次都捏一次球。你会发现，大概在加了2-3勺水（约10-15毫升）的时候，沙子突然就能成型了。继续加更多水，球又会变软、坍塌。记录下「刚好能成型」时的水量——大概只有沙子体积的5%左右。这就是毛细桥发挥最大力量的时刻。"}],
    hero: `https://science.ocaho.com/_astro/hero.DTzVU7JJ_21Ejgf.webp`,
    images: ["https://science.ocaho.com/_astro/grains.CNjDPB76_Z2k4p02.webp", "https://science.ocaho.com/_astro/dunes.voTWCi7w_ZU9KQL.webp", "https://science.ocaho.com/_astro/towers.wrG-vnPi_Zgsv4E.webp"],
  },
  {
    id: `why-wifi-goes-through-walls`,
    category: `technology`,
    date: `2026-08-01`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["\u7535\u78c1\u6ce2", "\u4fe1\u53f7\u7a7f\u900f", "\u6ce2\u957f\u4e0e\u5c3a\u5bf8"], zh: ["\u7535\u78c1\u6ce2", "\u4fe1\u53f7\u7a7f\u900f", "\u6ce2\u957f\u4e0e\u5c3a\u5bf8"] },
    title: {
      en: `为什么 WiFi 信号能穿墙而过，却连一张纸都过不去？`,
      zh: `为什么 WiFi 信号能穿墙而过，却连一张纸都过不去？`
    },
    desc: {
      en: `WiFi 信号（WiFi signal）和可见光（visible light）是同一类电磁波，传播速度完全相同，本质上都是光子。但一个能轻松穿过砖墙，另一个却连一张纸都透不过去。一切差别都归结为一个简单的事实：波和障碍物之间的尺寸对比。`,
      zh: `WiFi 信号（WiFi signal）和可见光（visible light）是同一类电磁波，传播速度完全相同，本质上都是光子。但一个能轻松穿过砖墙，另一个却连一张纸都透不过去。一切差别都归结为一个简单的事实：波和障碍物之间的尺寸对比。`
    },
    content: {
      en: `<h2>它们是同一种东西</h2><p>WiFi 信号和可见光在本质上是完全相同的物理实体。它们都是电磁波谱（electromagnetic spectrum）的一部分。它们都由光子（photon）组成。它们都以约30万公里/秒的速度传播。区别在于它们的波长（wavelength）：WiFi 信号的波长大约是12厘米，而可见光的波长大约在400到700纳米之间。波长大小的差异决定了它们遇到障碍物时的一切表现。</p><h2>波长决定一切</h2><p>WiFi 信号的波长约为12厘米，而可见光波长的中间值大约是500纳米。这两个数字的比值大约是24万倍。这个巨大的比例差异就是把钥匙——它决定了同一类波在不同的尺度上如何与物质相互作用。一根铁钉相对于蚂蚁来说是一座山，但相对于一个人来说只是一根小刺。同样的道理，同一面墙对 WiFi 这样的长波来说几乎不存在，但对可见光这样的短波来说却是一堵密不透风的屏障。</p><h2>波遇到障碍物时会发生什么</h2><p>当一束波遇到一个物体时，有三种基本可能发生：反射（reflection）、吸收（absorption）和透射（transmission）。到底会发生哪一种，几乎完全取决于波的波长和障碍物的相对尺寸。</p><p>如果障碍物远大于波长，波大部分会被反射回来——就像一堵墙能挡住声波，但在同样厚度的材料面前，波长更短的超声波却会直接透射过去。如果障碍物远小于波长，波会绕开它继续前进，就像海浪轻松绕过一根细柱子。如果障碍物的尺寸和波长差不多，事情就变得复杂了——一部分被反射，一部分被吸收，一部分发生散射（scattering）。</p><h2>为什么光停在纸面前面</h2><p>一张普通打印纸由纤维素纤维（cellulose fiber）紧密交织而成。这些纤维的直径在10到20微米之间——虽然比可见光的波长（约500纳米）还是大得多，但关键在于纤维之间的缝隙尺寸。随机交织的纤维网络形成了各种大小的孔隙，其中大量孔隙的尺寸恰好和可见光的波长在同一数量级上。</p><p>这意味着光波穿过纸张时，会被这些尺寸接近自身波长的孔隙和纤维表面反复散射、反射和衍射。光线被彻底打散，无法沿直线穿透——于是纸成了不透明的。</p><h2>为什么WiFi信号对墙壁视若无睹</h2><p>一面砖墙由砖块、灰浆接缝和内部的气孔组成。这些结构单元的典型尺寸在几毫米到几厘米之间——但也有不少不规则的缝隙和空洞。作为整体，一面砖墙在物理上是厚实且连续的。</p><p>但对于波长12厘米的 WiFi 信号来说，墙壁中几乎所有的结构细节都远小于它。一整面砖墙对12厘米波而言，更像是一块均匀的材料，而不是一个有洞有缝的筛子。加上砖墙材料本身对微波频段的吸收率很低，大部分 WiFi 信号直接穿透过去了。墙里面确实有一些金属管道和钢筋会造成反射和衰减，但对于典型的家用路由器功率来说，剩余信号仍然足够使用。</p><h2>边界情况</h2><p>有些情况处于两者之间，特别能说明问题。玻璃就是一个典型例子：玻璃对可见光来说是透明的，但对红外线（infrared）却不透明——你的温室能留住热量，就是靠的这一特性。原因是玻璃分子结构中的化学键振动频率恰好与红外光子共振，吸收了红外光；而可见光的光子能量和玻璃分子的振动频率不匹配，所以直接穿过去了。</p><p>类似的，你的肉体组织对可见光完全不透明，但对 X 射线就能部分穿透。每种材料与特定波长的相互作用都不一样，取决于该波长的光子和材料内部结构之间的尺寸和能量匹配关系。</p><h2>这对 5G 和未来网络意味着什么</h2><p>5G 网络使用比 4G 更高的频段，其中一些频段的波长短到只有几毫米。这意味着 5G 信号穿透固体的能力比 WiFi 弱得多——它们更容易被墙壁、树叶甚至雨滴阻挡。这也是为什么 5G 需要在城市里部署大量小型基站（small cell），而不是依赖几个大型信号塔。</p><p>未来的6G网络可能会使用更短的波长（进入太赫兹范围），届时信号的定向性会更好，但穿透能力进一步递减。每一代移动通信技术都在跟同一个物理事实掰手腕：你选的频率越高，信号就越像光——方向性好，但别指望它能穿墙。</p>`,
      zh: `<h2>它们是同一种东西</h2><p>WiFi 信号和可见光在本质上是完全相同的物理实体。它们都是电磁波谱（electromagnetic spectrum）的一部分。它们都由光子（photon）组成。它们都以约30万公里/秒的速度传播。区别在于它们的波长（wavelength）：WiFi 信号的波长大约是12厘米，而可见光的波长大约在400到700纳米之间。波长大小的差异决定了它们遇到障碍物时的一切表现。</p><h2>波长决定一切</h2><p>WiFi 信号的波长约为12厘米，而可见光波长的中间值大约是500纳米。这两个数字的比值大约是24万倍。这个巨大的比例差异就是把钥匙——它决定了同一类波在不同的尺度上如何与物质相互作用。一根铁钉相对于蚂蚁来说是一座山，但相对于一个人来说只是一根小刺。同样的道理，同一面墙对 WiFi 这样的长波来说几乎不存在，但对可见光这样的短波来说却是一堵密不透风的屏障。</p><h2>波遇到障碍物时会发生什么</h2><p>当一束波遇到一个物体时，有三种基本可能发生：反射（reflection）、吸收（absorption）和透射（transmission）。到底会发生哪一种，几乎完全取决于波的波长和障碍物的相对尺寸。</p><p>如果障碍物远大于波长，波大部分会被反射回来——就像一堵墙能挡住声波，但在同样厚度的材料面前，波长更短的超声波却会直接透射过去。如果障碍物远小于波长，波会绕开它继续前进，就像海浪轻松绕过一根细柱子。如果障碍物的尺寸和波长差不多，事情就变得复杂了——一部分被反射，一部分被吸收，一部分发生散射（scattering）。</p><h2>为什么光停在纸面前面</h2><p>一张普通打印纸由纤维素纤维（cellulose fiber）紧密交织而成。这些纤维的直径在10到20微米之间——虽然比可见光的波长（约500纳米）还是大得多，但关键在于纤维之间的缝隙尺寸。随机交织的纤维网络形成了各种大小的孔隙，其中大量孔隙的尺寸恰好和可见光的波长在同一数量级上。</p><p>这意味着光波穿过纸张时，会被这些尺寸接近自身波长的孔隙和纤维表面反复散射、反射和衍射。光线被彻底打散，无法沿直线穿透——于是纸成了不透明的。</p><h2>为什么WiFi信号对墙壁视若无睹</h2><p>一面砖墙由砖块、灰浆接缝和内部的气孔组成。这些结构单元的典型尺寸在几毫米到几厘米之间——但也有不少不规则的缝隙和空洞。作为整体，一面砖墙在物理上是厚实且连续的。</p><p>但对于波长12厘米的 WiFi 信号来说，墙壁中几乎所有的结构细节都远小于它。一整面砖墙对12厘米波而言，更像是一块均匀的材料，而不是一个有洞有缝的筛子。加上砖墙材料本身对微波频段的吸收率很低，大部分 WiFi 信号直接穿透过去了。墙里面确实有一些金属管道和钢筋会造成反射和衰减，但对于典型的家用路由器功率来说，剩余信号仍然足够使用。</p><h2>边界情况</h2><p>有些情况处于两者之间，特别能说明问题。玻璃就是一个典型例子：玻璃对可见光来说是透明的，但对红外线（infrared）却不透明——你的温室能留住热量，就是靠的这一特性。原因是玻璃分子结构中的化学键振动频率恰好与红外光子共振，吸收了红外光；而可见光的光子能量和玻璃分子的振动频率不匹配，所以直接穿过去了。</p><p>类似的，你的肉体组织对可见光完全不透明，但对 X 射线就能部分穿透。每种材料与特定波长的相互作用都不一样，取决于该波长的光子和材料内部结构之间的尺寸和能量匹配关系。</p><h2>这对 5G 和未来网络意味着什么</h2><p>5G 网络使用比 4G 更高的频段，其中一些频段的波长短到只有几毫米。这意味着 5G 信号穿透固体的能力比 WiFi 弱得多——它们更容易被墙壁、树叶甚至雨滴阻挡。这也是为什么 5G 需要在城市里部署大量小型基站（small cell），而不是依赖几个大型信号塔。</p><p>未来的6G网络可能会使用更短的波长（进入太赫兹范围），届时信号的定向性会更好，但穿透能力进一步递减。每一代移动通信技术都在跟同一个物理事实掰手腕：你选的频率越高，信号就越像光——方向性好，但别指望它能穿墙。</p>`
    },
    callouts_zh: [{"body": "一个直觉：把想象换成声音。一个低音大鼓的声波波长可以达到好几米，所以能轻松绕过墙角——你在大楼拐角处能听到鼓声，却不见其人。而激光笔的光束（波长几百纳米）连一厘米都绕不过去，只能打出一个清晰的光点。两者的区别，就是波长的区别。"}],
    experiments_zh: [{"body": "用手机测试波长与穿透的关系：把手机放在一个密闭的房间里，你走到室外，观察信号格数的变化。再试试用不同厚度的材料（一本薄书、一本厚字典、一叠铝箔纸、一盆水）挡在手机和路由器之间，看看不同材料对同一频段信号的阻挡效果有何不同。你会直观地发现：金属容器几乎完全阻挡 WiFi，而木头和塑料则要好得多。"}],
    hero: `https://science.ocaho.com/_astro/hero.CbtSbVPJ_Z1lP1WR.webp`,
    images: ["https://science.ocaho.com/_astro/wall.Bgy9nKqy_2hFT7n.webp", "https://science.ocaho.com/_astro/cage.DecOHOo8_Z1GYfAO.webp", "https://science.ocaho.com/_astro/foil.D1d0dBES_1kmKs7.webp"],
  },
  {
    id: `why-hot-water-can-freeze-faster-than-cold`,
    category: `chemistry`,
    date: `2026-08-01`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["\u59c6\u6f58\u5df4\u6548\u5e94", "\u8fc7\u51b7\u73b0\u8c61", "\u70ed\u529b\u5b66"], zh: ["\u59c6\u6f58\u5df4\u6548\u5e94", "\u8fc7\u51b7\u73b0\u8c61", "\u70ed\u529b\u5b66"] },
    title: {
      en: `为什么热水可以比冷水更快结冰？`,
      zh: `为什么热水可以比冷水更快结冰？`
    },
    desc: {
      en: `1963年，一名坦桑尼亚中学生发现温热的冰淇淋混合物比冷的结冰更快，遭到了全班嘲笑，但他居然是对的。这一现象后来以他命名——姆潘巴效应（Mpemba effect）——六十多年后，物理学家们还在为此争论不休。`,
      zh: `1963年，一名坦桑尼亚中学生发现温热的冰淇淋混合物比冷的结冰更快，遭到了全班嘲笑，但他居然是对的。这一现象后来以他命名——姆潘巴效应（Mpemba effect）——六十多年后，物理学家们还在为此争论不休。`
    },
    content: {
      en: `<h2>一个被证实的孩子</h2><p>姆潘巴的发现并非严格意义上的原创。亚里士多德在公元前4世纪就曾记录过类似现象，培根爵士和笛卡尔也提到过。但此前没有人在受控实验室条件下系统地验证过它。</p><p>姆潘巴没有放弃。1968年，在达累斯萨拉姆大学物理系演示课上，姆潘巴再次当场演示了这个现象。一位来访的物理教授丹尼斯·奥斯本（Denis Osborne）对此深感兴趣，随后在实验室里重复了这个实验——结果确实可以复现，而且他还将论文发表在教育期刊上。从此，姆潘巴效应才算正式进入科学界的视野。</p><h2>效应确实存在，但不可靠</h2><p>姆潘巴效应最大的特点是：它不是每次都出现。你可以用一模一样的方法重复实验几十次，也许十次里只有两三次能看到热水先结冰。实验条件的微小差异——容器形状、初始温度差、冰箱内部气流、水中的杂质——都会极大地影响结果。</p><p>这种不可靠性也让该效应的科学地位一度备受争议。很多人质疑它到底是真实的物理现象还是实验误差造成的假象。但越来越多的受控实验确实证实过它的存在——尽管要精确控制所有变量极其困难，目前还没有人能够百分之百地保证每次都能复现。</p><h2>主要的几种解释</h2><p>当前科学界提出了至少四种互相竞争的解释，每种都有实验支持，但没有一种能涵盖所有情况。</p><p>第一种是蒸发（evaporation）：热水在冷却过程中蒸发得更快，所以相同初始体积的热水最终剩下更少的水需要冻结。更少的质量意味着需要释放更少的热量才能达到冰点。</p><p>第二种是溶解气体（dissolved gas）：温水中溶解的空气比冷水少。溶解气体会使水的凝固点略微降低，所以含溶解气体较少的温水反而更容易开始结冰。</p><p>第三种是过冷（supercooling）：液体在温度降到冰点以下时仍保持液态的现象。冷水倾向于发生更大程度的过冷——有时纯净水要到零下好几分钟才开始冻结——而热水反而不太容易过度过冷，可能反而更早开始结冰。</p><p>第四种是对流（convection current）：热水在冷却过程中产生的温度梯度更强，引发更剧烈的对流，从而加快热交换和散热速度。</p><h2>过冷为何如此重要</h2><p>在所有解释中，过冷可能是最关键的因素之一。实验反复表明，静置的冷纯净水远比热水容易出现过冷现象——也就是说，冷水降到零度以下还不结冰，直到某个扰动（震动、杂质、冰晶核）触发才突然开始冻结。</p><p>这意味着冷水可能更早达到0摄氏度（在温度计上看起来「更接近」结冰），但实际上要等很久才真正开始相变。而热水虽然起始温度高，却可能在降到零度时就开始结冰，表面上看就是从「热水起步」却先完成了冻结。</p><h2>蒸发量如何计算</h2><p>蒸发的作用在水温较高时确实不容忽视。初始温度80摄氏度的水比20摄氏度的水蒸发速度快大约十倍以上。在一个敞口容器中，热水可能在冻结前失去百分之几的质量。</p><p>但这远远不足以解释所有实验中观察到的效应大小。有些实验中，热水先结冰的时间差远远超过蒸发所能解释的范围。而且，在密封容器中阻止蒸发后，姆潘巴效应有时仍然能观测到——虽然频率和幅度都会降低。</p><h2>答案可能包括了上述所有解释</h2><p>大多数研究者现在的共识是：姆潘巴效应不是由单一机制驱动的。在不同的实验条件和不同的初始温差下，主导因素可能不一样。在某些设置中蒸发起主要作用，在另一些设置中过冷是决定性因素，还有一些情况下对流效应的影响最大。</p><p>这种「多头解释」让很多人觉得不满意——科学爱好者通常希望一个现象有一个干净利落的单一答案。但姆潘巴效应就是这样，它顽固地拒绝被简化。</p><h2>为什么这是一个美丽的难题</h2><p>姆潘巴效应之所以迷人，恰恰因为它不老实。一道看起来简单到近乎愚蠢的问题——热水能不能比冷水快结冰？——在提出六十多年后，仍然没有一个所有人都接受的完整解释。</p><p>这提醒我们，科学并不总是整洁有序的。有些问题会一代又一代地纠缠研究者，不是因为人们不够聪明，而是因为自然本身比我们的分类体系更复杂。能遇到这样的问题，其实是一种幸运。</p>`,
      zh: `<h2>一个被证实的孩子</h2><p>姆潘巴的发现并非严格意义上的原创。亚里士多德在公元前4世纪就曾记录过类似现象，培根爵士和笛卡尔也提到过。但此前没有人在受控实验室条件下系统地验证过它。</p><p>姆潘巴没有放弃。1968年，在达累斯萨拉姆大学物理系演示课上，姆潘巴再次当场演示了这个现象。一位来访的物理教授丹尼斯·奥斯本（Denis Osborne）对此深感兴趣，随后在实验室里重复了这个实验——结果确实可以复现，而且他还将论文发表在教育期刊上。从此，姆潘巴效应才算正式进入科学界的视野。</p><h2>效应确实存在，但不可靠</h2><p>姆潘巴效应最大的特点是：它不是每次都出现。你可以用一模一样的方法重复实验几十次，也许十次里只有两三次能看到热水先结冰。实验条件的微小差异——容器形状、初始温度差、冰箱内部气流、水中的杂质——都会极大地影响结果。</p><p>这种不可靠性也让该效应的科学地位一度备受争议。很多人质疑它到底是真实的物理现象还是实验误差造成的假象。但越来越多的受控实验确实证实过它的存在——尽管要精确控制所有变量极其困难，目前还没有人能够百分之百地保证每次都能复现。</p><h2>主要的几种解释</h2><p>当前科学界提出了至少四种互相竞争的解释，每种都有实验支持，但没有一种能涵盖所有情况。</p><p>第一种是蒸发（evaporation）：热水在冷却过程中蒸发得更快，所以相同初始体积的热水最终剩下更少的水需要冻结。更少的质量意味着需要释放更少的热量才能达到冰点。</p><p>第二种是溶解气体（dissolved gas）：温水中溶解的空气比冷水少。溶解气体会使水的凝固点略微降低，所以含溶解气体较少的温水反而更容易开始结冰。</p><p>第三种是过冷（supercooling）：液体在温度降到冰点以下时仍保持液态的现象。冷水倾向于发生更大程度的过冷——有时纯净水要到零下好几分钟才开始冻结——而热水反而不太容易过度过冷，可能反而更早开始结冰。</p><p>第四种是对流（convection current）：热水在冷却过程中产生的温度梯度更强，引发更剧烈的对流，从而加快热交换和散热速度。</p><h2>过冷为何如此重要</h2><p>在所有解释中，过冷可能是最关键的因素之一。实验反复表明，静置的冷纯净水远比热水容易出现过冷现象——也就是说，冷水降到零度以下还不结冰，直到某个扰动（震动、杂质、冰晶核）触发才突然开始冻结。</p><p>这意味着冷水可能更早达到0摄氏度（在温度计上看起来「更接近」结冰），但实际上要等很久才真正开始相变。而热水虽然起始温度高，却可能在降到零度时就开始结冰，表面上看就是从「热水起步」却先完成了冻结。</p><h2>蒸发量如何计算</h2><p>蒸发的作用在水温较高时确实不容忽视。初始温度80摄氏度的水比20摄氏度的水蒸发速度快大约十倍以上。在一个敞口容器中，热水可能在冻结前失去百分之几的质量。</p><p>但这远远不足以解释所有实验中观察到的效应大小。有些实验中，热水先结冰的时间差远远超过蒸发所能解释的范围。而且，在密封容器中阻止蒸发后，姆潘巴效应有时仍然能观测到——虽然频率和幅度都会降低。</p><h2>答案可能包括了上述所有解释</h2><p>大多数研究者现在的共识是：姆潘巴效应不是由单一机制驱动的。在不同的实验条件和不同的初始温差下，主导因素可能不一样。在某些设置中蒸发起主要作用，在另一些设置中过冷是决定性因素，还有一些情况下对流效应的影响最大。</p><p>这种「多头解释」让很多人觉得不满意——科学爱好者通常希望一个现象有一个干净利落的单一答案。但姆潘巴效应就是这样，它顽固地拒绝被简化。</p><h2>为什么这是一个美丽的难题</h2><p>姆潘巴效应之所以迷人，恰恰因为它不老实。一道看起来简单到近乎愚蠢的问题——热水能不能比冷水快结冰？——在提出六十多年后，仍然没有一个所有人都接受的完整解释。</p><p>这提醒我们，科学并不总是整洁有序的。有些问题会一代又一代地纠缠研究者，不是因为人们不够聪明，而是因为自然本身比我们的分类体系更复杂。能遇到这样的问题，其实是一种幸运。</p>`
    },
    callouts_zh: [{"body": "历史上的共鸣：亚里士多德在公元前四世纪就写到「过去冬天，很多人为了把水更快地冷却，会先把水放在太阳底下晒热。但这种做法曾被用来证明冷水比热水先结冰，实验操作非常困难。」——这句话在两千多年后仍然是正确的。"}],
    experiments_zh: [{"body": "请家长协助完成姆潘巴实验：准备两个完全相同的塑料杯，分别装入等量（比如各100毫升）的温水和冷水（温差大约60至70摄氏度——温水温度不要超过70度以确保安全）。同时放入冰箱冷冻室。每隔五分钟观察一次哪个杯子里的水先开始结冰。多做几次实验你会发现结果并不总是热水先冻——这本身就说明了条件的敏感性。记录每次实验的初始温度、容器位置和结冰先后顺序，看看能否找到影响结果的因素。"}],
    hero: `https://science.ocaho.com/_astro/hero.Alo5iIhv_Z1DTP9J.webp`,
    images: ["https://science.ocaho.com/_astro/kitchen.Don49Olm_Z1nzcT1.webp", "https://science.ocaho.com/_astro/lecture.gGHATKQq_Z24vrMR.webp", "https://science.ocaho.com/_astro/trays.BdKXXqCS_Z1gE8ib.webp"],
  },
  {
    id: `why-we-have-fingerprints`,
    category: `biology`,
    date: `2026-08-01`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["\u6307\u7eb9\u5d74\u7eb9", "\u89e6\u89c9\u4f20\u611f", "\u751f\u7269\u529b\u5b66"], zh: ["\u6307\u7eb9\u5d74\u7eb9", "\u89e6\u89c9\u4f20\u611f", "\u751f\u7269\u529b\u5b66"] },
    title: {
      en: `为什么我们有指纹？`,
      zh: `为什么我们有指纹？`
    },
    desc: {
      en: `几乎每个人都以为指纹是为了增加摩擦力、帮助我们抓握物体——这个说法既合理又满足直觉，在学校里教了一百年。但2009年有人第一次认真测量了有指纹的手指和光滑手指的抓握力，发现指纹反而让抓握变得更差。那么指纹到底有什么用？`,
      zh: `几乎每个人都以为指纹是为了增加摩擦力、帮助我们抓握物体——这个说法既合理又满足直觉，在学校里教了一百年。但2009年有人第一次认真测量了有指纹的手指和光滑手指的抓握力，发现指纹反而让抓握变得更差。那么指纹到底有什么用？`
    },
    content: {
      en: `<h2>众所周知的那个答案</h2><p>指纹增加摩擦力（friction）的说法流传极广。理由看起来完全说得通：当你的手指接触物体表面时，嵴纹和沟槽应该能像轮胎花纹或运动鞋底上的凹槽一样，增加接触面上的机械咬合。这个解释太有说服力了，以至于公众和科学家们几乎从未认真质疑过它。</p><p>它的流行可能部分归因于指纹作为「个体身份标识」的另一个众所周知的特点：人类似乎很难接受指纹没用的说法——它们既然长在那里，一定是为了什么有实际功能的事情，而「增加摩擦」恰好是最自然的猜测。</p><h2>那个打破神话的实验</h2><p>2009年，英国曼彻斯特大学的戴维·沃灵顿（David Warrington）和同事们做了一个看起来非常简单的实验：他们用不同表面纹理的硅胶材料制作人工手指，然后测量它们在光滑玻璃表面上的摩擦力。</p><p>结果与所有人的预期完全相反：有嵴纹的硅胶表面产生的摩擦力小于光滑表面。嵴纹减少了实际接触面积，导致摩擦力下降。用大白话说就是：你的指纹在帮你抓玻璃杯这件事上，起的反而是拖后腿的作用。</p><h2>指纹真正的作用</h2><p>如果指纹不是为了增加摩擦，那它们到底在做什么？答案是：让手指感知微观纹理的能力变得更敏锐。</p><p>当手指在物体表面滑动时，嵴纹图案会把微小的表面不规则转换成特定频率的振动波（vibration）。不同粗细的纹理会产生不同频率的振动——粗糙的表面激发低频振动，细腻的表面激发高频振动。嵴纹起到了一个物理结构的作用，就像一个调谐天线，把外界表面的物理信息编码成振动信号，传递给皮肤深处的机械感受器（mechanoreceptor）。</p><h2>真实的功能</h2><p>在手指皮肤深处，分布着大量的机械感受器，其中最重要的两类是梅克尔细胞（Merkel cell）和帕奇尼小体（Pacinian corpuscle）。梅克尔细胞对静态接触和精细纹理敏感，帕奇尼小体则对振动特别敏感，响应频率正好落在200到300赫兹之间。</p><p>指纹嵴纹的间距经过自然选择的精心调整——大约0.5毫米——恰好能够高效地把手指滑动时产生的50到250赫兹范围内的振动传递给帕奇尼小体。换句话说，指纹的几何尺寸为了感知的精确度而被调到了最佳状态，不是为了抓握的最佳状态。</p><h2>另一个好处</h2><p>指纹还有一个附加的好处在雨天特别能体现出来：嵴纹形成的沟槽网络就像一套微型的排水槽系统，可以把手指和物体表面之间的水膜疏导开，让皮肤直接接触物体表面。这也是为什么湿手指还能在一定程度上抓紧东西——指纹图案实质上是在潮湿条件下维持直接接触的一种机制。</p><p>一些研究者认为，这种「湿抓握」（wet grip）功能可能比触觉增强才是指纹最初被自然选择保留的原始原因——但两者可能从一开始就共同进化了。</p><h2>指纹是一种传感器</h2><p>综合来看，指纹的主要功能与其说是「帮助手抓住东西」，不如说是「让手指成为一个精密的纹理探测器」。你的十根指尖上各有一套生物振动传感器阵列，专门通过物理嵴纹滤波，把接触到的表面微观结构翻译成神经系统能读懂的信号。</p><p>这也解释了为什么灵长类动物（primate）——尤其是生活在树上、需要在复杂表面上用指尖精确判断食物和攀爬支点的物种——普遍都具有类似的指尖嵴纹图案。这不是抓握的需要，而是感知的需要。</p><h2>指纹为什么各不相同</h2><p>指纹的唯一性问题就像抓握解释一样古老，也同样充满争议。最广泛接受的理论是「发育噪声」（developmental noise）：在胚胎发育早期，指尖嵴纹的形成受到多种微小随机因素的干扰——胎儿在子宫中的姿势、羊水的流动、局部血流量差异、皮肤生长速率的细微波动——这些随机微小差异，在千万人中几乎不可能出现重复的相同组合。</p><p>但即便是这个理论也不能解释一切。同卵双胞胎（identical twin）拥有几乎相同的 DNA，指纹却并非完全一样。这有力地支持了环境噪声的决定性作用。然而指纹又不是完全随机的——你的左手和右手指纹有些主题相似，说明还有遗传因素在引导大致的图案类型。唯一性可能来源于大致方向的遗传加发育中的混沌噪声。</p>`,
      zh: `<h2>众所周知的那个答案</h2><p>指纹增加摩擦力（friction）的说法流传极广。理由看起来完全说得通：当你的手指接触物体表面时，嵴纹和沟槽应该能像轮胎花纹或运动鞋底上的凹槽一样，增加接触面上的机械咬合。这个解释太有说服力了，以至于公众和科学家们几乎从未认真质疑过它。</p><p>它的流行可能部分归因于指纹作为「个体身份标识」的另一个众所周知的特点：人类似乎很难接受指纹没用的说法——它们既然长在那里，一定是为了什么有实际功能的事情，而「增加摩擦」恰好是最自然的猜测。</p><h2>那个打破神话的实验</h2><p>2009年，英国曼彻斯特大学的戴维·沃灵顿（David Warrington）和同事们做了一个看起来非常简单的实验：他们用不同表面纹理的硅胶材料制作人工手指，然后测量它们在光滑玻璃表面上的摩擦力。</p><p>结果与所有人的预期完全相反：有嵴纹的硅胶表面产生的摩擦力小于光滑表面。嵴纹减少了实际接触面积，导致摩擦力下降。用大白话说就是：你的指纹在帮你抓玻璃杯这件事上，起的反而是拖后腿的作用。</p><h2>指纹真正的作用</h2><p>如果指纹不是为了增加摩擦，那它们到底在做什么？答案是：让手指感知微观纹理的能力变得更敏锐。</p><p>当手指在物体表面滑动时，嵴纹图案会把微小的表面不规则转换成特定频率的振动波（vibration）。不同粗细的纹理会产生不同频率的振动——粗糙的表面激发低频振动，细腻的表面激发高频振动。嵴纹起到了一个物理结构的作用，就像一个调谐天线，把外界表面的物理信息编码成振动信号，传递给皮肤深处的机械感受器（mechanoreceptor）。</p><h2>真实的功能</h2><p>在手指皮肤深处，分布着大量的机械感受器，其中最重要的两类是梅克尔细胞（Merkel cell）和帕奇尼小体（Pacinian corpuscle）。梅克尔细胞对静态接触和精细纹理敏感，帕奇尼小体则对振动特别敏感，响应频率正好落在200到300赫兹之间。</p><p>指纹嵴纹的间距经过自然选择的精心调整——大约0.5毫米——恰好能够高效地把手指滑动时产生的50到250赫兹范围内的振动传递给帕奇尼小体。换句话说，指纹的几何尺寸为了感知的精确度而被调到了最佳状态，不是为了抓握的最佳状态。</p><h2>另一个好处</h2><p>指纹还有一个附加的好处在雨天特别能体现出来：嵴纹形成的沟槽网络就像一套微型的排水槽系统，可以把手指和物体表面之间的水膜疏导开，让皮肤直接接触物体表面。这也是为什么湿手指还能在一定程度上抓紧东西——指纹图案实质上是在潮湿条件下维持直接接触的一种机制。</p><p>一些研究者认为，这种「湿抓握」（wet grip）功能可能比触觉增强才是指纹最初被自然选择保留的原始原因——但两者可能从一开始就共同进化了。</p><h2>指纹是一种传感器</h2><p>综合来看，指纹的主要功能与其说是「帮助手抓住东西」，不如说是「让手指成为一个精密的纹理探测器」。你的十根指尖上各有一套生物振动传感器阵列，专门通过物理嵴纹滤波，把接触到的表面微观结构翻译成神经系统能读懂的信号。</p><p>这也解释了为什么灵长类动物（primate）——尤其是生活在树上、需要在复杂表面上用指尖精确判断食物和攀爬支点的物种——普遍都具有类似的指尖嵴纹图案。这不是抓握的需要，而是感知的需要。</p><h2>指纹为什么各不相同</h2><p>指纹的唯一性问题就像抓握解释一样古老，也同样充满争议。最广泛接受的理论是「发育噪声」（developmental noise）：在胚胎发育早期，指尖嵴纹的形成受到多种微小随机因素的干扰——胎儿在子宫中的姿势、羊水的流动、局部血流量差异、皮肤生长速率的细微波动——这些随机微小差异，在千万人中几乎不可能出现重复的相同组合。</p><p>但即便是这个理论也不能解释一切。同卵双胞胎（identical twin）拥有几乎相同的 DNA，指纹却并非完全一样。这有力地支持了环境噪声的决定性作用。然而指纹又不是完全随机的——你的左手和右手指纹有些主题相似，说明还有遗传因素在引导大致的图案类型。唯一性可能来源于大致方向的遗传加发育中的混沌噪声。</p>`
    },
    callouts_zh: [{"body": "一个反直觉的事实：如果你把手指的嵴纹完全磨平（不是指临时磨损，而是嵴纹真的变平了），你抓东西会变得更牢靠。但代价是你的手指会失去大量关于表面质地的精细感知能力——就像摘掉了眼镜，看得更「清楚」了失去了细节。"}],
    experiments_zh: [{"body": "感知对比实验：闭上眼睛，让朋友把不同材质的物品放在你指尖——砂纸（先粗后细几块）、丝绸、棉布、塑料薄片、薄金属片。用手指非常缓慢地滑过每种材料的表面，尽量保持压力和速度均匀。然后试着只用拇指的指腹侧面（嵴纹较稀少的区域）重复这个对比。你会明显注意到，用正常的指纹面触滑时，能分辨出更细微的差别——这就是嵴纹在你毫不知情的情况下一直在做的事。"}],
    hero: `https://science.ocaho.com/_astro/hero.7Q6tJ3kB_ZmvCWk.webp`,
    images: ["https://science.ocaho.com/_astro/ridges.C52LBvly_Z1QGpJv.webp", "https://science.ocaho.com/_astro/galton.BgWKedd6_Q6cvD.webp", "https://science.ocaho.com/_astro/textures.OH5A5W3t_1MLYdI.webp"],
  },
  {
    id: `why-there-are-sixty-minutes-in-an-hour`,
    category: `history`,
    date: `2026-08-01`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["\u516d\u5341\u8fdb\u5236", "\u65f6\u95f4\u8ba1\u91cf", "\u6570\u5b66\u53f2"], zh: ["\u516d\u5341\u8fdb\u5236", "\u65f6\u95f4\u8ba1\u91cf", "\u6570\u5b66\u53f2"] },
    title: {
      en: `为什么一小时等于60分钟？`,
      zh: `为什么一小时等于60分钟？`
    },
    desc: {
      en: `我们数几乎所有东西都用十进制（decimal system）。唯独时间的计数顽固地守着另一套规矩。这个规矩源自五千年前那群没有简便方法书写分数的人们做出的一个选择——而它竟然延续至今，击败了所有试图取代它的尝试。`,
      zh: `我们数几乎所有东西都用十进制（decimal system）。唯独时间的计数顽固地守着另一套规矩。这个规矩源自五千年前那群没有简便方法书写分数的人们做出的一个选择——而它竟然延续至今，击败了所有试图取代它的尝试。`
    },
    content: {
      en: `<h2>苏美尔人的选择</h2><p>讲故事要从公元前3000年左右的美索不达米亚南部说起。苏美尔文明是人类最早的书面文明之一，它的天文学家们在仰望星空时遇到了一个实际问题：他们需要用一种记录数目的方式来表达角度、时间和天文周期。他们选取的基数是60——这个被称为六十进制（sexagesimal）或六十进位制的系统，成了人类历史上最具韧性的计量遗产之一。</p><p>苏美尔人为什么选60这个数字而不是别的？最合理的答案和数学本身有关：60是一个高度合成数（highly composite number），它有非常多的小因数——可以被1、2、3、4、5、6、10、12、15、20、30和60整除。这意味着如果你要把一块圆饼或一段时间平均分成几份，用60做进位基础可以方便地分成很多等份而不出现分数。对一个经常需要把一张天球图划分成小块、一个农夫需要把土地面积零细分配的社会来说，这个特性几乎是不可或缺的。</p><h2>60的特殊之处</h2><p>60的因数个数为12个，比任何比它小的数都多。这是高度合成数的定义所在。用通俗的话说，选60作为基数意味着你几乎可以得到任何想要的切分方式，而且分完之后没有残余的零头。</p><p>举例来说：一天想要分成白天和黑夜两个12等份、白天再进一步四等分成一小时单位——用十二进制也能应付。但如果你想同时允许二等分、三等分、四等分、五等分、六等分各种情形，60就是能满足所有需求的最小数字。它在整除的灵活性上拥有碾压性的优势。</p><h2>巴比伦人的承接</h2><p>苏美尔人衰落后，继承他们天文遗产的是巴比伦文明。巴比伦人在天文观测和数学计算中狂热地发展了六十进制系统——我们在今天的角度测量（圆周360度、一度60分、一分60秒）里仍然能看到巴比伦遗产的痕迹。</p><p>巴比伦天文学家把圆分成360度——这个数字虽然看起来和60不同，但你可以理解为巴比伦人喜欢圆的周长用60×6=360来表达（因为一年大约360天）。这个划分方式后来被希腊天文学家喜帕恰斯和托勒密接过，写进了他们的天文学典籍，随后通过伊斯兰黄金时期的学术传承传入中世纪的欧洲。我们在今天仍然在用这套体系来标注月球和行星的位置，测量地球上的经度和纬度。</p><h2>埃及人与一天24小时</h2><p>为什么一天有24小时，而不是36或100？这个设定来自古埃及。埃及人使用日晷（sundiel）来计时，把从日出到日落的白天分成10个等份（这是可以理解的十进制传统），然后在黎明和黄昏各加了1个小时作为过渡时段，总共白天12个小时。对夜晚他们做了对称的处理——也分成12个小时，用水钟（water clepsydra）计量。这样，完整的24小时制就建立起来了。</p><p>12也是一个因数比较多的数字——可以被2、3、4、6整除。这意味着古代商人可以方便地把一昼夜分成四分之一、六分之一、八分之一等实用的份额。虽然24这个数字本身不像60那么有数学美感，但它配合上60进制的小时往下分，构成的是一套可以灵活伸缩的计时系统。</p><h2>为什么它存活了下来</h2><p>一个四千多年前的数学选择能够存活到今天，原因比表面看起来更复杂。在技术层面上，全世界所有时钟、手表、计时软件、天文导航系统、卫星定位系统都是按照60进制运转的——改掉它意味着要重新设计每一个计时设备、每一段代码、每一份标准协议。这比更换一套度量衡要困难得多，因为时间计量深深嵌入了现代基础设施的每一个层次。</p><p>在文化层面上，60进制和12进制早已融入了我们的日常语言和文化习惯里——「打」（dozen）是12个、「罗」（gross）是144个、角币分为角和分。即使法国人在大革命中最激进的时刻都没能把它完全根除。这种深入骨髓的存在使得任何对时间计数的修改变成了一项几乎不可能克服的工程—文化双重障碍。</p><h2>失败的公制时间运动</h2><p>历史上真的有人试过把时间改成十进制。最著名的一次尝试发生在法国大革命（1789年至1899年）期间。革命者们认为，既然公制长度、体积和重量都已经全面改成了十进制，那么时间也应该跟着改。</p><p>于是从1793年11月开始，法国正式推行「革命历法」（Revolutionary Calendar）——每天只有10个小时，每小时100分钟，每分钟100秒。纯从数学上说，这套系统简洁得多：新的「秒」只有现在秒的0.864倍长，新的「分钟」相当于现在的1.44分钟，新的「小时」相当于现在的2.4小时。</p><p>然而系统撑了不到三年就废除了。原因很简单：上到天文学家下到面包师傅，没有人愿意重新学习时间、重新制造所有计时设备。在巴黎造厂都赶不及把新时钟运到全国。到了1805年，拿破仑正式废除了革命历法，恢复旧制。这次尝试成了一个被时间本身淘汰的改革记录。</p><h2>我们为什么会永远被它绑住</h2><p>网络效应（network effect）可能是最终解释：任何单一国家或机构独自改变时间计量标准都没有意义，因为到了国际协作时就必须换算。既然所有人都在用，就没有人有动机先退出这套系统——这是最经典的集体协调困境。</p><p>未来的太空殖民可能有一天会催生新的时间计量系统。如果火星殖民地确定使用协调火星时（Mars Coordinated Time，略作MTC），那些移民者中的某些人或许可以用小数来划分火星的一天（或者说一个太阳日，sol）。但即便如此，他们依然需要和地球保持某种换算接口——而那个接口仍然是以60进制运转的。在可预见的将来，一小时等于60分钟这个事实，可能会比人类走出地球的时间更长。</p>`,
      zh: `<h2>苏美尔人的选择</h2><p>讲故事要从公元前3000年左右的美索不达米亚南部说起。苏美尔文明是人类最早的书面文明之一，它的天文学家们在仰望星空时遇到了一个实际问题：他们需要用一种记录数目的方式来表达角度、时间和天文周期。他们选取的基数是60——这个被称为六十进制（sexagesimal）或六十进位制的系统，成了人类历史上最具韧性的计量遗产之一。</p><p>苏美尔人为什么选60这个数字而不是别的？最合理的答案和数学本身有关：60是一个高度合成数（highly composite number），它有非常多的小因数——可以被1、2、3、4、5、6、10、12、15、20、30和60整除。这意味着如果你要把一块圆饼或一段时间平均分成几份，用60做进位基础可以方便地分成很多等份而不出现分数。对一个经常需要把一张天球图划分成小块、一个农夫需要把土地面积零细分配的社会来说，这个特性几乎是不可或缺的。</p><h2>60的特殊之处</h2><p>60的因数个数为12个，比任何比它小的数都多。这是高度合成数的定义所在。用通俗的话说，选60作为基数意味着你几乎可以得到任何想要的切分方式，而且分完之后没有残余的零头。</p><p>举例来说：一天想要分成白天和黑夜两个12等份、白天再进一步四等分成一小时单位——用十二进制也能应付。但如果你想同时允许二等分、三等分、四等分、五等分、六等分各种情形，60就是能满足所有需求的最小数字。它在整除的灵活性上拥有碾压性的优势。</p><h2>巴比伦人的承接</h2><p>苏美尔人衰落后，继承他们天文遗产的是巴比伦文明。巴比伦人在天文观测和数学计算中狂热地发展了六十进制系统——我们在今天的角度测量（圆周360度、一度60分、一分60秒）里仍然能看到巴比伦遗产的痕迹。</p><p>巴比伦天文学家把圆分成360度——这个数字虽然看起来和60不同，但你可以理解为巴比伦人喜欢圆的周长用60×6=360来表达（因为一年大约360天）。这个划分方式后来被希腊天文学家喜帕恰斯和托勒密接过，写进了他们的天文学典籍，随后通过伊斯兰黄金时期的学术传承传入中世纪的欧洲。我们在今天仍然在用这套体系来标注月球和行星的位置，测量地球上的经度和纬度。</p><h2>埃及人与一天24小时</h2><p>为什么一天有24小时，而不是36或100？这个设定来自古埃及。埃及人使用日晷（sundiel）来计时，把从日出到日落的白天分成10个等份（这是可以理解的十进制传统），然后在黎明和黄昏各加了1个小时作为过渡时段，总共白天12个小时。对夜晚他们做了对称的处理——也分成12个小时，用水钟（water clepsydra）计量。这样，完整的24小时制就建立起来了。</p><p>12也是一个因数比较多的数字——可以被2、3、4、6整除。这意味着古代商人可以方便地把一昼夜分成四分之一、六分之一、八分之一等实用的份额。虽然24这个数字本身不像60那么有数学美感，但它配合上60进制的小时往下分，构成的是一套可以灵活伸缩的计时系统。</p><h2>为什么它存活了下来</h2><p>一个四千多年前的数学选择能够存活到今天，原因比表面看起来更复杂。在技术层面上，全世界所有时钟、手表、计时软件、天文导航系统、卫星定位系统都是按照60进制运转的——改掉它意味着要重新设计每一个计时设备、每一段代码、每一份标准协议。这比更换一套度量衡要困难得多，因为时间计量深深嵌入了现代基础设施的每一个层次。</p><p>在文化层面上，60进制和12进制早已融入了我们的日常语言和文化习惯里——「打」（dozen）是12个、「罗」（gross）是144个、角币分为角和分。即使法国人在大革命中最激进的时刻都没能把它完全根除。这种深入骨髓的存在使得任何对时间计数的修改变成了一项几乎不可能克服的工程—文化双重障碍。</p><h2>失败的公制时间运动</h2><p>历史上真的有人试过把时间改成十进制。最著名的一次尝试发生在法国大革命（1789年至1899年）期间。革命者们认为，既然公制长度、体积和重量都已经全面改成了十进制，那么时间也应该跟着改。</p><p>于是从1793年11月开始，法国正式推行「革命历法」（Revolutionary Calendar）——每天只有10个小时，每小时100分钟，每分钟100秒。纯从数学上说，这套系统简洁得多：新的「秒」只有现在秒的0.864倍长，新的「分钟」相当于现在的1.44分钟，新的「小时」相当于现在的2.4小时。</p><p>然而系统撑了不到三年就废除了。原因很简单：上到天文学家下到面包师傅，没有人愿意重新学习时间、重新制造所有计时设备。在巴黎造厂都赶不及把新时钟运到全国。到了1805年，拿破仑正式废除了革命历法，恢复旧制。这次尝试成了一个被时间本身淘汰的改革记录。</p><h2>我们为什么会永远被它绑住</h2><p>网络效应（network effect）可能是最终解释：任何单一国家或机构独自改变时间计量标准都没有意义，因为到了国际协作时就必须换算。既然所有人都在用，就没有人有动机先退出这套系统——这是最经典的集体协调困境。</p><p>未来的太空殖民可能有一天会催生新的时间计量系统。如果火星殖民地确定使用协调火星时（Mars Coordinated Time，略作MTC），那些移民者中的某些人或许可以用小数来划分火星的一天（或者说一个太阳日，sol）。但即便如此，他们依然需要和地球保持某种换算接口——而那个接口仍然是以60进制运转的。在可预见的将来，一小时等于60分钟这个事实，可能会比人类走出地球的时间更长。</p>`
    },
    callouts_zh: [{"body": "一个有趣的冷知识：阿拉伯数字「60」读作「sixty」，它的词源来自古英语「six tig」，意思是「六个十」。也就是说，英语的「六十」本身就坦白了它的来源——是10和6的乘法组合。而拉丁语中的「sexagesim」（第六十）则直接指向了这六十进制的古老根脉。"}],
    experiments_zh: [{"body": "用手指做60进制计数法：古巴比伦人的记数法基于60的一种方法是用拇指点触同一只手的其余4根手指的三个指节——每根手指有3个指节，4根手指一共12个指节。当一只手全部点完（数到12）后，伸出一只另一只手的一根手指作为「已经点完一轮」的标记。5根全部用完，也就是5×12=60。你可以在纸上画出你的双手，试着用这个方法数到60——体会一下古人如何在没有纸笔的情况下用身体完成60进制计算。"}],
    hero: `https://science.ocaho.com/_astro/hero.Dj3bjXsQ_Z1NIWhl.webp`,
    images: ["https://science.ocaho.com/_astro/scribe.BydA_zs-_Z27fzVq.webp", "https://science.ocaho.com/_astro/decimal.CwJxLB_t_Z1RXorr.webp", "https://science.ocaho.com/_astro/divisors.Bc7BFUr5_m5Fym.webp"],
  },
  {
    id: `cpr-chest-compressions`,
    category: `history`,
    date: `2026-08-10`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Cpr Chest Compressions?`,
      zh: `（翻译中）Cpr Chest Compressions？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.CpXDU_YW_ZPcrIU.webp`,
    images: ["https://science.ocaho.com/_astro/training.B1_h2fsy_ZAAAQ7.webp", "https://science.ocaho.com/_astro/lab.Cl5xUiNY_Z17PbIr.webp", "https://science.ocaho.com/_astro/bottle.CdD4rE3i_Z2lS8ka.webp"],
  },
  {
    id: `hear-around-a-corner`,
    category: `history`,
    date: `2026-08-10`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Hear Around a Corner?`,
      zh: `（翻译中）Hear Around a Corner？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.CJQPnwF4_qKrti.webp`,
    images: ["https://science.ocaho.com/_astro/hallway.BJO4lQyX_204KsC.webp", "https://science.ocaho.com/_astro/arago.m_NDR0E1_1gO4Oy.webp", "https://science.ocaho.com/_astro/tray.CASaHCJ-_ZD5auP.webp"],
  },
  {
    id: `how-a-chip-adds-without-counting`,
    category: `technology`,
    date: `2026-08-10`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `How a Chip Adds Without Counting?`,
      zh: `（翻译中）How a Chip Adds Without Counting？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.CBRTVtjn_Me6d3.webp`,
    images: ["https://science.ocaho.com/_astro/relays.DbxjE-Z9_2bKPBJ.webp", "https://science.ocaho.com/_astro/eniac.DIpVz5KD_1Q599Q.webp", "https://science.ocaho.com/_astro/squares.az5dUvxv_Z24wPTc.webp"],
  },
  {
    id: `how-a-doctor-found-an-invisible-killer`,
    category: `history`,
    date: `2026-08-10`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `How a Doctor Found an Invisible Killer?`,
      zh: `（翻译中）How a Doctor Found an Invisible Killer？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.DG19PA5u_Z1qaRo3.webp`,
    images: ["https://science.ocaho.com/_astro/corridor.2TWQSKQL_Z1Pu2Ht.webp", "https://science.ocaho.com/_astro/lecture.BfUZugBM_Z1LCKE7.webp", "https://science.ocaho.com/_astro/bread.wUaIW5Rn_Z1pccCH.webp"],
  },
  {
    id: `how-a-touchscreen-knows-your-finger`,
    category: `biology`,
    date: `2026-08-10`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `How a Touchscreen Knows Your Finger?`,
      zh: `（翻译中）How a Touchscreen Knows Your Finger？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.CFLe3RMA_1xUrGN.webp`,
    images: ["https://science.ocaho.com/_astro/grid.DDbm1bav_Z1GO6iF.webp", "https://science.ocaho.com/_astro/control.CNcNYXoE_Z2qf2jR.webp", "https://science.ocaho.com/_astro/bag.Cr7rWBk9_ZfghtF.webp"],
  },
  {
    id: `how-a-young-sunflower-follows-the-sun`,
    category: `biology`,
    date: `2026-08-10`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `How a Young Sunflower Follows the Sun?`,
      zh: `（翻译中）How a Young Sunflower Follows the Sun？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.D-Ka-UG2_502Nf.webp`,
    images: ["https://science.ocaho.com/_astro/dots.CwdJ4Ju6_Z21qcje.webp", "https://science.ocaho.com/_astro/cupboard.CDy3X2W6_Z1hdGfv.webp", "https://science.ocaho.com/_astro/bee.BbqQuzSr_Z2lYiUc.webp"],
  },
  {
    id: `how-does-a-tree-lift-water`,
    category: `history`,
    date: `2026-08-10`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `How Does a Tree Lift Water?`,
      zh: `（翻译中）How Does a Tree Lift Water？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.Br3jlnGd_Z1PSdNh.webp`,
    images: ["https://science.ocaho.com/_astro/canopy.DRehefR3_2kTPtN.webp", "https://science.ocaho.com/_astro/poison.Ba8Kdeze_1I8nFC.webp", "https://science.ocaho.com/_astro/bottle.C3RzBLN8_298Qlr.webp"],
  },
  {
    id: `how-sunscreen-stops-sunburn`,
    category: `astronomy`,
    date: `2026-08-10`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `How Sunscreen Stops Sunburn?`,
      zh: `（翻译中）How Sunscreen Stops Sunburn？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.B42ITUJ__2adMHE.webp`,
    images: ["https://science.ocaho.com/_astro/subject.z_MJkR1L_fLxWQ.webp", "https://science.ocaho.com/_astro/mechanism.D8v8i0ah_2k12by.webp", "https://science.ocaho.com/_astro/history.BT1CXpu9_wzuEw.webp"],
  },
  {
    id: `how-we-know-what-stars-are-made-of`,
    category: `astronomy`,
    date: `2026-08-10`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `How We Know What Stars are Made of?`,
      zh: `（翻译中）How We Know What Stars are Made of？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.BuUjyN5X_Z1cnkot.webp`,
    images: ["https://science.ocaho.com/_astro/veil.HJaNmS9R_Z2488A1.webp", "https://science.ocaho.com/_astro/payne.C9Q26EUY_ZswNtc.webp", "https://science.ocaho.com/_astro/cd.C1Gia4VZ_1728K3.webp"],
  },
  {
    id: `how-your-phone-knows-where-it-is`,
    category: `technology`,
    date: `2026-08-10`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `How Your Phone Knows Where It is?`,
      zh: `（翻译中）How Your Phone Knows Where It is？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.DRmBN4AR_1sxIwT.webp`,
    images: ["https://science.ocaho.com/_astro/bubbles.DddeYLe__m9SVs.webp", "https://science.ocaho.com/_astro/lab.hoQ41o93_rgUDK.webp", "https://science.ocaho.com/_astro/compass.B4D4E9BE_2fmyYR.webp"],
  },
  {
    id: `noise-canceling-headphones`,
    category: `technology`,
    date: `2026-08-09`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Noise Canceling Headphones?`,
      zh: `（翻译中）Noise Canceling Headphones？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.COi62MQb_Z21KjMK.webp`,
    images: ["https://science.ocaho.com/_astro/cabin.BLFLuhJ8_Z11fQ82.webp", "https://science.ocaho.com/_astro/lueg.D2Vy2LWr_Z242UWo.webp", "https://science.ocaho.com/_astro/earcup.-_RRneqa_lbeBV.webp"],
  },
  {
    id: `why-a-bicycle-stays-up`,
    category: `physics`,
    date: `2026-08-09`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why a Bicycle Stays Up?`,
      zh: `（翻译中）Why a Bicycle Stays Up？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.TqTZNn14_Z1guKmI.webp`,
    images: ["https://science.ocaho.com/_astro/riderless.D7DnLGwu_Zo8VUN.webp", "https://science.ocaho.com/_astro/urb.DDszNl8T_Z27opXy.webp", "https://science.ocaho.com/_astro/saddle.BS_J6CQL_3w91X.webp"],
  },
  {
    id: `why-a-bruise-turns-green-then-yellow`,
    category: `history`,
    date: `2026-08-09`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why a Bruise Turns Green Then Yellow?`,
      zh: `（翻译中）Why a Bruise Turns Green Then Yellow？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.uq_s624e_Z1pP9ok.webp`,
    images: ["https://science.ocaho.com/_astro/mechanism.C3x27NAv_ZMvR2G.webp", "https://science.ocaho.com/_astro/history.CbafaA2h_1QiGHT.webp", "https://science.ocaho.com/_astro/subject.YUm7cN2S_2ufrnq.webp"],
  },
  {
    id: `why-a-cake-needs-baking-powder`,
    category: `history`,
    date: `2026-08-09`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why a Cake Needs Baking Powder?`,
      zh: `（翻译中）Why a Cake Needs Baking Powder？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.BbyyXZpC_1KkOFM.webp`,
    images: ["https://science.ocaho.com/_astro/batter.C4mhad8m_1HHKuS.webp", "https://science.ocaho.com/_astro/fizz.BKuVsydJ_XqOad.webp", "https://science.ocaho.com/_astro/horsford.CNuRvP9H_ZU1wmy.webp"],
  },
  {
    id: `why-a-cut-apple-turns-brown`,
    category: `history`,
    date: `2026-08-09`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why a Cut Apple Turns Brown?`,
      zh: `（翻译中）Why a Cut Apple Turns Brown？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.N_nFTKGf_1RuVVK.webp`,
    images: ["https://science.ocaho.com/_astro/mechanism.K2wq14sX_MDGM.webp", "https://science.ocaho.com/_astro/history.CoG-UYn5_wOFxw.webp", "https://science.ocaho.com/_astro/slices.DkkmSrTR_2iN1sS.webp"],
  },
  {
    id: `why-a-desert-gets-cold-at-night`,
    category: `history`,
    date: `2026-08-09`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why a Desert Gets Cold at Night?`,
      zh: `（翻译中）Why a Desert Gets Cold at Night？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.UI2POuyR_ZoLKCn.webp`,
    images: ["https://science.ocaho.com/_astro/night.CgLFV2OY_ZuXIgO.webp", "https://science.ocaho.com/_astro/wells.DsRG-B_v_Zghg9M.webp", "https://science.ocaho.com/_astro/frost.Jf981uxH_sKFiV.webp"],
  },
  {
    id: `why-does-ice-float`,
    category: `physics`,
    date: `2026-08-09`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Does Ice Float?`,
      zh: `（翻译中）Why Does Ice Float？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.BY3oz4xC_Z1TOGTa.webp`,
    images: ["https://science.ocaho.com/_astro/frost.BN7F4YqP_Z2e03zk.webp", "https://science.ocaho.com/_astro/waterline.DhSk7ndz_1mCvEL.webp", "https://science.ocaho.com/_astro/kepler.DxKoKvjK_ZnMggp.webp"],
  },
  {
    id: `why-doesnt-a-spinning-top-fall-over`,
    category: `physics`,
    date: `2026-08-09`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Doesnt a Spinning Top Fall Over?`,
      zh: `（翻译中）Why Doesnt a Spinning Top Fall Over？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.CqHRb1Dj_i1gmp.webp`,
    images: ["https://science.ocaho.com/_astro/wheel.Bf_-YA0b_26b44x.webp", "https://science.ocaho.com/_astro/froment.DgciFbJq_1GH57g.webp", "https://science.ocaho.com/_astro/pencil.Bmim-XdC_EsDtd.webp"],
  },
  {
    id: `why-doesnt-your-stomach-digest-itself`,
    category: `history`,
    date: `2026-08-09`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Doesnt Your Stomach Digest Itself?`,
      zh: `（翻译中）Why Doesnt Your Stomach Digest Itself？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.v0uPp1HU_2ovoOp.webp`,
    images: ["https://science.ocaho.com/_astro/mechanism.LiFbzzI__Z1CFrB5.webp", "https://science.ocaho.com/_astro/history.vE4H691r_1cdkcQ.webp", "https://science.ocaho.com/_astro/subject.BHtciuUB_Z2q9K4y.webp"],
  },
  {
    id: `why-does-popcorn-pop`,
    category: `chemistry`,
    date: `2026-08-09`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Does Popcorn Pop?`,
      zh: `（翻译中）Why Does Popcorn Pop？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.BWOoyAZ8_1dcYrv.webp`,
    images: ["https://science.ocaho.com/_astro/kernels.Bndi2Jqp_Z24chwu.webp", "https://science.ocaho.com/_astro/pan.dFH--fgk_Z250LqS.webp", "https://science.ocaho.com/_astro/breeders.2a7ap0BX_Z22Y1YL.webp"],
  },
  {
    id: `why-do-sunglasses-turn-a-screen-black`,
    category: `physics`,
    date: `2026-08-08`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Do Sunglasses Turn a Screen Black?`,
      zh: `（翻译中）Why Do Sunglasses Turn a Screen Black？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.DSYb3usL_Z2edc29.webp`,
    images: ["https://science.ocaho.com/_astro/stack.Bns8nN3j_yhcci.webp", "https://science.ocaho.com/_astro/lehmann.Jr2tnPGx_qgwab.webp", "https://science.ocaho.com/_astro/tape.CsMDTRoa_Zs8U93.webp"],
  },
  {
    id: `why-fingers-wrinkle-in-the-bath`,
    category: `biology`,
    date: `2026-08-08`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Fingers Wrinkle in the Bath?`,
      zh: `（翻译中）Why Fingers Wrinkle in the Bath？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.bLqQtjP7_2jBuzJ.webp`,
    images: ["https://science.ocaho.com/_astro/mechanism.DBsc7AOI_2rDlPs.webp", "https://science.ocaho.com/_astro/history.CtiCXt4c_Z1BnbyL.webp", "https://science.ocaho.com/_astro/subject.BK7gu-Zc_Z1QFIB2.webp"],
  },
  {
    id: `why-four-colors-are-enough-for-any-map`,
    category: `mathematics`,
    date: `2026-08-08`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Four Colors are Enough For Any Map?`,
      zh: `（翻译中）Why Four Colors are Enough For Any Map？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.BuE_U649_Z1Yq9tX.webp`,
    images: ["https://science.ocaho.com/_astro/pencils.BCjL8eF5_ZJhwLX.webp", "https://science.ocaho.com/_astro/illinois.C5FP_yNF_Z1WfKpJ.webp", "https://science.ocaho.com/_astro/squiggle.bTA2gjtq_Z1WhK4N.webp"],
  },
  {
    id: `why-glue-sticks`,
    category: `chemistry`,
    date: `2026-08-08`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Glue Sticks?`,
      zh: `（翻译中）Why Glue Sticks？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.n2ymw1Kj_Z103co6.webp`,
    images: ["https://science.ocaho.com/_astro/wetting.CfMmv_Qo_Z2atWLb.webp", "https://science.ocaho.com/_astro/coover.kuEY71Qk_Z24kmyv.webp", "https://science.ocaho.com/_astro/weights.BoabYyk0_Zhxam1.webp"],
  },
  {
    id: `why-headphones-tangle-in-your-pocket`,
    category: `technology`,
    date: `2026-08-08`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Headphones Tangle in Your Pocket?`,
      zh: `（翻译中）Why Headphones Tangle in Your Pocket？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.DmAycAey_Z1bdz9v.webp`,
    images: ["https://science.ocaho.com/_astro/pocket.CFJ-ya7a_1LJ7Bq.webp", "https://science.ocaho.com/_astro/tumbler.BmHX0swp_Z1Lz9nI.webp", "https://science.ocaho.com/_astro/box.DSsNCB_Y_2kqTw2.webp"],
  },
  {
    id: `why-helium-makes-your-voice-squeaky`,
    category: `physics`,
    date: `2026-08-08`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Helium Makes Your Voice Squeaky?`,
      zh: `（翻译中）Why Helium Makes Your Voice Squeaky？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.BYHL5808_gDuLN.webp`,
    images: ["https://science.ocaho.com/_astro/bottles.Ct2JFPxf_kINBb.webp", "https://science.ocaho.com/_astro/kempelen.BY1HXXhm_1CReVY.webp", "https://science.ocaho.com/_astro/windowsill.Blo_MKV3_Z1usL0U.webp"],
  },
  {
    id: `why-honeycomb-cells-are-hexagons`,
    category: `history`,
    date: `2026-08-08`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Honeycomb Cells are Hexagons?`,
      zh: `（翻译中）Why Honeycomb Cells are Hexagons？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.D0S7Aw7p_Fr99m.webp`,
    images: ["https://science.ocaho.com/_astro/building.UYaOYubL_MKfym.webp", "https://science.ocaho.com/_astro/darwin.CwZNfjHl_2mPmlO.webp", "https://science.ocaho.com/_astro/bubbles.P3vLzY10_Z1LARlx.webp"],
  },
  {
    id: `why-ice-is-slippery`,
    category: `physics`,
    date: `2026-08-08`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Ice is Slippery?`,
      zh: `（翻译中）Why Ice is Slippery？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.ByJdob22_1OuElF.webp`,
    images: ["https://science.ocaho.com/_astro/rink.CLpReSLh_TFkHN.webp", "https://science.ocaho.com/_astro/faraday.DhttLqm3_Z28cbjk.webp", "https://science.ocaho.com/_astro/slide.DdiNwdVG_1PNaqS.webp"],
  },
  {
    id: `why-is-the-sea-salty`,
    category: `chemistry`,
    date: `2026-08-08`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why is the Sea Salty?`,
      zh: `（翻译中）Why is the Sea Salty？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.CVBw6u4f_1va400.webp`,
    images: ["https://science.ocaho.com/_astro/estuary.CuZMEtia_Z1QIpCK.webp", "https://science.ocaho.com/_astro/joly.BaXrrTnB_7MKiB.webp", "https://science.ocaho.com/_astro/core.YOUoZTfp_2cQuu2.webp"],
  },
  {
    id: `why-leaves-turn-red`,
    category: `history`,
    date: `2026-08-08`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Leaves Turn Red?`,
      zh: `（翻译中）Why Leaves Turn Red？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.C1PNdILU_ZDvzXP.webp`,
    images: ["https://science.ocaho.com/_astro/mechanism.C0iU0J-3_1LCJmg.webp", "https://science.ocaho.com/_astro/history.ZrpYfQRW_ZLGtq4.webp", "https://science.ocaho.com/_astro/subject.CPy2qJDF_Z2dqvtf.webp"],
  },
  {
    id: `why-lightbulbs-blow-at-the-switch`,
    category: `history`,
    date: `2026-08-07`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Lightbulbs Blow at the Switch?`,
      zh: `（翻译中）Why Lightbulbs Blow at the Switch？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.COCWxNLD_Yudjf.webp`,
    images: ["https://science.ocaho.com/_astro/coil.DFH0fmat_Z1aUm92.webp", "https://science.ocaho.com/_astro/workshop.BNk_EPLO_1JAnYN.webp", "https://science.ocaho.com/_astro/broken.Bnxlgh1O_XFwAX.webp"],
  },
  {
    id: `why-light-cannot-climb-out-of-a-black-hole`,
    category: `history`,
    date: `2026-08-07`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Light Cannot Climb Out of a Black Hole?`,
      zh: `（翻译中）Why Light Cannot Climb Out of a Black Hole？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.Ciq75Dmw_zBnrs.webp`,
    images: ["https://science.ocaho.com/_astro/michell.DomENQZh_2nvKf.webp", "https://science.ocaho.com/_astro/flow.jEqAObLz_Z1M25er.webp", "https://science.ocaho.com/_astro/sink.BgZQLx7R_Z1DECNc.webp"],
  },
  {
    id: `why-metal-feels-colder-than-wood`,
    category: `history`,
    date: `2026-08-07`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Metal Feels Colder Than Wood?`,
      zh: `（翻译中）Why Metal Feels Colder Than Wood？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.Fv-fCQJH_ZRIFxX.webp`,
    images: ["https://science.ocaho.com/_astro/bench.C784bx7g_P32cj.webp", "https://science.ocaho.com/_astro/mirrors.C8sgjAC3_ZOVMWG.webp", "https://science.ocaho.com/_astro/icerace.CsZObGSx_Z10ABgY.webp"],
  },
  {
    id: `why-no-shuffled-deck-comes-up-twice`,
    category: `physics`,
    date: `2026-08-07`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why No Shuffled Deck Comes Up Twice?`,
      zh: `（翻译中）Why No Shuffled Deck Comes Up Twice？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.CnyxlI8Q_24NFBm.webp`,
    images: ["https://science.ocaho.com/_astro/dealing.BHIFgvLH_2e6uOb.webp", "https://science.ocaho.com/_astro/vernon.6-K-fFP0_2qGk5n.webp", "https://science.ocaho.com/_astro/riffle.ffpq45Lb_ZLNElO.webp"],
  },
  {
    id: `why-onions-make-you-cry`,
    category: `history`,
    date: `2026-08-07`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Onions Make You Cry?`,
      zh: `（翻译中）Why Onions Make You Cry？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.GCu2z2Rl_vt8wo.webp`,
    images: ["https://science.ocaho.com/_astro/mechanism.DTy05D4k_toEkQ.webp", "https://science.ocaho.com/_astro/history.REam8PWi_Z1sq69K.webp", "https://science.ocaho.com/_astro/subject.BsuRC-bw_Z1JAy0g.webp"],
  },
  {
    id: `why-paper-wont-fold-past-seven`,
    category: `history`,
    date: `2026-08-07`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Paper Wont Fold Past Seven?`,
      zh: `（翻译中）Why Paper Wont Fold Past Seven？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.CpfHNsCg_2cTTeP.webp`,
    images: ["https://science.ocaho.com/_astro/bend.D_XVRlRr_Z1LSV7z.webp", "https://science.ocaho.com/_astro/gallivan.DvEiZZl0_Z1tzOvD.webp", "https://science.ocaho.com/_astro/hallway.BedNyfDy_24s9F.webp"],
  },
  {
    id: `why-rust-makes-iron-swell`,
    category: `history`,
    date: `2026-08-07`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Rust Makes Iron Swell?`,
      zh: `（翻译中）Why Rust Makes Iron Swell？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.CnpA56jS_Z1njo7B.webp`,
    images: ["https://science.ocaho.com/_astro/mechanism.CsTvL4kt_acxk.webp", "https://science.ocaho.com/_astro/history.LjuDgvSj_13CoCu.webp", "https://science.ocaho.com/_astro/subject.BXTXm9kv_18GmQb.webp"],
  },
  {
    id: `why-sailors-old-wounds-opened`,
    category: `history`,
    date: `2026-08-07`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Sailors Old Wounds Opened?`,
      zh: `（翻译中）Why Sailors Old Wounds Opened？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.BDmzudRn_2gDGbH.webp`,
    images: ["https://science.ocaho.com/_astro/mechanism.DCqkzvZe_Z8lzoO.webp", "https://science.ocaho.com/_astro/history.B6x67XfN_Z1ziDeD.webp", "https://science.ocaho.com/_astro/subject.02TNu4z6_Z1viyUW.webp"],
  },
  {
    id: `why-salt-melts-ice`,
    category: `physics`,
    date: `2026-08-07`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Salt Melts Ice?`,
      zh: `（翻译中）Why Salt Melts Ice？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.3u1J561q_Z1E8FnE.webp`,
    images: ["https://science.ocaho.com/_astro/step.CfuvSUON_Z1Gtyx9.webp", "https://science.ocaho.com/_astro/churn.CaLunv-__1jx6Mh.webp", "https://science.ocaho.com/_astro/bowls.BkdLoZet_Z1nnRwt.webp"],
  },
  {
    id: `why-snowflakes-have-six-sides`,
    category: `history`,
    date: `2026-08-07`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Snowflakes Have Six Sides?`,
      zh: `（翻译中）Why Snowflakes Have Six Sides？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.e3cSajgA_2duqta.webp`,
    images: ["https://science.ocaho.com/_astro/growing.DUejSbFB_ZqFvno.webp", "https://science.ocaho.com/_astro/nakaya.DFeb67Cl_1MXboq.webp", "https://science.ocaho.com/_astro/frost.CcedSWQd_Z1gSo3D.webp"],
  },
  {
    id: `why-soap-gets-grease-off`,
    category: `chemistry`,
    date: `2026-08-06`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Soap Gets Grease Off?`,
      zh: `（翻译中）Why Soap Gets Grease Off？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.DgWV1Uh5_Z1iP6XB.webp`,
    images: ["https://science.ocaho.com/_astro/mechanism.COXZnljw_Z2k1Orz.webp", "https://science.ocaho.com/_astro/history.D7qXoCqc_Z3kpSl.webp", "https://science.ocaho.com/_astro/subject.D9SkE0Ro_2oJMvO.webp"],
  },
  {
    id: `why-spinning-makes-you-dizzy`,
    category: `physics`,
    date: `2026-08-06`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Spinning Makes You Dizzy?`,
      zh: `（翻译中）Why Spinning Makes You Dizzy？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.CDbvfIVt_1R70qK.webp`,
    images: ["https://science.ocaho.com/_astro/playground.D9ScOZPN_Z2nQY0V.webp", "https://science.ocaho.com/_astro/barany.B0kjdlDe_TY7nD.webp", "https://science.ocaho.com/_astro/chair.DHQZxRX4_ZFybU7.webp"],
  },
  {
    id: `why-the-back-of-the-fridge-is-warm`,
    category: `history`,
    date: `2026-08-06`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why the Back of the Fridge is Warm?`,
      zh: `（翻译中）Why the Back of the Fridge is Warm？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.DFBii16V_2kWmcE.webp`,
    images: ["https://science.ocaho.com/_astro/cutaway.D0kBlz5p_2gH121.webp", "https://science.ocaho.com/_astro/coils.CiI34mT6_1Pk4TD.webp", "https://science.ocaho.com/_astro/gorrie.q2e9l99n_1O4yHW.webp"],
  },
  {
    id: `why-the-earliest-sunset-is-not-the-shortest-day`,
    category: `physics`,
    date: `2026-08-06`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why the Earliest Sunset is not the Shortest Day?`,
      zh: `（翻译中）Why the Earliest Sunset is not the Shortest Day？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.C60crdpL_1mfrlR.webp`,
    images: ["https://science.ocaho.com/_astro/dusk.BV8HmJNS_ZfISkv.webp", "https://science.ocaho.com/_astro/greenwich.BS81m-zS_Z1DVHG2.webp", "https://science.ocaho.com/_astro/table.5MKHNKSm_1RC2xs.webp"],
  },
  {
    id: `why-the-moon-looks-bigger-near-the-horizon`,
    category: `physics`,
    date: `2026-08-06`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why the Moon Looks Bigger Near the Horizon?`,
      zh: `（翻译中）Why the Moon Looks Bigger Near the Horizon？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.Dd4AWldr_1Q9hB3.webp`,
    images: ["https://science.ocaho.com/_astro/moonrise.Cs57atIE_zJls5.webp", "https://science.ocaho.com/_astro/cairo.DXoAYbs6_Z1iGvWf.webp", "https://science.ocaho.com/_astro/pea.BfTwFuJu_Z1yFVgf.webp"],
  },
  {
    id: `why-the-sky-is-blue-and-sunsets-red`,
    category: `physics`,
    date: `2026-08-06`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why the Sky is Blue and Sunsets Red?`,
      zh: `（翻译中）Why the Sky is Blue and Sunsets Red？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.tjClqqaa_QVWE9.webp`,
    images: ["https://science.ocaho.com/_astro/beam.SpyfwrG1_Z17fynL.webp", "https://science.ocaho.com/_astro/saussure.DGQ6Vx_M_Z18AMEr.webp", "https://science.ocaho.com/_astro/sunset.D58-qY2R_RQCkW.webp"],
  },
  {
    id: `why-thunder-rumbles`,
    category: `physics`,
    date: `2026-08-06`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Thunder Rumbles?`,
      zh: `（翻译中）Why Thunder Rumbles？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.BF6oD8q__ZxIfea.webp`,
    images: ["https://science.ocaho.com/_astro/bolt.DG3REHZ__2dzJTe.webp", "https://science.ocaho.com/_astro/camera.C72no4Jj_1y7HwI.webp", "https://science.ocaho.com/_astro/window.BDme06C7_Z2t69x0.webp"],
  },
  {
    id: `why-toast-lands-butter-side-down`,
    category: `history`,
    date: `2026-08-06`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Toast Lands Butter Side Down?`,
      zh: `（翻译中）Why Toast Lands Butter Side Down？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.C1VWsDoW_ZUtCjn.webp`,
    images: ["https://science.ocaho.com/_astro/edge.BH8_KX5D_Z1FcwmP.webp", "https://science.ocaho.com/_astro/lecture.CQo3lZFJ_ZMnzwD.webp", "https://science.ocaho.com/_astro/floor.BId-dsvZ_12CgbC.webp"],
  },
  {
    id: `why-toast-tastes-different-from-bread`,
    category: `chemistry`,
    date: `2026-08-06`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Toast Tastes Different From Bread?`,
      zh: `（翻译中）Why Toast Tastes Different From Bread？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.C1llMgV1_236TzT.webp`,
    images: ["https://science.ocaho.com/_astro/crust.Wl4KjYEj_15RpTp.webp", "https://science.ocaho.com/_astro/nancy.DJAjOulb_Z8r6qG.webp", "https://science.ocaho.com/_astro/quarters.D_JTHK4V_1DSFAT.webp"],
  },
  {
    id: `why-two-high-tides-a-day`,
    category: `astronomy`,
    date: `2026-08-06`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Two High Tides a Day?`,
      zh: `（翻译中）Why Two High Tides a Day？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.BtsQLJtQ_1uUYWL.webp`,
    images: ["https://science.ocaho.com/_astro/coast.DMW83VWG_Lv54T.webp", "https://science.ocaho.com/_astro/barge.BWKq6CQm_Z1I3zC1.webp", "https://science.ocaho.com/_astro/tray.-LsdbvKU_4awKd.webp"],
  },
  {
    id: `why-two-people-in-your-class-share-a-birthday`,
    category: `mathematics`,
    date: `2026-08-05`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Two People in Your Class Share a Birthday?`,
      zh: `（翻译中）Why Two People in Your Class Share a Birthday？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.BnaapfxE_1Pa84u.webp`,
    images: ["https://science.ocaho.com/_astro/classroom.Dbmq5JY0_2vYixi.webp", "https://science.ocaho.com/_astro/manchester.8BBR5TJz_Z1qkUur.webp", "https://science.ocaho.com/_astro/dice.qAYLog_o_7UzH8.webp"],
  },
  {
    id: `why-venus-is-hotter-than-mercury`,
    category: `astronomy`,
    date: `2026-08-05`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Venus is Hotter Than Mercury?`,
      zh: `（翻译中）Why Venus is Hotter Than Mercury？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.CGMc1UZf_251sgh.webp`,
    images: ["https://science.ocaho.com/_astro/surface.cL0qXfXa_Z9di6N.webp", "https://science.ocaho.com/_astro/plates.DxWhhZsO_Z19gtR9.webp", "https://science.ocaho.com/_astro/jars.q5Fodxk4_YT9XU.webp"],
  },
  {
    id: `why-we-cannot-feel-the-earth-spinning`,
    category: `physics`,
    date: `2026-08-05`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why We Cannot Feel the Earth Spinning?`,
      zh: `（翻译中）Why We Cannot Feel the Earth Spinning？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.By6VcACK_CxyaL.webp`,
    images: ["https://science.ocaho.com/_astro/ship.CjbjZGFO_Z1QMzrR.webp", "https://science.ocaho.com/_astro/pendulum.CjtiWuSK_WsT0.webp", "https://science.ocaho.com/_astro/coin.D_uVJKEs_1p3OCG.webp"],
  },
  {
    id: `why-we-only-see-one-side-of-the-moon`,
    category: `physics`,
    date: `2026-08-05`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why We Only See One Side of the Moon?`,
      zh: `（翻译中）Why We Only See One Side of the Moon？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.BTIQClmr_ZvG6q4.webp`,
    images: ["https://science.ocaho.com/_astro/young.BeYq6BvD_1giGIL.webp", "https://science.ocaho.com/_astro/luna.BY8lsjeZ_1MIQxc.webp", "https://science.ocaho.com/_astro/chair.C6KgOdUu_kc2gw.webp"],
  },
  {
    id: `why-wont-a-wheel-turn-forever`,
    category: `history`,
    date: `2026-08-05`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Wont a Wheel Turn Forever?`,
      zh: `（翻译中）Why Wont a Wheel Turn Forever？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.Ctv4U2IY_Z2dCFEP.webp`,
    images: ["https://science.ocaho.com/_astro/hammers.BAAdFJeq_Z1RMYtd.webp", "https://science.ocaho.com/_astro/sealed.BAVXDOo-_1kybTq.webp", "https://science.ocaho.com/_astro/disc.dFLLNnFQ_ZJNliK.webp"],
  },
  {
    id: `why-you-cannot-breathe-and-swallow-at-once`,
    category: `biology`,
    date: `2026-08-05`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why You Cannot Breathe and Swallow at Once?`,
      zh: `（翻译中）Why You Cannot Breathe and Swallow at Once？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.ja9-Fv_L_Z2pxMsV.webp`,
    images: ["https://science.ocaho.com/_astro/crossroads.DLhH83nJ_32ei8.webp", "https://science.ocaho.com/_astro/negus.BlSJ3P4w_ZbSrfz.webp", "https://science.ocaho.com/_astro/glass.DhnbIP1H_Z1Iw85f.webp"],
  },
  {
    id: `why-you-cannot-comb-a-hairy-ball`,
    category: `history`,
    date: `2026-08-05`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why You Cannot Comb a Hairy Ball?`,
      zh: `（翻译中）Why You Cannot Comb a Hairy Ball？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.yOr96xrq_ZK3Lep.webp`,
    images: ["https://science.ocaho.com/_astro/bagel.Dt_VS06F_vzAOE.webp", "https://science.ocaho.com/_astro/brouwer.3TWmI42y_IWghr.webp", "https://science.ocaho.com/_astro/comb.D0TlJmap_Z4Vfxn.webp"],
  },
  {
    id: `why-you-cannot-remember-being-a-baby`,
    category: `history`,
    date: `2026-08-05`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why You Cannot Remember Being a Baby?`,
      zh: `（翻译中）Why You Cannot Remember Being a Baby？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.CG_v7M4v_Z2qrgNg.webp`,
    images: ["https://science.ocaho.com/_astro/mobile.B-Uta5vh_2gE7o2.webp", "https://science.ocaho.com/_astro/interview.DxGX1Hrg_Z1ltQPh.webp", "https://science.ocaho.com/_astro/album.BVjBhmHa_1k9R65.webp"],
  },
  {
    id: `why-you-cannot-tickle-yourself`,
    category: `biology`,
    date: `2026-08-05`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why You Cannot Tickle Yourself?`,
      zh: `（翻译中）Why You Cannot Tickle Yourself？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.BrlNKfA5_2ghpTf.webp`,
    images: ["https://science.ocaho.com/_astro/parlor.Bs34QYwF_Z17G2Ft.webp", "https://science.ocaho.com/_astro/robot.BzSodTGW_Z13vTgL.webp", "https://science.ocaho.com/_astro/scale.Dzj8THab_Z2qWX9A.webp"],
  },
  {
    id: `why-you-cannot-un-fry-an-egg`,
    category: `chemistry`,
    date: `2026-08-05`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why You Cannot Un Fry an Egg?`,
      zh: `（翻译中）Why You Cannot Un Fry an Egg？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.C3rHq_zl_Z2iJLSF.webp`,
    images: ["https://science.ocaho.com/_astro/pan.XliY00dA_Hbnkg.webp", "https://science.ocaho.com/_astro/lab.DU84WFhE_ZoWtcM.webp", "https://science.ocaho.com/_astro/jars.CnOdqXL6_ZfY3Pj.webp"],
  },
  {
    id: `why-you-only-catch-chickenpox-once`,
    category: `history`,
    date: `2026-08-04`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why You Only Catch Chickenpox Once?`,
      zh: `（翻译中）Why You Only Catch Chickenpox Once？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.CcZqRu5R_20MVPy.webp`,
    images: ["https://science.ocaho.com/_astro/mechanism.CFusrUFq_ZUxOrn.webp", "https://science.ocaho.com/_astro/history.u3SXzGkD_ZxFjDM.webp", "https://science.ocaho.com/_astro/subject.BPwq0jqM_IGnh5.webp"],
  },
  {
    id: `why-your-ears-pop-on-a-plane`,
    category: `history`,
    date: `2026-08-04`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Your Ears Pop on a Plane?`,
      zh: `（翻译中）Why Your Ears Pop on a Plane？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.BwuDvL81_1xY69j.webp`,
    images: ["https://science.ocaho.com/_astro/descent.BPbXvLUx_1DITyd.webp", "https://science.ocaho.com/_astro/plates.B7SUC-ZH_Z24eaoH.webp", "https://science.ocaho.com/_astro/model.BcYpIDcb_1jXSL.webp"],
  },
  {
    id: `why-your-knuckles-crack`,
    category: `history`,
    date: `2026-08-04`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Your Knuckles Crack?`,
      zh: `（翻译中）Why Your Knuckles Crack？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.t879ajAQ_Z2galW9.webp`,
    images: ["https://science.ocaho.com/_astro/pull.CiRA380p_Z1pFgPy.webp", "https://science.ocaho.com/_astro/unger.BVyPClBi_Z13Yuts.webp", "https://science.ocaho.com/_astro/timer.D405bZza_18e8MT.webp"],
  },
  {
    id: `why-your-phone-dies-in-the-cold`,
    category: `technology`,
    date: `2026-08-04`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Your Phone Dies in the Cold?`,
      zh: `（翻译中）Why Your Phone Dies in the Cold？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.sBfhCO_I_ZdgwPE.webp`,
    images: ["https://science.ocaho.com/_astro/outside.BCrZWoQg_1Kb2wz.webp", "https://science.ocaho.com/_astro/burnt.CIr4Rf2T_21nBWb.webp", "https://science.ocaho.com/_astro/fridge.f61hVzKN_1nmgc2.webp"],
  },
  {
    id: `why-your-voice-sounds-wrong-recorded`,
    category: `physics`,
    date: `2026-08-04`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Your Voice Sounds Wrong Recorded?`,
      zh: `（翻译中）Why Your Voice Sounds Wrong Recorded？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.Cw14LZZT_GgK9L.webp`,
    images: ["https://science.ocaho.com/_astro/hum.CpJv2o2b_Z1HWdMS.webp", "https://science.ocaho.com/_astro/rinne.DoOFZ61v_14ytEA.webp", "https://science.ocaho.com/_astro/hanger.CYoUC9RR_Z1acbaa.webp"],
  },
  {
    id: `why-you-suddenly-see-something-everywhere`,
    category: `history`,
    date: `2026-08-04`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why You Suddenly See Something Everywhere?`,
      zh: `（翻译中）Why You Suddenly See Something Everywhere？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `中文翻译敬请期待。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `<p>中文翻译计划中。</p>`
    },
    hero: `https://science.ocaho.com/_astro/hero.sNT5k3Sn_Z11hev0.webp`,
    images: ["https://science.ocaho.com/_astro/headphones.DmZBKN4I_Z2rsIoS.webp", "https://science.ocaho.com/_astro/street.5RVfkeFV_2pMUig.webp", "https://science.ocaho.com/_astro/tally.DYf5wWPy_Z11uEyO.webp"],
  }
];

window.articles = articles;
