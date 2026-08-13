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
    hero: `images/why-is-ice-slippery/67185d465c.webp`,
    images: [`images/why-is-ice-slippery/774f18ff6b.webp`, `images/why-is-ice-slippery/dfb6067478.webp`],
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
    hero: `images/why-do-headphones-tangle/67185d465c.webp`,
    images: [`images/why-do-headphones-tangle/774f18ff6b.webp`, `images/why-do-headphones-tangle/dfb6067478.webp`],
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
    hero: `images/why-does-a-spinning-coin-whirr/67185d465c.webp`,
    images: [`images/why-does-a-spinning-coin-whirr/774f18ff6b.webp`, `images/why-does-a-spinning-coin-whirr/dfb6067478.webp`],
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
    hero: `images/why-does-glue-stick/67185d465c.webp`,
    images: [`images/why-does-glue-stick/774f18ff6b.webp`, `images/why-does-glue-stick/dfb6067478.webp`],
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
    hero: `images/why-cant-we-feel-earth-spinning/67185d465c.webp`,
    images: [`images/why-cant-we-feel-earth-spinning/774f18ff6b.webp`, `images/why-cant-we-feel-earth-spinning/dfb6067478.webp`],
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
    hero: `images/why-does-a-mosquito-bite-itch/67185d465c.webp`,
    images: [`images/why-does-a-mosquito-bite-itch/774f18ff6b.webp`, `images/why-does-a-mosquito-bite-itch/dfb6067478.webp`],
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
    hero: `images/why-a-rainbow-is-always-in-the-same-place/774f18ff6b.webp`,
    images: [`images/why-a-rainbow-is-always-in-the-same-place/eab1042051.webp`, `images/why-a-rainbow-is-always-in-the-same-place/0d1493a378.webp`, `images/why-a-rainbow-is-always-in-the-same-place/267e3676a7.webp`],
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
    hero: `images/why-a-whip-cracks/1bdf9b9c21.webp`,
    images: [`images/why-a-whip-cracks/bb77c3fcb8.webp`, `images/why-a-whip-cracks/1aa66a7ebf.webp`, `images/why-a-whip-cracks/5b4790dde7.webp`],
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
    hero: `images/why-birds-dont-fall-off-branches/518d3bb6ff.webp`,
    images: [`images/why-birds-dont-fall-off-branches/035ddb91f9.webp`, `images/why-birds-dont-fall-off-branches/17bd0929c4.webp`, `images/why-birds-dont-fall-off-branches/75839fade8.webp`],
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
    hero: `images/why-ten-days-vanished-in-1582/d7829eabda.webp`,
    images: [`images/why-ten-days-vanished-in-1582/d6e0611b91.webp`, `images/why-ten-days-vanished-in-1582/78aa26727b.webp`, `images/why-ten-days-vanished-in-1582/826cea042b.webp`],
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
    hero: `images/why-the-millennium-bridge-wobbled/1aba58d186.webp`,
    images: [`images/why-the-millennium-bridge-wobbled/5e7c3fa7e7.webp`, `images/why-the-millennium-bridge-wobbled/3c7ce6aa22.webp`, `images/why-the-millennium-bridge-wobbled/eb4f0efafa.webp`],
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
    hero: `images/why-the-other-queue-moves-faster/67f41f93fb.webp`,
    images: [`images/why-the-other-queue-moves-faster/280a27d0a0.webp`, `images/why-the-other-queue-moves-faster/e576de7364.webp`, `images/why-the-other-queue-moves-faster/752b88cbb8.webp`],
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
    hero: `images/why-time-feels-faster-as-you-get-older/19a2970dfd.webp`,
    images: [`images/why-time-feels-faster-as-you-get-older/89782c8422.webp`, `images/why-time-feels-faster-as-you-get-older/f6012c19ce.webp`, `images/why-time-feels-faster-as-you-get-older/03d91ad7fd.webp`],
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
    hero: `images/why-wet-sand-holds-its-shape/36195f9979.webp`,
    images: [`images/why-wet-sand-holds-its-shape/597788f6be.webp`, `images/why-wet-sand-holds-its-shape/d81694a8a4.webp`, `images/why-wet-sand-holds-its-shape/d5482f5333.webp`],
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
    hero: `images/why-wifi-goes-through-walls/4492377c0b.webp`,
    images: [`images/why-wifi-goes-through-walls/f1633e80c7.webp`, `images/why-wifi-goes-through-walls/150e1b680e.webp`, `images/why-wifi-goes-through-walls/0fb781d4f8.webp`],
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
    hero: `images/why-hot-water-can-freeze-faster-than-cold/f69528006b.webp`,
    images: [`images/why-hot-water-can-freeze-faster-than-cold/ea6a304888.webp`, `images/why-hot-water-can-freeze-faster-than-cold/8471095d6d.webp`, `images/why-hot-water-can-freeze-faster-than-cold/7ae2028d33.webp`],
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
      zh: `看看你自己的指尖。那些斗形和圆形的纹路是一件永久性的工程作品，在你出生之前就已形成，此后一生不再改变。你听过的每一种解释都说它们是为了增加摩擦力——这听起来显然是正确的，也很容易验证。2009年有人认真做了这个实验，结果发现，有纹路的手指在抓握光滑物体时反而比光滑的手指更差。

这个图案几乎可以肯定不是为了抓握。证据指向了一个远比这更奇怪的结论：指纹似乎在调节你的触觉。

要理解这个实验，你需要了解一个关于橡胶类物质的知识——而指尖正是橡胶类的。当软质材料滑动时，阻力主要取决于实际接触的表面积。

这和一个砖块在桌面上滑动不同：砖块滑动时，重量起决定作用，而面积无关紧要。橡胶的表现恰恰相反：接触面积越大，摩擦力越强——这就是为什么赛车轮胎是光滑的，而不是有花纹的。

所以，摩擦力——也就是你在两个表面相互滑动时感受到的阻力——对于软质材料来说，取决于接触面积。面积增加，抓握力就增加。

现在来看一根有纹路的手指按在一块玻璃上。凸起的纹路接触玻璃；凹下的沟槽不接触。你指尖的一部分被故意隔开了，远离了玻璃表面。

2009年，曼彻斯特的彼得·沃曼和罗兰·恩诺斯决定直接验证「增加摩擦力」的解释。他们让手指在平滑的亚克力表面以精确测量的力度拖拽——最大力度约5牛顿（相当于1磅的推力）——并记录下摩擦力。

有纹路的手指与光滑手指相比，实际接触光滑表面的面积少了多少。

这些纹路减少了大约三分之一的潜在接触面积，摩擦力也相应下降了。他们于2009年发表的结论直截了当：指纹不太可能增加指尖的摩擦力。

这个结果让人不安，因为它消除了大多数人唯一拥有的一个解释。如果纹路在光滑表面上降低了摩擦力，那它们就需要一个不同的存在理由。

「指纹是为了帮助你抓握东西而存在的。」

这是大多数书上的答案，但它没能通过自己的检验。纹路减少了与任何光滑表面接触的面积，而对于橡胶类材料来说，面积越小，抓握力越弱——曼彻斯特的测量直接证实了这一点。

有一个版本站得住脚，但适用范围更窄。在有水或粗糙的表面上，纹路之间的沟槽可以像轮胎花纹一样，给水流提供排出的通道，让凸起部分接触表面。这在雨天有帮助，但在干燥的玻璃上毫无用处，所以这不可能是这种图案存在的主要原因。

有趣的地方在这里。用你的指头滑过一处表面，这些纹路会颠过每一处微小的凹凸，把纹理转化为快速振动，传入你的皮肤深处。

在皮肤下方几毫米处，埋着帕西尼小体：像洋葱一样层层叠叠的感受器，它们忽略稳定的压力——也就是持续的按压——只对振动有反应。振动每秒来回多少次，就叫作它的频率，而这些感受器对每秒大约250次左右的振动最为敏感。

2009年，法国的朱利安·沙伊贝尔和同事制作了一个人工指尖——一个有纹路，一个没有——将两者同时在有纹理的表面拖拽，同时记录下方传感器接收到的信号。

有纹路的版本产生了强得多的信号，并且集中在某一个特定的频率上。那个频率取决于你的滑动速度，也取决于纹路的间距——纹路之间大约相隔0.5毫米（五十分之一英寸）。

纹路间距加上滑动速度决定了一个频率。这个频率恰好落在深层感受器最能感知的那段频率范围里。这样就能解释很多东西了：一排间距均匀的纹路，正是你会用来把一个杂乱无章的表面转化为一个清晰信号的设计，而人类的手指恰好极其擅长感知精细的纹理。

这个结论并非定论。在湿滑表面上的抓握力、皮肤伸展时对水泡的抵抗，以及振动假说——这些都还在争论中。诚然的回答是：指纹可能同时在发挥多种作用。

不管它们的作用是什么，关于指纹有一件事很早就已经被确认了。弗朗西斯·高尔顿在1892年出版了一本书——那大约是五代人以前——他陈述了两个让指纹对警察有用的事实。

第一，图案永不改变。高尔顿比较了同一个人相隔几十年后采取的指纹，发现它们完全相同，只是按手指的大小等比例放大了。

第二，没有任何两个人的指纹是一样的。这些纹路在出生前就开始形成，一部分来自你的遗传指令，一部分取决于皮肤在指尖生长过程中恰好如何皱起。生物学家把以这种方式形成的结果叫作「发育性」的，这就是为什么即使是同卵双胞胎，指纹也不同。

后半部分值得注意。你的指纹并非完全由你的指令所书写。它们部分是你生长过程中的偶然产物，这就是为什么没有任何其他人拥有和你一样的指纹——包括那个拥有和你完全一样的基因指令的人。

如果振动假说是对的，那么移动你的手指应该比按压它能揭示多得多的信息。下面这个实验正是要验证这一点。

⚠ 不要使用锋利的东西，也不要用粗得会划伤皮肤的砂纸。在剪裁任何东西之前先请示，如果有人觉得不舒服就停下来。

几乎没有人能通过按压来分辨这些表面的粗糙程度差别。几乎所有人都能通过抚摸来分辨，而且通常五个都能排对。

这个差距就是发现所在。你的精细触觉几乎只在运动中存在——这恰恰符合一种预期：如果纹路的作用就是把运动转化为信号。

从这件事中，我们可以得到一些超越指尖的收获。摩擦力假说并不愚蠢。它看似合理，被到处重复，而且没有人检验过它——因为它看起来不需要检验。

一次简单的测量就消除了这个假说，留下了一个真正更有趣的问题。这是一笔划算的交易，而且它发生的频率比科学的整洁版本所暗示的要高。

所以，你指尖的那个图案，其作用可能不是帮你端住一个杯子。它可能是一件仪器——把外部世界转化为你的身体天生就能「听到」的频率。

觉得有用？保存下来。

打印复制分享分享此文章电子邮件WhatsApp复制链接其他应用…电子邮件GmailOutlook个人 — outlook.com, hotmail.com, live.comOutlook工作或学校 — Microsoft 365Apple Mail / Outlook桌面打开你的默认邮件应用儿童科学 — https://science.ocaho.com/articles/why-we-have-fingerprints`
    },
    callouts_zh: [{"body": "一个反直觉的事实：如果你把手指的嵴纹完全磨平（不是指临时磨损，而是嵴纹真的变平了），你抓东西会变得更牢靠。但代价是你的手指会失去大量关于表面质地的精细感知能力——就像摘掉了眼镜，看得更「清楚」了失去了细节。"}],
    experiments_zh: [{"body": "感知对比实验：闭上眼睛，让朋友把不同材质的物品放在你指尖——砂纸（先粗后细几块）、丝绸、棉布、塑料薄片、薄金属片。用手指非常缓慢地滑过每种材料的表面，尽量保持压力和速度均匀。然后试着只用拇指的指腹侧面（嵴纹较稀少的区域）重复这个对比。你会明显注意到，用正常的指纹面触滑时，能分辨出更细微的差别——这就是嵴纹在你毫不知情的情况下一直在做的事。"}],
    hero: `images/why-we-have-fingerprints/9868108b00.webp`,
    images: [`images/why-we-have-fingerprints/1e40d0aa31.webp`, `images/why-we-have-fingerprints/f53cbbc60f.webp`, `images/why-we-have-fingerprints/750b266a18.webp`],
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
    hero: `images/why-there-are-sixty-minutes-in-an-hour/3bbfc5683f.webp`,
    images: [`images/why-there-are-sixty-minutes-in-an-hour/5dc2fdd968.webp`, `images/why-there-are-sixty-minutes-in-an-hour/0db9618b67.webp`, `images/why-there-are-sixty-minutes-in-an-hour/4a211e27dc.webp`],
  },
  {
    id: `cpr-chest-compressions`,
    category: `history`,
    date: `2026-08-10`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Cpr Chest Compressions?`,
      zh: `按压胸口为什么能救人？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `有人在公共场所突然倒下，陌生人跪下来用力按压他的胸口。没有药物，没有机器，仅凭一双手就能维持生命。那么按压到底推动了什么？为什么松手的那一瞬间和按压一样重要？`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `有人在超市里倒下了。一个陌生人跪到他身边，一只手放在他胸口正中，开始按压。每分钟一百下，力度大到让人疼，持续十分钟。没有用药，没有用机器，什么都没取来。那么一双手到底在里面推动着什么？为什么松开的瞬间与按压的瞬间一样重要？

答案要从一件幸运的事说起。刚刚倒下的那个人体内，血液仍然携带着几乎他需要的全部氧气。它只是停止了流动。

当心脏毫无预警地停止跳动，医生称之为心脏骤停。通常是因为心脏自身的电信号节律变得不规则，肌肉在颤动而不是在收缩。

血液里什么都不缺。一瞬间前还在正常呼吸的人，肺部充满空气，血液满载着氧气——足以维持重要器官存活好几分钟。

问题在于输送。你的大脑本身不储存氧气。它每一秒都需要从刚流到的血液中摄取所需的氧气，所以当血流停止后，人会在大约十秒内失去意识。这比你读完这一段话所需的时间还短。

所以倒在地上的这个人并不缺少氧气。他缺少的是一个泵。而这个泵就埋在胸口的正中间，隔着骨头。

把掌根放在你胸口正中间，按压。你手掌下方的硬板是胸骨，所有肋骨在前方弯曲汇合到它上面。用力按，然后松开。它会下陷，然后回弹。

它能回弹，是因为那些肋骨连到那块板子的末端时已经不再是骨头了。它们以软骨收尾——就是鼻尖那种坚硬而有弹性的物质——软骨会弯曲，也会回弹。

胸骨后面是你的心脏——一个肌肉构成的拳头大小的囊袋。心脏后面是你的脊柱。你的胸腔是一个有弹性壁的盒子，心脏被封在里面。

施救者将那块板子下压5至6厘米（2-2.4英寸）——比听起来要深——大约是你拇指的长度。胸骨和脊柱之间的一切都被挤压了，而心脏是其中体积最大的东西。这些按压被称为胸外按压。

挤压这个盒子会升高内部压力——也就是里面的一切在各个方向上被挤压的力。血液是液体，被挤压的液体必须流向别处。它从哪里流出，则由四扇小门决定。

挤压胸腔的骨头和脊柱，按下松开，血液流出血流回——一个动作，两半组成。只有前半看起来像是什么。心脏内部有四个瓣膜，是单向开启的薄膜，它们朝一个方向打开，朝另一个方向砰地关上。正是因为它们，普通的心跳才能让血液朝前流动，而不是来回晃。

从外面挤压心脏，那些瓣膜发挥同样的作用。两个大的泵血腔室——心室——被压扁了，其中的血液无法沿着来时的路退回。它从出口流出，进入动脉——那些将血液从心脏送走的厚壁管道。最早的分支之一是颈动脉，它直上颈部通往大脑。

良好的按压可以恢复大约正常跳动的心脏所能提供血流量的三分之一。听起来很微弱，但这足以维持大脑存活，直到急救人员到达。

被挤扁的囊袋是空的囊袋。在下一次按压把血液送往各处之前，心脏必须重新充盈。

它充盈的那半段动作，恰恰是没人注意的那一半。

当施救者松开手，弹性壁会把胸腔拉回原来大小。内部空间变大，更大空间内的压力就变低。有那么一瞬间，胸腔内的压力降到了低于静脉的压力——那些将用过的血液送回心脏的管道。液体从高压处流向低压处，所以血液流入，心脏充盈。

这种重新充盈是一种吸力，它完成了整个施救工作的一半。按压，心脏排空；松开，心脏装载。

现在，假设你在两次按压之间把身体靠在了胸口上——疲惫的手臂总会想这么做。盒子永远无法回到原来大小，压力保持高位，没有什么东西被吸进来。下一次按压就变成了对一个半空的、已经压瘪了一半的心脏的硬推。

2005年，研究人员在麻醉的猪身上测量了这一现象。只让胸腔回弹到四分之三的位置，就大约将使血液流向大脑的推力减半。施救者没有做错任何事——只是没有把手完全松开。

速度同样重要，原因一样。施救者每分钟给予100到120次按压：快到压力不会下降，慢到盒子能在两次之间回弹。每一次按压中看不见的那一半，才是装载泵的那一半。

你在屏幕上肯定见过这样的场景。有人按压了几秒钟的胸口，病人咳嗽起来，坐起身，问发生了什么事。

「按压几下胸口，心脏就重新跳动了。」

按压几乎从不重启一颗停跳的心脏。上面描述的一切，只是把已经存在的血液从一处移到另一处：双手挤压盒子，单向阀门将血液送往前方，弹性壁使它重新充盈。这些都不能修复电路故障。你的双手不是修理工具，而是一个临时的泵。

1996年，苏珊·迪姆医生和两位同事用一年时间看了两部医院剧集加五十集急救节目，统计了其中每一次心肺复苏的尝试。电视上四分之三的患者在心脏骤停后存活了，三分之二在之后出了院。

在现实生活中，当心脏在医院外停止跳动，大约十分之一的美国人能活着回家。

区别不在于跪下来的那个陌生人动作笨拙。一个临时泵必须持续运转。压力在几次按压之间建立起来，又在停止后的几秒钟内流失，所以每一次中断都意味着从底部重新开始攀爬。

没有人搞清楚这一切，还是相当晚近的事——大约你的祖父母出生的那个年代。

在心肺复苏出现之前，重启一颗停跳的心脏需要开胸。外科医生割开肋骨之间的缝隙，把手伸进去，直接挤压心脏。这有时有效，而且只能在手术室里实现。

变革来自约翰·霍普金斯大学的一个实验室——那个实验室研究的根本不是心脏。电力公司出资想了解电流对人体的影响——希望能救活电线杆上触电的工人。于是在1958年，七十多岁的电气工程师威廉·库文霍芬在狗身上做电击实验——狗被麻醉了，感觉不到任何疼痛。他的团队里有一个29岁的研究生盖伊·尼克博克。

有一天，尼克博克把沉重的铜电极——也就是传递电击的电极板——按在一只狗的胸上，还没开机。动脉压力读数向上跳了一下。按压力度推动了血液。当时没人觉得这有什么特别。

然后有一个星期六，他们的电击机器——除颤器——在七楼，正在使用中。一只狗的心脏停了，没有什么东西可以去取，于是他们用手按压它的胸口，按了20分钟。那只动物恢复了。

团队里的医生詹姆斯·裘德立刻意识到了这对人类意味着什么。1960年7月，他们三人在医学期刊上发表了四页纸的论文，有一句话终结了手术室的垄断：「现在，任何人都可以在任何地方启动心肺复苏操作。所需要的只有两只手。」他们将其命名为心肺复苏术。其他人简称它为CPR。

这个泵一直在我们每个人身体里面。直到一台机器远在七楼之外，才有人想到用手来试试。

一个软塑料瓶就是一个胸腔：挤压它，里面的东西就流出来；让它回弹，它就吸入更多。用一个500毫升的空饮料瓶，去掉瓶盖。

⚠ 水加厨房地板就是溜冰池，所以在水池上方操作，让一个成年人监督。

只走到半程的传输所收集的水大约是全程的一半——尽管你挤压的力度和频率完全一样。区别就在于一个靠压着的施救者永远无法送出去的那部分血液。

施救者每两分钟换一次人，因为到那时按压已经逐渐变浅，而没有人能察觉到这一点。

所以，什么都不需要取来。血液早已装载好了。泵早已在那里，在两根骨头之间。唯一缺少的只是操作它的东西——而一双手就足够了，因为一个有弹性的胸腔把每次按压的一半效果免费返还了。

那种弹性就是隐藏在显而易见之处的东西。肋骨是每个人都觉得容易断裂的部分——在实际施救中肋骨有时确实会断。但它同时也是每次手松开时完成重新充盈的部分。

有一个警告，是真诚的：永远不要在活人身上练习。在心脏正常跳动的人身上那样用力按压，可能折断肋骨，损伤下方的器官。世界上的每一堂课都是在塑料假人身上学的，从拨打急救号码开始，课程花一个下午。你要操作的那台机器已经在倒地那个人的体内了，满载着血液，等待有人挤压它，然后——同样小心翼翼地——松开它。

觉得有用？保存下来。

打印复制分享分享此文章电子邮件WhatsApp复制链接其他应用…电子邮件GmailOutlook个人 — outlook.com, hotmail.com, live.comOutlook工作或学校 — Microsoft 365Apple Mail / Outlook桌面打开你的默认邮件应用儿童科学 — https://science.ocaho.com/articles/cpr-chest-compressions`
    },
    hero: `images/cpr-chest-compressions/401801493d.webp`,
    images: [`images/cpr-chest-compressions/4b4c504cc3.webp`, `images/cpr-chest-compressions/ce675fc5de.webp`, `images/cpr-chest-compressions/158c369444.webp`],
  },
  {
    id: `hear-around-a-corner`,
    category: `history`,
    date: `2026-08-10`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Hear Around a Corner?`,
      zh: `声音为什么能绕过角落？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `声音能绕过拐弯，光却不能。厨房里有人说话，在走廊拐角处的你听得一清二楚，却看不见他。为什么光走直线而声音却能绕过去？`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `厨房里有人说话。你坐在走廊里，拐角那头，却听得清清楚楚。你连一只胳膊都看不到。从那间厨房发出的光在地板上投下一块边界清晰的明亮光斑，再往前就没了。而声音则完全无视这个拐角的存在。同一间屋子，同一道门，两个截然相反的答案。为什么一个能绕过来，另一个却过不去？

其实两个都能绕过来。声音和光本质上是同一类东西，每一种波遇到边缘时都会弯曲。区别在于——相对于门洞的大小——它们的尺寸不同。

波是一种行进中的图案，而它所依托的介质则保持在原地。往水洼里扔一颗石子，圆圈就向外扩散开去。水本身并没有移动。穿过水洼的东西是扰动，从一块上下起伏的水面传到下一块。

每个圆圈的上半部是波峰，下半部是波谷。

从一个波峰量到下一个波峰，你就得到了波长——波自己的标尺。这里几乎所有的规律，都由波长决定。

声音也是同样的形状，只不过画在空气中而不是水里：波峰处空气被压缩，波谷处空气被拉薄。光也是同样的形状，不管光最终是由什么构成的。

所以两者都是一列波峰在行进。问题只在于这些波峰之间隔了多远。

站起来迈一大步。人声的承载部分——那低沉浑厚的部分——波长大约就这么长，差不多每两个波峰之间相隔1米（3.25英尺）。当有人对你说话时，每隔大约一米就有一个波峰到达你的耳朵——每秒有几百个，每一个都肉眼不可见。

光的构造则完全是另一种尺度。绿光的两个波峰之间大约相隔0.00055毫米，微观到了毫无意义的地步——除非你找到一个东西来比一比。那么：拔一根你自己的头发来。一百多个绿光波峰首尾相连，才能横跨一根头发的宽度。

两种波，各自有自己的标尺。一个量出来是你的步长，另一个是一根头发宽的一百倍分之一。现在让一个门洞分别面对这两列波。

把一列波射向一个有缝隙的障碍物，大部分被挡住了，只有对准缝隙的那一道穿了过去。

令人意外的部分来了：那一道并没有继续保持为一道。缝隙中的每一个点都表现得像一个全新的、独立的波源，向四面八方发射新的波纹——横着走和向前走一样轻松。一个门洞并不真的是一个洞——它是一排并肩站立的微型造波机。

那么为什么任何波还能沿直线传播？因为这些造波机要达成一致。当两列波同时抵达同一个位置，那个位置就同时按两者的指令去做。波峰遇波峰，叠加出更高的波峰；波峰遇波谷，水面就恢复平坦，空气也恢复静止。这样把波加在一起叫作干涉，那个平坦的答案就是奥妙所在。

如果你正对着缝隙站立，所有造波机离你的距离都一样。它们的波峰同时出发、同时到达，所以波是强的。你向旁边移一步，这种一致就被打破了：远的那个边缘离你更远了。一切取决于它远了多远。

量一下这段多出来的距离。远的边缘确实比近的边缘更远，但绝不会超过缝隙本身的宽度。这是几何的极限：可能产生的最大相位差就是缝隙的宽度，两个边缘之间的每一个造波机的相位差都更小。

假设缝隙比一个波长短。那么无论从哪个方向看，两个边缘都处于同一个波峰的范围之内。这一排造波机在任何方向上都不可能差得足够多以互相抵消，所以波就像扇形展开，充满缝隙后方的整个空间。

再假设缝隙有一千个波长短。偏离正前方几度，远的边缘就已经落后了数百个波峰。这些造波机此刻同时处于振动的每一个不同阶段，加在一起就等于零。那个方向完全寂灭，旁边的方向也一样。只有正前方——那里距离相等——幸存下来，波以一束笔直的光射出，在障碍物后方投下阴影。

波绕过边缘弯曲的现象有一个名字：衍射。每一种波都这样做，每一个障碍物处都发生。弯曲的幅度取决于缝隙宽度与波长的比值。

一个缝隙，两种波。波峰间隔一步的波弯成扇形散开；波峰密集到一百个才有一根头发宽的光则笔直前进。自己动手验证一下。把两根手指举到一盏灯前，然后几乎并拢，直到它们之间只剩一条极窄的光缝。光缝内部会立即出现暗淡的线条，平行于你的手指。你把缝隙收窄到了只剩几十个波峰宽，光开始和自身发生干涉了。

缝隙毫无意义——除非你用波峰的数目来衡量它。

量一个门洞。大约80厘米（32英寸）宽，比一个承载人声的波峰间距还要窄。根据上面的规则，人声不可能在任何方向上自我抵消。它以扇形射出，绕过拐角，把每一个音节都送到你耳中。

现在让同一个门洞面对绿光。

在普通门洞里能并排放下多少个光波峰？对于人声来说，答案是大约一个。

把手掌挪出光斑一个手掌宽，门洞远端就比近端落后了数千个波峰。一切都相互抵消了，逃逸出来的只是一个边界清晰的矩形光斑，落在地板上。

「你能听到拐角另一边的声音，是因为声音从墙壁上反射回来了。」

反射是真实的，在室内也确实不断发生。但想象你站在户外，绕过一栋砖房的拐角，另一边是一片空地——你仍然能听到另一边有人在说话。那里没有任何东西可以反射。那些走廊的墙壁也能完美地反射光，但再多的反射也让你看不到厨房。

反射制造一个薄薄的副本，散射到四面八方。而从门洞以扇形漫射出去则是另一回事——只有波峰间距比门洞更宽的波才能做到。

这个解释花了两百年才找到，因为光看起来明显不会弯曲。

在你的曾曾祖父出生之前很久，博洛尼亚的一位名叫弗朗切斯科·格里马尔迪的牧师——他于1663年去世——更仔细地观察了这个现象。他让阳光通过一个小孔进入暗室，在其中放了一根细杆。杆的阴影比他預想的要宽，在他本应是影子的边缘处出现了模糊的彩色条纹。他用拉丁语给这种弯曲起了个名字，diffractio，意思是「被打破」。

然后艾萨克·牛顿重复了这个观察，却给出了错误的解释。在1704年出版的《光学》一书中，他提出杆子伸出手来把经过的光扯向一边，越靠近杆子偏折得越厉害。这个答案带着牛顿的权威，所以它存在了一个世纪。

1818年，法国巴黎科学院为解释光如何弯曲设立了悬赏，一位年轻的工程师奥古斯丁·菲涅耳提交了完整的波动说计算。评审委员泊松从菲涅耳自己的推算中得出了一个荒谬的结论：如果波动说成立，那么一个小圆盘阴影的中心应该有一个明亮的斑点。这太荒唐了。阿拉戈搭建了圆盘，观察——斑点确实在那里。菲涅耳赢得了1819年的奖项。

光的波峰间距比一百个并排在一根头发里还密，所以它的弯曲幅度不到一毫米的一小部分。水的涟漪相比之下则大得多了。

涟漪是同一类波，只是尺寸你可以亲眼观察。

⚠ 地板上的水让人滑倒，靠近插座的水更危险。在桌子上操作，下面垫一条毛巾。

宽缝隙情况下，穿过缝隙的波都朝盘子的中间走，远方角落丝毫不受影响。把缝隙收窄到波峰间距以下，波就扇形散开，到达每一个角落。

涟漪什么都没变。你只改变了一个数值，波就重新安排了整个盘子的状态以作适应。你的走廊也是这样运作的。

你其实已经知道一半答案了，只是没人告诉你。从拐角另一边传来的声音不只是变轻了。它变模糊了——总是同一个方式：那些开口的圆润的元音能到达，而那些尖锐的嘶嘶声的辅音则丢失了。

现在你知道了原因。一个绵长的「呜——」波峰间隔一步，比门洞还宽，所以它扇形散开，充满走廊。一个「嘶——」波峰间隔只有大约5厘米（2英寸）。这样门洞就有十六个波峰宽了，足以开始向两侧抵消，所以嘶嘶声以狭窄的束状传来，直射过走廊。你坐在拐角的位置恰好位于它的声影区之内——那是短波峰到不了的安静区域。

所以拐角对你的耳朵并非仁慈，对你的眼睛也非残忍。它对到达的一切都一视同仁地应用同一个规则：拿波和缝隙比一比，凡是宽到不足以被抵消的都放过去。人声勉强能通过门洞，所以它几乎全都从侧面逸出。光则以同样的门洞一百五十万倍的轻松度通过，笔直穿出，让厨房里的人莫名其妙地拥有了隐私。

觉得有用？保存下来。

打印复制分享分享此文章电子邮件WhatsApp复制链接其他应用…电子邮件GmailOutlook个人 — outlook.com, hotmail.com, live.comOutlook工作或学校 — Microsoft 365Apple Mail / Outlook桌面打开你的默认邮件应用儿童科学 — https://science.ocaho.com/articles/hear-around-a-corner`
    },
    hero: `images/hear-around-a-corner/0bd95d2db7.webp`,
    images: [`images/hear-around-a-corner/515ed46eaf.webp`, `images/hear-around-a-corner/9405b21645.webp`, `images/hear-around-a-corner/c164dc6839.webp`],
  },
  {
    id: `how-a-chip-adds-without-counting`,
    category: `technology`,
    date: `2026-08-10`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `How a Chip Adds Without Counting?`,
      zh: `芯片为什么不用「数」就能加法？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `游戏机屏幕角落的分数从1180跳到1230，在按下按钮的那一瞬间就完成了加法。可芯片里没有会数数的东西，也从来没人教过它五十这个数字。那么是谁在做算术？`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `你拿起最后一枚硬币，屏幕角落的分数从1180跳到了1230。它还正在你拇指下移动时就变了。玻璃屏幕下方的什么东西把五十加到一千一百八十上，而且加对了。但那里头没有任何东西会数数，也没有任何东西认得五十这个数。那么到底是谁在做算术？

没有人做算术。芯片里面是一堆开关，而开关没有任何主见：它要么让电流通过，要么不让，取决于它旁边的开关。把足够多的开关按正确的形状排成一行，答案就会自己出现在导线上。

沿着导线流动的电流，是一群电子在漂移：金属内部充斥着这种带电的微粒。一根导线要么承载着电流，要么没有——因为半开半关的导线是不可靠的。所以每根导线都恰好有两种状态，而一导线的开或关就是一个比特。

我们把其中一种状态叫「1」，另一种叫「0」，导线自己并没有同意这个叫法。它对两者毫无区分。数字这个概念是我们的发明，只存在于我们自己的脑子里。

用这种方式来表达五十需要一个你已经掌握的技巧。我们平常的计数法是十进制：每一位的右边一位，价值是它的十倍。导线只有两种状态，所以每一位的右边一位，价值是它的两倍：一、二、四、八、十六。这就是二进制。

四根导线，两种状态：0到15的每个数字都有足够的表达方式。

每多加一根导线，能表达的数字范围就翻一倍。十一根导线足以轻松表达你的分数1230，而手机里的芯片处理器一次操作的是六十四根。

因此，一排导线就能表达任何数字——一旦我们约定好每一位代表什么。不过加法还没有开始：两排导线只是横躺在那里，等着变成第三排。

在你坐着的地方试试：在你的脑子里把7加5。你得到了12，把它写下来你会把2放在个位上，把1推进十位。

这个形状的加法从未发生过变化。一道加法中的每一位有两个答案：写下的那位数，和要进位的那位数。

现在试试一位只能开或关的情况。关加关得关。一开一关得开（不管哪个在前）。开加关得开——但因为这里不可能有二，所以要进一位到下一列。

这四个可能性里只藏着两个问题。两根导线都开了吗？如果是，进位。恰好只有根开了吗？如果是，写下。

一道加法的每一位需要处理的所有事。一个实心点表示有电流通过。两个是或否的问题，四种情况要处理——这就是加法的全部工作，不管数字有多大。难点在于：一个看不懂任何东西的东西，必须回答这两个问题。

一个电灯开关需要一根手指头。芯片里的开关叫晶体管：微观的，没有活动部件，有一根导线当作把手。往把手上送电流，它就断开；拿走电流，它就闭合。

把两个晶体管串成一排，一个在后，这样从电池出来的电流必须先通过第一个才能到达第二个。除非两个把手都打开了，否则不会有电流从远端出来。把这叫作「都开才通」规则。

把它们并排放，两条独立路径在末端汇合。只要任何一个把手开了就能——因为电流只需要一条通路。把这叫作「任一开即通」规则。

一团互连的开关如果被设计来回答一个是非问题，就叫一个门电路：两个串联构成一个「都门」，两个并联构成一个「或门」。所以进位问题就已经被两个开关解决了。只剩下那个棘手的问题——恰好一个，意思是「有且仅有一个」。

拿一个「或门」，在输出端再挂一个开关，接法反过来——这样它平时保持闭合，直到有电流送到它的把手才打开。把「都门」的输出导线连到这个把手上。

两根导线都关着——「或门」没有任何输出，所以什么都没有出来。恰好一根导线开着——「或门」有输出而「都门」没有动作；最后那个开关保持闭合，电流立即到达。两根导线都开着——「或门」又有输出——但此刻「都门」正向最后那个开关的把手送电流，使它打开。什么都没有出来。

最后那根导线上的电流就是你写下的那位数，而「都门」自己的输出导线上的电流就是你要进位的那位数。它们合在一起就是一个加法列，由五个开关组装而成，这个结构叫加法器。

加法器里的任何东西都不记得数字是什么，也没有什么东西在数数。但一列不等于一个完整的加法，而你的分数需要十一列。

把这个五个开关的盒子复制十一次，每个各管一列，排成一排。然后把每个盒子的进位输出连到它左边盒子的进位输入——就像你用铅笔算加法时把1推进下一位列那样。

那些还需要接受来自右边进位输入的盒子，就需要额外几个开关，因为要加的是三条导线了。规则保持不变：两个或三个导线开着就进位，奇数个导线开着就写下。

然后一切就同时发生了。所有盒子都在监看着自己的导线，答案几乎瞬间出现——速度大致相当于电流通过五个开关的时间。

「计算机是通过极快速数数来加法的，就像你用手指头那样。」

数到1230需要1230步，而芯片根本不需要那么多步。十一个相同的盒子对任何输入做同样的事，所以计算器回答2加3和892加431在同一瞬间。任何真正数数的东西都会随着数字增大而变慢。

其中唯一慢的部分是进位从左到右依次传递这一行——这是这一排盒子的特性，而不是数字的特性。

所有的这一切都安装在大约1厘米（0.4英寸）见方的一块硅片上——比你的指甲盖还小。不过，这些规则不是盯着芯片看出来的。

1854年——当时你的曾曾祖父母还年幼——乔治·布尔出版了《思维规律的研究》。他是爱尔兰科克的数学教授，想把普通推理的规则写成数学公式。

他的代数是一套规则，用来组合两个值——真和假——使用三种运算：与、非、或。这些就是「都门」和「或门」的规则，只不过写在了纸上。布尔在十年后去世，终生没见过任何开关。

这本书在哲学书架上放了八十年。然后，在1937年，马萨诸塞州一个21岁的工程学生克劳德·香农花了一个夏天待在电话实验室里。实验室里满是继电器：由其他开关操控的咔嗒作响的金属开关，而不是手指。他意识到继电器和布尔的代数是同一事物的不同形式，并在那年八月的硕士论文中写了下来。

旧的方法仍然花了几年才消亡。1945年，普雷斯珀·埃克特和约翰·莫奇利在宾夕法尼亚大学完成了一台房间大小的电子计算机ENIAC。它仍然用十进制运算——因为人们必须输入十进制的数字，也得读出十进制的数字。ENIAC沿着墙延伸了30米（100英尺），大约一个篮球场的长度，一个普通的数字就消耗了三十六根真空管——每根都是一个开关。两种状态只需要两个。

你将只用「都门」和「或门」的规则来做加法——一根都不需要数。纸和蜡笔就够了。

⚠ 这里没有什么能伤害你的，但关键是要严格遵守规则，所以之后找个大人帮你看看答案。

你会得到正确的答案——根本不需要考虑数字有多大。四列，四种情况，两个规则——而最大的数也需要完全相同的步骤。这就是芯片的工作方式——只不过它每十秒处理一列，而不是快得你根本看不到。

回到屏幕角落的分数。十一个开关盒子接收了两排开和关的导线，电流找出了唯一还向它敞开的路径。没有东西数数，没有东西知道五十是什么意思。

隐藏在显而易见之处的是我们一开始做的那个约定。我们决定有电流的导线表示一，并且每一位的价值是它右边一位的两倍。取消这个约定对芯片内部没有任何影响：同样的开关闭合，同样的导线通电，同样的答案等待在那里。

用另一种约定去读那一排导线，它就变成了别的东西——一个字母，一个屏幕上某个点的精确蓝色，或者一段录音的百分之一秒。芯片无法理解你的意思，它从来都不需要理解。它只需要是一个电流仅有唯一路径通过的形状。

觉得有用？保存下来。

打印复制分享分享此文章电子邮件WhatsApp复制链接其他应用…电子邮件GmailOutlook个人 — outlook.com, hotmail.com, live.comOutlook工作或学校 — Microsoft 365Apple Mail / Outlook桌面打开你的默认邮件应用儿童科学 — https://science.ocaho.com/articles/how-a-chip-adds-without-counting`
    },
    hero: `images/how-a-chip-adds-without-counting/9bcc2ec9e3.webp`,
    images: [`images/how-a-chip-adds-without-counting/7760ba746e.webp`, `images/how-a-chip-adds-without-counting/d00e244c73.webp`, `images/how-a-chip-adds-without-counting/9893a8b775.webp`],
  },
  {
    id: `how-a-doctor-found-an-invisible-killer`,
    category: `history`,
    date: `2026-08-10`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `How a Doctor Found an Invisible Killer?`,
      zh: `一位医生是怎么发现一个看不见的凶手的？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `1846年维也纳最大的医院里有两个产科诊所，产妇们苦苦哀求被分配到第二个。因为第一个诊所里每九名产妇就有一个死去。同一家医院，大门只差几步远，区别究竟在哪里？`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `1846年，维也纳最大的医院里有两个相距只几步远的产科诊所。产妇们苦苦哀求被送到第二个去，有些甚至宁愿在街上分娩也不愿进第一间的门。第一间门后，大约每九个产妇中就有一个在产后几天内死去。第二间门后，是三十六分之一。区别究竟在哪里？

一位医生在十八个月内找到了答案。他从没见过那个杀死产妇的东西，也根本不知道它是什么。

两个诊所做的是完全相同的工作。第一诊所培训医生和医学生；第二诊所培训助产士——以接生为业的女人。

杀死产妇的病症叫产褥热，医学上称为puerperal fever。它在产后一两天袭来，体温超过40摄氏度（104华氏度），染病的大多数产妇会死亡。1840年代的医生将其归咎于瘴气、厄运或产妇自身。

1846年，第一诊所接生了4010名婴儿，459名产妇死亡；第二诊所接生了3774名，105名死亡。那是每百名产妇中死亡十一人对比不到三人——相当于三十人一个班里失去三个孩子。

让这些数据成为证据的是收治规则。产妇不能选择自己的诊所：两个诊所每二十四小时轮换一次——第一天由第一诊所接收所有人，第二天由第二诊所。

所以两批产妇的构成尽可能相似了，而杀死她们的东西，生活在其中的某一个诊所里。

伊格纳兹·塞麦尔维斯于1846年7月加入第一诊所，时年二十八岁。那一年距今大约七代人：从你算到你父母，再从他们算到他们的父母，一直数下去。

他的方法就是这个故事的全部奥妙：怀疑某个原因，把它去掉，看数字是否变化。过度拥挤是流行的解释，所以他计数，发现第二诊所反而更拥挤。瘴气论接踵而至，但两间诊所坐落在同一栋楼的同一条街上。

然后是一个更奇特的可能。每当有产妇濒死时，一个牧师会穿过第一诊所走到她身边，前面有个男孩摇着铃铛引路。塞麦尔维斯怀疑铃声是否把其他产妇吓得病倒了，于是让牧师走一条安静的旁路。什么也没有改变。

有一个事实拒绝符合任何解释：那些在来医院途中分娩的产妇——在门口或人行道上——几乎从不患上这种发热。她们没有干净的床铺，没有医生，也没有药物。

他能排除的每一个原因都排除了，差距依然存在。这让他想到了一个他从未当作原因的因素：做工作的人。

1847年3月，一位同事去世了。雅各布·科莱茨卡教解剖学，他的日常工作是尸体剖检——在人死亡后仔细打开身体，查明死因。在一次剖检中，一名学生的手术刀滑脱，割破了科莱茨卡的手指，几天之内他就死了。

塞麦尔维斯读了他朋友的尸体报告。体内的损伤与他一具具看过的产妇遗体完全吻合——但科莱茨卡从未生过孩子。他和那些产妇唯一的共同点是接触过尸体。

1840年代的医学生每天早上解剖尸体，然后爬上楼梯去检查待产的产妇——在途中冲洗一下手，或者根本不洗。助产士从不进入解剖室。

一个刚刚分娩完的产妇体内有一处大面积的裸露伤口——胎膜剥离后的创口。根本不需要哪把手术刀滑脱；伤口本来就敞开着。

所以有什么东西从死去的身体里，经由医生的手，传入了活着的产妇体内。塞麦尔维斯说不出那是什么，但他知道怎么阻止它。

他的论证起点是医院里每个人都知道但没有人在意的一件事：从解剖室里出来的手，有味道，而肥皂和水洗不掉那种味道。它能持续几个小时。

你可以在十秒钟里自己验证那个尴尬的部分。摸一瓣切开的洋葱，用肥皂洗，然后闻你的手。

这给了塞麦尔维斯一条清晰的推理：洗手之后手上仍残留着某种东西，而气味证明了这一点。所以他需要一种能杀死这种气味的洗涤剂。

他选定漂白粉——一种白色粉末，和你水槽下面的漂白剂有关。今天我们称之为消毒剂；他只确认一碗这东西能去掉手上的气味。从1847年5月起，每个进入第一诊所的人都要用漂白粉搓洗双手，直到闻不到楼下的气味为止。

「如果你的手看上去干净，它们就是干净的。」

检查那些医生用普通肥皂和水洗过的手。没有污渍，没有痕迹，放大镜也找不到任何东西。唯一的信号是气味，而气味意味着某种物质正在到达你的鼻子——数量之少，肉眼根本看不见。正是这种不可见的量，在每九个产妇中杀死了一个。看不出来并不意味着不存在。

他从不假装自己知道他在清除的是什么。他称之为「尸体微粒」——一个标签，而非解释。他拥有的是一条规则，和一套检验它的方法。

漂白粉碗于1847年5月中旬出现，诊所自己的登记册显示了接下来发生的事：4月，每百名产妇中死亡18人；6月是2.2人；7月是1.2人。

到1848年全年，每百名产妇中，第一诊所死亡1.27人，隔壁的助产士诊所死亡1.33人。一个持续了数年的差距，在六周内消失了——而整个建筑里唯一新增的东西，就是一碗白色粉末。

洗手液有效，统计数字证明了这一点。让其他医生仿效才是困难所在。

他要求医生同时接受两件事。第一，产褥热只有一个病因——而当时的主流医学教导说，每种疾病各有各的原因。第二，更糟的是：他们自己多年来一直在手上携带着这个病因。

约翰·克莱因管理第一诊所，1849年3月他拒绝续约他的年轻助理。职位给了卡尔·布劳恩，后者后来发表了一张产褥热的三十种可能原因清单。塞麦尔维斯排在第二十八位。

塞麦尔维斯自己也没帮上什么忙。十四年间他几乎没发表什么——所以关于他所谓的传言满天飞，而他的实验成果却无人知晓。他的书于1861年出版，笔调愤怒，读起来更像控诉而非论证。

证据在1849年和1861年一样有力。缺少的从来不是证据，而是一个解释。

塞麦尔维斯于1865年7月30日被送入维也纳城外的一家精神病院，两周后在那里去世，年仅四十七岁。死因是他手上的一个感染伤口——正是他花了十八年试图防止的那种感染。他是如何受的伤仍有争议，最戏剧化的版本恰恰证据最少。

两年后，英国外科医生约瑟夫·李斯特发表了一种他称之为「抗菌法」的不同手术方式。它意味着将双手、器械和伤口浸泡在碳酸中，以杀死存活于其上的任何东西。他在1867年的结果令人瞩目，这一次外科医生们仿效了。

李斯特一直在读路易·巴斯德。1879年，巴斯德在一名患产褥热的产妇的血液中找到了罪魁祸首。那是一种微生物——一种远比任何眼睛能看到的都小的生命体，像珠子一样成串生长。大约七十个并排才有一根头发那么宽。

那就是手上的东西。塞麦尔维斯已死去十四年，而他的教诲从头到尾都是正确的。

他的对比实验可以在厨房里大约一周内重建。

两组，其他一切完全相同，只在一个方面不同。这就是整个设计。

⚠ 袋子一旦密封后就永远不要打开：霉菌孢子吸入后让人不舒服，有些人反应很糟糕。把整个密封的袋子扔掉，并先向大人确认。

洗净的切片就是你的对照组：你什么都不改变的那个版本，好让另一个有所比较。数每片上的霉斑，或者记录第一批霉斑出现的时间。如果两片同时出现，说明你的手并不比面包更脏。

塞麦尔维斯从来不知道那些手上有什么，有些细节他也弄错了：发热也会在活着的患者之间传播。但他给出的教诲是正确的——在任何人开始解释它之前，它正确了二十年。

隐藏在显而易见之处的是：他从两个只在一个方面不同的群体中识别出了一个不可见的病因，去除了这个因素，然后观察差异是否消失。今天的每一种药物，都用同样的方法在测试。

所以维也纳的那两扇门从来都不是真正的问题。问题是：当你说不出背后的原因时，两个群体之间的差异能否作为证据？塞麦尔维斯用一个碗的粉末和一张统计表回答了这个问题——第一诊所的产妇们停止了死亡。

觉得有用？保存下来。

打印复制分享分享此文章电子邮件WhatsApp复制链接其他应用…电子邮件GmailOutlook个人 — outlook.com, hotmail.com, live.comOutlook工作或学校 — Microsoft 365Apple Mail / Outlook桌面打开你的默认邮件应用儿童科学 — https://science.ocaho.com/articles/how-a-doctor-found-an-invisible-killer`
    },
    hero: `images/how-a-doctor-found-an-invisible-killer/7ef52e03a4.webp`,
    images: [`images/how-a-doctor-found-an-invisible-killer/735c18402e.webp`, `images/how-a-doctor-found-an-invisible-killer/415a30c378.webp`, `images/how-a-doctor-found-an-invisible-killer/ed4404887b.webp`],
  },
  {
    id: `how-a-touchscreen-knows-your-finger`,
    category: `biology`,
    date: `2026-08-10`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `How a Touchscreen Knows Your Finger?`,
      zh: `触屏为什么知道你碰了哪里？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `冷天里你戴着手套划手机，屏幕毫无反应。脱掉手套用手指一碰，手机立刻亮了。玻璃受到了一样的推力，那屏幕到底在检测什么？`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `天很冷，你的手机震动了，你戴着手套的拇指划过去——没有反应。你用力再划一下——还是没反应。于是你用牙齿咬下手套，用裸露的手指点一下——手机立刻亮了。玻璃受到的推力两次都一样。那么屏幕在检测的如果不是推力，是什么呢？

它在检测消失的电荷。屏幕不断地朝自己发送微弱的电荷脉冲，然后统计有多少到达。你的手指会截取其中一部分。羊毛则一丁点都不会截走。

你身体里大约三分之二是水，而且都不是纯水。盐溶解在全身各处，而溶解的盐会分解成带电的微粒。这些微粒可以移动，所以电荷能在你身体里流动。

任何电荷能流经的东西都是导体，而你就是一个很好的导体。任何电荷不能流经的东西都是绝缘体：羊毛、棉布、皮革、干木头、塑料、玻璃。

现在就在自己身上验证一下。用指甲尖轻触屏幕，但让皮肤不碰到玻璃——没反应。向前滚手指，直到指腹落在玻璃上——屏幕立刻有了响应。

指甲是角蛋白——构成毛发和爪子的坚硬死物质。死而干燥意味着没有盐水的盐水，没有盐水就意味着没有电荷的通路。你每根导体末端都套着一个小小的绝缘体。

所以屏幕把世界分成两堆。判断哪一堆正在接触它、以及它的位置在哪里——这才是更难的一半。

玻璃下方有两层极细的金属条：一排横的，一排竖的。它们交叉但互不接触，之间隔着一丝透明塑料。

用来把电荷引入装置的金属条叫电极。你手机里的电极是氧化铟锡——一种硬而透明的涂层，薄到一定程度时既能导电荷又能透光。可以叫作「透明金属」。

电极之间大约隔5毫米（0.2英寸），这个间距是经过设计的。一个平放的指头形成大约8毫米（0.3英寸）的接触点，所以你的手指总是盖住两种电极各两根。屏幕通过比较它们，把你的位置判断在两根电极之间而不是正上方。

竖十四行，横三十行——这就是你的手机对你全部的感知图景。

这个排列什么都还感觉不到。必须向这些交叉点「问」一个问题。

这个问题是一个电荷脉冲。玻璃边缘的一个芯片——触摸控制器——沿着横排发射一个脉冲。每当横排经过竖排时，一小部分固定量的电荷穿过间隙落到竖排上。控制器统计接收到的量。

为什么电荷要穿过间隙？因为它不能安静地处在自己的电极内。它向周围空间伸出手——那种无形的伸展区叫电场。带上电荷的横排的电场向上穿过玻璃隆起，弯曲，再向下落到竖排上。

当没有人触碰时，每次到达每个交叉点的电荷量都相同。手机开机时控制器测量那四百个数字，把它们记下来。

你静止时的屏幕就是一张预期的数字网格，整天被反复检查——直到有什么东西让其中一个数字变得不对。

你做到了。落在玻璃上的指尖进入了电场在表面上方隆起的那部分电荷从横排前往竖排的路上突然有了一个更好的去处。

它涌入了你的身体，再也没有回来。你大得多了：一个成年人体内持有的电荷量大约是那些交叉点的一百倍。

同样的交叉点，两次。左边：所有电弧都到达竖排。右边：指尖截流了一部分。所以竖排收到的电荷少了。控制器找到那个交付比承诺少的交叉点，检查它的邻居来判断缺额偏向哪一侧，然后在那个位置标一个点。然后它重新扫描整个网格——每秒大约120次。在一次心跳之间，你的手机已经把每个交叉点测量了大约九十次。

点落在缺额最深的地方，所以轻轻一抹和使劲一戳留下的印记在同一位置。

把这条因果链倒过来想想，注意哪些事从未发生过。没有哪个步骤测量了推力，也没有哪个步骤测量了热量。手机屏幕里没有任何温度计生。

「触摸屏是通过感知指尖的温度来工作的。」

如果热量是关键，指甲也应该工作——而你已经证明了它不行。指甲的温度和它后面几毫米的皮肤完全一样，屏幕响应一个而忽略另一个。2010年，韩国人第一次带着这样的手机过冬。那里的购物者发现一根小冷香肠隔着手套使用效果极佳，便利店里被抢购一空。香肠是冷的、死了的、咸的——而咸是唯一一个真正重要的条件。

所以整个检测只有一个问题：玻璃附近有没有导体？

这让手套变得真的很奇怪。羊毛是绝缘体，没错，但玻璃也是绝缘体——而电场毫不费力地穿过玻璃。

答案是距离。电场在产生它的电极旁边最强，向各个方向迅速减弱。屏幕上方的隆起就像一道低低的波纹。往上一毫米，就几乎什么都不剩了。

手机正面的玻璃大约0.5毫米（0.02英寸）厚——比你刚才敲过的指甲还薄——即便如此厚度也已经让设计师损失了一部分可测量的信号。

现在叠上一只针织手套：一到两毫米的羊毛，加上羊毛和皮肤之间的滞留空气。你的手指的导电性没有任何变化——它只是被停在了波纹之外。

有些手机在显示菜单里藏着一个「手套模式」。它对羊毛不做任何事。它只是提高灵敏度，直到一个更微弱的偷取仍然能被识别。

这就解释了例外情况：一次性外科手套只有十分之一毫米厚的拉伸橡胶，手机几乎感觉不到它。冬天卖的导电手套指尖织进了导电线，把偷取效应传到你皮肤上。

所以手套什么都没挡住——它只是把你隔远了一毫米。这就引出了一个明显的问题：既然隔着东西这么麻烦，干嘛要把屏幕做得这么挑剔？

以这种方式测量电荷的屏幕叫电容屏，以电容命名——电容是一个物体能储存的电荷量。1965年——大约你祖父母出生的年代——埃里克·约翰逊在英国马尔文皇家雷达研究所公布了一台这样的屏幕。他是为空中交通管制员设计的——他们的手总是很忙，目光也不能离开屏幕。

六年后，赫斯特发明了完全不同的东西。他是橡树岭国家大学的物理学家，在肯塔基大学教书，被纸质图表淹没了。1971年他创办了一家公司来卖他的方案：两层薄纸被极小的隔板隔开，按压时就会互相接触。这类屏幕叫电阻屏，以电阻命名——它响应推力而不是偷取。所以它响应任何东西：一支铅笔、一只指甲、一只雪地里的戴手套的手。

他的第一台机器是实心的，公司花了大半个十年才做出透明的。此后，按压式屏幕在各地胜出并统治了35年——在售票机、超市收银台和手持游戏里，让你按到你感觉到它们变形为止。

击败它们的是多点触控——同时追踪两根手指。1999年，韦恩·韦斯特曼在特拉华大学完成了关于这个问题的博士论文，六年后苹果收购了他的公司。按压式屏幕上的两次按压会平均成一个模糊的答案。四百个交叉点分别计数，给出四百个答案。

你在测试手机会在多厚时不再相信你。一个透明聚乙烯三明治袋就够了。

⚠ 手机和水是天敌，所以保持干燥——在借用手机前先问主人。

大多数手机在三到四折（八到十六层）时放弃。锡箔铅笔第一次就能成功——它完全不像手指：硬、冷、干燥、毫无生命。它有的是从玻璃到一只充满盐水的完整通路。

回到冰冷的街道和手中震动的戴手套的手机。屏幕没有冻结，也没有忽略你。它在九十次心跳之间读了四百个数字九十次——发现每一个都和预期一样。

隐藏在显而易见之处的是：那些透明金属电极被封在玻璃下方。屏幕的任何部分从未接触过你的皮肤——这部手机或其他任何手机都是如此。你的手机对指尖的了解，全部是通过一个只有电场才能穿越的间隙获得的。手套只是把这个间隙多隔了一毫米——超过了电场所能跨越的范围。

觉得有用？保存下来。

打印复制分享分享此文章电子邮件WhatsApp复制链接其他应用…电子邮件GmailOutlook个人 — outlook.com, hotmail.com, live.comOutlook工作或学校 — Microsoft 365Apple Mail / Outlook桌面打开你的默认邮件应用儿童科学 — https://science.ocaho.com/articles/how-a-touchscreen-knows-your-finger`
    },
    hero: `images/how-a-touchscreen-knows-your-finger/a8be9c7497.webp`,
    images: [`images/how-a-touchscreen-knows-your-finger/bf278da84a.webp`, `images/how-a-touchscreen-knows-your-finger/1e1e985fbe.webp`, `images/how-a-touchscreen-knows-your-finger/843973b1b4.webp`],
  },
  {
    id: `how-a-young-sunflower-follows-the-sun`,
    category: `biology`,
    date: `2026-08-10`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `How a Young Sunflower Follows the Sun?`,
      zh: `向日葵为什么小时候会跟着太阳转？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `一排年轻的向日葵在早晨齐刷刷地朝向东方，到了下午又转向西方。半夜你拿手电筒去看——它们已经又转回东边了。是谁在转动它们？它们怎么会知道太阳接下来会做什么？`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `清早走过一片年轻的葵花田——每一朵花盘都朝东，迎着你走来。午饭后再回来——整片田都转向了西方。这些你可能还想象得到。现在半夜拿着手电筒回去：每一个花盘都已经转向东方了——在黑暗里，转向一个几个小时后才存在的光源。那么是谁在转动它们？它们怎么知道太阳接下来会做什么？

向日葵没有肌肉。它身体里没有任何东西能拉、能推、能扭。一棵年轻的葵花之所以能跟着太阳走过天空，靠的是植物唯一能做的运动方式：生长——不均匀地生长。

从茎开始，因为运动就发生在那里。花盘不过是一个乘客，坐在一根形状不断变化的茎上。

茎由细胞构成——细胞是一切生命体的微观基本单位。在花盘正下方，在茎最年轻的那一段里，那些细胞仍在伸长：吸收水分，拉长，把花盘往上推。

把那段茎想象成两座并排的砖塔，一座朝东，一座朝西。往东边的塔上多砌一块砖，这对组合就不再站直了：它向西倾斜——远离更高的那一侧。

这就是全部的奥妙，它有一个正式的名字。向日性，来自希腊语的「太阳」和「转向」。向日葵从不旋转——它弯曲，它通过建造来弯曲。

直到现在，没有人能说清楚哪座塔在什么时候砌砖。

答案是用一支毡头笔找到的。2016年，加州大学植物科学家哈戈普·阿特米安用墨水在年轻葵花茎的东侧画了一排点，又在西侧画了一排点。然后他让一台相机对着植物，记录了好几天。

在快进的画面上，这些点互相分离。每一对点分开的距离记录着那一侧伸长的程度和时间。

从日出到日落，东侧的点分开的比西侧快。东塔在领先，所以花盘向西倾斜——几乎和太阳横穿天空的速度完全一致。一个弯，跨越了夏季白天十二个小时。

一棵年轻葵花的花盘一小时走多远。

时针一小时走三十度，所以花盘的速度是它的一半。

然后太阳落山了——模式逆转了。整个夜晚，西侧的点分开的更快，花盘缓缓转回东方。

东侧西侧花盘白天：东侧伸长更快；东侧西侧花盘夜晚：西侧伸长更快——哪座塔砌得更快，花盘就向反方向倾斜。茎的每一侧轮流失伸长，花盘顺势而行。夜班的节奏才是奇怪的部分。

一棵在午后向西漂的植物，可以简单地归因于它在倾向最亮的东西。但在黑暗中没有东西可以倾向——花盘照样移动，预测着一个尚未发生的日出。

你自己也带着一个昼夜节律钟：你细胞里的一个化学计时器，大约以二十四小时为周期运行——不管你是否能看到天空。现在试试：不看钟表或屏幕，说出你认为现在几点了——你多半能说对，误差在半小時內。

阿特米安的团队通过移走葵花假装的那个目标来测试它的钟。他们把正在跟踪的植株搬进室内，天花板下固定一盏灯。花盘持续东西摆动了几天——在没有任何东西移动的房间里。

然后他们挂上了可以在天花板上移动的灯，制造他们可以设置任意长度的「白天」。二十四小时，植株准确跟踪。拉到三十小时，它们就乱了——向东的摆动在不规则的时间到来。

所以不是太阳、而是钟决定了下一侧该伸长。一个如果总跟太阳一致的钟是不可见的——拉长白天，它就大声地不一致了。第一个钟就是这样被抓住的。

一株体内带钟的植物听起来像是现代发现。最早的证据近三百年前就出现了——但发现它的人不敢相信。

1729年——距今大约十代人——法国天文学家让-雅克·德奥尔图·德密在看含羞草。它是那种白天展开叶片、傍晚合拢的室内植物。他把它关进了一个暗柜子里继续观察。叶片继续展开和合拢——完全按时间表——在全黑中。

德密面前就摆着答案，但他直接越过了它。他提出植物可以不用看见太阳就能感知太阳。没有人能描述这样一种感知——但这并没有阻止人们去寻找它。1758年，亨利-路易·杜豪迈尔·杜莫塞在地下室重复了一切，排除了温度作为隐藏信号的可能。节律照样继续。

那个错误的转向并不愚蠢——它是谨慎的。总还有另外一个你没有排除掉的隐藏信号。

关门的事发生在1832年，由瑞士植物学家奥古斯丁·皮埃尔·德·堪多来完成。他在不暗的灯下养了一棵含羞草，准确地测量了节律。它运行在略短于二十四小时的周期上——不是二十四小时。任何偷偷跟着太阳的东西都会保持太阳自己的时间；一株植物自己装的钟走得略快。

一株向日葵每天歪两次茎需要消耗能量——只有当转向有回报时才划算。

叶子通过光合作用喂养植物——利用光、水和空气组装糖的技巧。一片正对太阳的叶子捕获最多的光；侧对它几乎什么也捕获不到。跟踪让植物整天用叶子正对太阳。

阿特米安的团队算过这笔账。每天晚上他们都把花盆转一下：一半转过半圈——所以那些植物醒来时面向错误的方向，花一整天艰难地追赶。另一半转过一整圈——同样的操作，相同的最终位置。几周后，转过半圈的植物少了大约十分之一的叶子。

所以这笔摆动是有回报的。它换来叶子，而叶子是葵花大到足以开花的唯一途径。

向日葵不会永远长高。当花盘准备开放时，下方的茎停止伸长，充满木质素。木质素是把柔韧的绿色茎变成近似木材的硬棕色的物质。

砖用完了。两座塔都不能再长高，日常的摆动最终停止了。它们停在向东那一端——因为东边是每天晚上花盘停下的方向。

「向日葵整个夏天都跟着太阳转。」

只有年轻的才跟着任何东西转。这种转向完全依赖于一根还在伸长的柔绿色茎——而一株正在开花的葵花的茎又硬又定型了。看一片炎热午后盛开的葵花田：它们永远面向东——阳光打在每个花盘的背上。那幅整个花田一起摆动的著名照片是真实的——只不过它发生在几周以前，当花盘还是绿色花蕾、没有人在拍照的时候。

面向东固定不动被证明非常值钱——而这个理由在黎明到来。

黎明时分太阳刚露出地平线，一个朝东的花盘立刻被照亮——而一个朝西的花盘还在它的阴影里。

蜜蜂对此有意见。同一组科学家把盆栽葵花反过来朝西，数到来的昆虫。朝东的花盘吸引了大约五倍多的传粉者——那些把花粉从一朵花带到另一朵花、让葵花得以结籽的昆虫。对着朝西的花盘照一台便携式加热器，蜜蜂又回来了。主持实验室的斯泰西·哈默在2016年总结了发现：蜜蜂喜欢温暖的花。

一朵冷的花对熊蜂来说代价很高——它必须先振动飞行肌肉热身才能飞。一朵阳光下的花就是岩石上的一顿热早餐——蜜蜂据此做出选择。

窗台上的植物做的是一个简化的版本：朝着一个从不移动的光歪斜。做上标记，转动它——它就重新面向反方向生长。

⚠ 在别人的植物上画线前先询问，用软头笔。一根被压碎的茎永远不会恢复——主人也会注意到。

茎会朝窗户的方向摆回来——你的数字解释了原因。阴影一侧的间隙比阳光一侧的间隙扩宽了更多——通常大约一毫米。这就是你自己手写下的机制：阴影一侧伸长了，茎就向反方向倾斜。

所以没有东西转动向日葵。花盘是由一根在两侧以略微不同的速度伸长的茎带动的——在黄昏和黎明两端切换。植物整天都在观察太阳——它只是拒绝等待它。

回到那片半夜用手电筒照的田里。每一个绿色的花盘都对着几小时后的日出——因为每棵植物内部的钟已经判定早晨到来，把伸长切换到了另一侧。它们身旁是上月留下的植株——3米（10英尺）高，已经长完，停在半摆之间——等着阳光温暖花盘，等熊蜂到来。

觉得有用？保存下来。

打印复制分享分享此文章电子邮件WhatsApp复制链接其他应用…电子邮件GmailOutlook个人 — outlook.com, hotmail.com, live.comOutlook工作或学校 — Microsoft 365Apple Mail / Outlook桌面打开你的默认邮件应用儿童科学 — https://science.ocaho.com/articles/how-a-young-sunflower-follows-the-sun`
    },
    hero: `images/how-a-young-sunflower-follows-the-sun/002120fc8b.webp`,
    images: [`images/how-a-young-sunflower-follows-the-sun/74a79cb9ab.webp`, `images/how-a-young-sunflower-follows-the-sun/612ade0c36.webp`, `images/how-a-young-sunflower-follows-the-sun/488752f698.webp`],
  },
  {
    id: `how-does-a-tree-lift-water`,
    category: `history`,
    date: `2026-08-10`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `How Does a Tree Lift Water?`,
      zh: `树为什么能把水从地下举到天上？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `用吸管喝水毫不费力。但如果把吸管做成三十层楼高的红杉树的高度，没有任何泵能把它灌满。树是怎么做到的？`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `把吸管插进水杯里吸。水就上来了——你几乎感觉不到用力。现在把这根吸管做到三十层楼高，顶端放一片红杉树的叶尖。没有任何泵能把这么长的管子灌满——它们都在大约十米处就放弃了，已经放弃了四百年。树却做到了——整天都在做，用的东西里没有任何活动部件。那么树有什么而泵没有？

树内部没有任何东西向上推水。根不泵水，树干也没有活动部件。水是从上面被拉上去的——被正在悄悄蒸发的叶子拉着——而它悬挂的绳子是一根水柱。

从吸管开始——因为每个人都把这部分搞反了。吸从来不抓住水，它把空气从管子里移走。

空气有重量。整个大气层压在你的饮料上向下施压——那个施压就是气压。是大气，而不是你，把你吸空了的管子里的饮料推上来的。

所以大气设定了上限——而且它很低。气压大约能支撑10.3米（34英尺）高的水柱——大约一栋三层楼房的海拔。把吸管完全排空，水就停住了。

1638年，伽利略·伽利莱描述了一个不断失败的蓄水池水泵，以及那个坚持说机器没问题的修理工。他说，在地球上任何水泵都无法把水举过十八个手臂的距离。伽利略把问题归咎于水本身——在自身重量下断裂。正确的解释在他死后两年——1644年——才到来，当时埃万杰利斯塔·托里拆利用一根密封的水银管称了大气的重量，制成了第一支气压计。空气已经用完了它的推力。

现在把一棵树和它们放在一起。海毗怡onus，2006年在加州发现的一棵海岸红杉，测得115.5米（379英尺）。

最高树到达的高度超出水泵上限多少。

高十一倍——没有泵。所以有什么东西在拉水——而拉水这个想法本身是奇怪的。

拉需要值得拉的东西。抓住绳子的一头，整根绳子跟着走。抓住一桶沙子的一头你只能抓到一把。

水表现得像绳子——因为它的形状。水分子是水的最小单位：两个氢原子连接在一个氧原子上，弯成一个浅浅的V形。那个弯使分子一端带微弱正电，另一端带微弱负电。

相反的电荷相互吸引——所以一个分子的正端被另一个分子的负端拉扯。这种微弱吸引力叫氢键。

它与分子内部的连接相比是微不足道的。在温暖的天气里，分子振动得过于剧烈，氢键根本抓不住——一个键形成，存活不到百万分之一百万分之一秒，就被撕裂了。

那种无止境的抓取和松手就是水能流动的原因：没有什么保持不动，所以分子不断滑入任何缝隙。带走热量改变了这一点。

带走足够的热量，挤推最终输了。在0摄氏度（32华氏度），振动已无法再打断这些键——每个分子都抓住了邻居。

现在角度起了作用。每个分子有两个正端可以提供，它的负端上还有两个键的空间。所以每个分子连接四个邻居。

几何是固定的。这四个方向尽可能分开——指向一个四面体的角——底面为三角形的金字塔。

当每个分子都这么做时，只有一个排列方式能奏效。分子构建六边形环——六边形——边对边连接，重复到无穷。那种规则的排列就是晶体——而六边形排列就是雪花有六个角的原因。

重要的是这部分。以固定角度握住意味着以手臂的长度握住。片刻之前这些分子还挤在每一个缝隙里——现在每个分子都被钉住了，每个六边形的中间都是空的。

每个环都有一个空的中心——同样的分子，同样的数量——但六边形以手臂的长度撑开它们——需要的空间比它们滑挤在一起时更大。

孔要占据空间。冻结一壶水——没有一个分子逃逸——所以冰的重量和水完全一样。它只是需要一个更大的壶。

膨胀约为每百份中的九份。一杯水化成一杯多一点冰。

体积增大而重量相同意味着密度变小——所以冰浮起来——总是浮到相同的深度，因为膨胀率不变。一个漂浮的方块有十一分之十二在水面以下，只有最后十二分之一露出来。

去打开冷冻室。在一个装满水的托盘里冻出的冰块，顶部鼓出一个圆顶或一根冰刺；瓶子放在里面太久会从侧面裂开。那个鼓包就是多余的空间——没有别的地方可去。

几乎所有人对漂浮都有一种不同的解释。

「冰浮起来是因为里面充满了小气泡。」

家庭制冰冰块浑浊的中心大部分是困住的空气——自来水携带着溶解的氮气和水，前进的冰把它们挤向中间——那里最后才冻。但那块冰块透明的外壳几乎不含气泡，它照样浮得很好。一块冻得足够慢、通体透明的冰浮到相同的深度。

气泡是乘客——真正举升的间隙在晶体内部，小到看不见。

所以漂浮与被冰困住的任何东西无关——而与分子如何堆叠完全有关。没有人看到那种堆叠——直到大约一百年前——但它的形状一直在落在人们的衣袖上。

每片雪花都有六个角——站在外面看雪的人都能看到。

1611年，约翰内斯·克卜勒——大约四十岁，布拉格皇帝的天文学家——看着雪在他过桥时落在他大衣上。他写了一本关于它的小书当作新年礼物问一个问题：为什么总是六个？那是在你的曾曾祖父出生之前很久了。

克卜勒猜测答案在于堆在于任何物质的最小微粒如何堆叠在一起。把炮弹或石榴籽尽可能密集地堆起来，每一颗在它那一层里都碰到六 alike others。这是一个很好的猜测——但是错的——因为冰是按氢键允许的间距堆得尽可能松的。

然后三百年几乎什么也没发生——原因并不浪漫。没有科学家能够看——仪器不存在——而分子在任何显微镜下都是不可见的。

1885年1月的一个早晨，佛蒙特州杰里科的一个19岁农场少年威尔逊·本特利把一台相机装到了显微镜上拍了一片雪花晶体。他做了一辈子——拍了五千多张照片。没有两片是一样的——每一张照片都有六个角。

证据确凿无疑。形状由什么造成仍然是猜测。

让X射线穿过晶体——它们从内部的原子层上弹开——把一个光点图案投射到照相底片上。从这些光点可以反推出排列方式。

1921年物理学家大卫·丹尼森对一块冰做了同样的事——图案是六边的。解读他的测量结果，威廉·亨利·布喇格推断出分子必须怎样排列。每个氧原子坐在一个由四个氧原子组成的四面体中央——每个六边形的中心都是空的。

克卜勒四百年之后——孔洞落在了纸上。它们引起的膨胀足以在家里测量。

百分之九是一个可以在你自家冷冻室里测量的数字。

⚠ 密封玻璃瓶中结冰可能把瓶子撑裂——所以用塑料瓶——顶部不要盖。在整理冷冻室之前问大人。

冰应该突出你的胶带大约9毫米（三分之一英寸）。量侧壁很关键：中间最终鼓成圆顶——因为它是最后冻结的——除了向上无处可去。

如果你的水深从10厘米开始，尺子应该显示的高度。

如果你量出来是6毫米而不是9毫米，看你的容器：向外斜的侧壁给了冰更大的宽度——所以它爬得没那么高。

把那个数字拿到冬天的池塘边应用。

当池塘上方的气温降到冰点以下时——表面先冻。如果冰像其他所有固体一样——那层冰会沉——下一层会沉上去——池塘会从底部开始填满。

相反冰浮在原处不动——作为盖子。

水在略高于冰点时也最重——大约4摄氏度（39华氏度）——因为在此以下分子已经开始向开放的排列展开。所以最冷的水升到顶部并在那里冻结——下方的水温保持在四度左右。

盖子阻止池塘蒸发——也挡住会把冷水再次搅下去的风。落雪是真正的绝热体：减慢热量逃逸。蛙在泥里冬眠——通过皮肤吸收氧气——鱼在冰下继续游动。浅水池可能冻实——但真正的池塘几乎从不。

所以答案一直在你的杯子里浮动。蜡烛蜡和巧克力在自身中下沉——因为冻结把它们的分子拉得更近。水冻结成六边形——每个中心都是空的——所以它需要更多的空间而不是更少。你玻璃杯里的方块和冬天池塘上的盖子是一个把戏：一种只在一个角度上起作用的键。

觉得有用？保存下来。

打印复制分享分享此文章电子邮件WhatsApp复制链接其他应用…电子邮件GmailOutlook个人 — outlook.com, hotmail.com, live.comOutlook工作或学校 — Microsoft 365Apple Mail / Outlook桌面打开你的默认邮件应用儿童科学 — https://science.ocaho.com/articles/how-does-a-tree-lift-water`
    },
    hero: `images/how-does-a-tree-lift-water/065054b639.webp`,
    images: [`images/how-does-a-tree-lift-water/2e91384b61.webp`, `images/how-does-a-tree-lift-water/05b518e707.webp`, `images/how-does-a-tree-lift-water/17b5caafc2.webp`],
  },
  {
    id: `how-sunscreen-stops-sunburn`,
    category: `astronomy`,
    date: `2026-08-10`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `How Sunscreen Stops Sunburn?`,
      zh: `防晒霜为什么能挡住晒伤？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `你往胳膊上抹防晒霜，然后它消失了。下面的皮肤看起来完全一样。似乎什么都没被挡住，然而涂了防晒霜的胳膊到了睡觉时没事，裸露的那只却变成了粉红色。防晒霜究竟做了什么？`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `你朝胳膊上抹防晒霜，它消失了。下面的皮肤看起来完全一样。阳光仍然照在上面，太阳仍然感觉炽热，你依然能数出每一颗雀斑。似乎没有任何东西被任何东西阻止了。然而涂了防晒霜的那只胳膊到晚上没事，光着的那只却变成了粉红色。

那层薄膜并没有把阳光挡在外面。它吸收了阳光中危险的那部分，然后以一种伤害不了你的形式把它交还给你。

光并不是像平缓的水流一样从太阳倾泻而出的。它是一份一份到达的。每一份是一个光子——一个不可分割的光能包。你的眼睛整天在捕捉光子，但你一个都不会注意到，因为它们以万亿为单位落下。

关于光子，有一点非常有用：它的尺寸由颜色决定。一个红色光子携带很少能量。蓝色光子能量更大。在紫光的末端之外，这些光包继续增大，而你的眼睛放弃了。那条看不到的波段就是紫外线——太阳一直在发射它。

紫外线光包能做到可见光做不到的事：落在一个活的皮肤细胞里，它会损伤储存在那里的DNA——皮肤细胞每次分裂时复制的指令手册。受损的指令被复制，就是晒伤的起点。亮度几乎不起作用：一盏昏暗的纯紫外线灯照样能把你灼伤，而一盏耀眼的红灯永远不可能。

你已经无意中验证了这件事。在一个炎热的日子里，坐在透过关闭的窗户射入的阳光里。它很亮、很热，但不灼伤。普通玻璃在进入房间之前就吞掉了几乎每一个灼伤光包。

所以危险跟你受到多少阳光照射没多大关系。重要的是每一个光包本身的大小。这就引出了一个棘手的问题：有什么东西能抓住那么小的东西？

瓶子里的一切和你身体里的一切，都是由分子构成的：原子按固定排列锁在一起的小团体。防晒霜是一层精心挑选的分子，铺在皮肤死去的表层上方——在所有活皮肤下方很远的地方。

那层薄膜薄得惊人。防晒霜的检验厚度约为0.02毫米（0.0008英寸）——大约是你头发宽度的三分之一。以这个厚度正确覆盖全身大约需要30毫升（1液量盎司）——足以装满两汤匙。几乎没有人用那么多。

最常见的分子之一是阿伏苯宗。它的形状让它恰好吞掉你看不见的光子，而几乎不吞掉你看得见的那种。这就是为什么防晒霜涂在胳膊上会消失——可见光子笔直穿过它进入你的眼睛。紫外线光子穿不过去。

所以防晒霜就是铺在活皮肤上方一根头发宽度距离的一群分子，把看不见的光包移除，让其余的一切通过。抓住一个只是开始——那些能量现在进了分子内部，它必须去某个地方。

把阿伏苯宗想象成一根弹簧。当紫外线光子击中它，光子消失了，它的能量灌进弹簧，把它拉变形。一个负载了多余能量的分子叫激发态——在物理学里这意味着承载了超过它应得的量，而不是它觉得高兴。激发态的分子不稳定，不能一直那样。

所以它弹回来了——快得荒谬：在几个万亿分之一秒内。在下一个光子到来之前它早就恢复了正常形状，这就是为什么一个分子可以整个下午一而再、再而三重复这件事。

弹簧弹回来的过程就是答案的所在。能量以振动的形式离开弹簧。分子剧烈震颤，撞挤在它周围的分子，那些分子又挤它们的邻居。那种不断扩散的碰撞已经有一个你熟悉的名字——热不过是分子之间的互相推搡。

射入光子，弹簧拉伸，弹回，化为温热——一个光子进去，一股温热的震颤出来，弹簧几乎立刻准备好再来。一个紫外线光子进去了，一股微弱的温热出来了。没有任何能量被摧毁，也没有什么被送回到它来的地方。它只是改变了形式。这引出了一个明显的异议：如果所有能量仍然在这里，为什么它突然就无害了？

因为一股温热的震颤在把能量分散给一个巨大的群体——每一份都小到不可能损伤任何东西。一个紫外线光子把它的全部负载交在一个分子身上、在一个点上、一瞬间。那种集中程度才是它能够破坏东西的原因。而温热则以完全不同的方式传递能量：一份微弱的光子进入，一根弹簧被拉伸，然后以振动的形式释放出来——同样的能量，现在散布在大量分子之间——每一份都微不足道。

那种差别不是微小的。一个紫外线光子携带的能量大约是皮肤温度下单个分子平均推搡能量的一百五十倍。被那么多份分散之后，残存的部分与已经存在的热不可区分。

「那种厚厚的白色防晒霜像一面镜子一样工作，把阳光从你皮肤上反弹开。」

2016年，柯蒂斯·科尔和两位同事把矿物防晒霜放进了一个积分球——一种收集从表面反弹回来的每一丝光的仪器。在紫外线波段，氧化锌粒子和它们的伙伴二氧化钛加起来反射了四到五个百分点。其余的被吸收并释放为热能——和阿伏苯宗的运作方式一模一样。这里确实有一面镜子，但它反射的是可见光。那正是为什么药膏看起来是白色的。

货架上的每一种防晒霜都执行着相同的转换——白色的或透明的，矿物的或化学的——它吸收紫外线光子并以热能的形式释放能量。你从未注意到额外的热源，因为紫外线携带的能量不到阳光总能量的十分之一。

人们花了长得惊人的时间才怀疑到光。

几千年来，解释都是一目了然的：太阳是热的。热的东西会灼烧。所以太阳灼伤你的皮肤。

两百年前——在你的曾曾祖父出生之前——一位伦敦外科医生兼解剖学家在自己身上验证了这件事。1820年，埃弗拉德·霍姆在强烈的阳光下坐着，一只手光着，另一只手裹在厚黑布里。布极好地困住了太阳的热量——下面的皮肤比旁边光着的手大约热了4摄氏度（7华氏度）。光着的手晒伤了。更热的那只手没有。

他还把手放在比任何浴池都热以上的空气中——毫发无伤。他唯一隔绝的东西是光。那年11月他向皇家学会报告了结果。热是无辜的。

给真正的罪魁祸首命名又花了六十九年。1889年，瑞典医生埃里克·维德马克把电弧灯的强烈光用棱镜展开成光谱。他用水屏滤除了热。灼伤照样出现——而且来自看不见的那端。灯光一旦穿过普通窗玻璃就完全停止了——这个结果你坐在扶手椅上就能验证。

维德马克随后用奎宁——奎宁水里的苦味物质——挡住了那个灼伤波段。他选它是因为奎宁在不可见光下会发出荧光——所以它一定在那种光里吸收了什么。一个吞掉紫外线的分子就是一种防晒霜——而维德马克在任何人把它装瓶售卖之前四十年就已经有了一种了。他的测试也足够便宜，可以重复。

你既不需要电弧灯也不需要霍姆的耐心就能看到这一切在发生。便宜的纸替你测量。

报纸在阳光下逐渐变黄——因为紫外线光子分解了木质素——把粘合木纤维的天然胶水。保护一个区域它就能保持浅色。

⚠ 选一个无风的地方，把角压牢，把任何东西放在室外好几天之前先问大人。

裸露的报纸和干净塑料片下面的区域都会明显变黄。防晒霜覆盖的区域应该接近硬币下那个小圆片的白色。每一片接受了相同的热和相同的可见光。区别只有那些没有人能看见的光包。

还有一件事值得注意——只有当你每天早上不重新涂抹时你才会发现。

每个人都知道防晒霜每隔几个小时就得重涂——每个人都假设它擦掉了或洗掉了。很多确实是。有些损失其实没有任何人触碰它。

一根拉伸了万亿次的弹簧最终会以错误的方式拉伸。极少情况下，一个激发的阿伏苯宗分子不是弹回原状——而是断裂了——而一个断裂的分子永远不会再捕获另一个光子。有些防晒霜在一个小时的强烈日照后就损失了一半以上的阿伏苯宗。这就是为什么现代瓶子里加了稳定剂——唯一的职责就是稳住它的那些伙伴分子——这就是为什么配料表那么长。

所以那层看起来什么都没做的薄膜，一直在悄悄地被消耗。它内部的每一阵微弱温热，都标记着一个紫外线光包击中了一根弹簧而不是你的皮肤——而那些弹簧中有一些在与光子的碰撞中没有幸存。这就是你补涂时补充的东西：有一部分被擦掉了——其余的被消耗在它唯一能做的工作上了。

觉得有用？保存下来。

打印复制分享分享此文章电子邮件WhatsApp复制链接其他应用…电子邮件GmailOutlook个人 — outlook.com, hotmail.com, live.comOutlook工作或学校 — Microsoft 365Apple Mail / Outlook桌面打开你的默认邮件应用儿童科学 — https://science.ocaho.com/articles/how-sunscreen-stops-sunburn`
    },
    hero: `images/how-sunscreen-stops-sunburn/b5e3b4f8b0.webp`,
    images: [`images/how-sunscreen-stops-sunburn/32d4e31fc1.webp`, `images/how-sunscreen-stops-sunburn/4d90c1be4e.webp`, `images/how-sunscreen-stops-sunburn/798d0e3174.webp`],
  },
  {
    id: `how-we-know-what-stars-are-made-of`,
    category: `astronomy`,
    date: `2026-08-10`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `How We Know What Stars are Made of?`,
      zh: `我们怎么知道星星是由什么做的？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `没有人去过恒星，也没有人带回过哪怕一勺样品来化验。但天文学家非但不会耸肩说不知道——他们会给你一张按顺序排列的元素清单。这张清单是怎么来的？`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `今晚出去挑一颗星。没有人去过它。没有人带回来过哪怕一勺样品来化验——也永远不会有人做到。但如果你问天文学家那颗星是由什么构成的，你不会得到一个耸肩。你会得到一张清单，有顺序，有含量。这张清单从哪里来？

从光——而且只从光。一颗恒星太远，无法前往。但它向各个方向都发出光，其中极小一部分进入你的眼睛。只要你足够仔细地阅读那束光，它就带着一张成分表。

太阳光看起来是白色的。它实际上是所有颜色同时存在，密密地挤在一起，你的眼睛放弃了分辨，把混合物叫作白色。雨把它们拆分开来：每一滴雨滴内部的折射以略微不同的角度偏转每种颜色，把它们展开。棱镜——一块玻璃楔子——在室内做同样的事。按顺序展开的所有颜色，整体就叫光谱。

现在验证一下。在手机上的一块白点区域滴一滴水，然后从上方往下看。那滴水充当透镜，白色分离成红、绿、蓝三个点。那里从来就没有什么白色。

七代人之前，一位巴伐利亚玻璃制造商约瑟夫·冯·弗劳恩霍费比之前任何人都更仔细地展开太阳光。他不观星。他制造灯具，灯光给他提供一条明亮的黄色条纹来测量他的玻璃。1814年他在阳光里找那条条纹——却发现几百条暗条纹取而代之。

弗劳恩霍费尔记录了它们的位置，然后把他的棱镜对准其他恒星——发现了不同图案。他三十九岁去世，至始至终没有明白一条暗条纹意味着什么。那些条纹是真实的、固定的，但还没有人能解释是什么切出了它们。

原子是保持物质身份的最小单位——它绝大部分是空的空间。一个沉重的核心在中间，周围是电子——微小微粒，核心的质量是它们的几千倍。

电子不能停在离核心任意远的地方。想象一把梯子。它要么站在最下面一阶，要么站在上一阶，或是再上一阶。它永远不会悬在两阶之间——因为中间没有任何东西可以站。每一个被允许的高度是一个能阶，梯子的各阶之间间距不均匀：底部间隔较密，高处间隔越来越远。

所以把电子向上抬一阶需要消耗固定数量的能量。不是大约那么多，恰恰等于要跨越的间隔的大小。

光不是平缓流动的水流。它是一份一份到达的，一份就是一个光子。每个光子携带固定数量的能量，这个数量就是你的眼睛所识别的颜色。蓝光子比红光子携带更多。

现在把两个想法结合起来。光子到达原子时，一个问题决定了全部：这个光包携带的能量，是否恰好够把电子向上抬一阶？如果是，原子整个吞下它，电子上升。如果它携带太多或太少的光包，就径直穿过不被察觉。

元素是由同一种原子构成的物质：氢、铁、氦。每一种元素都把它的能阶设在不同的高度，所以需要不同大小的光包。氢吞氢的颜色，铁吞铁的颜色——没有两张清单是一样的。

底部的大跳跃需要很多能量——只有蓝色光子才负担得起。高处的小跳跃需要较少能量——红色光子就够了。让白光穿过一团单一元素——它射出时有少数精确的颜色被移除了。

这就是一颗恒星对自己光做的事。光是在内部深处制造的——气体在那里被挤压和燃烧——它一开始拥有所有的颜色。为了逃逸，它必须穿过恒星的大气层——一层远为较冷的气体——在那里，上面的每一种元素只从光束中取走它自己的颜色。到达你眼睛的是剩下的部分——被切出了细细的条纹。每一条缺失的条纹叫吸收线，它的位置标识出是哪种元素切掉了它。

到1859年，在海德堡，罗伯特·本生和古斯塔夫·基希霍夫一直在蒸发已知物质——每一种都发出自己特有的亮彩色线条阵列。那年10月基希霍夫把过程反过来——让一束强烈的白光穿过装满钠的火焰——钠就是你吃的盐里的物质。钠减去了黄色而不是加上它——一条暗条纹出现在了太阳光本来就有暗纹的位置。

气体恰恰移除它放出的颜色——所以太阳含有钠。任何人拿着一张棱镜就可以开恒星的成分清单了。但还没有人能说出每种元素有多少。

这是困扰了所有人六十年的陷阱：要吞掉一种颜色，电子必须已经站在正确的能阶上。

人眼能看到的氢的颜色，是由电子从第二阶向上跳跃产生的。停在最下面一阶的电子无法做出那些跳跃——它需要的光子是紫外线——而紫外线对我们不可见。在一颗表面温度接近3000摄氏度（5400华氏度）的恒星上，几乎每个氢电子都坐在最下面一阶。一颗恒星可能充满了氢，却几乎不在它的光上留下任何痕迹。

升高温度，电子被撞上升。现在有相当一部分站在第二阶上——准备就绪——氢的谱线变得又黑又粗。

所以一条谱线的黑暗度同时承载了两个信息：元素的丰度，以及它的原子中有多少已经准备好吸收。铁的谱线在冷星中很重——原因是第二个。所有人都把它当作第一个读了。

把这两个量分开，耗费了一位二十四岁年轻人的心血。1925年，塞西莉亚·佩恩在拉德克利夫学院完成博士论文——因为哈佛不允许女性获得博士学位——她整天读着哈佛的照相底片。她计算了每种元素得多丰富才能让一条谱线在那个温度下看起来像它实际那么黑。

铁、钙、镁、硅和钛在她的数据中大约处于同一水平。氢比它们高出了大约一百万倍。

每一位资深天文学家都希望恒星像地面的土壤一样。最有声望的亨利·诺里斯·拉塞尔在1925年读了她的草稿——告诉她氢的数字明显不可能。

她还是发表了——在她自己的数字旁加了一句话：「这些元素在恒星大气中推断出的巨大丰度几乎可以肯定不是真实的。」

四年后拉塞尔用不同的仪器研究这个问题得到了同样的答案。他在印刷物中承认她的测量在自己之前是最重要的。这个结果以他的名义传开了。她的数字是对的。

取太阳大气的一万个原子，把它们分类。

太阳一万个原子分类的结果。最后一堆是其他所有元素的总和。

那是表面温度5500摄氏度（9900华氏度）——而几乎每一颗恒星都有大致相同的比例。让一颗恒星的光谱看起来不同于另一颗的，主要是温度。

「太阳是一个巨大的火球。」

火是氧抓住燃料不放。重新分类那些太阳原子——大约只有五个是氧。那里基本上没有东西可以抓。不管是什么维持着太阳燃烧——发生在我们能观测到的层次之下——而且不需要氧。

这一切都是从彩虹中的空白处读出来的——而从始至终没有人离开过地面。第一步你可以在厨房的餐桌上完成——用一张你正要扔掉的盘片。

一张CD的光滑表面有比你的眼睛能分辨的更细的沟槽。它们通过衍射把光展开成光谱——和雨滴的折射达到同样的结果。你已经拥有一台分光镜了。

⚠ 永远不要把盘片对准太阳——或者对准太阳正在照进的窗户。聚焦的阳光射进你的眼睛——和听起来一样糟糕。

发光的灯丝给你一条连续的彩带：每一种颜色，没有缝隙。手机给你三条分开的条纹——红、绿、蓝——之间有黑暗。你的手机从来不制造白光——它产生三种颜色，让你的眼睛完成工作。你没有碰任何一盏灯就区分了两种光——天文学家把这叫作光谱学。

它曾经发现了一种没有人曾经在地球上收集过的东西。1868年，天文学家在日食期间观察太阳边缘——发现了一条明亮的黄色谱线，不属于任何已知物质。诺曼·洛克耶和化学家爱德华·弗兰克兰德提出了唯一合理的解释：它属于一种没人操作过的元素。他们以希腊语的太阳把它命名为氦。二十七年过去了，才有人在这里收集到它的样本。

所以，没有人去过恒星——也没有人需要去。每一颗恒星都在不断向所有方向发送自己的样本。它到达时是带有缺失片段的光——而缺失的形状标识出是什么切掉了它。那张清单一直在天空中悬挂着——只需要有人愿意把一条彩虹检查得够仔细，注意到缺失的部分。

觉得有用？保存下来。

打印复制分享分享此文章电子邮件WhatsApp复制链接其他应用…电子邮件GmailOutlook个人 — outlook.com, hotmail.com, live.comOutlook工作或学校 — Microsoft 365Apple Mail / Outlook桌面打开你的默认邮件应用儿童科学 — https://science.ocaho.com/articles/how-we-know-what-stars-are-made-of`
    },
    hero: `images/how-we-know-what-stars-are-made-of/0176090a81.webp`,
    images: [`images/how-we-know-what-stars-are-made-of/dc686d62f6.webp`, `images/how-we-know-what-stars-are-made-of/f299c1568b.webp`, `images/how-we-know-what-stars-are-made-of/ce913ebfac.webp`],
  },
  {
    id: `how-your-phone-knows-where-it-is`,
    category: `technology`,
    date: `2026-08-10`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `How Your Phone Knows Where It is?`,
      zh: `手机为什么知道自己在哪？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `你降落到一个从没去过的小镇，手机也是。打开地图，两秒后一个蓝点准确地落在你所在的位置。没有人输入任何信息，手机也没有问任何人是哪里。这个蓝点是怎么来的？`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `你降落到一个你从没来过的小镇——你的手机也是。你打开地图，两秒钟后一个蓝点出现了，精确地坐在你头顶上。没有人输入任何信息，手机也没有问任何人它在哪。那么那个蓝点是从哪来的？

它来自接听。在你头顶极高处，一队卫星正在不停地对任何人喊着时间。你的手机从不回答。它从那些喊声到达的早晚来判断自己在哪。

有三十来颗导航卫星在那里——编排成这样：无论你站在哪里，头顶至少有四颗。工程师把这样一队叫「星座」。每一颗在大约20200公里（12600英里）高度绕地球运转——比整个地球的宽度还要高得多。

每颗卫星上有一台永远不停的发射器。它的信息以无线电波传播——无线电波和光本质上是同一种东西，传播速度完全一样。

信息本身很无聊。它通报卫星的名字、在天空中的位置——以及整个奥妙的所在——标记出发送的精确时刻。

信息里没有任何关于你的内容——也不可能有任何。卫星向一片空旷的海洋和你的卧室天花板广播着完全相同的文字。定位你的是延迟。

手机读取信息内部标记的时刻，然后看自己的时钟记录信息到达的时刻。两者的差异就是行程时间。

无线电波每秒钟传播大约3万公里——光速——宇宙中没有任何东西比这更快。把行程时间乘以这个速度，就得到你离那颗卫星的距离。

一颗正好在你头顶的卫星到达你需要大约百分之七秒——比一眨眼的功夫还快。

这就是计时的要求之所以苛刻的原因。光在一纳秒（十亿分之一秒）里传播30厘米（12英寸）——相当于一把学校尺每纳秒。

现在试试。伸出一只胳膊看你的拇指——两把尺子远。从它反射的光离开了两纳秒之前——所以你从来都没有在「现在」看到过你的拇指。

那个距离不是一个位置。它只说明你位于一个巨大的隐形气泡的表面上——气泡中心是那颗卫星。

一个距离是海量的「不知道在哪里」。

第二颗卫星画出第二个气泡——两个交叠的气泡相交在一个圆环上。你位于那个环上——一个比刚才小得多的「不知道在哪里」。

第三个气泡把那个圆环切成恰好两个点。一个在你的街上；另一个通常在遥远的太空里——手机毫不犹豫地把它排除。

从距离推算位置叫三角定位。它不需要地图也不需要路标——只需要已知的中心和已知的距离。

三颗卫星，三个距离，一个位置。这就能定出位置了——只不过每一个距离都来自一次减法，而减法的两个时钟里有一个在你的口袋里。

你的手机用一块石英晶体计时——一片电流推动时会稳定振动的矿物切片。

那块时钟每时每刻离准确时间有多远，就是它的时钟误差——没有人知道这个数——包括手机自己。

一块便宜晶体不是什么丑闻。它很小，足以告诉你现在四点半。

仅仅一纳秒误差就能把你挪走一把尺子的长度。一毫秒误差就能把你挪走300米（1000英尺）——足以把你的蓝点放到错误的街道上去。一块普通石英晶体的精度远达不到这个程度。

这里就是一切得救的地方：误差是共享的。每一次距离的推算都来自于同一时刻的同一个错误时钟——所以每一个气泡都偏大了同样的量。

所有气泡都偏大了同样多——就不再交于一个点。它们彼此相交三次——围出一个小三角形。你的手机现在有三个气泡、一个三角形、而且还有不知道几点的时钟。

假设手机估计自己的时钟快了百分之一秒。它把所有三个行程时间都减去那个百分之一——气泡一起缩小——三角形跟着缩小。猜得太慷慨了——它们就缩过了对方——在另一边又打开了。

一个三角形而不是一个点——三个气泡在这里重合。同一个想法压扁成了圆圈。共享误差把三角形打开；去掉它就合拢。问题在于：一大堆读数都能把这个三角形缩成一点——每一个在不同地方。三个气泡太好满足了。

四个就不好满足了。加上第四颗卫星——整个时间里恰好有一个读数能让四个气泡的表面在单一点会合。那个读数就是正确的——而几何同时给了你的手机时间和位置。

所以手机一笔画解了两个谜题——然后一秒钟后又重新算一遍。头顶的任何东西都没有学到关于你的一点什么。

把这条因果链倒过来想想——注意你的手机从没做过什么。它从没发出过任何信号。它那部分功能只能接收。

「卫星在追踪你的位置。」

它们做不到。对话是单向下行的——手机没有对准天空的天线。星座向一个人收听和一亿个人收听广播着相同的文字——所以系统从来不拥挤，也不向任何人收一分钱跟着你到处跑的是App：一旦手机得到了蓝点，软件可以通过互联网把它发到任何地方。

那么卫星就是辉煌地简单：它们飞，它们喊时间。所有的难点集中到一件事上：那声喊必须携带精确到十亿分之一秒的时间——而任何人是怎么做到这一点的——要从一声「哔」说起。

在1957年秋天之前——你的祖父母还是婴儿或尚未出生——还没有任何人造东西环绕地球。然后苏联发射了斯普特尼克1号——它发出了哔哔声。

马里兰大学应用物理实验室的两位物理学家威廉·盖尔和乔治·魏夫巴赫在它经过时记录了那些哔哔声。它在接近时音调升高，在远离时音调降低——就像警笛一样。仅凭那一次经过的音高变化——他们就算出了它的整个轨道。

1958年3月，他们的研究主任弗兰克·麦克卢尔反过来问了一个问题：如果一个静止的接收器能找到卫星——卫星也能找到接收器。那个翻转变成了Transit——第一个由航天器构成的导航系统；它的第一颗工作卫星于1960年4月13日进入轨道。

每次只有一颗Transit卫星在头顶——所以赤道附近一艘船要等几个小时——一艘美国潜艇浮上水面伸出天线来捕捉那次过顶。Transit很慢——蓝点不可能在两秒内出现。

出路在于广播时间而不是频率。罗杰·伊斯顿在海军研究实验室花了多年时间主张搭载高精度时钟并广播它们读数的卫星。他的前两颗原型在1967年和1969年上了天。

然后一切被最乏味的理由卡住了：时钟不存在。精确到十亿分之一秒的时钟叫原子钟——不是用晶体，而是用一种特定原子的振动来计时。现在的每颗导航卫星都搭载了好几颗——有的是铷有的是铯。

还有一个奇怪的地方。轨道上的时钟比地面的时钟走得略慢一点点——这是相对论，又是一整篇单独的文章。所以这些时钟被制造得运行时略慢一丝——一上去就准了。

这个想法1958年到来的；今天系统的第一颗卫星1978年上天。让它最终运转起来的是一个更好的时钟——而运算一页纸就装得下。

四颗卫星的诀窍——压扁到一张桌上：圆圈而不是气泡——还有一个秘密数字要解。

⚠ 圆规的一条腿上有尖——尖对着纸——让大人用完没收。

你既不知道那个隐藏的点，也不知道那个数字——走的时候却带走了两者。只有正确的缩小量才能让三个圆圈重合。

数数你不知道的东西：纸上两个方向——加上秘密数字——三个未知数需要三个圆圈。你的手机有一个额外的不确定数——它离地面的高度——所以它需要第四个气泡。

回到那个陌生的小镇和两秒落下的蓝点。没有查找任何东西。没有问任何东西。四台从不知晓你名字的设备从头顶经过——每台重复着它重复了多年的那句无聊的话。你的手机——迟了百分之几秒——拦截了四份副本。

隐藏在显而易见之处的是时钟。一个在陌生国家迷路的手机看起来缺的是地图。它实际上缺的是时间——精确到十亿分之一秒。它无法查到这个时间——所以它从四个气泡中推演出这四个气泡在猜对它之前拒绝重合。

觉得有用？保存下来。

打印复制分享分享此文章电子邮件WhatsApp复制链接其他应用…电子邮件GmailOutlook个人 — outlook.com, hotmail.com, live.comOutlook工作或学校 — Microsoft 365Apple Mail / Outlook桌面打开你的默认邮件应用儿童科学 — https://science.ocaho.com/articles/how-your-phone-knows-where-it-is`
    },
    hero: `images/how-your-phone-knows-where-it-is/0b78045ce2.webp`,
    images: [`images/how-your-phone-knows-where-it-is/f29f19378c.webp`, `images/how-your-phone-knows-where-it-is/6067b429f3.webp`, `images/how-your-phone-knows-where-it-is/4404ac80fe.webp`],
  },
  {
    id: `noise-canceling-headphones`,
    category: `technology`,
    date: `2026-08-09`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Noise Canceling Headphones?`,
      zh: `降噪耳机是怎么让世界变安静的？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `飞机发动机的轰鸣灌满了机舱。你按下耳机上的一个按钮——轰鸣声像被关上了一扇门似地消失了，而旁边乘客说话的声音却依然清晰。这个按钮到底做了什么？`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `你已经飞了一个小时了，发动机的低沉轰鸣正灌满机舱。按下耳机上的按钮。轰鸣声下降了——像被关上了一扇门似地——而你旁边的乘客的声音仍然完美清晰。什么都没被堵上，什么都没被关掉。那么那个按钮做了什么？它为什么放过了那个声音？

它制造了第二种声音。耳机播放一种自己产生的噪音——形状恰好与轰鸣声相反——两个相反的声音同时到达，空气就恢复了静止。

你听过的每一个声音都是一团被推来推去的空气。扬声器纸盆向前运动，把前方的空气压得更紧，然后摆回来，让空气变稀薄。挤压、变薄、挤压、变薄——每秒好几百次。

穿过机舱的是压力——也就是空气推压在它所接触的任何东西上的力。空气本身几乎不移动——移动的是挤压和放松的图案。

在你耳道的尽头是你的鼓膜——一根绷紧的小薄膜，横在管道开口上。较高的压力把它向内推，较低的压力让它弹回来。那种弯曲变形就是你的耳朵收到的全部信息。

现在试试。把两根手指放在喉咙上低吟。那种嗡鸣是你的声带在振动空气——你哼得越响，振动就越大：更响亮的声音就是更强的挤压。

声音是压力的图案——听觉就是你的鼓膜在复制它。那么如果两个图案同时到达会发生什么？

声音不排队。两个声音同时抵达一小团空气时，那团空气就同时按两者的指令去做——两者相加。两个挤压在同一瞬间到达产生更深的挤压——声音就变响了。

现在同一瞬间送来一个挤压和一个相同大小的拉伸——一个把空气挤拢的量和另一个把它拉开的量完全对等——空气就不做功了。压力从未改变——鼓膜从未弯曲变形——也就根本没有任何东西可听。

物理学家把这叫两列相消干涉：两个波恰好反相，彼此抹去。没有什么被吸收，也没有什么被阻隔——两个声音还在那里，表现得像往常一样。只有它们的总和等于零——而总和就是鼓膜唯一能感知的。

轰鸣声加上它自己的翻转拷贝：每一次挤压都遇到一次拉伸——鼓膜得到一条平坦的直线。所以沉默可以通过加法组装出来。关键在于第二个波与第一个匹配得多精确。

匹配轰鸣声意味着了解它——所以耳机在听。每个杯子外表面上一粒米大小的麦克风——灵敏到足以每秒数万次测量外面的压力。鼓膜在里面——所以轰鸣声先到麦克风——那个提前量就是一切。

杯子里面是一台处理器——电脑芯片——它把麦克风报告的内容翻转：每一次挤压变成拉伸，每一次拉伸变成挤压。那个翻转拷贝送到那个本来就在那里为你放音乐的微型扬声器。工程师把这种发明叫声噪——一种制造出来的、与真实声音恰好相反的噪声。

杯子贴着你的头——所以两种声音在鼓膜中间的一个口袋状空间里合在一起。相加等于零——轰鸣就消失了。

「降噪耳机是通过阻挡声音来工作的——就像很厚的耳塞。」

不摘耳机就把它们关掉。轰鸣立刻回来——什么部件都没动。电池驱动的不可能是一种「阻挡」——因为阻挡不需要电。它是通过产生更多的声音来对抗轰鸣，而不是制造更少的声音。

电池耗尽就能取消这一切——尽管耳机照样贴合。如果做得很完美——这应该会消除所有声音——而它显然没有——原因在于百万分之几秒级别的延迟。

听、翻转、播放——都不能瞬间完成。三者合计大约需要五十微秒——一微秒是百万分之一秒。

这个时长必须装进提前量之内。声音每秒传播343米（1125英尺）——麦克风离你的鼓膜大约3厘米（1.25英寸）。轰鸣走过那段距离大约需要万分之一秒——处理器用掉了可用时间的一半。它必须在声音穿越你拇指宽度那么远之前完成。

半截提前量听起来很充裕——对于轰鸣是这样。声音的频率就是在一秒钟内能装多少个完整的挤压-拉伸摆动。一种发动机轰鸣很低——每秒种不到一百次——所以一次摆动持续百分之一秒。五十微秒是那其中的两百分之一——翻转拷贝落到了该落的位置。

更快就是另一回事了。延迟永远不会改变——但摆动越快——延迟吃掉的摆动份额就越大。拷贝一旦脱离足够远的相位——就开始做加法而不是减法——这就是为什么嘶嘶声能幸存而轰鸣不能。

所以这种把戏对慢速稳态声音效果最好。这解释了嘶嘶声——但没解释人声。

迟到还有第二个代价。处理器不能只复制它听到的东西——它必须预测波接下来会做什么然后播放相反的形状。

对于发动机——预测是容易的。一种轰鸣是持续而重复的：这次摆动的形状和上一次一样——和过去三个小时的每一次都一样。处理器每秒得到一百个例题——领先于一个把自己暴露无遗的声音。

语音是不可预测的。辅音和音节每隔千分之几秒就变化一次——一个t的气流——一个s的嘶嘶——词语接头处的硬边。处理器完成一次测量的那个瞬间——词已经走远了——翻转拷贝消掉的是一个已经不存在的东西。

耳机不是在讲礼貌。它消掉一种承诺不变的声音要好得多——而一个发动机做过承诺，一个乘客却没有。

不过——这个想法比耳机老得多。

1933年1月——你的祖父母还年幼——一位德国发明家保罗·吕格把这个想法原样写了下来并声明是他的发明。他画了一根管道、一个麦克风、一个放大器和一个更远处的扬声器——接法让扬声器发出相同的倒相声音。美国在1936年授予了他专利——题目是《消除声音振荡的过程》。

他似乎从没把它造出来。方案是可靠的——设备不是。玻璃真空管没法做到对波形进行测量、翻转、并在管道允许的那段极短时间内播放出来。

到了1950年代，美国RCA实验室的工程师们终于造出了能工作的。1957年，威拉德·米克将这种技巧装进了一副耳罩——能消除五十到五百次摆动每秒范围内的声音——再高的就不行了。这一直停留在实验室：那个年代的电子线路昂贵、不可靠、容易跑偏。

然后，1978年，一位名叫阿马尔·玻色的美国工程师从苏黎世飞回家——戴上了航空公司发的耳机。发动机的轰鸣淹没了音乐——他在剩余的航程里在餐巾纸上写满了计算。他的耳机最终在1989年到达飞行员手中——在2000年到达我们其他人手中。

你没法拆开耳机来看这一切发生。但你可以在地板上组装完全相同的消声——用两部手机。

两个相同的波——挤压遇到拉伸相遇——会消掉——你可以走进安静的区域。

⚠ 始终保持低音量。响亮得能填满一个房间的声调也能把耳朵震聋——而且对此没有任何声噪可消。

那个间隔是半个波——乘以二——乘以手机每秒发射的波数——就得到声速。

两只手机、一只袜子和一把卷尺——你就测出了声速。

关于飞机还有一件事没解释。如果电子设备对高频这么差——为什么你戴上去的时候不会变成一声尖啸？

戴好耳机——关掉电源——再听。机舱已经更安静了——消失的是声音的顶端：嘶嘶声、咔嗒声、饮料车的哐当声。这些都不需要电池。

那叫被动隔离：泡沫、塑料和头带密封实现的纯粹的物理阻挡——它在电子设备失效的地方工作。一块衬垫沉重得不可能每秒振动三千次——所以高频被弹开。低频则温和地推着它——直接穿透过去。

所以这两种手段互相补台。被动隔离拿走一切快的；处理器拿走一切慢的——那正是衬垫对付不了的——发动机、大巴、空调。你旁边的乘客的声音留在了它们之间那个缝隙里——太快而无法预测，太慢而无法被泡沫阻挡。

这值得拥有。一台平等地抹除所有声音的机器——也会抹除报站广播、叫你过去的人、以及叫你名字的人。而箍在你头上的那东西只擅长一件窄事：那个永不改变的声音。你真正想要去掉的——就是那部分。

觉得有用？保存下来。

打印复制分享分享此文章电子邮件WhatsApp复制链接其他应用…电子邮件GmailOutlook个人 — outlook.com, hotmail.com, live.comOutlook工作或学校 — Microsoft 365Apple Mail / Outlook桌面打开你的默认邮件应用儿童科学 — https://science.ocaho.com/articles/noise-canceling-headphones`
    },
    hero: `images/noise-canceling-headphones/4fe5d29380.webp`,
    images: [`images/noise-canceling-headphones/6b2a5c4be7.webp`, `images/noise-canceling-headphones/935203a008.webp`, `images/noise-canceling-headphones/bc2627c890.webp`],
  },
  {
    id: `why-a-bicycle-stays-up`,
    category: `physics`,
    date: `2026-08-09`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why a Bicycle Stays Up?`,
      zh: `自行车为什么不倒？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `自行车没人骑就会倒，推它一把却能自己跑20米，一路摇晃着保持直立，像有生命一样。没有人骑它，什么也没支撑它。唯一的区别是一个在动，一个没有。为什么动起来就不会倒？`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `把一辆自行车立在操场上，松手——它立刻就倒了。用同一辆自行车猛推一把——它可以自己在草地上跑直立着一路——全程保持直立左右摇晃着修正方向，像有生命一样。没有人骑它，什么也没撑着它。两者唯一的区别是一个在动，一个没有。

一辆滚动中的自行车不倒——它倒了，察觉了，然后把自己推回去。

单脚站立在手掌上撑一把扫帚。你并没有把手保持不动——那不到一秒就失败了。你看着它朝哪边斜——然后把手移过去——一遍又一遍。

每一种平衡都是这样工作的。你没法阻止一个高东西倒下——你只能不断地把底部退回顶部下面。

自行车和骑手如果能用一根绳子吊起来完美平衡的那个点——叫质心。它大约在你肚脐周围——离地大约一米——重力从那里垂直往下拉。

如果那个点偏离开了轮胎触地的两个接触面——重力就得到了一个杠杆——自行车就开始翻转。这叫扭矩——一种扭转的推力——它随着倾斜加剧而增加。

所以自行车需要一种方式把轮胎快速横移回来追赶。它恰好有唯一一种：前轮可以转向。

观察一辆向左倾斜的滚动自行车发生了什么——前轮向左转。车子现在沿着一条向左的曲线走——而不是一条直线。

任何沿曲线运动的物体会受到一个朝曲线外侧的推力。你在大巴车后排和每次骑自行车绕环岛时都感受过。科学家把这叫作惯性：除非有什么东西横推它——一个运动物体顽固地保持直线运动的性质。

在一条向左的曲线——外侧就是右——所以惯性把轮胎向右推过地面。它们从倾斜的自行车下方移到质心的正下方。倾斜停止了——然后逆转——车子自己修正了方向。

左边倾斜、左打方向、左转——曲线把轮胎重新送到了需要它们在的位置。然后它略为越过了一点，向另一方向倾斜——整个修正在反方向又运行一遍。那就是你能看到的自行车独自穿过田野时的摇晃。

这显然引出了问题：车上没人——谁在转车把？

从侧面看自行车——注意到前叉不是垂直的。它们向后倾斜——而车轮位置在斜线本身会触地点的前方。那个间距叫拖曳距——通常大约6厘米（2.5英寸）。

拖曳距让前轮像购物车的万向轮一样运作：它是被拖拽而不是推动的——所以它自动跟着转——当车架倾斜——整个组件就向倾斜方向倾倒。工程师把这种设计叫脚轮。

还有第二个原因——也是每个人都听说过的：旋转中的轮子抗拒被倾斜——而你一旦倾斜它——它反而是通过转向来做出反应的。这种行为叫岁差——在一辆倾斜的自行车上它使前轮转向倾斜的方向——这正是我们想要的。

所以自行车携带着两种独立机制——两者都使车转向倾倒方向——两个单独都够用。这是一个舒适的故事——结果是两个都搞错了。

「自行车不倒是因为旋转的轮子像陀螺仪一样工作。」

1970年——你的祖父母还年轻——一位英国化学家大卫·琼斯着手造一辆不可能骑的自行车。他的计划是取消旋转轮子的效应：他在前轮旁边固定了另一个轮子——悬空——反向旋转。

他骑着它骑走了——把它推出去没人骑更难——但一个人完全可以骑得很好——他甚至能脱手骑。琼斯后来造了好几辆——只有一辆难倒了他——而那辆的问题不在轮子——是拖颠距被反转了。

拖颠距经受了那轮考验——所以四十年的解释变成了「脚轮而非陀螺」。然后2011年一支包括安迪·鲁伊纳和阿伦·施瓦布的团队把两者同时去掉了。

他们造了一台奇怪的小机器——带反向旋转轮子——完全取消了陀螺效应——而且拖颠距是负数——所以脚轮效应是反着来的。按传统推论——它应该立刻倒塌。

被推了一下——被打了一下——它转向自己的倾倒并恢复了。两种机制都不是必需的。两者都帮助普通自行车——但两者都不是让平衡成为可能的东西。

他们的机器仍然有的是——质量安排在车架倾斜时前端转向倾斜方向——就是那个——加上向前的运动——是全部要求。其他一切都是实现它的方式。

一个人在自行车上做的是同样的事——更快也更好。你每一次几十次地转向跌落——大部分都是小到无法察觉的修正。

这就是证据——你下次骑车就能感受。要右转——你必须先轻轻把右把手向前推——瞬间转向左——这使你向右倾斜——只有在这时转弯才开始。

每个骑车的人都这么做——而且几乎没人知道这一点。问一个骑了三十年车的成年人他们推哪个把手来转右——他们会说反了。

有人以惊人的速度注意到了这一切。苏格兰工程师威廉·兰金在1869年写道：一个骑手通过转向倾倒的方向来保持直立。那本质上就是现代解释——发表在一百五十多年前。

你在测量一辆自行车在多慢的速度下仍能自助恢复。答案是一个实数——而且属于那辆自行车。

⚠ 在草地上做——在开阔地带——有个大人在旁边——不要下坡方向有人。没人骑的自行车跑哪它说了算——摔掉漆也是。

把每秒多少米换算成每小时多少公里的日常速度。

大多数自行车需要大约4米/秒（9英里/小时）才能自立——这相当于一个不错的慢跑速度。低于这个速度它们就倒下——因为它们能转向的弯道不足以在有限时间内把轮胎拉过来。

车座测试是第一个值得做的。倾斜车身——车把就自己摆——你的手根本没碰着它们——这就是整个机制在你手里以步行速度发生。

没有任何自行车在桌子稳定的意义上是稳定的。你花在骑车上的每一秒——都是一次被接住的跌落。

这就是为什么学骑车感觉不可能——然后突然又可能了。你学的不是一动不动——那做不到——你学的是转向你正朝它冲去的那块地面——和你的神经想要的完全相反。

这就是为什么自行车越骑越快。更快——意味着更小的车把转动产生更紧的修正。保持直立这整件事越来越不需要你注意——直到你能一边单手骑一边吃苹果。

觉得有用？保存下来。

打印复制分享分享此文章电子邮件WhatsApp复制链接其他应用…电子邮件GmailOutlook个人 — outlook.com, hotmail.com, live.comOutlook工作或学校 — Microsoft 365Apple Mail / Outlook桌面打开你的默认邮件应用儿童科学 — https://science.ocaho.com/articles/why-a-bicycle-stays-up`
    },
    hero: `images/why-a-bicycle-stays-up/48c67e96b7.webp`,
    images: [`images/why-a-bicycle-stays-up/099b3bf1c4.webp`, `images/why-a-bicycle-stays-up/2065780a8d.webp`, `images/why-a-bicycle-stays-up/5caa360d2c.webp`],
  },
  {
    id: `why-a-bruise-turns-green-then-yellow`,
    category: `history`,
    date: `2026-08-09`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why a Bruise Turns Green Then Yellow?`,
      zh: `淤青为什么先变绿再变黄？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `小腿撞在桌子角上，没有流血也没有骨折。两天后出现一块暗紫色斑，到周末变成了绿色，再变成病态的黄色，然后消失。每次淤青都按这个顺序变色——谁选定了这些颜色？`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `你的小腿撞在了桌子角上。没有流血，没有骨折，一分钟后你就忘了。两天后，一块暗紫色的椭圆斑块正正地出现在你撞的位置。到周末它变成了绿色，然后是一种病态的黄色，然后消失了。你一生中每一块淤青都会按这个顺序经历这些颜色——那么是谁选定了它们？

那块斑痕里没有任何东西是你的皮肤。它是血液——被困在了一个它本不该在的地方——你的身体正在原地把它拆解。每一种颜色就是又被拆掉的一个部件。

血液从来不会在你体内四处晃荡。它在封闭的管道里流动——最细的那些叫毛细血管。沿着它们挤过的是你的红细胞——扁平的圆盘，满载着输送氧气的色素。

红细胞比最细的毛细血管还宽——所以它像墨西哥卷饼一样折叠起来才能通过。

细管道有薄壁。用小腿撞桌腿——你的皮肤安然无恙地承受了——皮下的毛细血管却没有。它们的壁破裂了——血液渗入了周围组织。

那些血液被困住了。它无法爬回它流出的管道——也无法通过完好的皮肤离开。它沉入大约1-2毫米（1/16英寸）深的浅洼——一块梅子大小的淤青容纳不到5毫升（1茶匙）血液。

那一茶匙血液已经脱氧了。它在几个小时前就把氧气交出去了——所以它比在你指尖循环的血液颜色更深——更接近樱桃的颜色。这就留下了一个未解之谜：樱桃红仍然是红的——而你小腿上的斑块是紫色的。

皮肤不是一扇窗。光落在你的胳膊上——穿透一小段距离——在层与层之间散射——把其中一部分送回了表面。它穿透多深取决于它的颜色：红光走得最远——蓝色从表皮——外面那层薄薄的死层——直接散射回来。

在普通皮肤上两种光都返回——混合色就是你正常胳膊的颜色。在一块新鲜淤青上——红光到达血洼——必须穿过它两次——因吸收而损失大半。蓝色早在到达血液之前就放弃了。

离开淤青的光因此缺乏红色——而周围的皮肤不缺红色。你的眼睛报告了这种比较——而缺乏红色的皮肤被读作紫色。

「你血管里的血液是蓝色的——它碰到空气才变红。」

血液在生命中的每一秒都是红的——无论是否含氧——你的血管也不是蓝色的。2000年，一位叫雷斯费尔德的皮肤科医生让十五个人把一根血管和色卡比对——周围的皮肤被遮住了。单独看——血管是暗黄灰色的。蓝色只有在粉色皮肤回来时才出现。

试试。在废纸片上戳一个洞——盖在你的手腕上——透过它看一根蓝线。大部分蓝色就消失了。

所以第一种颜色跟化学无关——部分是你自己的眼睛在比较两块区域。那洼血里什么都没改变。给它一天——就会有了。

流出的血液不能被泵到任何地方。你的身体派出了能爬行的细胞。

它们叫巨噬细胞——来自希腊语的「大食客」——而吃就是它们的工作。巨噬细胞是一个无形的白细胞——比它吃的圆盘宽好几倍。它在其他细胞之间挤压——流过任何死亡或不属于那里的东西——把它封进自己体内。

撞击后一天内它们就成千上万地到来——把流出的圆盘整个吞下。没有什么被运到别处去处理：食客们在原地拆解残骸——这就是为什么颜色恰好出现在你撞到的地方。

清理一块像样的淤青要花去它们大半个两周的时间。它们从边缘开始——那里血洼最浅——逐渐向中间推进。一块几天的淤青通常是中间紫色——边缘泛绿或泛黄。

所以溢出的血液在细胞内被拆解——一口一口地。颜色在它进入食客体内的瞬间就开始改变——因为食客体内等着它的东西。

每个红细胞里都塞满了血红蛋白——一种色素——它在你的肺部收集氧气然后把它送到全身各处。血红蛋白是一个分子：一组原子——每次都以相同方式组装。

血红蛋白的大部分根本没有颜色。红色集中在埋在它内部的四个小扁环里——每一个都是血红素。每个环的中心坐着一个铁原子——那根铁就是你的氧气钩挂的地方。

色素分子的颜色来自它的形状。那种排列决定了它吸收什么颜色的光和反射什么颜色的光——而这个环几乎吸收了除红色以外的一切。红色逃逸了——所以红色就是你看到的颜色。

所以你血液的红色就是一个小扁环——在每个圆盘里重复了成千上万次。把环打破——红色就必须去某个地方。

在巨噬细胞内部——一种工具开始切割那个环。它叫酶——细胞制造的一种东西——用来反复促成一种特定的化学变化——仅此而已。这一个叫加氧酶——切割者。

切割者抓住环的一个位置把它剪断——闭合的环弹开成一条链——铁从中间掉出来。你的身体从不丢弃那些铁——每天大约回收20毫克回到循环中——这就是为什么你从饮食中需要那么少的铁。

你几乎所有的铁都是你用过的铁。

一条开链是和一条闭链不同的形状——所以它吸收不同的颜色。它现在吸收红色而让绿色通过——和一个小时前的表现完全相反。那种绿色色素叫胆绿素。

第二种酶几乎立刻接手：胆绿素还原酶——收尾者。它把两个氢原子挂到链的正中间。那个微小的改变把颜色从绿色变成黄色——那种黄色色素叫胆红素。

铁出来——闭环——红色——切断——开放——绿色——加上氢——黄色——一种色素——三种形状——三种颜色。铁在第一次切割时出来并被重新利用。所以一种色素进去时是红的——出来时是绿的——最终是黄的。顺序永远不能交换——因为收尾者要等到切割者干完才有东西可做。这表现得像一个时钟——一个世纪以来人们把它当作一个时钟来读。

法医教科书印了一张表：第一天红色——第二天天蓝和紫色——第五天绿色——一周后黄色。法庭用过它。当一个孩子浑身青紫地到了医院——颜色就成了证据。

没有人对照已知年龄的真正淤青检验过这张表。

1991年——在你出生之前很久——剑桥阿登布鲁克医院的两位病理学家这样做了。朗格卢瓦和格雷沙姆收集了89人身上的369张淤青照片——每张都标明了受伤的小时数。序列活了下来——日历却崩塌了。红色出现在每一个可能的年龄——蓝色和紫色也是。

唯一从废墟中幸存下来的规则是：他们从未在不满18小时的淤青上拍到过黄色。黄色证明淤青至少有一天老——仅此而已——因为很多老淤青根本不变黄。

一条规则不是日历——颜色比那还不靠谱。

朗格卢瓦和格雷沙姆甚至无法给绿色打分。深层的血液读起来是蓝色——浅层的胆红素读起来是黄色——两者重叠时你的眼睛就殷勤地报告绿色。他们所有的受试者都是浅色皮肤——在深色皮肤上颜色太难辨认了。

到2005年，马奎尔和三位同事对所有已发表的研究做了系统评价。他们写道：从颜色推断淤青的年龄没有科学依据——不应出现在任何儿童保护案件中。

所以序列是真实的——时间表是想象的。你的淤青会经过紫色、然后绿色、然后黄色——需要多久就多久。

化学需要巨噬细胞。紫色只需要一块玻璃。

一滴牛奶让水对蓝光和红光的处理方式完全不同——这是一块淤青呈紫色的全部原因。

⚠ 没有锋利的东西也没有热的东西——但在把牛奶倒进好杯子之前问大人。

从侧面看——水泛着微弱的蓝色——从正面看——手电筒变成橙色。两种颜色都不在玻璃里。牛奶比红更容易向侧面散射蓝光——所以蓝色泄漏出来而红色继续前进——和在你胳膊里发生的一模一样。

胆红素不会留在你的腿里。它溶出——随血液到达你的肝脏——被搅进胆汁——肝脏喷进肠道用来分解脂肪的黄绿色汁液——然后它彻底离开你了。

所以黄色从来不是淤青发明的东西。每个红细胞在大概四个月后就会老化——每一个都按完全相同的顺序被拆解：环——切割——绿色——黄色。大约每秒两百万个圆盘——不管你有没有撞到什么东西。

你看不到它。那种拆解发生在你的脾脏、肝脏和骨髓里——那里什么也看不见。淤青是唯一一次这项工作紧挨着你的皮肤下方完成——让你有机会站着旁观。

觉得有用？保存下来。

打印复制分享分享此文章电子邮件WhatsApp复制链接其他应用…电子邮件GmailOutlook个人 — outlook.com, hotmail.com, live.comOutlook工作或学校 — Microsoft 365Apple Mail / Outlook桌面打开你的默认邮件应用儿童科学 — https://science.ocaho.com/articles/why-a-bruise-turns-green-then-yellow`
    },
    hero: `images/why-a-bruise-turns-green-then-yellow/8a4321e0f9.webp`,
    images: [`images/why-a-bruise-turns-green-then-yellow/0876eb04da.webp`, `images/why-a-bruise-turns-green-then-yellow/94974b40ec.webp`, `images/why-a-bruise-turns-green-then-yellow/a46136d301.webp`],
  },
  {
    id: `why-a-cake-needs-baking-powder`,
    category: `history`,
    date: `2026-08-09`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why a Cake Needs Baking Powder?`,
      zh: `蛋糕为什么需要泡打粉？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `用面粉、糖、黄油和鸡蛋做出来的蛋糕又扁又湿又重。加上半茶匙白色粉末，它就膨胀成柔软的半球形。那半茶匙白色粉末到底做了什么？`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `用面粉、糖、黄油和鸡蛋做蛋糕——从烤箱出来又扁又湿又沉——沉得可以撑门。往同一个碗里加上半茶匙白色粉末——它就膨胀成一个你可以按出指印的柔软半球。那半茶匙的重量大约等于两个回形针。那么它在里面做了什么？

它制造气体——而制造气体是容易的部分。难点在于投递。气体必须在面糊还足够松软可以膨胀、但即将凝固的那几分钟里到达。

把一块蛋糕举到窗边。它布满了孔洞——每一个都始于搅拌碗。

把黄油和糖搅打在一起是粗重的工作。糖以边缘锋利的硬晶体形式出现——把它们拖过柔软的黄油会把空气撕成数千个微小的口袋。打发的鸡蛋困住更多。面糊在倒出之前就已经充气了——充满了看不见的空气。

加热那些口袋会让它们膨胀——但远远不够。把一个密封的气泡从温暖的厨房拿到热烤箱里——它占的空间增加了一半。一块蛋糕膨胀到它倒入时深度的两到三倍。

所以这些孔洞在烤箱参与之前就存在了——而膨胀它们几乎看不出效果。剩下的必须来自碗里从未有过的气体。

那种气体来自白色粉末——它其实是两种本不该相遇的粉末。

第一种是小苏打——化学家叫它碳酸氢钠。它是一种碱——碱性家族的一员：滑腻、苦涩——和烤箱清洁剂同族。它们的对立面是酸——醋和柠檬汁的尖锐酸味家族。把一个酸和一个碱在水中放在一起——它们立刻中和彼此。

当酸碰到小苏打——小苏打就分解了。其中一片以二氧化碳的形式跑出来——就是你呼出的气体——也是柠檬汽水里嘶嘶冒泡的气体。

一罐发酵粉装着小苏打、一种酸性粉末和一定量的玉米淀粉——压在一起什么也不做。

什么也不做是因为干燥的粉末无法真正相遇。每一粒都是一个固体团块——一粒酸粒最外层的几个点才接触小苏打。要相遇它们必须分解成在溶液中漂移的单个粒子——这正是溶解的含义。水是开关。

在碟子上试试。倒一点发酵粉出来——看它什么也不做。现在用一根湿手指碰它——它立刻嘶嘶冒泡——而且只在湿的地方。

罐子里装着一种化学反应——已经组装好然后被停住了——等待水。这是一个尴尬的东西要带进厨房——因为任何人做的第一件事就是弄湿它。

面糊是液体——而液体里的一个气泡拒绝呆在你放的地方。它向上浮——到达表面——然后破裂——就像一杯放着的柠檬汽水里的气泡逸出一样。

「发酵粉制造蛋糕里的气泡。」

它做不到。二氧化碳出现在面糊里——没有地方开始自己的气泡。它溶解在湿混合物里——漂动——直到遇到搅打已经制造出的一个气孔——然后从内部把它吹大。没有困住空气的面糊几乎不膨胀——不管搅进多少粉末。搅打制造孔洞。粉末只是让它们更大。

气体在面糊又冷又稀时到达——所以找到的是微小的气孔——大部分在表面逃走了。

先想想烤箱做了什么：它让蛋糕变得更稀。黄油融化——糖溶解——有好几分钟面糊比在碗里时更稀。只有在这之后它才变硬。两者之间有一个几分钟宽的窗口——面糊还可以拉伸但快完成了。那个窗口就是蛋糕需要气体的时候。

看罐子。它几乎肯定写着「双效」——意思是粉末携带两种不同的酸。第一种在面糊一湿就触发——把气体注入已有的气孔。第二种无视水——被温度激活——在面糊温度超过60摄氏度（140华氏度）之前保持沉睡——在烤箱深处——在窗口内。

在碗里——在烤箱里——凝固——第一推——第二推——孔洞保持——一勺粉——两推——定时落在面糊还可以拉伸的时候。双效粉末推两次——第二推对准了真正重要的几分钟。一次推只持续气体在的那段时间——蛋糕最终会冷却。一定有别的什么东西在撑着天花板。

两种变化在大约70摄氏度（160华氏度）时同时袭击面糊——比洗澡水热——远不到沸点。两者之间它们永远结束了拉伸。

第一种发生在蛋白质上——构成大部分蛋白和少量面粉的丝状物质。热让那些丝线凝结变硬——厨师把这叫凝固。你已经看过一百次了：生的蛋白是透明稀薄的——在热锅里几秒钟就变白变硬了。

第二种发生在淀粉上——每粒面粉里都塞满的白色食物储备。被加热的淀粉吸收水分——膨胀——变稠成一种硬凝胶——这叫糊化。它和你煮酱汁时让酱汁变黏一样。

两者之间——蛋白质和淀粉把每个气泡周围的液体凝固了。充满液体的气泡是泡沫——泡沫会塌。充满固体的气泡是海绵——海绵永久保持形状。面包是一个。沐浴海绵是一个。你举到窗边的那块也是。

然后蛋糕冷却了。气体从来不是永久的：二氧化碳收缩——从蛋糕屑间渗出——被普通空气取代。蛋糕一毫米都不塌。气体没有撑着它——它只是选定了孔洞的位置。

几千年来没有化学发酵。蛋糕靠酵母膨胀——一种需要好几个小时的活生物——或者靠人手打蛋白直到胳膊酸。

一种早期的捷径是草碱——从草木灰中熬出来的碳酸钾。它是碱——像小苏打——通常的用途是肥皂和玻璃。阿米莉娅·西蒙斯在1796年——大约八代人以前——把它放进了她的姜饼里——在美国烹饪——第一本美国人写的烹饪书。她的四个食谱用了它——其中两个是姜饼——可能有一个不光彩的原因：那么多糖浆、丁香和生姜掩盖了碱留下的令人不快的残余。

此后的五十年——厨师猜测缺失的酸——把小苏打搅进酸奶或酪乳——希望它够酸。

1843年英国化学家阿尔弗雷德·伯德调配了自己的粉末——因为他的妻子消化不了酵母。更整洁的方案来自埃本·诺顿·霍斯福德——一位在德国化学实验室受过训练的哈佛教授。1854年他在罗德岛和合伙人乔治·威尔逊开了一家工厂。1856年他取得了一种烘焙酸的专利——用动物骨头经硫酸处理释放出其中的磷制成的。

酸现在可以测量而不是猜测了。霍斯福德仍然把它装在两个纸包里——最后一刻才混合。密封在一个罐子里——酸和苏打发现了空气中的湿度——在黑暗中悄悄工作——到了厨房时已经完成了。解决这个问题花了直到1869年——解决办法是玉米淀粉——混在里面保持休战干燥。

休战只在粉末干燥时保持——你可以在厨房台面上打破它两次。

你将让一茶匙粉末释放两次气体——用一个气球记录每一次推。

⚠ 大人倒刚烧开的水。用塑料瓶——永远不要用玻璃——脸远离瓶口。

苏打瓶在两个阶段几乎什么都不做：苏打是半个机械装置——普通水带不来酸。粉末瓶一进水就膨胀——然后停止。在热水里它又膨胀了——什么都没加——因为第二种酸醒了。

一茶匙发酵粉重约四克——每一百克中至少要有十二克以气体形式释放。

半克听起来什么都不是。一旦到了烤箱温度——那气体占据大约0.4升（1.7杯）——比一罐汽水还多。所有这些都必须被挤进你看不见的气孔里。

把一罐发酵粉翻过来读配料。玉米淀粉排在最前面——它对你的蛋糕没有任何作用。它只有一个工作——和它在1869年被雇用的一样——它坐在酸和碱之间——吸收任何渗进来的湿气。

这就解释了架子上那罐两年前被人打开过的发酵粉。每次盖子打开——厨房空气中的湿气就进去——粉末做了它唯一知道的事。气体慢慢释放——在黑暗中——盖着盖子——没有人在那里接住它。

觉得有用？保存下来。

打印复制分享分享此文章电子邮件WhatsApp复制链接其他应用…电子邮件GmailOutlook个人 — outlook.com, hotmail.com, live.comOutlook工作或学校 — Microsoft 365Apple Mail / Outlook桌面打开你的默认邮件应用儿童科学 — https://science.ocaho.com/articles/why-a-cake-needs-baking-powder`
    },
    hero: `images/why-a-cake-needs-baking-powder/4687b369f5.webp`,
    images: [`images/why-a-cake-needs-baking-powder/d923abfd44.webp`, `images/why-a-cake-needs-baking-powder/c454b9162f.webp`, `images/why-a-cake-needs-baking-powder/12cd4981db.webp`],
  },
  {
    id: `why-a-cut-apple-turns-brown`,
    category: `history`,
    date: `2026-08-09`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why a Cut Apple Turns Brown?`,
      zh: `切开的苹果为什么会变褐？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `一个完整的苹果在水果篮里放一整周都没事。切开的苹果到午餐时间切面就变成了茶色。没有加任何东西——那把刀到底启动了什么？`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `一整个苹果可以在水果篮里放一整周——星期天看起来和星期一一样。早餐切一半——到午餐时切面就变成了淡茶色。没有加任何东西——旁边完整的苹果依然完美。那么刀启动了什么？

刀什么都没加。它打破了一堵墙。苹果把两种物质一辈子隔开——隔开的距离不超过一根头发。

苹果果肉看起来是固体——其实不是。它由细胞构成——封闭的液囊——像泡沫中的气泡一样挤在一起。苹果细胞特别大——大约0.2毫米（0.008英寸）——五个并排是一毫米。

一平方毫米苹果果肉——大约这一行字母o的面积——有二十五个细胞。

细胞挤得不如气泡紧密——它们之间的缝隙充满了空气。研究人员用X光扫描乔纳金苹果——测出果肉四分之一是空的——这也是苹果能浮起来的原因。

所以氧气一直到达了那个苹果的每一个细胞。刀并没有让空气进入苹果——它让某种东西出来了。

苹果细胞的大部分是一个巨大的内囊叫液泡。叫它储藏室。

苹果把它的储藏室装满了酚类——小的苦味分子。分子是一组化学构件——永久锁在一种排列中。酚类就是为什么一颗生苹果让你的嘴巴发干发涩。

同一个细胞的另一个地方——密封在它自己的包装里——坐着一种酶：细胞制造的一种机器——用来反复促成一种特定的化学变化——仅此而已。这一个叫多酚氧化酶——从现在起叫它褐变酶。

它唯一的职业就是攻击酚类——而在一个完整的苹果里它永远得不到机会。机器和燃料一辈子待在同一个细胞里——比一根头发还近——彼此什么也不做。

刀刃无法从苹果细胞之间滑过。它们是微观的——而刀刃不是——所以它从中间撕开——割破它遇到的每一个细胞。一次划动清空了数万个储藏室。

你甚至不需要刀刃。把一个苹果摔在硬地板上——放一天——然后切开——一块褐色斑痕正正地位于它落下的地方——上面的皮肤完好无损。撞击在不破坏任何东西的情况下摧毁了细胞。

左边——每个完整苹果内部的排列。右边——刀落下后的那一秒。所以墙没了——内容物混在一起了。混合本身仍然不会让任何东西变褐。第三种成分一直在空气间隙里等着。

埋在褐变酶中间的是两个铜原子。原子是一种化学元素的最小可能单位——这两个抓住氧气。

一边抓着一个酚——另一边抓着氧气——酶从酚上拽下两个氢原子——把它们交给氧气——氧气以一滴水的形式离去。酚剩下的部分叫醌——醌的重要性质是黏性。

黏性不是比喻。一个酚是一个舒适的分子——可以在储藏室里安静地坐上几个月。去掉两个氢——它就变得急切地想抓住任何有闲置钩子的东西。

一个酶每分钟执行那个操作数千次——而一个新鲜的切面携带着数百万个酶。然而——黏性仍然不是褐色。

黏性分子做黏性物体做的事：它们找到彼此。两个醌粘在一起——第三个附到这一对——团块不断长大——没有什么能阻止它们。

大小然后决定颜色。一个单独的酚太小了——无法干扰光——几乎是无色透明的。一个不断长大的团块吞噬光——而且不挑食：每种颜色都吞——大部分蓝色。逃逸出来的是一种微弱的浑浊残余——那就是褐色。

缠结需要时间才能形成——这就是为什么褐变在切片上蔓延而不是立刻出现。用茶匙边缘刮一块老的褐色切片——颜色像薄膜一样被刮走——下面的果肉是白色的。

所以褐色是苹果自己的酚的堆积——粘在伤口上——其他地方都没有。这留下了最奇怪的部分未解释：为什么要携带一台会破坏自己果肉的机器？

那堆东西不是损伤——它是一层敷料。

细菌是远比任何眼睛都看不到的生命体——和霉菌一起——它们是真正让水果腐烂的东西。两者主要由蛋白质构成——巨大的折叠分子——只在保持形状时才能工作。

醌恰恰是破坏蛋白质的物质：它们粘住它——把它锁死——让它失去活性。一个细菌到达一个新鲜的切口——走进一层正在扩散的抗菌层——把自己的蛋白质粘死了。

缠结物坚韧且几乎不溶解——所以它们也在撕裂的细胞上凝固成塞子——就像膝盖擦伤时结痂一样。

「褐色的苹果坏了——扔掉它。」

坏意味着有什么东西从外面来吃你。这是反过来的：苹果自己的机器——带着它从花开始就携带的酚——在一个没有任何细菌的午餐盒里。刮掉薄膜——下面的果肉是白色的。

所以褐色应该是一种防御——在果实受伤的瞬间就被制造出来。应该是——不等于被证明——而且一个世纪以来没有人证明过。

几乎所有研究褐变酶的人都在试图打败它。食品公司想要能在袋子里保持白色的苹果切片。这项工作揭示了如何阻止酶的大量信息——却没有揭示为什么苹果会有一个。

证据来自番茄。2004年——在你出生之前——皮亚达·蒂皮亚蓬、米歇尔·亨特和约翰·斯蒂法恩斯在康奈尔大学种了褐变酶几乎完全被关闭的番茄植株。然后它们感染了一种通常会让番茄叶出现斑点的细菌。

没有酶的植株长出了多达一百倍的细菌——每片叶子上的斑点也多了十倍。

拿走褐色——一株能自己照顾自己的植物就不能了。它是一种防御——而且有人已经找到了关闭它的用途。

那个「有人」不是在寻找防御。1996年——尼尔·卡特——不列颠哥伦比亚省的一位工程师和果农——成立了一家公司来开发一种不会变褐的苹果。

他的树保留着它们的储藏室和酚。它们只是制造不到正常量十分之一的褐变酶。美国监管机构在2015年批准了这种水果——切片在2017年到达商店——距他开始已经二十一年了。

最强烈的反对来自其他苹果种植者——他们担心的不是水果不安全。他们担心的是消费者不再信任苹果。

删除一个酶需要实验室和二十年。去除其他成分需要一个厨房和一个苹果。

这条链上的每一步都需要某种东西。从每片上去掉一种——哪片保持最浅的颜色就说明你打破了哪一步。

⚠ 沸水和一把锋利的刀在一个实验里——所以大人执行这两个步骤——不要着急。

每片恰好缺少一种褐色需要的东西。

对照组最先褐——是唯一还拥有它需要的一切的那片。冷藏的那片做同样的事但慢得多：在4摄氏度（39华氏度）——每个分子都更迟钝——所以一台冷机器以爬行的速度工作。水下那片保持白色——因为水填满了空气间隙——几乎没有氧气让铜抓住。

煮开的那片是最引人注目的。水在100摄氏度（212华氏度）永久性地把酶打出形状——一个变形的酶永远不会再工作。那片可以在露天放一整天保持白色。

柠檬汁是狡猾的那片。它什么也不封——什么也不破坏。柠檬汁富含维生素C——它把氢原子还回去——把黏性的醌转化回普通的酚——速度跟酶制造它们的一样快。维生素C耗尽时——褐变开始。

那些缠结物有一个名字。化学家把这类褐色色素叫黑色素——而黑色素同样是你的皮肤、头发和眼睛颜色的词。

在你体内组装它的机器是苹果里那台的一个近亲。它以同样的方式携带两个铜原子——以同样的方式从小分子中除去氢。大约每两万人中有一个出生时没有能正常工作的副本——完全不产生褐色：没有晒黑——没有深色头发——没有眼睛的颜色。

两台机器为同样的事运转。阳光损伤皮肤——刀损伤苹果——两边提供的修复都一样：一层坚韧的褐色覆盖在伤口上。你的版本需要一个夏天。苹果在你放下刀之前就完成了。

觉得有用？保存下来。

打印复制分享分享此文章电子邮件WhatsApp复制链接其他应用…电子邮件GmailOutlook个人 — outlook.com, hotmail.com, live.comOutlook工作或学校 — Microsoft 365Apple Mail / Outlook桌面打开你的默认邮件应用儿童科学 — https://science.ocaho.com/articles/why-a-cut-apple-turns-brown`
    },
    hero: `images/why-a-cut-apple-turns-brown/6c5a95a362.webp`,
    images: [`images/why-a-cut-apple-turns-brown/57e20d8988.webp`, `images/why-a-cut-apple-turns-brown/f7fdc13252.webp`, `images/why-a-cut-apple-turns-brown/712cdcf533.webp`],
  },
  {
    id: `why-a-desert-gets-cold-at-night`,
    category: `history`,
    date: `2026-08-09`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why a Desert Gets Cold at Night?`,
      zh: `沙漠为什么夜晚会变得很冷？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `撒哈拉沙漠午后的沙地温度能超过80摄氏度，足以烫伤赤脚。太阳落山后几小时，人们就披上了毛毯。沙子没变——那么整个下午的热量去哪了？为什么海边不会这样？`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `撒哈拉沙漠午后的烈日能把沙地加热到80摄氏度（176华氏度）以上——足以烫伤赤脚。然后太阳落山了——到了凌晨人们已经把毛毯披在了肩上。沙子没有变。那么一整个下午的热量在几个小时里去了哪里？为什么同样的事从不在海边发生？

热量以你的眼睛看不到的光的形式从地面逃逸。潮湿的空气拦截了大部分那种光——把它扔回地面。沙漠的空气几乎不拦截——所以热量走了就再也不回来了。

每一个热的东西都因为自身是热的而发光：你的皮肤、一把椅子、你脚下的地面。

几乎都不是眼睛能看到的那种光。它是红外光——正好落在可见红光范围之外的那段。较热的表面发出更多的红外光——这是你唯一需要知道的规则。

消防员在烟雾中携带的装备就是基于这一个原理。热成像相机忽略普通光——只用红外光来组装它的图像——所以一个人在漆黑一片的房间里发光。

以光的形式辐射能量——物理学家把它叫热辐射。不需要接触——中间也不需要有东西传递。

今晚感受一下。找一堵在阳光下晒了一整天的砖墙——等到天黑——然后手掌在一把尺子外对着它，但不碰。穿过那片空隙的热量就是红外线。

一整天太阳灌入的能量多于地面辐射出去的。日落时灌入停止了——但辐射并没有。

所以地球上的每一块土地整个晚上都在散失热量。为什么一块比另一块散失得多得多——问题在于它上方的空气。

把上升的红外光射向天空——大气的绝大部分不理它。

空气大约是四份氮一份氧。两者对红外光几乎完全透明。红外光穿过去——就像日光穿过窗户一样。

一种微小的成分表现完全不同：水蒸气——在空气中飘浮的单个水分子——太分散了感觉不到湿。水蒸气吸收红外光——变暖——然后把它们自己的红外光射向四面八方——包括笔直向下。

返回来的那部分辐射就是全部的奥妙。地面向上散失热量——又得到一部分回来——所以损失更慢。头顶的潮湿空气表现得像一条毯子——本身不产热——只是把你的热还给你。

1856年——美国科学家兼发明家尤尼斯·牛顿·富特把装着不同气体的玻璃罐放在太阳下——二氧化碳最热也冷得最慢。

1859年在伦敦——爱尔兰物理学家约翰·廷德尔搭了一套足够灵敏的设备把大气拆开。他的红外吸收测量一种气体一种气体地做。氮和氧几乎没有记录。水蒸气吸收得比仪器测试过的任何其他气体都强。

潮湿的空气把地面的热还给它。一个沙漠夜晚有多少水蒸气可用？

湿度是指空气携带了多少水蒸气。它有一个上限——而上限随空气变暖而升高。

取一立方米见方的空气块——把它加热到30摄氏度——完全饱和——它能容纳大约30克（1盎司）的水：两汤匙——隐形——散布在一个那么大的区块里。炎热潮湿的海岸上方的空气整晚都接近它的上限。

沙漠的空气远远没到。水蒸气从海洋、河流和湿土上蒸发升上天空——沙漠几乎不提供任何这些。因萨拉赫——阿尔及利亚撒哈拉的一个小镇——年降雨量14毫米（0.6英寸）。有些地方一个下午就收集到这么多。

同样的地面——同样的辐射——左边水蒸气把大部分辐射送回来——右边没有东西这样做。镇上的记录说明了这一点。1月——因萨拉赫的下午平均22.1摄氏度（72华氏度）——够暖和了可以穿短袖。同夜晚平均6.8摄氏度（44华氏度）——够冷得需要外套。

沙漠的夜晚冷得多——因为头顶几乎没有东西把辐射送回来。这是关于空气的事实。沙子还没有被牵扯进来。

热量在干沙中传导得极慢——这使得沙成为一种差的导体和极好的绝缘体。阳光从表面向下走不了多远。

下午中段——沙丘顶部可能超过80摄氏度（176华氏度）——而膝盖深度的沙子几乎没有改变。壁虎、更格卢鼠和蝎子逃到地下——进入了热量从未到达的沙子。

那层薄薄的热皮就是沙漠储存的全部热量——而且几乎没有多少。海洋则相反。海水的热容量极大——在温度变化之前吸收远多于沙子的能量。阳光向下延伸好几米——波浪把它搅得更深——那个水库整晚把热送回来。

「沙漠夜晚冷是因为沙子存不住热。」

这话说对了一半——而且是关于空气的那一半。沙子确实储存得不多。

但把同一个沙漠搬到海岸——撒哈拉沿着大西洋和地中海延伸——那里的沙子和别处的沙子是一样的。整个撒哈拉——夜晚比白天低13到20摄氏度。在它自己的海岸线上——下降往往不到10度——因为从海上来的空气是潮湿的。地面没有变。变的是头顶的东西。

沙子是答案的真实部分是——而且是小部分。沙子决定 surface 散热的速度。空气决定那些热是否会有任何回来。

两千年来——每个人都把这个搞反了。露水是水——出现在草上过夜——显然的解释是从天上落下来的。后来的科学家走得更离谱——认为露水和霜是地面变冷的原因。

查尔斯·韦尔斯——伦敦的一位出生在查尔斯顿的医生——决定验证一下。从1811年开始测量——远在你有曾曾祖父之前——三个秋天他跪在冰冷的草坪上用温度计记录。

在晴朗无风的夜晚——他把草的温度记得比几英尺上方的空气低得多。差距在华氏7到9度——或摄氏4到5度。冷先到来。露水随后出现——落在一个已经在散失热量的表面上。

然后来了那个一锤定音的实验。他把一张硬纸板弯成低矮的屋顶——立在一片草地上。纸板下面和旁边开放的草地上——他各放了一只相同的毛毡包。到早晨——被盖住的毛毡吸收了一点水——暴露的那只多了八倍的水。

他注意到了一个任何人都可以验证的事：在多云或有风的夜晚——草从来没有比空气冷多少。云也是水——以液滴而不是不可见的水蒸气的形态——也是一条好得多的毯子。韦尔斯在1814年发表了这一切——皇家学会给他颁了一枚奖章。

所以地面不只是在夜晚冷。它过冷了——沉到上方空气的温度以下——除非头顶有什么东西阻止了这种下坠。

韦尔斯用了三个秋天——因为他在跟所有人争论。你只需要一个晴朗的夜晚。

⚠ 黑暗道路上的水盆是滑倒危险——所以睡前告诉大人你的水盆在哪。

被盖住的盆应该接近空气的温度。开放的盆应该更冷——经常低好几度——在寒冷的夜晚——它的邻居保持液态——它可能结一层薄冰。两者处在完全相同的空气中。唯一的不同是每片能看到多少天空。

把这个再往前推一步——出现了最奇怪的结果。

氮和氧几乎不辐射——所以空气保持自己的热——而地面散失自己的。一旦一面辐射的速度超过了空气能补充的速度——它最终会冷过空气。让它冷到足够——水蒸气就在它触摸的表面重新变成液体——那就是凝结。它开始时的温度就是露点。继续越过冰点——水以冰的形式出现。那就是霜。

现在的破绽。气象学家在一个叫百叶箱的白色开百叶的盒子里测量空气温度——离地一米。在一个晴朗无风的夜晚——下面的草可能比那个盒子冷好几度——正如韦尔斯记录的那样。所以官方的最低温度可以读3摄氏度（37华氏度）——而每一根草都在零度以下——黎明时白茫茫一片。

下一个结霜的早晨从卧室窗户往外看。开放的草坪是白的。树下的草——或花园桌下的草——仍然是绿的。同一个夜晚——同样的周围空气——同样的草。所有的绿色斑块多的是头顶返回了它们的热。

沙漠头顶什么都没有：没有云——几乎没有水蒸气——再往外——太空——什么也不归还。沙子把薄薄一层储存的热在黑夜最初的几个小时里交出去——然后就什么都不剩了。到了黎明——一个中午能烫伤手的地方——已经整晚把自己的热静静地辐射进了天空——上面没有任何东西接住它。

觉得有用？保存下来。

打印复制分享分享此文章电子邮件WhatsApp复制链接其他应用…电子邮件GmailOutlook个人 — outlook.com, hotmail.com, live.comOutlook工作或学校 — Microsoft 365Apple Mail / Outlook桌面打开你的默认邮件应用儿童科学 — https://science.ocaho.com/articles/why-a-desert-gets-cold-at-night`
    },
    hero: `images/why-a-desert-gets-cold-at-night/766feb67fa.webp`,
    images: [`images/why-a-desert-gets-cold-at-night/5fecd156f3.webp`, `images/why-a-desert-gets-cold-at-night/0acf4a668c.webp`, `images/why-a-desert-gets-cold-at-night/a7a25b8be7.webp`],
  },
  {
    id: `why-does-ice-float`,
    category: `physics`,
    date: `2026-08-09`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Does Ice Float?`,
      zh: `冰为什么浮在水面上？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `冰块浮在饮料上，谁也不觉得奇怪。可蜡烛油滴进融化的蜡烛油里会沉，巧克力也一样。几乎所有固体都会在自身的液体中下沉——唯独冰例外。为什么会这样？`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `冰块坐在饮料的顶部——没有人觉得这有什么不妥。现在看一根烧过一会儿的蜡烛。把一块硬蜡滴进灯烛周围的蜡池里——它沉了下去。巧克力也是一样——在融化的巧克力里。地球上几乎所有固体都会在自身的一滩液体中下沉——冰是唯一的特例。那么为什么结冰的水浮在它的来源水上？

冻结通常会把一种物质压得更紧。水做相反的事：当它结冰时——它的微小部件锁定在一个充满孔洞的刚性图案里——孔洞需要空间。这种怪异之处就是为什么冰封的池塘下面还有活鱼。

你周围的一切都是由原子构成的——一种普通物质能被拆分的最小单位。原子很少单独存在——它们结合成小团体——那样的团体就是分子。

分子从不静止。热就是那种运动的能量：某物越热——它的分子就越剧烈地振动和互相推挤。

让一种液体冷却——推挤减弱。在某个温度以下——分子不再能到处乱撞——它们陷入一种规则的重复排列。那就是冻结。

陷入一种排列几乎总是意味着挤得更近。同样的分子占据更少的空间——所以冻结后的版本按体积算比液体更重。体积的重叫密度。

任何密度比周围液体更大的东西都会下沉：蜡烛油、巧克力、几乎其他所有东西。

冻结通常把一种物质挤得更小——所以固体沉到底部。水拒绝服从。要找出为什么——看一个单独的水分子。

一个水分子有三个原子：一个氧——连接着两个氢。两个氢不在相对的两侧。它们都伸向分子的同一侧——所以分子弯成一个宽宽的V形——氧在V的尖端。

每当两个原子相连——它们共享一对电子——那些把每一个连接绑在一起的负电微粒。氧比氢更用力地拉扯那对共享电荷。

所以共享电荷靠氧更近——让V的尖端略带负电——而两个氢的正电微微偏向另一端。分子在电性上是不对称的。

相反的电荷相互吸引——所以一个分子的正尖端被另一个分子的负尖端拉扯。那种微弱的吸引力叫氢键。

它比分子内部的连接弱得多。在温暖的日子里——分子振动得过于剧烈——它根本抓不住。一个键形成——存活不到万亿分之一秒——就被撕裂了。

那种无止境的抓取和释放就是水能流动的原因：什么都不保持不动——所以分子不断滑入任何缝隙。带走热量改变了这一点。

带走足够的热量——挤推最终输了。在0摄氏度（32华氏度）——振动已无法打碎这些键——每个分子都把邻居抓住。

现在角度起了作用。每个分子有两个正尖端可以提供——它的负端上有两个键的空间。所以每个分子连接四个邻居。

几何是固定的。这四个方向尽可能分开——指向一个四面体的角——底面为三角形的金字塔。

当每个分子都这么做时——只有一个排列能奏效。分子构建六边形环——六边形——边对边连接——重复到无穷。那种规则的排列就是晶体——而六边形排列就是雪花有六个角的原因。

这是重要的部分。以固定角度握住——意味着以手臂的长度握住。片刻之前这些分子还能挤入任何缝隙——现在每个分子都被钉住了——每个六边形的中间都是空的。

每个环都有一个空的中心——同样的分子——同样的数量——但六边形以手臂的长度把它们撑开——需要的空间比它们滑挤在一起时更大。

孔要占据空间。冻结一壶水——没有一个分子逃掉——所以冰的重量和水完全一样。它只是需要一个更大的壶。

膨胀约为每百份中的九份。一杯水结成一杯多一点的冰。

体积增大而重量相同——意味着密度变小——所以冰浮起来——总是浮到相同的深度——因为膨胀率不变。一个漂浮的方块有十一分之十二在水面以下——只有最后十二分之一露出来。

去打开冷冻室。在一个装满水的托盘里冻出的冰块——顶部鼓出一个圆顶或一根冰刺；瓶子放在里面太久会从侧面裂开。那个鼓包就是多余的空间——没有别的地方可去。

几乎所有人对漂浮都有一种不同的解释。

「冰浮起来是因为里面充满了小气泡。」

家庭制冰冰块浑浊的中心大部分是困住的空气——自来水携带着溶解的氮和氧——前进的冰把它们挤向中间——那里最后才冻。但那块冰块透明的外壳几乎不含气泡——它照样浮得很好。一块冻得足够慢、通体透明的冰浮到相同的深度。

气泡是乘客——真正举升的间隙在晶体内部——小到看不见。

所以漂浮与被冰困住的任何东西无关——而与分子如何堆叠完全有关。没有人看到那种堆叠——直到大约一百年前——但它的形状一直在落在人们的衣袖上。

每片雪花都有六个角——站在外面看雪的人都能看到。

1611年——约翰内斯·克卜勒——大约四十岁——布拉格皇帝的天文学家——看着雪在他过桥时落在他大衣上。他写了一本关于它的小书当作新年礼物——问一个问题：为什么总是六个？那是在你的曾曾祖父出生之前很久了。

克卜勒猜测答案在于堆积在于任何物质的最小微粒如何堆叠在一起。把炮弹或石榴籽尽可能密集地堆起来——每一颗在它那一层里都碰到六个同类。这是一个很好的猜测——但是错的——因为冰是按氢键允许的间距堆得尽可能松的。

然后三百年几乎什么也没发生——原因并不浪漫。没有科学家能够看——仪器不存在——而分子在任何显微镜下都是不可见的。

1885年1月的一个早晨——佛蒙特州杰里科的一个19岁农场少年威尔逊·本特利把一台相机装到了显微镜上拍了一片雪花晶体。他做了一辈子——拍了五千多张照片。没有两片是一样的——每一张照片都有六个角。

证据确凿无疑。形状由什么造成仍然是猜测。

让X射线穿过晶体——它们从内部的原子层上弹开——把一个光点图案投射到照相底片上。从这些光点可以反推出排列方式。

1921年物理学家大卫·丹尼森对一块冰做了同样的事——图案是六边的。解读他的测量结果——威廉·亨利·布喇格推断出分子必须怎样排列。每个氧原子坐在一个由四个氧原子组成的四面体中央——每个六边形的中心都是空的。

克卜勒四百年之后——孔洞落在了纸上。它们引起的膨胀足以在家里测量。

百分之九是一个可以在你自家冷冻室里测量的数字。

⚠ 密封玻璃瓶中结冰可能把瓶子撑裂——所以用塑料瓶——顶部不要盖。在整理冷冻室之前问大人。

冰应该突出你的胶带大约9毫米（三分之一英寸）。量侧壁很关键：中间最终鼓成圆顶——因为它是最后冻结的——除了向上无处可去。

如果你的水深从10厘米开始——尺子应该显示的高度。

如果你量出来是6毫米而不是9毫米——看你的容器：向外斜的侧壁给了冰更大的宽度——所以它爬得没那么高。

把那个数字拿到冬天的池塘边应用。

当池塘上方的气温降到冰点以下时——表面先冻。如果冰像其他所有固体一样——那层冰会沉——下一层会沉上去——池塘会从底部开始填满。

相反冰浮在原处不动——作为盖子。

水在略高于冰点时也最重——大约4摄氏度（39华氏度）——因为在此以下分子已经开始向开放的排列展开。所以最冷的水升到顶部并在那里冻结——下方的水温保持在四度左右。

盖子阻止池塘蒸发——也挡住会把冷水再次搅下去的风。落雪是真正的绝热体：减慢热量逃逸。蛙在泥里冬眠——通过皮肤吸收氧气——鱼在冰下继续游动。浅水池可能冻实——但真正的池塘几乎从不。

所以答案一直在你的杯子里浮动。蜡烛蜡和巧克力在自身中下沉——因为冻结把它们的分子拉得更近。水冻结成六边形——每个中心都是空的——所以它需要更多的空间而不是更少。你玻璃杯里的方块和冬天池塘上的盖子是一个把戏：一种只在一个角度上起作用的键。

觉得有用？保存下来。

打印复制分享分享此文章电子邮件WhatsApp复制链接其他应用…电子邮件GmailOutlook个人 — outlook.com, hotmail.com, live.comOutlook工作或学校 — Microsoft 365Apple Mail / Outlook桌面打开你的默认邮件应用儿童科学 — https://science.ocaho.com/articles/why-does-ice-float`
    },
    hero: `images/why-does-ice-float/84ef50ff2c.webp`,
    images: [`images/why-does-ice-float/e9714892e3.webp`, `images/why-does-ice-float/fc50a5ad7a.webp`, `images/why-does-ice-float/1ed45ad9ce.webp`],
  },
  {
    id: `why-doesnt-a-spinning-top-fall-over`,
    category: `physics`,
    date: `2026-08-09`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Doesnt a Spinning Top Fall Over?`,
      zh: `旋转的陀螺为什么不会倒？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `把陀螺放在桌上转动——它倾斜到一个角度如果是铅笔的话早就倒了——然后就那样待着，慢慢地转圈。没有东西撑着它，没有东西把它拉直。是什么阻止了它倒下？`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `把陀螺放在厨房桌上转动——看会发生什么。它倾斜——真的倾斜——倾斜到一个如果是铅笔会一瞬间就倒下的角度——然后就那样待着，慢慢转圈前行。没有东西撑着它，没有东西把它拉直。那么是什么阻止了它倒下？

什么也没阻止。重力拉着那颗陀螺向下——和它拉桌上所有其他东西一样用力——而且重力赢了。改变的是倒下的方向是从哪显示出来的。

把一支铅笔立在钝端——轻轻倾斜——松手。五秒钟——整个谜题就在你面前了：它顺着倾斜的方向立刻就倒了。

每一个物体都有一个重心——一个可以把所有重量视为同一点来处理的点。在陀螺上它位于身体的中上部分——远高于金属尖端。

重力在那里向下拉。桌子在尖端向上推。两个推力大小相等。但它们作用在不同位置——一个在身体上——一个在桌面。

两个相等但这样错位的推力产生扭矩：一种扭转。正是你的手施加在普通的门把手或瓶盖上的那种力——它唯一的工作是让东西旋转。

现在听起来像花招的部分来了：倒下就是旋转。你的铅笔绕着桌上的一条水平线转了——划过一个四分之一的圆弧——碰到了木头。

所以重力从来不把任何东西推平。它施加一个推力——推力产生旋转——那就是旋转——那就是你叫的「倒下」。一切取决于物体到达时已经在做什么。

一个旋转的陀螺已经在大规模地旋转了——绕着自己的轴——那条从金属尖到把手穿过的线。

那个旋转有一个正式的名字。物理学家叫它角速度：一个东西旋转的速度——以及停下它会有多难。叫它旋转。

旋转也有一个方向：沿轴的方向——所以一个倾斜的陀螺有一个倾斜的旋转。旋转从来不只是个数量。它是一个数量瞄准了一个特定方向——而那个方向可以单独改变。

想象你在沿一条直路骑自行车。你有一个速度和一个方向。一个跑步的伙伴从旁边猛推你的车把。你并不停——你的速度也不怎么变。你的方向变了：你急转向一边——依然以完全相同的速度前进。

重力的扭转对陀螺的旋转也这么做。它不碾压它——它从侧面到达，操纵它——所以旋转保持完整——而它的方向被转向一边。

而旋转的方向就是轴。操纵旋转你就把陀螺的轴摆到了新的方向。那个横向摆动叫岁差——一个倾斜的陀螺在它存续期间做的就是这个——什么都不做。

所以重力的扭转从不把陀螺推平。它横向操纵旋转——陀螺跟着轴走。这留下了一个明显的疑问：没有人横推它。

两个错开的推力产生一个扭转。陀螺横向回应它。推力晚到了四分之一圈——横向不是陀螺做出的决定。它缘于边缘在运动中——自行车轮展示得最好。

把自行车前轮卸下来——握住轴的两端——让别人用力转它。现在试着把轮子向左侧倒。它拒绝——并朝你从未推过的方向逃开——力气大得能扭你的肩膀。

跟着轮缘上的一段走——解释就出现了。把轮子侧倒意味着把轮缘的顶部往一个方向推——把底部往相反方向推。在顶部的那段收到了一个冲量——并带着它传遍整个轮子。

一个冲量不会立刻变成运动——需要一小会儿。在那段时间里旅行了四分之一圈——到达了轮子的侧面。运动最终出现在那里：垂直于你的手——偏了四分之一圈。

推一个旋转的轮子——它在偏过推力的四分之一圈处做出反应。重力不断推一个倾斜的陀螺——所以陀螺不断横向迈出四分之一圈——然后另一个——然后永远不到达地板。

陀螺绕那个圈转得多快完全取决于有多少旋转要操纵。

扭转每秒供应同样数量的操纵——无论陀螺在做什么。操纵一个小的旋转会大幅改变它的方向。操纵一个巨大的旋转只是微微拨动它。所以一个飞转的陀螺缓缓绕圈——而一个精疲力竭的陀螺飞速绕圈。

你看到过这种事——很可能把它解读为陀螺变差了。刚从你手指上下来时它几乎垂直——转着缓慢慵懒的一圈。在停下的前几秒它突然倾斜——绕得像什么发慌的东西。重力并没有开始更用力地拉——只是剩下的旋转少了——同样大小的扭转要操纵的就更少了。

「旋转战胜重力。这就是撑起陀螺的东西——转得够快的就永远不会倒。」

重力从来没有一刻放过陀螺——圆圈运转就是证据。那圈缓慢的行进就是重力的拉力——横向表现的。去掉重力——就没有扭转也没有圈：陀螺会永远指向一个方向——悬挂在那里。注意数字的方向是反的。如果这是一场战斗——转得更猛应该看起来更剧烈。但它看起来更平静——因为一个大旋转更难操纵。

所以圈速是对剩余旋转量的衡量。慢圈意味着还有很多——快圈意味着快没了。所以有什么东西一直在悄悄地消耗旋转。

1851年——远在你有曾曾祖父之前——莱昂·傅科在巴黎先贤祠的屋顶下挂了一个钟摆。它的摆慢速偏转——因为建筑在它底下旋转。傅科认为人们误解了这个演示。

所以1852年他和仪器制造商保罗-古斯特·弗朗甘造了一个更简单的东西：一个青铜轮子挂在两个转动的黄铜环里——指向它想指的方向。一根绕在主轴上的绳子把它转起来。

每分钟一万两千转——每秒两百转。

这样旋转——轮子把轴对准一个远远的地方——而房间和行星在它底下旋转。傅科把这个装置命名为陀螺仪——来自希腊语的「看到旋转」。

然后它慢下来了。轴承中的摩擦消耗了旋转——而他大约有十分钟的观察时间——它就停了。这对讲课来说很充裕——但对导航去任何地方都没用。半个世纪里陀螺仪一直是给观众看的小玩意。

最终救场的是电动机。赫尔曼·安许茨-肯普夫是一位艺术史学家——计划进行一次潜艇北极探险。在那儿磁罗盘几乎毫无用处：指针几乎笔直地指向地面。1908年他的方案通过了测试：陀螺罗盘——一台全天由电动机稳定旋转的陀螺仪。

陀螺仪直到有人阻止旋转耗尽才变得有用。你的陀螺没有电动机——这让它绕圈变成了一次你可以计时的倒计时。

用一支铅笔造一个陀螺——然后让它在不碰旋转的情况下绕得更快。

⚠ 把铅笔削尖并戳过卡片——是找到手指头的绝佳方法。让大人来戳——在折叠毛巾上。

预测是高陀螺绕得更快——确实每次都这样。旋转什么都没变——只是圆圈的位置变了。向上推增加了重心和触地点之间的距离——扩大了重力拉力和托盘推力之间的间隙。更大的间隙意味着更大的扭转——更大的扭转意味着更强的操纵。

最后几秒是同一个配置在跑反方向。倾斜扩大——圆圈收紧——陀螺终于倒了——这是它唯一一直拒绝做的事。

每一个你转过的陀螺都在向你展示这一点——而且它太像失败了以至于没有人在看。那缓慢的倾斜和漂移就是重力的全部努力——横向表现。这就是陀螺保持直立的原因。

陀螺最终当然会侧躺。摩擦——两个表面相互滑动时的拖拽——在尖端和空气中窃取旋转。它和你用手转动的自行车轮上耗尽旋转的是同一个小偷。随着旋转逐渐被抽走——操纵增长——圆圈收紧——其中一个扩大的倾斜把陀螺放倒在桌上。

所以什么也没有撑起你的陀螺过——也不需要。重力从第一秒到最后一秒都拉着它——最终得到了它想要的。它只是不得不绕着圈子才能到那里。

觉得有用？保存下来。

打印复制分享分享此文章电子邮件WhatsApp复制链接其他应用…电子邮件GmailOutlook个人 — outlook.com, hotmail.com, live.comOutlook工作或学校 — Microsoft 365Apple Mail / Outlook桌面打开你的默认邮件应用儿童科学 — https://science.ocaho.com/articles/why-doesnt-a-spinning-top-fall-over`
    },
    hero: `images/why-doesnt-a-spinning-top-fall-over/026f621a38.webp`,
    images: [`images/why-doesnt-a-spinning-top-fall-over/0e2bb7693b.webp`, `images/why-doesnt-a-spinning-top-fall-over/e95dca6d8c.webp`, `images/why-doesnt-a-spinning-top-fall-over/cceea6078d.webp`],
  },
  {
    id: `why-doesnt-your-stomach-digest-itself`,
    category: `history`,
    date: `2026-08-09`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Doesnt Your Stomach Digest Itself?`,
      zh: `胃为什么不会消化自己？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `吞下一块鸡肉——大约两小时后它就被拆解成了肉眼看不见的小碎片。这需要酸——和专门切肉的工具。你的胃也是肉。那么为什么鸡肉没了而装它的袋子却完好无损？`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `吞下一口鸡腿肉——它大概还能存在两小时。到那时它已被拆解成肉眼看不见的碎片。这需要酸——和一把专门把肉切成小块的工具。你的胃是肉。那么为什么鸡肉没了而装它的袋子却完好无损？

你的胃壁没有任何地方比你的晚餐更坚韧。它靠三条把戏活着——没有一条是装甲。

你胃里的汁液是盐酸：大部分是水和少量溶解于其中的极酸物质。你每天制造多达2升（2夸脱）那种腐蚀性汁液——想象一大瓶苏打水——每天新鲜酿造——你一生中的每一天。

单靠酸拿鸡腿骨没办法。醋也是酸的——肉在里面泡一夜变软变白但显然还是肉。第二种成分做真正的消化工作。

它叫酶：你的身体制造的一种工具——用来反复促成一种特定的化学变化——用完不完。这种酶叫胃蛋白酶。它唯一的工作是切割蛋白质——肉的建筑材料、蛋白和你身体的大部分。胃蛋白酶把长蛋白链切成短到能吸收的碎片。

而这就是麻烦开始的地方。你的胃壁是蛋白质——下面的每一层都是。

1772年——伦敦外科医生兼解剖学家约翰·亨特向皇家学会报告了一件怪事：死掉的动物常常被自己的胃从里面吃掉——而活着的动物从来没有。你的曾曾祖父还没有出生——亨特说不出什么在死亡时关闭了。

第一种防御在两种工具中的任何一种到达你的晚餐之前就来了。你的胃壁是一层紧紧排列的活细胞——构成每一种生命体的微观密封单位。其中一些细胞制造酸——但它们实际上从不装任何酸。酸本质上是水中游离的氢——而这些细胞把那粒氢一个一个地穿过自己的表面推出去。细胞内部保持着和普通自来水一样温和。

胃蛋白酶受到同样的对待——但做得更好。胃蛋白酶是一个分子：一组原子锁在一种形状里。一道沟沿其长轴分布——一条蛋白链落入那道沟就被切成两半。细胞把胃蛋白酶带上四十四个多余的片段悬挂在一端——折叠盖在沟上。那样加盖之后——这种工具叫胃蛋白酶原——完全不切割任何东西。

酸去掉盖子。周围足够酸时——折叠尾松开摆开——解放的沟把它切断。一个加盖的工具在开放中武装了自己——距离制造它的细胞很远。

两种工具都不在制造它的细胞内构成危害。两者都被组装成只有在你的晚餐里才有害的东西。这就解决了一半的问题——因为你的晚餐直接贴着胃壁压着。

不是完全贴着它。用舌头舔你的脸颊内侧——那种滑腻感是黏液——一种厚厚的液体凝胶——你的身体在任何需要把什么粗糙的东西从什么精致的东西上隔开的地方都涂上一层。你的胃在它的内表面上铺了一层这种保护毯——0.2毫米（0.008英寸）深。五分之一毫米是两张纸。

一薄层毯听起来没希望。它之所以起作用是因为它是凝胶而不是液体——所以里面没有任何东西翻搅——唯一的通过方式是渗透。胃蛋白酶连那都做不到。按分子的大小它是个巨人——太笨重了在纠缠的链束之间挤不过去。

游离的氢更难——因为它是最小的东西。所以下面的细胞用相反的化学物质对抗它——向上推碳酸氢盐——小苏打——穿过毯子。碳酸氢盐在它和游离氢相遇的瞬间中和它。每一个渗透的粒子遇到一个向上的粒子——两者在途中都被摧毁。生理学家把这叫黏液-碳酸氢盐屏障。

研究人员用细得足以在不撕破毯子的情况下滑进去的电极测量了结果。顶部它和醋一样酸；底部它和淡水一样温和。化学家以阶梯量酸度——每向下一个阶梯弱十倍——毯子跨越了五个阶梯。

五个酸度阶梯——跨越两张纸——醋一样酸——胃蛋白酶停下来——毯子——淡水一样温和——活着的胃壁——酸从上往下渗透；碳酸氢盐从下往上推——横跨一页纸的距离——酸度降低了十万倍。而温和感就是胃蛋白酶死的地方：过了某一点——工具永远散架。所以毯子一次做两件事——物理上阻挡切割器——化学上耗尽酸。

毯子可以刮擦——而你整天都在被刮擦：被食物——被胃自身的肌肉搅动——被胃蛋白酶——它会不断地啃咬表面。

更新从不停止。新鲜黏液不断从下方被推上来——和表面被吃掉的速度一样快——所以毯子保持大致相同的厚度。下面的胃壁也在更换：最表面的细胞最多存活几天——然后脱落——被吞下——和午饭一起被消化。

当有什么东西确实穿透时——修复快得惊人。1984年研究人员在大鼠身上剥去了小块胃壁——然后观察。三十分钟内——两边幸存的细胞已经变平——开始滑过缺口。一个小时内——裸露的缺口又盖住了。

所以胃壁靠不断地自我更新来保持完整。其中任何一步都可能落后——然后你就得上一个洞。

当毯子的阻挡和修复跟不上速度和节奏——酸和武装了的胃蛋白酶对待胃壁就像对待一根鸡腿骨一样。剩下的是一片原始创面——有时有一个硬币那么宽。它叫溃疡——在医学了解它之前——它杀人。

「溃疡是压力和辛辣食物引起的。」

焦虑不会让胃酸变浓——辣椒不会让黏液变薄。大多数溃疡是一种叫幽门螺杆菌的细菌造成的——而它能在几乎任何别的东西都活不下去的地方存活——正是你刚才读到的那条毯子。它不喜爱酸——它游到凝胶底部——碳酸氢盐已经把那里变成和淡水一样的温和环境——靠着胃壁定居。它携带尿素酶——一种制造氨以维持自己周围温和的工具。其余大多数溃疡来自止痛药——如阿司匹林和布洛芬——它们悄悄地切断黏液和碳酸氢盐的供应。

所有这些都源于毯子：一种无法在酸中存活的生物——仍然生活在你的胃里——条件是它钻进黏液下面留在那里。这正是为什么一个世纪里没有人发现它。

一百多年前——意大利科学家朱利奥·比佐泽罗在狗的胃壁上画出了螺旋生物。其他人在人身上发现了同样的形状——所有人都无视了：每个人都知道细菌不能在胃酸中存活。

到你父母小的时候——解释已经安顿而舒适了：溃疡来自过多的酸——由担忧和不良食物引起。最终把酸降下来的那些极赚钱的药物效果很好——你一停——溃疡就回来了。

然后1979年——罗宾·沃伦——澳大利亚皇家珀斯医院的一位病理学家——在他的显微镜下不断遇到弯曲的生物。它们总是恰好位于胃壁受损的地方。他被告知那是器械污染。1981年——一位名叫巴里·马歇尔的年轻医生站在了他这边。

培养这种生物花了一年——因为盘子两天就被扔掉了。1982年复活节——实验室太忙了没人看——一批培养皿在培养箱里坐了五天。菌落出现了。

论文跟着在1983年和1984年发表——几乎没有人信服。所以1984年7月马歇尔自己吞服了这种生物。十天后——活检——他自己胃壁的一小块——显示了胃炎——溃疡前的炎症。他和沃伦分享了2005年的诺贝尔奖。现在溃疡已经可以用抗生素治愈了。

甘蓝水是酸碱指示剂：它遇酸变粉色——在温和环境中保持紫色。做两组凝胶——往一组里加小苏打——看粉色在交界处立刻停止。

⚠ 热锅和开水：让大人加热——然后让一切先冷却。

普通凝胶通常在十分钟内从底部变粉色。加了小苏打的那组在顶部保持一条粉色带——下方保持紫色。同样的酸——同样的深度——唯一不同的是里面等着的是什么。

所以鸡肉和胃是同一种材料——酸会把胃拆掉。它被三重阻隔。没有任何危险的东西在细胞内部制造。毯子在酸到达之前就把它耗尽了。胃壁的自我重建速度快于任何东西能吃它的速度。

这些防御中没有一种是永久的。每一种都消耗能量——你的胃每一秒都在支付这笔账单——只要你活着。这就是亨特在1772年看到的。身体停止支付——停止修复——毯子变薄——几小时之内胃就真的开始消化自己了。袋子从来不如肉更坚韧。它只是更快。

觉得有用？保存下来。

打印复制分享分享此文章电子邮件WhatsApp复制链接其他应用…电子邮件GmailOutlook个人 — outlook.com, hotmail.com, live.comOutlook工作或学校 — Microsoft 365Apple Mail / Outlook桌面打开你的默认邮件应用儿童科学 — https://science.ocaho.com/articles/why-doesnt-your-stomach-digest-itself`
    },
    hero: `images/why-doesnt-your-stomach-digest-itself/883ba6c2f4.webp`,
    images: [`images/why-doesnt-your-stomach-digest-itself/17088c2c2f.webp`, `images/why-doesnt-your-stomach-digest-itself/e222285c23.webp`, `images/why-doesnt-your-stomach-digest-itself/498ed84094.webp`],
  },
  {
    id: `why-does-popcorn-pop`,
    category: `chemistry`,
    date: `2026-08-09`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Does Popcorn Pop?`,
      zh: `玉米粒为什么会爆开？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `把玉米粒丢进热锅里——整整一分钟，什么也听不见，只有它们在锅里滑来滑去。然后一颗像烟花一样炸开，其余的跟上，三十秒后锅盖就被顶了起来。锅里没加任何东西。一颗黄豆大小的硬珠子，变成了能立在你指尖上的白色大块。那么那些白色原来藏在哪里？`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `生玉米粒在热锅里躺了整整一分钟——什么也没发生。它们在锅底滑来滑去，你能听见声响。然后一颗猛地炸开——像烟花——其余的跟上——三十秒后锅盖开始往上顶。锅里没有加任何东西。一颗黄豆大小的硬珠子膨胀成了一大块白。那么那团白色原来藏在哪里？

它一直藏在珠子里面——和牙齿一样硬。要变得又白又软——一颗玉米粒必须在一个密封的盒子里面把自己煮熟——然后把盒子炸碎。

拿起一颗生玉米粒看一看——你手里拿的几乎全是淀粉——玉米植物在每粒种子周围塞满的那种硬质白色食物——和厨房橱柜里的玉米淀粉完全一样。

锁在淀粉里的是水——不是你能倒出来的水滴——它被困在微小的淀粉颗粒里——大约占玉米粒七分之一的分量。玉米粒在开口罐子里搁置一年会因为丧失水分而爆得差——或者干脆拒绝爆。

包在外面的是壳——科学家叫果皮的那种玻璃状硬皮——由纤维素构成——让芹菜多丝的那种硬纤维。在大多数种子上——那样的皮只是包装。在爆米花上——它就是整个机械装置——它更厚——更硬——几乎不透水——意味着几乎没有东西能朝任何方向通过它。甜玉米和饲料玉米是同一个植物的不同品种——都没有这样的壳。

你已经见过这壳了——就是塞进两颗后牙之间赖一整天不走的那块纸片。

所以玉米粒就是一个密封的盒子——水锁在里面的盒子。平底锅里的开放水——只是沸腾变成蒸气跑进空气里——这引出明显的问题：为什么这把水不这样做？

因为它无路可走。加热锅——水开始在100摄氏度（212华氏度）做水做的事——就是汽化——蒸汽占的空间比它来源的液体大几百倍。在开口锅里——膨胀没有危害——因为蒸汽往上跑了。在里面是没有东西可以跑进去的。

所以水远远超过自己的沸点还保持液态——被困住却无法变蒸气的水叫过热——这对水来说是紧张的状态。

每升高一度就对壳的内壁多推一把——那推力叫压力——当玉米粒准备好时——压力已经爬到了大约9.3巴（135 psi）——这比竞赛自行车胎还多——装在一颗你指甲盖下面就能藏住的种子里。

大气在每平方英寸15磅上压着你——一颗玉米粒顶住九倍。

壳扛着——蒸汽在推——壳破了——淀粉和水——135磅——翻过来。密封——挤压——结束。壳决定时间。一颗玉米粒变成了一个处于巨大压力下的密封盒子。但只凭压力只会把它像榛子一样裂开——而裂开的榛子没人的爆米花概念。

在压力爬升时——淀粉一直在做别的事——淀粉在湿热的条件下不会硬——颗粒膨胀——软化——合在一起变成一种浓稠有弹性的面团——正是生面条在沸水里变软的原因——厨师把这种变化叫糊化。

在玉米粒的面团比任何锅里的温度高得多——它被从每个方向压紧——所以它待着不动——它是一块占据了一个它走不掉的柔软白色糊。

那个顺序比任何一个细节都重要。要是壳早放手了——压力会在淀粉还硬着的时候就跑掉——你会得到一颗裂开的焦珠子。正因为壳坚持——当那个时刻到来时——淀粉是软的。

那个时刻惊人地精确。2015年两位法国物理学家艾曼纽·维罗和亚历山大·波诺缅科缓缓加温玉米粒并数结果——在170摄氏度（338华氏度）只有大约三分之一爆炸——高十度就几乎每一颗都爆。

所以盒子在一个你能调到刻度的温度下倒塌——里面是软化的淀粉和过热的水在等着。

壳一裂开——里面的压力瞬间归零——所有过热的水被释放——每一滴立刻变成蒸汽——盒子里的能量现在有地方去了——蒸汽把软化的淀粉往外推——把它打成泡沫——一种全是气泡的固体——就像洗澡海绵一样。

在这个过程中——玉米粒把自己从里面翻了出来。然后泡沫碰到冷空气——瞬间停死——大约百分之一秒它就凝住了——你吃的东西是一个爆炸冻在半路时的形状。

「爆声是壳裂开的声音。」

维罗和波诺缅科用高速摄影机拍下了玉米粒——同时录下声音——裂痕先来——几乎没有声音——爆炸声在逃走的蒸汽留下空腔之后才到——那些空腔像小鼓一样共鸣——软木塞从瓶子里出来也是同样的声音。

这就是全部过程——跑得比眨眼还快。水被困住了——水过热了——压力上来了——淀粉软了——壳破了——蒸汽跑了——泡沫凝住了——碗里的每一块都完成了这全部七个阶段。

人类爆玉米几千年了——对这些一个字都不知道。连改良爆米花的种植者都没想过他们在改良什么。

奥维尔·雷登巴克尔和查尔斯·鲍曼在普渡大学读农学认识——1940年一起创业。从1959年开始一个爆米花品种手工杂交给另一个——一季接一季——在纸袋下人工授粉——保留爆得最好的那个。

他们没有方法去问一株植物它为什么好——他们能做的只是量一杯出来爆——记录膨胀了多少。那个唯一可用的数字——所以膨胀就是他们挑选的东西。等到1965年——你的祖父母还小——才长出一个比任何在售品种爆得更远的品种。

解释又晚了十八年。1983年——堪萨斯州立大学卡尔·霍斯内领导的一个团队用电子显微镜拍下了爆开的玉米粒——还做了一件简单得多的事——他们在加热前在壳上划了一刀——被划过的玉米粒安静地烤焦了——它写道——壳是压力容器。人们一直在培育的品质一直藏在没人去量的那一部分——而那一部分我们把它扔了。

那个划痕测试小到可以在厨房重做。

你要故意破坏你的爆米花的一半——被毁掉的那一半会比成功的那一半教你更多。

⚠ 尖针又硬又滑的玉米粒是个危险组合——所以让大人来划。袋子出来是烫的。

戳过的多数烤焦不爆——没碰过的大多数正常爆开——你没有改变水——淀粉或温度——两堆来自同一包。两者之间唯一的区别是一道划痕——那就足以阻止一切。这正是1983年在堪萨斯发生的事。

所以白色一直在珠子里面——正是让珠子变硬的同一淀粉——被一直带着的水打成泡沫——在它塌下来之前凝住了。

壳也活了下来。翻一块爆米花——你会在底部找到一块小的深色碎片——卷曲发亮。那是被炸空了的压力容器的残片——它是有任何可以吃的东西的原因。维罗和波诺缅科还发现了那个瞬间的另一件事——一块用一条短淀粉腿蹬离热锅——跳进空中几厘米（一两英寸）——像一个极小的体操运动员。

下一次一锅静下来然后开始开火你就知道那寂静里包含什么了——那是一群密封的盒子越来越热——蒸汽没地方去——每一颗都在等自己的皮肤破。

觉得有用？保存下来。

打印复制分享分享此文章电子邮件WhatsApp复制链接其他应用…电子邮件GmailOutlook个人 — outlook.com, hotmail.com, live.comOutlook工作或学校 — Microsoft 365Apple Mail / Outlook桌面打开你的默认邮件应用儿童科学 — https://science.ocaho.com/articles/why-does-popcorn-pop`
    },
    hero: `images/why-does-popcorn-pop/1d302d2d27.webp`,
    images: [`images/why-does-popcorn-pop/ca543e796c.webp`, `images/why-does-popcorn-pop/9a8407c0bc.webp`, `images/why-does-popcorn-pop/de93b9f86a.webp`],
  },
  {
    id: `why-do-sunglasses-turn-a-screen-black`,
    category: `physics`,
    date: `2026-08-08`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Physics", "Everyday", "Light"], zh: ["\u7269\u7406", "\u65e5\u5e38", "\u5149"] },
    title: {
      en: `Why Do Sunglasses Turn a Screen Black?`,
      zh: `为什么戴上太阳镜屏幕就变黑了？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `戴上一副好墨镜看笔记本电脑——慢慢把头歪向一侧——画面在某处变暗——然后消失了——一秒钟前还是亮的长方形变成了黑色。电脑没问题——摘掉墨镜画面立刻回来了。那么那块屏幕在对它自己的光做什么——一副墨镜就能把它关掉？`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `戴上一副好墨镜看一台笔记本电脑——现在慢慢把头歪向一侧——到大约一半的时候画面变暗——然后不见了——一秒钟前还是一个亮长方形的地方出现了一个黑色长方形。笔记本电脑没问题——摘掉墨镜它立刻回来了。那么那块屏幕在对自己的光做什么——一副墨镜就能把它截断？

它在过滤它。这种屏幕由两块面对面滤光片构成——它们的自然状态是全黑——画面是从它们身边偷运过去的——一个微小方块一个微小方块地。

光以波的形式传播——波在行进中左右振动。在普通的日光中——振动指向各个方向——垂直——水平——以及之间每一条对角线。

偏振片是一种薄片——只让在一个选定方向振动的光通过——吸收其余的。把方向定为竖直——竖直光穿过去——水平光被挡住。好墨镜每块镜片都夹一片——所以标签上写「偏光」。

现在在第一片后面放第二片——把它转四分之一圈——两片方向垂直。从第一片幸存的光都在竖直振动——这正是第二片吸收的。没有光出来——两块偏振片交叉产生一种完全的黑——后面的灯泡看起来像没插电。

这里的每一块屏幕都从这里开始：交叉的两块滤光片——后面一个灯。就目前而言——这个安排没有用：你没法在一个永远是黑的长方形上画什么画。有什么东西必须把光偷运过那第二片。

有东西这样做了。两块滤光片并非紧压在一起。一个大约十微米宽的间隙把它们隔开——一微米是千分之一毫米。

一根头发直径大约七十微米——七个这样的间隙叠起来才有一根头发那么宽。

那个间隙里填满了液晶。它是一种由棒状分子构成的物质——像液体一样彼此流动——同时保持在一个方向上排列——就像晶体里的原子。每根棒就是一个单独的分子——如果放任不管——每根棒都会和它的邻居平行。

它们没有被放任。每一块玻璃板的内表面都被布朝一个方向擦过——留下微观的沟槽——棒从那里获得自己的方向。两块板被擦了四分之一圈的不同方向。所以贴着背板的棒指向一个方向——贴着面板的棒横在它们上面——中间的每一层都比下面那层多转一点。棒像螺旋楼梯一样盘旋着穿过间隙。

从底部进去的光跟着那个螺旋旋转——从顶部出来时振动方向转了四分之一圈——恰好是面板允许通过的那个方向。楼梯把光救了出来——那个方块就亮了。

一个亮方块只是画面的一半。要再变暗——屏幕用电把楼梯拆掉。

屏幕的每一块方块都带着透明的金属电极——面板前面涂一层——后面再涂一层。在它们之间加上电压——也就是从一边电推到另一边——间隙里的每根棒都感到横向的拉力。棒旋转直到和那个力对齐——指向前到后。它们不再盘旋了。

现在穿过间隙的光没有接受任何旋转——它到达前面滤光片时还在以原来方式振动——前面滤光片把它挡死了。方块变黑了。

光出来了——光停了——螺旋把它转了——没东西转它。同一个方块——开关切换。左边棒在盘旋——右边它们旋转到了指前指后的方向。那一个方块就是一个像素——画面中的一个单独的点。一块笔记本电脑屏幕大约有两百万个——每一个有自己的开关。这样造的屏幕叫液晶显示器——或LCD。你在这上面看过的每一张照片——游戏和视频始终是同一个闸门——开关——两百万遍。

这就引出了一件怪事——关于那盏灯。在背面滤光片后面是背光——一块穿过整块屏幕的白光面板——它有一个亮度——由你选择——无论前面出现什么——它都保持那个亮度。

把笔记本电脑屏幕慢慢歪离你——看暗的部分变浅。那些盘旋的棒只在光笔直穿过的时候才干净利落地旋转四分之一光——偏到一边的时候旋转错了——光就漏了。

「暗模式省电——因为黑色的像素是关着的。」

这里的黑像素不是关着的。它是一座闸门关着的灯——在后面熊熊燃烧——被挡住的光耗的电和跑出去的光完全一样。一些新屏幕逐像素发光——后面没有灯——在这种屏幕上——暗的画面确实省电。在背光后面没什么可省的。

这也解释了为什么这些屏幕的黑从来不是完全的黑。总有一点光从关着的闸门漏过去——就像你在暗房间里看电影里暗场时看到的那样。更怪的是——没有人是故意设计这一切的。它始于一种不肯正常融化的物质。

1888年——你的曾祖父母还小——一位奥地利科学家弗里德里希·莱尼策在加热他在研究胡萝卜胆固醇时制得的一种化合物——它在145.5摄氏度（294华氏度）化成了一种浑浊的液体——这很奇怪。继续加热——到了178.5摄氏度（353华氏度）浑浊突然就消失了——没有东西应该融化两次。

莱尼策看不到浑浊液体里面。1888年3月14日他把一份样本和一封信寄给了奥托·莱曼。莱曼有一架可以看加热过程的显微镜——他发现浑浊态同时在做两件事——它像液体一样倾倒——又像晶体一样弯折光线。1889年10月他发表了一篇关于他叫「流动晶体」的论文。

然后——八十年——几乎什么也没发生。流动晶体是一种被化学家和物理学家礼貌地辩论但没人知道怎么用的好奇心——部分原因是它们只在高温时才这样表现。1962年第一个通电的样品必须在125摄氏度（257华氏度）的加热台上——比沸水还热。

屏幕在任何人想到楼梯之前就来了。1968年5月28日美国电子公司RCA召开了新闻发布会——展示了由乔治·海尔迈耶团队开发的液晶显示器原型。他们的方法更粗糙——通电搅动液体——搅动的液体散光——所以屏幕发白。虽然比起真正的黑——发白的屏幕是个糟糕的替代品。宣布仍然让工程师去造数字表和袖珍计算器。

物理学家沃尔夫冈·海弗利希——同一团队的——在1969年夏天想出了扭转的主意——拿去给海尔迈耶。海尔迈耶不感兴趣——新装置需要两块偏振片——而RCA已有的那块不需要。更好的主意是比它替代的东西贵两块塑料片。

海弗利希走了。1970年10月他加入了瑞士巴塞尔的马丁·沙特——请他来做。几周内就成功了。他们1970年12月4日申请了专利——四天后发表了论文。论文标题命名了这个装置：扭曲向列型液晶。

一个被搁置了一年多的想法——有人接好线几周就做出来了。交叉滤光片加四分之一转简单得你可以在厨房桌面上自己装一个。

你的屏幕提供第一块滤光片——你的墨镜提供第二块。你只需要带中间的扭转部分——透明胶带做得出奇地好。

⚠ 胶带和墨镜是科学里最安全的东西——所以唯一真正的危险是别人的笔记本电脑。借之前先问。

无色胶带在无色袋子上显出一条一条的颜色——你转镜片它就换。被拉伸的胶带像楼梯一样扭转光的振动——每种颜色扭转的量略有不同。所以在任何一个角度都有颜色从墨镜里逃出来——也有颜色被吸收。数层数——你就能预测哪块换下一个。

所以回到歪头那件事。光在出来路上最后遇到的是面板滤光片——这种屏幕出来的每一丝光都已经排好了特定的方向——画面就是这样组装的。

你的墨镜也是偏光片——和屏幕表面那块做同样的工作。歪头就是转它们。在大约四分之一圈的地方——你让它们和屏幕交叉了——交叉的滤光片什么光都不过。屏幕没有变黑——你用自己的脸在它周围重建了它的快门——唯一能救你出去的那部分你没带来。楼梯还在那里——悄悄把光转了四分之一圈——让它出来。

觉得有用？保存下来。

打印复制分享分享此文章电子邮件WhatsApp复制链接其他应用…电子邮件GmailOutlook个人 — outlook.com, hotmail.com, live.comOutlook工作或学校 — Microsoft 365Apple Mail / Outlook桌面打开你的默认邮件应用儿童科学 — https://science.ocaho.com/articles/why-do-sunglasses-turn-a-screen-black`
    },
    hero: `images/why-do-sunglasses-turn-a-screen-black/4c894608c4.webp`,
    images: [`images/why-do-sunglasses-turn-a-screen-black/c3479f1d3b.webp`, `images/why-do-sunglasses-turn-a-screen-black/bf0d9d6ee9.webp`, `images/why-do-sunglasses-turn-a-screen-black/f3d39af441.webp`],
  },
  {
    id: `why-fingers-wrinkle-in-the-bath`,
    category: `biology`,
    date: `2026-08-08`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Biology", "Everyday", "Human Body"], zh: ["\u751f\u7269", "\u65e5\u5e38", "\u4eba\u4f53"] },
    title: {
      en: `Why Fingers Wrinkle in the Bath?`,
      zh: `手指为什么在洗澡后会起皱？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `你在浴缸里泡了一会儿——指尖起了褶皱——每一颗都像放过久的李子。把手翻过来——手背完全是平的——在水里泡的时间完全一样。那么是什么在决定你身上哪些部位要皱起来？`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `你在浴缸里泡了一会儿——指尖起了褶皱——每一颗都像放过久的李子。把手翻过来——手背完全是平的——在水里泡的时间完全一样。那么是什么在决定你身上哪些部位要皱起来？

什么都没有渗进去。你的身体故意把那片皮肤折起来——从下面把它往下拉——用的是你完全说不上话的线路。

折叠挑位置——而且总是挑同样的位置。指尖皱。脚趾皱。手掌和脚底皱。你身上其他任何地方都不论泡多久都不皱。

那些斑块有一个共同特性。它们是你无毛的那种皮肤——不长毛的皮肤。长毛的地方——表面在水中保持平坦。你用来抓握的地方——就皱起来。

下次从浴缸里出来的时候自己查一下——拿你的指尖和手背比。一个光滑——一个起褶——在完全相同的水里——泡了完全一样的半小时。

折叠也有时间表。1997年——卡尔斯和韦伯在各种水温下给志愿者的手指计时——浸入40摄氏度（104华氏度）——大约是一个舒适的浴缸的温度——最快——褶皱在大约三分半钟内出现。

所以水是在启动什么而不是做什么。它启动的东西发生在你指尖柔软的内部——而且是看不见的。

在你的指纹下方是肉质：脂肪和微小血管的紧实软垫——在皮肤下面挤紧密封——是指尖软而不是硬的原因。

血管不是硬管。动脉是把血送向指尖的血管——其中最窄的那些缠着一圈一圈的肌肉——收紧那些圈就让血管变窄——医生把这种狭窄叫血管收缩——从现在起——我们可以叫它挤压。

2003年——埃纳·怀尔德-史密斯和一位同事在人们手指起皱的时候测量了他们手的血液循环——血沿着整条手臂变慢——在手指处变得最剧烈——挤压恰好出现在褶皱出现的地方最强。

挤压那些血管——软垫容纳的血就少了——所以软垫缩小。覆盖在它上面的皮肤——并没有跟着缩。是相同的皮肤——覆盖相同的面积——下面支撑的东西少了。

所以表面被向内拉——在那些变得最窄的血管上方拉得最狠——那些凹陷就是你的皱纹。剩下的谜题是谁下了挤压的命令——因为水本身不能收紧肌肉。

命令沿着神经到达——一根在你身体一部分和另一部分之间传递信号的活电缆。

这些电缆属于你从不指挥的一个系统。你的交感神经操控的是你自己从来不会记得去运转的那些机械——它们在暗处放大你的瞳孔——天冷的时候收紧你皮肤的血管——起皱也在它们的清单上——这使得它成为反射：不等人允许就产生的无意识反应——你不能选择起皱——也不能选择不起皱。

肉质饱满——皮肤光滑——肉质缩小——皮肤被拉下——挤压——画了两遍。把血从软垫里移走——盖在上面的皮肤就只有一条路可以走——往下。水唯一的贡献就是启动这条信息——它从你的汗毛孔渗进去——手指和手掌上的汗毛孔比其他任何地方都密。在内部——它扰乱了表皮中溶解矿物质的平衡——汗毛孔开口的那层薄薄的皮肤外层。埋在那里的末梢开始更快地放电。

「你的手指起皱是因为皮肤吸收了水膨胀了。」

那个解释是吸收——吸收往外推。你指尖的每一道褶子都是一个凹陷——被拉向内部——盖在一个失血的软垫上。吸收也不能挑选手背在完全相同的水里泡了完全一样的半小时——出来还是完全平的。手臂也是。膝盖也是。

所以褶皱是一道指令——沿着电缆传递——由血管执行的。这个论断有一个锋利的边缘——切断电缆——什么也不该发生。

1936年——两位伦敦医生托马斯·刘易斯和乔治·皮克林发表了一项研究——关于神经受损的手的血液循环。那一年你的曾祖父母还是孩子。

几名患者正中神经受损——服务于你拇指和旁边两根手指的那根电缆。把这样的手浸在水里——大部分按时起皱——由受损电缆供血的那片区域出来时平静得像从未湿过。

这个发现在接下来的三十七年里没人理会——医生已经有了一种检查受伤手的办法——叫两点辨别：用一点或两点按指尖——问患者感觉到哪个。这办法非常好——只要患者能回答。

然后1973年——一位叫谢默斯·奥雷恩的医生——在《英国医学杂志》撰文——把这个老观察变成了一项测试——把手浸在温水里——等——看——神经断了的那根手指保持平静——它永远不需要说话。当修复的电缆再生长回来——起皱就恢复了——所以同一个碗也能追踪恢复。

那种沉默就是这项测试活下来的原因。2006年——三位医生专门为回答不了问题的患者推荐了它——很小的孩子——和送进医院时昏迷的人。

所以一个预测已经在真正的手上被检验过——没有任何吸收故事经得起它。两根手指——一个碗——同样的水——有线的那根折了——没线的那根没有。这就剩下了更难的问题——这达到了什么目的。

起皱的指尖看起来像是工程产物。2011年——马克·张及三位同事测量了棱之间的通道——它们的交汇方式就像河网——把水从手指按压的地方排走——自行车轮胎的花纹利用的就是那个原理：沟槽给水流提供逃出空间——所以平坦的部分能抓住路面。

张的团队走得更远——称起皱为适应性——进化特意打造的——并问其他灵长类是否也有。灵长类是包括猴子——猴子和你的动物家族。

2013年——科里亚科斯·卡雷克斯和两位同事测试了那一点——二十名参与者把弹子和铅鱼从一个容器移到另一个——有时物体是干的——有时它们必须从20厘米（8英寸）水下取出来——大约一个厨房水槽的深度。

起皱的手指在水下版本上快了百分之十二——在干物体上一无所得——这完全符合如果褶皱是为水而生时的预测。

百分之十二——卡雷克斯测到的——一分钟那种活——的头步。

然后2014年一个更大的团队用四十名参与者重做了实验——什么也没测到。起皱的手指在湿物体上没有优势——触摸它们时也没有额外敏感。第三个研究——2021年——测的不是速度而是握持效率：湿手指需要比干手指更紧地握——起皱的手指并不需。

所以记分牌是两赞成一反对——彼此没有共识。这折叠肯定是刻意的——其目的仍未确定。

时间表是你最容易自己查的部分——需要两个碗和钟。

热的应该赢。有趣的问题是快多少——以及你的两只手是否彼此一致。

⚠ 温——绝不要烫——先让大人检查水温——因为已经冷透了的手是个糟糕的温度计。

热的应该大幅领先——交换不应该改变赢家的归属。如果是——那你发现了关于你自己的双手而不是水的某些事。擦干之前有一件事值得做：拍照。

下周再泡一次澡——把完全相同的那根手指再拍一次。两张照片会吻合。

2025年——雷切尔·莱廷和盖·格曼就是那样做的——比较相隔几周拍的指尖——他们发现棱在每次浸泡中都保持形状和走向。

那个一致性就是一张照片里包含的全部论点——吸收每次都应产生略有不同的排列——棱在同一位置反复出现——是因为它们下方的血管收缩时占据着同样的位置——而你的血管不会去任何地方。

这就把你带回浴缸——一只手举在面前一半折叠一半平坦——它们之间的分界线跟水淹到的那条线毫无关系——它是无毛皮肤终止的那条线。

你从未考虑过的那些神经决定你用来抓的皮肤在湿的时候应该被折起——它一生都在做那个决定——在同一个地方——在你洗过的每一次澡里。在两位医生注意到一根不会折的手指之后的九十年——诚实的结尾依然未变：我们知道它是刻意的——不知道目的是什么。

觉得有用？保存下来。

打印复制分享分享此文章电子邮件WhatsApp复制链接其他应用…电子邮件GmailOutlook个人 — outlook.com, hotmail.com, live.comOutlook工作或学校 — Microsoft 365Apple Mail / Outlook桌面打开你的默认邮件应用儿童科学 — https://science.ocaho.com/articles/why-fingers-wrinkle-in-the-bath`
    },
    hero: `images/why-fingers-wrinkle-in-the-bath/332a6ddf5a.webp`,
    images: [`images/why-fingers-wrinkle-in-the-bath/9802ae72d1.webp`, `images/why-fingers-wrinkle-in-the-bath/411257864b.webp`, `images/why-fingers-wrinkle-in-the-bath/8281c9a058.webp`],
  },
  {
    id: `why-four-colors-are-enough-for-any-map`,
    category: `mathematics`,
    date: `2026-08-08`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Four Colors are Enough For Any Map?`,
      zh: `为什么四种颜色就够给任何地图上色？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `给人一张空白地图和四支彩笔——规则只有一条：有共同边界的国家不能同色。永远行得通。设计你能想出的最刁钻的地图——又长又细的国家互相缠绕——四色仍然够用。一百七十年来没有人能画出一张需要第五种颜色的地图。问题是怎么能有人敢这么确定。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `给人一张空白地图和四支彩笔——规则是：接壤的国家不能同色。永远画得出。哪怕你设计出最刁钻的地图——又长又细的国家互相缠绕——四色仍然够用。一百七十年来没人能画出一张需要第五色的地图——问题是怎么有人能对此如此确定。

人们给出的理由确实是真的——但那什么也定不下来。这个差距吞掉了十九世纪最被推崇的论证之一。

两个国家只要有共同一段边界就算邻国——只在一点相遇不算——这就是为什么美国一个角落周围的那四个州能用另一种方式画。

画几张地图——规律就出来了：你总要用到第四支笔——但从不需要第五支——过了一阵子你就开始怀疑四是规律而不是巧合。

那个问题在1852年被认真提出来——大约在你出生前七代——一个叫弗朗西斯·格思里的学生。他在画英格兰的郡——从上到下大约500公里（310英里）——确实很难画。

他注意到四色总是够了——他没法证明——把这道题传给了他弟弟。它在一周内传到了伦敦的一位教授手上——再过一百二十四年才被解决。

这样的陈述——被相信但未证明——叫猜想。格思里有一个——每个试过的人都同意他。

下面是几乎所有人接下来要说的——而且值得认真对待。你没法在平面上画五个国家让每一个都和其他四个接壤。

在读下去之前自己试试三个国家构成一个三角形——第四个放进去和三个都接——第五条线去够其他每一条又不越过任何线——做不到——而且是可以证明的。

所以没有任何国家的单一纽结能自行要求五色。这是关于平面的一个真正事实——它解释了为什么从来没人碰巧遇到过一个明显的例外。

它就是不把道理说透——看出为什么不透——就是这篇文章的全部要点。

把五个国家画成一个环——像饼的切片。没有任何三个互相都接壤——每一个只和旁边的两个接壤。

现在画它。四个的环交替用两色就够了——五个的时候——交替回到起点时就不够用了——你被迫要用到第三色。

四色够用——两色不够——左：四国都接——需四色。右：五国环——无三国接——两色仍然失败。那个环里没有拥挤的地方——没有任何三国在一点相会——你仍然需要比拥挤情况提示的更多的颜色。有多少国家在一点同时相会根本不能决定一张地图需要多少颜色。

这就是为什么平面事实单靠自身什么也定不下来。它排除了被逼迫进第五色的一种方法——而地图设下的陷阱跟任何单独的拥挤处没有任何关系。

「五国不可能都接——所以四色显然必须够用。」

五国环就是对这个的回答——你自己刚才就在那里画了。那张地图里没有任何拥挤——两色仍然失败了。

真正的地图提供了成千上万同样机会——在更大规模上。强迫一国接受一色——它的邻国就被强迫又一种——邻国的邻国又被强迫——这波一点也不停。要确定什么事——必须把每一张可能地图上的可能陷阱全排除掉——而地图有无数张。

1879年——阿尔弗雷德·凯姆——伦敦一位晚上做数学的律师——发表了一个论证——看起来解决了这件事——数学家验证了——赞赏了——然后放下了。凯姆被选进了皇家学会。

他的方法是巧妙的。假如存在一张需要五色的地图——再假设你拿了最小的那张。他证明了每张地图必须包含一个短清单里那些小排列的至少一种——然后论证每种排列都能通过重涂省掉一色。

像这样的论证——不留任何例外——叫证明——有了证明的陈述就成了定理。在十一年里这就是四色定理。

然后1890年——珀西·海德伍德仔细检查了凯姆的一个重涂论证——画出了一张让它垮掉的地图。凯姆的两个色块交换互相干扰——废掉了彼此的活。

一个例子就足够了。反例是一个断言无法存活的单个情况——海德伍德有了一个。定理重新坍缩成了猜想——并在那里停留了大半个世纪。

海德伍德对此是体面的——而且他救赎了真实的东西：凯姆的方法如果小心使用——确实能证明五色总是够的。五和四之间的差距又花了八十六年。

凯姆的计划是正确的——虽然执行不是的。你找到地图小补丁的清单——一个由几个国家和它们的邻居组成的特殊排列——数学家叫构形。然后你证明两件事。

每一张可能的地图——不管多大或多奇特——必须包含你的清单里至少一块补丁。而且清单上的每一块补丁都能被重涂以解放一色。合起来的这两条事实——不给需要五色的地图留任何空间。

1976年——在伊利诺伊大学——肯尼斯·阿佩尔和一位同事凑出了这样一份清单——它包含1936个构形——比一份短清单要多得多——每一个都要单独检查。

他们计算机需要的检查时间——折算成不间断了运行的天数。

没有人能做到。所以计算机做了——连续运行一千多个小时——四色定理成了第一个其证明没人能从开头读到结尾的著名结果。

数学家为此争了多年——争论是公平的。证明本来就该是你自己能验证的。从那以后清单被缩短了——其他团队独立重复了这项工作——一个版本已被从头重写的第二个程序验证过。现在没有人质疑这个答案。

没有人做到过——这让它成了那个失败就是结果的罕见实验。目标是尽可能地刁钻。

⚠ 除了粗笔尖这里没有其他危险。想真正挑战——用钢笔试试。

你会卡住——回头永远是救星。这就是诚实的体验：四色够用——但找出排列可能需要耐心——没有简单的配方交给你答案。

一个只由直线构成的地图是特例——有个整齐的意外：两色总是够——因为每一条新线把它一侧的所有区域翻转。加一条曲线——这个保证就没了。

四色定理不是有用的地图制作者早在任何证明之前就有四色——他们从来没有任何疑问。

它所演示的是——没有人找到例外和没有例外之间有多大的区别。凯姆是个仔细的人——数学界验证了他的工作——每个人都对他们确信了十一年的东西错了。

所以——下次一个规律在你每次测试时都成立——你可以欣赏那个规律——同时诚实地面对。一百张画出来了的地图就是一百张画出来了的地图。是连续运行了五十天的机器才把它变成了一个承诺。

觉得有用？保存下来。

打印复制分享分享此文章电子邮件WhatsApp复制链接其他应用…电子邮件GmailOutlook个人 — outlook.com, hotmail.com, live.comOutlook工作或学校 — Microsoft 365Apple Mail / Outlook桌面打开你的默认邮件应用儿童科学 — https://science.ocaho.com/articles/why-four-colors-are-enough-for-any-map`
    },
    hero: `images/why-four-colors-are-enough-for-any-map/3cb81ae06c.webp`,
    images: [`images/why-four-colors-are-enough-for-any-map/b5f2bf2d6f.webp`, `images/why-four-colors-are-enough-for-any-map/58527018b5.webp`, `images/why-four-colors-are-enough-for-any-map/74c5f6ac6c.webp`],
  },
  {
    id: `why-glue-sticks`,
    category: `chemistry`,
    date: `2026-08-08`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Glue Sticks?`,
      zh: `胶水为什么能粘住东西？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `胶水是一种从液体变成固体的神奇东西——它靠着让分子靠得足够近这个简单的办法，就把两件东西牢牢粘在了一起。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `胶水是液态的。你把它涂在两个东西中间，等了等，它们就合二为一了。没有加热，没有捶打，连它出来的那个瓶子里，胶水还一直安安静静地保持着液态，整整一年都没变。大家都喜欢解释说，胶水是渗进了微小的凹洞里然后咬住了——这个说法听起来挺舒服，但对于玻璃来说，它是完全错误的。</p><p>每一个分子都在吸引其他分子，但只有在极短极短的距离内才有效。胶水的作用，就是让分子靠得足够近，然后再把它们固定住。</p><p>把两个固体表面压在一起，看起来它们是完全接触的。把那个接合处放到极大来看，就会发现它们显然没有真正碰到。每个表面的凸起都搭在另一个的凸起上，实际上整块面积中间都隔着一道缝隙。</p><p>这很重要，因为分子——物质能被分成的最小完整颗粒——只在极短极短的距离内才互相吸引。把两个分子拉近到大约百万分之一毫米，它们就会互相拉扯。再把它们拉开一倍距离，这种拉扯就几乎完全消失了。</p><p>所以，粘贴的难点，其实就是接触的问题。两个干燥固体无论怎么用力压在一起，都无法让足够多的分子靠得足够近。</p><p>液体立刻就解决了这个难题。液体会流动，所以能填满每一个凹坑和沟槽，接触到整个表面，把自身分子带到表面每一部分的感应范围内。这种流进去充分接触的过程叫做润湿。</p><p>干燥状态：只在凸起处接触。胶合状态：液体填满每一个凹陷。缝隙太宽了，分子够不着。现在一切都在感应范围内。干燥状态：只有凸起的高点接触，其他地方全是缝隙。胶合状态：液体触达整个表面，分子吸引力在整块面积上发挥作用。是液体这一点让一切成了可能，但也正是液体这一点带来了问题。润湿恰恰就是胶水出发时是液态的原因，也解释了为什么油腻的表面粘不上东西。油脂挡住了胶水，让它无法接触到下面的材料，所以分子永远到不了够得着彼此的距离。</p><p>但一直保持着液态的胶水和没用一样。在任何负荷下，接合处都会滑开，因为液体内部没有任何东西抵抗横向的剪切力。</p><p>所以胶水还得做第二件事：在摊开铺匀之后，它必须变成固体。化学家把这个硬化步骤叫做固化，而每一种胶水实际上都是对同一个问题的不同答案——是什么触发了这个变化？</p><p>白乳胶走最简单的路线。它是聚合物颗粒——由长重复链构成的微小软塑料颗粒——悬浮在水里。</p><p>涂出去之后，水会渗进纸里、蒸发到空气中。颗粒被挤在一起，彼此填满空隙，最后形成一层连续的柔性塑料膜，把接合处搭接起来。</p><p>白胶干燥时挥发什么、留下什么——以挤出50克为例。</p><p>强力胶的工作原理完全不同，而且远远更奇怪。它遇到水就会凝固——不需要大量水，只需要几乎每个表面上都有的那一点点水汽，以及空气中本身就有的一点点水分子。</p><p>水分一到达，它的分子就立刻连成链条，几秒钟内链条就会不断生长。这就解释了一个大家都觉得好奇的现象：瓶子能保持液态是因为密封而干燥——胶水一旦出来才会凝固。</p><p>这也解释了为什么强力胶胶粘皮肤那么凶猛。你的手指是潮湿的，指纹的沟谷里驻留着水汽，只需要0.05毫米（0.002英寸）薄薄一层水膜，就足以触发整个反应。</p><p>第三种路线是必须混合的两管胶水。单独存放时哪一管都不会凝固，所以储藏时不会出任何问题，只有当两管在你的搅拌棒上相遇时，化学反应才开始。</p><p>“胶水是靠渗进微小凹洞里咬住的。”</p><p>这个效应确实存在，叫做机械嵌接。木头、纸张和织物里到处都是纤维和凹坑，胶水流入、硬化，就像钥匙插在锁里一样被卡住。</p><p>但它不可能是主要机制，因为胶水能漂亮地粘住一块玻璃板。玻璃没有像样的凹洞，而一个粘好的玻璃接头却可以结实到吊起一个人。无论是什么力量把它固定在那里，都是在分子之间起作用的，跨越远比任何洞都小得多的缝隙。</p><p>这两种效应会叠加，而不是互相竞争。在粗糙的木材上，你同时获得分子吸引力和机械咬合，这就是为什么粘接良好的木头经常在胶水层以外的地方断裂。</p><p>这种断裂值得给它起个名字，因为它告诉你两件事中到底是哪一件发生了失效。附着力是胶水抓住表面不放的力。内聚力是胶水抓住自身不放的力。接头可能在任何一种情况下失效，看哪个表面还留着胶水，你就能判断哪种力先屈服了。</p><p>强力胶是被一个对它感到恼火的人发现的。1942年，大约在你出生前三代人，哈里·库弗试图做一种用于瞄准镜的透明塑料。他的一种东西粘上了它碰到的每一样东西，把设备都弄坏了。</p><p>他把它丢在一边，觉得没用。1951年，他的同事在研究飞机座舱罩耐热涂层时，测试了同一类物质，把一台贵重的仪器毁了——因为它把棱镜粘在一起了。</p><p>这一次库弗认出了他手里这个东西的价值。它不需要加热、不需要加压、不需要混合，而且几乎什么都能粘。它在1958年上市了。</p><p>反过来的故事同样精彩。1968年，美国一家公司里的斯彭西尔弗试图做一种非常强的胶水，结果做出了一种弱得令人失望的胶水，但它可以被撕下来重新粘上去。</p><p>六年里没人想得出它有什么用。然后到了1974年，他的同事阿特·弗莱——一个在合唱团唱歌的人——受够了圣歌本里书签老是掉出来的困扰，便利贴就这样诞生了。</p><p>你要故意破坏润湿阶段，看着一种好好的胶水失效。</p><p>⚠ 使用白乳胶，绝不能用强力胶——它几秒就能粘牢皮肤，需要成年人和专业指导才能处理。在报纸上操作，事后洗手。</p><p>涂了油的接合处会明显变弱，经常在几乎没有任何重量时就断掉。胶水本身没有问题，问题出在接触上——这就是润湿阶段存在的全部意义。</p><p>断面本身就是第二个结果。如果两块材料上都留着胶水，说明胶水从中间撕裂了，是内聚力的失效。如果有一块材料干干净净地脱开了，说明那个表面的附着力失效了——而几乎总是脱开的那一面被涂过油。</p><p>关于粘合剂没有任何神秘之处。它们利用的是一种本来就存在于所有分子之间的吸引力，随时随地都在起作用，只是平时没有人能从中获益，因为没有任何东西通常能靠得那么近。</p><p>所有胶水做的事就是：以液态方式送达，好让分子靠得足够近，然后在接头需要承受力量之前停止做液体。货架上的每一种胶水都是对这个变化应该在何时发生给出的不同答案。</p><p>这就是为什么一瓶强力胶是一个真正聪明的物件。它装着一种一碰到房间的空气就会凝固的东西，而让它保持液态的方法很简单——就是不让任何空气进去。</p><p>觉得有意思？带走吧。</p><p>打印复制分享本文 邮件 WhatsApp 复制链接 其他应用…… 邮件 Gmail Outlook 个人邮箱 工作或学校 Apple Mail 打开默认邮件应用 儿童科学`
    },
    hero: `images/why-glue-sticks/e0b10ba940.webp`,
    images: [`images/why-glue-sticks/43c751dc42.webp`, `images/why-glue-sticks/244e55f0fe.webp`, `images/why-glue-sticks/4ad9abc811.webp`],
  },
  {
    id: `why-headphones-tangle-in-your-pocket`,
    category: `technology`,
    date: `2026-08-08`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Headphones Tangle in Your Pocket?`,
      zh: `耳机为什么在口袋里会打结？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `你好好卷好耳机线放进口袋，掏出来的时候却变成了一团乱麻。这不是你的错觉，而是数学——乱的可能比整齐的可能多太多了。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `你整整齐齐地把线卷好，随手放进书包里，走到了学校，掏出来的时候却变成了一件需要两只手和一根针才能对付的东西。没有谁故意捣乱，书包也没有被使劲摇晃过。不知怎么，进去时没打结的东西，出来了就打成了结——而且浇花园的水管、充电线和跳绳有着完全一样的热情。</p><p>乱成一团的排列方式远比整齐的多得多，而随机的颠簸总是更容易跑向更常见的那一种。</p><p>先从绳结上令人意外的一点说起。拿一根线，牢牢抓住两头，随意晃动中间的部分一个小时。什么也没有发生。</p><p>不把一头穿过一个绳环，就不可能打出任何结，因此一根两头都被牢牢固定的线是永久安全的。研究这个的数学分支叫做纽结理论，它的第一条规则就是：没有开口的封闭绳环永远不可能获得或失去任何结。</p><p>放在书包里的线两端都是自由的，无人看管。走路时的每一次震动都会改变线圈的位置，偶尔有一头会从相邻的线下方滑过去。</p><p>每一个这样的交叉几乎都看不出来，单独看来没有任何一个像绳结。但是在二十分钟的旅途中积累了几十次之后，这根线就真正地、数学意义上地打结了。</p><p>现在说更深层次的原因，其实它跟线缆完全无关。想象你在写下书包里一根线缆可能采取的每一种排列。</p><p>那些排列中，压倒性的多数至少包含一个结。整齐的线圈是极其微不足道的少数，因为整齐的方式只有那么几种，而乱成一团的方式则有天文数字那么多。</p><p>随机的颠簸并不偏向哪一种排列。它只是反复地把线缆从一种排列换成另一种。不带偏见的反复选择，最终总是落在更大的那一组里。</p><p>这种不平衡叫做熵的体现：一种衡量有多少种不同排列从外部看起来同样乱的指标。反复摇晃任何东西够久，它就会向数量最多的那种状态靠拢。</p><p>两位物理学家决定测量它而不是争论它。2007年，在你出生前几年，加利福尼亚的多里安·雷默和道格拉斯·史密斯做了一个会翻滚的盒子，把一根绳子放进去，然后打开了马达。</p><p>然后他们又做了一遍。一千四百一十五次，用了不同长度和粗细的绳子，拍了每一次的结果照片，用数学方法识别了每一个结。</p><p>他们的发现奇妙地具体。结经常在几秒钟内就出现了。他们识别出了一百二十种不同的结，其中一些需要十一次交叉才能描述——那是一个很复杂的结了。</p><p>长度影响极大。短于某个特定长度的绳子几乎从不打结，过了那个长度之后概率急剧上升，然后趋于几乎确定。</p><p>绳子几乎从不打结的最大长度，和打结成为常态的长度，以厘米为单位。</p><p>低于大约46厘米（18英寸），那台机器几乎什么结都造不出来。超过大约150厘米（5英尺），打结就变成了正常结果。</p><p>原因说出来很直观。一根短绳子无法形成一个足够大的绳环让它的开口端穿过去，所以对短绳子来说，打结的第一步就迈不出去。</p><p>“线缆看起来会打结。你只是在记得那些烦人的时候罢了。”</p><p>对大多数日常的抱怨来说，这会是一个合理的怀疑。但在这里它是可以被验证的——这就是那个翻滚盒子如此重要的原因。</p><p>没有人在记任何东西。机器翻滚绳子，摄像机记录结果，数学进行分类。那些结是真实的，是频繁出现的，而且出现的概率取决于长度和粗细这些可测量的东西——这种规律不可能是一种假象产生的。</p><p>这项研究在2008年获得了搞笑诺贝尔奖，颁发给那些让人发笑然后又引发思考的研究。它还产生了真正有用的结果，因为活细胞里面那些超长的分子面临着完全相同的问题。</p><p>DNA是一种超长分子，携带着构建生物体的全部指令，被塞进一个比它自身小得多的空间里。细胞运转着专门的机械，其唯一的工作就是解开它。</p><p>出现的那些结不是胡乱画的。数学家按照交叉数来分类绳结：是指在绳结的任何一种画法中，绳子必须和自身相交的最少次数。</p><p>3次交叉 4次交叉 5次交叉 最简单的可能之结需要三次交叉。翻滚产生的常常是这些小结，偶尔也有远更糟糕的东西。最简单的结最常见，因为到达一个复杂结的路径更少。复杂结不管怎样都会出现，一根细线上的十一次交叉绳结够你对付一阵子了。</p><p>整个分类体系源自彼得·格思里·泰特，一位十九世纪的苏格兰物理学家。在19世纪70年代，他把能区分的每一个结都画出来并编目记录，因为他相信原子本身就是打在空间中的绳结。</p><p>硬的线缆其实对你是一种帮助。它抗拒形成游走的那一端所需要的绳环，这就是同样长度的粗水管比细耳机线更不容易打结的原因。工程师把这种抗拒弯曲的性质叫做刚度，它是可以测量的。</p><p>你用饭盒重复了一项已发表的实验。你的数字它们粗糙得多，但规律是一样的。</p><p>⚠ 这里没有什么危险，不过密封盒子被使劲翻滚时会很响。用绳子而不是任何你舍不得弄坏的东西，绝不要在任何人脖子附近用绳子。</p><p>你最短的绳子几乎从不打结，无论你多用力地摇晃它。你最长的绳子多数时候都会打结，而且经常不止打一个结。</p><p>那条上升的曲线就是整个实验。它表明这个效应取决于某种可测量的东西，而不是运气，而且它跟物理学家们用一台比饭盒贵得多的机器发表的那条曲线是相同的。</p><p>这些并没有让打结变成不可避免的，而从机制出发就可以直接找到解决办法。移除自由端就等于移除了绳结唯一的路径。</p><p>把线卷好然后把插头塞进线圈里，做的就是这件事。一个夹子、一条钩环扎带、或者绕在什么东西上也是。它们都把两个游走的一端变成了零个。</p><p>你包里的其他东西都在更小的尺度上做同样的事，并输掉同一场和熵的论战。整齐的方式只有那么几种，乱成一团的方式有那么多，而颠簸对它会产出哪一种排列没有任何偏好。</p><p>觉得有意思？带走吧。</p><p>打印复制分享本文 邮件 WhatsApp 复制链接 其他应用…… 邮件 Gmail Outlook 个人邮箱 工作或学校 Apple Mail 打开默认邮件应用 儿童科学`
    },
    hero: `images/why-headphones-tangle-in-your-pocket/504f225cb7.webp`,
    images: [`images/why-headphones-tangle-in-your-pocket/e6be032260.webp`, `images/why-headphones-tangle-in-your-pocket/1af911c5e5.webp`, `images/why-headphones-tangle-in-your-pocket/d520516452.webp`],
  },
  {
    id: `why-helium-makes-your-voice-squeaky`,
    category: `physics`,
    date: `2026-08-08`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Helium Makes Your Voice Squeaky?`,
      zh: `氦气为什么能让你的声音变尖？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `氦气并没有让你的声音变高——你的声带振动频率几乎没变，改变的是声音的色彩。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `派对上有人从气球里吸了一口气，说了四个字，所有人都笑翻了。显而易见的描述是氦气把他们的声音变高了。录下来量一量音高，那个音几乎还在原来的位置。他们唱的音调和以前一样低，但听起来却像卡通鸭子。那到底发生了什么变化？</p><p>你的声音由两个阶段、由你身上两个不同的部分产生，而氦气只干扰了第二阶段。</p><p>把两根手指放在喉咙前面，发一个“嗡”的声。那个振动来自你的声带——两片小肌肉和黏膜构成的扁瓣，它们快速开合，把呼出的气流切成了一个个脉冲。</p><p>每秒多少个脉冲决定了你的音高，也就是声音听起来是高的还是低的。成年男性大约每秒一百二十次脉冲，小孩快得多，你通过拉紧或放松声带可以改变脉冲的速度。</p><p>声带振动发出的嗡嗡声，单凭它自己听起来一点也不像人。它是一片粗糙的、平扁的杂音。让声音可以辨认的一切变化，都发生在后面的空间里。</p><p>那个空间是一根约17厘米（7英寸）长的弯管，从你的声带向上经过喉咙，开口在你的嘴唇。你发出的每一个声音都穿过它。</p><p>对着一个空瓶子的口吹气，它会回应一个特定的音。灌上半瓶水再吹，它回应的就是一个更高的音。两次用嘴唇吹的方法完全一样，所以那个音来自那个空间，而不是来自你。</p><p>密闭容器内的空气会愉快地在某些频率上振动，在其他频率上几乎不振。这种偏好叫做共振，而空间的大小决定了哪些频率能够胜出。短空间偏爱高音。</p><p>你的喉咙和口腔恰好就是这样一个容器，它们强烈地放大某几个频率，而对其他的频率置之不理。那些被放大的频段有自己的名字：共振峰。</p><p>共振峰是你区分不同元音的方法。在保持同一个音高的情况下说“衣”和“乌”。音高没有动——你可以在钢琴上验证——但声音完全变了，因为舌头和嘴唇的运动改变了那根管道的形状。</p><p>这种色彩上的差异，在音高保持不变的情况下，也有它自己的名字：音色。两件乐器演奏完全相同的音听起来像是完全不同的乐器，音色就是造成那种差异的全部原因。</p><p>所以声音是一个嗡嗡声通过一个滤波器，而这两者完全独立。改变嗡嗡声，音高就变。改变管道，色彩就变。</p><p>现在来说造成“破坏”的那部分。声音在气体中传播的速度取决于这种气体有多重，而氦气轻得不可思议——一个氦原子的重量大约是一个普通空气分子的七分之一。</p><p>相同温度下，轻的分子运动得更快，所以传递振动也快得多。在温暖空气中，声音每秒传播约350米（780英里）。在温暖的氦气里，它能达到大约每秒1000米（2200英里）。</p><p>氦气中的声速与普通空气中的声速对比，在体温下以米每秒为单位测量。</p><p>共振取决于振动在管道里走一趟再回来需要多长时间。管道里充满氦气之后，每一趟来回都快了将近三倍，所以每个共振峰都跳到了将近三倍于原来频率的位置。</p><p>声带的振动频率，和那些被放大的频段。同样的振动频率，频段被大幅拉高了。那排振动频率锯齿还是纹丝不动在原处。移动的只有被放大的频段，而且移动了很大的幅度。你的喉咙从来没有变小。振动只是以三倍的速度穿过它而已。</p><p>“氦气让声音变高了。”</p><p>你的声带完全不知道从它们旁边经过的是什么气体。它们的张力没变，每秒钟振动的次数也没变，所以你唱的音调几乎没有变化。如果不信，录下自己然后跟键盘比对。</p><p>有一种气体从反面证明了这个观点。六氟化硫重而不是轻，声音在里面爬得很慢，吸一大口它只会让每个共振峰下降而不是上升。试过的人听起来像巨大的恶魔——而他们的音调同样没动。</p><p>这里有一个真正的危险，值得直截了当地说，而不是把它轻描淡写地附在最后。氦气没有毒，但它也不是氧气，吸进一大口氦气会挤跑你所需要的空气。有人在做这个把戏时晕过去过，还有少数人因为直接从加压钢瓶吸气而死亡。</p><p>这就是为什么下面的实验里用的是瓶子。你可以看到整个过程的机制，而不需要让任何不寻常的东西进入你的肺部。</p><p>在任何人能够测量它之前，这种管道就已经被理解清楚了，而证明它的是一个风箱箱。1791年，当你的曾曾曾曾祖父母还活着的时候，沃尔夫冈·冯·克姆佩伦发表了一台会说话的机器的描述。</p><p>他有一个名声要克服。早些年，同一个人曾带着一个下棋机器人巡回欧洲，击败了每一个对手，结果发现柜子里面藏着一个国际象棋大师。</p><p>这台会说话的机器不是骗局。它有一个风箱当肺，一片振动的簧片是声带的位置，一个软皮漏斗是嘴巴。把漏斗捏成不同的形状，同一个簧片就能发出不同的元音。</p><p>这就是全部的争论，用木头搭建而成的论证。元音从来就不在那个嗡嗡声里，而在嗡嗡声穿过的那个空间的形状里。</p><p>精确测量这件事又花了两百年时间。赫尔曼·冯·亥姆霍茨在1863年弄清楚了元音是共振的组合，用贴在他耳朵上的玻璃球一次挑出一个频率。1960年，瑞典的贡纳尔·凡特把一切整理成现代每一个语音应用都在运转的理论：一个声源，一个滤波器，没别的了。</p><p>你用瓶子把嗡嗡声和管道分离开来，以瓶子充当管道。没有人呼吸空气以外的任何气体。</p><p>⚠ 玻璃瓶和硬地板才是真正的危险，而不是科学本身。请一位成年人在旁边，在毛巾上操作，如果有人吹气吹到头晕就停下来。</p><p>更短的空气柱，更高的音——每次都这样。氦气走了一条完全不同的路线却到达了同样的结果。它让管道保持原来的长度不变，却让振动在里面的传播速度快了起来——而任何共振都无法区分这跟管道变短有什么区别。</p><p>哼唱测试是最让人意外的那一个。你稳稳地保持一个音高，你朋友听到的却完全不同，而在嗡嗡声那边什么都没变。这就是你的滤波器在起作用，跟它每天都在做的一模一样。</p><p>氦气声音没有任何神秘之处。你每次说话的时候每秒钟就会重塑自己的管道好几次，听的人几乎完全根据那些波峰落在什么位置来辨识你的词语。</p><p>氦气做的只是同时移动了所有的波峰，移动的量是任何嘴型都做不到的，同时让你的音高保持不动。结果是：一个属于老鼠体格的嗓音，从一个人类的身体里传出来。</p><p>这也是为什么这个把戏对悄悄话也管用。你说悄悄话的时候声带根本没有振动——没有音高可以被抬高。嘴里含着氦气说出来，听起来还是荒唐可笑。</p><p>觉得有意思？带走吧。</p><p>打印复制分享本文 邮件 WhatsApp 复制链接 其他应用…… 邮件 Gmail Outlook 个人邮箱 工作或学校 Apple Mail 打开默认邮件应用 儿童科学`
    },
    hero: `images/why-helium-makes-your-voice-squeaky/08578cb842.webp`,
    images: [`images/why-helium-makes-your-voice-squeaky/45d90aa0e6.webp`, `images/why-helium-makes-your-voice-squeaky/39254901b9.webp`, `images/why-helium-makes-your-voice-squeaky/caad0429a2.webp`],
  },
  {
    id: `why-honeycomb-cells-are-hexagons`,
    category: `history`,
    date: `2026-08-08`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Honeycomb Cells are Hexagons?`,
      zh: `蜂巢为什么是六边形的？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `蜂巢的六边形结构不是蜜蜂的本能设计，而是物理规律起作用的结果——六边形是平铺平面最省材料的形状。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `从蜂巢上掰一块蜂蜡下来，拿到光亮处照一照。里面的每一个小房间都有六个平坦的边。不是五个，不是七块，整个蜂巢里没有一个圆形的房间。几千只蜜蜂在全黑暗中建造它，没有人监督，而每一只蜜蜂都没有异议。那么是什么决定了六这个数字？</p><p>蜂蜡很贵，蜜蜂用蜂蜜来支付蜂蜡的成本。这一个事实就决定了蜂巢的形状，而且它在任何蜜蜂参与之前就决定了。</p><p>蜜蜂不采集蜂蜡。一只年轻的工蜂自己分泌蜂蜡。它从她腹部的八个腺体渗出来，是一片片苍白的鳞片，大约3毫米（⅛英寸）宽，每一片都有芝麻那么大。</p><p>分泌蜂蜡是很费事的。为了收获一定重量的蜂蜡，一群蜜蜂要吃掉大约八倍于这个重量的蜂蜜。</p><p>所以蜂巢里的每一面墙，都是被吃掉而不是被储存的蜂蜜。正面看一块蜂巢，你看到的是一个平面图：一排排的蜡墙，墙与墙之间的空间就是房间。每个房间是一个巢房——一根背面封闭、前面开口的管子，直径大约5.5毫米（0.2英寸）。一根吸管几乎可以严丝合缝地插进去。</p><p>墙壁消耗蜂蜜，地板储存蜂蜜。有关蜂巢的其他一切都遵循同一个原则：用最少的墙围出最大的地板面积。</p><p>把两个巢房压在一起，它们中间的墙同时属于两个房间。一条蜡墙，两个房间。没有哪个蜂群会放弃这样的节省，所以巢房都密密实实地挤在一起。</p><p>现在想象中间留下一个空隙。空隙像任何空间一样需要墙，却不能储存任何东西。空隙是蜂巢里最昂贵的东西，所以巢房必须严丝合缝地挤满，不留任何空间。能做到这一点的形状叫做可以密铺的形状。</p><p>一条简单的规则决定了哪些形状合格。走到任何一个角上，把在该点相交的角加起来。它们加起来必须正好等于360度，也就是完整的一圈。比这少就会留下空隙。比这多形状就会互相重叠。</p><p>先试试正多边形——就是所有边都一样长、所有角都一样大的那种形状。正方形的每个角是90度，所以四个正方形在一个点相遇。三角形的角是60度，能放六个。六条直边的形状是六边形，它的角是120度，三个恰好拼成完整的一圈。五边形有五条边、角是108度，而108除不尽360。</p><p>三个五边形的角加起来是324度，还差一个楔形没填满。四个加起来是432度，重叠了。五边形做的蜂巢是不可能的。</p><p>围绕一个点的一圈角必须刚好凑成完整的一圈。六边形不多不少正好落在360度上。所有其他正多边形都无法通过同样的算术检验。三角形、正方形、六边形——就这三个候选。到此为止还没有说哪一个最省材料。</p><p>一个形状边缘一圈的长度就是它的周长。对蜜蜂来说，周长就是蜂蜡的账单。</p><p>给这三种形状分配同样大小的地板面积，然后测量它们的周长。三角形最铺张浪费，正方形好一些。六边形比正方形大约少用7%的墙，比三角形大约少用18%的墙。</p><p>7%听起来微不足道。但别忘了墙是用什么做的。一个蜂群在入冬前要建造数以万计的巢房，每一片被省下来的蜡就是被省下来不必去吃的蜂蜜。</p><p>那些数字背后有一条简单的原因：一个形状越接近圆圈，围起同样的面积所需要的边就越长。圆圈是无与伦比的。</p><p>你花五秒钟就能看到这个麻烦。把七枚相同的硬币放在桌上，六枚围绕第七枚排好。它们严丝合缝地贴在一起——每一枚都碰到六枚相邻的硬币——硬币之间留有一些弧形的小空隙。那些空隙正是蜜蜂负担不起的东西。</p><p>所以把它们压紧。把硬币环向内推，直到每一个空隙都封闭，每一枚硬币都放弃它的弧线。一个被六枚邻居均匀挤压的圆圈，就变成了六条直边。</p><p>因此六边形平面图赢了两次：没有空隙，并且在所有不留空隙的形状中它最接近圆圈。任何人所能设计出的最省材料的蜂巢，就是每一个蜂群已经在建的这一种——这就提出了一个关于设计者的问题。</p><p>蜂巢看起来像是事先在纸上画过设计图的东西。</p><p>"蜜蜂是天生的数学家，它们计算出最好的形状。"</p><p>没有蜜蜂测量过角度，也没有蜜蜂比较过一种形状和另一种形状。一只筑巢的工蜂站在黑暗中，挤在蜂群里，用她的下颚和触角感受蜂蜡的选择发生在别处：在每一个曾经失败的蜂群里。蜂蜡消耗蜂蜜，所以一个浪费蜂蜡的蜂巢在冬天储存的蜂蜜就少，喂养的幼蜂就少，释放的分蜂群就少。浪费的蜂蜡建筑之所以不复存在，是因为建造了它们的蜜蜂已经不存在了。</p><p>这种缓慢的筛选有一个名字。自然选择的意思就是：能帮助一个家族存活的微小差异会被传下来，而浪费资源的差异会被淘汰。</p><p>查尔斯·达尔文在1859年发表了关于蜂巢的这一论证，大约六代人以前，他对筹码的说法很直白。他写道，那些"在蜂蜡分泌上浪费蜂蜜最少"的蜂群，最成功。</p><p>所以这个形状不需要数学家。但它确实需要一个建造者，而这一点至今仍没有定论。</p><p>达尔文不只是论证了。他做了实验——在他肯特郡的花园里。</p><p>他把一条染成鲜红色的薄蜡片滑进蜂巢里，然后观察。蜜蜂开始在蜡片的两面挖掘浅浅的圆形凹坑，每一只都跟她的邻居保持着固定的距离，扫出同样大小的凹坑。当两个凹坑彼此相遇时，挖掘就会停止，在它们接触的那条线上竖起一面平墙。</p><p>达尔文认定，蜜蜂根本没有以六边形为目标。她以圆形凹为目标，而平墙只是凹坑相撞的接缝处。</p><p>这场争论后来转向了蜂蜡本身。2013年，由布尚·卡里哈卢在卡迪夫领导的一个研究小组认为，蜜蜂几乎不塑造墙壁。他们说，新巢房最初是圆形的，蜜蜂用自身的体温把蜂蜡加热到可以流动。表面张力完成了剩下的工作：液体表面收缩到尽可能小的面积的拉力。三个温热的圆圈接触的位置，那个拉力会拉直接缝。</p><p>同样在2013年，多萝西亚·鲍尔和卡斯帕·比内费尔德用红外相机拍摄了德国蜂群的影像。在六边形形成期间，蜂蜡的温度在33.6–37.6摄氏度（93–100华氏度）之间——他们说这太低了，没法仅靠温度自行流动。他们的影片显示蜜蜂有意地用腿、下颚和触角处理每一面墙。他们还补充说，纸蜂用嚼碎的木材建造六边形，那里根本不存在可以软化的蜂蜡。</p><p>双方都还没有赢。蜂蜡开始软化的温度跟那些相机记录的温度很接近，所以证据什么都定论不了。</p><p>古罗马作家马库斯·特伦蒂乌斯·瓦罗在公元前36年的一本农业手册里记录了这个想法。他把它跟一个不太经得起时间考验的并列理论放在一起：巢房有六条边是因为蜜蜂有六条腿。</p><p>大约在公元300年，也就是第四世纪，亚历山大港的帕普斯从数学角度论证了这个问题。他比较了三角形、正方形和六边形，证明在消耗同样多材料的情况下六边形盛的蜂蜜最多，然后停了。</p><p>停下来才是问题所在。帕普斯只检验了边是直线的正多边形。他从未排除墙壁向外弯曲的情况，或者由几种不同形状组合而成的蜂巢。其他人也没有排除它们，所以这个论断活了十七个世纪都只是一个猜想：每个人都相信，但没有人证明过。</p><p>1943年，拉兹洛·费耶什·托斯弥补了大部分空缺。他证明了只要是直墙，六边形就胜出，然后提醒说弯曲的情况会涉及相当大的困难。</p><p>确实不容易。托马斯·黑尔斯在1999年6月完成了证明——你出生之前——用了二十页纸。他指出，把墙向外弯曲永远不划算。它让一个巢房多了一点地板面积，同时又从邻居那里取走了等量的地板面积，而弯曲的墙比直墙更长。</p><p>蜜蜂在任何人能够证明这是一个答案之前很久，就已经拥有了这个答案了。</p><p>肥皂膜会把自己收缩到尽可能短，遵循和蜡一样的规则。给它一群同样大小的房间，让它隔断，然后观察。</p><p>⚠ 吹气，永远不要吸——肥皂水尝起来和看起来一样糟糕。在水槽边操作，用之前问一下大人能不能借那个好碟子。</p><p>边缘的气泡是歪的，因为它们的外侧没有东西往回推。中间的气泡是六边形的，每一个角都恰好聚集了三面墙。没有哪个气泡在试图成为六边形。同样大小的房间全都往最短了拉，每一次出来都是蜂巢。</p><p>回到你手里那块蜂巢。</p><p>里面的每一面墙都是两个房间共享的，所以每个房间只付六条边的钱。六边形是因为六边形是能完全填满空间的形状中成本最低的那一种。蜜蜂用蜂蜜购买了每一条蜡线，这就是为什么这个设计这么吝啬。</p><p>墙壁也暴露了它们来自哪里。检查任何一个真正蜂巢的角，你会发现它们是柔和的圆角，从来不会是锐角。蜜蜂从一个圆形凹坑开始。你手里拿的是一层被挤紧的圆圈地板——挤到没有任何一个圆圈还有地方往外鼓。</p><p>觉得有意思？带走吧。</p><p>打印复制分享本文 邮件 WhatsApp 复制链接 其他应用…… 邮件 Gmail Outlook 个人邮箱 工作或学校 Apple Mail 打开默认邮件应用 儿童科学`
    },
    hero: `images/why-honeycomb-cells-are-hexagons/6354c1c220.webp`,
    images: [`images/why-honeycomb-cells-are-hexagons/b73fa60e79.webp`, `images/why-honeycomb-cells-are-hexagons/567815f7d9.webp`, `images/why-honeycomb-cells-are-hexagons/f553d7c431.webp`],
  },
  {
    id: `why-ice-is-slippery`,
    category: `physics`,
    date: `2026-08-08`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Ice is Slippery?`,
      zh: `冰为什么是滑的？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `冰为什么滑？不是因为你把它压化了——而是冰的表面本来就有一层永远冻不上的水分子。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `几乎没有别的东西像它这样。一块潮湿的铺路石只是稍微有点滑，冰冷的金属抓手力十足，而一块光洁的地板要泼上液体才会变得危险。冰本身就滑，摸起来是干的，在温度低到根本不应该有任何液体存在时也是如此。你的鞋和冰之间隔了什么东西，而要弄清楚那是什么花了一百六十年。</p><p>一块冰的表面并不是固态的。一道薄薄的无序层永久性地附着在那里，即使在冰点以下很远也是这样，而你就在那层东西上面滑动。</p><p>把两个干燥固体互相摩擦，它们的凸起部分会互相卡住。这种卡住就是摩擦力，它阻止你在地毯上滑来滑去。</p><p>要减小摩擦力，就需要在两个表面之间插入一种容易被剪切的东西。油能做到这一点，水能做到这一点，一层微观的滚动滚珠也能做到这一点。它们都允许上面的表面移动而下面的表面保持不动。</p><p>所以关于冰的问题非常具体。到底是什么夹在中间？它不可能是通常意义上的水，因为溜冰场的温度经常在零下10摄氏度（14华氏度），而在这个温度下，水坚决是固体。</p><p>传统的解释很优雅，几乎每个人都听说过。用力挤压冰，就能降低它的熔点——也就是它变成的液体的温度。你在每一块冰面上用了多大力气压叫做压强，而这个解释说的是你体重提供的压强在你身下融化出一层水膜。</p><p>冰确实有这种表现，而这种表现很了不起。几乎所有其他物质都是被挤压时变得更难融化。水是例外，因为它的固态形式占据的体积比液态形式大。</p><p>詹姆斯·汤姆森在1850年预言了这个效应，比你出生早大约七代人，而他的弟弟测量了这个效应。那个弟弟今天更出名——就是开尔文勋爵。这个效应是真实的物理学，描述得很正确，但远远不够强。</p><p>一个滑冰者的体重能把熔点降低多少摄氏度。</p><p>一个站在单只冰刀上的滑冰者，向下压的力度大约是大气压强的三十五倍，而这大约换到0.25摄氏度（0.5华氏度）。一个温度为零下十度的溜冰场需要大约四十倍于此的压强。</p><p>“你的体重把冰融化了，你是在水上滑行。”</p><p>两个观察结果戳破了这个解释。第一个是算术：压强所提供的压强只能降低那么一点零头的温度，而滑冰需要的温度降低是好几度——滑冰者在远远超出压强能够达到的温度下滑得很开心。</p><p>第二个观察更容易。把一块冰放在桌上摸一摸。它在你指尖下是滑的、有点潮湿的，但你的指尖根本没有用力压到能融化任何东西。把一枚硬币搁在上面，硬币滑走了。什么都没需要被挤压。</p><p>真正的解释是由一个根本无法证明它的人提出的。1859年，迈克尔·法拉第报告说，两块冰被轻轻压在一起就会冻成一团，即使是在一间冰冷的房间里，即使你几乎没有用力压。</p><p>他的解释是：每一块冰的外面都携带着一层薄薄的像水一样的东西。把两块冰靠在一起，这层东西就不再是任何东西的外层了，所以它们会冻成固体，把两块冰焊接在一起。这种焊接叫做复冰现象。</p><p>这层薄膜为什么会存在值得停下来想一想，因为它的道理很简单。一个水分子——水能被分成的最小完整颗粒——在冰里时，每个方向都有邻居紧紧地拉着它。而最表面的分子下方有邻居，上方却什么都没有。</p><p>只有一侧受支撑的表面分子永远不能正确地锁定到位。它们在一层无序的东西中间不停地移动，表现得有点像液体，直接位于完全是固体的冰上面。</p><p>物理学家把这种结构叫做预融，把这片薄膜叫做准液态层。在冰点以下十度时它有，零下二十度时它还有，只有当冰变得非常非常冷的时候它才会消失。</p><p>固体冰：每个分子从各面都被拉紧。表面以下的每个分子从各面都被紧紧抓牢。在最上面一层则没有东西从上方去拉，所以最外面这一层就永远安定不下来。今天仍在测量中。法拉第在19世纪50年代就在跟压强说争论了，他无法证明自己的观点，因为当时没有任何仪器能看到那么薄的薄膜。</p><p>现代仪器可以了。自20世纪90年代以来，已经有研究团队直接测量了这层薄膜。2016年，包括米沙·波恩在内的一个德国小组表明，表面是按步骤融化的：一个分子层，然后再一个分子层，随着温度的上升。</p><p>细节仍然备受争议。薄膜有多厚、流动性有多大，都是尚未解决的问题。同样有争议的还有在滑冰中这层薄膜究竟起到多大作用、冰刀摩擦在其中又占多大比重——每年都有新的论文发表。</p><p>已经定论的、也是这里要说的部分是：冰不需要你的帮助就能是滑的。它原本就是那样的，而你滑过的那层表面其实从来没有好好地冻上过。</p><p>你在测试：在压强融化根本不可能的温度下，这种滑溜溜的性质是否还存留，以及它随寒冷程度会如何变化。</p><p>⚠ 冰箱冷到一分钟内就会伤到裸露的皮肤。用毛巾拿托盘，事先告诉大人，事后把水擦掉，免得别人在地板上滑倒。</p><p>两个托盘都是滑的，这是最重要的结论。一枚硬币太轻了，远远轻到融化不了任何东西，所以硬币滑行的任何距离就是对压强解释的反证。</p><p>比较两者才是有趣的地方。非常冷的冰通常会抓得更紧一点，因为无序层随着温度下降而变薄了——这正是预融理论所预言的。</p><p>这里的时间线有一点让人愉快。人们在结冰的河上滑行了好几个世纪之后，才有任何人去研究它为什么可行——然后这个问题比它那个年代几乎任何其他物理学问题都持续得更久。</p><p>汤姆森的压强解释在1850年问世，之后在学校里教了远远超过一个世纪，尽管数字早就表明它讲不通。九年之后法拉第的解答是更好的那个，但他没法证明它。</p><p>所以下次你在结冰的水洼上滑动时，你鞋下面那几个水分子是那种就是没能好好冻上的家伙。人们至今仍在发表关于它到底有多深的论文。</p><p>觉得有意思？带走吧。</p><p>打印复制分享本文 邮件 WhatsApp 复制链接 其他应用…… 邮件 Gmail Outlook 个人邮箱 工作或学校 Apple Mail 打开默认邮件应用 儿童科学`
    },
    hero: `images/why-ice-is-slippery/e99295dd26.webp`,
    images: [`images/why-ice-is-slippery/c7bacd2050.webp`, `images/why-ice-is-slippery/c5ac6e2cff.webp`, `images/why-ice-is-slippery/01f35a370d.webp`],
  },
  {
    id: `why-is-the-sea-salty`,
    category: `chemistry`,
    date: `2026-08-08`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why is the Sea Salty?`,
      zh: `海水为什么是咸的？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `海洋里的盐是河流一滴一滴带来的，但水蒸发上天之后盐就留下了——几十亿年积攒下来，海水就这么咸了。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `咽一口河水，几乎没什么味道。咽一口海水，一分钟后你还在往外吐。然而海里几乎每一滴水都是顺着河流到海里的。没有人站在海岸上往里倒盐。那么这些盐都从哪里来的？</p><p>说来就来自河流。它们一路携带着盐，只是剂量小到你的舌头发现不了。海洋有而河流没有的是一道只有水分能出去的门。</p><p>雨水不算是纯水。落下来的时候它会从空气中收集二氧化碳，二氧化碳把它变成一种非常弱的酸。弱也够了。给它几千年时间，雨水就能钻进石头，一点一点地把石头拆散。</p><p>那些松动的碎屑会溶解开来。它们分裂成肉眼看不到的微小颗粒，均匀地散布在水中——就像糖溶进水里一样。水像这样一点一点地摧毁岩石叫做风化作用，它正在你上方的每一寸山坡上发生着。</p><p>所以一条河永远不是纯粹的水。每一升水里大约溶解着0.12克矿物质——大概是五十分之一茶匙。你的舌头完全没有感觉。盐的浓度必须达到三四倍于此你才能注意到。</p><p>河流每时每刻都在向大海输送那点微量的溶解物。它本身解释不了任何问题，因为同样微量的溶解物流经河流本身而河水还是淡的。在海岸线上一定发生了在上游从来没有发生的事。</p><p>在海水上升到空中时，矿物质留了下来。</p><p>水是由被称为分子的极小单元构成的。温度越高它们碰撞得越猛烈，偶尔靠近表面的分子会被撞得足够猛烈而单独飞出去。这种一个接一个的逃脱叫做蒸发。不需要沸腾，任何温度下积水都会蒸发。</p><p>盐做不到同样的跳跃。溶解的盐已经分裂成了独立的颗粒，周围的水紧紧地抓着每个颗粒。想把一颗盐的颗粒撕出来，相当于要把海水加热到1465摄氏度（2669华氏度）——比流动的岩浆还热。照在峡湾上的阳光远远做不到。</p><p>你的厨房就展示了这个差异。看看烧了几百次的壶里面。壶底那层白色水垢是碳酸钙——这是自来水管原先携带着的一种矿物质。水蒸发走了。矿物质没有。</p><p>现在循环起来。看不见的水汽变成云，云变回雨水，雨水流回河里——沿途又收集了新的微量的矿物质。</p><p>雨水 河流带来盐分 只有水分离开 盐留了下来。同样的水一圈一圈地循环。盐永远只走一个方向。海洋是这个循环中唯一水能出去而盐去不了的地方。每一升水到达时交出携带的物质，然后不带任何物质离开。这堆盐已经多得能尝出来了，这就引出了一个明显的问题：它到底已经积累了多少。</p><p>拿一个一升的瓶子装满清水，搅入六平茶匙的食盐。这就做出海水了。海洋每升水里溶解大约35克（1.2盎司）盐，而六茶匙跟这差不多。</p><p>这个数字有一个专门的名字。水的盐度是指在一定量的水里面溶解了多少盐，大西洋的答案和太平洋的差不多。</p><p>一瓶海水里溶解的盐大约相当于290瓶河水里的盐。</p><p>河流没有变过。海洋留下了它们带来的东西，放走了水。</p><p>这个念头很难放得下。如果盐只进不出，那么今年海水一定比去年咸了一点点。精确丈量这个差值，你就握住了一个时钟。</p><p>以那颗彗星闻名的天文学家埃德蒙·哈雷第一个想到了这一点。1715年，他向伦敦皇家学会宣读了一篇短文。他建议现在测一下海水的盐度，然后让几个世纪以后的人再测一次。两次之间的差值就能得到地球的年龄。哈雷没办法做，所以他把这留作了作业。</p><p>1899年5月17日，将近两百年以后，你的曾祖父母还很小的时候，一位名叫约翰·乔利的爱尔兰物理学家向都柏林皇家学会宣读了一篇论文。钠是食盐的两个组成部分之一。他基于世界各地收集到的河流数据计算出河流每年往海里输送多少钠，把它跟海洋里已有的钠做对比，然后相除。他的答案是：海洋大约在8千万到1亿年之间。</p><p>地球大约45亿年，这使乔利的答案差了大约五十倍。他的算术没问题。他的假设不对。</p><p>乔利假设每一粒到达过海洋的盐都还在里面。盐钟只在盐只进不出的时候才会走——而盐确实会出来。它通过一道更慢的门出去。</p><p>有时候海洋的一角会被封闭起来。一排陆地升起来，或者水位下降，一截海水跟整体切断了。太阳继续工作。剩下的水越来越咸，直到再也溶不了更多盐，盐就开始在底部结晶。把它埋在淤泥和沉积物下几百万年，它就会变成岩石——地质学家把这样的沉积层叫做蒸发岩，或者用更通俗的话说叫盐矿。</p><p>1970年夏天，格洛玛·挑战者号钻井船花了两个月时间在地中海海床上钻孔。领导那次1970年科考的三位科学家是威廉·赖恩、肯尼斯·许和玛丽亚·奇塔。他们不断地拉出淡色条带状的岩芯样本，埋在普通的海床沉积物下面。</p><p>那片海在差不多596万年前已经完全干涸了。大约有100万立方公里的盐留在了海床上——占全世界海洋溶解盐总量的五分之一，就储存在地下。</p><p>“海水每年都变得更咸一点点。”</p><p>盐进来，盐也出去。一个干掉的角落就埋掉了海洋五分之一的盐，而埋藏只是出口之一。年复一年地看盐度：它会随降雨和融冰上下波动，然后什么也没积累。</p><p>盐矿埋藏在每一块大陆下面，每一个都是被海洋交还的盐。这个出口很有戏剧性，但戏剧性的出口很少见。真正稳当的那个正在黑暗中运作，就在此刻。</p><p>海洋的底板是裂开的。海水沿着裂缝往下渗，到达一两公里深处的热岩。再通过热液喷口——海床上的开口——加热过的水从那里返回。在它穿过深处的过程中跟石头互相交换化学物质，改变了双方的化学成分。镁最能清楚地说明这种交换：往下走的水携带着镁，回上来的水则没有——全部锁进了岩石里。</p><p>如果只涉及一桶水那不要紧。它涉及的是整个海洋。相当于地球上所有海水总量的水，大约每1000万到2000万年就通过这些地下裂缝循环一次。</p><p>把所有出口加起来——盐矿、热裂缝、以及碎浪抛向岸上的水雾——总量跟河流每年的输送量差不多。当一样东西排出和进入的速度相同时，科学家把它叫做稳态。水面保持不变，尽管没有什么是静止的。</p><p>所以海洋并不是在悄悄地变咸。它已经在这个咸度上待了上亿年，偶尔波动一下，从来不会失控地越来越咸。这就剩下一小段线头没有收：那些被交还的盐去了哪里？</p><p>一个真正的海洋用了几千万年才变咸。窗台上一个碟子一星期就能做到——原因完全相同。</p><p>⚠ 这里没有什么危险，但盐水会爬来爬去还会干成粘稠状。把碟子搁在盘子上，提醒那个房间搞卫生的人。</p><p>碟子从来没有满过。每次水蒸发完又回到空空的状态。但到了周末你已经能用指甲刮下一层盐壳。十条河流里那点谁也尝不出来的盐，变成了一堆你看得见的盐。</p><p>去看看厨房里的盐。全世界大约有三分之一的盐是开采出来的，开采出来的盐就是一块变干了的海——跟碟子完全一样。</p><p>英格兰西北部柴郡的盐矿，开采的是大约2亿2000万年前蒸发的浅海带留下来的盐。那是三叠纪，第一批恐龙刚刚出现，还没有鸟类和花朵。那盐以岩盐的形式埋在地下，直到有人把它挖出来、磨成粉、放进你家桌上的调料瓶里。</p><p>所以你在海边咽的那口水是有答案的，答案是：一圈循环。雨水把山坡一点一点拆碎，河流把碎屑带下来，大海留住碎屑、把水交还回去。偶尔海洋的一角干了，把盐还到地面——最终被人挖出来做晚饭的调料。你一口海水里尝到的东西，是一座正在路过此地的山坡。</p><p>觉得有意思？带走吧。</p><p>打印复制分享本文 邮件 WhatsApp 复制链接 其他应用…… 邮件 Gmail Outlook 个人邮箱 工作或学校 Apple Mail 打开默认邮件应用 儿童科学`
    },
    hero: `images/why-is-the-sea-salty/d5e5887631.webp`,
    images: [`images/why-is-the-sea-salty/01f8c16bc1.webp`, `images/why-is-the-sea-salty/bf68501cef.webp`, `images/why-is-the-sea-salty/4fb341b13e.webp`],
  },
  {
    id: `why-leaves-turn-red`,
    category: `history`,
    date: `2026-08-08`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Leaves Turn Red?`,
      zh: `树叶为什么在秋天变红？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `秋叶的红色不是褪色的结果，而是树木专门制造的过滤器——用来保护正在回收营养的叶子不被多余的光照伤害。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `一片枫叶落在你面前的便道上，红得发亮。不是褐色，不是褪色的那种——它比七月份时还要鲜艳。那片红色是树在叶子生命的最后两周里专门造出来的，然后让它飘落了。那么那片红色到底是干什么用的？</p><p>秋叶中的黄色整个夏天都在那里，藏在绿色下面等着。红色不是。一棵树用这片叶子最后一次合成的糖来制造红色，而原因跟好看没有任何关系。</p><p>每一片绿叶里都塞满了叶绿素——一种捕捉阳光、用阳光来制造糖的色素。色素就是赋予事物颜色的任何东西。</p><p>把一片室内植物的叶子举到明亮的窗户前。透过来的是绿色的光。叶绿素把蓝光和红光都吸收了，只让绿光通过，因为绿光是阳光中叶绿素最不擅长利用的那一部分。</p><p>在它旁边还有类胡萝卜素——一族黄色和橙色的色素，就是让胡萝卜变色的那种。你看不到它们：绿色是一种很张扬的颜色，而且叶绿素远比它们多。</p><p>常绿树保留它的叶子。落叶树每年秋天把所有叶子都丢掉，而在丢掉之前，它会把叶绿素拆解掉。绿色逐渐褪去，底下的黄色不再被盖住，叶子就变成了金色。什么都没被制造出来。只是有什么东西被移除了。</p><p>所以一片金色的叶子是一次揭露。一片红色的叶子按理应该以同样的方式运作，而长期以来所有人都假定它就是这样的。</p><p>十月里摘一片红枫叶，然后去同一根树枝上七月的叶子里找它的红色色素。找不到的。这种色素叫做花青素，而在大多数树那里，它直到秋天才存在。</p><p>你以前见过花青素。就是让蓝莓变紫、让红卷心菜变红的那些分子。</p><p>树用叶子自己的最后一点糖来制造它，在落叶前的那两三周里。制造任何化学物质都要消耗植物糖，而且是消耗得很晚。</p><p>它也不是到处都造。花青素聚集在一层薄薄的细胞里——细胞是每一个生物都由之砌成的微小密封盒子——紧贴在表皮即叶子的上层皮肤之下。这就把新的红色放在了叶绿体——叶绿素居住的小绿包——的上方。</p><p>所以一棵花在它已经决定要丢弃的叶子上投入资源，这只有在叶子还保留着它非常需要的东西时才有意义。</p><p>把一个乐高模型拆散，你并不是在扔掉它。你是在把那些积木拿回来。一棵树回收叶子的方式是一样的，让它飘落只是最后一步。</p><p>最值钱的积木是氮——每一种生物用来构建自身所需要的营养物质。几乎没有东西能从空气中直接获取氮，所以一棵树一年到头都在从土壤里一点一点地慢慢收集它。</p><p>叶绿素是围绕氮构建的，中心有一个镁原子，它旁边的大部分机器也是。一片飘落时还是绿色的叶子，带着整棵树相当大一部分的氮降落到了地面。</p><p>所以树先把叶子拆解掉。它把叶绿素打碎，把碎片运回树枝，在松手之前回收大约一半的叶子中的氮。</p><p>那个回收过程需要好几周。在这好几周里的每一周，叶子都挂在半拆卸的捕光机器下面，暴露在阳光中。</p><p>捕光只是第一步。叶绿素抓住阳光中的能量，把它传递给一连串部件，由它们完成剩下的工作。这个工作就是光合作用：用水和二氧化碳制造糖，副产品是氧气。捕光这个动作永远不会自己停下来。</p><p>现在开始拆解那条流水线。捕光还在工作，但下面接收能量的部件越来越少，而能量不会礼貌地消失。它在细胞内部横冲直撞，碰到什么就破坏什么，最先遭殃的就是那些精巧的捕光部件。植物科学家把这种现象叫做光抑制：光伤害了那个收集它的东西。你可以叫它过载。</p><p>过载的细胞会死，死够多的细胞就会毁掉整片叶子。它会从枝头脱落，氮还留在里面，整个缓慢的回收就白费了。</p><p>所以树需要把光调暗几个星期。它不能移动叶子，也不能调暗太阳。</p><p>花青素位于绿色上方的一层红色细胞里，所以从天空来的日光必须先穿过它。</p><p>阳光是各种颜色的混合体，花青素对它们的处理不一样。它最强烈地吸收绿光——大约530纳米，也就是一个波峰到下一个波峰的距离。那恰好是叶绿素最不擅长利用的颜色：就是你举着叶子放到窗户前看到透过来的那种绿光。</p><p>绿光是一种很细的波。一根头发上大约横着130个绿光波长。</p><p>顺着这个逻辑往下走。蓝光和红光一上来就被最上层的叶绿素抓住了。绿光溜了过去，走得最深。花青素在那里截住它，它吸收的能量没有传递给任何人。它变成一点点热量散掉了。</p><p>到达下方那些半拆卸的叶绿体的光变少了。不是没有了。是够用了。</p><p>入射阳光 红色被反射回去 红色层 绿色细胞 变弱了。绿光在红色层停住了。反射回你眼睛的是剩下的红色。而你看到的颜色就是剩下的——花青素还在反射回去的光。一棵树到底要不要造这个过滤器，取决于天气。</p><p>那个机制中的每一步都对天气提出了条件，这就是为什么有些秋天绚烂壮观，有些秋天令人失望。糖来自明亮的白天，晴朗的下午能很好地为一片叶子储备糖分。</p><p>寒冷的夜晚则另有原因。当温度降到接近7摄氏度（45华氏度）时，把糖运出叶子的叶脉慢得像在爬。当天制造的糖就留在了它被制造的地方。白天晴朗，夜晚寒冷，反反复复——叶子就充满了制造红色的原料。</p><p>“霜爷爷把叶子染红了。”</p><p>霜做的恰恰相反。一场严霜——零度以下——会胀破叶子细胞里的水，杀死它们，而死细胞什么也造不出来。一棵被早霜逮到的树会直接变棕色，跳过红色。</p><p>金色是不怕天气的，因为金色只需要被揭露出来就行。红色是挑剔的，因为红色必须被制造出来——而这个区别就明明白白地摆在那里，摆了一百六十六年。</p><p>1835年，大约六代人以前，一位名叫路德维希·马夸特的德国药剂师给这种红色植物起了名字。他把它从两个希腊词拼在一起——一个意思是花，一个意思是蓝。</p><p>他研究的是花，接下来一个半世纪里几乎所有人也都是如此。在一朵花或一颗浆果里，鲜艳的颜色有显而易见的工作：被注意到，被吃掉，传播种子。红色是干什么的，看起来已经有了答案。</p><p>所以秋天在教科书里只占了一行：绿色分解了，底下的颜色显露出来，黄色、橙色和红色被归在同一个解释下面。最终拆散了那行文字的植物学家大卫·李和凯文·古尔德在2002年写道，那正是他们自己的教科书告诉他们的。</p><p>研究者终于在2001年做了这个实验。泰勒·费尔德——哈佛大学的一名研究生——和李与诺埃尔·霍布鲁克一起工作。他们收集了正在变红和正在变黄的两种山茱萸叶子，用强光照射两种叶子，然后观察它们在黑暗中的恢复情况。红色的恢复了。六个小时后，黄色的还没有。</p><p>你自己就能解决这个问题，用一片叶子。</p><p>花青素需要光。遮住叶子的一部分，被遮住的那部分就不会制造任何花青素——于是你就得到了一张你自己形状的照片，由一棵树冲洗出来。</p><p>⚠ 双脚站稳，往不属于你的树上贴东西之前先问一声。</p><p>从枝头下来的是一片印有黄色形状的红色叶子。黄色是类胡萝卜素——它们整个夏天都在那里，从来不需要光。红色则铺满了阳光照得到的所有地方，照不到的地方一点都没有。</p><p>你一开始透过室内植物叶子看到的那种绿光是缺失的那一块拼图。它是阳光中叶绿素无法利用的部分，所以它在叶子里面走得最深，而它恰好就是花青素被设计来吞噬的东西。一棵树为自己工厂唯一一直放行的那种颜色造了一个过滤器。</p><p>那个过滤器是目前最有说服力的假说，而证据还没有结束。2023年对挪威枫树的一项研究没有发现它们的红色有明显保护作用。纸皮桦根本不制造红色，照样能把氮回收得很好。现在没有人再争论红色是不是被制造出来的了。</p><p>十一月捡起一片落地的红叶子，翻过来。常常能看到有一小块边缘一直是黄的——那是被邻居的叶子遮住了整个十月。树已经拿到了它来取的东西。躺在人行道上的是一片再也不被需要的过滤器。</p><p>觉得有意思？带走吧。</p><p>打印复制分享本文 邮件 WhatsApp 复制链接 其他应用…… 邮件 Gmail Outlook 个人邮箱 工作或学校 Apple Mail 打开默认邮件应用 儿童科学`
    },
    hero: `images/why-leaves-turn-red/c3ced34083.webp`,
    images: [`images/why-leaves-turn-red/827ddb1e84.webp`, `images/why-leaves-turn-red/6fdc2113e8.webp`, `images/why-leaves-turn-red/78cbb33efa.webp`],
  },
  {
    id: `why-lightbulbs-blow-at-the-switch`,
    category: `history`,
    date: `2026-08-07`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Physics", "Everyday", "Electricity"], zh: ["\u7269\u7406", "\u65e5\u5e38", "\u7535"] },
    title: {
      en: `Why Lightbulbs Blow at the Switch?`,
      zh: `为什么灯泡总是在开灯瞬间烧断？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `灯不是在亮着的时候烧掉的——而是在你开灯的那一瞬间，承受不了电流冲击的薄弱点终于断裂了。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `那盏灯整个晚上都好好的。第二天早上你一拨开关——一道闪光，一声细小的叮，然后几乎每次都是黑暗。灯泡很少是在安静发光时坏掉的；它们专门等开关。那么，为什么你对灯泡做过的最温柔的事，却偏偏是最终要了它命的那件事？</p><p>因为里面的电线在冷的时候是最脆弱的。在开关合上之后的那一刹那，灯泡是一个比整个晚上都要狂烈得多的东西。</p><p>拿起一个透明的钨丝灯泡——就是那种老式的能看到里面的。所有用来发光的都是一根叫做灯丝的细线，灯丝是用钨做的——一种坚硬的灰色金属。</p><p>它的直径小得不可思议，大约0.04毫米（1/600英寸），比你自己的头发丝还细。它也很长：拉直了能有50厘米（20英寸），大约是你一条手臂的长度。厂家把它绕成线圈，然后再把线圈绕成第二层线圈。</p><p>把电流强行挤过这么细的电线，它就会发热。这根工作在约2500摄氏度（4500华氏度）——任何在那个温度的东西都会自己发光。纯粹因为高温而发光的现象叫做白炽，这就是灯泡的全部诀窍所在。</p><p>在厨房里看这个过程。打开一个烤面包机往里面看：加热丝从灰色变成暗红，再变成橙色。任何热到能发光的东西都按同样的顺序经过同样的颜色，顺序从来没有例外。</p><p>所以灯泡就是一根电线，永久地待在几乎能摧毁任何其他东西的温度里。现在关键的是那个开关。</p><p>电不会在金属里畅行无阻。它必须在原子——金属由之搭建的微小砖块——之间挤过去，而原子从来不是安分的。即使在一根冰冷的电线里，它们也在原地振动。一种材料让电流通过时需要用多大的力，叫做电阻，单位是欧姆。</p><p>把电线加热，原子振动得更猛烈、更频繁地挡住路，电阻就会上升。大多数人的猜测恰好相反——但热的金属是比冷的金属更差的导体。</p><p>现在想象一盏点亮了一整晚的灯泡。它的灯丝处于室温，所以电阻大约只有平时的十分之一。开关合上，电流以大约十倍于正常值的的速度涌入。每秒钟到达的这个量就是电流，单位是安培。</p><p>那股电流巨大但短暂。它在大约五分之一秒内把灯丝拉满到正常亮度，而被加热的电线电阻上升立刻把它掐住了。</p><p>所以每一次拨开关都给灯丝来了一记猛击。新的灯丝承受得住几千次；旧的承受不住——因为它不再是同一根线了。</p><p>旧的灯丝是更细的灯丝。检查一个在灯座上用了好几年的灯泡的玻璃：常常有一层淡淡的灰色沉积，像冬天窗上的雾气。那层沉积物就是电线。</p><p>蒸发的意思是一个原子离开表面单独飞走，而会干这种事的不仅仅是水。固体也蒸发，钨在2500摄氏度时蒸发的速度快到不能忽略不计。原子从发光的线圈上升起来，越过空间，凝华到较冷的玻璃上。</p><p>里面什么都没在燃烧——燃烧需要氧气，而灯泡里没有任何氧气。玻璃密封包裹着真空或者一点氩气——一种拒绝跟任何东西发生反应的惰性气体。灯丝没有被消耗掉。它是在沸腾——一个原子一个原子地。</p><p>所以灯丝在工作中逐渐变薄。但如果这种损耗是均匀分布在整条线上的，那它还能再活几十年——而灯泡们活不了那么久。损耗一定集中在某个地方。</p><p>没有哪根电线能制造得绝对均匀；每个线圈都残留着微小的粗细差异。在这条线的某个位置，有一小段生来就比旁边的窄了那么一点点——小到肉眼无论如何都看不出来。</p><p>那一小段承载的电阻比别的地方略大，因为供电流通过的金属更少了。电阻更大意味着发热更多，所以这一段就比两侧的电线温度更高。钨在更热时蒸发更快，所以这一段比它的邻居们丢失原子更快、变得更窄——这就让它变得更热。</p><p>某一处更细了所以温度更高所以丢失金属更快。一个只朝一个方向转的圆圈。每点亮一小时，这一段就沿着这个圆圈越走越远。一旦那个圆圈开始转，它就只能朝一个方向转动，工程师把结果叫做热失控。磨损处本身就是一个热点——你家每一个白炽灯都在悄悄长出这样一个热点。</p><p>所以旧的灯丝不是整体都变细。它有一个薄弱环节，每点亮一小时就削弱一分。但它撑过了一个又一个夜晚。总有什么东西要来终结它。</p><p>那个东西就是开关接通电流的瞬间。开关合上时，十倍大的电流一瞬间到达整条灯丝——线圈几乎都若无其事地承受住了。</p><p>磨损的那一小段承受不了。更细的金属吸收同样能量的材料更少，所以它比周围较粗的金属热得更快——就像一锅水早就烧开了，一大壶水还在冒泡。钨在3422摄氏度（6192华氏度）时熔化，是所有金属中最高的——这正是灯泡选它用的原因。然而那一小段最终先到达了熔点，而此刻其余的线圈还只是暗橙色，然后它就断开了。</p><p>闪光立刻随之而来。电流不会礼貌地在那么窄的缺口处停下来：它跳过缺口，形成一道比任何时候都更亮的电火花。所以灯泡底部都有一个保险丝——一片特意做得很细的电线，设计成先熔断，在玻璃裂开之前切断火花。</p><p>“开灯比一直亮着更费电。”</p><p>冲击是真真切切的，你也看见了它的效果。但它大约在五分之一秒内就结束了，而慷慨的估计也用不着你为此点亮两秒以上。离开房间超过那个时间，关掉再开反而划算。拨开关略微缩短灯泡的寿命，但它不费你电费。</p><p>不过如果没有一种能在2500摄氏度下保持电线形状的金属，这一切都不会存在。这种金属足足让人们等了长得不合理的时间。</p><p>在最初的三十年里，灯泡里装的是一根棉花或竹子的丝——在炉子里烧到只剩下碳。约瑟夫·斯旺在1879年2月的一个晚上照亮了纽卡斯尔的一厅大厅，台下七百人——那时你的曾曾曾祖父母还年轻。</p><p>碳会发光，但它远远没到钨的温度就开始蒸发了，所以碳灯又暗、又很快变黑。每个人都知道钨才是答案，但把它做成电线看起来是不可能的。钨从炉子里出来时是一根一掰就断的灰色脆棒，像干意大利面。</p><p>你一定听说过托马斯·爱迪生发明了电灯。他没有。斯旺的演示比爱迪生在1879年10月点亮他自己的那个早了八个月。爱迪生建造的是灯泡以外的一切：发电机、电表、电线。</p><p>1906年，威廉·库利奇在纽约州斯克内克塔迪的通用电气实验室里向这个脆性问题发起了进攻。花了两年时间。1908年秋天，他发现了：把钨在烧红的状态下反复从一个钢板上的孔里挤压拉制，它就不可以再被拉断了。可以被拉伸成丝状的那种金属在技术术语上叫做有延展性的。他在1910年3月公布了结果，用拉制钨做的灯在第二年上市了。</p><p>灰色沉积物成因的解释在1913年来自同在实验室里的欧文·朗缪尔。那不是化学腐蚀——每个人都这么想——那是灯丝在蒸发。在灯泡里充入氩气减缓了那种损耗，把灯丝绕成线圈则进一步有帮助。你头顶这Tonight的电线就是库利奇的金属加朗缪尔的气体——而你自己就可以测量这个差距。</p><p>一个灯泡在标签上以编码印出了它热态电阻。它的冷态电阻你必须自己测。两者之间的差距就是这篇文章的主题。</p><p>⚠ 探针碰的是你手里的灯泡。绝不要碰插在插座里的灯，更不要碰墙上的插孔。</p><p>伏特数乘伏特数，再除以瓦特数。那就是一个60瓦的点亮了的灯泡。</p><p>一个冰冷的60瓦灯泡读数大约是20欧姆。而在点亮时，同一根电线抵抗电流的力量大了十倍以上。两个测量值之间唯一的区别就是温度。</p><p>一个烧坏的灯泡读不出任何数字。万用表试图在里面找到一个通路但失败了——因为已经没有任何通路剩下了。</p><p>所以开关处的那闪光从来不是灯泡烧断的过程。里面什么都没在燃烧。</p><p>这里有一个一直明摆着但没人注意到的部分。故障早在那之前好几个月就已经在暗中注定了——而那时灯在正常发光。它每发光一小时，那个线圈的某一段就比其余部分变得窄了一点、热了一点——再也走不回原路了。开关并没有弄坏它；它只是最后一次提出了要求。</p><p>把一个烧坏的灯泡倒过来拿在手里，你通常能找到那个位置。在那个微型双层线圈的某一处，有一条铅笔线那么宽的缺口，两个钝端彼此相对。</p><p>觉得有意思？带走吧。</p><p>打印复制分享本文 邮件 WhatsApp 复制链接 其他应用…… 邮件 Gmail Outlook 个人邮箱 工作或学校 Apple Mail 打开默认邮件应用 儿童科学`
    },
    hero: `images/why-lightbulbs-blow-at-the-switch/71bda8bee6.webp`,
    images: [`images/why-lightbulbs-blow-at-the-switch/fcc586b83d.webp`, `images/why-lightbulbs-blow-at-the-switch/8ca7eed50b.webp`, `images/why-lightbulbs-blow-at-the-switch/6f0f9ec123.webp`],
  },
  {
    id: `why-light-cannot-climb-out-of-a-black-hole`,
    category: `history`,
    date: `2026-08-07`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Astronomy", "Physics", "Space"], zh: ["\u5929\u6587", "\u7269\u7406", "\u592a\u7a7a"] },
    title: {
      en: `Why Light Cannot Climb Out of a Black Hole?`,
      zh: `为什么光没法从黑洞里逃出来？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `黑洞并没有让光跑得太慢——困住光的不是速度的极限，而是空间本身在往里落。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `拿一个手电筒照向天花板，光束在你还没想完的时候就到了。光是宇宙中最快的，没有任何东西曾超过它。然而太空中有些地方，光朝着每一个方向出发，却没有一个能回来。到底是什么打败了这宇宙间最快的东西？</p><p>没有任何东西打败它。一束光从黑洞正中间出发，它以光永远不变的速度开出去，中途从未慢下来一星半点。问题出在它到达哪里：离黑洞足够近时，光可以指向的每一个方向都只指向更深处。</p><p>1783年，比你的曾曾曾祖父母出生还早很多年，英国一位乡村牧师算出了一颗星需要有多重。约翰·米切尔在约克郡做一个堂区的牧师，晚上就在寓所里做他的天文研究。</p><p>往正上方扔一个球，它会落下来。扔得够高够快，它就再也不下来了。这个最低速度叫做逃逸速度，它取决于你脚下的世界有多重、裹得有多紧。逃离地球每秒钟需要11.2公里（7英里）。</p><p>那么，如果一颗星重到它的逃逸速度超过了光速呢？艾萨克·牛顿在一个世纪前已经确定了光是什么：微粒——星球抛出的微小粒子。微粒会上升、减速、停下来、然后掉回来。</p><p>米切尔把这些数字寄给了亨利·卡文迪什，后者在皇家学会上宣读了这个报告。一颗跟太阳密度一样但直径是太阳五百倍的巨大发光星球，会不断放出光，把它们全部收回来，从我们这里看它就不可见。</p><p>那甚至不是论文的重点。米切尔本来着手测量的是一颗重星能把它的星光减慢多少——这是他那篇论文里唯一被证明是不可能的事。他的距离数值是对的，但支撑它的推理从头第一句话起就是错的。</p><p>第一个凭自己的思路得到同一结论的人显然没看过米切尔的论文。皮埃尔-西蒙·拉普拉斯——法国最优秀的数学家——在1796年发表了他自己的版本。它出现在前两版中；到1808年第三版时，它已经悄悄消失了。拉普拉斯从来没说为什么。</p><p>他有不安的理由。不利于光的石子抛射图景的证据不断积累起来。光会扩散、会重叠——跟池塘里的涟漪一样，而没有人能说出引力是否对涟漪有任何抓力。</p><p>更深层的问题又等了一个世纪才被人面对。一个抛出去的球离开你的手时很快，但已经在减速。光从来不这样。它以每秒30万公里（18.6万英里）的速度出发，不管往上爬了多少，到达时还是这个速度。宇宙中每一个观测者在任何地方量出来的都是同一个数。</p><p>重力确实能改变光。它到达时会偏红些，携带的能量更少，但绝不会更慢。</p><p>所以光没有任何达不到的速度。如果跑出去的东西没有变化，那困住它的东西一定是它正在跑过的那片区域。</p><p>困住光的是光正在穿越的空间。对于“空”的空间来说，这是一个奇怪的说法——它来自阿尔伯特·爱因斯坦在1915年完成的理论：广义相对论。</p><p>一个重物会弯曲它周围的时空形状，而附近的一切都会跟着那个形状走。原来时空成了一个可以弯曲的东西、而不是两个——这就是物理学家把它们合成“时空”这个词的原因。</p><p>重物周围的空间在往下落——就像一条流向排水沟的河流，越靠近中心下落得越快。那个空间里的一切都被带着走，什么都感觉不到。那种失重被带着走的感觉就是自由落体——从秋千上跳下来时体会到的那半秒钟。</p><p>光也被带着走：在紧邻它的空间里，光束仍然以自己恒定的速度前进——但它所在的空间在往某个地方去。</p><p>用你的手试试。一只手摊平，另一只手的两根手指在上面往前走。现在把摊平的手向后滑——速度比手指往前走的速度快。手指始终没有停下来，但它们最后到了出发位置的后方。</p><p>光的速度是在它周围的空间里测量的，而在黑洞附近那个空间在运动。一切都取决于一个数：速度有多快。</p><p>靠近中心的下落很快；在远处是缓慢的漂移。在两者之间，在一个确定的距离上，空间下落的速度恰好等于光速。</p><p>想象一条光束停在那个圈上，笔直朝外走。它以光速往外走，而它下面的空间以光速往里落。两者抵消了。光束一直在全速前进，就是再也走不出去一丝一毫。那个表面就是事件视界。</p><p>走进里面。这里空间下落的速度比光速快，所以抵消就再也不能平衡了。一条笔直射出的光仍然全速出发，结果还是往里更靠近了一些。</p><p>斜着瞄准，任何角度都一样。光可以指向的每一个方向现在都指向更深处。“外”不是光跑得太慢的一个方向——它是一个已经不再存在的方向。</p><p>视界 光速 空间下落速度 无路可走 更靠近中心 更远离中心。向上意味着更快。光在每个地方只有一种速度；下落的空间则不是这样，而在交界处以内无路可走。那里没有任何像一堵墙一样的东西。你将自由落体穿过它，什么都感觉不到——走进一个没有任何选择指向家的地方。那个圈有多远？</p><p>那条圈的距离是在1915年冬天由卡尔·施瓦西计算出来的——一个42岁的天文学家，当时正在德国军队里做志愿军。他在俄国前线的炮火射程之间读爱因斯坦的新方程，把答案寄回给后方的机构，五个月后死于一种罕见的皮肤病。</p><p>他的结果奇妙地简洁：那个距离只取决于一个量——那个东西里装了多少物质。重量加倍，距离就加倍。物理学家把它叫做施瓦西半径。</p><p>把地球挤得足够小，它的那个圈会坐落在离中心9毫米（⅓英寸）的位置——整个视界成了个不到两厘米宽的球。每一片海洋、每一座山、每一个人——全挤在一颗弹珠里。</p><p>我们的太阳比地球重33万3千倍，所以它的圈就坐落在远这么多倍的地方。</p><p>地球的视界半径乘以多少个地球等于一个太阳。</p><p>三公里就是一个小时的步行。所以诀窍是大小，而不是力气——而这一点几乎人人都搞反了。</p><p>那些急速运动的空间只是一种局部现象。那种追赶光的下落只有在最靠近中心的极小范围内才会发生；在更远处，它跟同样重量的任何物体一样是缓慢的引力漂移。</p><p>“黑洞是一台宇宙吸尘器，把附近一切东西都吸进来。”</p><p>黑洞的影响范围并不比它自身的重量更远。明天早上把我们的太阳换成一个同重量的黑洞，地球会继续沿着那条轨道、以那个速度运行，明年一月到达相同的位置。绕恒星一圈就是一次公转——我们的公转偏移不了一米。温度会崩溃，海洋会结冰，而我们还是会继续转。</p><p>“吸”从来都不是一个合适的词。黑洞是一个有边界的空间，边界落在流动追上了游泳者的地方。这就是一场你可以在水槽里安排的比赛。</p><p>涟漪在浅水里以固定的速度传播，由水深决定。所以你所需要的水流速度比它自己的涟漪更快。</p><p>水龙头每天都在这么做，没有人去看。你的手指就是工具。</p><p>⚠ 水跟厨房地板之间有着坎坷的历史。铺上一条毛巾，只用冷水龙头，告诉大人说水槽正在做科学实验。</p><p>那个锐利的水圈叫做水力跃变，你手指后面的锥形是超音速飞机拉出的凝结尾迹。把它读作你的涟漪所能到达地方的集合——随着水流加速，集合不断缩小。</p><p>你的水槽把胶卷倒着放了，这一点值得一提。水往外流，所以涟漪环将涟漪挡在外面而不是里面。反过来算术是完全一样的。</p><p>还记得那个手电筒。把它带进事件视界，打开它——每一根光束都跟平时一样离开灯泡：全速、笔直、毫不犹豫。每一根都精准地覆盖了光在一秒钟里覆盖的地面，只是结束时比出发时更靠近中心。</p><p>光从来没有输掉过任何竞赛。那里没有竞赛。它耗尽的是清单。</p><p>你知道有一种方向就是以这种方式运作的，而你从来没觉得奇怪。明天。没有什么东西把你拖进下周二，你也不能在上周二度过一个下午。在视界以内，“更深处”的运作方式就跟“后来”一样：不可避免的、而且根本不算一个目的地。</p><p>-- 米切尔把距离算对了，原因却说错了——这是整个故事最奇怪的部分。他找到那条圈的方法是想象一颗扔得太轻的石子——而那条圈确实就坐落在他放它的那个位置。宇宙让他保留了那个数字，却把解释又扣了一百三十年。</p><p>觉得有意思？带走吧。</p><p>打印复制分享本文 邮件 WhatsApp 复制链接 其他应用…… 邮件 Gmail Outlook 个人邮箱 工作或学校 Apple Mail 打开默认邮件应用 儿童科学`
    },
    hero: `images/why-light-cannot-climb-out-of-a-black-hole/5edf7b6d1a.webp`,
    images: [`images/why-light-cannot-climb-out-of-a-black-hole/d680490351.webp`, `images/why-light-cannot-climb-out-of-a-black-hole/a685fb6818.webp`, `images/why-light-cannot-climb-out-of-a-black-hole/2ff98e5c08.webp`],
  },
  {
    id: `why-metal-feels-colder-than-wood`,
    category: `history`,
    date: `2026-08-07`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Metal Feels Colder Than Wood?`,
      zh: `金属为什么摸起来比木头冷？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `金属摸起来比木头冷，其实不是因为它更冷——而是因为它更快地把你的热量抽走了。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `一只手平放在桌子的金属腿上，另一只手放在它上面的木头桌面上。金属冷得刺骨。木头几乎舒服。两样东西从昨天起就待在同一个房间里，空气同样静止，没有被专门加热或冷却其中一样。在它们上面各放一次温度计，两次读数一模一样。所以你的手到底在告诉你什么？</p><p>你的皮肤从来不测量温度。它测量的是热量从你身上跑出去的速度——而金属远比木头更快地把你身上的热量抽走。</p><p>就在你指尖的表面之下，有一种叫做温度感受器的神经末梢，它唯一的工作就是报告它自己的温度。它不能去测量桌子——它待在你的身体里面，描述发生在自己身上的事。</p><p>它还有一个强烈的偏好。温度感受器在自身温度下降时信号最强烈，而且下降得越快信号就越强烈。保持不变的话，它几秒钟之内就安静下来了。</p><p>你此刻就在演示这一点，只是你没有察觉。你感觉不到你的袜子。今早你短暂地感觉到过——当时它还在改变你脚的温度。然后变化结束了，感觉报告也就跟着结束了。</p><p>约翰·洛克在1690年找到一个巧妙的方法证明了这一点——大约你出生前十三或四代人，那时候没人拥有冰箱或可靠的温度计。把一只手浸在热水里，另一只手浸在冷水里。等一会儿。然后同时放进一盆温水里。</p><p>同一盆水同时让一只手觉得热、让另一只手觉得冷。一盆水不可能同时是两个温度，所以那个读数从来没有来自水。</p><p>你的指尖报告的是发生在它自身内部的变化。这就留下了一个明显的谜题：一根金属桌腿和一个木头桌面，处在完全相同的温度下，为什么会以不同的程度改变你的指尖？</p><p>热量只朝一个方向走。它从较温暖的地方跑到较冷的地方，而且从不自己倒过来。</p><p>你手的表面温度大约是33摄氏度（91华氏度）。房间的温度大约在20摄氏度（68华氏度）。里面的所有东西都比你凉，所以你一碰到任何东西，热量就开始从你的手里跑出去。</p><p>热量逃跑的路线极其重要。每一种材料都是由原子构成的——原子是构成一切东西的微小颗粒。在固体里面，每个原子都锁在它的邻居们中间，但它从来不是静止的——它振动。温度更高只不过意味着振动得更猛烈。</p><p>振动得猛烈的原子撞旁边的原子，旁边的撞下一个，振动就这样向外传播。科学家把这种逐次传递叫做热传导，热量就是这样穿过固体的。</p><p>所以碰到任何东西就开始了振动从你手里向外的单向递送。这个递送跑得多快完全取决于另一头等着的是什么。</p><p>把手指按在木头桌面上。振动被传出去的速度太慢了，慢到它就在你按着的那个点堆积起来。几秒钟之内，那一小块木头就升到了接近你手指的温度。</p><p>然后就没有多少热量能流了。热量只往低处流，而你抹平了山坡。你的温度感受器停止下降，所以它们停止报告，木头感觉温和了。</p><p>把手指按在金属腿上，堆积从来没有形成过。振动差不多在你手提供它的同一时刻，就被横向拉进了腿的其余部分。跟皮肤接触的金属无论你按多久都始终接近室温。</p><p>所以你的指尖继续以全速失去热量，它的表面继续下降。碰到不锈钢，它会降到接近22摄氏度（72华氏度）。碰到木头，它很少低于29摄氏度（84华氏度）。房间从来没有变。变的只有你的手指。</p><p>这两个数字测量的是热量穿过同样尺寸的两种材料各自的速度。钢大约胜出一百倍。</p><p>所以两个温度相同的物体能以完全不同的速度把手上的热量抽干。这就剩下了一个问题：金属有而木头没有的东西到底是什么。</p><p>木头只有一种方式。原子撞原子，振动顺着一大堆死纤维素纤维中间传过去——其中有许多没接好。中间还夹着一包包困住的空气，而空气是比木头本身还差的热通道。</p><p>金属有第二种方式，而且快得多。原子有一部分是由电子构成的——粒子比原子本身小得多，平时每个电子各自绑定在一个原子上。在金属内部，有些电子被释放了出来，在整个物体里漫游。</p><p>一次一个撞击，慢慢来。一个穿越全程的松散电子。木头把振动从原子传到原子。在金属里，松散电子一趟就把它带走了。一个漫游的电子在热端收集能量，一趟就到冷端释放出去——不用等任何原子去撞任何其他原子。这就是为什么钢叫做导体——一种热量容易穿过的材料；而木头叫做绝缘体——一种热量很难穿过的材料。</p><p>"毯子是暖和的。这就是让你暖和的东西。"</p><p>把一条毯子叠好放在椅子上，在冰冷的房间里过夜。到了早上它的温度恰好和房间一样。它本身没有任何热量可以分配——从来都没有。</p><p>毯子有的是蓬松的羊毛纤维，中间夹着空气——这使得它成为你整栋房子里最差的热通道之一。你的身体一如既往地在不断产生热量。毯子只是让热量跑得慢一点，而你感受到的温暖是你自己的——是你留在那儿的。</p><p>每种材料要么加速你热量的逃逸、要么减慢它，而你的皮肤把这个差异报告为"冷"或"舒服"。这种直觉强大到科学家们曾经在此基础上建立起一整套理论——而且建在了错误的那一面。</p><p>1790年在日内瓦，马克-奥古斯特·皮凯把两面抛光了的凹面镜面对面排成一排，隔着整个房间。那种曲面把到达的东西收集起来挤压成一个点。在一个镜子的焦点处放一个热的东西，在另一个镜子的焦点处放一个温度计——温度计上升了。热量在没有任何东西接触的情况下穿过整个房间。</p><p>皮凯然后把那个热东西换成一瓶装满雪的温度计。温度计下降了——下降得很厉害，而且只有恰好坐在镜面正对着的那个点上才下降。冷似乎正穿过房间，像光一样聚焦。</p><p>几位优秀的科学家由此得出结论认为"冷射线"是真正存在的东西，并给它起了名字。纠正来自一年后的皮埃尔·普雷沃——皮凯在同一个城市的邻居——1791年发表的一篇论文。</p><p>他指出，一切东西都在不断地向外辐射热。温暖的东西辐射得多，冷的东西辐射得少，但没有什么东西辐射为零。那支温度计正在朝雪猛烈地输出热，却几乎什么都没收回来。它下降是因为它在损失——不是因为有什么东西来了。</p><p>这和你手放在桌腿上的情形是完全一样的描述——只是把接触去掉了。从来没有任何冷的东西跑到任何地方过。只有热量在以各种速度逃逸，以及一个把快逃逸报告为冷的神经系统。</p><p>你要把一模一样的冰块放到两个感觉完全不同的表面上。你的手指会提名一个是冰冷的那个。然后冰块会提名另一个。</p><p>⚠ 征用厨房之前先告诉大人，撒了水赶紧擦干。湿瓷砖毁掉的实验比糟糕的测量毁掉的多得多。</p><p>金属上的冰块最先消失——通常早很多。这就是整篇论文的论据，集中在一滩水里。盘子从来不比木板更冷。它只是更善于传递热量——这就是为什么它能把热快速倒进冰里——也这就是为什么它那么快就把你的手指掏空了。</p><p>任何摸起来急剧发冷的东西，正是因为它这一点特性，才会在面对比它更冷的东西时快速传递热量。一个感觉冷的表面就是一个快速表面。这种感觉的全部含义就是这个。</p><p>回到桌子前，把手放在上面，这一次你知道真正发生了什么了。金属绝对没有给你送来任何东西。它在接受你送过去的东西——快速而不停歇——而你的温度感受器的报告说的是你自己的损失有多大。</p><p>这就是为什么光脚走在瓷砖浴室地板上是一种折磨，而旁边的脚垫没事；这就是为什么露营者要在睡袋下面垫上泡沫垫。地面不是在害他们。它是一个巨大的、有耐心的蓄热池，会一整夜不停地接收他们的热量——而一层薄薄的泡沫就足够让传递慢下来。</p><p>你花了整篇文章的时间相信自己一直在摸冷的东西。其实你是站在一个所有东西温度都一样的房间里——握着那里唯一温暖的东西。</p><p>觉得有意思？带走吧。</p><p>打印复制分享本文 邮件 WhatsApp 复制链接 其他应用…… 邮件 Gmail Outlook 个人邮箱 工作或学校 Apple Mail 打开默认邮件应用 儿童科学`
    },
    hero: `images/why-metal-feels-colder-than-wood/e0fb39a6dd.webp`,
    images: [`images/why-metal-feels-colder-than-wood/4f98f509b0.webp`, `images/why-metal-feels-colder-than-wood/04ff5a2667.webp`, `images/why-metal-feels-colder-than-wood/99ab47e25a.webp`],
  },
  {
    id: `why-no-shuffled-deck-comes-up-twice`,
    category: `physics`,
    date: `2026-08-07`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why No Shuffled Deck Comes Up Twice?`,
      zh: `为什么你永远不会遇到两次同样的洗牌结果？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `五十二张牌每次洗牌产生的排列数量比宇宙中的原子还多——所以你洗出来的顺序几乎可以肯定以前从未出现过。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `拿起一副牌好好洗一洗，把牌排在桌上看看落定的顺序。人们在数以百万计的家庭里洗了六百多年的牌，经历了数十亿个夜晚。然而几乎可以肯定的是，从来没有哪一副牌以那个精确的顺序落定过，将来也不会。这么普通的事怎么能是全新的呢？</p><p>答案跟牌几乎没有关系。它跟一个数在乘而不是加的时候会发生什么有关。乘法令你失控的速度比你见过的任何东西都快——而五二远超它所需。</p><p>先把洗牌的事情放一放，换成发牌。把牌面朝下，然后发到五十二个位置上。</p><p>第一个位置很容易：五十二张牌中的任何一张都可能落在那里，所以有五十种方式来填。</p><p>那张牌没了。只剩下五十一张，所以第二个位置有五十一张牌可选，第三个有五十张。每发一张牌，后面的选择就少一张。</p><p>整副牌从顶到底的一种特定顺序叫做一个排列。问题是：五十二张牌有多少种排列？</p><p>在你的椅子上试试小的版本。随便找三张牌，分别叫它们1、2、3，把它们排成一排。重新排列它们，每一种顺序记录下来。六种顺序——然后就卡住了。没有第七种了。</p><p>123 132 213 231 312 321 然后还剩1种，所以3 × 2 × 1 = 6种顺序。三牌六排列。你每放一张牌，剩下的给下一个就少了。三牌六排列。注意三加二加一也等于六——这对试图解释这一点的人来说是个不幸。再加一张牌，两种算法就永远分开了。</p><p>四张牌有二十四种顺序，而四加三加二加一等于十。那为什么乘法是对的方式？</p><p>因为每一选都能跟任何其他选择配对。把黑桃A放在第一位，第二位仍然有五十一张牌可选。换成黑桃2放在那里，第二位仍然有五十一张牌可选。</p><p>所以五十个开口中的每一个都拖着五十一个结尾。五十二个五十一是二千六百五十二——这还只发了第三张牌。</p><p>一个阶乘的意思是从你的起始数字开始，一直乘到1。数学家用感叹号来标记它，所以整副牌的总数是52——读作"五十二阶乘"。</p><p>发到四张牌，顺序的数量就已经超过了十个星期里的秒数。用计算器验证一下。</p><p>加一张牌不是在总数上加——它是在总数上乘。第五十张牌乘以五十；第五十一张牌再把这个答案乘一遍。那种算术在你远没猜到的时候就已经甩开了你能想象的一切。</p><p>一次走几张牌，看看你什么时候用完空间。</p><p>十张牌有3628800种顺序。用一秒钟写出一种顺序，不眠不休，你要花大约六周才能写完。</p><p>二十张牌有2432902008176640000种顺序。这个数字大约叫二点五万亿亿——名字本身毫无用处。那就把它换成时间吧：从宇宙诞生的那一刻起每秒钟写一种顺序——到今天你连清单的五分之一都走不到。</p><p>二十五张牌的时候它就变得荒唐了。把一套二十五张牌分给每一个活着的人。让这八十亿人中每一个人每秒钟写出一种新的新顺序，一刻不停，从恐龙灭绝的那天开始。到现在为止，他们勉强刚写完。</p><p>你手里剩下的二十七张牌每张再把这个答案乘一遍。52！完整写出来有六十八位数，大声读出来要半小时。想象它在二十五张牌的时候就已经超出了你的想象——而牌还远远没发完呢。</p><p>所以有史以来每一次洗牌都还连那个清单的皮毛都没碰到，两次洗牌落到同一个顺序从来不是风险。这就剩下了所有人都在想象的那个特别的顺序。</p><p>这些顺序中的每一种在洗牌充分的情况下都是等可能出现的。这就是随机在这里的意思：没有任何顺序比任何其他顺序更受偏爱，哪怕一丁点。</p><p>一件事情的概率就是表征它有多有可能发生的那个数。对于整副牌的任何一个特定顺序，那个数就是五十二分之一——无论你的顺序是什么样的，还是从未有人得到过的每一个其他顺序，全都一样。</p><p>“如果洗牌结果恰好是完美顺序——四种花色从A到K排好——那一定是有什么地方出问题了。”</p><p>不会有任何问题。那个排好序的五十二张牌不过是52！个排列中的一个——跟你面前的那个乱七八糟的排列是同级。两者出现的机会完全一致，都是五十二分之一——两者都同样令人震惊。</p><p>区别在你的脑子里而不是在牌里。你认出了排好序的顺序——所以你一眼就能看出来。你的真实顺序没有任何命名，所以它悄悄溜走了——尽管它同样稀有。</p><p>这就是整件事的引擎。你洗出来的那个顺序本身没有任何异常之处。每一种顺序都同样异常——这就是为什么你的顺序几乎可以肯定以前从未出现过。</p><p>所有这些都依赖于一个词：彻底。它假设你的洗牌能真正达到52！中的任何一种顺序。一双手不一定做得到。</p><p>珀西·戴科尼斯在1959年从纽约的家中出走，跟谁也没说——那一年他十四岁。他周游美国，跟着纸牌手法大师戴·弗农做纸牌魔术。他在二十四岁时回到学校，1974年拿到了哈佛大学的统计学博士学位。</p><p>纸牌魔术师知道一些纸牌玩家通常容易忽略的事情。一副牌看起来早就乱透了——其实还没有。洗三遍四遍就能得到一个完全混乱的牌面——所以一个世纪以来，玩家和赌场都觉得洗三四遍就足够了。</p><p>最常见的动作是交错洗牌：把牌分成两半，然后把它们弹合在一起使牌交错插开。把排好的牌交错洗一次，结果还是两组升序排列的牌序。再洗一次就有四个这样的牌序。数学家把每个这样的牌序叫做一个递增序列——而这些序列就是一副牌对自己来自何处的"记忆"。</p><p>1992年，戴科尼斯和戴弗·拜耳计算了递增序列的消失速度——答案是洗七遍。洗到第四遍的时候，一副牌还记得大量关于它最初顺序的信息。</p><p>大约2000年前后，一家制造自动洗牌机的公司请戴科尼斯和统计学家苏珊·霍姆斯来测试一个原型。在拉斯维加斯的一个展示厅里，他们发现机器输出的牌还有好几个递增序列存活。从这些序列他们可以提前叫出接下来九张十张牌的名字。公司回信说不喜欢这个答案——但还是相信了。他们就是因为这个才雇他们的。那个原型被悄悄搁置了。</p><p>所以一次彻底的洗牌要洗七次交错。大多数人只洗三次。洗得彻底的话，52！种顺序就真正都在游戏之中了。那个数字仍然不过是乘法——而你可以用铅笔来比一比。</p><p>你要对几张牌按照秒表写出每一种顺序，然后预测大一号要花多久。预测才是重点。</p><p>⚠ 这里没有危险，除了手可能会抽筋。找大人给你计时，帮你检查有没有写重复——你一定会写重几个的。</p><p>大多数人花了两分钟在二十四种排列上，又花了十分钟在百二十种上——快了大约五倍——和第三步的预测完全一致。七张牌会有5040种排列——要花掉你大半天。</p><p>再往上推。一张牌十张的答案是六周——但没人写得那么快。按你的真实速度，十张牌差不多要花掉一整年——而你手里还攥着四十二张呢。</p><p>回到桌上那副牌。它看起来没有任何新的迹象。一样的五十二张牌，一样的牌面，一沓大约1.6厘米（0.6英寸）厚，比你小指还薄。把它们排开边对边大约能延伸3.3米（11英尺）——大约相当于两个成年人头对脚躺着。一位瑞士修士约翰·莱茵费尔登在1377年写下了五十二张牌的规则——此后六百年几乎没有变化。</p><p>你的洗牌中新的东西是看不见的——因为新的东西是顺序，而顺序没有模样。你没法瞥一眼摊开的牌就说"这个排列以前从来没出现过"——因为没有东西可以看。这就是这个事实听起来令人难以置信的唯一原因。</p><p>五十二是个小小的、熟悉的数。你可以让五十二个孩子在学校礼堂里排队，一分钟内数完他们。但停止数数，开始乘他们的选择——这时五十二就变成了无论多少时间、多少人都到不了尽头的东西。</p><p>那就再洗一遍吧。从今往后你做的每一次彻底洗牌几乎肯定会把那五十二张牌放进一个它们从来没有呆过、将来也不会再呆的顺序里。</p><p>觉得有意思？带走吧。</p><p>打印复制分享本文 邮件 WhatsApp 复制链接 其他应用…… 邮件 Gmail Outlook 个人邮箱 工作或学校 Apple Mail 打开默认邮件应用 儿童科学`
    },
    hero: `images/why-no-shuffled-deck-comes-up-twice/85238f7405.webp`,
    images: [`images/why-no-shuffled-deck-comes-up-twice/fdec228695.webp`, `images/why-no-shuffled-deck-comes-up-twice/9a1959097f.webp`, `images/why-no-shuffled-deck-comes-up-twice/17a9b8cf93.webp`],
  },
  {
    id: `why-onions-make-you-cry`,
    category: `history`,
    date: `2026-08-07`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Onions Make You Cry?`,
      zh: `洋葱为什么会让你哭？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `洋葱不会让你哭，你的刀才会——刀把原本分开存放的两种物质混合在一起，产生了让眼睛刺痛的催泪分子。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `砧板上有半个洋葱，你的眼睛开始刺痛了。什么也没溅到你脸上，你也没用手摸过那个洋葱。而那个洋葱在蔬菜抽屉里待了三周都没困扰过任何人。砧板和你的眼睛之间一定有什么东西穿了过去——而那把刀没下去之前这东西是不存在的。那么切割制造了什么？它为什么直奔你来？</p><p>洋葱把一件武器的两个部分分别保存在不同的房间里，自己从来不会把它们混在一起。刀做的事就是混合。剩下的一切在两秒钟内发生。</p><p>把洋葱在柜台上放一个月它什么都不会伤害你。嗅它，滚它，把它按在脸上。没事。这不是因为洋葱是空的——而是因为里面的一切是分开存放的。</p><p>洋葱跟所有生物一样由细胞构成：一个个充满水状液体的微小隔间，每个都包着自己的膜。在单个洋葱细胞里面还飘着第二个袋子——液泡——占据了大部分空间。</p><p>包围液泡的液体叫做细胞质，它储存着一种特定的分子。分子是化学中处理的最小粒子——一组原子锁定在一种排列中。这个分子无害、没有气味，洋葱花了整个冬天在积累它。</p><p>被封在液泡里面的是把它拆开的那样东西。细胞壁不破，它们永远不会相遇。每一只咬过洋葱的毛虫都弄破了那堵墙——这正是重点所在。</p><p>在你身边的一株植物上试试。撕一片草叶闻一闻撕裂的边缘。那股刺鼻的绿味一秒钟或两秒钟之后才到——因为它是你在捧着的时候制造出来的。</p><p>所以洋葱自身不带催泪气体。它携带的是原料——分开存放、随时候命。刀把它们引到一起。</p><p>在液泡里等着的那样东西是一种酶。酶让一种特定的化学反应反复发生、速度极快、而自身不被消耗。化学家把这个酶叫做蒜氨酸酶。我们叫它"切断器"。</p><p>刀沿它所经过的路径破裂每一个细胞——一刀横切洋葱大约打开了一百万个细胞。液泡炸开，切断器涌进细胞质——终于遇见了它被设计用来对付的那个分子。</p><p>被储存的分子是一个不大的东西：二十个原子围绕一个硫原子排列。切断器把它们对半切成各含十一个原子的两半。没有加什么进去，也没有丢掉什么。</p><p>切一刀，一个分子，变成两半。</p><p>一半是构成生命体的普通材料的碎片。另一半保留了硫——而且极度不稳定。一放手它几乎立刻就分解了。</p><p>所以切割之后的第一秒钟，洋葱内部充满了无法存活的硫碎片。哪个先到达那个碎片，决定了你的眼睛是否保持干燥。</p><p>第二个酶先到了。它的名字叫做催泪因子合成酶——来自拉丁文的"眼泪"。从这里开始就叫它催泪器。</p><p>催泪器什么也不切。它接过递给它的那十一个原子，精确地搬动了其中一个。一个氢原子被从它停靠的氧原子上抬起，放到了沿链子数第二个碳原子上。同样的十一个原子，不同的分子。化学家把产物叫做硫代丙醛-S-氧化物。它是这里唯一能让你哭的东西——所以：催泪分子。</p><p>搬动一个氢原子听起来好像什么都不是。它就是全部的答案。</p><p>水分子会抓住任何搁在氧上的氢原子——抓得很牢。那个握力是水最强大的把持力——这就是什么让整个冬天洋葱的库存溶解在细胞质里。把氢搬到碳上——周围的水就没什么好抓的了。</p><p>H H 水抓住那个氢原子 没什么好抓的 所以它蒸发了。一个氢原子搬了位置，水就松手，分子也就走了。催泪分子又小又轻，周围的液体几乎抓不住它。液体里的分子一直在不停地碰撞——偶尔一个被撞得足够重，就会飞出表面。对催泪分子来说这事一直在发生。一种在室温下跑到空气中的液体叫挥发性液体，厨房里很少有比它挥发出得更猛的东西了。</p><p>这是人们跳过的步骤。切割后一两秒内，催泪分子就变成气态了。它从砧板上飘起来，像任何气味一样扩散开来——到达了大约在40厘米（16英寸）之上的你眼睛的湿润表面。</p><p>你的眼睛从来不是干的。一层咸的液体薄膜覆盖着它的前部，每次眨眼都刷新。催泪分子一落进去就溶化了——在水里它就分解了。</p><p>它裂成三块——其中一块是硫酸。酸把它自身的一部分交给它所接触的东西，硫酸是最凶猛的那种。量少得不可思议——不可能伤到你。你感受过柠檬汁滴在割破的嘴唇上的感觉。</p><p>可是你的眼睛没有皮肤。它前部透明的窗口是角膜——挤满了裸露的神经末梢——那些裸露的、报告损伤的神经尖端。什么东西都没盖着它们——这就是为什么一根睫毛感觉都特别大。</p><p>那些末梢放电了。信号传到你脑中就变成了一种保护性反射——一种你的身体不问你就执行的动作。你的泪腺——每只眼睛上方的泪腺液腺——淹没眼睛的表面，稀释酸液把它冲走。你不是伤心，也不是中毒。你正在被冲洗。</p><p>“嘴里叼一块面包或一把金属勺子你就不会哭。”</p><p>这个民间偏方在家庭之间流传，但路线是错的。催泪分子从砧板上以气体形态出发，穿过空气到达你的眼睛。你的嘴根本不在那条通路上，你的泪腺不听从舌头的指令。每一种有效的技巧都是干扰空气：砧板上的风扇、开着的窗户、或者流动的水龙头——它们在分子飘走之前就先把它溶解了。</p><p>全程就是：砧板、空气、眼睛、酸、眼泪。确定洋葱需要两种酶而不是一种花了四十年。</p><p>阿尔图里·维尔塔宁是一位芬兰生物化学家——他之前因为在如何阻止饲料腐烂的贡献已经获得了诺贝尔奖。1961年，你的祖父母还在上学的时候，他和一位同事鉴定出了洋葱储存的是什么、眼泪是由什么构成的。</p><p>他留下的图景里只有一种酶。洋葱储藏了它无害的分子；切断器把它切成两半；然后那个硫碎片自行重排成催泪分子——不用任何帮助。没有人去追查一个原因——因为重排本来就是不稳定的碎片会做的事。</p><p>这个解释存在了四十年，它悄悄关上了一扇门。你无法关掉一个没有人执行的步骤——所以无泪洋葱看起来是不可能的。</p><p>修正来自一家食品公司。2002年，今井伸辅和他在东京附近House食品公司的六位同事证明：那种重排不会自行发生。有某种东西执行了它。他们发现了催泪器——用一页纸的篇幅发表在《自然》期刊上。</p><p>2008年，新西兰的科林·伊迪关掉了催泪器的开关。他的洋葱正常生长，而注定要变成催泪分子的硫进入了其他风味分子。那个品种从来没有摆上货架——尽管后来育种家培育出了制造催泪分子少得多的普通洋葱。</p><p>所以眼泪在植物身上花费了两种酶和一面隔开它们的墙。像这样的机器可以被减速——而一个厨房台面就能测量它减了多少。</p><p>酶在温暖时运转活跃，在寒冷时运转缓慢。冷环境下蒸发也慢——因为低温液体里的分子碰撞得更无力。把半个洋葱放进冰箱——你就同时阻碍了两个步骤。</p><p>你需要一个洋葱、一个砧板、一台冰箱和一个有计时器的手机。</p><p>⚠ 叫大人来切——或者在你切的时候在旁边看着——这是本站唯一用到真刀子的实验。</p><p>大多数人切冰过的洋葱持续的时间长了好几倍。第五步是没有人预料到的。</p><p>你大概已经注意到了——没想过为什么。刺痛在切洋葱的前半分钟最严重。二十分钟后回到同一个碗前你可以把脸直接凑上去。</p><p>催泪分子不能被储存。它飘散到房间里，自己也会自行分解——一旦最后一批破裂的细胞都流干了，就不可能再制造更多了。有一项研究把峰值定在伤害后大约三十秒钟——然后整个过程在五分钟内就结束了。让你哭的那个分子已经不存在了。</p><p>这就回答了你一开始提出的问题。没有什么东西从洋葱里出来。洋葱把两种无害的化学物质分别存放在两个房间里——而你的刀执行了它永远不可能为自己执行的那一步。刺痛你的是在砧板上制造出来的东西——在刀锋切过去之后的那一秒里，用了一整个冬天等待被咬上一口的原料。</p><p>觉得有意思？带走吧。</p><p>打印复制分享本文 邮件 WhatsApp 复制链接 其他应用…… 邮件 Gmail Outlook 个人邮箱 工作或学校 Apple Mail 打开默认邮件应用 儿童科学`
    },
    hero: `images/why-onions-make-you-cry/de4b40d4fd.webp`,
    images: [`images/why-onions-make-you-cry/9ca9756f96.webp`, `images/why-onions-make-you-cry/6ecee8b83a.webp`, `images/why-onions-make-you-cry/7a358789ad.webp`],
  },
  {
    id: `why-paper-wont-fold-past-seven`,
    category: `history`,
    date: `2026-08-07`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Paper Wont Fold Past Seven?`,
      zh: `为什么纸不能折七次以上？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `纸折到第七八折不下去，不是因为太厚——而是因为每一折都要消耗越来越多的纸来绕过那个圆弧形的折边。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `拿家里随便一张纸对折。然后再对折，再对折。到第六次或第七次的时候，它变成了一个倔强的小砖块，死活合不上。换一张更大的纸，你差不多还是在同一个地方卡住。有什么东西在阻止你——而你的手不是那个东西。</p><p>每一次折叠都把一条纸吞进它自己的折边里。它吞掉的纸比你手里剩下的平纸增长得快得多——所以两者在赛跑，而纸总是输的那一方。</p><p>数层数而不是数折痕，问题立刻就清楚了。一折是两层。第二折翻倍成四，第三折翻倍成八。每一折都把上一折的结果翻倍——所以七折之后你手里攥着128层纸。</p><p>那有多厚？打印纸是按包卖的——一包500张完全相同的纸叫一令。一令大约5厘米（2英寸）高，差不多是你拇指的长度——所以一张纸是0.1毫米。报纸更薄，纸板更厚好几倍，但每种材料都有自己的数字。</p><p>把这些乘起来——128层叠成一块12.8毫米（0.5英寸）厚的纸砖——差不多是一片面包的厚度。</p><p>跟你的书架比一比。一本杂志里包的纸比一片面包多得多，而且它柔韧到可以卷成一根管子而不伤你的手。</p><p>所以一块那么厚的纸砖远没有硬到弯不动——而挤压也帮不上什么忙，因为纸几乎不能被压缩。厚度本身不是障碍。有什么东西在别的地方用完了——它是在折边那里用完的。</p><p>把一张纸对折一次，它留下的边是一道折痕——一条被压扁的直线。把一整块纸砖对折——这样的线是不可能形成的。</p><p>想想那块躺在纸砖最外面的那一层纸。要到达另一边，它必须绕过下面所有的纸。最里面的那一层几乎不需要绕什么边。那条边不可能出来是尖的——所以它出来是一个圆弧形的书脊——跟一本厚平装书背上那个鼓鼓的弧形一样。</p><p>那个弧度有一个名字。圆的半径就是从它的中心到它的边缘的距离。那个书脊是半个圆——而它正对面的距离——它的直径——就是整个纸砖的厚度。它的半径是那个的一半。</p><p>现在试试——随便你坐在哪里。把一张纸折五次，然后沿着折边平视过去。它是一根粗圆柱——不是一条线。看看另一端。散开的边缘不再齐平了——因为外面的那些层纸在绕弯时用掉了一些长度。</p><p>弯成那个书脊的纸就永远回不来了。只有平纸才能再折——而弯纸不是平的。每一折都吞掉一些。剩下的问题是：吞掉多少？</p><p>纸绕书脊走的路径是一段弧——圆的一个弧形切片。这段弧是一个半圆——恰好是半个圆——因为纸从一侧进来、从另一侧出去。</p><p>绕一整圈圆的周长就是它的周长。取一半——绕我们的半圆量——大约是半径的三倍多。所以半径翻倍——弧长也就翻倍。</p><p>现在把纸砖再折一次。两件事同时改变——两者都翻倍。</p><p>首先，纸砖的厚度是之前的两倍——所以新书脊的半径是之前的两倍——每一层绕着它走的纸都走了两倍的距离。其次，走这段旅程的纸也多了两倍。</p><p>两倍的距离，两倍的层数。被吞掉的纸翻了两番——新的一折吞掉的是前一折的四倍。</p><p>4层纸 绕一个小弯 8层纸 绕一个粗一倍的弯 两倍的层数，两倍的距离：四倍的纸被吞掉。同一折，再往后一步。两倍的层数，每一层都绕了两倍的距离。与此同时你手里剩下的平纸少了一半。这就是整场赛跑。折叠取走的东西翻四倍——而你拥有的东西除以二——这样的赛跑很快就结束了。</p><p>给它套上真实的数字——用一条长条普通的打印纸，从头到尾折，每次都把同一头折过去。</p><p>那不是正常的折法。几乎每个人都会把矩形纸转九十度再折——所以折痕是交替方向的——就像信放进信封那样。那种折法更浪费。之后每多一折就需要一张宽度接近三倍的纸——也就是八倍的面积——所以一条长条才是高效的做法。</p><p>要折七次，纸带至少要有88厘米（35英寸）长——比一根米尺短一点。八折需要3.5米（11英尺）——大约两张床连在一起。九折需要将近14米（46英尺）——比大多数客厅还长。</p><p>七折之后每多一折，代价是前一折的四倍。用计算器验证一下。</p><p>所以十二折需要大约900米（3000英尺）的打印纸——将近一公里——或者走十分钟的路。真正的限制是一个比率：长度除以厚度。更薄的纸能折更多次——而长度是你可以改变的部分。</p><p>"你折不动是因为它太厚了。没有人有那么大的力气。"</p><p>露馅的地方在于：同样纸做的更长纸带能折更多次。在第七折时，那条更长的纸带也是128层厚——跟短的一模一样——而且同样不难捏。</p><p>用完的是平纸。你的手从来不是问题——这是幸运的，因为再多的练习也帮不上忙。</p><p>这就给了你规则和算术。它没有给你一个真正做到了的人。直到2002年，显然还没有人做到过。</p><p>布里特尼·加利文1985年出生，在加利福尼亚州的波莫纳长大。多年来人们反复说：无论多大的纸，都不可能折超过七八次。书里这么印；教室里把它当作事实来教。</p><p>2001年，你出生前几年，她的数学课布置了一个加分题：把任何东西对折十二次。她从金箔开始——锤打到你厨房抽屉里的铝箔还薄——她折到了十二次。于是挑战收窄了：必须用真正的纸。</p><p>那年十二月，还是高中三年级的她，算出了极限到底在哪里。她把它变成了一道把每一折吞掉的纸都加起来的计算。数学家审查了她的推导并确认了它；托马斯·赫尔在他2020年出版的关于折纸数学的书中阐述了这一结果。</p><p>然后，在2002年1月，她买了六卷超长卫生纸——展开了大约1200米（4000英尺）——从头到尾折了十二次。卫生纸更厚，所以她需要超过900米。没有任何东西被粘贴或堆叠——折痕必须被记录并由独立的人验证。</p><p>在一天之内，她成了第一个折到九次的人——然后十次——然后十一次——然后十二次。这一切都归结为一个你自己能量出来的长度。</p><p>你要的是一个数字——以及一个你能验证的预测：每一折新折需要多花多少纸？家里能找到的最便宜的长纸会告诉你。</p><p>⚠ 展开半个卫生间之前先告诉大人，选一段没有家具可以绊倒的干净地板。</p><p>不管你得出什么数字，答案的形状是一样的。四倍的长度大约能多折一次——而仅仅把长度翻倍通常什么也换不到。这就是四倍法则——在卫生间地板上发现的。</p><p>回到你一开始用的那张纸。一个数字已经写进了它的里面——它的长度和厚度的比值——六七次就是那张纸恰好值这么多。</p><p>从杂志上撕下来的一页有不同的数字。一卷墙纸的数字更大——而一条沿着你走廊长度的薄带子还要大得多。纸本身从来对它能折多少次没有意见。</p><p>整件事都属于曲线的几何学——而那个曲线一直都在你手里。三四折之后，纸砖的边缘就不再是一条线了——它开始变成一根小圆书脊。那个书脊就是你已经失去的纸。每一折都造出一个更粗的书脊——食量是前一折的四倍——直到没有平纸剩下喂它了。</p><p>布里特尼·加利文花了一整天和一条很长的走廊才折到十二次。八次在卫生间地板上等着你——大约3.5米远。</p><p>觉得有意思？带走吧。</p><p>打印复制分享本文 邮件 WhatsApp 复制链接 其他应用…… 邮件 Gmail Outlook 个人邮箱 工作或学校 Apple Mail 打开默认邮件应用 儿童科学`
    },
    hero: `images/why-paper-wont-fold-past-seven/dc0c0e9d61.webp`,
    images: [`images/why-paper-wont-fold-past-seven/0e96c0c778.webp`, `images/why-paper-wont-fold-past-seven/4d5d9d5929.webp`, `images/why-paper-wont-fold-past-seven/638bfc39ed.webp`],
  },
  {
    id: `why-rust-makes-iron-swell`,
    category: `history`,
    date: `2026-08-07`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Rust Makes Iron Swell?`,
      zh: `铁锈为什么会让铁膨胀？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `铁生锈不是被"吃掉"了——而是铁跟氧气结合后体积膨胀成了原来的两倍以上，所以铁锈才会鼓起来、裂开、剥落。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `某个花园里有一扇旧漆门，合页附近有一块橙色的斑点。大家都说锈把金属吃掉了。但那块斑点边缘的漆并没有磨薄凹下去——它鼓起来形成了一个泡，你一按就嘎嘎作响。底下的东西在变大——这在一个正在被"吃掉"的洞来说是一件奇怪的事。</p><p>一根生锈的条上面什么也没有失去。铁抓住了氧气和水——而它建造出来的材料占据的空间是原来的两倍以上。它总得往哪里去——所以它就推。</p><p>把一根钢钉放在室内架子上——它待在那里好几年看起来还是新的。把同样的钉扔进一盘水里，它一夜就变橙了。先把水煮沸隔掉空气再封好——钉子保持干净。</p><p>生锈需要水和氧气两者同时在。去掉任何一个——它就完全停止了。一条自行车链在干燥的夏天里安然无恙——在多雨的十月里完蛋。</p><p>所有固体都是由原子构成的：一种材料能被拆分、而不改变它材质的最小颗粒。一根铁条是一堆铁原子。空气大部分是氮气，大约五分之一是氧气。</p><p>落在铁上面的水从空气里溶解了氧气，把它带到了金属那里。在那里两者结合——合成了一种氧化物——一种金属跟氧结合时生成的任何东西的名字。锈是一种内部裹着水分子的氧化铁。</p><p>所以生锈是一种化学结合。一根结合上了别的东西的条不可能在失去什么。</p><p>它会增重——化学家花了很长时间才肯相信这一点。大约在八代人以前的1774年春天，法国化学家安托万·拉瓦锡把锡和铅在密封的玻璃容器里加热，仔细称了重量。金属碎成了灰色粉末——变重了。容器整体没有任何重量变化——而他撬开封口的时候，外面的空气冲了进去——金属增加的重量就是从被封在里来的空气中来的。</p><p>所有人都相信相反的解释。人们曾以为燃素的释放才是生锈的原因——所以一根生锈的金属最终应该更轻——但它从来没有过——而解释变得越来越古怪。1778年拉瓦锡命名了空气中"有用"的那部分——氧气——结束了这场争论。</p><p>一根生锈的铁条是在收集物质——而不是在丢弃它。而到来的物质必须有个去处。</p><p>在一根铁条内部——原子挤得尽可能紧。它们坐在一个晶格中——一个三维的重复网格——每个原子都从各个方向触碰它的里面。里面没有任何多余的空间。</p><p>锈是同样的铁原子——中间楔进了氧气——缝隙里还困着水。那个排列更松散、远不如铁有序——所以它占据更多空间。</p><p>1923年，平林和贝德沃思测量了多出多少。让金属完全腐蚀——然后比较氧化物的体积和金属的体积——他们的测量数据现在叫做平林-贝德沃思比值——每一种金属都有这个比值。</p><p>铁的比值是2.14——所以每一块生锈的铁所需要的空间比它做金属时多了两倍以上。</p><p>铁 锈 同样的九个铁原子——前后对比。氧楔进去了——块必须增长。两倍的空间——在一个恰好够铁容纳的位置。在门的平面上——多出来的部分鼓到空气里。在油漆底下或者混凝土里面——没有地方可去。</p><p>每种暴露在空气中的金属表面上都会长出一层氧化皮。那层皮能不能起到保护作用——完全取决于它贴合得有多好。</p><p>平林和贝德沃思在他们的数字里找到了分界线——2以下：氧化皮只比它替代的金属大一点点——所以皮能拉伸贴合保持完整。2以上：它不可能完全覆盖下面的表面——所以它皱缩、开裂、成片脱落。</p><p>铁的2.14在那条线错误的一侧——只差一点——但这一点就够了。</p><p>锈也是多孔的——布满了微小的孔——水可以渗到底部的金属。所以一块锈斑永远不会安下来——翘片卷曲起来——干净的铁露出来了——又一场雨来了——一切重新开始。</p><p>"锈把金属吃掉了。"</p><p>没有什么东西真的被吃掉。铁生锈时收集原子，增加重量。一根密封在混凝土里的铁条变粗——从不失细。金属只在后来才消失——当肿胀的壳裂开、脱落、风吹走了。破坏分两步——先是变大。</p><p>你大概会走过那个阶段一百次。门上、栏杆上、一辆废弃的自行车架——一块橙色斑点周围的漆被顶起成一个低低的圆顶——用指甲按就嘎嘎响——它是从下面被推上来的。</p><p>铁的氧化皮保护不了铁——因为它挂不住。它被困住了——只好别的什么东西让路。</p><p>钢筋混凝土是里面埋着钢条的混凝土——混凝土拉伸时会裂——而钢不会——所以建筑工人在楼板里埋大约12毫米（1/2英寸）粗的钢条。几乎你走过的每一座公路桥都是这样建成的。</p><p>新浇的混凝土是强碱性的——跟酸性相反——仅靠这种化学性质就能保护钢条几十年不生锈。然后冬天每年道路撒的盐逐渐渗下去——保护作用失效了。</p><p>现在钢条腐蚀了——锈要求两倍空间。没有空间。周围的混凝土终于屈服——平板一块块从桥底脱落——让橙色的钢条悬在外面。工程师把这种情况叫做氧化撑起——铁纯粹靠膨胀把结构撑开。</p><p>一根你看不见的——伸长了几毫米的——钢筋——可以撑裂周围的石头。人们在照看老建筑时一次次重又发现这种事。</p><p>帕台农神庙是雅典城上方那座古老的大理石神庙——它矗立在那里——以不同程度的破损状态——已经有两千五百年了。从1894年到1939年——将近半个世纪——希腊建筑师尼古拉os·巴拉诺斯把它散落的石块重新复原归位。</p><p>为了把它们固定在一起他用了铁夹。像那样的纪念碑里的铁通常会密封在铅套里——让水永远接触不到它——巴拉诺斯省掉了铅套——把他的夹子埋进混凝土里。</p><p>雨还是碰到了铁。铁夹生锈膨胀了——那些存活了二十五世纪的大理石开始从内部裂开了。从20世纪80年代起——希腊的团队一直在拆除他的修复——取出铁——换成钛。</p><p>钛的比值是1.73——安全地在线以下——所以它的氧化皮贴合得好。铁比大理石结实得多——正是因为如此——大理石输了。</p><p>铝是更软的金属——软到一个易拉罐你拇指就能按瘪。但一把普通的铝梯子放在花园里二十年后拿进来——顶多暗淡无光——长出了一层灰。</p><p>铝不是拒绝反应——它比铁更活泼。一个新切割的表面几乎立刻就开始氧化——在几息之内就长出了一层完整的皮——薄到肉眼看不见。</p><p>那层皮是钝化层——一层足够紧密的氧化涂层——把下面的金属密封住——彻底阻止腐蚀。铝的比值是1.28——它的氧化皮比它替代的金属多了约四分之一的空间——而氧化皮通过拉伸来吸收这个差异——所以它能紧密贴合——密封——里面的铝就再也接触不到空气了。</p><p>划破那层皮——划痕不会持久——因为新鲜的氧化皮立刻重新把缺口封上。铁却做不到这一点——铁的皮从它形成的那一刻起就太大了——而不合身的皮会掉下来。</p><p>以上一切的基础都是铁从空气中取走氧气——空气中约有五分之一是氧气——所以一根在密封容器里的铁应该消耗掉那五分之一。你可以看着它消失。</p><p>你需要两个高玻璃杯、五金店的普通钢丝棉而不是洗碗的那种带皂的、一个碗、水和一周的耐心。</p><p>⚠ 钢丝棉会散出尖锐的细碎屑——要戴手套或者用叉子撕——让大人来帮忙。</p><p>湿润的玻璃杯一天之内就变橙了——一个星期里水面稳步上升——然后停止。在一个12厘米（5英寸）高的玻璃杯里——水面会升到下面这个刻度。干燥的玻璃杯完全没有变化。</p><p>水面在多高的玻璃杯里应该升多高。</p><p>水上升了——因为玻璃杯里的空气比最初少了——铁消耗了它。现在每一颗从那个玻璃杯里不见的氧原子都坐了两颗铁原子之间的外壳里。</p><p>再看看那个气泡。底下是铁——它从大气里拉走了氧气、从雨水里吸了水——组装出了一个需要两倍于初始空间的东西。漆必须移动——所以往上走了。</p><p>同一栋楼上的铝窗框五十年后还会好好的——穿着它们第一秒就长出来的那层皮。铁也会长出一层皮——每次下雨都会长。铁的皮只是尺寸不对。</p><p>觉得有意思？带走吧。</p><p>打印复制分享本文 邮件 WhatsApp 复制链接 其他应用…… 邮件 Gmail Outlook 个人邮箱 工作或学校 Apple Mail 打开默认邮件应用 儿童科学`
    },
    hero: `images/why-rust-makes-iron-swell/a996b69751.webp`,
    images: [`images/why-rust-makes-iron-swell/52fd53d6df.webp`, `images/why-rust-makes-iron-swell/e0afab1dc7.webp`, `images/why-rust-makes-iron-swell/a81177a951.webp`],
  },
  {
    id: `why-sailors-old-wounds-opened`,
    category: `history`,
    date: `2026-08-07`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Sailors Old Wounds Opened?`,
      zh: `为什么水手们旧伤总是复发？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `坏血病让水手们的旧疤裂开——不是疤被撕开了，而是因为没有维生素C，身体没法再制造新的胶原蛋白来替换被拆掉的旧绳索。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `1741年春天，一艘英国军舰在太平洋上缓行——船员正在死去。其中一个病人在五十多年前的一场战斗里中过枪——伤口早就闭合了。现在那道旧疤裂开了——好像从来没有愈合过。没有任何人去动过它。那么是什么把它闭合了五十年？它为什么又松开了？</p><p>你的身体是用绳索建造的。它不能独立完成哪怕一条绳——必须有某种它自己造不出来、必须从食物里获取的东西帮忙。</p><p>那条绳索有一个名字：胶原蛋白。它是一种蛋白质——一种由叫做氨基酸的部件组成的长链——折叠成一种能发挥作用的形状。它有弹性、几乎拉不断、而且是你体内最丰富的蛋白质。胶原蛋白是皮肤、牙龈、肌腱、韧带、软骨和毛细血管壁的结构材料。把它从骨头里煮出来你就会得到果冻——就是吉利丁那种会摇晃的东西。</p><p>你的疤也是胶原蛋白。找膝盖上旧的来摸一摸——它比你旁边的皮肤更光滑、更有光泽——这是关于它被如何搭建起来的一个线索。在显微镜下看：普通皮肤里的绳索在纵横交错；疤里的则是匆忙排列的——成平行的直行线。</p><p>所以水手身上的记号是绳索——而绳索不会在五十年无事之后自己断开。有什么东西在把它拆散。</p><p>一条胶原蛋白不是单独一股——三股线绞在一起——就像真正绳索的一股线那样。一根松散的股会拉伸滑动——三根绞在一起的就不动。</p><p>它们能相互锁定只因为之后被额外加了东西。一股线做好之后——一个工具沿着它在固定的位置装上了小钩子。这个钩子是一个氧原子上面连着氢——铆在一个特定的氨基酸上。那个有钩的链节有一个正式名字——羟脯氨酸。我们叫它"钩子"。</p><p>每一个钩子改变了它所坐的那个链节的形状——而那个改变过的形状让三股线紧紧地咬合在一起。装好了钩子——绳索就承受得住你身体的37摄氏度（99华氏度）体温。没有钩子——那些股线就在大约24摄氏度（75华氏度）时散开——比一间温暖的房间还凉。没有钩子的绳索在它还有被用过之前就在你体内崩溃了。</p><p>所以这些钩子把三条单独的股变成了一条绳索。谁来安装它们？</p><p>安装钩子的工具是一种酶——你的身体机器——为了加速一种特定的化学反应——反复进行——而自身不会被消耗。它的正式名字是脯氨酸羟化酶——叫它"钩子安装器"就行了。它的尖端携带一个铁原子——那个铁从空气里抓起你刚吸进来的氧气——把它装到链上去。</p><p>这活儿偶尔会出故障——那个铁原子会丢失一个电子——结果完全抓不住了——钩子安装器就卡死了。</p><p>你体内的一种物质把那个电子归还了——它是一种维生素：一种你需要极少量、自己造不出来、所以必须从食物里获取的化学物质。它的正式名字是抗坏血酸——几乎所有的人都叫它维生素C。它是一个小分子——在这里只做一件事——做了这件事就能让钩子安装器重新运转。</p><p>没有维生素C——钩子安装器一个个卡死——那条星期造出来的线股永远无法绞合成绳。不合格的绳索永远不许离开它被组装的地方——当场就被拆掉。</p><p>钩子安装好了：绳索没事。没有钩子：线股就散开了。上图：钩子装上了——画成短线——线股保持着绞合。下图：没有钩子——它们就散了。你体内没有什么是真正完成了的。这就解释了为什么一个挨饿的水手无法愈合一个新伤口。这解释不了一道五十年的旧疤为什么会裂开。</p><p>你的绳索从来不是放在那里不管的。你的身体在不断地拆掉旧的胶原蛋白、铺下新的胶原蛋白——到处、一辈子都是如此。生物学家把这叫做更新率——其实就是维护。皮肤、牙龈、毛细血管、疤——都不是放在那里不动的东西。</p><p>外科医生在1970年代测量了更新率——旧疤被拆解的速度比普通皮肤快得多。所以缺乏维生素C会双重出错：到处都不再有新的绳索被造出来；而旧的绳索继续被拆掉——拆得最快的就是疤。这种组合有一个名字：坏血病。</p><p>"吃维生素C可以预防感冒。</p><p>这个说法来自莱纳斯·鲍林——一位两次获得诺贝尔奖的化学家——他在1970年出版了一本关于这个的畅销书。但维生素只是让卡住的酶重新运转——而卡住的酶只需要一点帮助——不需要二十个。一旦你的酶已经在运转——额外的维生素C就没有什么可以再激活的了——你的肾脏把它从尿液里排出去。涉及了一万一千人参与的试验发现每日服用补充剂并不能防止普通人得感冒。它确实能缩短病程：儿童大约能把一周的感冒缩短一天。</p><p>所以那个疤不是被撕开的——它是被从底下悄悄拆走了——没有东西替换它——旧伤口跟他中枪那天一样敞着。弄清这一点花了两百年。</p><p>我们之所以知道那个水手的存在是因为船上的牧师做了记录。理查德·沃尔特随乔治·安森准将的中队一起出海——1740年从英格兰出发——带来了八艘船和1955个人。从你往上往回数你的父母——再往上数他们的父母——越数越远：1740年离你十代人以前。四年后一艘船回家了——上面只有145个人。</p><p>1747年海军外科医生詹姆斯·林德在HMS索尔兹伯里号上做了一次对照实验。他选了十二个生病的水手——分成六对——给每对不同的一种药物：一个喝醋——另一个喝海水——第三个喝苹果酒。每天吃两个橙子的那一对——在六天内就康复了。其他人的病一点也没好转。</p><p>一个中等大小的橙子含有大约70毫克维生素C——每天10毫克就能预防坏血病。</p><p>一个星期一个橙子——就只需要这么多。</p><p>故事的结局不像讲的那样。林德从未下结论认为相橘就是答案。——他认为这病有几种原因需要几种疗法——他的1753年著作给了这次实验两页的篇幅。他还建议把柠檬汁煮成糖浆这样就能保存——而这技术在不知不觉中就破坏了维生素。皇家海军直到1795年才把柠檬汁列为全舰队的标准补给——林德在前一年已经死了。</p><p>一旦发布就有效了。每个水手每天领22毫升（2/3盎司）柠檬汁——大约四茶匙——跟他每天的朗姆酒搅在一起——让他没法跳过。到1799年这种病就在舰队里几乎消失了。</p><p>然后大约在1860年海军改用了英属殖民地产的青柠檬：柠柑橘属、更便宜、肯定也一样好。青柠檬的效力只有柠檬的大约四分之一——而果汁是用铜泵打的、暴露在空气里——又破坏掉了剩下的部分。1918年哈丽特· Chick在利斯特研究所测试了海军的柠檬汁——发现它几乎没有任何作用。</p><p>所以有六十年的时间英国水手喝着被去除了药效的解药——而那些药效本身就被消灭了——这种病在长途航行中卷土重来——尤以南极探险为甚。</p><p>从来没有人把那种物质本身提纯出来——这要到1928年才实现——阿尔伯特·森特-哲尔吉从动物腺体中提取出了一种未知的化学物质。1932年他的实验室在匈牙利红辣椒中找到了它——其他研究者证实了那就是那个缺失的成分。他和诺曼·霍沃斯在1933年把它重新命名为抗坏血酸——距离林德把柠檬汁煮出来正好一百八十六年。</p><p>林德的糖浆是一个合理的想法——但它破坏了它本该保存的东西。你可以在炉子上亲自看这个过程。</p><p>碘遇淀粉立刻变蓝。维生素C消耗碘——所以直到最后一点维生素C被用完淀粉才变蓝。数一下滴了多少滴——你就量出了维生素C——技术上的学名叫做滴定。</p><p>⚠ 碘有毒——不能喝——沾到哪里染到哪里。大人操作炉子——观察仔细者出更好的成果。</p><p>小数除以大数——就是加热后通常剩余的比例——通常远不到一半。林德的糖浆带着充分的信任被送上了大海——大约这么些到达了目的地。</p><p>安森的部下莫名其妙地倒霉。他们的补给是盐牛肉、硬饼干、干豌豆、奶酪和啤酒——没有任何一样含有维生素C。你的身体只储存不到半茶匙的量——每天花掉三十分之一——所以到达陆地两个月后就被掏空了。军官过得更好：他们带了洋葱和橘子酱上船。</p><p>这里有一个一直明摆着但人们不注意的部分：几乎每一种其他动物都能不需要橙子。狗在肝脏里自己制造维生素C——猫、牛、鼠也一样。我们不能——因为在人类的整个配方里最后一步基因断掉了——猴子、猩猩也是——豚鼠也是。我们的祖先大概吃了足够的水果所以它不起作用。那个破裂的副本仍然坐在你的DNA里——什么也不做。</p><p>所以那个水手身上没有携带一道五十一年的旧疤。他带着绳索——在他中枪以来拆拆绕绕了几千次的好绳索。在合恩角以外某处——重绕停止了。他的伤口从来没有真正闭合过。它只不过是被一次又一次——一次又一次——一次又一次——被仍然在一声不响做了五十一年那件事的身体重新闭合了而已。</p><p>觉得有意思？带走吧。</p><p>打印复制分享本文 邮件 WhatsApp 复制链接 其他应用…… 邮件 Gmail Outlook 个人邮箱 工作或学校 Apple Mail 打开默认邮件应用 儿童科学`
    },
    hero: `images/why-sailors-old-wounds-opened/d88396228a.webp`,
    images: [`images/why-sailors-old-wounds-opened/2385eda9a3.webp`, `images/why-sailors-old-wounds-opened/e9dccbf4b2.webp`, `images/why-sailors-old-wounds-opened/80c5ae0965.webp`],
  },
  {
    id: `why-salt-melts-ice`,
    category: `physics`,
    date: `2026-08-07`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Salt Melts Ice?`,
      zh: `盐为什么能化冰？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `盐并没有"融化"冰——它只是挡住了水分子重新结成晶体的路，打破了冰和水之间的平衡。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `有人在冰冻的小路上撒了一把砂砾——到下午冰就退到了角落里。盐是从一间没有加热的棚子里拿出来的袋子里的——它跟它站着的冰一样冷——它自己没有任何可以给出去的热量。然而明明整个早上都是完美固体的冰却放弃了。盐到底对冰做了什么？</p><p>一块冰远比它看起来更忙碌——盐不会攻击冰。盐只是挡住了返回冰的路。</p><p>水是由分子构成的——水是能被拆成的最小碎片——每一个分子是一个氧原子上面连着两个氢原子。在液态水里它们自由地翻滚流动。</p><p>在冰里面它们被锁定在一个每一个分子都跟邻居手拉手的刚性框架里——叫做晶体。那种结构就是冰为什么硬、雪花为什么是六边形的原因。</p><p>现在来说那一部分——没人正确想象的。在冰和液态水的交界面上没有什么是静止的。分子不断从晶体里跑进液态水里。同时另一些分子不断地从液态水里来到晶体上。</p><p>在正好0摄氏度（32华氏度）时两个速率相等——每秒钟离开的分子和到达的分子一样多——所以冰既不膨胀也不缩小。化学家把那个温度叫做熔点——它是一种平衡而不是障碍。</p><p>把冰稍微加热——离开的速率加快——冰块缩小。把它变冷——到达的占上风——冰块就长大。一切都取决于那两个速率——这意味着改变其中任何一个东西都会改变冰。</p><p>往一块湿冰上撒一粒盐——它会溶解——意思是它散开了、变成小得看不见的碎片散布在水里。盐是钠和氯被锁在一起的——在水里这两样完全分离了。</p><p>每一个碎片都带上电荷——这就是化学家给它们另起名字的原因：离子。水分子立刻包围每一个离子把它留在液体里。重要的后果就是：离子会占据位置。</p><p>再来看冰面——上方是含盐的水。有些紧贴着晶体的位置现在被离子占据了——而一个离子绝不可能加入冰晶。它的形状跟晶格的排列不一致——而且周围的水分子还抓着它。</p><p>离开的：跟之前一样快。圆圈是盐块：停在路中间、无法加入。离开的速度不变：深处冰里的分子完全不知道外面有任何盐。只有到达的通路被挡住了。所以到达的减少了。离开的没有减少——因为晶体里面的分子根本不知道外面任何地方有盐。离开现在超过了到达——冰块缩小了。那个缩小的过程就是融化。</p><p>平衡不是消失了——只是被移动了。把含盐的水降温——所有分子都放慢了速度——包括那些离开晶体的。走到足够冷——离开的会降到跟减少了的到达一样——冰就不再消失了。</p><p>那个更低的平衡点叫做冰点下降——化学家简称"下降"。你溶解的离子越多——被堵住的位置就越多——温度就必须降得更低流动才能重新平衡。</p><p>普通海水到最浓的还能保持液态的盐水——用摄氏度计量。盐越多——下降越多。</p><p>所以盐有一个限制——一个特别有用的限制需要知道。低于大约零下21摄氏度（零下6华氏度）时无论多少盐都不能让水保持液体——这就是真正寒冷的国家道路维护工人完全改用其他化学品的原因。</p><p>把一粒盐放在一块刚从冰箱里拿出来的冰上——观察一分钟。那个盐粒下方会出现一个小坑——不是整体软化。融化从盐所在的地方开始——然后从那里向外传播。</p><p>"盐水不能结冰——所以海洋永远不会冻结。"</p><p>盐降低了平衡点。它不会消灭它——而没有什么东西能做到。普通海水每百克里含有大约3.5克盐——这让它的凝固点降到了大约零下1.9摄氏度（29华氏度）而不是零度。</p><p>北极的冬天远远低于那个温度——所以北冰洋每年都会冻结——形成数百万平方公里宽的冰盖。在这个过程中还会发生另一件事：结冰时它会拒绝大部分盐——把它们挤进下面的水里。融化一块旧海冰——它几乎淡到可以饮用。</p><p>所以冰对它接纳什么很挑剔——无论过程朝哪个方向走——盐都留在液体里。那个挑剔成了困惑化学界多年的一个谜题的关键。</p><p>在所有这一切被搞懂之前很久——厨师们就在用它了。1843年——你的曾曾曾祖父母还很小的时候——南希·约翰逊为一种带曲柄的木桶申请了专利。你在内胆外面包上冰和盐——转动手柄——就能在家做出冰淇淋了。</p><p>那个配方传遍了美洲——没有人能解释它。改变开始于1878年——当时法国的弗朗索瓦-马利·拉乌尔把能搞到的各种物质的溶液冻结并仔细测量下降了多少。</p><p>他发现了一个奇妙地简单的规律。下降了多少跟他溶解的是什么无关。糖、酒精、任何东西：同等数量的溶解碎片产生同等程度的下降。化学家突然有了一种数他们看不见的分子的方法。</p><p>然后盐来砸场子了。拉乌尔测过的每一种盐都是普通值的两倍——这种方法在所有其他东西上都好用——对盐却正好得出双倍的答案。</p><p>这个解释来自瑞典的斯万特·阿伦尼乌斯在1887年——起初几乎没人相信他。他说溶解的盐并不是以整体存在的——它分裂成了两带电的碎片——所以一勺盐是两勺障碍。那个令人尴尬的双倍答案一直是真相。</p><p>把一个晶体拆散需要能量——能量必须从附近某个地方来。一碗带盐的冰正在全力融化——所以它抢走了周围的能量——整个混合物急速降温。</p><p>⚠ 带盐的冰过一两分钟就能冷到伤到裸露的皮肤。用勺搅——不要用手指——找大人帮忙看。</p><p>普通的冰待在零度——一如既往。带盐的碗读数通常在零下10摄氏度（14华氏度）到零下18摄氏度（0华氏度）之间——比大多数冰箱的冷冻室还冷。</p><p>这个测量杀死了关于盐如何工作的最后一个舒服的猜测。没有任何东西被加热过。在冰消失得更快的同时混合物的温度显著下降了——因为每一个离开晶体的分子都带着能量走了。</p><p>南希·约翰逊的桶靠的就是这一点。带盐的冰能到达普通冰永远无法到达的温度——而奶油在零度时拒绝冻结。</p><p>回到那个结冰的台阶上。盐还是跟之前一样冷——它还是不含任何值得一提的热量。它从来没有碰到过晶体。</p><p>它所做的任何事就是溶解在覆盖任何冰的那层微观水膜里。那膜里塞满了无法加入晶体的碎片——然后离开的速度还是全速——而到达的分子颗粒无收。冰一直在拆散自己。它之前只是以同样的速度在重新组装自己。</p><p>这就是为什么坑在盐粒下方形成——为什么水洼拒绝在夜晚重新结冰——为什么海洋能在把你洗澡水冻成冰的温度下还保持液体。盐对冰什么也没做。它只是站在过道中间。</p><p>觉得有意思？带走吧。</p><p>打印复制分享本文 邮件 WhatsApp 复制链接 其他应用…… 邮件 Gmail Outlook 个人邮箱 工作或学校 Apple Mail 打开默认邮件应用 儿童科学`
    },
    hero: `images/why-salt-melts-ice/a961b75fee.webp`,
    images: [`images/why-salt-melts-ice/773de34792.webp`, `images/why-salt-melts-ice/3c43253998.webp`, `images/why-salt-melts-ice/8aeb76e3c5.webp`],
  },
  {
    id: `why-snowflakes-have-six-sides`,
    category: `history`,
    date: `2026-08-07`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Snowflakes Have Six Sides?`,
      zh: `雪花为什么有六个角？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `雪花为什么是六角的？因为水分子冻结时排成六边形，而最先伸出去的角总是获得最多的水蒸气。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `在缓慢干燥的雪里站到一件深色袖子前面——等。雪花落在毛线上不化，你就能数出所有的枝杈：六条。下一片，六条。从来没有人找到过五条或七条枝杈的。然而决定这个数字的图案小到几百万倍于肉眼可见，而且没有任何两片雪花是完全相同的。那么一个看不见的东西是怎么变得大到可以数的呢？</p><p>没有谁雕刻一片雪花。它从一颗微粒向外生长，而且它长得最快的部分恰好就是它已经伸得最远的那个点。六个角获得了微小的优势——而且再也不会还回去。</p><p>水是有最小的单位的——还是水的那种最小碎片叫做分子。</p><p>水结冰时，每个分子在固定的角度上抓住四个邻居——只有一种排列方式合适。分子们安顿在六边形里，边对边——在所有方向上重复铺开。像这样有规律的重复图案叫做晶体。</p><p>六边的环叫做六边形。冰从头到尾都是六边形的——六这个数字就藏在这里。</p><p>现在来量一个。一个单环的直径大约是百万分之五毫米。拔一根你自己的头发：头发的宽度上大约可以排列180000个环。一块体面的雪晶大约有2毫米（0.08英寸）宽——也就是二十五根头发并排那么宽。</p><p>一个雪晶的宽度上横着多少个六边环。</p><p>所以你在袖子上数出来的那个形状有四百五十万个环那么宽。六边形解释了数字为什么是六。它们没有解释一个肉眼看不到的图案是怎么变得肉眼可见的。</p><p>雪晶从来都不是一滴水。它始于一颗飘浮在冰冻云层里的微小尘埃颗粒。然后它通过收集水蒸气而生长——空气中散乱飘浮的水分子，彼此太远还算不上湿。</p><p>水蒸气遍布大气层——你的气息里全是它。在冰冻的云里面它四处游荡直到碰到那颗冰的颗粒——于是附上去。一个分子，又一个，又一个。没有融化——也没有凝结。</p><p>"一片雪花就是一滴被冻住的雨。"</p><p>在落下的过程中被冻住的雨确实存在——它有一个专门的名字：冻雨。雨滴穿过一层冰冷的空气落下来时变成混浊的小冰珠——一条枝杈也没有。雪晶是以相反的顺序组装起来的——一个飘来的分子一个飘来的分子——而且它一生中从来没有一刻是液态的。冻住一滴水你得到一颗珠子。从蒸气里长出一片雪花你得到枝杈。</p><p>所以枝杈是在冰晶生长过程中直接从蒸气里长出来的。冰晶把它们长在哪里是下一个问题。</p><p>每一个落上去的分子都必须符合六边形的图案——所以那颗正在生长的微粒的轮廓只能沿着它环来。它成了一片瓦片：一块六条直边、六个角的平片。</p><p>每一条直边都是一个刻面——一个真正平坦的面。盐粒和糖粒也有刻面——这就是为什么它们都会闪光。</p><p>现在几何学做了一件很小但非常重要的事：在一片六边的瓦片里，角比平面离中心更远。</p><p>用一支铅笔来验证——因为大多数铅笔都是六边形的。沿着笔尖直看下去——六条棱比六个平面离中心的铅笔芯更远。在一个新的雪晶上那个差异只有几个分子——但结果证明这就够了。</p><p>所以冰晶一开始是一片六边形的板——它的角只是微微前倾——并没有什么东西说角该赢。</p><p>生长需要蒸气——而蒸气一旦冰晶开始吞食它就不再均匀散布了。</p><p>分子不是笔直地飞向冰——它们晃来晃去，跟空气分子碰撞——传播得很慢。那种缓慢传播有一个名字：扩散。</p><p>冰晶捕获的每一个分子都是从周围空气中拿走的一个。每一层刻面周围都会形成一层耗尽层——很薄、缺乏蒸气。新鲜的分子必须从那层里扩散过去——而扩散很慢。</p><p>一个角露在耗尽层外面——伸进了什么都没有被剥走的空气里。分子到达角的时间比到达刻面中间早——所以角长得更快。</p><p>这就是全部的诀窍——而且值得直说：冰晶的任何部分只要伸在外面就先得到补给。</p><p>一个自我供养的优势不会一直小下去。</p><p>跟着一个角。它长得稍微快了一点——所以伸得稍微更远——这就把它放进了更丰富的空气里——所以它长得更快了。出去得更快。越快越出去。短短几分钟六个角就被拉成六条枝杈——而它们出来的那片板就成了中间一个轴。</p><p>角伸出了耗尽层之外进入了还有蒸气的空气——所以角永远会赢。每一条枝杈都由同样的六边形环构成——所以每一条枝杈自己也有自己的角。沿枝杈上的每一处突起都是一颗新的角——在以完全相同的方式跑开。那些就是侧枝——这就是为什么它们总是以相同的角度离开枝杈。</p><p>从来没有人把六边形放大。角把它向外复制了一次又一次——在一场必胜的赛跑中。这就解释了六。它没有解释为什么一片雪花上的六条枝杈经常那么对称。</p><p>有两百七十年的时间了每个人都能画出六条枝杈——没人能把它种出来。</p><p>1665年英国科学家罗伯特·胡克在早期显微镜下观察雪和霜——画出了比任何人想象的都更精密的六角图形。此后的几百年里积累了很多图——但没有谁能有意地长出一片雪晶然后看着它发生。</p><p>中谷宇一郎——日本北海道大学的物理学家——决定试一试。他在1933年开始——那时你的曾祖父母还小——结果困难小得令人难堪。一个冰晶需要落脚的地方——他在冷冻室里挂的所有东西都结满了霜。羊毛、蚕丝、棉线、铁丝、甚至蛛丝。每一次都是霜。</p><p>有用的是一根兔毛——它上面均匀地分布着微小的凸起——而一个凸起刚好够一颗冰晶落脚。1936年3月12日——三年后——一颗冰晶在他看着的时候从兔毛尖端上长出来了。</p><p>然后他做到了摄影永远做不到的事：他改变天气——一次一个设置——记录哪种形状出现了。三千张照片之后他有了一个分类：一张天气对照形状的图。</p><p>那张图有一个奇怪的特点：温度上的小小变化就会让一种形状完全改变。</p><p>在零下15摄氏度（5华氏度）附近冰晶长得出所有人印象里的那种扁平六角星。把它升温到大约零下6摄氏度（21华氏度）——同样的水就长出针状和短柱状的晶体。增加湿度——也就是空气中携带多少蒸气——枝杈就会增多。降低湿度——你就得到没有枝杈的普通六边形板块。</p><p>加州理工学院的物理学家肯尼思·利布列希特在2021年出版了一本记录测量的书——仍然没法说清楚为什么交换这么干脆。</p><p>一颗落下的冰晶遇到所有这些东西——漂浮数十分钟——穿过永远不会重复的空气。它正在生长的形体每当空气改变就改变——这使一片雪晶成为它自己旅程的记录器。</p><p>现在把六条枝杈放回来。六条都属于同一颗冰晶——挤在一颗米大的空间里——而天气不会变化得那么精细。当冰晶落到更潮湿的空气里时——六条枝杈同时遇到潮气——而六条长出分支。匹配的六条枝杈叫对称：一种形状围绕中心均匀重复。</p><p>枝杈不是在互相抄袭——它们是在同一瞬间服从同样的指令。两颗冰晶从来不会走完全相同的路——所以它们也从来长出完全不同的形状。</p><p>霜就是雪花那个花招的表演——只是它贴在了表面上而不是在空中。冰箱空气中的蒸气落在冰冷的东西上——从附着的地方向外生长。</p><p>⚠ 刚拿出来的金属冰箱架会粘住潮湿的皮肤——用干布开盖子——在整理冰箱之前先问大人。</p><p>盖子应该会结满霜——凑近了看——很多都是带分支的。现在对比杯子里的冰：同样的水——同样的冰箱——同样的夜晚。杯子从液体里冻出来——是一块透明的冰疙瘩。盖子上从蒸气里长出来的——带着羽毛。</p><p>回到那件深色袖子和停在它上面的那个冰晶。</p><p>它有六条枝杈因为水结冰会形成六边形环——也因为一颗正在生长的冰晶在任何已经伸得最远的点上长得最快。六个角——六个优势——六个失控。每一条侧枝就是同一场比赛以更小的规模再发生一次。</p><p>它的六条枝杈之所以对称——因为它们是同一颗冰晶走过的同一条路——所以无论其中一条受到了什么形状——所有六条同时受到同样的塑造。然而检查真正的雪——大多数雪花是不对称的。整齐对称的六角星是罕见的——你看过的每一张雪花照片都是挑选过的。</p><p>这就是为什么没有人能给你两次相同的雪花。它的形状记录了一条不会再发生的坠落。一个看不见的六边形——向外复制四百五十万次——直到终于大得可以落在你的袖子上被数出来。</p><p>觉得有意思？带走吧。</p><p>打印复制分享本文 邮件 WhatsApp 复制链接 其他应用…… 邮件 Gmail Outlook 个人邮箱 工作或学校 Apple Mail 打开默认邮件应用 儿童科学`
    },
    hero: `images/why-snowflakes-have-six-sides/b40356ed70.webp`,
    images: [`images/why-snowflakes-have-six-sides/46aa63ceed.webp`, `images/why-snowflakes-have-six-sides/dba3ed5696.webp`, `images/why-snowflakes-have-six-sides/97c791a04f.webp`],
  },
  {
    id: `why-soap-gets-grease-off`,
    category: `chemistry`,
    date: `2026-08-06`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Soap Gets Grease Off?`,
      zh: `肥皂为什么能洗掉油渍？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `肥皂不融化油脂——它把油脂包裹在微小的肥皂球里，让本来进不了水的油脂悬浮到水里被冲走。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `水槽里有一块盘子上面有一层培根脂肪。放到热水水龙头下冲：水珠成珠状一滚而过油腻的部分却原封不动。洗洁精几滴——几秒钟之内盘子就发出了吱吱的干净声。什么也没燃烧油，什么也没融化它——那它到底去哪儿了？</p><p>肥皂不攻击油脂。它的每一个碎片都是由两半组成的——这两半想要的东西完全相反——而把这两半中的一半从水里救出来这件事本身，就是你盘子上的油脂被拖走的原因。</p><p>那个盘子上的每一种东西都是由分子构成的小群原子锁定在一种固定的排列中。水是一种，油脂是另一种。它们之间真正重要的差别是它们的外面能抓住什么。</p><p>一个水分子是歪斜的。它的两个氢端坐在氧的同一侧——让一头微带正电，另一头微带负电。所以每个水分子都被它的邻居所吸引。那些吸引力就是氢键——每秒钟形成和断裂几十亿次。</p><p>你可以不用任何设备就观察到后果。水在窗玻璃上聚成圆珠而不是摊平——好像上面绷了一层皮似的那种拉力就是表面张力——氢键把水面拉在一起。</p><p>油脂给不了水任何能抓住的东西。一个油脂分子是一条碳链——没有任何一头带正电或负电。水分子宁可抱在一起也不想为它们抓不住的东西腾出空间——所以它们把队形收紧把油挤开。</p><p>在你最近的屏幕上试一下。用一根手指按上去把它往光源的方向倾斜——就看得见你自己皮肤上油脂的指纹印。用干手指擦——油印就到处游动。它永远跑不掉。</p><p>所以水龙头洗不掉它跟力气没有任何关系：水完全被用来抓住了自己。洗盘子需要水愿意抓住的东西。</p><p>把洗洁精挤到手里——它看起来像一种顺滑的液体。瓶子上大概率写着“合成洗涤剂”——意思是工厂里造的而不是用油脂和草木灰熬出来的。不管哪种分子的形状都是一样的——而那个形状就是答案。</p><p>一端带电——比水的微歪斜强烈得多——水迫不及待地跟它结合。叫它“头”。</p><p>另一端是一条烃链：一条十六个或十八个碳原子组成的长链——不带任何电荷。水在它上面根本抓不住。化学家把这类东西叫做疏水——来自希腊语的“怕水”——这略微委屈了它：尾巴什么也不怕，只是水就是抓不住它。</p><p>想想看这个结果。一个水紧紧抓住的头，连在一条由跟油脂分子本身一样的烃链构成的尾巴上。一个分子，在两个地方都受欢迎。</p><p>这已经改变了水的行为。肥皂分子涌到水面、楔进水分子中间，打断了氢键。表面张力崩溃了——所以肥皂水停止了聚珠——平摊到锅的每一个角落和衣物的每一道布纹里。</p><p>所以肥皂松开了让水聚珠的抓力，并给了油脂水愿意抓住的东西。一个单独的分子仍然无法移动一层培根油脂。一切取决于有几十亿个分子时发生什么。</p><p>在水底下，那些尾巴有麻烦了。它们周围的每一个水分子都已经跟另一个结合了——没有一个会跟一条尾巴结合。尾巴被无处不去的东西推挤着挤到一起——就像人群围拢到一个空地方一样。</p><p>被向里推之后它们发现了它们唯一能抓住的东西：对方。同样的烃链彼此舒服地挨在一起——每一条尾巴都拖着自己的头。</p><p>形成的东西是一个极小的球。每一条尾巴朝里——藏在中间。每一个头朝外——朝水能跟它结合的方向。那个球叫微团。在某个肥皂浓度以下完全没有；超过它就自发放组装——万亿万亿地。</p><p>头 尾巴 油脂在里面 尾巴朝里，头朝外，油脂在中间。水永远只碰到它们头。它们非常小。一个球的直径大约四到六纳米——装着五十到一百个肥皂分子。一纳米小到七万个并排着跟你一根头发一样宽。</p><p>一根头发上一个肩膀挨一个肩膀的肥皂球。</p><p>所以肥皂水里全是小球——每一个都有一个完全由烃链构成的暗藏的中心。这个中心是水槽里最奇怪的地方：悬浮在水里面的一兜子油脂状虚无。盘子上有什么东西跟它完美匹配。</p><p>肥皂球的中间由跟油脂分子本身一样的烃链构成。对一个油脂分子来说它是四面八方最舒服的地方。所以油脂就进去了。</p><p>肥皂从来不主动去找。球不停地漂移——每有一条尾巴蹭上了油——它就停在那儿了。更多尾巴跟上来——油脂膜一点一点从瓷面剥落——碎成够小的液滴被包裹起来。</p><p>从外面看一个液滴。油脂在中间，尾巴围着它，朝向水一面是带电的头壳。水跟它们结合得跟结合其他水一样牢——所以就托起液滴把它带走了。一种携带它所拒绝的第二液体的液体叫乳液。你今天如果喝了奶你就喝了一种乳液。</p><p>“肥皂杀死你手上的细菌。”</p><p>普通肥皂不毒也不追杀什么。细菌离开你手的过程跟油脂基本一样：被包在球里——头朝外——冲进水槽。流感病毒的确会被同样的机制破坏。它由一层油脂膜包着——肥皂尾巴钻进去直到那层膜破裂。</p><p>任何水抓不住的东西都以同一种方式离开。那么怎么确定一个没人能看见的球确实存在呢？</p><p>肥皂至少有四十个世纪的历史——在那段时间的大部分里没人想知道它是怎么运转的。第一个测量了水的表面任何有用数据的人从来没踏进过实验室。</p><p>艾格尼斯·波克尔斯是德国人——她通过她哥哥的大学教科书学习物理——在家里照顾父母——因为德国大学不招收女性。她在厨房水槽里做实验。1891年——你的曾祖父母还是孩子的时候——她描述了一个带滑动金属条的浅锡槽。它扫干净的表面让她能精确测量水有多使劲地拉扯。干净的表面无论如何移动金属条都拉得一样。别的任何东西最轻微的痕迹就会改变测量结果。</p><p>她的结果能发表是因为英国物理学家瑞莱勋爵——也在追同一个问题——替她把信转给了《自然》杂志。发表在1891年——她的水槽到今天仍然是标准设备。</p><p>测量水面是一回事。猜到水面下漂着的东西更难——而且没有任何显微镜能显示肥皂球。1913年詹姆斯·麦克贝恩在一次英国化学家会议上提了一个奇怪的结果：肥皂溶液导电的数量比肥皂应有的数量少得多。他的解释是那些分子在聚集成团——散落的件件数量比以前任何数过的都少。</p><p>化学家不喜欢这个念头。在1925年又一次拿出证据时，麦克贝恩被主席斥退：“胡说八道，麦克贝恩。”这个想法又花了二十年才被公认。上面画的那个排列是吉尔伯特·哈特利在1936年提出的。</p><p>仪器最终解决了争论。这个效果在一个罐子里就能装下。</p><p>油和水不被搅动很快就会分离。计时——然后加肥皂重新计时。第二个数字就是整篇文章。</p><p>你需要两个带盖子的罐子、食用油、洗洁精和一个带秒钟的时钟。</p><p>⚠ 摇晃时要握紧盖子——征用食用油之前查问一下大人。</p><p>第一个罐子通常在不到一分钟之内就澄清了：大油滴碰撞、合并、上浮。第二个经常十分钟甚至好几个小时都保持浑浊——它的油滴不能合并——因为每一个都包着带同种电荷的头——同样电荷互相排斥——排斥力把它们彼此隔开。</p><p>罐子里没有东西溶解了油。把它举到窗户边看——浑浊是数百万看不见的液滴散射的光。你已经在别处见过这种云——你生命里的大多数日子。</p><p>看看洗完碗后往下漏的水。它是灰白色的浑浊——你大概从来没有想过为什么。干净的水也是透明的——肥皂水也一样——直到它干了活。</p><p>那种浑浊就是油脂。从每个盘子上下来的每一片油脂仍然在那里——被切成小到肉眼看不见的液滴——每一个都在自己肥皂球的中间。它们一起散射了光——所以盘子是干净的因为油脂到了水里——而水看起来那样是因为同一个原因。</p><p>这就回答了你的开头提的问题。只用水龙头冲油留下了是因为水分子紧紧抓着自己——抓不住油脂。肥皂不烧油、不溶解油、不破坏油。肥皂给了水一个抓手。</p><p>觉得有意思？带走吧。</p><p>打印复制分享本文 邮件 WhatsApp 复制链接 其他应用…… 邮件 Gmail Outlook 个人邮箱 工作或学校 Apple Mail 打开默认邮件应用 儿童科学`
    },
    hero: `images/why-soap-gets-grease-off/12f2ceac19.webp`,
    images: [`images/why-soap-gets-grease-off/56c6228b05.webp`, `images/why-soap-gets-grease-off/d635cb374d.webp`, `images/why-soap-gets-grease-off/1b5aad16bb.webp`],
  },
  {
    id: `why-spinning-makes-you-dizzy`,
    category: `physics`,
    date: `2026-08-06`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Spinning Makes You Dizzy?`,
      zh: `转圈为什么让人头晕？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `头晕不是你的眼睛出问题——是你耳朵里的小管里的液体在你停下以后还在继续转大约三十秒让你的脑袋以为你还在转。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `在草地上伸着手臂转十圈然后突然停下来站住。——草地接着滑、篱笆从眼前晃过、脚伸出去要接住一次根本不存在的跌倒。注意事情的顺序：你真正转的时候还算正常——一停就不对了。到底是什么东西还在动？</p><p>你脑袋里有六个小液体圈——液体需要一段时间才能察觉到任何事情已经变了。</p><p>每一只耳朵后面、被骨头埋着、就挨在管听力的器官旁边是三根弯弯的小管子——叫半规管。每根都是封闭的圈——直径大约六毫米。</p><p>三个圈像盒子角上的三个面一样互相垂直放着一个管点头、一个管摇头、一个管歪头。</p><p>每只耳朵的圈数乘上你有几只耳朵。</p><p>每个圈里充满了一种叫内淋巴液的液体。在每根管子的一个位置被一块果冻状的盖子堵住——叫壶腹帽——它可以像绕着一边转的摆动门一样嵌进管子里。</p><p>门下面是毛细胞——建造每一个活的东西的微型积木。每一根都从果冻里伸出细毛一根。</p><p>弯曲它们——他们就放电；不管他们就安静。整个仪器就是这样——而且它只测一件东西：果冻有没有被推。</p><p>你身体用的那个把戏——跟公交车开动时你手里的饮料洒出来是一个道理。液体不想开始动、一旦动了也不想停。这种不情愿就是惯性。</p><p>头往左转。骨管立刻跟着你的头转——因为它是你头的一部分。里面的内淋巴液慢了一步才动——相对于管子它就往右滑——推了果冻门。</p><p>毛细胞报告这次推、大脑把它解读为"往左转头"报告在千分之几秒之内返回来了。对一个正常的头动——这全都有了。</p><p>现在不要停——继续匀速地转。大概二十秒之间液体已经被迫加速到同样的速度。没有任何东西滑过任何东西、果冻门又荡回中间来。</p><p>那一刻你的耳朵报告你已经停了。你仍然在按照它的全速在转——而管转的仪器已经安静了下来——因为它只测变化。</p><p>现在落地。头立刻停——管也已经停了——但是里面的液——你转了二十秒、它还在继续转。</p><p>液体慢下来推门向后 液体继续转推门向前 启动：液体慢了一步往一个方向推；停下：液体继续走往另一个方向推——这被解读成向反方向转。流动的液体把果冻门往相反的推到——毛细胞就忠实地报告高速向反方向转。你的耳朵现在正在声明你正在以高速向后转。</p><p>你的 eyes 完全不同意。它们能看到篱笆、草地和房子——全都满意地停着—— 报告出来。</p><p>大脑必须选择一个去相信—— 它偏向你的耳朵。 身体来平衡不存在起来的转动——歪了。它还反复荡你的眼睛——他们相信世界上在横扫。</p><p>那眼动叫眼球震颤：一等单方向的慢摆动一根快的闪回来——每秒钟来几次。 完全是自主的——持续三十秒——朋友可以看着它发生。</p><p>“你感到头晕只有在房间有旋转的时候。”</p><p>试试。转——停——马上闭上眼睛。 世界还在转、你还在歪、而且大多数人觉得更糟而不是更好。</p><p>那个假的旋转根本不来自你的眼睛。 它来自你的头骨内滑行的液体——它持续大约三十秒不管你的眼皮做什么。 睁开眼睛至少给你的大脑另一份反馈方便去比较。 舞蹈演员利用这一点：头部猛转到一个点对打转多的圈—— 液体速度就减不动。</p><p>还有一个小把戏把小毛病搞得更糟——每一个小孩都会偶然发现的。 歪起头转倒不同的圈被卷进去——两组半规管同时报告矛盾的旋转。那是末端摔倒在草地上的版本。</p><p>老老实实的圈坐在解剖学课本里几个世纪中——没有人肯定它们为什么不干活。因为他们联在听觉器官上—— 合理的猜测它们是听觉的一部分。</p><p>1824年——大概七代人之前—— Paris 的皮埃尔·弗洛朗把鸽子单独的圈切开了来观察后果。 那只鸟开始重复地移动头—— 在他切的圈所处的平面里。</p><p>很难想象还有比这个更明确的路标——但是他看错了。 他断定他损伤的是控制运动的那个部位一个感觉器官 而不是测量哪个。</p><p>五于年后——1874年——维也纳的约瑟夫·贝尔埃把设备重复更小心地做了——得到了答案：圈感觉转动——而且是通过里头的液体滞后这一点来做的。另外两个科学家几乎同时在几个月之内得到了几乎同样的观点。</p><p>证明来自罗伯特·巴雷尼他在1906年展示了向某人耳朵里注入热水或者冷水就会让他们剧烈头晕。 温差让内淋巴液自己流动——像旋转那样——在完全不动的病人身上。</p><p>医院今天还在用这个测试——而且赢得了1914年诺贝尔奖。消息传来时他正在做战俘监禁着。</p><p>你正在测量一个自己感觉不到的东西——你脑袋里的液体用多长时间停下来。 你的眼睛帮你汇报给它。</p><p>⚠ 要坐在椅子里——椅子不能翻倒——在毯子上——有大人在旁边——伸手够不着任何硬东西。 如果任何人有点恶心马上停下。</p><p>大多数人发出二十到四十秒之间某个人头一个人发出的数字一会看会很稳。这就是直接的测量 液体逐步把自己的运动交出来的经历——在一个直径仅仅六毫米的管子内。</p><p>闭着眼睛跑是解决争论的一招。它对晕眩的感觉没有任何影响——因为这种感觉从来就没来自你的眼睛。</p><p>这里最奇怪的事实就是藏在文章正中间的。匀速旋转什么也感觉不到。 你的半规管只能检测旋转的变化所以一个完美稳定的转在不到二十秒里就对他们变得隐形了。</p><p>飞行员已经为此付出了生命。 云中飞行外面什么也看不见——一个慢的稳定的转感觉就好像平着往前又往平着飞回来——往后转。 所以飞行员受训练相信自己的仪器而不是自己的头。</p><p>所以头晕是一种故障。 那就是一个测量变化——报告一个真正发生的变化一个变化真正发生了——它要停下来——而且没有办法告诉大脑变化已经过去了。</p><p>觉得有意思？带走吧。</p><p>打印复制分享本文 邮件 WhatsApp 复制链接 其他应用…… 邮件 Gmail Outlook 个人邮箱 工作或学校 Apple Mail 打开默认邮件应用 儿童科学`
    },
    hero: `images/why-spinning-makes-you-dizzy/262e54108b.webp`,
    images: [`images/why-spinning-makes-you-dizzy/61d6ec4980.webp`, `images/why-spinning-makes-you-dizzy/56ad80d199.webp`, `images/why-spinning-makes-you-dizzy/302479174c.webp`],
  },
  {
    id: `why-the-back-of-the-fridge-is-warm`,
    category: `history`,
    date: `2026-08-06`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why the Back of the Fridge is Warm?`,
      zh: `冰箱背面为什么是热的？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `冰箱不制造冷——它只是把冰箱里面的热搬出后面来。后边的暖金属管就是放出那些热的地方。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `把一只手摸到冰箱的后边——或者往下一点它的两侧。那边金属是温的——不是很温——十分钟后一杯茶那种温。这机器在屋子里有一项工作——工作是冷。所以温是在什么东西的世界上最冷炉子的外面的外面？</p><p>冰箱子里制不出冷。里面没有冷、没有原料、没有产冷的零件。这台机器实际上就是把热从你的牛奶里搬走放到屋子里去。后边的暖金属就是放热的地方。</p><p>热是真实的。它是能量每一样东西里面微小震动——振动越快物品越烫。</p><p>冷是我们手里的那个字——用的比较少那一样东西而已。没有冷的箱子可以往里装。</p><p>所以冰箱只有一种选择：取走牛奶的热放到一个地方去。那一个地方就是你的厨房。</p><p>但注意到热朝哪里走。它自己跑下坡——留凉快的走、绝相反。一杯茶对着一屋子冷下来。一屋子不对着一杯茶冷下来的。</p><p>你的牛奶就已经比厨房冷——就算如此机器还必须不停冷把它取走上坡。</p><p>所以冰箱不在做冷——搬运热上坡从一个冷盒子到一个暖屋子里。搬运这东西上去需要一种液体有一种奇怪习性。</p><p>习性就是沸腾。</p><p>密封在这管子里的是种叫做制冷剂的东西——因为沸点实在低的可怜被选上的那些东西。最近做的机器通常是丁烷——一种在跟打火机里面同一种原料有关系的东西。</p><p>水在一百度沸腾。丁烷在零下十一点七度沸腾——比水结冰还低了十一三度。</p><p>一条管子在冷藏室的隔热墙内穿过——整天安静的沸腾。</p><p>沸腾就是全部的门道——因为沸腾吸收热。手心手背上湿一块吹过去那块就变得比你吹它的凉的还冷。水从你的皮肤上蒸发时候带着热走的。</p><p>所以在冰箱里面一种液体就会在还能让水的温度沸腾——需要的热从最近的热东西来。你沸腾到底有多贪婪这就是下一个问题。</p><p>沸腾贪心是因为液体一项事实。</p><p>每一种东西都由分子构成——小小的一组原子——任何学校显微镜也看不见。在液体里它们彼此接触拉在一起。那就是一个小水塘为什么总是水塘的原因。</p><p>为沸腾一个分子必须从那边逃逸逃脱那一点力变成气。逃逸要花钱——唯一能用的什么花气就是近处来的热。</p><p>炉子上看着锅里的水面。水一旦沸腾——温度就停止攀升：就停在一百度直至锅底烧干。</p><p>热气还在往涌进——它去拆分子去做更震动更快——永远不登记在下。热隐形就是这样叫潜热——来自拉丁文的隐蔽。</p><p>那个量是吓人：把一克的水从冰冷到沸腾只需要四百十八焦耳；在蒸发那一批来的水又花二千二百五十七焦耳额外.</p><p>沸腾吃进去了比融化它做过的回暖的五倍半的热。</p><p>所以沸腾液体吸收热不会更烫。出来的那热从牛奶那取走排出去的那东西冷气——还比你的厨房更低——它的热没什么去的地方。</p><p>气必须先抽上去不可。</p><p>箱子底下坐着压缩机：一个电气泵把气挤进更小的地方。</p><p>压气加热——你已经感觉到了。打自行车打的又快又狠——摸摸筒就会发暖。</p><p>压缩机压的要紧得多。气冒出来比再热的水更烫终归比周围厨房更烫.</p><p>从那到一个长管圈的管子一路黑往后——现在下坡往外：从那根管子往房间散热。</p><p>管圈就是冷凝器——就是你手发觉得那跟暖金属。放下热气就缩回液体来——正名答应。</p><p>所以压缩机的正式工作就是抽气上厨房温度之上——所以它的热可以下坡逃出去。牛奶的热已经到厨房的空气来了。出去的管热压紧液没办法冷。</p><p>液体必须再次冷。</p><p>分管这件事是机器里最没有用最不起眼的东西——细细的铜管。中间的孔之间没有比一颗毫米里的——一米二宽5号自动铅笔芯.</p><p>压力是一种东西到底从那边被挤压。管子的不远处就是高压——压缩机最近造成的那一边。远处压缩那边正在抽气就是低压。</p><p>压力也决定液体什么时候沸腾。挤压越紧烧时候要的热度就放减压下去就低一些的沸一些。</p><p>所以液态一步一步走过去膨胀去了低压那一边。里面冰箱的压力降落到比厨房大气压还低度的。异丁烷在那底下下就到零下二十五度的情况——比零下一十八度的一个冷冻库要足够冷了。</p><p>冷管道 液体沸腾在这台压缩机夹紧气的那热管热往在这细管夹下来 热跑出房 冷管道管道在冰箱里面。别的都到在厨房里面。机器里最细的管道让冷成为冷——同样冰箱里六十克异丁烷——鸡蛋这么重。圈闭了。</p><p>那个圈让一个观念打破散。</p><p>“热天把冰箱门开着会把房子里冷下来。”</p><p>冷气的确跑出来——站着一分钟感觉好极了。但箱子永远到不了设定的温度——压缩机一直转。把那个拖出去的每一份热全排到了后面黑色的管子里去。让一直在下午放着——房间比原先变得更加暖。</p><p>同是这样门开着的事还在发生就是更慢。电动机转入压缩机嗡嗡就停时——最后就是热。管给你散出的所有东西你的食物失去的额外所有的马达消耗的。</p><p>那些额外就是推热上坡的价格。能够开动一台机器要花一段出人意料的长的时间——因为科学本身早就选好了铜管。</p><p>1756年——爱丁堡大学化学教授威廉·卡伦站在一个碗里一块玻璃罐里把空气抽了出来。醚蒸发容易——在几乎没压力的上面醚在室温度下沸腾——吸收快得多的热把碗外边的冰结冰了。卡伦做了制冷——没有人想要。</p><p>1851佛罗里达州阿帕拉钦柯约翰·戈利医生看病人看黄热病死掉了.他相信坏空气沼气的传到流行病——认为冷却一个病房就有用。是蚊子。用船来的冰佛州的夏天每个夏天都逃散了——他就造了一台机器生产自己的冰。那一年他拿到了专利号8080。</p><p>错的因由——机器跑的报纸嘲笑他出资人走了——四年后就什么都没去世。</p><p>厨房又等了一段命——无聊的事情：漏。家里用的冰箱在20年代用的是有毒的气体所以大多数人家保持了一个冰箱盒和一份冰的配送。1927年通用电气的工程师克里斯蒂安·施延施特鲁卜——马达泵气密封在一只焊好的钢铁里一点不漏东西出来。差不多是那一段时间后你的曾祖父母才是最年轻的孩子。</p><p>想法两个世纪沉旧了——关在了一个厨房里面——被漏管道给堵住了。卡伦在那罐子里看到的东西今晚正在你的冰箱里奏效——一分钟后就可以在桌子上显本事。</p><p>冰箱用一种沸腾液体冻食物。你可以用一种蒸发液体把温度计弄冷。</p><p>⚠ 风油精容易着火而且擦在破口里疼得很。把它离开炉子有大人陪着你。</p><p>水应该拉到比房里更低几度的读数更进一步如果空气干燥风油精拉得更进一步因为分子逃跑更容易。</p><p>那就是蒸发——把一个温度计坐在一间没有机器在附近的暖房间里冷却蒸发。</p><p>回头在暖金属上按着手。</p><p>你一路查着追着的东西全都那完结。牛奶的热走入了沸腾液——来到了气——叫压缩机带上了厨房温度之上。你手下头正在是你的晚餐冷却。</p><p>一部机器把热从一个冷地方搬到一个暖地方叫做热交换器。头一次方面——沸腾管放在花园里面、暖管放进屋子里——就能供一间屋子暖。有些房子就正好是由一部反向运作的冰箱暖着屋子。</p><p>厨房里面最冷的那一样东西真的唯一在没人按的时候仍暖暖的一件——因为什么里面都没有制造了一丁点冷——它一整天把热往上推上坡。</p><p>觉得有意思？带走吧。</p><p>打印复制分享本文 邮件 WhatsApp 复制链接 其他应用…… 邮件 Gmail Outlook 个人邮箱 工作或学校 Apple Mail 打开默认邮件应用 儿童科学`
    },
    hero: `images/why-the-back-of-the-fridge-is-warm/379762f6bf.webp`,
    images: [`images/why-the-back-of-the-fridge-is-warm/914e7ee7aa.webp`, `images/why-the-back-of-the-fridge-is-warm/b5bc18ce37.webp`, `images/why-the-back-of-the-fridge-is-warm/231746ad08.webp`],
  },
  {
    id: `why-the-earliest-sunset-is-not-the-shortest-day`,
    category: `physics`,
    date: `2026-08-06`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why the Earliest Sunset is not the Shortest Day?`,
      zh: `最早的天黑为什么不是在最短的白天？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `地球绕日的椭圆轨道和倾斜的地轴使得天文正午每天漂移约30秒——在冬至前后白天已经几乎不再缩短的时候漂移仍在继续于是最早的日落来了十二月初最晚的日出却到了一月中旬而不是冬至当天。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `没有人不知道哪一天最短而且所有人都以为那就是太阳落山最早的那天。查一下你所在城市的时间表却不是这样。十二月初太阳落山的时间已经开始延后了但白天仍在变短——而最晚的日出到了一月中旬才到来。理应同时发生的三件事分散在了一个月里。</p><p>一天的长度不固定。太阳每天都会快几秒或者慢几秒——在冬至前后这个漂移超过了正在缩短的白天。</p><p>把它写成一个和谜题就几乎自己解出来了。太阳落山的时刻是正午加上半天白昼的一半。</p><p>半天的白天是正午：太阳升到最高的那个瞬间——刚好在日出和日落正中间。它跟十二点不是一回事——正是这个差别才是整篇文章要说的东西。</p><p>白昼的另一半就是白天从日出到日落的那段时间——它做着它该做的那件事。经过秋天慢慢缩小到冬至那天——最短的一天——之后又重新变大。</p><p>如果正午不移动落就会和白天同步——最早落在冬至。正午没停在原处。</p><p>我们的钟表假设每一天都是二十四小时。测量从一个正午到下一个正午——根本不是这么回事。有的日子长了有的短了——那些误差经年累月都在积累。</p><p>两件事造成了这个现象而且它们互不相关。第一件地球的轨道——它绕太阳的圆——不是完全圆的而是有点扁的。</p><p>我们在一月初离太阳最近——大约一亿四千七百万公里——在七月最远——大约一亿五千二百万公里。行星越近跑得越快——所以地球在十二月急忙忙的而在六月份慢悠悠的。</p><p>第二个原因是地球自轴的倾斜。因为我们这颗行星歪着——太阳在天空中绕周年的轨迹是斜的而不是和赤道平行的。斜角的行程转换成东西方向上的进度是不均匀的。</p><p>把两者加在一起就得到了时差——太阳跑在时钟前面或后面的累积数值。一年之中它在约十六分钟超前和十四分钟滞后之间来回摆动。</p><p>现在把这两部分加在一起在冬至时候——答案自然就出来了。</p><p>大约十二月刚开始的时候每天正午差不多晚三十秒到了冬至一直持续到一月。</p><p>正午渐渐延后——大约半分钟一天持续两周。</p><p>与此同时白天也在缩短——但它越靠近冬至缩得越慢。极小值的意思就是在底部的时候每一天的变化都快趋于零了。</p><p>所以十二月初的时候你有了每天稳定延后的三十秒正在对抗已经几乎降到零的缩短。漂移赢了在白天还在变短的时候日落就开始变晚了。</p><p>同样的论证反过来就解释了另一端。日出等于正午减去半天的白昼——所以漂移也把日出推得更晚。所以最晚的日出就到了冬至两周以后。</p><p>白昼长度正午向后漂移日落时间冬至白昼在冬至那天最低点下来。正午太阳按时向后滑加在一起那么日落线就在冬至前就开始上拐了。最短那天仍然是最短的那天——等等——这是真的吗？那天最短有最早的最晚的日出。</p><p>只有这个主张还在——冬至确实是一年里白天最短的一天——那点从没有疑问。</p><p>另外两件落在了别的地方——你随便什么天气应用两分钟就能验证。在北半球最早的落大概发生在冬至前两周最晚的日出则在两周以后。这些日期之间的间隔随着往北走越短。在赤道以南一切换到了六月——同样的把戏也在那里发生。</p><p>在不同的地方落入多远取决于你住在哪——这说明解释对靠近赤道白天每周变化极小——漂移主导一切——间隔很大。越北白天的变化越剧烈所以它压倒了三者的日期几乎重叠。</p><p>绝大部分历史上日晷不是时间的近似。它就是时间——欧洲每一台机械钟都被调来匹配一只日晷。</p><p>那种安排幸存下来了因为早年的钟很糟糕——一天能差十五分钟。然后1656年——大约你十代前——克里斯蒂安·惠更斯建了一座由摇摆的钟摆控制的钟。一夜间提高了六十倍精度。</p><p>现在问题出来了。一个好的摆钟和好的日晷不一致——那种不一致不是全随机的。它整年都在缩缩胀胀然后在每年同一天回到了同一个数值。</p><p>解释那时候已经存在了。约翰尼斯·开普勒在1609年证明了行星沿扁长轨道运行并且靠近太阳时会加速——这就解释了一半——地轴的倾斜产生了另一半。</p><p>惠更斯在1665年发表了第一张修正表。1672年英国天文学家约翰·弗拉姆斯蒂德发表了更好的一份——一直用到现在。从那时候起日晷在读数之前必须先修正才能成为时间。</p><p>之后几乎每一只日晷都带上了一张小雕版或者一个8字形曲线来提供那条改正。那个曲线叫做像极了——太阳在日中时一年里每一天的所在。</p><p>你去找最早的落最短那天和最晚升起来——然后发现三个是不同的日期。</p><p>⚠ 室内没有危险。如果你出去看日落——带着大人不要在路上——千万不要直视太阳。</p><p>大多数人都对自己的表格感到惊讶因为这些数字很容易核对——但完全不符合大家每年十二月都在重复的东西。</p><p>不同城镇之间的对比是值得好好做的。同一个日期——同一个太阳同一个轨道——产生很不一样的时间间隔——原因完全跟它们的白昼变化的快慢有关。</p><p>这些之下还有一个没人想过的小小决定。我们选择让每一天都完全相等因为一个走法不均匀的钟对火车、会议和烤箱没有任何用处。</p><p>太阳保留了原始机制——一天就是从一个正午走到下一个正午所需要的时间——那真的在变。我们的整齐版本和太阳的不整齐版本一年到头分离又回归。</p><p>所以最早的落不是日历的错冬至也没有偏移。正是那一年之中你能抓到两个不同的定义——悄悄地相差了七分钟。</p><p>觉得有意思？带走吧。</p><p>打印复制分享本文邮件WhatsApp复制链接其他应用…邮件GmailOutlook个人邮箱工作或学校Apple Mail打开默认邮件应用儿童科学`
    },
    hero: `images/why-the-earliest-sunset-is-not-the-shortest-day/648460bb6d.webp`,
    images: [`images/why-the-earliest-sunset-is-not-the-shortest-day/5961cb62ab.webp`, `images/why-the-earliest-sunset-is-not-the-shortest-day/53ee1d0df3.webp`, `images/why-the-earliest-sunset-is-not-the-shortest-day/900320e9ec.webp`],
  },
  {
    id: `why-the-moon-looks-bigger-near-the-horizon`,
    category: `physics`,
    date: `2026-08-06`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why the Moon Looks Bigger Near the Horizon?`,
      zh: `月亮为什么在地平线上看起来更大？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `月亮在地平线上并没有变大——你的大脑把低处的天空判断为更远于是同样大小的月亮就被解读为巨大。这是一个纯粹的视觉幻觉。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `一轮满月在屋顶后升起的时候看起来干巴巴不可言状。它是橙色的它是巨大的街上每一个人都站住了看着它。三个小时后同一轮月亮挂在高空变成了普通的一张碟子。用同一架相机拍两次——两张测量出来的圆碟一摸一样。那么什么东西膨胀了膨胀在哪？</p><p>关于月亮的某些东西也没变空气本身也没变什么。膨胀产生在你眼球和你的意见之间的什么地方。</p><p>你的眼睛量不出任何东西有多大。它只记录了那东西在你的视野里占了多少——那个角度是仰视在面前的一片以角度来量的。</p><p>角度用度来算——从前面正上方之间叠了九十度。月亮占了大概半度假半度比任何人猜得的都在小。</p><p>伸出手看你剩下的小指尖——它安然地盖住了月亮——在每一个夜晚的每一个小时在天空的每一个位置。手臂伸直月亮大约六毫米宽。</p><p>那半度几乎没有变化。月亮大约三十八万四千公里远——升起和落山没有让它更近。如果有什么的话地平线上的月亮反而更远——因为当它低的时候你站在地球的侧面而不是顶上。</p><p>多出来的距离是一个地球半径——以公里计——所以地平线上的月亮反而小了一点点。</p><p>所以到达你眼睛的圆碟在两个位置上不仅相似。它在地平线上的时候其实稍微小了一点——跟你看到的正好相反。</p><p>没有人用角度体验世界——那是有意的工作。你的视觉系统把角度拿过来结合它自己对物体有多远的估计——然后报出一个大小。</p><p>在朋友身上试试。让他们走二十步远然后仔细看。他们占的角度减半了再减半——但你没看到一个人在缩小——你看到的是同一个人更远了。</p><p>那个修正叫做大小恒常性——它不停地运行——不经你允许也不经你注意。那就是为什么一间摆满家具的房间看起来还像个房间。</p><p>注意它所依赖的机械。把角度转换成大小你的大脑需要一个距离——而月亮的距离是你生命里没有任何东西帮你判断过的。</p><p>让人往上指——天顶——头顶正上方的那一点——然后指地平线——问哪个更远。几乎所有人都说地平线更远。天空读起来像一个扁平的盖子而不是一个真正的穹顶。</p><p>你判断远判断近你相信的天空在头顶上扁平在边缘处拉远同样的半边天空两次。在地平线处视觉系统判断它远；在头顶判断它近。原因是中间有什么。朝地平线看你的目光越过花园、街道、屋顶、山丘——每一样都告诉你你走了多远。那个距离就是由那一串东西建立起来的。</p><p>往正上方看——中间什么都没有。没有链条没有证据——视觉系统就选了一个令人失望的近。</p><p>现在把一个月亮放进每一个位置。两个都送来半度。地平线上的那个被归档为远——一个远的物体占了半度一定巨大。天顶的月亮被归档为近——同样的半度变成了一个普通的东西。</p><p>“大气层在月亮低的时候把它放大了。”</p><p>空气确实弯折光线。那种弯折叫做折射——在地平线附近你穿过了更厚的大气层——所以效果是真实的也是可以测量的。</p><p>它只是做了相反的事。折射把月亮底边抬得比顶边多——所以低处的月亮被压成了一个椭圆——比宽更扁。看任何一张月亮贴在地平线上的照片你都能看见。空气让月亮稍微小了一点也矮了一点——然后你的大脑还是推翻了证据。</p><p>颜色倒是大气的那部分倒是诚实的。低处你穿过一大片空气——它把蓝光从光束里散射走了——留下了橙色——跟落日是红的同一个原因。大的月亮是幻觉。橙色的月亮不是。</p><p>这是科学里最古老的争论之一——而且第一个著名的答案是错的。公元二世纪托勒密在亚历山大工作——他把地平线附近潮湿的空气怪罪为放大月亮的元凶。</p><p>他后来换了一本光学书——判断距离才是真正的原因。几乎没有人注意到。水汽的解释更简单——它存活了好几个世纪。</p><p>然后十一世纪开罗的一个学者基本搞对了。大约1030年伊本·海赛姆争辩说月亮看起来更大是因为地面朝地平线延伸过去让那里的天空显得更远——而头顶上空空的天空显得更近。他的解释跟今天研究者提出的惊人地接近。</p><p>又过了九个世纪才验证了它。1962年劳埃德·考夫曼和一位同事造了人工月亮用镜子移动它们——这样他们就能把同一个圆碟在有风景可见和隐藏的情况下给人们看。把风景藏起来——幻觉就大幅缩小了。</p><p>争论还没有结束——这是诚实的那部分。幻觉在飞行员完全漆黑的天空里也会出现——那里没有风景可以看——所以距离线索不可能是全部的故事。你的眼睛瞄准哪里也有关系——没有人结案。</p><p>两个测量和一个傻姿势。选一个月亮早升的晴朗晚上——查一个月历——这样你能抓到它低的时候。</p><p>⚠ 天黑后跟大人出去——留在你认识的地方——带一个手电筒。永远不要把双筒望远镜或望远镜对准太阳。</p><p>豌豆两次都盖住了月亮。照片上两个圆碟宽到一两像素以内——每个看你做的人都会坚持说你作弊了。</p><p>倒立过来是最奇怪的部分——它对几乎每一个人都有用。歪头破坏了你的视觉系统读风景的方式——所以把月亮膨胀起来的那个距离估计就根本做不出来了。</p><p>这里真正奇怪的东西是你现在精确知道发生了什么——你用一根蔬菜测量了它——而下一次巨大的月亮看起来跟以前一样巨大。</p><p>理解永远拆不掉它——因为做那件事的机械坐在你读文章那部分的远远之下。你的视觉系统不是在提供一个意见让你重新考虑。它是在交给你一张已经完成的画。</p><p>所以屋顶上的月亮是真实的——在唯一重要的意义上：它是你真正看到的。它只是不在那边。在你的眼睛和你之间最后几步里——半边天空被附上了一个距离——而那个距离是一个猜测。</p><p>觉得有意思？带走吧。</p><p>打印复制分享本文邮件WhatsApp复制链接其他应用…邮件GmailOutlook个人邮箱工作或学校Apple Mail打开默认邮件应用儿童科学`
    },
    hero: `images/why-the-moon-looks-bigger-near-the-horizon/8420c56200.webp`,
    images: [`images/why-the-moon-looks-bigger-near-the-horizon/7cab862ed4.webp`, `images/why-the-moon-looks-bigger-near-the-horizon/423bf20aca.webp`, `images/why-the-moon-looks-bigger-near-the-horizon/973f1572f7.webp`],
  },
  {
    id: `why-the-sky-is-blue-and-sunsets-red`,
    category: `physics`,
    date: `2026-08-06`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why the Sky is Blue and Sunsets Red?`,
      zh: `天为什么是蓝的，落日却是红的？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `太阳光里短波的蓝色光比红色光更容易被空气分子向四面八方弹射。正午头顶上的天空被蓝色铺满——傍晚阳光斜穿几十倍的空气短波几乎都被刷掉了只剩下橙色红色穿了整个天空。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `午饭时出门往上边蔚蓝沙漠城市海洋都一样。回来睡觉同样的天空已变成橙红色悬在地平线上。同样太阳、同样空气——中间换了什么？</p><p>换的距离。蓝色和红色都是同一个故事的两个头整个差别就在光到你的眼睛之前穿越了多少空气。</p><p>太阳光看起来是一件东西。里面的每一种颜色都是一道波浪——区分颜色的是它的波长——一个浪头到下一个浪头的距离。红波是你眼睛看得最长的最紫色是最短的。</p><p>紫色波长约四百纳米——一纳米一毫米的百万分之一。几乎塞两百紫色波一行宽度够一根头发。红的波长约七百——你看得见的最长颜色差一点点不到最短颜色的两倍。</p><p>这点小不一样办完了这篇文章全部的活——一旦太阳光遇见东西上。</p><p>遇见就是空气。大气层上面是透明的——所以晴的天空看上去什么都没有。那边其实满满地挤着氮分子和氧气分子——最常见的两种气体。分子是原子结合的小群——比光波小得多。一千并排放进一紫色波里还有很多空。</p><p>每个分子都带着电子——原子外面小小快速跑的斑点——一道来回的光波推拉那些电子——它们之间一致摇动。</p><p>一个摇曳的电子辐射：它自己发光。所以分子发出摇晃它的波的浅浅一份——同时向每一个方向——像一根浇水的散射器。这叫散射：光从一个方向来从所有方向走了。</p><p>太阳光的一个薄片被拾起甩到旁边——再又——一路到底。</p><p>波浪短的浪挤得更紧密——所以每秒钟把电子摇更多的次数。快的摇就是重的摇——重的摇扔出更亮的复本。</p><p>效果竖着升高。把红色波长比紫色波长长长的那个数字写下来四次乘起来。</p><p>波长以纳米为单位紫色扔向旁边的力量约是红色的九倍。</p><p>大约十比一。太阳光穿越大气层一路在任何方向丢开短的波——长的继续往前走。现在考虑远离太阳的天空小片。没有太阳光从那片瞄准你。回到这片的光里的每一份都不是冲这里来的——那片是蓝色就是因为蓝色是甩出来的大多数。</p><p>同样的效果用更短的距离也可以看到。从窗户看到能看得到的最远的山——再看近处的什么东西。远的苍白更蓝：铺上好几里的空气给他们加了一层薄薄的蓝色。但是蓝色不是存在最短的波。</p><p>散射会直接预言——天空是紫色的。两个事实纠正了这些——而且是随便哪一个独自给了错答案。</p><p>第一个跟太阳有关。太阳光不是每个颜色平摊一份它烧得最亮在绿色蓝色那边_tail 到紫色那边走光。从开始的光线里紫色就没有多少。</p><p>第二个跟你有关。你的眼睛后面排列得很密三种锥细胞——把进来的光整理颜色的细胞一种对蓝那种光反应最好。就连那种对紫色也只有微弱感觉——另两种根本没有用。</p><p>你检查一个充满蓝色紫色天空的时候能看到蓝色的探测器和几乎检查不到的紫色的探测器蓝色赢了两次：更多到并且更多登记。</p><p>每一片蓝色都是沿途在空气本身制造的。所以你看见的东西要看一只耳朵有多少空气堆在你头上你上山慷慨的每片空气不在上面变到下面——头顶上的天空加深了。</p><p>“天空是蓝色是因为把海反射回来了。”</p><p>水听起来反省——所以主意听起来合理。它经不住画一张地图：天空同样蓝在内布撒哈拉沙漠西伯利亚正中央——没有一个有地方抢海。它往上走也经不住爬山。绕轨道的宇航员整个海洋在他们下面——抬眼看一片黑的天空一个耀眼的白太阳——因为没有空气残留来甩了。反光往前走反的方向：深深的清水看起来蓝色是因为它把蓝色天空反出来。</p><p>这解决白天——但没能解决晚上。轮到搞清楚下一个了一百一十一年——而且第一位试着解决的人搞错了。</p><p>那是一七八八年——沿着你的家链往回数八个祖父。一位瑞士博物学家贺拉斯—贝内迪克特· де·索绪尔决定天空的蓝色是一种东西应该被测量——而不是被欣赏。</p><p>他造了个蓝量计：一张卡片外边把染成色的纸条白到接近到黑色匀一圈。你把它举起——找到跟天空一样的那圈条子——写下号码。这是第一架为了测量某种颜色造出来的仪器。</p><p>然后那次测量就来了。1788年的一天——三个观测员同时做测量。索绪尔站在山口的顶端三千五百米高。他的儿子在沙莫尼谷就读。他的朋友让·瑟内比耶日内瓦三百七高读数。</p><p>越高越蓝。索绪尔有事实和解释——他怪天上的一切由他以为的更纯的颜色那东西叫做湿度。</p><p>八十年之后——一八六九年——伦敦一个地下实验室约翰·廷德尔让一种白光顺着一支玻璃管的长度照进去慢慢地用细雾把它充满。朝旁边看管子在发光蓝色。朝前面看沿着长度同一个灯突出了红色。</p><p>他在管子里建造了一个真正的天空——两边都给全了。廷德尔下了明摆着的结论：气里漂浮的东西——灰尘或细水珠——必须就是反弹的责任者。</p><p>1871年英国物理学家罗素勋爵算出了数学发现了规则：短短长弹远难长波弹。他也假定漂浮的粒子是管的力。</p><p>又过了二十三年才换了一个主意——因为太明显。造一点漂浮不着一丝东西的空气不可能实现——所以没有实验可以搬清尘土的罪责。1899年罗素用算术直接攻击他算出普通的空气分子的应独自散弹的光是多少——这个真正天空的亮度匹配上了。粒子从来没有被需要过——大气层就独自完成的。</p><p>这剩下傍晚和角度。大气层是皮而不是深池子。绝大全部在十公里内地面很多人走的量以上没有早饭。上面的空气就是跑掉了。</p><p>午时阳光直下来最高——按最短的路线穿了那皮。傍晚太阳贴在地平线上——光几乎横着来了。横着过薄皮是一个巨型的距离——傍晚太阳到你穿过的空气大约是中午的三十八倍。</p><p>那是三十八倍的被甩开的机会。短短波被完全捡开了——变成了别人家天空里的小东西。活着穿到你的眼睛的是最难甩开的东西。长波。橙色和红色。</p><p>牛奶带着微细的脂肪液滴——分子对光空气——散反好多。搅进几滴你做一瓶天空——拿在手上。廷德尔用玻璃管——喝水的杯子就够了。</p><p>⚠ 水牛奶都是安全的——但是一个亮手电筒绝不是什么对着人面孔照的东西——包括自己镜子里的。</p><p>从旁边看:水变成淡淡的蓝灰色——头几滴之后就更深了下去。对着光看对着光走过来光走的路是相反的白然后奶黄然后黄色到十滴之后变成一个暗橙。旁边看和上面看同时在一个杯子里是中午和傍晚。</p><p>从午饭到睡觉之间就是没有换别的——只是路程变了。</p><p>中午看着的是穿过了最薄的同样皮肤的光——太阳附近的身边天空发光蓝色——那片甩出去的。傍晚经过整个同一条路线顺着很长的同样的皮——短短的光波都交给了一千英里以外的某处天空。你一千英里以东正站在蓝色的下午里头——灯光里有几分之一的紫罗兰——你从来没有收到过。</p><p>你一天的结尾那个红色的太阳不是不同的光。它是一个蓝色光的残渣。</p><p>觉得有意思？带走吧。</p><p>打印复制分享本文 邮件 WhatsApp 复制链接 其他应用…… 邮件 Gmail Outlook 个人邮箱 工作或学校 Apple Mail 打开默认邮件应用 儿童科学`
    },
    hero: `images/why-the-sky-is-blue-and-sunsets-red/8b17ef4008.webp`,
    images: [`images/why-the-sky-is-blue-and-sunsets-red/dddcd39d75.webp`, `images/why-the-sky-is-blue-and-sunsets-red/90132b401d.webp`, `images/why-the-sky-is-blue-and-sunsets-red/2194b9c48b.webp`],
  },
  {
    id: `why-thunder-rumbles`,
    category: `physics`,
    date: `2026-08-06`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Thunder Rumbles?`,
      zh: `打雷为什么轰隆作响？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `闪电的通道有好几公里长——通道近端的雷声先到远端的后到。一声滚雷就是闪电通道从近到远逐段把声音送到你耳朵里——不是回声。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `闪电把整个卧室照亮了一瞬间——然后消失了。然后什么也没有。然后雷声开始了——而且不肯停。它滚动、低落、重新涨大、又变响——然后咕哝了十二秒才终于放弃。拍一下手——声音在你还没想到之前就完了。那么是什么把一道光的一瞬间拉成了十二秒的噪音？</p><p>那声巨响是真实的——它跟你的拍手一样快。它只是不在一个地方发生。它发生在一条几公里长的线上的每一个点——而你的耳朵跟线上每一个点的距离都不一样。</p><p>空气是很好的绝缘体——它不会导电直到有什么东西强迫它。闪电就是那个强迫力赢了。它烧开的细细的焦黑通道就是闪电的通道——比你的大拇指还细。</p><p>把厨房的烤箱开到最高温——它大约能到二百五十度。闪电通道里的空气达到了大约三万度——比太阳表面还烫。它在几微秒之内就到了那个温度。</p><p>空气被这样突然地加热根本待不住。它膨胀得比声音还快——撞进周围的静止空气里——把那些空气猛推到一边形成一个巨大的脉冲。任何比声音快的运动是超音速的——而超音速的猛推就是冲击波。几米之后脉冲就耗尽了——平静下来——继续向前传播成为普通的声音。</p><p>这是每个人都跳过的部分。整个通道都到了那个温度——不只是一个点。每一米都向外爆炸——产生它自己单独的巨响。</p><p>所以那声巨响从来不是从一个点发出的。它是沿着一条线发出的——而真正有用的问题是那条线到底有多长。</p><p>一次对地闪电烧出的通道超过五公里长。你真正看到的明亮的分叉只是它的底部。其余部分在雷云里面横向蜿蜒——有时候好几公里。</p><p>五公里大约是一个小时的步行。一道闪电就是一小时步行长度的灼热空气。</p><p>但那条线是一起响的呢还是按顺序一段一段响的呢？</p><p>闪电的耀眼部分是一道从地面沿着通道往上冲的电涌。它叫做回击——它以大约光速的三分之一传播。它在不到一毫秒之内覆盖了全部五公里。</p><p>一毫秒对耳朵来说根本不算什么。就你而言——闪电的每一部分都在完全相同的瞬间炸响。</p><p>所以闪电并没有把声音拉长。无论做这件事的把戏是什么——它发生在来你耳朵的路上。</p><p>光穿过那五公里大约需要十七微秒。声音相比之下慢得令人尴尬。声音在普通空气中的速度大约是每秒三百四十三米——算出来大约每公里三秒。</p><p>嘴里念一个香蕉两个香蕉三个香蕉——节奏均匀。在这段时间里声音走了一公里。</p><p>现在给自己定位。假设闪电击中你窗口一公里外的地面——它的通道往上伸进云里直到远端在五公里外。</p><p>近端的巨响要走一公里——所以它在闪电之后三秒到达。远端要走五公里——在十五秒时到达。它们之间所有部分的声音都落在中间的某个时间。</p><p>闪电远端多出来的距离——变成了几秒钟的滚动。</p><p>你近端三秒远端十五秒一道闪电两个答案。通道的近端在三秒时报告；远端需要十五秒。你的耳朵没法把一连串重叠的巨响分开。用指甲慢慢地划过梳子的齿——你听到的是一个个单独的划动；划得快了它们就合成一个连续的嗡嗡声。雷声来得足够快所以合在一起了。</p><p>十二秒的噪音从一道光的一瞬间而来——完全是因为闪电的远端多了四公里要走。这就引出了一个明显的反对。肯定有些声音在什么东西上弹来弹去吧？</p><p>声音确实会弹。在空体育馆对面喊一声——它会传回来。暴风雨在山谷或小镇上空有很多反弹面。那些地方的雷声确实带着额外的起伏和重复到达。</p><p>但那十二秒在声音弹任何东西之前就已经花掉了。</p><p>“雷声隆隆是因为声音在山上和云上弹来弹去。”</p><p>上面的计算完全没有用到任何反射。一道远端比近端远四公里的闪电自己就能产生十二秒的雷声。远在海上的水手——最近的山在地平线以下——听到的雷声跟在陆地上一样地滚动。回声贡献了纹理。距离贡献了时长。</p><p>把起伏的功劳给山谷——把秒数的功劳给闪电。这就解决了滚动持续多久的问题。它还没有解释它的声音：为什么近处的闪电像鞭子一样炸响而远处的暴风雨只是咕哝。</p><p>音调就是声音的高低。空气对每一个音调并不一视同仁。声音传播的时候高音逐渐被吸收变成空气中一丝微乎其微的热——而低音几乎不受影响地继续传播。</p><p>你已经遇到过了。音乐穿过卧室墙壁的时候——咚的低音传过来了但歌词没有。几公里的大气层做着同样的过滤——更温柔也更长久。</p><p>通道的近端离你最近——所以它的巨响到达时高音还在。那就是炸响。它后面的一切都传得更远——在路上被剥掉了——到达的时候是一阵低沉的滚动。把整个暴风雨搬到十公里外——连最近的部分也被剥掉了——所以只有咕哝声能活下来。</p><p>炸响和滚动因此是同一个巨响——在两次不同的旅途之后听到的。搞清楚这件事花了人类长得不合理的时间。</p><p>公元前三世纪亚里士多德断定一朵冷却的云挤出一口热的干燥的气息——撞进旁边那朵云里。碰撞就是雷。闪电就是那同一口气息立刻着火了。他先看到闪电——解释了为什么：视觉比听觉快。出色的观察——灾难性的理论。</p><p>到1771年电进入了故事。《大英百科全书》第一版出现的时候——你的五代前曾祖父母都还没出生。它把滚动归因于电物质穿过造成的巨大长度的真空。闪电在天空中打了一条空洞——空气沿着整条隧道合拢了。</p><p>那个答案形状是对的——原因错了。长度确实在做功。但什么也没有塌缩。</p><p>解决它需要摄影。1934年巴兹尔·施龙兰德和一位同事把一个带旋转镜头的相机对准了南非暴风雨季节的天空。他们的照片显示闪电分两段到达：一个微弱的先导摸索着往下——然后一道耀眼的电涌沿着同一条路径冲上去。什么也没有塌缩。什么也不是隧道。通道只是亮了——全部——一起。</p><p>这意味着你可以自己测量闪电——只需要数数。</p><p>每一声滚雷都在慢慢地报告闪电自己的尺寸。</p><p>⚠ 这一切都在室内做——关着的窗户后面。如果你能听到雷声你就已经近到可能被闪电击中了——所以在最后一声隆隆响过半小时之前不要出去。暴风雨在你的实验里没有投票权。</p><p>比较才是有意思的部分。一声尖锐的炸响几乎没有滚动——意味着一段很短的通道或者一条横在你视线里的通道——两端离你差不多一样远。一声持续二十秒的滚动——意味着一条冲你而来或离你而去的通道——一端远远地在另一端后面。</p><p>1970年德克萨斯州的物理学家阿瑟·菲把数数推进得更远。他在地上铺开麦克风——在每一个位置录下同样的雷声。从每一个麦克风收到每一个巨响的微小时间差——他算出了那声巨响在天空中的哪个位置产生。从算术里画出了通道的形状——包括封在云里面的弯曲部分——没有任何相机能拍到的。</p><p>那之所以能成立是因为一声滚雷是有序的。最近的先到——最远的一个声音按距离排成队列。</p><p>所以下次房间一亮噪音开始的时候——听它的形状而不是它的响度。第一声炸响是离你最近的那片天空。后面的一切都是同一道闪电——更远一些——还在路上。滚动结束的时候就是通道最远最末端的那一小段终于把它的巨响送到了你的窗口——比第一个晚了一个小时的步行。</p><p>觉得有意思？带走吧。</p><p>打印复制分享本文邮件WhatsApp复制链接其他应用…邮件GmailOutlook个人邮箱工作或学校Apple Mail打开默认邮件应用儿童科学`
    },
    hero: `images/why-thunder-rumbles/e3939bc05b.webp`,
    images: [`images/why-thunder-rumbles/2c20312a5c.webp`, `images/why-thunder-rumbles/dcd7e0fa5c.webp`, `images/why-thunder-rumbles/720a582dd8.webp`],
  },
  {
    id: `why-toast-lands-butter-side-down`,
    category: `history`,
    date: `2026-08-06`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Toast Lands Butter Side Down?`,
      zh: `吐司为什么总是涂黄油那面落地？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `为什么掉落的黄油吐司总是涂黄油的那面朝下？这跟运气一点关系都没有——罪魁祸首是你厨房料理台的高度。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `你的手肘碰到了盘子，吐司滑过桌边，落在厨房地板上——涂黄油的那面朝下。每个人都说同样的话，每个人都以为这不过是坏运气的一句玩笑。这不是玩笑。曾经有一千个小学生掉落了近万片吐司来验证这件事，而吐司确实在作弊。奇怪的是它用什么方式作弊。

吐司片不只是简单地掉落。它在滑过桌边时会发生旋转，而你的料理台高度几乎恰好是最"糟糕"的高度。

如果你把一片吐司从肩膀高度平着丢下去，它会几乎是水平地飘落下来。没有什么力会让它翻转，所以它落地时哪面朝上取决于开始时哪面朝上，这件事真的是五五开。

从桌面上滑下来是完全不同的过程。吐司片不是一瞬间整体离开桌面的。它的前端已经悬空时，其余部分还留在桌面上被支撑着，而重力立刻开始把悬空的部分向下拉。

桌边变成了一个支点：一条固定的、物体绕着它转动的线。重力在支点的一侧向下拉会产生力矩，也就是一个旋转的力，而旋转的力正是让物体开始转动的原因。

当吐司片的后端离开桌面时，它已经在旋转了，而周围的空气不会打断这个过程。

这就是全部的机制，并且它解释了每个人都注意到的一件事：从桌面上蹭掉的吐司会"作怪"，而平着丢下去的吐司不会。

现在来看看决定你早餐命运的算术。离开桌面的吐司片以一个相当温和的速度旋转，速度由它之前悬空的距离决定。吐司片的平衡点——也就是它的质心——必须移动到桌边之外才能完全离开桌面。

一个普通的厨房料理台大约75厘米（30英寸）高，所以吐司片在空中停留的时间略多于三分之一秒。在这段时间里它大约旋转了半圈。

半圈是最糟糕的旋转幅度。涂了黄油的那面在离开桌面时朝上，所以半圈之后它就朝下了，而且着地时已经没有时间继续旋转到一整圈了。



桌边  地面
半圈：黄油朝下
更高的落差：整圈

⌃从料理台的高度掉落，吐司有时间旋转半圈。如果给你四倍的高度，它就会转到黄油面朝上。算一算要完成完整的一整圈旋转需要多高的桌子，你会得到一个让人不舒服的答案：大约3米（10英尺）。那么高的桌子得配梯子，所以没有任何厨房会放这样一种桌子。

这一连串的事情都非常普通。人就是那么大的个子，桌子大约到臀部的高度这样我们才好干活，而从臀部高度旋转滑落的吐司恰好有时间转半圈。这里面跟运气没有任何关系。

"它落地时黄油朝下是因为黄油让那一面更重了。"

称一下就知道。一片吐司大约重30克（1盎司），上面的黄油大约4克（1/8盎司），涂抹的厚度比一张明信片还薄。它让吐司的平衡点偏移的距离还不到面包的厚度。

有一个比称重更干净利落的验证方法，而且你吃完早饭就能做。用记号笔在干吐司的一面做上记号，然后把它从桌面上碰落二十次。它记号朝下的频率和涂了黄油的吐司黄油朝下的频率几乎一样，因为旋转是由桌边决定的，黄油对此根本没有发言权。

黄油只做了一件实实在在的事，而那件事跟物理学无关。它让结果变得重要。没有人记得哪片干吐司落了地是哪面朝上，因为干吐司无论怎么落地，地板上也不过是多了一片吐司而已。

那种"掉下来的东西是故意跟你过不去"的说法，有一个名字，还有一个出生日期。1949年，大约你的曾祖父母还年轻的时候，一位名叫爱德华·墨菲的工程师在加利福尼亚的一个空军基地大发雷霆，因为有人把传感器装反了。

他说的话后来被称为墨菲定律：凡事只要可能出错，就一定会出错。五十年来，每个人都把它当作一个关于人类粗心的笑话。

然后在1995年，一位名叫罗伯特·马修斯的英国物理学家决定调查一下，它那个最著名的例子是不是真的。他认认真真地用力学方法——而不是靠猜测——分析了吐司片翻滚下落的过程。

他的结论是：吐司确实会涂黄油的那面朝下落地，原因正如上面所说。他进一步指出：一个高到可以拥有三米长桌子的生物，是不可能用我们现有的生物化学材料建造出来的。这篇论文完全是认真写的，读起来却像喜剧。

这为他赢得了搞笑诺贝尔奖。这个奖由马克·亚伯拉罕斯于1991年设立，颁发给那些让人先笑然后让人思考的研究。获奖者亲自去领奖，大多数人都很高兴。

在此之前已经有过一次著名的试图解决这个问题的尝试，而且它错得很有启发意义。一档电视科学节目把吐司片抛向空中，记录它们落地点，得到了一个干净利落的五五开结果，然后宣布这件事纯属无稽之谈。

抛掷是错误的实验方法。被抛起来的吐司片不会碰到任何边缘，所以不会产生受控的旋转，自然就是随机落地了。他们精心研究的恰恰是那种效应不可能发生的场景。

马修斯在2001年才正确地解决了这个问题，他招募了大约一千名小学生，让他们把吐司从桌面上碰下来，然后汇报结果。

校园实验的结果：在总共掉落中黄油朝下的次数。

一百次里有六十二次不是一个小差别。这相当于一枚公正硬币和一枚弯折硬币之间的差距，而造成这个差距的原因，不过就是厨房料理台的高度而已。

你来测试一下高度是否会改变结果。用干面包和笔做标记，这样就不用从任何地方擦黄油了。

⚠ 做高处掉落实验时要有一个大人在旁边，用专用的梯子，绝对不要用脚凳。事后把碎屑扫干净，否则你半夜光着脚就会踩到它们。

从料理台高度掉落的吐司大多数时候记号朝下。从高处掉落的吐司结果则均匀得多，有些甚至能转到记号朝上。

你还会立刻注意到第二个变量：吐司片在掉落前悬空了多远。把它推得更出去一点，它离开桌面时旋转得更快，这就会改变一切。试试只让一个角悬空的情况，再试试让半片吐司悬空的情况。

你的厨房没有问题，你的吐司也没有问题。这片吐司只是在遵守最基本的物理规律，如果从齐头高的架子上掉下来，它就会表现得完全正常。

让人觉得像诅咒的是底下那个巧合。偏偏让旋转变得很"糟糕"的那个高度，恰好就是人类建造桌子的高度，而我们选择这个高度的原因跟早餐毫无关系。

所以，下一片滑过桌边的吐司并不是在表达什么观点。它只是准确地报告了你家里人的身高。`
    },
    hero: `images/why-toast-lands-butter-side-down/fc5f26111f.webp`,
    images: [`images/why-toast-lands-butter-side-down/6304e5f0fd.webp`, `images/why-toast-lands-butter-side-down/1c7e674c4e.webp`, `images/why-toast-lands-butter-side-down/1b37e7a70a.webp`],
  },
  {
    id: `why-toast-tastes-different-from-bread`,
    category: `chemistry`,
    date: `2026-08-06`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Toast Tastes Different From Bread?`,
      zh: `吐司为什么和面包味道不同？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `吐司面包和面包明明是同一种东西做的，为什么味道完全不同？答案藏在面包片表面那层不到一毫米厚的焦黄外衣里。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `把一片面包塞进烤面包机，什么东西都没有加进去。没有黄油，没有糖，没有肉桂粉。两分钟后整个厨房都弥漫着吐司的香气，弹出来的那片吐司比放进去时更干、更轻、颜色也更深了。它减轻了重量，却获得了全新的味道。那个味道是从哪里来的？

热量并没有往你的面包里添加任何东西。它把面包片里本来就存在的两种成分组合在一起，合成了某种全新的物质，而且这个过程只能发生在面包的表面。

称一片面包的重量，烤一下，再称一次。它变轻了。没有东西滴落，也没有加进什么东西，所以一定有什么东西变成气体跑掉了。

那个东西就是水。面包比你感觉的要湿得多。一片标准的三明治白面包大约重28克（1盎司），其中超过三分之一的重量是普通的水。

你吃过的每一片面包，里面都藏着大约两茶匙的水。

两茶匙的水藏在摸起来干干的东西里面，听起来确实不少。

所以烤面包机带走了水，却没有回馈任何东西，然而那片面包尝起来却比原来更有味道了。不管是什么让吐司有了吐司的味道，它一定是由剩下的那些材料组合而成的。

面粉不单单是白色的粉末。大约十分之一的重量是蛋白质，就是那种让面团有弹性、把整个面包撑起来的黏糊糊的物质。

蛋白质是一个巨大的分子，也就是一群固定数量的原子锁定成一个整体形状。这个特定的分子像一条珠子项链。那些珠子叫氨基酸，自然界只使用大约二十种不同的氨基酸。

每个珠子的绝大部分都用来把项链串在一起。不过，有少数几个珠子拖着一只多余的、垂向一边的"手臂"，什么用都没有。那只手臂的尖端坐着一个氮原子，而氮原子特别爱"抓"东西。

第二种成分是糖。普通的面包尝起来不甜，含糖量确实也不高。不过它还是有一些的。酵母在面团发酵的过程中会释放出一小部分，面粉本身也自带一点点。

糖和那些多余的手臂并排待在每一片面包里，一整天都什么事也不干。只有当你把它们加热到极高的温度时，它们才会结合在一起，而烤面包机很难做到这一点。

舔一下指尖然后举起来。指尖变干了，而旁边干燥的皮肤却没有。什么都没碰到它：水蒸发了，而蒸发的水会带走能量。

蒸发就是这样的：液体变成看不见的气体跑掉，顺走热量。

烤面包机里面包片的表面在疯狂地蒸发。发红的电热丝不断往里灌热量。沸腾的水又把热量不断地往外搬。只要还有水剩下，这两个过程就大致相互抵消，表面温度就会一直卡在100°C（212°F）附近。

这个温度远远不够让糖和那只多余的手臂结合。它们需要接近140°C（285°F）的温度，而湿润的表面永远到不了那个温度。

所以烤面包机大部分时间只是在烘干。只有当最外面那层终于彻底干透时，它的温度才会脱缰上升。面包内部永远不会干透。它一直湿透，温度一直卡在沸点，一直是面包。

下次吃热吐司的时候，把一片撕开，看看撕开的断面。焦黄色在表面不到一毫米的地方就停住了，它后面全是白的。烘干只是发令枪，不是赛跑。赛跑在表面变干的瞬间开始，不到一分钟就结束了。

一旦干燥的表面温度升过那个临界值，糖和那只多余的手臂终于正式相遇。糖连接到氮原子上，两个融为一体，变成一个全新的化学分子。化学家把接下来发生的一切叫做褐变反应：糖和蛋白质在干热条件下结合，生成食物原本没有的味道。

第一次结合是唯一一个有序的步骤；接下来的一切就是一团混战。

新形成的分子不稳定。它重新排列，然后碎成更小的碎片，这些碎片极其活跃，疯狂地抓住离它们最近的任何东西，包括彼此。每一次碰撞都产生某种新物质，而每一种新物质又可以再次碎裂和结合。

糖 + 多余的手臂 → 高温干燥 → 它们锁在一起 → 碎裂 → 几百种新分子。



+ 多余的手臂  高温干燥
它们锁在一起  碎裂
几百种新分子

⌃顶部只有一次结合。底部却有几百种不同的分子，没有一种是面包里原来就有的。糖不需要任何帮手就能独自褐变。单独把它加热到170°C（340°F）以上，它自己就会变深、变成焦糖——就是浇在冰淇淋上的那种黏稠的棕色酱。那叫焦糖化，整个过程不需要任何蛋白质参与。

最开始只有一次结合，几秒钟之后你的面包表面就有了几百种不同的分子。这就是为什么吐司尝起来不像任何单一的东西。它尝起来像一个拥挤的人群。

那几百种新分子大小差别很大，而大小决定了每种分子最终的去向。

那些又小又轻的分子是挥发性的，也就是轻得足以从温暖的表面飘到空气中。这些就是你鼻子捕捉到的东西。在面包中已经鉴定出超过五百种不同的香气分子。

其中一种分子承担了大部分工作。1985年，彼得·希贝尔在慕尼黑逐一分析了小麦面包皮的气味，找出了负责吐司香味的那种分子。它的化学名称是2-乙酰基-1-吡咯啉，不过我们叫它"爆米花分子"吧，因为爆米花的香味也来自它。

"吐司不过是干掉的面包。"

把一片面包在台面上放三天。它变硬变干，但闻起来还是只有面包的味道，没有别的。烘干什么也没有创造。它只是扫清了道路，香气在表面变干之后的几秒钟内才到来。

那些大分子重得哪儿也去不了。它们留在表面，互相抓住彼此，缠成越来越大的团块。那些团块叫类黑精，类黑精是棕色的。烤面包机开的时间越长，它们就长得越大，你的早餐颜色就越深。

所以香味和颜色其实是同一件事，只是按重量分了工。挥发性的那部分飘过整个厨房来到你面前。沉重的部分留在原地，这就是为什么你在门口就能知道早餐快好了。

所有让吐司有了吐司味道的东西，都藏在大约一毫米厚的棕色表皮里。面包片的其余部分从来没有停止做面包。

这一切都是一个对早餐毫无兴趣的人倒推着搞明白的。1912年，大约你的曾曾祖父母还是孩子的时候，一位名叫路易-卡米耶·马亚尔的法国医生试图从零开始制造蛋白质。他三十四岁，在南锡的一所医学院工作，真正的专长是肾脏。

制造蛋白质意味着把氨基酸串在一起，所以他把氨基酸和糖一起加热，想看看这样能不能帮上忙。结果没有：他得到了一杯棕色液体和一股浓烈的香气。他向法国科学院报告了结果，然后回去继续研究肾脏，1936年去世，一辈子没有为科学做过任何吃的。

厨师们忽视了他的发现整整四十年。最终让这个发现重见天日的，是一个非常无聊的问题：脱水食物在储存过程中褐变。一袋袋的蛋粉和奶粉堆放在架子上，慢慢地变成了褐色，开始有了陈味，而根本没有人去烹饪它们。

1953年，伊利诺伊州皮奥里亚一家政府食品实验室的化学家约翰·霍奇发表了整个过程的完整图谱。每一步按顺序排列，从第一次结合到棕色的团块。他的工作是防止褐变。他画的那张图谱，就是现在任何人都能解释你为什么想要褐变的原因。

两个部分都可以在同一片面包上验证。水应该延缓褐变。糖和蛋白质在一起应该加速褐变。

⚠ 烤架的温度比烤面包机高得多，吐司从金黄到冒烟只要十五秒钟。由大人来操作热源，人不要离开房间。

牛奶那一块通常会赢。它同时提供了糖和蛋白质，直接涂在表面上，所以那个四分之一最先褐变、颜色最深。糖水那一块也会褐变，然后闻起来比它邻居更甜，那是焦糖而不是吐司。纯水那一块最后褐变，因为你先给了它额外的水要蒸发掉。

看看面包本身。每一片面包本来就有三面棕色的边，是面包店的烤箱用完全相同的反应制造出来的。表面干了，温度升高，产生了新的分子，而内部一直发白、一直松软。你的烤面包机不过是在两个切面上重复了这个把戏。

同样的棕色表皮覆盖着烤土豆、热锅里煎的牛排、饼干的外层、烘过的咖啡豆和巧克力。每一种都是糖在高温干燥条件下遇到了一只多余的手臂。每一种闻起来都独一无二。

今天早上你的那片面包里没有添加任何东西。烤面包机带走了两茶匙的水，留下了一种在你按下按钮之前根本不存在的食物。`
    },
    hero: `images/why-toast-tastes-different-from-bread/e7570e82a1.webp`,
    images: [`images/why-toast-tastes-different-from-bread/8f5c09d0a1.webp`, `images/why-toast-tastes-different-from-bread/d8f1cc294d.webp`, `images/why-toast-tastes-different-from-bread/74ebd87ba3.webp`],
  },
  {
    id: `why-two-high-tides-a-day`,
    category: `astronomy`,
    date: `2026-08-06`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Two High Tides a Day?`,
      zh: `为什么一天有两次涨潮？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `月亮始终只在地球的一边，为什么海水每天涨潮两次而不是一次？答案藏在引力的不均匀拉力里。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `早上在沙滩上画一条线，标出水际线。六个小时后回来，海水已经远远漫过了那条线。再过六个小时海水又退下去了，到睡觉时又回来了。月亮始终只在地球的一边。那为什么海水每天涨两次，而不是一次？

因为月亮不是用同一个力度拉地球的每一处。它分别拉每一块石头、每一桶海水，而且总是拉离它最近的东西最用力。这一个事实就让海水在两个地方堆高，而不是一个地方。

引力随着距离的增加而减弱，你可以用五秒钟观察到这个现象。

把一个回形针放在桌子上，拿一块冰箱贴悬在它正上方。当磁铁快要碰到回形针时，回形针会跳起来。把磁铁抬高两个手指的宽度，磁力就完全消失了。引力随距离衰减的方式和这完全一样，只是变化更平缓一些。

地球的直径是12742公里（7918英里），从这头到那头穿过地心。月亮距离地球384400公里（238900英里）。所以我们的近侧——面对月亮的那半边——比远侧大约近了百分之三——这是一个微小的领先，但确实是领先。

不同的距离意味着不同的拉力。月亮对正下方海水的引力比对地心处岩石的引力略大一些，而对另一侧海水的引力又更弱一些。最强拉力和最弱拉力之间的差距就是潮汐力。

所以月亮拉最近的海水最用力，拉中间的岩石中等用力，拉最远的海水最轻。这让月亮正下方的海水堆高了，但完全无法解释相反方向为什么也有一个堆高的地方。

让三个朋友站在滑板上排成一排，面朝同一个方向。用力拉前面那个，中等力度拉中间那个，轻轻拉后面那个。所有人都会往前滚，没有人会往后滚。

现在你站在中间的滑板上往前看。前面的朋友不断地离你越来越远，后面的朋友也不断地往相反方向滑远。这条线的两端都在伸长，虽然没有人被推着分开。

地球就是那排滑板。月亮拉最近的海水最用力，拉中间的固体岩石中等用力，拉最远的海水最轻。你站在岩石上，从你的角度看，近处的海水向月亮方向退去，远处的海水则悄悄地留在了后面。

留在后面 / 被拉向前方。



留在后面  被拉向前方

⌃上图：月亮吸引全部三个，拉最近的那个最用力。下图：以岩石为参照，近处的水被拉向前，远处的水被甩在后面。每一个堆起的水包都叫一个潮汐隆起。在开阔的海洋中，一个隆起仅仅高出周围海面约54厘米（21英寸），大约是一浴缸水的深度。

两个隆起，都遵循同一个规律——引力随距离减弱。还缺的是一个时钟。

隆起不会绕着地球跑。它们始终对准月亮，而地球在它们下面自转。

你住的那段海岸线每天被带着转一圈。转的过程中，它经过面对月亮的那个隆起下方，再出来，然后经过背对月亮的那个隆起下方。每转一圈，两次涨潮，两次退潮。

不过，这个转动的时间比一天略长一点，因为月亮不肯等你。地球在转，月亮也在沿它的月度轨道往前走，所以地球要不停地转去追赶它。这个被拉长的转动周期叫太阴日，长度是二十四小时零五十分钟。

两个隆起在一个太阴日里的算术。

所以两次涨潮之间的间隔是十二小时二十五分钟，这就是为什么每天的高潮时间都比前一天晚了将近一个小时。

两个隆起加一次自转，让每一段海岸线每天都有两次涨潮。这就引出了另一个亮晶晶的天体带来的尴尬问题。

太阳非常巨大，它的引力拉着地球沿着一年的轨道绕着它转。跟太阳比起来，月亮就是一颗小石子，所以每个人都会以为太阳才是潮汐的主人。

"太阳比月亮大得多，所以潮汐一定是太阳造成的。"

太阳确实能引起潮汐，只是比较小一些。原因就是你已经知道的那条规律。地球直径不过是地月距离的百分之三。但它还不到日地距离的万分之一，而太阳比月亮远了390倍。所以太阳对我们近侧和远侧的拉力几乎没有差别，几乎没有差异来把海水堆高。太阳产生的潮汐大小只有月亮的一半左右。

光靠力量大是造不出潮汐的。潮汐来自一个世界这端和那端所受引力的差距。这就是为什么一颗小小的、近旁的月亮能打败一颗巨大的、遥远的太阳。找到这个差距花了相当长的时间，而最想找到它的人却完全错过了。

1609年，大约十五代人以前，德国天文学家约翰内斯·开普勒写道，月亮把海水向上吸。他没法证明这个说法，而在受过教育的人听来，这种古老的说法听起来像是算命。

1616年，意大利的伽利略·伽利莱提出了一个竞争性的解释。地球在绕太阳公转的同时自转，他论证说，这两个运动合在一起，把海水在海洋盆地里来回推——就像你端着一盆水时水会晃来晃去一样。

他很喜欢这个理论，在1632年专门写了一整本书来阐述它。仔细看看它的预测：每一次自转产生一次推力，就产生每天一次涨潮。伽利略把多出来的那次潮汐归咎于水自己在晃荡。他本来想把这本书命名为《论海水的涨落》，相信潮汐证明了地球在运动。宗教裁判所——教会的审查官——把"潮汐"从他的书名里删掉了。

正确的答案出现在1687年7月。英国人艾萨克·牛顿在他的《自然哲学的数学原理》第三卷中专门讨论了引力的后果。在那里他证明了，月亮不均匀的拉力同时在地球两端把海水堆高。

牛顿对原因的理解完全正确。但他没有的是一个真实的海洋。

牛顿想象的是一个被一层光滑的水壳包裹着的星球。真实的地球上有大陆挡路，海洋坐落在有海岸、有浅滩、有角落的盆地里。

不到一个世纪之后，1776年，法国数学家皮埃尔-西蒙·拉普拉斯推导出了真实的后果。水需要时间来流动，所以它永远不会安定成两个整齐的水包。每一个海洋盆地里的潮汐反而会像波浪一样绕着盆地旋转。

所以你所在的地方的潮汐取决于你所在的那个特定的盆地。大多数海岸线在每个太阴日里经历两次涨潮和两次退潮，这有一个专门的名字：半日潮。在墨西哥湾附近，水的晃动方式不同，许多地方每个太阴日只有一次涨潮和一次退潮——全日潮。

潮汐的高度差别出奇地大。高潮和低潮之间的高度差叫潮差，全球平均下来大约只有1米（3英尺）。在芬迪湾的顶端，潮差达到了惊人的16米（52英尺），大约是一栋四层楼的高度。

每天两次是普遍情况，不是定律，而潮汐的大小主要取决于它所在容器的形状。芬迪湾之所以这么夸张，原因是你可以在厨房台面上模拟出来的。

每一个水体都有自己的节奏：波浪从一端传到另一端再回来所需要的时间。如果你按照这个节奏反复推水，水最终会涨得高得多。这叫共振，它能把小小的推力放大成巨大的波浪。

芬迪湾是一个狭长的漏斗，它的自然节奏恰好接近潮汐之间的间隔。每一次大西洋的涨潮到达时，都正好是推动上一次涨潮继续前进的完美时机。

你需要一个大的烤盘、水，和一个你可以弄湿的台面。

⚠ 在水槽上方操作，或者铺一条毛巾。这里的重点就是水会变得难以控制。

现在故意摇得太快。水就不再配合，只是乱晃。海岸线的行为完全一样。一个跟月亮不合拍的盆地只会得到温和的潮汐；一个跟月亮合拍的漏斗会得到一堵水墙。月亮没有任何变化，变的只是容器。

回到你在沙滩上画的那条线。今天的两次涨潮中，有一次是月亮挂在头顶时到来的。另一次大约在十二小时后到来，那时月亮在地平线以下，看不见，在地球的另一边，在你脚下。

第二次潮汐才是奇怪的那一个，它暴露了全部秘密。那不可能是月亮把水吸起来的，因为月亮根本不在这附近。那些水被留在了后面，因为月亮拉地球的力气比拉地球另一边海水的力气略大一些。

两个隆起——明显的那个和听起来不可能的那个——都遵循同一个小小的事实。月亮的抓握力随距离减弱。任何足够宽的东西被这种变弱的抓握力拉伸时，两端都会膨胀，不管它是海洋、行星还是月亮。每天两次，在世界的每一片海滩上，一条引力定律被书写在潮湿的沙滩上。`
    },
    hero: `images/why-two-high-tides-a-day/66e3e60a71.webp`,
    images: [`images/why-two-high-tides-a-day/1ab84d5274.webp`, `images/why-two-high-tides-a-day/02e1d3359e.webp`, `images/why-two-high-tides-a-day/08d2109922.webp`],
  },
  {
    id: `why-two-people-in-your-class-share-a-birthday`,
    category: `mathematics`,
    date: `2026-08-05`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Two People in Your Class Share a Birthday?`,
      zh: `为什么班里总有人生日和你同一天？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `一个班三十个人，就有大约七成的概率两人生日相同。这不是巧合，而是"组合"在背后搞鬼。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `把你的班排成一排，数一数人数。三十个孩子，而日历有三百六十五天可以分配。看起来人远远不够挤满一年，所以你们中两人生日相同应该是一个真正的巧合。在一个三十人的班级里，这种情况发生的概率大约是七成。那些多出来的机会藏在哪里？

它们藏在"对子"里。数孩子是错误的数法，因为一个生日匹配需要两个人，而且这两个人不一定非得是你。房间里每一对可能的组合都是一个独立的机会，而三十个孩子产生的组合数量远远超出任何人的想象。

大多数人不知不觉间就问错了问题。"这屋里有人跟我同一天生日吗？"这是你和另外二十九个孩子的比较，二十九跟三百六十五比起来显得太少了。

但没有人问你。拉维跟山姆匹配算数。山姆跟纳迪亚匹配也算数。每一对都算数，不管有没有你在里面。一个不考虑先后顺序的群体叫组合，一对是最小的组合。

现在用一只手数一数：你的大拇指跟另外四个手指各配成一对，这已经有四个组合了。你的食指跟还没配过的三个手指配对。然后两个，然后一个，加起来五个手指配成十对。

4个人 → 6对。6个人 → 15对。



4个人  6个人
6对  15对

⌃增加两个人，你就增加了九对。圆点是一个一个增加的，而它们之间的连线是以乘法增长的。三十个孩子也是一样，总数很快就会让你大吃一惊。三十个人每人跟另外二十九人配对，得到870。这样每对都从两端各数了一次，所以除以二。

每一对都从两端各数了一次，再除以二。用计算器试试看。

所以这个房间里有435个匹配的机会，而不是30个。把435个机会分配到365天里，算出实际概率是下一步的工作，而最直接的方法立刻就行不通了。

如果你直接去数匹配的次数，就会走进一片泥潭。两个孩子可能同一天生日。三个孩子可能共享一天。可能有两组不同的重复日期。这些可能性互相重叠，所以把它们加起来意味着有些班级被数了两次，有些被漏掉了。

所以反过来数，因为恰好只有一种班级完全没有匹配：所有人都在不同的生日。这是一种干净的、可以精确计算的排列，而每一种不符合这种排列的班级都藏着某个匹配。

数学家把剩下的部分叫补集——你命名的结果之外的一切。数一边，从整体里减去，另一边就免费得到了。

所以一个数字决定了整个问题：三十个孩子全部落在不同生日的概率。算出这个数字需要想象一年的样子。

把一年想象成一条由365个格子组成的纸带，每个格子代表一天。每个格子宽1厘米（3/8英寸），这条纸带全长3.65米（12英尺），大约相当于两张床首尾相接。每个孩子在代表自己生日的格子里做个记号。

第一个孩子发现所有365个格子都是空的。第二个孩子必须落在364个还没被占的格子里，所以是364分之365。第三个孩子要避开两个被占的格子，所以是363分之365。每一个被标记的格子都让下一个孩子更难避开。

把这一长串分数全部乘起来，你就得到了整个房间所有人都避开彼此的概率。这个概率是一个数字，表示某件事发生的可能性，1表示必然发生，0表示不可能。1减去这个概率剩下的部分，就是有匹配的概率。

所以答案是通过减法得到的，从一串每个孩子对应一个的、越来越小的分数中算出。问题是，这条链需要多少个环节，避开才会失败？

十个孩子的时候，避开还很容易，他们完全避开彼此的概率大约是百分之八十八。

继续加孩子，分数就开始咬人了。二十个人的时候，无匹配的概率降到了大约百分之五十九。到了二十三个人的时候，落到了百分之四十九，刚好滑到了半数以下。

所以二十三个人就有超过一半的概率出现匹配，50.7%。他们还产生了252对。三十个人产生435对，匹配的概率攀升到大约71%。

足球做了一次你能想到的最干净的测试。2014年世界杯的32支国家队每队恰好有23名球员。其中16支球队有生日相同的人，正好一半，跟预测的50.7%完全吻合。

23个人刚好能围坐两张餐桌，他们之间有253对。这个数字承担了所有的工作，它也解释了为什么答案让人感觉如此违反直觉。

在教室里把这些大声说出来，肯定会有人立刻拿自己的生日去跟所有人对，发现没有匹配，然后宣布算术出了问题。

"我班里没人跟我同一天生日，所以这不可能对。"

关于你的班级你大概是对的，但这改变不了任何事情。435对里只有29对包含你。另外406对里根本没有你，而承担了几乎所有工作的正是那些对。

单独为你的生日跑一遍同样的分数链。一个三十人的班里有人跟你匹配的概率大约是百分之八。要把这个概率提升到五五开，需要253个其他人，那是一整个学校而不一个班。

同样的253在两个地方都出现了，这不是巧合。23个人的群体包含253对，而253也是你需要多少个其他人才能让你的生日匹配变成抛硬币的概率。全班用435对做到的事，你在试图用29对做到。

哈罗德·达文波特是曼彻斯特大学的学生，十九岁，最后一年。那是1927年，大约你的曾曾祖父母还在上学的年代。他把答案算出来，告诉了一个朋友，然后就把它放在那里了。

他不是不好意思。他不敢相信之前没有人说过这个。算术很普通，结论很明显，所以这个谜题一定早就有名字了。但它没有。我们之所以知道达文波特曾经解出过这个题，只是因为那个朋友——乔治·泰森——在五十六年后的1983年终于把它写进了一封信里。

与此同时，这个问题通过一扇侧门发表了。理查德·冯·米塞斯在1933年逃离德国，在伊斯坦布尔教书。他1939年的论文是任何人能指出的最早发表的文章。不过他在追的是一个不同的问题：匹配对的期望数，也就是如果你把同一个班级反复重来，平均能得到多少对匹配。

威廉·费勒在1950年把常见的版本写进了一本概率教科书。各地的学生都读了它，这个谜题终于有了一个名字：生日问题。

数学部分花了一个下午。说服任何人相信这样一个普通的事实值得发表，花了二十三年。

一个骰子有六个面，所以一个骰子就是一个只有六天的"年"。同时掷四个骰子，你就有了一个四个人的班级，在这个小小的"年"里。四个骰子产生六对，六对跟六天比，大约就是253对跟365天比的紧张程度。

把一个大问题做一个小号的副本，观察它的行为，这叫模拟，这个模拟需要十分钟。

⚠ 骰子会弹跳，骰子会滚到家具底下去。在烤盘里掷，拿好骰子之前先问一下大人。

从十四个减少到九个，就是这篇文章的缩影。减少一个骰子，配对数就减半，从六对变成三对，匹配也跟着消失了。

这些数字里藏着一条规律：当配对数达到每十个格子大约七对时，匹配就成了五五开。六天需要略多于四对，落在三个骰子和四个骰子之间。365天需要253对，刚好落在二十三个人上。

所以支配你手里那个骰子的规律，也支配着日历。变的只是格子的数量。

回头看看那个教室。那个房间里没有任何看起来像装了435个东西的容器。

你能看到三十个孩子。你看不到一对，因为一对不是放在某个地方的实物。它是两个孩子加上你决定把它们放在一起，而房间里充满了还没有人做出的决定。

感觉不对的原因是每个人只检查自己的配对，不检查别人的。你把自己的二十九对查了一遍，什么也没找到。你旁边的孩子也把自己完全不同的二十九对查了一遍，也什么也没找到。你们俩之间，整个教室正在默默地忽略四百对。

所以别再问你的同桌了。问问整个教室。把三十个生日一个接一个大声说出来，让所有435对都自己来验证。大约每十个班里，有七个班会同时有两只手举起来，指向同一个日期。`
    },
    hero: `images/why-two-people-in-your-class-share-a-birthday/c5cf7851f6.webp`,
    images: [`images/why-two-people-in-your-class-share-a-birthday/b21b33772d.webp`, `images/why-two-people-in-your-class-share-a-birthday/04d52a3a20.webp`, `images/why-two-people-in-your-class-share-a-birthday/0930c1ce86.webp`],
  },
  {
    id: `why-venus-is-hotter-than-mercury`,
    category: `astronomy`,
    date: `2026-08-05`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Venus is Hotter Than Mercury?`,
      zh: `金星为什么比水星还热？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `金星比水星离太阳远得多，表面温度却高了几百度。这不是因为金星得到了更多阳光，而是因为它留住了更多热量。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `靠近篝火站，你的脸被烤得生疼。退后一步，灼热感就消退了。水星是离太阳最近的行星，近到正午时分能把锡都熔化了。所以水星应该是我们拥有的最热的星球。金星比它热了几百摄氏度，而金星的轨道距离是水星的两倍远。金星做到了什么水星做不到的事？

金星接收到的阳光比水星少，不是多。它的地面接收到的能量不到水星岩石的四分之一，但它仍然是太阳系里温度最高的行星表面。一切都取决于那些能量到达地面之后发生了什么。

阳光在扩散过程中逐渐减弱。水星上每一块地方接收到的阳光是金星的3.5倍。

但"到达"不等于"落地"。金星从两极到两极包裹着连绵不断的白色云层。行星的反照率是指它反射回太空、没有加热任何东西的那部分阳光。金星是反射率最高的行星。每100束阳光中有77束在到达地面之前就被挡了回去，这就是为什么它在傍晚的天空中比任何星星都亮。

水星是裸露的灰色岩石，是太阳系里最暗的表面之一。它反射7束，吸收93束。

两个星球上，一块地面吸收的太阳光对比。

所以水星岩石接收到的阳光是金星的14倍，而金星反而更热。答案一定在于"离开"这个环节。

现在就试试。把掌心放在离你脸颊几厘米的地方，不要碰。一秒钟之内你就能感觉到热量穿过缝隙传过来。你的手在发射波；你的脸在接收。

一切温暖的东西都在不断地辐射，而温度的高低决定了它发射什么样的波。太阳表面大约5500°C（9900°F），在这个温度下，波又短又密。那就是你的眼睛能看见的可见光。

几百度的岩石要冷得多，所以它的波又长又松。这种较长的波叫红外线。它们看不见，携带真实的热量，就是你刚才用手掌射向脸颊的那种。

所以一颗行星以一种波的形式接收能量，以另一种波的形式释放能量。短波进，长波出。如果一种气体对这两种波区别对待，一切就都变了。

包裹在行星周围的气体叫大气层。金星有一个巨大的大气层，其中96.5%是二氧化碳。它压在地面上的力气，相当于海洋深处900米（3000英尺）的水压。

二氧化碳几乎不理会短波，所以阳光直接穿过它到达岩石，毫发无损。但向上返回的长波就是另一回事了。分子是保持气体化学性质的最小单位，而二氧化碳分子贪婪地吸收长波。每一个分子吸收后再过一会儿重新发射，朝哪个方向都有可能。

想象一下你拿着一个球穿过拥挤的操场。你往前扔，有人接住再传出去，但不一定按你想要的方向，大约有一半的球被扔了回来。球最终会到达对面的围栏。只是需要长得离谱的时间。

这就是每一束热量波离开金星的旅程。在 Mercury 上，波一离开岩石就立刻消失了：操场上空无一人。

没有空气 → 热量瞬间消失。厚厚的大气 → 热量被扔回来。



没有空气  热量瞬间消失
厚厚的大气  热量被扔回来

⌃青色是往下走的阳光。粉色是试图离开的热量。小点是二氧化碳。热量确实能离开金星。它离开得很慢，而慢是有代价的。

不管发生什么，太阳每秒都在往金星输送能量。如果能量离开的速度比到达的速度慢，多余的能量就会留下来，地面就会越来越热。更热的地面会更有力地发射它的波。

所以随着金星变暖，逃逸的细流也在增长，直到它跟太阳输送进来的能量达到平衡。在那个温度点，温度就不再上升了。

以金星实际保留的阳光来算，光秃秃的岩石会稳定在约-46°C（-51°F），比你家冰箱的冷冻室还冷。真实的表面温度是464°C（867°F），高到能熔化铅。

这就是整台发动机的原理。无法快速离开的能量不断堆积，直到星球热到足以把能量逼出去。这个效应有一个名字，而这个名字是它最误导人的地方。

让短波进来、把长波挡住，这叫温室效应，名字来源于花农种番茄用的玻璃温室。

"空气像温室的玻璃一样把热量关住了。"

1909年，一位名叫罗伯特·伍德的美国物理学家用黑色卡纸做了两个小盒子，里面各放了一个温度计。一个盖上玻璃，另一个盖上岩盐，岩盐可以让长波直接穿出去。如果玻璃是通过把长波关住来保温的，盐盒子应该凉得多。两个盒子都达到了约55°C（131°F），只差一度。玻璃温室保温主要是通过把热空气关在里面实现的。

金星没有玻璃，也没有盖子。它热空气想升多高就升多高。是气体本身在把关，一次接住、一次抛出。如果罪魁祸首是空气而不是近旁的太阳，那金星在太阳关掉之后应该还是热的。

金星的公转是所有行星中最慢的。从一个日出到下一个日出是一个行星的太阳日，金星的太阳日长达117个地球日。其中一半是黑夜：太阳落下去，58天不回来。

水星也差不多：一个太阳日176个地球日，其中88天是暗的。它的正午岩石温度达到430°C（806°F），到夜晚结束时降到了-180°C（-292°F）。上面什么都没有，热量直接散发出去，再也不回来。

现在看金星。在足以熔化铅的表面温度下，连续两个月的黑夜。NASA给出的昼半球和夜半球的温差数据是零。

不是一点点。是零。两个温度完全一致，两极和赤道也一样。那个大气层散热的速度根本不够快，58天都冷不下来，而且风一直在把热量循环到全球各处。一颗被近旁的太阳加热的行星在太阳下山之后会冷下来。金星不会。

云层让金星变成了一张白纸，天文学家用水来填补它，因为地球上的云就是水。一代又一代人把金星想象成一个温暖、潮湿、热带的世界，薄雾下面有沼泽或海洋。那些云滴其实是硫酸，金星上几乎完全没有水。

1932年，大约你的曾祖父母出生的时候，沃尔特·亚当斯和西奥多·邓纳姆把加利福尼亚的威尔逊山望远镜对准了金星。他们把它的光按波长从短到长展开。那就是光谱，在光谱里每种气体都会印下自己独特的暗条纹。

他们发现了高压下的二氧化碳。这个答案在照相底片上躺了三十年，而书本上的丛林一直留到了现在。

把一切拼凑起来的是天文学家卡尔·萨根，刚从芝加哥大学获得天文学博士学位。1961年，他论证说，所有这些二氧化碳正在把热量关住，金星是在被烘烤而不是被蒸煮。第二年，一个叫"水手2号"的航天器飞过了金星，把仪器对准了它。测量结果完全吻合。

在金星着陆是苏联的项目，而且十年来进展一直很艰难。金星7号在1970年用降落伞着陆，在电池耗尽前传输了23分钟数据。金星13号的设计寿命是32分钟，它坚持了127分钟。它传回了火山岩的广角全景照片，它的麦克风捕捉到了金星上的风——另一个世界上记录到的第一个声音。

在所有这些之前，早就有人当场抓住二氧化碳的小辫子了。1856年，尤尼斯·牛顿·富特把装有不同气体的玻璃圆筒放在阳光下。装二氧化碳的那个升到了52°C（125°F），比其他的高，而且"冷却的时间长得多"。富特没有在奥尔巴尼的科学会议上宣读自己的论文；一位来自史密森尼学会的同事替她读了。

她的设备就是两个罐子和一个阳光明媚的下午。你的也是。

⚠ 醋和小苏打会非常热情地冒泡。在水槽里混合，跟一个不介意混乱的大人一起。

富特有纯净的气体和一个漫长的下午，所以她的温差很大。你的会小一到两度，而第二次读数才是决定性的。二氧化碳在阴凉处散热应该更慢。那是金星永远在做的那一半。

太阳离水星更近，而且永远会这样。水星的中午确实很猛烈。然后太阳落山，水星把那些热量全部交还给了太空，因为没有任何东西挡路。

金星有东西挡路。每一束离开它地面的长波都遇到同一个拥挤的操场——二氧化碳，被接住，被抛出，大约一半的时候被扔错了方向。几乎没有一束能一次就逃出去，所以地面只能慢慢爬升，直到足够多的热量逃出去为止。

这一切都不神秘。你头顶上同样的接住和抛出让地球比光秃秃的岩石大约暖和33度，这就是你生活的世界和一个冰冻的世界之间的区别。水星留不住它的热量，金星放不走它自己的。`
    },
    hero: `images/why-venus-is-hotter-than-mercury/7b9c044621.webp`,
    images: [`images/why-venus-is-hotter-than-mercury/6dedddb5b3.webp`, `images/why-venus-is-hotter-than-mercury/346a37f3eb.webp`, `images/why-venus-is-hotter-than-mercury/a2092f73ae.webp`],
  },
  {
    id: `why-we-cannot-feel-the-earth-spinning`,
    category: `physics`,
    date: `2026-08-05`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why We Cannot Feel the Earth Spinning?`,
      zh: `为什么我们感觉不到地球在转？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `如果你站在赤道附近，你正以每小时一千多公里的速度被地球带着飞奔。为什么你什么都感觉不到？`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `站在外面，什么也不做。如果你在赤道附近，你正以每小时一千多公里的速度被带着向东移动，比大多数客机飞得还快。没有东西呼啸而过。没有东西倾斜。把一个球垂直向上抛，它落回你手里，而不是一公里后面。那些坚持说地球不动的古代天文学家并不蠢。他们忠实地报告了身体告诉他们的信息。

你身体里没有任何东西能探测到运动。你身体里的一切都能探测到运动的变化，而一颗自转的地球几乎不改变任何东西。

坐在拉上窗帘的火车上，试着判断你开得多快。你做不到。你能感觉到火车启动，你能感觉到它刹车，你能感觉到每一个转弯，但一段匀速的平稳行驶跟在车站里站着的感觉完全一样。

这不是火车的缺陷。在一个封闭的盒子里，没有任何东西能测量自己的速度，也就是它运动的快慢和方向。没有任何实验能告诉你答案。

你总能探测到的是加速度：速度或方向的任何变化。你的内耳会报告它，你的胃会报告它，桌上的一杯水也会通过晃动来报告它。

物理学家这样描述：每一次测量都是在某个参照系中进行的——也就是你在测量时当作不动的那个东西。选火车作参照系，站台就飞速掠过。选站台作参照系，火车就在动。

所以有趣的问题不是地球转得有多快。而是你站的地方，地球的运动每时每刻在变化多少。

圆周运动确实算作方向的改变，所以一颗自转的地球确实在给你加速，而且确实有一个真实的效应可以寻找。只是它比速度所暗示的要小得多。

地球一天转一圈，从地心到地表是6371公里（3959英里）。在赤道，这算出来是每小时1670公里（1040英里），这个数字确实大得惊人。

但你绕行的这个圆也大得惊人。绕这么大一个东西转一圈需要整整一天，所以你行进的方向变化得非常非常缓慢，而缓慢的变化就是温和的变化。

这种温和转向的结果是一个微弱的向外趋势，叫离心效应——跟汽车转弯时把你甩向车门的那个力一样。在一颗自转的地球上，它跟重力对抗，让你变得微微轻了一点。

一个四十公斤的孩子在赤道比在两极轻多少。

两百克，大约是一个苹果的重量。它是真实的，用实验室的天平可以测出来，但绝对不可能感觉得到。

这是另一半，也是人们会忘记的那一半。你不是唯一被带着转的东西。地面是，空气是，你手里的球是，每一片云、每一只鸟也是。

一个垂直向上抛的球离开你的手时已经以每小时1670公里（1040英里）的速度向东飞行了，因为你的手就是。球在空中的时候，没有东西消除那个水平方向的运动，所以它落下来时恰好落在它出发的地方。

地面，向东飞行。向上，再落下来。两者一起向东运动。



地面，向东飞行
向上，再落下来
两者一起向东运动

⌃球保留了你的手给它的水平速度。你也保留着同样的速度。你们俩都没有感觉到对方在动。这就是为什么什么都不会发出声响。没有时速一千公里的大气，因为大气层也在跟着星球一起转。没有任何东西被甩在后面，所以没有任何东西可以推挤。

"一架直升机可以悬停在空中，让地球在它下面转到目的地。"

这个想法很美妙，而且真的有人提出来。问题是，一架停在地面上的直升机已经以跟其他一切相同的速度向东运动了，起飞不会改变这一点。

它升起来的时候仍然带着向东的运动，进入同样带着向东运动的空气里，所以它始终停留在同一块地面的正上方。要到一千公里外的城市，它必须飞过去，就好像地球根本没动一样。

同样的道理适用于一艘正在航行的船，这正是伽利略在1632年提出的观点，大约十三代人以前，这个论证终于回答了那个反对意见。从一艘平稳行驶的船的桅杆上扔下一样东西，他写道，它会落在桅杆脚下。

他回答的那个反对意见古老而合理。托勒密在二世纪论证说，一颗自转的地球会把鸟和云甩在后面，而一千四百年来没有人能反驳他。

论证不是测量，又过了两百年，仍然没有人能直接证明自转。然后在1851年，莱昂·傅科在巴黎用一根很长的线挂了一个重锤，让它摆动。

一个摆动的重锤没有任何东西推它左右，所以它的摆动方向在空间中保持不变。它下面的地板、建筑、城市、国家都跟着地球在转。

所以摆动看起来在缓慢旋转，速度取决于你的纬度——也就是你离赤道有多远。在极点它需要一天。在巴黎它大约需要三十二小时。

人们排着队来看它。有史以来第一次，一个普通人可以站在一个房间里，看着地球在脚下转动，完全不需要懂任何天文学。

你将在一辆公交车或火车上验证那个船的论证，这是同一个实验，只是交通工具更便宜。

⚠ 全程坐着不动，让大人陪你一起去，用又软又轻的东西。不要在移动的公交车上站起来做科学实验。

匀速行驶时，物体一次又一次落在你脚下，跟你落在厨房里一模一样。你的厨房也在以每小时一千公里的速度移动，所以这不应该让人吃惊，虽然它总是让人吃惊。

刹车的测试才是让结果有意义的东西。只有在那时，也只有在那时，物体才会落在别的地方——因为只有在那时，也只有在那时，才真的有什么东西在变化。

对那些在这件事上犯错的人公平一点，是值得的。他们的论证很直接：如果地球在转，我们会感觉到，我们没感觉到，所以它没转。

前半句是那个错误，而且花了很大的力气才看出来。身体不报告速度。它们报告变化，而一颗一天转一圈的地球几乎不改变你下午的任何东西。

所以下次有人告诉你地球以每小时一千公里的速度在转，你可以同意，然后补充更令人惊奇的部分。你周围的一切都在做完全相同的事，这正是为什么整个过程在没有一根很长的线和一群很有耐心的人的情况下完全无法被察觉。`
    },
    hero: `images/why-we-cannot-feel-the-earth-spinning/0db63d6a82.webp`,
    images: [`images/why-we-cannot-feel-the-earth-spinning/114d35bdee.webp`, `images/why-we-cannot-feel-the-earth-spinning/c25a11555b.webp`, `images/why-we-cannot-feel-the-earth-spinning/c561aafcff.webp`],
  },
  {
    id: `why-we-only-see-one-side-of-the-moon`,
    category: `physics`,
    date: `2026-08-05`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why We Only See One Side of the Moon?`,
      zh: `为什么我们只能看到月亮的一面？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `月亮明明一直在转，为什么我们永远只能看到它的一面？这不是巧合，而是地球花了数十亿年精心调校的结果。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `下一个晴朗的夜晚出门抬头看。月亮上那些暗色的斑纹，排成的图案和上个月一样。你的曾祖父母上学时它们就是这样，最早的天文学家为它们命名时它们也是这样。没有什么东西把月亮固定在原地，那它为什么从来没有翻过身来给我们看看它的背面？

因为它其实一直在转动。月亮在原地稳稳地自转，转速恰好让同一面始终朝着我们。这个匹配精确得不可能是偶然的，而地球就是幕后主使。

坐在你现在的位置试试。举起大拇指放在鼻子前面，然后整个身体转半圈，全程让大拇指保持在鼻子前面。

你的拇指绕着你的头转了半圈，同时它自己也旋转了半圈。开始时指甲朝着你的那面仍然朝着你，而拇指的背面已经转到了对面墙上。要绕着一个物体转圈同时始终展示一个面，你必须边转边自转。

月亮绕地球一圈是一个轨道，月亮每二十七天完成一圈。在这同样的二十七天里，它恰好完成一次自转。永远不转向我们的那个半球叫远侧。

所以月亮确实在转。还需要解释的是那个巧合：两个完全独立的量——自转和轨道——精确地匹配。

引力不是以一个固定的强度伸手的。它随距离减弱，所以任何拉力在物体近端总是比远端略大一些。

月亮的直径是3475公里（2160英里）。它的近侧比远侧整整近了这一个宽度。我们之间的距离是384400公里（238900英里），足够并排放三十个地球。跟这样的距离相比，月亮的宽度几乎不算什么。但引力还是注意到了。

近侧被拉得比月亮中间略紧一些，远侧又更松一些。被从两端不均匀地拉扯，月亮沿着连接它和地球的线被拉出了形状，两端各鼓起一个小包。强端和弱端之间的差异就是潮汐力，跟每天两次把海水推上沙滩的是同一种引力效应。

所以月亮的形状非常轻微地像一个鸡蛋，鸡蛋的一端始终指向地球。这个形状把一颗自转的岩石变成了一颗始终面向一个方向的岩石。

把时钟拨回四十亿年前。年轻的月亮自转比现在快得多，用的是小时而不是星期。

岩石不会你一要求它就立刻改变形状。捏一团油泥，它会慢慢屈服。月亮岩石的行为类似，只是更冷、更僵硬，所以两个小包总是滞后。岩石摩擦岩石还会发热，那种发热就是摩擦力，在悄悄地消耗自转的能量。

所以快速的自转总是把近端小包拖到连线的稍微前方，让它停在我们的最强拉力稍微前面的位置。

现在地球有了可以抓手的东西。引力对最近的物质拉得最用力，而最近的物质就是那个小包，待在偏离连线的位置上。地球把它往回拉，对抗自转。

这个拉力很微弱。但它持续不断，日复一日、时复一小时地拉了数百万年。月亮用自己的形状造出了自己的刹车。

地球 / 地球。小包被拖离连线。小包停在连线上。



地球  地球
小包被拖离连线
小包停在连线上

⌃上图：快速自转把近端小包拖离连线，地球不断地把它拉回来。下图：一旦自转跟轨道同步，小包就不再移动，没有东西可以再拉了。刹车自己关掉了。

一个永远不松开的刹车必须在某个地方停下来。自转减慢了，自转和轨道之间的差距缩小了。

当两者终于匹配时，整个局面改变了。一个每轨道周期转一圈的月亮把同一面朝向地球，所以它的近端小包不再表面上游移。它稳定下来，直接对准我们之间的连线。

地球的拉力现在沿着小包的方向运行，而不是横穿它。不再有东西待在偏离位置上了。向后的拉力消失了，刹车停止。

更好的是，这是一个月亮难以轻易逃脱的位置。把自转推快一点，小包又滑到前面，老样子向后的拉力把它按下去。把它放慢一点，拉力反过来又加速它。这样被捕获的星球叫潮汐锁定。

刹车花了多长时间真正没有定论。估计从几千年到一亿年不等，取决于年轻的月亮有多软。锁定在地球上有眼睛的生物出现之前就早已完成了，它让月亮保持自转，这就解决了一个关于阳光的古老争论。

我们永远看不到远侧。这是一个跟"阳光永远照不到远侧"完全不同的说法。

"月亮的远侧就是暗侧，永远冻结在黑暗里。"

记住月亮每轨道周期完成一次自转。那次自转把每一道陨石坑都带进阳光、再带进黑暗，跟地球的自转对你做的事完全一样。站在远侧的任何地方，你会得到大约两周连续的白昼，然后两周的黑夜。当月亮从这里看完全变黑的那一刻，它的远侧正沐浴在正午的烈日下。

"暗"在那里从来不指没有光照。它指未知，像一片未探索的森林是"暗"的一样。一旦照相机到了那里，天文学家就放弃了这个说法。

所以那个隐藏的半球被照亮的频率跟熟悉的那一半完全一样。隐藏它的是几何学，而搞清楚哪种几何学花了人们出人意料地长的时间。

解释在照片出现之前就早已到来了。1754年夏天，在你的曾曾曾曾祖父出生之前，一位三十岁的柯尼斯堡家庭教师把它推导出来了。伊曼努尔·康德论证说，潮汐拖拽一个自转的星球，逐渐让它减速。他本来是为柏林科学院的一个有奖竞赛写的，后来没有交稿，印在了他家乡的周报上。

它在那里躺了一个又四分之一世纪。1879年，剑桥大学的数学家乔治·达尔文——查尔斯·达尔文的儿子——终于完成了计算。他证明了一个潮汐刹车确实能把一颗卫星的自转磨到跟它的轨道同步，而且同样的拖拽正在延长地球的一天。

拍摄远侧仍然需要火箭。1959年10月7日，苏联在谢尔盖·科罗廖夫领导下建造的航天器绕到了月亮背后，在四十分钟内拍了二十九张照片。它在舱内冲洗胶片，把照片用无线电传回了地球。十七张幸存了下来，颗粒粗糙，完全陌生。康德的推理经受住了检验，而你可以在不离开房间的情况下验证最关键的部分。

你可以用一把椅子和一个便利贴来测量月亮的 trick。椅子是地球，你是月亮，墙上的便利贴是一颗不动的星星。

⚠ 先清理地板，慢慢走。一块被地毯绊倒的月亮可不是什么好实验。

第一圈产生一次自转，椅子在整个过程中只看到你的一张脸。那就是月亮。第二圈不产生任何自转，椅子收集到你的正面、肩膀和背面。从来没有见过哪个月亮有这样的行为。

现在来看那个藏在眼皮底下的细节。锁定在整个轨道上是精确的，但从一个晚上到下一个月夜不是，因为轨道不是正圆。

月亮的轨道是一个椭圆——一个被轻轻压扁的圆。沿着椭圆的近段月亮走得快；沿着远段它走得慢。它的自转，全程保持一个稳定的速度。

所以两者会周期性地步调不一。一个月的一部分时间里，轨道跑在自转前面，边缘以外的一线地方会进入视野。两周之后它落后了，相反边缘以外的一线地方又出现了。月亮似乎在摇晃，像一个极其缓慢的摇头，那个摇晃叫天平动。

把摇晃曾经暴露过的所有条带加起来，总数超过半个月亮。

从地面能看到的一切，全部加起来。

所以我们并不只看到一面。我们看到一个一直在转的星球的百分之五十九，转速恰好隐藏了剩下的部分。地球用近端拉力和远端拉力之间的微小差异把它磨到了那个转速。月亮也一直在回馈，拖拽着我们的自转，延长我们的天。那里的一切都在转，而转动就是隐藏的原因。`
    },
    hero: `images/why-we-only-see-one-side-of-the-moon/af28559308.webp`,
    images: [`images/why-we-only-see-one-side-of-the-moon/89f4609290.webp`, `images/why-we-only-see-one-side-of-the-moon/433f84387d.webp`, `images/why-we-only-see-one-side-of-the-moon/b261b3e233.webp`],
  },
  {
    id: `why-wont-a-wheel-turn-forever`,
    category: `history`,
    date: `2026-08-05`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Wont a Wheel Turn Forever?`,
      zh: `轮子为什么不能永远转下去？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `从八百年前开始，工程师们就设计了一种"永远转动"的轮子，但没有一台成功。这不是摩擦力的问题——问题出在几何学上。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `把一辆自行车倒过来，转动后轮。它能转大半分钟，逐渐减慢，然后停下来。现在想象一下，沿着轮子的边缘用铰链装上一些重物，它们转到下半圈时甩出去，转到上半圈时收回来。不管那个轮子朝哪个方向，它总有一侧重一侧轻，所以它应该永远转下去。工程师们已经画了八百年的图纸，但没有一台真正转动过。是什么阻止了它？

没有什么东西阻止它，这才是奇怪的部分。那个轮子完全允许转动，而且通常确实会转动——一次。然后它就停住了，再也不动了。原因藏在圆圈的顶端。

从中世纪开始，人们就在追逐永动机：一台永远靠自己运转、不需要任何输入的机器。这可能是工程史上被测试过的最经久不衰的不可能的想法，而最受欢迎的设计几乎没有改变过。

一个轮子绕着一根轴——穿过它正中的那根棍子——转动。边缘周围挂着用铰链连接的重锤。往下转时，每个重锤向外甩开，远离轴。往上转时，它折回贴在边缘上。那就是一个不平衡轮，设计成重的那一侧始终是下落的那一侧。

现存最早的图纸藏在一本中世纪的笔记本里。维拉·德·奥内库尔，一位法国大教堂建造师，大约在1230年画了它，工程师们此后五个世纪一直在抄他的手稿。他的轮子有七个重锤，他坚持认为数量必须是奇数。他说，有七个的话，始终有四个重锤在下落，只有三个在上升，所以轮子永远不可能平衡。

维拉数错了东西。但每个抄他图纸的人都始于一个合理的想法：放得更远的重物比收在里面的重物效果更大。那部分完全正确，值得先验证一下。

把一本厚重的书贴在胸前，然后伸直手臂把它举到远处，手臂不要弯。书没有增加一克。你的肩膀已经在抱怨了。

那就是杠杆原理：一个重物离它绕着转的点越远，它的转动效果就越大。

从轴到重物的距离有一个名字：半径。转动效果等于重量乘以半径。一枚放在30厘米（12英寸）半径上的硬币，推力是放在10厘米（4英寸）半径上的同样硬币的三倍。

所以建造者们对杠杆的理解是对的。把轮子冻结在任何一个瞬间，甩出去的重锤确实比收回来的那些拉力更大，你拍的任何一张照片都能证明这一点。

问题从来不会出现在照片里。它出现在你跟踪一个重锤走完整个一圈的时候。

跟踪一个重锤走完一圈。它从顶部开始，沿着右侧往下，绕过底部，爬上左侧，回到顶部。一切回到了它开始的地方。

所以重锤结束时的位置恰好是它开始时的位置。它每下降一厘米，也要上升一厘米。不是大约。是恰好。

沿着右侧下降时，重锤甩在30厘米（12英寸）的半径上。从顶部到底部是两倍的30，所以它下降了60厘米（2英尺）。

爬上左侧时，它收在只有10厘米（4英寸）的半径上。那个圆更小，整个上升只抬高重锤20厘米（8英寸）。

下降60，上升20。一圈下来必须收支平衡，所以还有40厘米的上升不知去向了。

它们发生在顶部和底部，而且都是向上的。

看顶部。重锤到达时收在里面，离轴10厘米高。它甩出去，现在离轴30厘米高。在圆圈的顶部向外甩意味着上升，轮子要为它付出20厘米。

底部是完全一样的事件倒过来。重锤到达时甩在外面，离轴30厘米低。它收进来，只悬在10厘米以下。在底部向内收又抬高了20厘米。

顶部20，底部20，左侧上升20，对一次下降60。

1. 顶部甩出去：上升20厘米。2. 沿右侧下降：下降60厘米。3. 底部收进来：上升20厘米。4. 爬上左侧：上升20厘米。



1  2  3  4
1 顶部甩出去：上升20厘米
2 沿右侧下降：下降60厘米
3 底部收进来：上升20厘米
4 爬上左侧：上升20厘米

⌃一个重锤，一圈。三次小上升，一次大下降，它们完全匹配。三百年的精巧铰链，每一个圆圈都在它们身上完美闭合。你可以把那些甩动移到圆圈的任何位置。让重锤在更低的地方甩出去，顶部的上升就缩小了。但下降也同样缩小了，因为重锤在宽半径上停留的时间变少了。把任何人画过的任何铰链、摇臂、斜坡或弹簧的排列都算一遍。它们都得到同一个答案：零。

不过如果你还是造一台，确实会有事情发生：松手之后，轮子通常会摆动一段才停下来。那个单一的动作让几个世纪以来的人们深信不疑。

每一个物体都有一个重心，一个所有重量都好像集中在那里的点。不均匀地挂着重锤，那个点就待在轴的一侧。一松手，轮子就滚动，直到那个点尽可能地低。没有更低的地方了，所以它停了。

那是一次下降，用完就没了，就像一个弹珠滚进凹槽里。

然后还有摩擦力，两个表面互相滑动时的拖拽。它悄悄地结束了你倒转的自行车轮子的转动，而且每当一台永动机让人失望时，人们就把它当作借口。

"它停下来只是因为摩擦力。在太空里，没有东西摩擦，它就会永远转下去。"

在有任何东西摩擦之前，总和就已经是零了。完全光滑的轴承什么也改变不了，因为重锤上升的距离仍然等于下降的距离。在太空里用手推着转，是的，它会继续转。但它从来没有一次自己加速过。让它提起一个回形针，它最终会慢下来停下来，因为提起意味着上升，而这个轮子已经没有多余的上升空间了。

所以轮子得到一次推动，用它找到最低点，然后停下来。这就引出了一个尴尬的问题：曾经有人怎么让一台在密封的房间里一直转动的？

1717年，在你的曾曾祖父出生之前很久，约翰·贝斯勒住在德国卡塞尔的一座城堡里，是一位收集机械的王子的客人。他的房间里立着一个巨大的轮子，直径3.6米（12英尺），用蜡布包裹着，谁也看不到里面的机构，它自己在转动。目击者描述了大约八个重锤依次轻柔地落下，一个接一个，总是朝着轮子转动的方向。贝斯勒只说他的发明永远达不到平衡，平衡是一个长词。

王子让人把窗户封死、门仔细锁好，然后把自己的火漆封印按在上面。几周后封条被打开，轮子还在转。

与此同时在伦敦，解释已经发表了。约翰·德萨古利耶在1721年告诉皇家学会——英国科学家聚会的地方——一个由下落重物驱动的机器要持续运转，就必须不断降低它的重心。没有哪个轮子能永远降低它，因为轮子会转回来。他在他们面前演示了这一点，几乎没有人在乎。一个德国城堡密封的房间里发生的故事比算术好听多了。

1727年，贝斯勒的女仆安妮·罗泽因·毛尔斯伯格逃跑了，她坦白了一切。那些轮子一直是从隔壁房间用手转动的：有时是她，有时是贝斯勒的妻子或兄弟，有时是贝斯勒本人。

墙后面一直有一个人。德萨古利耶是对的，他的论证小到可以在厨房台面上验证。

你要造一个故意不平衡的轮子，然后用一把尺子让不平衡消失。

⚠ 一支削尖的铅笔穿过纸板，下一根手指头就遭殃了。让大人来戳，底下垫一条毛巾。

第三步中，硬币每次都落在底部，十次都是。你的圆圈有一个最喜欢的位置，它总能找到，就像维拉的轮子一样。

第四步中，它停在任何位置。一枚硬币在10厘米半径上平衡了两枚硬币在5厘米半径上，因为一乘十和二乘五得到同样的数字。

这一点值得好好想想，因为有很多普通的轮子确实整天在转，没有人推。

水车就是同样的机器。水桶挂在它的边缘，装满水时重的那一侧往下转，排空水时轻的那一侧往上转。它总是重的那一侧在下落，从早到晚都在工作。

轮子不是精巧的部分。看水。它从桶底离开，自己再也不爬回去。是轮子外面的什么东西把它抬上去的：阳光从海洋里蒸发了它，风把水汽带到内陆，雨把它降到了山上。天气把它送到了那里。

所以答案从来不在铰链里。那个轮子抬起的每一个重物，都必须自己抬自己，而它没有东西可抬。你倒转的自行车是同一台机器的诚实版本。它靠你手给的那次推动运转，推动用完了就停下来。

贝斯勒需要一个人在墙后面。水车需要雨。在每一个不停转动的轮子背后，都有某个看不见的东西在做上升的工作。`
    },
    hero: `images/why-wont-a-wheel-turn-forever/7dcde2db9f.webp`,
    images: [`images/why-wont-a-wheel-turn-forever/5d947e2924.webp`, `images/why-wont-a-wheel-turn-forever/12084b8dad.webp`, `images/why-wont-a-wheel-turn-forever/04332aa09d.webp`],
  },
  {
    id: `why-you-cannot-breathe-and-swallow-at-once`,
    category: `biology`,
    date: `2026-08-05`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why You Cannot Breathe and Swallow at Once?`,
      zh: `为什么不能同时呼吸和吞咽？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `为什么你没法一边喝水一边呼吸？你的喉咙里有一个巧妙的活门，吞咽的瞬间它就把气道关上了。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `喝一口水，注意你的呼吸。它停了。不是你故意的，也不长，但你有生以来每咽一次的那大约一秒里就是这样。猫舔水的时候不需要这么做。你刚出生时也不需要，这就是为什么你小时候能一边吃奶一边喘气。后来有什么东西变了。

空气和食物在你的喉咙里共用一个腔室，吞咽的方式就是暂时把气道口封死。

在你嘴巴后面、鼻子下面有一个单独的开口腔，叫咽。你呼吸的一切都经过它才能到达你的肺，你吃的一切都经过它才能到达你的胃。

在底部，腔室分成前后的两根管子。前面那根是气管，通往肺部的有软骨环的硬管子。后面那根是食道，通往胃的软管。

所以这是一个十字路口，而不是一股各自独立的路。从鼻子来的空气必须穿过食物的路线，吞咽的食物必须穿过空气的路线，都在同一个小小的空间里。

摸摸你脖子的前面。你手指下面那条硬埂是气管的顶部，它上面那个凸起是喉——容纳声带的软骨盒子。在成人身上宽度大约4厘米（1.5英寸）。

吞咽不是单一的动作。它是一连串快速连续的几个阶段，一旦开始就自动触发全部，而你不能中途改变主意。

首先舌头向上向后推，把嘴里那一口推向喉咙。同时软腭——你上颚后部的柔软部分——抬起，封住通往鼻腔的开口，不让任何东西往上冲。

然后喉部向上向前拉。把手指放在那个凸起上然后吞咽，你能感觉到它移动：它上升超过2厘米（0.75英寸），然后又回来。

从嘴巴来 / 从鼻子来 / 到肺部 / 到胃。盖子盖在前边的管子上方。



从嘴巴来  从鼻子来
到肺部  到胃
盖子盖在前边的管子上方

⌃两条路线，一个腔室，一个盖子。吞咽的方式是前边的管子暂时关闭，所有东西从它上方通过。喉部上升时它缩到舌根基部的下方，一片叫会厌的软骨叶片像盖子一样折叠盖在开口上。那口食物滑过关闭的盖子，进入后边的管子。

只要盖子还关着，就什么也吸不进去，这就是全部的答案。医生把由此造成的呼吸间隙叫吞咽暂停，通常持续大约一秒钟。

新生儿连续吃奶很多分钟，不可能全程憋着气。所以婴儿的喉咙是按照完全不同的方案建造的。

在很小的婴儿里，喉部位置高得多，升到舌头后面，接近于跟口腔后部的软腭锁在一起。这形成了一条从鼻子直接通往肺部的密封通道，不穿过食物的路线，而是从它旁边经过。

奶从那条通道的两侧流下到达胃部，而空气继续不受干扰地通过通道。哺乳动物幼崽普遍都有这种安排，这就是为什么小羊或小猫能一边吃奶一边呼吸。

大约从三四个月开始，人类的喉部开始下降，并且持续下降好多年。随着它下降，锁扣断开了，十字路口形成了，吞咽暂停到来了。

下降的喉部在它上方留下了一个大得多的开空腔，而那个空腔是一个共振腔：它把你声带发出的嗡嗡声塑造成可辨认的元音。

一个更大、更可调的腔体能发出多种多得多的声音。这是人类能清晰发出""衣""乌""啊""的一个原因，也是说话对我们来说毫不费力、对黑猩猩来说完全不可能的部分原因。

这个取舍——用说话能力换窒息风险——是由维克托·内格斯提出的，一位花了几十年比较整个动物王国喉咙结构的伦敦外科医生。他在1949年发表了他那部伟大的调查报告，大约是你的曾祖父母还年轻的时候。

此后事情变得更复杂了，而且以一种值得了解的方式。2001年，特库姆塞·菲奇和一位同事发现了狍子和黇鹿的永久性下降喉部，而这两种动物都不说话。

在鹿身上，下降延长了管道，降低了吼声的音调，让鹿听起来比实际体型更大。所以低喉部不是说话能力的证据。诚实的立场是：它极大地帮助我们说话，但不能证明说话是它出现的原因。

"食物走错了道。"

没有"错道"可走，因为顶端没有两根管子供你选择。只有一个腔室、一个盖子，你吞咽的一切都在通往后管子的路上经过那个关闭的盖子。

窒息是一次时机失误，不是走错了弯。笑、说话或在吞咽过程中吸气，导致盖子该关的时候开着，所以食物进入了气管。咳嗽正是为清除这个而存在的，而且通常管用。当它不管用时，大多数人知道的那种急救方法是由亨利·海姆利克在1974年发表的——这是一件应该从大人那里好好学的本事，不是从一段文字。

你将测量自己呼吸中的间隙，然后用两根手指找到盖子关闭的确切时刻。

⚠ 吞咽普通的水，坐直。永远不要躺着做这个实验，嘴里不要塞满食物，如果咳嗽就停下来。不要故意在吞咽过程中吸气。

间隙接近一秒钟，而且完全可靠。没有人能穿过去吸气，再怎么努力也不行，因为整个序列没有提供任何绕过盖子的机制。

一小口水咽下去分两三次才算完，这个结果确实让人吃惊。你的喉咙把一口水分成适合每次一次推送走完的份量，完全不用征求你同意。

几乎没有其他动物接受了这笔交易。大多数哺乳动物保留了那条独立的通道，在整个进食过程中持续呼吸，从未发展出接近我们多样性水平的语音。

我们放弃了每只小猫都有的安全功能，换来了一根能在一分钟内塑造上百种不同声音的喉咙。食物窒息对人类仍然是一种真正的危险，而对猫来说则不是。

所以下一口水咽下去中间的那次停顿值得你注意。它是让说话成为可能的那套安排所收的价格，以一秒一期分期支付，每天数百次。`
    },
    hero: `images/why-you-cannot-breathe-and-swallow-at-once/9c33010b81.webp`,
    images: [`images/why-you-cannot-breathe-and-swallow-at-once/6ffc92e6cf.webp`, `images/why-you-cannot-breathe-and-swallow-at-once/893939a4ed.webp`, `images/why-you-cannot-breathe-and-swallow-at-once/8d9ac51b91.webp`],
  },
  {
    id: `why-you-cannot-comb-a-hairy-ball`,
    category: `history`,
    date: `2026-08-05`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why You Cannot Comb a Hairy Ball?`,
      zh: `为什么你没法梳理一个毛球？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `你不可能把一个毛球上的毛全部梳平，不留一缕翘起来。这跟耐心无关——这是一个被证明了的数学定理。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `拿一个圆滚滚的、毛茸茸的东西——一个直径约6.7厘米（2.67英寸）的网球就行。把所有的毛都梳得贴平在表面上，全部躺平，不要分缝，不要任何地方留下旋涡。你梳得差不多了就会还剩下一缕。换个方向重新来，又会在别的地方留下一缕。这不是缺乏耐心。这做不到，而且有证明。

有些事实只取决于一个东西的形状，不取决于你有多聪明。球是错的形状，甜甜圈是正确的。

把你正在做的事情仔细写下来，因为精确的措辞就是答案所在。在表面的每一点上，你都要选择一个毛发倒下的方向。

一个带有大小的方向叫矢量，而梳毛就是在每一点上放一个矢量，全部贴在表面上而不是竖起来。

还有一个要求，也是重要的一个。方向必须在你穿过表面时平滑地变化：相邻的毛发必须指向几乎相同的方向，没有突然的跳跃。数学家叫这连续。

一个旋涡违反了这个规则。站在旋涡的中心，你周围的毛发同时指向所有方向，所以那个精确的点上没有一个毛发可以指的方向。

所以问题变得尖锐了：有没有一种方法可以在一个球面上选择方向，平滑进行，没有一个点定不下来？

在玩球之前先试试更简单的。在纸上画一个圆，在圆上的每个点放一个箭头，每个箭头都沿着圆顺时针方向。

这完美地奏效了。每个箭头都沿着线，每个跟邻居几乎完全相同，而且圆上没有任何一个点方向失效。

现在试试甜甜圈的表面，数学家叫它环面。把所有的毛沿圈圈方向梳，一个跟着一个鼻子对尾巴，到处都行得通。一个带毛的甜甜圈梳得平。

这应该已经让人觉得奇怪了。甜甜圈不比球简单，也不比球更光滑。它只是不同的形状，而这个差异结果就是一切。

现在来球。从北极开始把每根毛向南投，让它们像水从圆顶流下一样全部流向赤道。

这除了一个地方以外畅行无阻。在北极那些毛同时从所有方向到达，堆积成一个旋涡。

试着把下半部分往北梳来修正，旋涡只是移了位。把它们都沿地球仪的赤道梳成一个旋转 tops 的样子，两头各出现一个旋涡。任何人尝试过的每一种排列至少留下一个。

一个环：总能行得通。一个球：每次都有旋涡。



一个环：总能行得通
一个球：每次都有旋涡

⌃一个环让每个箭头永远跟着前面的那个。在一个球上，箭头最终必须跟自身碰头，总有什么东西要让步。每一次尝试都失败，当然不是证明。很多事看起来不可能，直到有人找到窍门。让这个不同的是，有人证明了窍门不存在。

"你只是还没找到正确的梳法。"

这个问题被彻底解决了。1912年，大约五代人以前，卢伊茨·布劳威尔证明了球面上不存在平滑、完整的梳法。不是困难也不是没发现：是不可能的，就像奇数不可能是偶数一样。

这个证明最强的地方在于它没有假设什么。它没有说头发的事，梳子的事，或多努力的事。它只用了表面的形状，这就是为什么甜甜圈逃过一劫而球永远逃不过。
 ·
结果正式的名字叫毛球定理——一个已经被证明、没有任何可能例外的命题——也是数学里比较好的名字之一。它属于拓扑学：研究一个形状在拉伸和弯曲但不撕裂时什么性质保持不变的学科。

拓扑学也解释了甜甜圈的谜团。对拓扑学家来说甜甜圈和马克杯是同一个物体，因为任意一个都可以在不撕裂的情况下捏成另一个的形狀。球确实是完全不同的东西，因为它没有洞。

亨利·庞加莱早在1885年就对球得出了同样的结论，当时他研究的是一件看起来完全无关的事：流体的行为。你梳不掉的那撮旋涡和台风的眼是同一个物体。

这个联系给了定理一个可以在天气图上验证的结果，也是数学之外的人们会关心的原因。

想想地球上每一个点的风，忽略任何上下运动，只保留它沿地面吹的方向。那就是一个球面上每个点的方向，平滑变化，恰好就是一种梳法。

所以它不可能完整。在4万公里（2.5万英里）的地球周长上，每一刻都至少有一个点的水平风为零。那就是龙卷风安静的中心的样子。

这个大观念比这个证明古老得多。莱昂哈德·欧拉在1758年发现，任何由平面组成的多面体都遵循一条连接顶点、棱和面的规律，不管那个形状看起来什么样。

对一个立方体的欧拉计算：顶点减去棱加面。

用金字塔、足球或切割钻石试，每次你只要形状没有贯穿的洞，结果就是二。打一个洞，结果就变成零。形状决定一切，重新排列那些面改变不了它。

你要把你能想到的每一种梳法都试一遍，发现旋涡跑跑跑但就是不肯消失。

⚠ 在你被允许画画的球上用记号笔，先问一下大人。毛茸茸的水果可以用来梳，但之后又不太适合吃。

每次尝试你的旋涡数量会变，但永远不会是零。有些排列给出一个旋涡，有些给两个，执着的人能做出好几个。

甜甜圈才是让人心服口服的地方。它几乎不费力气，一次就成功，证明了困难从来不在于你的梳法。

大多数不可能的事是不可能因为还没有人足够聪明。这个是另一种不可能，这个区别值得记住。

毛发的事不重要。梳子的事不重要。决定是否答案的唯一因素是表面有没有一个洞，而网球没有。

所以脑后那撮翘起来的头发不是运气不好或者理发师不行。那是一个定理，坐在头皮上，房间里的每个人头上都有一个。`
    },
    hero: `images/why-you-cannot-comb-a-hairy-ball/a2f714c2c6.webp`,
    images: [`images/why-you-cannot-comb-a-hairy-ball/5ab66b3826.webp`, `images/why-you-cannot-comb-a-hairy-ball/5a17cae6b5.webp`, `images/why-you-cannot-comb-a-hairy-ball/2335203a19.webp`],
  },
  {
    id: `why-you-cannot-remember-being-a-baby`,
    category: `history`,
    date: `2026-08-05`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why You Cannot Remember Being a Baby?`,
      zh: `为什么你记不得婴儿时的事？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `婴儿不是记不住东西——他们记得，而且是在长大过程中被迫忘掉的。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `你学会了走路，学会了说话，认识了家人，过了第一个生日并且大概还过得很开心。两年的扎实努力，里面却什么也没有留下来。没有一个房间，没有一张脸，没有一个下午。明显的解释是婴儿还不会记事情，这倒是整齐。但它也是错的，而证明它的实验用到了一条绑在脚踝上的丝带。

那些记忆确实被制造过。它们持续了数周，而成长中的大脑里的什么东西逐渐把它们几乎全部抹掉了。

两个月大的婴儿回答不了问题，所以很长时间里没有人能知道他们记住了什么。然后卡罗琳·罗维-科利尔，一位美国心理学家，想出了不用语言提问的方法。她从1969年开始，大约你的祖父母还在上学的时候。

她把婴儿放在一个大约30厘米（12英寸）高的彩色悬挂玩具下面，用一根丝带把玩具和一只脚踝连起来。踢一脚，玩具就会晃动。每个婴儿几分钟内就发现了这个，然后开始欢快地踢。

然后她把丝带拿走，几天后回来，把玩具挂着不动。记住的婴儿立刻开始踢。忘掉的婴儿躺在那里看着。

两个月大的记住一两天。六个月大的记住大约两周。更大的婴儿记住的时间更长，而且每个婴儿储存的东西都是关于某个特定下午的真实信息。

所以记忆存在。无论你的记忆发生了什么，都发生在记忆被制造之后，这就彻底改变了问题的方向。

你小时候学到的有些东西仍然跟你在一起。走路、咀嚼、握勺子、理解脸是什么都是早期学的，一个也没有丢。

消失的那种不同。情景记忆指一段带有时间和地点的特定情节——一个下午，一个房间，一次发生过的事。那就是你够不到的那种。

情节是由一个埋在脑子两侧的卷曲结构组装和归档的，叫海马体。它大约4厘米（1.5英寸）长，形状像海马，这正是它名字的意思。

海马体由神经元——在脑信号中起传导作用的分支细胞——组成。细胞是构成身体的最小生命单位。

一段记忆是特定一组神经元之间特定连接的模式。没有任何东西记在纸上；模式就是记忆。

这就是麻烦开始的地方。一个连接模式只有在连接保持不变的情况下才有用。

你身体的大部分细胞很早就停止产生某类新细胞了。海马体不。它不断产生全新的神经元，而且在婴儿体内速度极快。

制造新的脑细胞叫神经发生，虽然"新细胞生长"说得更直白。每一个新神经元都必须接入现有的回路，而接入就意味着改变那些已经在那里、已经有意义的连接。

所以婴儿的海马体是在把记忆归档到一个每周都在重建的柜子里。那个生日被模式被一帮对生日一无所知的新来者编辑，最终剩下的部分少到找不到了。

2014年一个加拿大团队直接测试了这一假设，他们的结果是这个观点被认真对待的原因。用小鼠实验，他们在记忆形成后加速了成年小鼠的新细胞生长，那些成年小鼠忘掉了本来会记住的东西。

然后他们反过来做了。在小鼠婴儿身上，这个速度天然就极大，记忆通常消失得快，他们把生长速度放慢，年幼的小鼠保住了本来会丢掉的记忆。

一个记忆，一个模式。新细胞，旧模式丢失。



一个记忆，一个模式
新细胞，旧模式丢失

⌃记忆是连接的模式。新到达的细胞必须接入，而接入就重写了已经在那里的东西。新细胞生长不是唯一的嫌疑人。恰当地归档一段经历还需要语言来描述它，以及一种"你是一个有事情发生在你身上的人"的自我意识。两者都在两到四岁之间慢慢到来。

整个领域里最奇怪的发现是关于记忆什么时候消失的，而且不是你猜的那样。很小的幼儿能记得自己很小的时候的事。

帕特里夏·鲍尔和一位美国同事用耐心的方式证明了这一点。在2014年发表的研究中，他们记录了三四岁儿童谈论最近发生的事，然后多年以后回来问同样的孩子关于同样的事。

这些孩子对自己三岁材料还记得多少，从一百件事里算。

五岁、六岁和七岁的孩子还记得大部分。八九岁的孩子忘掉了一半以上。记忆不是开始就不在的。它们存活了多年然后消失了，在一个没谁还认为自己是婴儿的年纪。

那个消失有一个专门的名字叫童年失忆症，而在全世界成年人最早的真实记忆通常在3.5岁左右。

"婴儿还记不住事情。"

这篇文章的每一点都在反驳这句话，从两个月開始的婴儿踢一周没见过的悬挂玩具说起。婴儿编码事件，保留事件，并根据事件行动。

这个观点之所以持久，是因为第一个解释童年失忆症的人。大约1900年，西格蒙德·弗洛伊德命名了这个空白，论证说心灵故意把早期的材料埋藏起来，把它藏起来而不是弄丢了。这个框架——记忆存在但被锁住——主导了这门学科几十年，而且从未被任何证据支持。真相被证明没那么戏剧性，也奇怪得多：它们先被建成，然后逐渐被拆开。

现在还有一场关于一个剩余的可能的争论在进行，值得了解一下因为确实还没有定论。最近用婴儿脑部扫描仪做的研究表明，有些早期记忆可能被编码了，只是后来无法访问了，而不是被摧毁了。

如果这个站得住，弗洛伊德的部分观点就会因为完全不同的原因被挽救。还没有人给出定论，而这就是诚实的立场，而不是整齐的结局。

你将在一组人身上测量童年失忆症的边界。花一个下午，产生一个可以跟发表的数据比较的真实数字。

⚠ 录音前征得同意，让人跳过不想回答的问题。有些早年的记忆是悲伤的，谁也不欠你他们的故事。

大多数组的数据落在3.5岁左右，跟上千人的大规模研究数据吻合。你大概也会发现一个人坚称自己记得一岁时的事，对这件事温柔一点是应该的。

照片的问题是实验最尖锐的部分。一个反复被讲的故事，或者反复看的照片，会从内部产生一种感觉起来完全像记忆的东西，而它其实是很晚才组装起来的。

有一种被骗的感觉是很自然的，好像两年被删掉了。没有。那些年里所做的一切仍然在，在做它的工作。

你能读懂这篇文章是因为你在记事之前就做了语言工作。你不用想就能走过一个房间。你不到一秒钟就能认出你爱的那些人。那些都不是以情景方式储存的，所以情景消失的时候它们一个也没有丢。

消失的是日记，不是教育。而它消失是因为你的那部分还在建，一个过程不能增加哪怕一个新细胞而不打乱已经写好的页码。`
    },
    hero: `images/why-you-cannot-remember-being-a-baby/809444ea5e.webp`,
    images: [`images/why-you-cannot-remember-being-a-baby/13a2477b3b.webp`, `images/why-you-cannot-remember-being-a-baby/6c07efc796.webp`, `images/why-you-cannot-remember-being-a-baby/4d10d9f78f.webp`],
  },
  {
    id: `why-you-cannot-tickle-yourself`,
    category: `biology`,
    date: `2026-08-05`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why You Cannot Tickle Yourself?`,
      zh: `为什么你没法挠自己痒？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `为什么自己挠自己就不痒？你的大脑在你动手之前就预测到了那种触感，把它减掉了。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `等一个朋友用一根手指慢慢地沿着你手臂内侧往上爬，他们还没到一半你就已经扭来扭去了。自己来，以完全相同的速度、沿着完全相同的路线，一点反应都没有。同一根手指、同一处皮肤、同样的慢爬。你的手臂没办法知道手上是谁的手。那么做决定的是什么，它又怎么提前知道的？

答案不在你的手臂里。它在你动手之前你的大脑做出的一个预测里。

两位美国心理学家注意到"挠痒"这个词悄悄地涵盖了两种不同的感觉。斯坦利·霍尔和阿瑟·阿林在1897年给它们分别起了名字，那时你的曾曾祖父曾祖母还是被挠的孩子。

第一个是克尼瑟米斯，某种东西碰到你皮肤时那种微微发痒的感觉。一根头发落在你脖子上就是那种感觉。一只蚂蚁在你脚踝上闲逛也是。你会不由自主地自己去挠，没有人会笑。

第二个是加腊莱西斯，就是有力的手指在你肋骨、脚底或腋下挠的那种更深层的痒。那个让你尖叫、打滚、求饶。两个名字都别扭，我们就叫它们"羽毛型"和"肋骨型"吧。

现在马上两种都在自己身上试一下，不用离开椅子。一根手指轻轻地拖过另一只前臂内侧，越轻越好。然后把手指戳进自己的肋骨。羽毛型几乎什么都不是。肋骨型更是什么都不是。

所以无论什么挡住了痒，它不在乎来的是哪种。两种都取消。这就把调查方向从皮肤指向了你手移动的指令来源。

你每次有意识地移动，大脑就发出一个运动指令。那是一束沿着神经纤维传到肌肉的订单，告诉它们要用力多少。

令人惊讶的事情发生在指令发出的路上。一份副本被剥离出来，横向送到一个没有任何肌肉可动的地方。

那个地方是小脑，一个密实的、皱巴巴的球，塞在大脑后部下方。它大约重154克（5.5盎司），跟一个小苹果差不多，大约是整个大脑的十分之一。以它的尺寸来说神经元密集得不可思议——神经元是你全身信号传导的分支细胞——它需要一个不剩。

你脑袋里每五个神经元就有四个待在那个小小的球里。

小脑拿到那份副本，做出了一件奇怪的事。它提前计算出对皮肤的后果。研究人员把那套机器叫前馈模型，把它的答案叫预测。把这个预测想象成一个猜测更直观。

所以两件不同的事正朝着大脑的触感处理区域前进。一件是从皮肤爬上来的真实信号。另一份是更早出发的、从内部来的、路程更短的预测。它们碰面时发生的就是全部的答案。

它们在体感皮层碰面——一条像发带一样绕在头顶上方的脑带。它把皮肤里的触觉受器的信号转换成你能注意到的感觉。叫它触觉带。

触觉带不是简单地转发皮肤信号。它先把预测减掉，然后给你看剩下的。

当你摸自己的手臂时，你的小脑知道全部计划：这只手、这个速度、这条线，现在开始。预测出来几乎是完美的，所以几乎一切都减掉了。剩下的就是你几乎懒得去注意的一次迟钝的拖拽。

当别人摸你的手臂时，没有任何指令从你的大脑出发。没有副本被制造，所以没有预测存在，什么也没减掉。完整的信号以满功率到达，而满功率下轻轻的触碰就是痒。

1998年，萨拉-杰恩·布莱克默和两位伦敦的同事在人们脑袋里实时观察到了这个。志愿者躺在能显示出大脑哪些部分工作扫描仪里。他们的手掌被摸，有时是他们自己的手，有时是机器。触觉带每次对机器的反应都更强。预测和现实的差异甚至有一个专门的名字，预测误差，不过"剩下的部分"也行。

所以你的大脑揭露出意外的部分，安静地把剩下的丢弃。这引出了一个明显的反对：知道一个触感要来了不就够破坏它了吗？

人们确实好奇了很久，而且答案在大很长时间里看起来是定了的。查尔斯·达尔文在1872年发表了他的版本，在一本关于人类和动物如何表达感觉的书里。

他注意到一个小孩几乎不可能挠自己，而且得出了看起来唯一合理的结论。"被触碰的精确部位必须不知道，"他写道。"惊讶"是缺失的成分。你不可能让自己吃惊，所以你不可能挠自己痒。

这个答案站了一个多世纪，主要是因为没有人能检验它。检验它需要一只手先听你的话，然后故意以可测量的程度不听你的。手指做不到这个：你的手指精确地到达你让它去的时间和地点。

能做到的设备是20世纪90年代末在伦敦一个实验室里建成的：一根末端有软泡棉的小型机械臂，连着一根杠杆。左手推杠杆，泡棉就摸你的右手心。

所以那台设备做到了手指做不到的一件事：它把你的指令完全原封不动地留下，只改变了感觉。

志愿者右手心朝上躺着，左手推杠杆。直接来做的话，跟摸自己的手臂一样无趣。然后团队开始破坏匹配。

首先他们延迟了机器人。动作什么都没有改变，除了泡棉什么时候到。他们拉得越长，就越痒。到十分之三秒的时候——大约眨一次眼的时间——人们已经被自己的手挠痒了。

然后他们不改时间，改为转动方向。泡棉以跟杠杆轨迹成一定角度的方式划过右手心。时机对，路不对。那也恢复了痒。

"你不能挠自己是因为你知道要来了。"

知道正是这些志愿者拥有的东西。他们自己的手在驱动机器人。他们能看到它，他们下了指令，他们知道一个触感要来了。一个不到眨一次眼时间的延迟还是恢复了痒。

你的大脑从不问你有没有预期一个触感。它问的是：这个特定的触感，就在现在，在这条线上，跟预测匹配吗？一个早了十分之三秒的预测不再符合，所以暴露出来的剩下的部分就是给你感受的。

所以匹配必须在两个维度上同时成立：位置和时间。漏掉任何一个，剩下的部分就增长，而剩下的部分就是痒。这就是为什么你挠自己的背不会缩手，而朋友完全一样的挠一下却让你跳起来。

你将按你刚才被按的同样重的力度按回去。你差了多少就是全部的意义。

⚠ 没有人应该按到让人受伤。让大人看着，有人喊停就马上停。一根压疼的手指什么也证明不了。

几乎每个人都按过头，经常超过700克（1.5磅）。你自己推的感觉比朋友同样大小的推更轻，所以你不停地加，直到感觉终于对了。体重秤告诉你你超过了他们多少。

那又是减法，只不过作用在推上而不是一次轻轻的拖拽。你下了指令，所以你的小脑预测了它，所以触觉带在你感觉到任何东西之前就把它大部分减掉了。

你的皮肤在读这篇文章的时候没有变过。它对自己手指的敏感度仍然跟对其他任何人手指的敏感度完全一样。唯一会改变的东西是你的大脑有没有看到这个触感要来。

那些机器中几乎没有什么跟痒本身有关。同样的减法也是你能喝汤而脸不会报告勺子的原因，是你在句子中间能揉鼻子的原因。那些触感被预测、减掉，在被你意识到之前就扔掉了。痒只是最容易抓到这个过程在工作的地方，因为一个朋友走过来就能破坏它。

还有一片拼图仍然缺着，而且是你以为最简单的那片。以上所有解释了为什么你的手失败了。它完全没有解释另一件事：为什么朋友的手会让人笑。没有人有关于肋骨型为什么会产生笑声，或者那笑声是用来干什么的，的定论。这个问题比这里描述的每一个实验都古老，它仍然开放。

所以下次有人挠你的肋骨时，你至少可以精确地说出发生了什么。你的大脑没有那个指令的副本，所以它没有建立预测，所以它什么也没有可以减掉。全部都穿透了。`
    },
    hero: `images/why-you-cannot-tickle-yourself/028d947538.webp`,
    images: [`images/why-you-cannot-tickle-yourself/3e113ed19a.webp`, `images/why-you-cannot-tickle-yourself/300a921e58.webp`, `images/why-you-cannot-tickle-yourself/6ef810dda3.webp`],
  },
  {
    id: `why-you-cannot-un-fry-an-egg`,
    category: `chemistry`,
    date: `2026-08-05`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why You Cannot Un Fry an Egg?`,
      zh: `为什么煎熟的鸡蛋没法变回生蛋？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `黄油化了还能再冻上，鸡蛋煮熟了却变不回生鸡蛋。这背后藏着蛋白质的一个秘密。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `黄油融化再凝固，再融化再凝固，随你多少次都行。水结冰解冻从不抱怨。但在热锅里打一个蛋，透明的果冻几秒钟就变成了白色的橡胶，怎么冷却都恢复不了。没有加东西。没有蒸发。同样的材料坐在那里，表现得完全不同。

蛋白是一群紧紧折叠的链条。热量打开折叠，露出来的内部互相缠绕，那个缠结就是你吃的东西。

蛋白几乎十分之九是水。里面几乎剩下的全是蛋白质：由小单元一个接一个串成的超长分子，像珠子项链。分子是物质能被分成的最小完整单位，蛋白质是任何生物制造的最大的东西之一。

重要的细节是，这些链不是松松地飘着的。每条链都折叠成一个紧凑的球，就像一根长电缆可以卷成一团整齐的捆。每一种蛋白质都折叠成完全相同的形状。

折叠是由链的不同部分之间的许多微弱吸引力维持的。微弱是要记住的词。每一次单独的吸引力都算不上什么，形状之所以能维持纯粹是因为数量太多了。

一个蛋白里大约有3.5克（1/8盎司）蛋白质，分散在约30克（1盎司）的水里。

那样折叠好的球彼此轻易地滑过去，所以生蛋白是流动的。它们也是透明的，因为液体里没有任何大到能散射光的物质——也就是把它往各个方向弹开。

温暖就是运动。加热任何东西都让它的分子抖动得更厉害，到了大约62°C（144°F）以上，蛋白里的抖动就打败了维持折叠的微弱吸引力。

球散开了。原本整整齐齐收着的长链在水面里展开、挥舞。化学家把这种展开叫变性，听上去很暴力，意思只是形状丢了。

这里是一切的关键：折叠好的蛋白质的内表面是粘的——它们正是那些避开水的部分，这就是为什么它们一开始被藏在里面的原因。

展开的链彼此漂近，露出来的粘补丁碰上了，就抓住了。然后它们碰到第三条链，第四条，几秒钟之内整个液体就变成了一张巨大的网，水被困在网眼里。

生的：折叠。热的：展开。凝固：缠绕。水被困在网眼里，这就是为什么熟蛋白不干燥。



生的：折叠
热的：展开
凝固：缠绕
水被困在网眼里，这就是为什么煮好的蛋白不干燥

⌃三个阶段，一种物质。没有东西来也没有东西走；同样的链只是换了它们抓住的对象。那张网就是煮好的蛋白。它保持形状、兜住水，所以鸡蛋不干。它还往各个方向散光，这就是它从透明变成不透明的白的真正原因。

现在这篇文­­章核心的问题：为什么冷却不能把它恢复？

因为冷却只是去掉了抖动，而抖动从来就不是把网维持住的东西。那些粘补丁在直接互相捏住，让锅凉下来对它们毫无作用。

更糟的是，冷却让它更固定了。分子动得更少了，缠结碰巧自己抖开的概率就更低了，这个排列就安定下来了。

融化的黄油是完全不同的一种变化。黄油脂肪是彼此滑动的小分子，冷却只是让它们重新排成整齐的一排。那是可逆的变化：没有东西需要解开，所以不需要什么来解开。

"你永远没法让煮鸡蛋变回生鸡蛋。"

这是不可能事物的标准例子，而2015年一组做到了这件事的团队还因此获得了搞笑诺贝尔奖。

澳大利亚的拉斯顿和加利福尼亚的韦斯分两个阶段攻克了它。首先一种叫尿素的化学药品把缠绕的网撬开，拆成单独的链。然后那些链穿过机器里一层旋转的液体薄膜，被剪切力拆开，而剪切帮助每条链重新找回自己的折叠形状。蛋白恢复了透明。

他们这么做不是为了早餐。培养有用蛋白质——包括一些抗癌药——的实验室经常最后得到一堆缠绕的无用材料。一种解开它的方法值很多钱。

解开煮沸有一个更深层的原因，而且在六十年前就确定了。1961年，大约你的祖父母上学的年代，克里斯蒂安·安芬森取了一种蛋白质，完全展开它，然后小心地拿掉了让它保持展开的化学药品。

它自己折叠了回来，不需要任何帮助，恰好恢复到它原来的工作形状。

那个结果告诉大家一件重要的事：形状的指令写在链本身里面，写在原子的排列顺序里。没有任何机器折叠蛋白质。只要有机会，它自己就能找到路。

所以煮熟的鸡蛋并没有被毁坏。里面的每一条链仍然知道自己该是什么形状。它们只是到不了那里，因为每条链都被好几个邻居粘住了，必须同时全部松手才行。

你将抓住蛋白变化的瞬间，证明变化是关于温度的，而不是关于时间的。

⚠ 所有热水操作由大人完成。用温度计而不要让猜测，把火圈调到最小那一档，碰过生鸡蛋之后洗手。

最凉的那个罐子无论放多久都是液体，证明变化不只是耐心的问题。最热的几分钟就凝固了。

冷却那一步才是关键的东西。没有任何东西会倒退回去，在75度凝固的那个罐子一小时后跟刚从锅里拿出来一样坚实。

煮鸡蛋不是一种神秘的毁坏。它是一种重新排列：同样的链，粘上了不同的伙伴，打了一个容易解到极难解开的结。

这正是让它感觉永久的原因。每一阶段都是自发发生的，而反过来需要数百万次独立的释放同时发生，而这恰好是热量组织不到的。

到达那里需要一种化学药品把链撑开、一台机器把它们旋转回形状。这个数字对于一个你本来可以通过不开火来避免的东西来说，可真是够麻烦了。`
    },
    hero: `images/why-you-cannot-un-fry-an-egg/c98976c361.webp`,
    images: [`images/why-you-cannot-un-fry-an-egg/0c904d6a00.webp`, `images/why-you-cannot-un-fry-an-egg/57e525c0e5.webp`, `images/why-you-cannot-un-fry-an-egg/2ceeb5ccad.webp`],
  },
  {
    id: `why-you-only-catch-chickenpox-once`,
    category: `history`,
    date: `2026-08-04`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why You Only Catch Chickenpox Once?`,
      zh: `为什么水痘只会得一次？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `为什么出过水痘就不会再出？不是因为你的皮肤有什么特别——是因为你的血液里驻扎着一支记忆了几十年的细胞军队。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `家里出了一个孩子长痘痘。一周后他妹妹也长了，然后她半个班都长了。在同样的房间里呼吸着同样的空气，坐着一位九岁时出过水痘的阿姨，她什么也没染上。她的皮肤不比他们厚。那么她携带着他们没有的什么东西？

她三十年前得过这种病，那一周里建造的什么东西今天还在值班。

水痘是一种病毒的杰作：一小组指令裹在一件外套里。它的全称是水痘-带状疱疹病毒。水痘是chickenpox的旧名字；留着另一半，因为它会回来。

病毒自己什么都不建造。它钻进你的一个细胞——你的整个身体由它们组成的微观生命单位——把指令交给它。细胞负责建造，新的颗粒离开去找新的细胞。

水痘也是惊人地容易传染。你从别人的咳嗽里吸进了病毒，然后两个星期绝对什么都没有发生。没有痘痘，没有发烧，没有线索。医生把那段时间叫潜伏期，对水痘来说通常是十四到十六天。

当痘痘最终出现时，大约有250到500个，每一个都是一个大约3毫米（1/8英寸）的浅水泡。大多数孩子还会发烧到38.5°C（101°F）左右。

所以水痘最奇怪的部分发生在任何人能看到它之前。有两周时间一直在酝酿，而且不是病毒在酝酿。

慢的东西是你的防御，而且它几乎从零开始。

你的血液里携带着数十亿个淋巴细胞：巡逻的白细胞，它们的全部工作就是找到不该在你体内的东西。每一个都带有一种受体——建构在它表面的一个形状，只跟另一个形状匹配，别的什么都不是。想象一个钩子。每个淋巴细胞的受体都不一样。

这些形状是在淋巴细胞诞生时随机分配的，早在你遇到任何东西之前。你的身体没有试图猜什么要来了。它把所有能造出来的形状都造出来，然后等着。

这意味着你拥有的大部分钩子跟你将遇到的任何东西都不匹配。大约每十万个淋巴细胞里碰巧有一个带了一个钩子，跟水痘外套上的一个突起扣得上。想象一个坐满人的体育场，里面的一个人。

所以能阻止水痘的细胞在你感染那天早上已经在你体内了。只是远远不够多。

远远不够多，所以你的身体制造更多。

当一个匹配的钩子终于碰到了它的突起，那个淋巴细胞就启动了，开始复制自己。它每天分裂大约两次，比体内任何其他东西都快，每个后代都带着跟原来一样的钩子。

用手指沿着脖子侧面、颌骨下面轻轻往下摸。那些软软的小包是淋巴结，复制发生的地方。你生病时会肿起来，而那些肿恰恰就是：相同的细胞在堆积。

后代什么也不做，只是泵出抗体：那种同样形状的松开的钩子，数以百万计地释放到血液里。一个抗体漂流直到它遇到一件它吻合的外套，就粘上去。一个粘满抗体的病毒根本进不了任何细胞。

所以潜伏期其实是十天的复制，接着一场战斗。痘痘就是那场战斗到达你的皮肤。抗体赢了大部分战斗，它们只能接触到暴露在外的病毒。

一个已经进入细胞的病毒是你所有抗体都接触不到的。必须有什么东西来处理那些，而漂浮在血液里的任何东西都看不穿墙壁。

它不需要。你身体里的每个细胞都会举起一小份它目前正在制造的东西，展示在表面的架子上。想象一个橱窗，什么都有一个样品。

这给了第二种淋巴细胞可以检查的东西。杀伤T细胞带着自己的钩子巡逻，而它们的钩子扣的是橱窗里的样品。一个匹配意味着那个橱窗后面的普通细胞正在制造病毒，所以杀伤T细胞消灭它，连同病毒一起。

在抗体和杀伤T细胞之间，每一个暴露自己的病毒都被到了。最后一个词承担了很大的工作量。

因为有一小部分副本完全停止暴露自己了。

"痘痘结痂之后就没有病毒了。"

它在你的血液和你的皮肤里没了，这是你能看到的一切。但在进入的时候，几个副本溜进了你的神经细胞——从你的皮肤向脊柱传递信号的又长又细的细胞。在它们里面病毒悄悄停止了制造。不制造的病毒没有东西可以放进橱窗，所以它是不可见的。神经细胞本来就出奇地不愿意展出样品。所以一个杀伤T细胞可以走过一个五十年，看不到任何值得停下来的东西。

那个沉睡的病毒是它名字的后半段。以后的生活中，如果巡逻队随年龄变薄了，它又开始制造，沿着那条神经往回走。出现的叫疱疹，更常见的名字是带状疱疹：一条大约10厘米（4英寸）宽的水泡带，沿着那条神经的路径。大约三分之一的人最终会得。

所以你的防御是精确而不是完整的。它全部取决于一个形状的匹配，这也是持续了两个世纪的那个错误。

在历史的大部分时间里，水痘没有一个大家公认的名字。任何出疹子的发烧都叫痘，而大家最怕的痘天花，危险到能杀死三分之一感染者。

1767年8月11日，独立宣言发布前九年，一位名叫威廉·赫伯登的伦敦医生在皇家内科医学院面前站起来，把这两种病分开了。他见过足够多两种病例来列出它们的区别。水痘的水泡浅而壁薄，一波一波好几天才出完，几乎不留疤痕。天花的水泡深，同时出，留下一辈子的疤。

他论文结尾的警告救了孩子。赫伯登说，出过水痘对天花没有丝毫保护作用。家庭一直假设相反的情况。

他不知道为什么他是对的。我们知道了。你为了水痘造的钩子扣的是水痘。天花的外套带着不同的突起，你所有的受体对它们来说都是错的形状。

1888年，匈牙利儿科医生亚诺什·博凯注意到了一件更奇怪的事。孩子们往往在老一辈得了带状疱疹之后两星期出水痘。证据花了六十五年。1953年，美国病毒学家托马斯·韦勒在体外从水痘水泡和带状疱疹水泡里培养了病毒，到1958年证明它们是同一种。博凯是对的：一种病毒，两种病，一生相隔。还没有人测量过的是决定一切的那种速度。

二十次翻倍听起来不算什么。这不是去找干豆子的抽屉，看看算术什么时候失控。

⚠ 干豆是放在桌上的，不是放到鼻子或喉咙里去的。动用抽屉之前先问一下。

数一数日子：二十次翻倍，十天。

一个匹配的细胞，每天分裂两次，十天之后。

十天的复制，几天的战斗，痘痘在第十四天准时出现。这就是水痘整整两周才显现的全部原因。

打赢那场战斗让你多出了百万个不再需要的淋巴细胞，它们几乎都在几周内死掉了。

一小部分没有。它们以记忆细胞的身份定居在你的血液和淋巴结里，就这么活着。研究人员对志愿者跟踪了二十六年，发现水痘抗体衰减得如此缓慢，它们要减半大约需要五十年。

十四天 / 痘痘。两天 / 没有痘痘。



十四天  痘痘
两天  没有痘痘

⌃同一种病毒，同一个人。第二次，匹配的细胞已经在那里了。所以下次你吸入病毒，它必须突破的那些形状已经在数百万地等着了。抗体立刻粘上外套，在任何一个副本到达你的皮肤之前就完成了。第二次感染在一两天内就完成了，太小太快，连一个痘痘也长不出来。你又一次上了水痘，只是永远不知道。

这就是高桥理明在20世纪60年代中期自己的儿子得了一次严重水痘后借来的那个把戏。到1974年他培育出了一种减毒活病毒株，能让受体学会形状而不发烧不痒。疫苗接种是读这篇文章的大多数孩子从来没有出过水痘的原因，也是起痘痘的一周正在变成他们祖父母讲的故事的原因。

你体内的任何东西记水痘的方式都不像你记一个生日。记忆细胞不是放在某处的笔记。那个满是痘痘的房间里的阿姨不是因为皮肤的什么东西受保护。她携带的是免疫力：一群被塑造来对付一种病毒的细胞，活了三十年，这段时间里什么都不用干。病毒仍然进来。它只是再也不能开始。`
    },
    hero: `images/why-you-only-catch-chickenpox-once/d896788aab.webp`,
    images: [`images/why-you-only-catch-chickenpox-once/48838d032f.webp`, `images/why-you-only-catch-chickenpox-once/2a6ab8f73c.webp`, `images/why-you-only-catch-chickenpox-once/52b311a08b.webp`],
  },
  {
    id: `why-your-ears-pop-on-a-plane`,
    category: `history`,
    date: `2026-08-04`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Your Ears Pop on a Plane?`,
      zh: `为什么飞机上耳朵会砰砰响？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `飞机降落时耳朵又闷又疼，吞一下口水就好了——你喉咙深处有一根小管道在帮你平衡压力。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `飞机开始下降，不到一分钟一切听起来都像在隔壁房间发生的。一只耳朵开始疼。你吞咽一下，脑袋里什么东西咔哒一声，世界又恢复了正常的音量。然后又来了。奇怪的是，上升的时候几乎没怎么困扰你，尽管飞机往反方向走了同样的距离。

你的脑袋里有一个密封的气囊，它只有一个狭窄的出口，而且这个出口在一个方向上远比另一个方向通畅。

在你的耳道末端，大约三厘米深的地方，是你的耳鼓。它是一张薄膜：一层紧紧绷在开口上、把它完全封住的膜。

耳鼓大约9毫米（1/3英寸）宽，跟你最小的指甲差不多大，大约跟一张纸一样厚。声音把它推进拉出，那些微小的运动是你听到的一切的开始。

它后面是一个叫中耳的小腔，三块极小的骨头把振动向内传递。那个腔里是普通的大气，而且完全被困在里面。

所以你的耳鼓是一个两面都有空气的密封盖子。外面有空气的压力向里推，里面有中耳的压力向外推，两个推力相匹配，鼓膜就平放着自由移动。

这个平衡说起来容易，打破也出奇地容易。你要做的就是改变一侧的气压而不改变另一侧。

空气对它所接触的一切施加的推力叫气压，它取决于有多少大气堆积在你头顶上方。越高意味着头顶的空气越少，压力越低。

客机不携带海平面空气。把机舱充到那么高的压力会需要重得多的飞机，所以机舱被维持在大约相当于海拔2400米（8000英尺）的气压。

机舱压力与海平面压力的对比，单位是毫巴——跟天气预报一样的单位。

机舱在上升过程中，大约十来分钟，达到这个数值。你的中耳没有，因为它是密封的。里面的空气还是你带上飞机的那口气。

不均匀的推力会让薄膜变形。你的耳鼓向较空的那一侧凸出，把它拉紧，而绷紧的鼓膜不能正常振动。那就是发闷，到了某个程度也是疼。

中耳并非永远密封着。一条狭窄的通道从它向下、向前伸到你的鼻子和咽喉深处，叫咽鼓管。喉咙管是个更容易记的名字。

耳道 / 耳鼓 / 中耳 / 喉咙管 / 到喉咙。



耳道  耳鼓
中耳  喉咙管
到喉咙

⌃喉咙管是中耳唯一的进出通道，它的软壁平时是压在一起的。它的软壁互相靠着，所以这根管子几乎一直是关着的。喉咙端有两块肌肉可以把它拉开，它们在你吞咽或打哈欠的时候自动就做了。

管子一弹开，空气就按差值要求的方向穿过，两边压力平衡，鼓膜弹平回来。那个弹就是"啵"的一声，听力的突然恢复就是鼓膜又能自由活动了。

现在吞咽一下，仔细听。大多数人能听到双耳微微的咔哒声，那是管子在几乎没有东西需要平衡的一天开合的声音。

这里就是解释整个不平衡体验的关键。喉咙管是一根软塌塌的通道，所以压力不只是穿过它。压力还会挤压它。

上升时，你中耳的被困空气在较高压力上。它从里面向外推管壁，帮着把壁分开。管子几乎是自己在排气，经常你不注意就完成了。

下降时，一切反转了。现在机舱在较高压力上，它从外面把软壁压在一起。管子恰好在你需要它打开的时候被关闭着，所以你必须靠吞咽、打哈欠或者刻意喝一口水来强行把它弄开。

小孩比成人麻烦得多，这是管道的问题。儿童的喉咙管更短、更平，既更容易堵也更难拉开。

"你的耳朵啣是因为你太高了，那里空气稀薄。"

一架客机巡航在11公里（7英里）左右，比珠穆朗玛峰还冷还稀薄，而你的耳朵在整个巡航期间什么事都没有。它们安静了一两个小时，然后在飞机开始向下倾斜的那一刻开始抱怨。

高度不是触发器。变化才是。同样的感觉会出现在快速电梯里、在山路上、在游泳池的深处。这些没有一个高。你的中耳只记录现在和一分钟前的差别。

任何密封的大气气囊都这样，所以洗发水瓶子在货舱里会鼓起来，一袋密封的薯片到了会膨胀得像个枕头。你的脑袋里只不过有这样一个气囊之一。

这根通道在1562年由在罗马工作的意大利解剖学家巴托洛梅奥·尤斯塔基正确描述，从那以后一直以他的名字命名。这个故事里的人大约都比你早十五代人。

他得到的待遇远比应得的差。早在1552年，十六世纪中叶，他就跟一位叫皮耶尔·马泰奥·皮尼的艺术家合作。他们一起完成了四十七幅精细的解剖学版画，刻在铜版上，准备出版。

只发表了八幅。尤斯塔基1574年去世时其余的都未出版，铜版传给了皮尼的家属，他们在柜子里放了一盒子，被所有本该在乎的人遗忘了。

1714年它们才重新出现，教皇的内科医生乔瓦尼·玛丽亚·兰奇西在皮尼的后代家里找到它们，终于发表了。一百六十二年过去了。解剖学花了这一整段时间重新发现那些已经漂漂亮亮地画出来的东西，在某个人的柜子里。

这是一个你能拿在手里看的中耳。气球是鼓膜，罐子是腔体，吸管是喉咙管——那个你可以有意打开和关闭的部分。

⚠ 让大人切气球，用边缘没有缺口的罐子。只用温自来水，绝不用烧开的热水。

圆顶上升了几毫米，听起来不多，直到你注意到从房间另一边能看到它。冷水从反方向拉气球，变成凹陷，而吸管跟刚才一样快地把不平消除了。

这就是你整个飞机问题，装在罐子里。薄膜在两侧不一致时就会鼓起来，唯一的解决方法是在两者之间有一条通畅的管道。

你耳朵里没有什么东西在啵。没有东西爆裂，没有东西啪地断开，声音根本不是鼓膜。

声音是两根塌瘪的管子的软壁被拉扯开的声音，以及冲进来的大气流。你之后体验到的——突然的清朗，疼痛的消退——是你的耳鼓恢复了平坦，重新开始了它平凡的差事：除了声音什么也不推地被子弹来弹去。

所以吞咽有效，哈欠更有效，婴儿在下降过程中尖叫，而在有人递过来奶瓶的那一刻就睡着了。他们不是在安慰自己。他们在吞咽。`
    },
    hero: `images/why-your-ears-pop-on-a-plane/6ef38fc549.webp`,
    images: [`images/why-your-ears-pop-on-a-plane/56a2f1eb46.webp`, `images/why-your-ears-pop-on-a-plane/99ac4f24e5.webp`, `images/why-your-ears-pop-on-a-plane/a7e46438a0.webp`],
  },
  {
    id: `why-your-knuckles-crack`,
    category: `history`,
    date: `2026-08-04`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Your Knuckles Crack?`,
      zh: `为什么手指关节会咔咔响？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `掰手指为什么会响？不是骨头在碰撞——是一个气泡在瞬间诞生在一个密封的液体囊里。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `有人握住一根手指一掰，从一颗弹珠那么大的关节里发出一声惊人的响。大人皱眉。然后你马上用同一根手指再试，使一样的劲，但什么也发不出——没有咔哒声，没有摩擦声。二十分钟后又完美地响了。不管制造那个声音的是什么东西，都需要重新装填，而一根手指需要这个事实本身就非常奇怪。

那声音不是两根骨头碰在一起。它是一个气泡，在一个密封的液体袋里突然诞生。

两根手指骨头相接的地方，末端被光滑的软骨包裹，外面被一个叫关节囊的坚韧套子包着。这个套子周围都是密封的，像一个小气球，两端各伸进一根骨头。

里面，填满每一个缝隙的是滑液。一个指关节里大约有0.5毫升（0.1茶匙），它又稠又清又滑，更像生蛋白而不是水。

那液体做两件事。它让软骨几乎没有摩擦地滑动，还从你的血液里携带气体，分散在液体里，小到每一个单独都看不见。化学家把那样藏着的气体叫溶解。

所以一个指关节是一个密封的液体容器，里面静静藏着气体。里面的东西出不去，外面的新东西进不来。你一拉的时候，这一点就变得无比重要。

握住一根手指轻轻拉。骨头分开一点，关节囊被拉伸，里面的空间变大了。

液体不会这么做。液体不管你多用力拉扯都几乎保持完全相同的体积——你几乎没法压缩或拉伸它。液体没法膨胀来填满多出来的空间。

总要让步什么，让步的是压力：液体对它周围一切施加的推力。不加入液体就扩大容器，里面的压力就会骤降。

溶解的气体只有在对液体有压力的情况下才保持溶解。压力降得够低，它就再也没法藏下去了。

在一个特定时刻液体放弃了，一个充满气体的空腔一步到位地出现了，在几分之一秒内。科学家把液体内部空腔的突然形成叫空化。

在同一瞬间骨头跳动分开大约2毫米（0.08英寸），因为拉住它们的阻力刚刚消失了。那就是你感觉到的小小一动。

20世纪的大部分时间里，大家都认为声音来自故事的另一端：气泡重新塌陷的时候。这听起来完全合理。塌陷的气泡确实很响，这就是为什么船的螺旋桨会逐渐把自己啃成碎片。

他们搞反了。2015年格雷戈里·卡丘克和他在加拿大的同事把志愿者的手指放进一台能给身体内部拍片的扫描仪，每根手指上系一根绳子，一边拉一边记录。

每一次响动都恰好跟一个空腔出现同时发生。没有东西塌陷，而且在声音结束之后空腔也没有消失——它在照片里清清楚楚地待了很长时间。

那个空腔就是你不能重复这个把戏的原因。它一旦存在，关节就不再是一个密封的高压液体袋了。它是一个里面有气泡的袋子，拉一个已经有气泡的袋子只是在拉伸气泡。

气体必须回到液体里去，别的事情才能再次发生。它确实回去了，慢慢地，在大概二十分钟内溶解掉，这就是为什么你的指关节按时间表充能而你做什么也加速不了它。

现在用手指试一下。掰响一个指关节，然后立刻再做完全一样的拉。关节感觉松松的、有点令人失望，怎么用力也产生不了第二声响。

那个等待期是最强的证据说明有气泡参与。互相敲的骨头会立刻再敲。只有什么东西需要重建才会这样。

"掰手指会让你得关节炎。"

唐纳德·昂格尔小时候被亲戚们确凿地告知了这件事，在20世纪中叶。所以他在自己身上做了个实验，而且持续了超过五十年。

他每天至少掰左手手指两次，从不刻意掰右手。1998年他公布了自己的数据：一只手至少三万六千次，另一只手零次，两只手都没有关节炎。两只手无法区分。

昂格尔自己数的次数，一天两次，五十年。

一个固执的人不是正经的研究，昂格尔自己也乐意承认。此后更大的调查比较了几千个习惯掰手指的人和不掰的人，也发现关节炎没有差别。

2009年他获得了搞笑诺贝尔奖，一个让人们先笑然后思考的研究奖。他在领奖时用它来回应警告过他的那些亲戚。

第一次有用的观察是在1947年，大约你的曾祖母还是孩子的时候。约瑟夫·罗斯顿和一位英国同事在X光下给手指绑上重物拉。响的那一刻骨头之间出现了一个暗区，他们怀疑是空腔。

照片没法解决它。一张静态照片根本看不出一个空腔是在到达还是离开，而整个事件在几千分之一秒内就完成了。

所以这个问题悬了几十年，每个人都引用那个气泡塌陷的解释，它出现在1971年的一项研究中就定下来了。这不是粗心。它是一个真正困难的测量在等一台能以实时速度拍摄软组织的机器，而那台机器当时还不存在。

你正在测量气体溶解回液体所需要的时间，用手指做仪器。每个人的答案都略有不同。

⚠ 轻轻拉，如果有什么疼就立刻停。一个关节在疼告诉你的事跟一个关节在响告诉你的不一样。

大多数人落在十五到三十分钟之间，你的个人数据每天保持相当一致。温暖的手往往充能稍快一些，因为液体的温度改变气体溶解其中的速度。

注意你实际测量的不是铰键，不是肌腱，不是任何机械的东西。你计时的是一种气体溶解回液体，在指弹珠那么大的密封容器里，在你自己手上。

掰手指不涉及任何断裂、磨损或退化，而这是皱眉搞错了大人的那个具体细节。

一次拉伸扩大的密封空间。里面的液体拒绝伸展，所以压力骤降。藏在液体里的气体再也藏不住了，它一次性全部到达，带着砰的一声。

然后在接下来的二十分钟里它悄悄地重新溶回溶液里，你的手指又装填好了。那个装填是最奇怪的部分，也是证据：没有什么仅仅是需要敲的东西需要二十分钟来准备。`
    },
    hero: `images/why-your-knuckles-crack/7dbef8e040.webp`,
    images: [`images/why-your-knuckles-crack/9d953dd441.webp`, `images/why-your-knuckles-crack/a6b8b60c3b.webp`, `images/why-your-knuckles-crack/dcdc6c1c51.webp`],
  },
  {
    id: `why-your-phone-dies-in-the-cold`,
    category: `technology`,
    date: `2026-08-04`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Your Phone Dies in the Cold?`,
      zh: `手机为什么在冬天掉电快？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `大冬天手机掉电快，暖一暖又恢复了——这不是电池坏了，而是你的手机被骗了。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `你在一个寒冷的早晨出门，手机显示电量还有舒舒服服的百分之八十。二十分钟后，你正拍着什么东西，屏幕突然黑了，怎么都开不了机。没有下载任何东西，什么也没播放。把它带进屋里，什么都不用充，十分钟后它又亮了，显示百分之七十。那些电池藏到哪里去了？

一点都没有消耗。只是电池来不及供电了，而你的手机以为最坏的情况发生了。

电池里面没有现成的电倒出来。电池储存的是一些更愿意以另一种方式排列的材料，它收你的费就是让你使用这种重新排列。

两端各有一个电极：一个固体块，负责释放或接收那些移动的粒子。电极之间有一种叫电解质的液体，是那些粒子唯一能走的路线。

这两个部件就是整个容器。一切有趣的事情都发生在它们之间移动的东西上。

你手机里旅行的粒子是一个锂离子：一个失去了一个电子的锂原子。电子是一种沿着导线输送电的微小粒子，失去一个电子后，离子就带上了正电荷。

这就是整个行业建立其上的那个花招。离子被允许穿过液体，但它被抛弃的电子不行，因为电解质完全阻挡电子。所以电子必须绕远路，从电池外面经过你的手机。

那条远路就是电。你屏幕上每一个发光的像素，都是由电子走外围路线驱动的，同时它们的离子在里面游过去。

因为离子和电子必须成对行进，游泳的速度就决定了一切。一个消耗大量电流的手机需要大量离子每秒到达。

困难出在电解质上。它在室温下是一种稀薄的液体，里面的分子不停地推推搡搡，正是这让离子能从中挤过去。

冷却它，推搡就会减慢。液体会变稠，就像蜂蜜在冷橱柜里那样，每个离子都更难穿过去。

离子轻松穿过 / 浓稠液体，缓慢穿过。

离子轻松穿过
浓稠液体，缓慢穿过

⌃同样的电池，同样的锂，同样的储存电量。寒冷唯一改变的是液体内部的交通速度。到了0°C（32°F）以下，差别就变得明显而不是微乎其微了。锂没有去任何地方。只是队伍移动的速度不够快，无法同时满足屏幕、收音机和相机的需求。

没有手机能数清自己电池内部有多少锂。里面没有仪表，也没有地方装一个，所以屏幕上的百分比只是一个估计。

它使用的线索主要是电压：输出的电背后的推力。满电的电池推力大，随着电池耗尽，推力以可预测的方式衰减。

当离子缓慢爬行时，一旦有东西需要电流，推力就会瞬间下降，即使电池几乎是满的。你的手机看到那个下降的数字，拿它跟"快没电的电池长什么样"的表格做对比，然后就信了。

然后它关机了，关机是正确的决定。把锂电池放电到某个程度以下真的会毁坏它，所以一个怀疑自己快没电的手机会立即停下来，而不是冒这个险。

把手机放在口袋里捂热，整个误会就解除了。液体变稀了，离子加速了，推力回来了，估计值也修正到接近你出门时的数值。

"把电池放在冰箱里，它们能用更久。"

这个说法半对半错，所以它一直有人信。一切化学过程在寒冷时都会变慢，包括让闲置电池逐渐跑电的那个缓慢的内部泄漏。冷冻确实能减缓那个泄漏。

但对任何现代设备来说，这是一个无用的取舍。锂电池放在货架上每年也只损失百分之几，所以几乎没什么好省的。与此同时，冷冰冰的外壳会凝结水汽，水和电池可不是好伙伴。真正规则跟戏剧性完全相反：把它们放在平常的、干燥的地方就好。

寒冷确实带来一个真正的危险，值得了解一下。在冰点以下充电锂电池，会让到达的锂堆积在电极上变成金属，而不是整齐地嵌入电极内部。那些金属永远也出不来了，严重的情况下还会长出尖刺。

那正是整个设计发明出来要避免的灾难。

早期的可充电锂电池使用的是金属锂片，它们非常出色——直到不再出色。斯坦利·惠廷厄姆在1976年制造了第一块真正能用的，大约是你祖父母上学的年代，它比其他任何可用电池储存的能量都多。

金属就是问题所在。每次充电都会让锂表面重新变得略微不整齐，尖刺逐渐穿过间隙生长起来，而内部短路的电池不仅仅是停止工作而已。

1989年8月10日，日本一部手机起了机，烧到了机主。电池被追溯到一家叫Moli Energy的加拿大公司，一万部手机被召回，几周之内公司就垮了。

救援方案已经设计出了一半。1980年，约翰·古迪纳夫证明了锂可以储存在固体材料内部而不是镀在上面。然后，在1985年，吉野彰制造出了完全不使用锂金属的实用电池。

他的版本始终把锂以离子的形式存在，停在一个电极里，然后穿过电解质停到另一个电极里。没有任何东西会以金属形式沉积出来，所以不会长出尖刺。今天的每一块手机电池都是那个决定的后代，这也是为什么"寒冷时充电"的警告那么重要：那是唯一能把老故障带回来的情况。

你将观察到电池百分比在没充电的情况下下降再上升。如果能借一部旧手机就用旧手机，用别人的好手机之前先问一下。

⚠ 把手机封在袋子里不让水汽进入，用冰箱而不是冷冻室，先征得大人同意。手机还冷的时候千万不要充电。

三次典型的读数，单位是百分比，全程没有充电。

恢复才是关键。没有充电器参与，没有能量从任何地方到来，而中间那个数字从来都不是真的。那是一个在最糟糕的时刻根据下降的推力做出的猜测。

家用冰箱是一个温和的测试，大约4°C（39°F）。真正的冬天早晨冷得多，这就是为什么户外的效果明显到足以让通话中断。

回到公园里那块黑屏。那块电池里的锂坐在原地跟你吃早餐时一模一样，没有一个离子跑掉了。

变化的是交通。冰冷的液体拖住了离子，电力背后的推力下降了，而一个只能靠那个推力来判断电池的设备得出了合理但完全错误的结论。

所以口袋不是迷信。体温让电解质变稀，离子恢复移动，你以为消耗了的电池其实一直都在那里，等着交通通畅。

如果你喜欢这篇文章，带上它吧。

打印 / 复制 / 分享 / 分享这篇文章 / 邮件 / WhatsApp / 复制链接 / 其他应用…… / 邮件 / Gmail / Outlook / 个人 — outlook.com, hotmail.com, live.com / Outlook / 工作或学校 — Microsoft 365 / Apple Mail / Outlook桌面版 / 打开你的默认邮件应用 / 儿童科学 — https://science.ocaho.com/articles/why-your-phone-dies-in-the-cold`
    },
    hero: `images/why-your-phone-dies-in-the-cold/6c9e40cae4.webp`,
    images: [`images/why-your-phone-dies-in-the-cold/97e736db02.webp`, `images/why-your-phone-dies-in-the-cold/ed42fdcc45.webp`, `images/why-your-phone-dies-in-the-cold/cc02774815.webp`],
  },
  {
    id: `why-your-voice-sounds-wrong-recorded`,
    category: `physics`,
    date: `2026-08-04`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why Your Voice Sounds Wrong Recorded?`,
      zh: `为什么录音里的声音听起来不像自己？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `录音里的自己听起来像个陌生人？不是录音机坏了——而是你的朋友从来没听过你"真正"的声音。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `有人播放学校音乐会的录像。你的朋友们听起来都跟自己一模一样，连其中一个叫你的方式都那么像。然后你说话了，出来的却是一个陌生人的声音：更细、更高、有点哼哼唧唧。你说录音搞错了。房间里的其他人都说完美无误。所以到底是谁的耳朵出了问题？

是你。你的声音一直在沿着两条不同的路到达你的耳朵，从你有声音的那天起就是这样，而麦克风只能站在其中一条路上。

你发出的每一个声音都始于同一个地方。你的气管是一根由软骨环加固的管子，跟你的鼻尖一样是那个有弹性的材料。两条小肌肉瓣膜横跨在它的顶部，那就是你的声带。从肺部来的空气让它们每秒拍打数百次。

然后声音走上你意料之中的那条路。它从你的嘴巴出来，绕过你的头，溜进你的耳道。在那条狭窄隧道的尽头是你的耳鼓，一层紧紧绷在上面的薄膜，到达的声音把它推进拉出。

鼓膜后面，振动被传给你的耳蜗。耳蜗是一根藏在耳骨旁边的螺旋形液体管。它把振动转换成你的大脑能理解的信号。

你的声音从来不需要跑到外面才能到达那里。你的声带长在你身体里面，所以当它们振动的时候，振动通过软骨传到你的颌骨、你的牙齿、你的骨骼。那些振动到达同一个耳蜗，完全不需要碰到房间里的空气。

现在试试。用两根手指紧紧按住耳朵然后哼唱。你的声音没有消退。它膨胀了、变低沉了，充满了你的头骨，这如果它需要空气的话是不可能的。

一个声音，两条路，两条路尽头是同一只耳蜗。奇怪的是，关掉一条路不仅仅是让你音量变小。

医生给第二条路有一个名字。骨传导指的是声音通过你自己身体的材料到达内耳，而不是通过空气。

两条路传递的东西不一样，原因是一个数字。声音的频率是它一秒钟内完成多少次完整的摆动。低音摆动慢。高音摆动快，而你说的每一个音节都是两者的混合。

一个十岁孩子说话时声音的嗡嗡声大约每秒250次摆动。像"yes"结尾的嘶嘶声是一个几乎全由快摆动组成的辅音，大约八千次。

同一个声音，嘶嘶声的速度跑得比嗡嗡声快了三十多倍。

现在想想那条骨之路要搬动什么。你的头大约重4公斤（9磅），跟一只大猫差不多，每一次摆动都必须移动全部。重的东西配合慢的推动还行，对快的几乎没反应。你能让操场上的秋千一秒摆一次；你不可能让它一秒钟颤抖五十次。



⌃同一个声音走两条路。你的头把慢的起伏传过去，把快的涟漪留给自己。所以慢的振动穿过你的头绰绰有余，而快的振动被沿途的骨骼和软组织吸收了。你发出的每一条音都走了空气之路。只有那些低的才能走过骨之路。

两份拷贝到达同一只耳蜗，几乎同时到达，你的大脑在你不知情的情况下把它们加在一起。总和是你的声音加上额外的低音。那个混合物就是你的普通声音，你每天听的那个，它比从你嘴巴出来的声音更低沉、更圆润。

你无法通过更努力地听来减去那份额外的低音。它不是习惯也不是观点；它是一种传递，通过你身体外面的任何人都接触不到的材料进行的。这就引出了关于录音机的一个尴尬问题。

麦克风是一片悬浮在空气中的精致薄膜，敏感得能感受到一个声音，把自己的振动转换成电信号。它没有颌骨，没有骨骼，没有埋在骨头里的耳蜗。无论传到它的什么，都来自空气之路，而那是它能保存的唯一版本。

通过扬声器播放那个版本，确实少了什么东西：那个低音的额外一份，你的头从你学会说话那天起一直在添加。录音没有发明任何东西，也没有扭曲任何东西。两条路中有一条从来就不在那里。

"那不是我听起来那样。是麦克风太差了。"

重新播放录像，听听上面的其他所有人。他们听起来都跟自己一模一样。一个扭曲声音的麦克风也会扭曲他们的声音，而它没有动他们一根毫发。设备没有问题。唯一一个丢了什么的声音是你自己的，因为你录在磁带上的那个声音是唯一一个你一直从两条路听到的声音。

你的朋友没有通往你的骨之路。你跟他们说过的每一句、每一个词都是先穿过房间才到达他们的，完全像录像上那样，细细的高音全都在。

所以录像是你从外面听起来的样子，而且一直是这样。发现第二条路的存在花了出奇长的时间。

1550年，一位名叫吉罗拉莫·卡尔达诺的意大利医生描述了一件奇怪的事。他报告说，用牙齿咬住一根接触乐器的棍子，声音会沿着棍子爬进你的听觉，即使你的耳朵已经不行了。没有人能解释它。它当了三百年左右的把戏，大约十二代人。

耳科医生是看耳朵的医生。1855年，早在你的曾曾祖父出生之前，一个名叫海因里希·雷尼的德国耳科医生把这个把戏变成了一个测试。他敲击一个音叉，把柄按在病人耳后的骨头上，然后把嗡嗡响的音叉移到耳朵前面。比较两者他就能做出诊断。

雷尼在布拉格的一本小型医学期刊上发表了论文，几乎没有人读到它。他1868年去世时，他的测试还没有人用。几十年后其他耳科医生重新发现了它，至今医院里还在做。

对两条路的真正测量花了更长的时间。格奥尔格·冯·贝凯西花了二十三年改进匈牙利的电话线，其中电话要多好才能让耳朵不抱怨是研究的关键问题。回答它意味着把耳朵拆开。他在1949年发表了关于自己声音通过骨骼传导的论文，并在1961年因其余工作获得了诺贝尔奖。

三个世纪才发现第二条路，又花了一个世纪来称量它。你可以在大约一分钟内听到它的效果。

你无法关掉自己颅内的第二条路。你可以让一个声音走两条路，听它们之间的巨大差距。

通过空气，一个钢丝衣架发出一声微弱的叮当。沿着绳子送进你的耳朵里，那个一模一样的衣架变成了教堂的大钟。

⚠ 轻轻甩动。衣架只需要碰到桌子就会响，使劲甩的代价是你的家具，或者指关节。

那个声音深沉、回响的那一半两次都在衣架里面。隔着房间那一半听不见。沿着绳子，经过你的手指，进入骨头里，一切都到了。一根弯铁丝借走了你的第二条路。站在厨房另一边的人只听到了那个叮当，而这正是你在外面的人间得到的全部。

听到自己的录音时那种退缩感普遍到了一个专有名词的程度。1966年，两位美国心理学家菲利普·霍尔兹曼和克莱德·鲁西把它叫做声音对抗：听到自己录音版本时的不适感。

最后一片拼图一直在你面前。想想你最好朋友的声音。它非常熟悉，而你只以一种方式收到过它：从他们嘴里出来，穿过空气，进入你的耳朵。没有第二条路从他们通向你。

每一个你熟悉的声音都是只通过空气来到你这里的，每一个听起来都正确。你的声音是唯一的例外。十年来你一直在走一条地球上任何别人都走不了的私路听它，这就是为什么只有你的声音听起来陌生。视频里的那个人从来不是冒牌货。那正是你的朋友们一直在交谈的那个人，对他们来说它从来没有听起来不对过。

如果你喜欢这篇文章，带上它吧。

打印 / 复制 / 分享 / 分享这篇文章 / 邮件 / WhatsApp / 复制链接 / 其他应用…… / 邮件 / Gmail / Outlook / 个人 — outlook.com, hotmail.com, live.com / Outlook / 工作或学校 — Microsoft 365 / Apple Mail / Outlook桌面版 / 打开你的默认邮件应用 / 儿童科学 — https://science.ocaho.com/articles/why-your-voice-sounds-wrong-recorded`
    },
    hero: `images/why-your-voice-sounds-wrong-recorded/22c978b5ef.webp`,
    images: [`images/why-your-voice-sounds-wrong-recorded/9b4c7b1bd1.webp`, `images/why-your-voice-sounds-wrong-recorded/d4a8bd7ccd.webp`, `images/why-your-voice-sounds-wrong-recorded/f3fc5965e2.webp`],
  },
  {
    id: `why-you-suddenly-see-something-everywhere`,
    category: `history`,
    date: `2026-08-04`,
    readTime: { en: `7`, zh: `7` },
    tags: { en: ["Translation pending"], zh: ["\u7ffb\u8bd1\u4e2d"] },
    title: {
      en: `Why You Suddenly See Something Everywhere?`,
      zh: `为什么你突然到处都能看到同一个东西？`
    },
    desc: {
      en: `English translation coming soon.`,
      zh: `星期二才知道穿山甲这东西，星期五就到处都是了。不是你中了什么圈套——是你的注意力刚刚开了一扇门。`
    },
    content: {
      en: `<p>Coming soon.</p>`,
      zh: `有人星期二告诉你穿山甲是什么。到星期五书上有一本、野生动物节目里有一个、牙医诊室的海报上也有一个，感觉全世界都围绕着你重新排列了一遍。穿山甲上周就在那些东西上面了。你从每一个旁边走过，什么也没有注意到。那么这三天里发生了什么变化？

几乎进入你眼睛和耳朵的所有东西，在你得知它之前就被扔掉了。学到一个东西会悄悄地改变什么东西能在被扔掉的命运中存活下来。

坐好，数一数此刻到达的一切。房间里的每一个物件，外面的每一个声音，椅子的压力，袜子的触感，如果你在咖啡馆的话还有六场对话。

你的感官收集了所有东西。你的注意力根本不可能处理所有这些，所以在这两者之间的大多数东西在你意识到之前就被丢弃了。

那种丢弃不是懒惰或缺陷。它是唯一能正常工作的设计，这个过程有一个名字：选择性注意力，意思是决定哪些到达的信息值得传递给到达你的那套分类系统。

这里是对穿山甲重要的部分。分类系统不是固定的。它按照一个"当前哪些东西算相关"的名单工作，而那个名单在你每次学到新东西时都会被编辑。

有一个著名的实验当场抓住了分类系统，而且美就美在它非常简单。1953年，大约你的祖父母还是孩子的时候，伦敦的科林·切尔里让人戴上耳机，两只耳朵各播放一个不同的录音声音。

他要求他们跟着一个声音大声复述，一个字一个字，边播边说。边听边复述叫跟读，它需要高度集中注意力，什么都不剩。

事后他问了另一只耳朵在说什么。人们几乎报告不出任何东西：不知道主题，不知道内容，有时候甚至不知道说的是哪种语言。没被注意的那只耳朵被整只扔掉了。

这看起来是一个干净的答案：过滤器完全阻挡了一切其他东西。然后1959年，内维尔·莫雷在每个被忽略的耳朵里放了一个人的名字。大约三分之一的人听到了并转过了头。

一个被阻挡的通道不可能识别一个名字，因为识别名字意味着理解那个声音。所以材料在被扔掉之前是被检查过含义的。

安妮·特雷斯曼在1964年修正了模型，她的版本是今天还在教的。没有东西被阻挡。一切都进来了，安静地，只是把你没有注意到的东西调低了音量。

每一个你可能注意到的事物都有自己的门槛：它要多响才能到达你。你的名字带着一个永远很低的门槛，这就是为什么它能直接穿透满屋子的噪音。

分类系统 / 到达你的东西。



分类系统  到达你的东西

⌃没有彻底被阻挡的东西。有些东西只需要小得多的音量就能通过，而学习一个词会降低它的门槛。了解穿山甲做的事跟拥有一个名字完全一样。这个词现在的相关名单上，所以它的门槛降低了，下一个就直接穿过了，而不是被跟其他一切一起调低音量。

一个门槛的改变解释了为什么你注意到了下一个穿山甲。它没有解释为什么世界感觉到处都是穿山甲，而答案的第二半跟计数有关。

你数的是命中。每一次出现都让人印象深刻，因为每一次都带着一小点认出它的感觉。没有人数遗漏，因为一页没有穿山甲的纸不算一个事件。

偏好支持你已有猜想的证据，同时安静地忽略不支持的证据，这叫证实偏差。它不是不诚实。它发生在一类证据是唯一令人印象深刻的那种情况下。

把两者叠在一起，你就得到了整个错觉。你的过滤器放了更多东西进来，你的记忆只保留命中，而你对事物发生频率的估计直线上升，实际频率则始终坐在原来的位置上。

那个组合有自己的名字。2005年，斯坦福大学的语言学家阿诺德·兹维基把它叫做频率错觉，这个名字就保留了，因为它精确地说出了什么是不对的：频率是想象的，不是看见。

"它不断出现是因为它有什么含义。"

这是几乎每个人都会得出的解释，它之所以流传是因为经历确实令人震惊。必须有东西来解释三天内出现四个穿山甲这件事。

确实有东西，而且就是你现在已经了解的过滤器。检验方法是：这个错觉对随机选择的东西同样有效。让一个朋友在纸条上写十个普通的词，闭着眼睛选一个，然后数一周。它对一个没人故意选的词效果同样强，这可不像来自宇宙的暗示会有的样子。

同样的机制解释了大量的事情。一双新鞋走在走廊里每三个人脚上就有一双。你正在考虑买的车突然满大街都是。一个不常见的名字一周内出现两次。什么都没多——你只是加入了会注意到它的那群人。

你正在测量的是某件事感觉上发生的频率和它实际发生的频率之间的差距。那个差距就是整个错觉，用数字表示。

⚠ 在人行道上做计数，离车流远一点，跟大人在一起。永远不要在路缘石上计数。

几乎所有人都猜错了，而错误的方向才是有意思的部分。最近一直在想那件事的人会猜得太高。不想的人通常会猜得太低。

第二天才是定论的那天。你的计数几乎没变，因为黄颜色的小车根本没意识到你在看，而你关于它们有多少的感觉跟昨天相比已经变了很多。

这些中没有什么是需要修理的缺陷。一个把什么都放过来的大脑就没法用了：你在咖啡馆就没法聊天，找不回自己的外套，没法在收音机开着的时候看一页书。

那么好的过滤器的代价就是你永远不会被告知它扔掉了什么。从里面看，一个被过滤过的世界看起来就像一个完整的世界，这就是为什么穿山甲的突然到来感觉像是关于穿山甲的新闻而不是关于你的新闻。

所以下次什么东西到处出现时，你可以享受它，同时知道它是什么。它不是世界在宣布什么。它是你自己发现你的注意力一直在悄悄漏掉什么的那个瞬间。`
    },
    hero: `images/why-you-suddenly-see-something-everywhere/8008e5c54a.webp`,
    images: [`images/why-you-suddenly-see-something-everywhere/df153de230.webp`, `images/why-you-suddenly-see-something-everywhere/bb488188b3.webp`, `images/why-you-suddenly-see-something-everywhere/d68df3500a.webp`],
  }
];

window.articles = articles;
