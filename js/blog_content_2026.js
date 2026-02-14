const RAW_POSTS = [
    {
        "title": "冬の肩こり悪化…寒さ以外の意外な原因と対策3選【天王寺】",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA107127898.html",
        "date": "2025-12-28 09:58:21.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/75/22/I145157522/I145157522.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "寒さが本格化するこの季節、「肩こりがいつもより辛い」と感じていませんか？実は冬に肩こりが悪化する理由は「寒さ」だけではありません。冬の肩こりの意外な原因と、根本的な解決策についてお話しします。",
        "category": "shoulder"
    },
    {
        "title": "ズボラさん必見！寝る前1分で自律神経を整える魔法のストレッチ",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA107127508.html",
        "date": "2025-12-28 09:58:30.0",
        "image_url": "",
        "excerpt": "「毎日忙しくて運動なんてできない」そんなズボラさんにこそ試してほしい。ベッドの上で寝る前たった1分でできる、自律神経を整える魔法のストレッチをご紹介します。",
        "category": "shoulder"
    },
    {
        "title": "寝ても取れない疲れ…その正体は「脳の酸欠」かも？自律神経ケア",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA107127196.html",
        "date": "2025-12-28 09:58:40.0",
        "image_url": "",
        "excerpt": "「週末たっぷり寝たのにダルい」その原因は、実は体の疲れではなく「脳の酸欠」かもしれません。スマホ首が招く謎の不調の正体と、ReLUMIのアプローチについて。",
        "category": "head"
    },
    {
        "title": "30代からの「疲れにくい体」作り。無理な運動より姿勢リセット！",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA107126524.html",
        "date": "2025-12-27 10:11:51.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/55/09/I145155509/I145155509.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "30代になってから「痩せにくい」「疲れやすい」と感じていませんか？それは年齢のせいではなく、体の「燃費」が悪くなっているからかもしれません。一生モノの体作りについて。",
        "category": "health"
    },
    {
        "title": "五十肩じゃない？腕が上がらない本当の原因は「巻き肩」にあり",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA107125850.html",
        "date": "2025-12-27 10:04:14.0",
        "image_url": "",
        "excerpt": "腕が上がらないのは「五十肩」だと思っていませんか？実はその多くは、関節の炎症ではなく「巻き肩」によるロックが原因かもしれません。本当の原因と解決策をお伝えします。",
        "category": "head"
    },
    {
        "title": "見た目年齢は「背中」で決まる！姿勢改善でマイナス5歳の若見えを手に入れよう",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA106972692.html?pn=2",
        "date": "2025-12-25 12:46:02.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「久しぶりに会った友人が老けて見えた」「ショーウィンドウに映る自分が疲れている」人の印象年齢を決めるのは...",
        "category": "body"
    },
    {
        "title": "「胸を張る」は間違い？プロが教える「本当に良い姿勢」の正解とセルフチェック",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA106971796.html?pn=2",
        "date": "2025-12-25 12:46:41.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「姿勢を良くしよう！」と意識して、背中を反らせたり、無理に胸を張ったりしていませんか？実はそれ、身体にと...",
        "category": "body"
    },
    {
        "title": "立っていると腰が痛くなるのはなぜ？「反り腰」が引き起こす酸欠痛の正体",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA106971404.html",
        "date": "2025-12-25 12:46:58.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「電車での立ちっぱなしが辛い」「キッチンに長時間立てない」座っている時は平気なのに、立つと腰が痛くなる。...",
        "category": "waist"
    },
    {
        "title": "足を組むと太くなる？下半身デブを作る「座り方」のNG習慣ワースト3",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA106971007.html",
        "date": "2025-12-27 09:47:40.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「上半身は細いのに、脚だけ太い」その原因、無意識にやっている「座り方」にあるかもしれません。骨盤を歪ませ...",
        "category": "body"
    },
    {
        "title": "肩を揉んでも治らないなら「腕」を見ろ！デスクワーカーの盲点と解消法",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA106955686.html?pn=2",
        "date": "2025-12-24 12:56:01.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/83/39/I144928339/I144928339.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「肩こりが辛いから肩を揉む」正解のようですが、デスクワークの方にとっては不十分かもしれません。なぜなら、...",
        "category": "general"
    },
    {
        "title": "鎮痛剤が手放せないあなたへ。頭痛の根本原因は「首のバランス」にあった",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA106955568.html?pn=2",
        "date": "2025-12-24 12:55:41.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「天気が悪いと頭が痛い」「夕方になるとこめかみが締め付けられる」鎮痛剤をお守りのように持ち歩いていません...",
        "category": "head"
    },
    {
        "title": "首が短いのは生まれつきじゃない！「巻き肩」矯正で埋もれた首を救出せよ",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA106955442.html?pn=2",
        "date": "2025-12-24 12:55:19.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「昔より首が短くなった気がする」「タートルネックが似合わない」鏡を見てそう感じることはありませんか？それ...",
        "category": "shoulder"
    },
    {
        "title": "長年の腰痛が座り方で治った？30代デスクワーク女性の改善事例",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA106849940.html",
        "date": "2025-12-26 15:13:57.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。本日は、10年以上続く慢性腰痛にお悩みだった30代女性（デスクワーク）の改善事例をご紹介します。「夕方に...",
        "category": "waist"
    },
    {
        "title": "小顔ローラーは意味がない？顔が大きくなる原因は「身体の歪み」にあった",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA106843316.html",
        "date": "2025-12-26 15:13:34.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「顔が大きくなった気がする」「エラが張ってきた」高価な小顔ローラーで毎日ケアしているのに効果が出ない…。...",
        "category": "face"
    },
    {
        "title": "理由のないイライラ…原因は「姿勢」かも？猫背とメンタルの深い関係",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA106843216.html",
        "date": "2025-12-26 15:13:18.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「最近、なんとなく気分が落ち込む」「理由もなく不安になる」そんな心の不調、実は「姿勢の悪さ」が引き金にな...",
        "category": "body"
    },
    {
        "title": "体重は減ったのに見た目が変わらない…その原因は「骨格の形」にあり！",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA106843124.html?pn=2",
        "date": "2025-12-23 17:16:17.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「3kg痩せたのに、誰にも気づかれない」「お腹周りのお肉だけが落ちない」せっかくダイエットを頑張っても、...",
        "category": "body"
    },
    {
        "title": "猫背を治すなら「食べて」治す！姿勢維持に欠かせない意外な栄養素",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA106843046.html?pn=2",
        "date": "2025-12-23 17:15:50.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「姿勢を良くしようと意識しても、すぐに疲れてしまう」それは気合が足りないのではなく、姿勢を支えるための「...",
        "category": "body"
    },
    {
        "title": "高いトリートメントより「首」のケア！白髪・抜け毛を防ぐ美髪の法則",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA106842979.html?pn=2",
        "date": "2025-12-23 17:15:36.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「髪のパサつきが気になる」「白髪が増えてきた」髪のお悩み、頭皮ケアだけで解決しようとしていませんか？実は...",
        "category": "body"
    },
    {
        "title": "夕方のパンパン足にサヨナラ！「むくみ」は骨盤からのSOSサイン",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA106793770.html?pn=2",
        "date": "2025-12-22 10:56:12.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/21/35/I144712135/I144712135.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。夕方になると足が重だるい、靴下の跡が消えない…。マッサージをしても繰り返すそのむくみ、原因は足ではなく「...",
        "category": "face"
    },
    {
        "title": "朝食抜きは「老け見え」の元？体温を上げて代謝スイッチを入れる朝習慣",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA106793285.html?pn=2",
        "date": "2025-12-22 10:56:06.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/13/16/I144711316/I144711316.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「ダイエットのために朝食は抜く」「コーヒーだけ」そんな習慣が、実はあなたを「太りやすく、老けやすい体」に...",
        "category": "general"
    },
    {
        "title": "「なんとなく不調」の悪循環…断ち切るカギは背骨の「柔軟性」にあり",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA106792812.html?pn=3",
        "date": "2025-12-22 10:55:59.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「たっぷり寝たはずなのに体が重い」「些細なことでイライラする」病気ではないけれど調子が悪い。そんな「不定...",
        "category": "general"
    },
    {
        "title": "30代からの「取れない疲れ」に整体が効く理由。燃費の悪い体をリセットせよ",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA106779744.html?pn=3",
        "date": "2025-12-21 13:01:42.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/25/59/I144692559/I144692559.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「20代の頃は一晩寝れば回復したのに…」30代に入り、寝ても取れない疲れやだるさを感じていませんか？それ...",
        "category": "general"
    },
    {
        "title": "腹筋100回より効果的！ぽっこりお腹を凹ませる「肋骨締め」の秘密",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA106661881.html?pn=3",
        "date": "2025-12-21 10:01:45.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/41/21/I144534121/I144534121.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「体重は標準なのに下っ腹が出ている」「くびれがない寸胴体型だ」お腹を凹ませようと必死に腹筋運動をしていま...",
        "category": "cold_bowel"
    },
    {
        "title": "揉んでも治らない肩こり。原因は「自律神経の乱れ」による防御反応かも？",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA106661731.html?pn=3",
        "date": "2025-12-21 10:01:54.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/38/90/I144533890/I144533890.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「肩が凝りすぎて眠れない」「マッサージに行ってもすぐに戻る」その頑固な肩こりは、筋肉疲労ではなく自律神経...",
        "category": "shoulder"
    },
    {
        "title": "20代女性の悩みNo.1！PC作業による偏頭痛は「首のアーチ」で治す",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA106661540.html?pn=3",
        "date": "2025-12-21 10:02:02.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/36/90/I144533690/I144533690.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「就職してから頭痛がひどくなった」「夕方になると薬を飲みたくなる」デスクワーク中心の20代女性の間で、姿...",
        "category": "head"
    },
    {
        "title": "スマホ時代の現代病「ストレートネック」とは？放置すると怖い全身への影響",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA106622909.html?pn=3",
        "date": "2025-12-20 10:04:52.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/29/50/I144482950/I144482950.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「上を向くと首が痛い」「首の後ろが盛り上がっている」今や国民病とも言えるストレートネック。言葉は知ってい...",
        "category": "shoulder"
    },
    {
        "title": "顔の歪みは年齢のせいじゃない！「片側噛み」が招く顔の左右差",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA106622826.html?pn=3",
        "date": "2025-12-20 10:04:37.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/33/70/I144483370/I144483370.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「ほうれい線の深さが左右で違う」「目の大きさが違う」そのお顔の歪み、加齢によるたるみだと思っていませんか...",
        "category": "face"
    },
    {
        "title": "高い化粧品より効果的？「深い呼吸」が肌のくすみを消す理由",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA106611729.html?pn=3",
        "date": "2025-12-19 10:33:57.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/33/13/I144483313/I144483313.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「肌がくすんで顔色が悪い」「乾燥が治らない」スキンケアを頑張っても改善しないなら、原因は酸欠かもしれませ...",
        "category": "skin"
    },
    {
        "title": "姿勢改善には栄養も必要！靭帯を強くする「コラーゲン＋ビタミンC」の秘密",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA106610884.html?pn=3",
        "date": "2025-12-19 10:33:49.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「整体で整えても、またすぐに歪んでしまう」そんな方は、骨格を支える結合組織（靭帯や筋膜）が栄養不足で弱っ...",
        "category": "body"
    },
    {
        "title": "筋膜リリースのその先へ。ReLUMI独自の「骨膜整体」とは？",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA106608799.html?pn=3",
        "date": "2025-12-20 10:04:21.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「筋膜リリースは聞いたことがあるけれど、骨膜整体って何？」よくご質問いただく、当院独自の技術について解説...",
        "category": "general"
    },
    {
        "title": "エラ張りの原因は骨じゃない！「食いしばり」を解消して小顔になる方法",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA106580826.html?pn=4",
        "date": "2025-12-18 10:26:18.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「昔より顔が四角くなった」「エラが張っていて顔が大きく見える」エラ張りは骨格のせいだと諦めていませんか？...",
        "category": "face"
    },
    {
        "title": "冷え性の原因は「血流」だけじゃない？筋肉量と自律神経が握る熱の正体",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA106580516.html?pn=4",
        "date": "2025-12-18 10:23:32.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「靴下を重ね履きしても足が冷たい」「お風呂に入ってもすぐ冷える」冷え性の原因＝血行不良と思われがちですが...",
        "category": "cold_bowel"
    },
    {
        "title": "不調改善のカギは「背中の硬さ」にあり！胸椎（きょうつい）を動かして自律神経を整える",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA106580223.html?pn=4",
        "date": "2025-12-18 10:21:07.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「背中がガチガチで息苦しい」「なんとなくやる気が出ない」そんな不調の原因は、背骨の中でも特に「胸椎（きょ...",
        "category": "shoulder"
    },
    {
        "title": "脳と腸は繋がっている！姿勢改善でメンタルも整う「脳腸相関」の話",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA106420574.html?pn=4",
        "date": "2025-12-19 10:33:36.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「緊張するとお腹が痛くなる」「便秘が続くとイライラする」誰でも一度は経験があるのではないでしょうか。これ...",
        "category": "cold_bowel"
    },
    {
        "title": "寒い冬こそ要注意！カフェインの摂りすぎが「冷え」と「コリ」を加速させる",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA106419920.html?pn=4",
        "date": "2025-12-17 10:06:47.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/21/21/I144212121/I144212121.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。寒い季節、温かいコーヒーや紅茶がおいしいですよね。でも、飲み過ぎには注意が必要です。今回のテーマは寒い冬...",
        "category": "general"
    },
    {
        "title": "ダイエットしても見た目が変わらないのはなぜ？「骨格」が全ての鍵だった",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA106419724.html?pn=4",
        "date": "2025-12-17 10:06:35.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/18/37/I144211837/I144211837.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「体重は減ったのに、脚の形が悪いまま」「お腹周りのお肉が落ちない」一生懸命ダイエットをしたのに、理想のプ...",
        "category": "body"
    },
    {
        "title": "「反り腰」と「猫背」どっちが悪い？骨盤の【前傾・後傾】完全ガイド",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA106419577.html?pn=4",
        "date": "2025-12-17 10:06:21.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「骨盤が歪んでいる」と言われても、自分がどう歪んでいるのか分からない方も多いはず。骨盤の歪みは大きく分け...",
        "category": "body"
    },
    {
        "title": "整体師が選ぶ「取るべき栄養素」ベスト3！身体の中からコリをほぐそう",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA106419322.html?pn=4",
        "date": "2025-12-16 19:13:31.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/13/11/I144211311/I144211311.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。整体に通って身体を整えているのに、なかなか調子が良くならない…。そんな時は、身体を作る材料＝「栄養」が足...",
        "category": "body"
    },
    {
        "title": "冬こそ水分補給が命！乾燥と冷えを防ぐ「お水」の重要性",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA106419233.html?pn=4",
        "date": "2025-12-16 19:13:01.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/12/10/I144211210/I144211210.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「夏はのどが渇くから飲むけど、冬はあまり飲まない」そんな方が多いですが、実は冬こそ意識的な水分補給が必要...",
        "category": "food"
    },
    {
        "title": "クリスマスまでに間に合わせる！イベント直前の「駆け込み美容整体」",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA106418650.html?pn=4",
        "date": "2025-12-16 19:13:21.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/05/65/I144210565/I144210565.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。もうすぐクリスマス！デートやパーティー、女子会など、特別な予定がある方も多いのではないでしょうか？「少し...",
        "category": "general"
    },
    {
        "title": "40代からの代謝アップ術！「疲れにくい体」を作る骨格の整え方",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA106361573.html?pn=5",
        "date": "2025-12-15 16:25:03.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/48/10/I144204810/I144204810.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「昔より体力が落ちた」「寝ても疲れが取れないし、痩せにくい」40代に入り、そんな身体の変化を感じていませ...",
        "category": "general"
    },
    {
        "title": "成人式までに変わりたい20代学生へ！振袖が似合う「うなじ美人」を作る3ヶ月計画",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA106361469.html?pn=5",
        "date": "2025-12-15 15:09:47.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/47/50/I144204750/I144204750.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。成人式を控えた学生の皆様、おめでとうございます！一生に一度の晴れ舞台、振袖を美しく着こなすための準備はで...",
        "category": "body"
    },
    {
        "title": "「眼精疲労」と「ただの目の疲れ」の違いとは？放置すると怖い全身トラブル",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA106333404.html?pn=5",
        "date": "2025-12-14 11:29:41.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/49/23/I144204923/I144204923.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「寝ても目の疲れが取れない」「目の奥が痛くて吐き気がする」それは単なる疲れ目ではなく、眼精疲労という病気...",
        "category": "head"
    },
    {
        "title": "ただの癒やしじゃ物足りない方へ。治療レベルの「極上ドライヘッドスパ」",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA106251843.html?pn=6",
        "date": "2025-12-12 23:01:31.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/67/10/I143986710/I143986710.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「美容院のヘッドスパでは圧が物足りない」「頭のコリが芯から取れない」そんな方にこそ受けていただきたいのが...",
        "category": "head"
    },
    {
        "title": "慢性腰痛は「自律神経」のサイン？骨膜リリースで心身のバランスを整える",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA106205266.html?pn=5",
        "date": "2025-12-13 11:20:16.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「ストレスが溜まると腰が痛くなる」そんな経験はありませんか？実は、慢性的な腰痛と自律神経の乱れは、切って...",
        "category": "waist"
    },
    {
        "title": "筋膜のさらに奥へ！ReLUMI独自の「骨膜リリース」で慢性肩こりを根こそぎ解消",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA106204994.html?pn=5",
        "date": "2025-12-13 11:20:23.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「筋膜リリース」という言葉は一般的になりましたが、ReLUMIが提供しているのは、さらに深層にアプローチ...",
        "category": "shoulder"
    },
    {
        "title": "片方の靴底だけ減る人は要注意！美容整体ReLUMIで「左右差」を徹底改善",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA106204818.html?pn=5",
        "date": "2025-12-13 11:20:30.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「鏡を見ると肩の高さが違う」「スカートが回る」「片足だけむくむ」人間の身体は左右非対称なものですが、その...",
        "category": "general"
    },
    {
        "title": "推し活女子を応援！ライブ・遠征疲れをリセットする「疲労回復整体」",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA106092869.html?pn=6",
        "date": "2025-12-12 10:36:38.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/41/21/I143774121/I143774121.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。大好きなアーティストのライブ、舞台観劇、イベント遠征…。推し活は最高に楽しいけれど、終わった後の身体はボ...",
        "category": "health"
    },
    {
        "title": "意識しても姿勢が直らないのはなぜ？【姿勢不良が続く根本原因】を解明",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA106092391.html?pn=6",
        "date": "2025-12-12 10:36:47.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/35/11/I143773511/I143773511.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「背筋を伸ばそう！」と意識しても、気づくと猫背に戻っている…。自分の意志が弱いからだと思っていませんか？...",
        "category": "body"
    },
    {
        "title": "マッサージに行ってもすぐに戻る…【あなたの肩こりが治らない根本原因】",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA106064908.html?pn=6",
        "date": "2025-12-12 10:37:01.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/36/25/I143773625/I143773625.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「肩こりが辛くてマッサージに行ったのに、翌日にはまた重い」「湿布を貼っても効果がない」そんな経験はありま...",
        "category": "shoulder"
    },
    {
        "title": "「呼吸が浅い」と感じたら危険信号。脳と腸を整える究極の休息時間",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA106027184.html?pn=6",
        "date": "2025-12-11 09:52:39.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/70/45/I143687045/I143687045.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「気づくと息を止めている」「深呼吸しようとしても空気が入ってこない」ストレスフルな毎日を送っていると、無...",
        "category": "cold_bowel"
    },
    {
        "title": "お腹の冷えは万病の元！最新機器を使った「電気腸活」で芯からポカポカに",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA106027031.html?pn=5",
        "date": "2025-12-14 11:23:04.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/70/52/I143687052/I143687052.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「お腹を触るといつも冷たい」「生理痛が重い」「便秘と下痢を繰り返す」お腹の冷えは、全身の血流を悪化させ、...",
        "category": "cold_bowel"
    },
    {
        "title": "食事制限でも凹まない「下っ腹」の正体。脂肪ではなく内臓下垂かも？",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA106026959.html?pn=6",
        "date": "2025-12-10 17:37:11.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/47/81/I143794781/I143794781.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「体重は落ちたのに、下腹だけが出ている」「腹筋運動をしても効果がない」そのぽっこりお腹、実は脂肪がついて...",
        "category": "food"
    },
    {
        "title": "揉んでも届かない不調に！新常識「腸活整体」で内側からデトックス",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA106026787.html?pn=7",
        "date": "2025-12-09 20:25:20.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/21/65/I143712165/I143712165.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「マッサージに行っても疲れが取れない」「肌荒れや便秘が続く」そんな方に朗報です。ReLUMIでは、筋肉や...",
        "category": "cold_bowel"
    },
    {
        "title": "鎮痛剤が手放せない女性へ。デスクワーク頭痛を断ち切る「深層筋」ケア",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA105926677.html?pn=7",
        "date": "2025-12-10 12:28:36.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/71/23/I143687123/I143687123.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「仕事中に頭痛がくると、もう何も手につかない」「薬を飲んでなんとかやり過ごしている」そんな女性デスクワー...",
        "category": "head"
    },
    {
        "title": "マッサージで治らない腰痛は「土台」が崩れている？骨盤から見直す根本治療",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA105874143.html?pn=5",
        "date": "2025-12-15 15:09:42.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/37/80/I143773780/I143773780.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「腰が痛いから腰を揉む」これは一時しのぎにはなりますが、解決策ではありません。家が傾いているのに、壁紙だ...",
        "category": "waist"
    },
    {
        "title": "目の奥が痛い…デスクワーカーを襲う「眼精疲労」は首から治す！",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA105815156.html?pn=5",
        "date": "2025-12-15 15:09:32.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/72/06/I143687206/I143687206.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「夕方になると画面の文字が霞む」「目の奥がズーンと重い」デスクワークの宿命とも言える眼精疲労。目薬をさし...",
        "category": "head"
    },
    {
        "title": "40代主婦の悩み…家事が辛い「慢性腰痛」は反り腰ケアで劇的に変わる",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA105815053.html?pn=5",
        "date": "2025-12-14 11:22:38.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/49/79/I144204979/I144204979.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「キッチンに立っていると腰が痛くなる」「掃除機をかける姿勢が辛い」家事は中腰や立ちっぱなしの連続で、腰へ...",
        "category": "waist"
    },
    {
        "title": "もう戻らない！反り腰改善を「定着」させるための長期ロードマップ",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA105814487.html?pn=6",
        "date": "2025-12-11 15:02:06.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「整体に行った日は調子が良いけど、すぐに戻ってしまう」そんな経験はありませんか？長年の癖で染み付いた反り...",
        "category": "body"
    },
    {
        "title": "反り腰を卒業！インナーマッスルを目覚めさせて「天然のコルセット」を作る",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA105598722.html?pn=8",
        "date": "2025-12-05 17:04:35.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「仰向けで寝ると腰が痛い」「下腹だけが出ている」反り腰にお悩みの方は、腰をマッサージするだけでは改善しま...",
        "category": "body"
    },
    {
        "title": "整体デビューにおすすめ！30代デスクワーク女性が感動した「痛くない」首ケア",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA105564756.html?pn=9",
        "date": "2025-12-03 11:54:30.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/59/52/I143065952/I143065952.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「整体に行ってみたいけど、ボキボキされそうで怖い」そんな不安をお持ちの方も多いのではないでしょうか？本日...",
        "category": "shoulder"
    },
    {
        "title": "介護職の職業病「下を向く痛み」…40代女性の首こり改善レポート",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA105516802.html?pn=8",
        "date": "2025-12-05 10:01:32.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。介護職や保育士など、人を支えるお仕事をされている方は、身体への負担が計り知れません。本日は、40代女性（...",
        "category": "general"
    },
    {
        "title": "エンジニアの職業病？「鉄板化」した肩こりを骨膜リリースで粉砕【施術事例】",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA105434519.html?pn=9",
        "date": "2025-12-01 19:31:15.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/29/50/I142922950/I142922950.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。本日は、20代男性エンジニア（KT様）の劇的な改善事例をご紹介します。「仕事中は10時間以上モニターに向...",
        "category": "shoulder"
    },
    {
        "title": "痩せているのにお腹が出る…【反り腰でお腹が出やすい理由】を徹底解説",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA105355265.html?pn=9",
        "date": "2025-12-02 10:32:45.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「手足は細いのに、下腹だけぽっこり出ている（キューピー体型）」「ダイエットをしてもお腹だけ凹まない」その...",
        "category": "cold_bowel"
    },
    {
        "title": "実は、姿勢を整えるとストレスが減りやすい！メンタルと背骨の関係",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA105349397.html?pn=9",
        "date": "2025-12-02 10:32:58.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「嫌なことがあると、つい背中を丸めてしまう」心と体はリンクしています。落ち込むと姿勢が悪くなるのは有名で...",
        "category": "body"
    },
    {
        "title": "良い姿勢がキープできない？体幹を安定させるために重要な「意識」",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA105307334.html?pn=9",
        "date": "2025-12-02 10:33:18.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/12/14/I142721214/I142721214.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「整体の後は姿勢が良いけれど、気がつくと崩れてしまう」「良い姿勢を保つのが疲れる」それは、姿勢を支える体...",
        "category": "news"
    },
    {
        "title": "呼吸で腰痛改善！反り腰を治す最強のエクササイズ「ドローイング」",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA105244758.html?pn=10",
        "date": "2025-11-29 15:04:01.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「反り腰を治したいけれど、腹筋運動をすると腰が痛くなる」そんな方に最適なトレーニングが、呼吸を使ってイン...",
        "category": "body"
    },
    {
        "title": "40肩・50肩は突然こない！予兆となる「巻き肩」と予防策",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA105244334.html?pn=10",
        "date": "2025-11-29 15:04:11.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「ある日突然、腕が上がらなくなった」「夜も眠れないほど肩が痛い」いわゆる四十肩・五十肩（肩関節周囲炎）。...",
        "category": "head"
    },
    {
        "title": "水筒の中身はお茶ですか？筋肉を潤す「お水の適切な取り方」",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA105225698.html?pn=10",
        "date": "2025-11-29 15:04:23.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/03/30/I142610330/I142610330.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「1日2リットル飲みましょう」とよく言われますが、何をどのように飲んでいますか？緑茶やコーヒー、紅茶ばか...",
        "category": "food"
    },
    {
        "title": "身体の材料不足になっていませんか？タンパク質が「最重要」な理由",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA105169919.html?pn=6",
        "date": "2025-12-11 15:00:43.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/85/07/I143548507/I143548507.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「野菜中心の食事だから健康」と思っていませんか？もちろん野菜も大切ですが、それ以上に意識してほしいのが「...",
        "category": "shoulder"
    },
    {
        "title": "靭帯・筋膜の修復に必須！「コラーゲン＋ビタミンC」の最強コンビ",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA105168531.html?pn=7",
        "date": "2025-12-10 12:28:53.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/83/01/I143548301/I143548301.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「捻挫や肉離れがなかなか治らない」「肌のハリがない」これらは、身体の結合組織（組織と組織をつなぐ接着剤の...",
        "category": "body"
    },
    {
        "title": "骨と筋肉を強くする「ビタミンD」の力！日光浴不足の現代人は要注意",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA105167894.html?pn=8",
        "date": "2025-12-05 10:01:24.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「カルシウムを摂っているのに骨密度が低い」「最近、筋力が落ちた気がする」そんな方に不足しているかもしれな...",
        "category": "food"
    },
    {
        "title": "「痛み改善」と「美容」は両立できる？ReLUMIが目指す欲張りな整体",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA105084469.html?pn=8",
        "date": "2025-12-05 10:01:12.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/82/62/I142418262/I142418262.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。整体を探すとき、「肩こりを治したい治療院」に行くか、「小顔になりたい美容サロン」に行くか迷ったことはあり...",
        "category": "shoulder"
    },
    {
        "title": "二重あごの原因は「スマホ首」だった！下を向く癖が招く顔のたるみと解消法",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA105084301.html?pn=9",
        "date": "2025-12-01 09:42:57.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「太っていないのに二重あごになる」「横顔の写真を見てショックを受けた」そのあご下のお肉、脂肪ではなく「姿...",
        "category": "face"
    },
    {
        "title": "肩こりが治ると顔が小さくなる？「首の詰まり」と「顔のむくみ」の意外な関係",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA105084006.html?pn=8",
        "date": "2025-12-05 17:04:43.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「肩が軽くなったら、顔がスッキリした！」「目が大きくなった気がする」肩こりの治療で来られたお客様から、そ...",
        "category": "shoulder"
    },
    {
        "title": "【口コミ】「もっと早く来ればよかった」長年の猫背・偏頭痛が改善したお客様の声",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA105035680.html?pn=11",
        "date": "2025-11-26 10:44:52.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/32/93/I142353293/I142353293.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。当院には、長年の姿勢不良や不調にお悩みの方が数多くご来院されます。本日は、実際に施術を受けられたお客様の...",
        "category": "general"
    },
    {
        "title": "肩こり・腰痛持ちは「油」を変えろ？抗炎症作用を持つオメガ3脂肪酸の力",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA105034300.html?pn=8",
        "date": "2025-12-06 16:48:57.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/12/73/I142351273/I142351273.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「油っこい食事は太る」と避けている方も多いですが、実は「質の良い油」は、痛みや炎症を抑えるために非常に重...",
        "category": "food"
    },
    {
        "title": "整体効果を倍増させる！筋肉と骨を強くする「食事と栄養」の基礎知識",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA105033908.html?pn=10",
        "date": "2025-11-26 10:45:02.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/06/85/I142350685/I142350685.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「整体に通っているのに、なかなか筋肉がつかない」「疲れが取れにくい」そんな時は、身体を作る材料である「栄...",
        "category": "body"
    },
    {
        "title": "首こり・ストレートネックは「枕」では治らない？根本解決への最短ルート",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA105031579.html?pn=6",
        "date": "2025-12-11 14:59:35.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「首が痛くて枕を買い替えたけど、やっぱり痛い」「ストレートネック用の枕を使っているのに効果がない」そんな...",
        "category": "head"
    },
    {
        "title": "今さら聞けない「ストレートネック」とは？原因・症状・治し方を徹底解説",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA105030179.html?pn=8",
        "date": "2025-12-04 11:35:30.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/55/52/I142345552/I142345552.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。テレビや雑誌でよく聞く「ストレートネック」。「なんとなく首に悪いこと」とは知っていても、具体的にどうなっ...",
        "category": "shoulder"
    },
    {
        "title": "プロが教える「良い姿勢」の正解とは？壁を使ったセルフチェック法",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA105028761.html?pn=7",
        "date": "2025-12-10 12:28:19.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。当院では定期的にスタッフ勉強会を行い、解剖学や姿勢分析の知識を深めています。今日はその中から、皆様にも知...",
        "category": "body"
    },
    {
        "title": "整体は「3ヶ月」が勝負？戻らない身体を作るための期間と変化のプロセス",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA105007806.html?pn=7",
        "date": "2025-12-07 16:34:23.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/43/31/I142314331/I142314331.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「整体に通って姿勢を良くしたいけれど、どれくらいで定着するの？」これから身体を変えようとしている方にとっ...",
        "category": "general"
    },
    {
        "title": "【写真で証明】反り腰・ぽっこりお腹が改善！30代女性の劇的ビフォーアフター",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA105006615.html?pn=10",
        "date": "2025-12-01 09:42:44.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/31/05/I142313105/I142313105.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。本日は、長年「反り腰」と「下腹の出っ張り」に悩まれていた30代女性のお客様のビフォーアフターをご紹介しま...",
        "category": "waist"
    },
    {
        "title": "【写真で解説】たった1回でここまで変わる！猫背・巻き肩のBeforeAfter",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA105004963.html?pn=10",
        "date": "2025-11-26 10:46:07.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/11/46/I142311146/I142311146.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「整体って本当に効果があるの？」そう疑問に思っている方へ。論より証拠、本日はReLUMIの施術による姿勢...",
        "category": "shoulder"
    },
    {
        "title": "ダイエットしても「見た目」が変わらないのはなぜ？体重より重要な「骨格」の話",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA105003888.html?pn=11",
        "date": "2025-11-25 15:32:32.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/97/59/I142309759/I142309759.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「食事制限をして3kg痩せたのに、誰にも気づかれない」「体重は標準なのに、下っ腹やお尻が垂れている」一生...",
        "category": "body"
    },
    {
        "title": "【施術事例】結婚式前に駆け込み！「背中の肉が消えて埋もれ鎖骨が出現」20代女性",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA105001016.html?pn=8",
        "date": "2025-12-04 11:35:11.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/93/91/I142349391/I142349391.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。結婚式を控えたプレ花嫁様の施術事例をご紹介します。「ドレスの試着で、背中のお肉と姿勢の悪さに絶望しました...",
        "category": "general"
    },
    {
        "title": "【施術事例】10年来の頭痛から解放！「薬を持ち歩かなくなりました」30代女性",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA105000573.html?pn=10",
        "date": "2025-11-30 14:12:31.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/84/96/I142348496/I142348496.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。本日は、長年の頭痛にお悩みだったお客様（30代女性・デスクワーク）の改善事例をご紹介します。同じような症...",
        "category": "general"
    },
    {
        "title": "整体とマッサージは何が違う？目的別・お店の選び方ガイド",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA104805237.html?pn=11",
        "date": "2025-11-21 20:11:01.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/98/27/I142039827/I142039827.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「身体が辛い時、どこに行けばいいかわからない」整体、マッサージ、カイロプラクティック…街にはたくさんのお...",
        "category": "general"
    },
    {
        "title": "たるみ顔は年齢のせいじゃない？エラ張りとほうれい線を作る「噛み癖」",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA104804742.html?pn=7",
        "date": "2025-12-07 16:34:38.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「片方のほうれい線だけ深い」「エラが張って顔が四角くなってきた」そのお顔の左右差やたるみ、実は日々の食事...",
        "category": "face"
    },
    {
        "title": "足首が細い人はここが違う！アキレス腱を埋もれさせる「距骨」のズレ",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA104804379.html?pn=7",
        "date": "2025-12-08 12:58:18.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「ふくらはぎは細いのになぜか足首が太い」「アキレス腱が埋もれて見えない」キュッと締まった足首は、美脚の象...",
        "category": "head"
    },
    {
        "title": "あなたの骨盤はどっち？「前傾」と「後傾」の違いとタイプ別・不調のリスク",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA104793910.html?pn=11",
        "date": "2025-11-25 15:32:43.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「骨盤の歪み」と一言で言っても、人によって歪み方は様々です。大きく分けて「前傾（ぜんけい）」と「後傾（こ...",
        "category": "body"
    },
    {
        "title": "小顔になりたいなら「顔」より「肩甲骨」を動かせ！筋膜が繋ぐ美容の法則",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA104793853.html?pn=6",
        "date": "2025-12-11 09:52:26.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「顔のむくみが取れない」「フェイスラインをもっとシャープにしたい」小顔ローラーで顔をコロコロしても効果が...",
        "category": "face"
    },
    {
        "title": "高い保湿クリームより「呼吸」を見直そう！酸欠が招く乾燥肌の真実",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA104791114.html?pn=7",
        "date": "2025-12-08 12:58:36.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/03/65/I142020365/I142020365.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「念入りに保湿しても肌がカサつく」「くすみが取れない」乾燥肌の原因は、冬の空気やエアコンだけではありませ...",
        "category": "skin"
    },
    {
        "title": "高いシャンプーより「首」のケア！美髪を育てる血流改善ルート",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA104790667.html?pn=7",
        "date": "2025-12-08 12:57:02.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「最近、髪のパサつきや抜け毛が気になる」「白髪が増えてきた」髪のお悩みに対して、シャンプーを変えたりヘッ...",
        "category": "head"
    },
    {
        "title": "ボーリング球を首で支えていませんか？頭の重さが招く不調の連鎖",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA104761285.html?pn=9",
        "date": "2025-12-01 09:43:07.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/94/01/I141979401/I141979401.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「首や肩が凝るのは当たり前」と思っていませんか？しかし、その「重だるさ」を放置することは、将来的な不調の...",
        "category": "head"
    },
    {
        "title": "腹筋100回より効果的！ぽっこりお腹を凹ませる「反り腰」解消法",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA104759370.html?pn=7",
        "date": "2025-12-07 16:34:02.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/69/05/I141976905/I141976905.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「お腹のお肉を落としたくて、毎日腹筋をしているのに凹まない」「体重は落ちたのに、下っ腹だけが出ている」そ...",
        "category": "cold_bowel"
    },
    {
        "title": "顔の歪みは「身体」のサイン。小顔ローラーで直らない根本原因とは",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA104758663.html?pn=8",
        "date": "2025-12-06 16:48:27.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「眉毛の高さが違う」「口角の位置が左右非対称」「アゴが曲がっている気がする」鏡を見るたびに気になってしま...",
        "category": "general"
    },
    {
        "title": "整体はどれくらい通えばいい？姿勢改善を「定着」させる黄金ルール",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA104743355.html?pn=11",
        "date": "2025-11-21 00:05:06.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「整体って、一度行けば治るの？」「どれくらいの頻度で通えばいい？」初めての方からよくいただくご質問です。...",
        "category": "body"
    },
    {
        "title": "脳がとろける極上体験。自律神経を整える「整体ヘッドスパ」の力",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA104651519.html?pn=12",
        "date": "2025-11-19 15:50:36.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「夜なかなか眠れない」「考え事が止まらない」「頭が常に重だるい」現代人は、スマホやPCからの大量の情報に...",
        "category": "head"
    },
    {
        "title": "肩の位置だけでマイナス5歳！巻き肩を治してデコルテ美人になる",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA103965818.html?pn=12",
        "date": "2025-11-09 20:18:38.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「体重は変わっていないのに、なんだか太って見える」「首が短くなった気がする」鏡を見てそう感じるなら、それ...",
        "category": "body"
    },
    {
        "title": "首が回らないあなたへ。可動域が劇的に広がる「深層筋」リリース",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA103965728.html?pn=12",
        "date": "2025-11-08 21:40:57.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/75/44/I140907544/I140907544.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「車のバック駐車で振り返るのが辛い」「寝違えたような痛みがずっと続いている」首の可動域が狭くなると、日常...",
        "category": "general"
    },
    {
        "title": "腰痛の原因は「腰」じゃない？痛い場所を揉んでも治らない理由",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA102685440.html?pn=8",
        "date": "2025-12-05 17:04:30.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「マッサージ店で腰を強く揉んでもらったのに、翌日には痛みが戻っている」「湿布を貼っても効かない」そんな慢...",
        "category": "waist"
    },
    {
        "title": "腸活は「姿勢」から！猫背が招く便秘と肌荒れの悪循環",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA102685157.html?pn=13",
        "date": "2025-10-20 10:39:01.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「ヨーグルトを食べているのに便秘が治らない」「お腹が張って苦しい」腸内環境を整える「腸活」がブームですが...",
        "category": "cold_bowel"
    },
    {
        "title": "痩せにくくなってしまった方へ。代謝のカギは「内臓の位置」にあり",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA102684501.html?pn=9",
        "date": "2025-12-04 11:34:52.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/37/80/I139193780/I139193780.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「若い頃と同じ食事量なのに太る」「運動しても体重が落ちない」年齢とともに感じる「痩せにくさ」。これは単な...",
        "category": "cold_bowel"
    },
    {
        "title": "ふくらはぎのむくみスッキリ！水分不足が招く「逆説的むくみ」とは",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA102684202.html?pn=10",
        "date": "2025-11-30 15:19:47.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/32/74/I139193274/I139193274.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「むくむからお水は控えている」もしそう考えているなら、それは大きな間違いかもしれません。実は、水分不足こ...",
        "category": "face"
    },
    {
        "title": "眼精疲労は「目」だけじゃない！後頭部を緩めて視界クリア体験",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA102683943.html?pn=9",
        "date": "2025-12-03 11:57:10.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/28/94/I139192894/I139192894.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「目がショボショボする」「夕方になるとピントが合わない」現代人の悩みでトップクラスに多い眼精疲労。目薬を...",
        "category": "head"
    },
    {
        "title": "猫背の人に意識してほしいこと！背筋を伸ばすより「骨盤」を立てろ",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA102683815.html?pn=11",
        "date": "2025-11-25 15:32:53.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「姿勢を良くしよう！」と思って、無理に胸を張ったり、背中を反らせたりしていませんか？実はそれ、猫背を治す...",
        "category": "body"
    },
    {
        "title": "ふくらはぎのむくみもスッキリ！「足首」の硬さが太足の原因だった",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA102683157.html?pn=9",
        "date": "2025-12-03 11:56:52.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/19/59/I139191959/I139191959.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。夕方になると足がパンパン、ブーツのファスナーが上がらない…。そんなふくらはぎのむくみにお悩みの方。マッサ...",
        "category": "face"
    },
    {
        "title": "スッキリ二の腕の秘訣は？「巻き肩」を治せば－3cmも夢じゃない！",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA102682940.html?pn=10",
        "date": "2025-11-30 14:12:14.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/16/91/I139191691/I139191691.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「ダイエットしても二の腕だけ細くならない」「振袖肉が気になる」これから薄着になる季節、二の腕のお悩みは尽...",
        "category": "face"
    },
    {
        "title": "肩こりさん必見！ガチガチの背中が「全身ゆるゆる」に変わる深層ケア",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA102682200.html?pn=10",
        "date": "2025-11-28 11:27:23.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/07/71/I139190771/I139190771.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「肩に鉄板が入っているみたい」「マッサージに行っても、翌日には戻っている」そんな頑固な肩こりにお悩みの3...",
        "category": "shoulder"
    },
    {
        "title": "その首の痛み、ストレートネックが原因かも？「首のカーブ」を取り戻す重要性",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA102681793.html?pn=11",
        "date": "2025-11-25 00:03:44.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「上を向くと首が詰まる」「枕が合わない気がする」その違和感、現代病とも言われるストレートネック（スマホ首...",
        "category": "head"
    },
    {
        "title": "頭痛の原因は「首」じゃない？薬に頼る前に見直すべき「腕のねじれ」",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA102681468.html?pn=11",
        "date": "2025-11-22 09:11:53.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「こめかみが締め付けられるように痛い」「雨の日は頭が重い」慢性的な頭痛に悩み、痛み止めが手放せない日々を...",
        "category": "head"
    },
    {
        "title": "むくみは冷えから？温めるだけでは治らない「ポンプ機能」低下の真実",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096789792.html?pn=18",
        "date": "2025-07-17 13:36:58.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/93/96/I131399396/I131399396.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「夕方になると靴がきつい」「お風呂で温まっても足が冷たいまま」多くの女性を悩ませるむくみと冷え。実はこの...",
        "category": "face"
    },
    {
        "title": "お腹ぽっこり、猫背気味…その姿勢「スウェイバック」かも？改善のコツ",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096789628.html?pn=11",
        "date": "2025-11-21 15:51:09.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/91/14/I131399114/I131399114.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「猫背でもないし、反り腰でもない気がするけど、姿勢が悪い」「壁にもたれかかって立つのが楽」そんな方に多い...",
        "category": "body"
    },
    {
        "title": "コーヒーの飲み過ぎが肩こりの原因？カフェインと筋肉の意外な関係",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096789453.html?pn=11",
        "date": "2025-11-20 22:12:41.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/88/72/I131398872/I131398872.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。仕事中の眠気覚ましに、コーヒーやエナジードリンクを何杯も飲んでいませんか？「カフェインがないと頑張れない...",
        "category": "general"
    },
    {
        "title": "その歩き方、太ももが太くなる原因かも？「悪い歩き方」が及ぼす悪影響",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096788839.html?pn=12",
        "date": "2025-11-19 11:55:22.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/80/83/I131398083/I131398083.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「毎日歩いているのに痩せない」「ふくらはぎや前ももが張る」良かれと思ってやっているウォーキングが、逆効果...",
        "category": "general"
    },
    {
        "title": "心が疲れたら体を緩めよう。「ストレスで体が重い」と感じる時の対処法",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096788780.html?pn=12",
        "date": "2025-11-18 09:30:48.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/80/12/I131398012/I131398012.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「悩み事があって体が鉛のように重い」「ため息ばかり出る」心と体は密接に繋がっています。メンタルが落ち込む...",
        "category": "general"
    },
    {
        "title": "肩が重くて仕事が進まない…「脳の酸欠」を解消する整体アプローチ",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096788219.html?pn=12",
        "date": "2025-11-15 16:17:18.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「夕方になると頭が働かない」「肩に何かが乗っているように重い」デスクワークの天敵であるこの感覚。単なる疲...",
        "category": "head"
    },
    {
        "title": "朝起きたら顔がパンパン…むくみ顔の原因は「寝ている間の首詰まり」かも",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096788044.html?pn=12",
        "date": "2025-11-14 09:02:30.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。朝、鏡を見て「誰？」と思うほど顔がむくんでいたことはありませんか？お酒や塩分の摂りすぎも原因の一つですが...",
        "category": "general"
    },
    {
        "title": "手足が氷のように冷たい…末端冷え性は「股関節」と「脇」の詰まりが原因",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096787927.html?pn=12",
        "date": "2025-11-13 09:54:45.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/68/99/I131396899/I131396899.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「靴下を履いても足が冷たい」「指先がかじかんで動かない」冬だけでなく、夏場の冷房でも辛い末端冷え性。「体...",
        "category": "general"
    },
    {
        "title": "睡眠の質を上げたいなら「枕」より「首」！朝までぐっすり眠れる整体の秘密",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096787860.html?pn=12",
        "date": "2025-11-11 10:10:48.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/67/58/I131396758/I131396758.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「夜中に何度も目が覚める」「寝ても疲れが取れない」人生の3分の1を占める睡眠。その質を上げることは、美容...",
        "category": "health"
    },
    {
        "title": "腰痛持ちに朗報！天然のコルセット「インナーマッスル」を目覚めさせる方法",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096780135.html?pn=12",
        "date": "2025-11-08 21:02:23.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「腹筋を鍛えれば腰痛は治る」と聞いたことはありませんか？しかし、ただ腹筋運動をしても腰痛が悪化してしまっ...",
        "category": "waist"
    },
    {
        "title": "慢性頭痛との関係性",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096780023.html?pn=13",
        "date": "2025-11-06 10:01:47.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。 「マッサージに行っても、翌日には戻っている」 「夕方になると頭痛がしてくる」 そんな頑固な肩こり・首こ...",
        "category": "head"
    },
    {
        "title": "頭痛持ちさんの共通点！「食いしばり」と「首こり」のWパンチを解消しよう",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096779882.html?pn=13",
        "date": "2025-11-04 09:37:14.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。日本人の4人に1人が悩んでいると言われる頭痛。その中でも、筋肉の緊張からくる「緊張型頭痛」が最も多いタイ...",
        "category": "head"
    },
    {
        "title": "巻き肩を放置すると「バストが下がる」？美容と健康を蝕む負の連鎖",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096779570.html?pn=13",
        "date": "2025-11-03 10:19:07.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/59/75/I131385975/I131385975.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「肩が内側に入っているだけ」と軽く考えていませんか？巻き肩を放置してしまうとどうなるのか。実は、見た目の...",
        "category": "health"
    },
    {
        "title": "生理痛やPMSも骨盤のせい？整体は女性の味方「フェムテック」の一つ",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096779443.html?pn=13",
        "date": "2025-11-02 09:48:14.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。最近よく耳にする「フェムテック（Femtech）」。女性（Female）の健康課題をテクノロジー（Tec...",
        "category": "general"
    },
    {
        "title": "肌荒れやくすみ…外側のケアで限界を感じたら「内臓整体」の出番です",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096779154.html?pn=13",
        "date": "2025-10-30 13:44:07.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「高い化粧品を使っても肌荒れが治らない」「顔色が悪い」美容のお悩みは尽きませんが、本当に綺麗な人は体の内...",
        "category": "general"
    },
    {
        "title": "ジムやヨガの効果が出ない？運動前に「整体」に通うべき理由",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096778956.html?pn=13",
        "date": "2025-10-27 15:40:10.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。健康や美容のために、ジムやヨガに通い始めた方も多いと思います。しかし、「思うように痩せない」「逆に体を痛...",
        "category": "general"
    },
    {
        "title": "寝ても取れない「だるさ」の正体。リンパの詰まりを流して身体を軽くする",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096733877.html?pn=13",
        "date": "2025-10-24 09:43:16.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「朝から体が重い」「やる気が出ない」「足が鉛のよう」病院に行くほどではないけれど、スッキリしない。そんな...",
        "category": "head"
    },
    {
        "title": "首が短いのは生まれつき？埋もれた首を救出して「デコルテ美人」になる方法",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096733720.html?pn=13",
        "date": "2025-10-20 09:55:19.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「タートルネックが似合わない」「首が短くて太って見える」生まれつきの骨格だからと諦めていませんか？実は、...",
        "category": "general"
    },
    {
        "title": "風邪じゃないのに鼻水が止まらない…「寒暖差アレルギー」と自律神経の深い関係",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096733639.html?pn=13",
        "date": "2025-10-20 09:16:21.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/47/08/I131324708/I131324708.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。季節の変わり目や、暖房の効いた部屋に入った瞬間、くしゃみや鼻水が止まらなくなることはありませんか？検査を...",
        "category": "health"
    },
    {
        "title": "ストレスで老ける！？老化ホルモン「コルチゾール」を整体で抑制しよう",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096733561.html?pn=14",
        "date": "2025-10-17 14:02:06.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「最近急に老けた気がする」「疲れが顔に出やすい」それはもしかすると、ストレスによって分泌されるホルモンの...",
        "category": "face"
    },
    {
        "title": "高級クリームでも治らない？「顔のたるみ」は頭皮と姿勢の崩れが原因だった",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096732968.html?pn=14",
        "date": "2025-10-16 09:40:35.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「最近、ほうれい線が深くなった」「フェイスラインがぼやけてきた」一生懸命リフトアップのマッサージや高級ク...",
        "category": "general"
    },
    {
        "title": "あなたの歩き方、膝や腰を壊しているかも？「正しい歩行」チェックリスト",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096732922.html?pn=14",
        "date": "2025-10-14 10:02:52.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「歩くとすぐに疲れる」「靴の底が変な減り方をする」それは、身体に負担のかかる歩き方をしているサインです。...",
        "category": "general"
    },
    {
        "title": "肩こり改善の盲点！「腕のねじれ」を取れば肩はもっと軽くなる",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096732849.html?pn=14",
        "date": "2025-10-10 09:40:53.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/35/99/I131323599/I131323599.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「肩こりのストレッチ」というと、首を回したり肩を上げ下げしたりしますよね。でも、それだけでは足りないかも...",
        "category": "general"
    },
    {
        "title": "夜スマホをやめても眠れない？整体で解明する不眠の「構造的原因」",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096732778.html?pn=14",
        "date": "2025-10-09 10:42:56.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「寝ようと思っても目が冴えてしまう」「眠りが浅くて夢ばかり見る」生活リズムに気をつけているのに改善しない...",
        "category": "shoulder"
    },
    {
        "title": "ただ歩くだけじゃもったいない！「お尻を使って歩く」美脚ウォーキング講座",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096732718.html?pn=14",
        "date": "2025-10-07 11:18:07.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/34/40/I131323440/I131323440.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「毎日歩いているのに痩せない」「歩くと前ももが張る」それは、歩き方のフォームが間違っているからかもしれま...",
        "category": "general"
    },
    {
        "title": "ヒール女子必見！その日の疲れをリセットする「足裏＆ふくらはぎ」ケア",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096732479.html?pn=14",
        "date": "2025-10-06 09:24:55.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。仕事やファッションで、ヒールや厚底靴を履く機会が多い女性の皆様。帰宅して靴を脱いだ瞬間、「足が解放された...",
        "category": "general"
    },
    {
        "title": "花嫁姿に自信を！ドレスが似合うデコルテを作る「ブライダル向けストレッチ」",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096732400.html?pn=14",
        "date": "2025-09-30 10:28:31.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。結婚式を控えたプレ花嫁様にとって、一番気になるのはドレスから出る「上半身」のラインではないでしょうか。今...",
        "category": "head"
    },
    {
        "title": "気づけば肩がすくんでる…無意識の「いかり肩」が首を短くする原因に",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096732309.html?pn=14",
        "date": "2025-09-29 09:09:59.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。ふと鏡を見た時、あるいは寒い時、肩が耳に近づくように上がっていませんか？「力を抜いてください」と言われて...",
        "category": "head"
    },
    {
        "title": "背中の贅肉を燃やせ！ダイエットのカギを握る「肩甲骨」の秘密",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096731820.html?pn=14",
        "date": "2025-09-26 09:12:24.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「食事制限をしているのに痩せない」「背中のハミ肉が落ちない」そんなダイエットの停滞期を打破する鍵。それは...",
        "category": "body"
    },
    {
        "title": "顔が大きくなったのは「太った」からじゃない！姿勢が招く顔デカの真実",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096731764.html?pn=15",
        "date": "2025-09-22 08:38:35.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「昔より顔が四角くなった気がする」「痩せても顔だけ小さくならない」そのお悩み、脂肪やむくみケアだけでは解...",
        "category": "body"
    },
    {
        "title": "猫背を放置すると「5歳老ける」？見た目年齢と健康を蝕む姿勢の悪影響",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096731708.html?pn=15",
        "date": "2025-09-19 09:03:21.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「いつか治そう」と思って、猫背をそのままにしていませんか？今日は少し怖いお話をします。猫背が続くと。。。...",
        "category": "head"
    },
    {
        "title": "メンタルの不調は「首」から？自律神経を整える整体アプローチ",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096731641.html?pn=15",
        "date": "2025-09-18 12:09:53.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「なんとなくやる気が出ない」「不安感が強い」「眠りが浅い」心の疲れだと思っていたその症状、実は自律神経の...",
        "category": "waist"
    },
    {
        "title": "諦めないで！長年の慢性腰痛が「整体」で変わる理由",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096731578.html?pn=15",
        "date": "2025-09-12 09:29:56.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「もう何年も腰が痛いから、これは治らない」「歳だから仕方がない」そうやって痛みに慣れてしまっていませんか...",
        "category": "body"
    },
    {
        "title": "「筋トレ」と「整体」どっちが先？効率よくボディメイクする順番",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096731498.html?pn=15",
        "date": "2025-09-11 10:22:47.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「ダイエットのためにジムに通いたいけれど、整体とどっちを先にすべき？」というご相談をよくいただきます。プ...",
        "category": "body"
    },
    {
        "title": "背中を伸ばしても無意味？猫背を治すなら「骨盤」からアプローチすべき理由",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096731443.html?pn=15",
        "date": "2025-09-09 09:26:53.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「猫背を直そう」として、背中を一生懸命反らせていませんか？実はそれ、根本解決にはなっておらず、むしろ「反...",
        "category": "cold_bowel"
    },
    {
        "title": "薬に頼らない便秘解消法！「腸の位置」を整える骨盤ケア",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096731365.html?pn=15",
        "date": "2025-09-08 09:35:21.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「何日も出ないのが当たり前」「お腹が張って苦しい」女性に多い便秘のお悩み。食物繊維や水分も大切ですが、物...",
        "category": "body"
    },
    {
        "title": "デスクワークの腰痛は「座り方」で防ぐ！骨盤を立てるコツ",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096731283.html?pn=15",
        "date": "2025-09-05 10:54:57.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。1日の大半を座って過ごすデスクワーカーの皆様。夕方になると腰が砕けそうに痛くなりませんか？それは、座って...",
        "category": "general"
    },
    {
        "title": "柔軟性は「若さ」のバロメーター！整体効果を高めるストレッチの重要性",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096731085.html?pn=15",
        "date": "2025-09-04 09:17:18.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「体が硬いのは生まれつきだから」と諦めていませんか？筋肉の柔軟性は、健康と若々しさを保つために非常に重要...",
        "category": "shoulder"
    },
    {
        "title": "スマホ首の恐怖！ストレートネックが引き起こす「顔の老化」とは",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096731031.html?pn=15",
        "date": "2025-09-02 10:04:15.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「首が痛い」という自覚症状はあっても、「顔が老ける」ことまで気にしている方は少ないかもしれません。今回の...",
        "category": "body"
    },
    {
        "title": "「体幹」が弱いと太る？インナーマッスルと美容の密接な関係",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096730972.html?pn=16",
        "date": "2025-09-01 09:08:34.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「姿勢を保つのがしんどい」「下腹だけぽっこり出ている」それは、身体の内側にある筋肉、体幹（インナーマッス...",
        "category": "general"
    },
    {
        "title": "朝と夜で変えるのが正解！プロが教える「効果別」おすすめストレッチ",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096609621.html?pn=16",
        "date": "2025-08-29 09:07:33.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「ストレッチはいつやるのがいいですか？」というご質問をよくいただきます。実は、ストレッチには大きく分けて...",
        "category": "general"
    },
    {
        "title": "美容と健康の基本！効果的な「水分補給」のタイミングと量とは",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096609565.html?pn=17",
        "date": "2025-07-28 12:17:27.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。整体に来られるお客様に「お水は飲んでいますか？」と聞くと、「お茶やコーヒーなら…」と答えられる方が多いで...",
        "category": "food"
    },
    {
        "title": "原因不明のイライラや不調…「自律神経」のバランスを整える骨格ケア",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096609472.html?pn=16",
        "date": "2025-08-26 12:37:16.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「夜なかなか眠れない」「些細なことでイライラしてしまう」「胃腸の調子が悪い」病院へ行くほどではないけれど...",
        "category": "health"
    },
    {
        "title": "あなたの骨盤は大丈夫？自宅でできる簡単チェックと正しいケア方法",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096609426.html?pn=16",
        "date": "2025-08-21 10:08:36.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「私の骨盤、歪んでいるのかな？」なんとなく気になってはいるものの、自分では判断がつかないという方も多いは...",
        "category": "body"
    },
    {
        "title": "骨盤を支える要！「骨盤底筋」を鍛えて美姿勢とトラブル予防を",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096609337.html?pn=16",
        "date": "2025-08-20 13:53:58.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「骨盤矯正」という言葉は有名ですが、その骨盤を下からハンモックのように支えている筋肉をご存知ですか？今回...",
        "category": "body"
    },
    {
        "title": "後ろ姿は嘘をつかない！「姿勢」に年齢が出る理由と若見えの秘訣",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096609264.html?pn=16",
        "date": "2025-08-19 11:05:31.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。人の印象年齢は、顔のシワよりも「姿勢」や「歩き方」で決まると言われています。街中でショーウィンドウに映っ...",
        "category": "body"
    },
    {
        "title": "小顔矯正の効果を持続させたい！顔がすぐに戻ってしまう「意外な理由」",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096609160.html?pn=16",
        "date": "2025-08-18 09:48:24.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「小顔矯正を受けた直後はスッキリするのに、数日で元に戻ってしまう」そんな経験はありませんか？実は、小顔が...",
        "category": "face"
    },
    {
        "title": "整体師も愛用！お家ケアにおすすめの「魔法のローラー」活用術",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096609044.html?pn=16",
        "date": "2025-08-15 10:11:11.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/87/04/I131158704/I131158704.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。最近、自宅でのセルフケアグッズとして「フォームローラー（筋膜リリースローラー）」をお持ちの方が増えていま...",
        "category": "general"
    },
    {
        "title": "背中痩せの鍵はこれ！「肩甲骨はがし」で埋もれた天使の羽を取り戻す",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096608920.html?pn=16",
        "date": "2025-08-14 10:20:45.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「ダイエットをしても背中のお肉が落ちない」「ブラジャーの上に脂肪が乗る」その後ろ姿、年齢のせいだと諦めて...",
        "category": "head"
    },
    {
        "title": "写真写りが劇的に変わる！「姿勢」を整えて最高の自分を残しませんか？",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096608831.html?pn=16",
        "date": "2025-08-12 15:11:36.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/83/41/I131158341/I131158341.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。結婚式、旅行、成人式、同窓会…。大切なイベントの写真を後で見返したとき、「私、こんなに姿勢が悪かったの？...",
        "category": "body"
    },
    {
        "title": "肩ボトックスの前に！「盛り上がった肩」を根本から細くする美容整体",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096608562.html?pn=17",
        "date": "2025-08-10 17:22:09.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「肩の盛り上がりが気になって首が短く見える」「華奢な肩ラインに憧れて、肩ボトックスを検討している」そんな...",
        "category": "head"
    },
    {
        "title": "足を組むと足が短くなる！？骨盤の歪みが招く「見せかけの短足」の恐怖",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096608332.html?pn=17",
        "date": "2025-08-08 13:19:07.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/76/94/I131157694/I131157694.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「ズボンの裾上げをすると、左右で長さが違う」「鏡を見ると、片足だけ短く見える」そんな経験はありませんか？...",
        "category": "general"
    },
    {
        "title": "通勤電車がジムに変わる！「立っているだけ」で足の疲れをなくす方法",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096608242.html?pn=17",
        "date": "2025-08-06 19:25:57.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/74/80/I131157480/I131157480.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。毎日の通勤電車、立っているだけで足が棒のようになりませんか？「早く座りたい…」と思いながら過ごすその時間...",
        "category": "general"
    },
    {
        "title": "花粉症や肌荒れ…そのアレルギー症状、骨盤の歪みが悪化させている！？",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096608109.html?pn=17",
        "date": "2025-08-05 09:23:39.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/70/04/I131157004/I131157004.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「年々アレルギー症状がひどくなっている気がする」「薬を飲んでもスッキリしない」そのお悩み、免疫機能の誤作...",
        "category": "general"
    },
    {
        "title": "美肌と代謝の基本！「水」と「深い呼吸」が最強のデトックスである理由",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096607746.html?pn=17",
        "date": "2025-08-04 09:07:16.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/68/74/I131156874/I131156874.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。高い化粧品やサプリメントを試す前に、もっと基本的で重要なことを見落としていませんか？私たちの体を作ってい...",
        "category": "food"
    },
    {
        "title": "寝起き腰痛の救世主！「腰枕」で反り腰のナイトケアを始めよう",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096607472.html?pn=17",
        "date": "2025-08-01 09:28:45.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「仰向けで寝ると腰が浮いて痛い」「朝起きると腰がバキバキ」そんな反り腰さんに試していただきたいのが、寝て...",
        "category": "body"
    },
    {
        "title": "ストレッチは「歯磨き」と同じ！毎日やらないと気持ち悪いレベルを目指そう",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096607338.html?pn=17",
        "date": "2025-07-31 09:32:03.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/63/28/I131156328/I131156328.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「ストレッチ、やった方がいいのは分かっているけど続かない…」そんな声をよく耳にします。でも、皆さんは毎日...",
        "category": "general"
    },
    {
        "title": "「天気痛」に負けない！季節の変わり目の不調を整体で乗り切る方法",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096607249.html?pn=17",
        "date": "2025-07-29 10:37:57.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/61/77/I131156177/I131156177.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「雨が降る前は頭が痛い」「季節の変わり目に必ず体調を崩す」いわゆる「気象病」や「天気痛」にお悩みではあり...",
        "category": "general"
    },
    {
        "title": "腰痛とぽっこりお腹の元凶！深層筋「腸腰筋」が硬くなると起きること",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096606888.html?pn=17",
        "date": "2025-07-24 12:06:40.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「マッサージに行っても腰の奥の痛みが取れない」「下腹だけが出ている」その原因、背中側ではなくお腹の奥にあ...",
        "category": "cold_bowel"
    },
    {
        "title": "「疲れてない」は勘違い？アドレナリンが隠す「隠れ疲労」の恐怖",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096606799.html?pn=18",
        "date": "2025-07-22 09:45:40.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/55/98/I131155598/I131155598.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「毎日忙しいけれど、私は元気！」「週末に寝だめすれば大丈夫」そう思って頑張りすぎていませんか？今回のテー...",
        "category": "general"
    },
    {
        "title": "その腰痛、ストレスが原因かも？「脳」と「腰」の意外なつながり",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096606705.html?pn=18",
        "date": "2025-07-22 09:45:28.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「レントゲンでは異常がないのに腰が痛い」「忙しくなると腰痛が悪化する」そんな経験はありませんか？実は、腰...",
        "category": "waist"
    },
    {
        "title": "座りっぱなしは喫煙より悪い？長時間同じ姿勢が招く「寿命を縮める」リスク",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096606620.html?pn=18",
        "date": "2025-07-21 10:20:47.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「1日8時間以上座って仕事をしている」そんなデスクワーカーの皆様、身体の不調を感じていませんか？世界中で...",
        "category": "body"
    },
    {
        "title": "結婚式まであと何ヶ月？ブライダル整体を始める「ベストな時期」とは",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096606521.html?pn=18",
        "date": "2025-07-18 09:08:10.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/52/09/I131155209/I131155209.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「結婚式の準備、いつから何を始めればいいの？」美容室やエステの予約は考えていても、骨格ケアのタイミングに...",
        "category": "general"
    },
    {
        "title": "骨格タイプ別！似合うウエディングドレスの選び方と「魅せる」姿勢づくり",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096606459.html?pn=18",
        "date": "2025-07-17 13:36:46.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/51/31/I131155131/I131155131.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。結婚式の準備で一番の楽しみといえば、ドレス選び。しかし、「着たいドレス」と「似合うドレス」が違って悩んで...",
        "category": "general"
    },
    {
        "title": "二の腕が痩せないのは「内巻き」のせい？整体で叶えるマイナス3cmの視覚効果",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096606372.html?pn=18",
        "date": "2025-07-14 10:23:04.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/50/03/I131155003/I131155003.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「ダイエットしても二の腕だけタプタプ…」「ノースリーブが着られない」そんなお悩みを抱えていませんか？実は...",
        "category": "general"
    },
    {
        "title": "肩こりの特効薬は「腕」！？指先・腕の疲れをリセットして肩を軽くする方法",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096606290.html?pn=18",
        "date": "2025-07-10 13:07:11.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「肩が凝って仕方がない」という時、肩を揉んでも一時的にしか楽になりませんよね。今回は視点を変えて、肩こり...",
        "category": "head"
    },
    {
        "title": "忙しい人こそ湯船へ！お家での最強セルフケアは「入浴」にあり",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096606224.html?pn=18",
        "date": "2025-07-10 13:06:57.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/48/33/I131154833/I131154833.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「整体に行く時間がない」「自宅で何かケアしたい」そんな方に、私たちが一番におすすめしていること。それは、...",
        "category": "general"
    },
    {
        "title": "枕を変えても首が痛い！「寝るだけ」では治らないストレートネックの真実",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096593037.html?pn=18",
        "date": "2025-07-08 10:46:27.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/76/54/I131137654/I131137654.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「ストレートネック矯正枕」といった商品が人気ですが、果たして寝るだけでストレートネックが治る？のでしょう...",
        "category": "head"
    },
    {
        "title": "なんとなく不調…それ、「背骨の硬さ」からくる自律神経の乱れかも？",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096592797.html?pn=19",
        "date": "2025-07-08 10:44:13.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/75/56/I131137556/I131137556.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「検査しても異常なしと言われるけれど、動悸やめまいがする」「急にカーッと熱くなったり、不安感に襲われたり...",
        "category": "head"
    },
    {
        "title": "一生に一度の晴れ舞台！花嫁姿を格上げする「天使の羽」の作り方",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096551146.html?pn=19",
        "date": "2025-07-07 13:49:14.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/17/67/I131081767/I131081767.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。結婚式を控えているプレ花嫁の皆様、おめでとうございます。ドレスの試着をした際、「背中のラインが丸い」「肩...",
        "category": "general"
    },
    {
        "title": "呼吸が浅いのは肋骨のせい？筋肉をほぐして「痩せる呼吸」を手に入れよう",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096551065.html?pn=19",
        "date": "2025-07-07 13:48:13.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/17/40/I131081740/I131081740.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「深呼吸をしてください」と言われて、胸いっぱい吸い込めますか？もし苦しさを感じるなら、上半身の筋肉が鎧の...",
        "category": "body"
    },
    {
        "title": "目の疲れが取れない…目薬の前に試してほしい「猫背」の改善",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096369107.html?pn=19",
        "date": "2025-07-04 09:47:16.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。現代病とも言える眼精疲労。「目がショボショボする」「ピントが合わない」と、目薬を常備していませんか？実は...",
        "category": "head"
    },
    {
        "title": "腰痛の原因は水分不足かも？筋肉の「脱水」を防いで痛みを予防する方法",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096368957.html?pn=19",
        "date": "2025-07-04 09:45:55.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「姿勢には気をつけているのに腰痛が治らない」そんな時は、少し視点を変えてみましょう。実は、栄養状態や水分...",
        "category": "waist"
    },
    {
        "title": "背中が痛い・苦しい…それ、「隠れ猫背」と呼吸浅くなっていませんか？",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096308651.html?pn=19",
        "date": "2025-07-03 10:03:36.0",
        "image_url": "",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「背中の張りが取れない」「ブラジャーのホック周辺が痛い」「深呼吸がしづらい」肩こりや腰痛ほどメジャーでは...",
        "category": "head"
    },
    {
        "title": "スーツ姿が見違える！デキる男はなぜ「姿勢」をメンテナンスするのか",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096308311.html?pn=19",
        "date": "2025-07-03 10:00:40.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/89/28/I130758928/I130758928.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。整体や骨盤矯正は女性のものだと思っていませんか？実は最近、ビジネスパフォーマンスを上げたい男性のご来院が...",
        "category": "body"
    },
    {
        "title": "肩こりさん必見！「筋膜のつながり」を利用して全身ゆるゆるボディへ",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096191227.html?pn=19",
        "date": "2025-07-01 10:35:34.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/36/15/I130603615/I130603615.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「肩が凝りすぎて、鉄板が入っているみたい」そんな頑固な肩こりにお悩みの方、肩だけを一生懸命揉んでいません...",
        "category": "shoulder"
    },
    {
        "title": "頭痛薬が手放せないあなたへ。そのズキズキ、「緊張型頭痛」かもしれません",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096191110.html?pn=19",
        "date": "2025-07-01 10:34:13.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/35/33/I130603533/I130603533.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「天気が悪くなると頭が痛い」「夕方になると頭が締め付けられる」日本人の数千人が悩んでいると言われる慢性頭...",
        "category": "head"
    },
    {
        "title": "春はデトックスの季節！冬に溜め込んだ「姿勢の歪み」をリセットしよう",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096116161.html?pn=19",
        "date": "2025-06-30 09:13:49.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/64/68/I130506468/I130506468.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。ポカポカとした陽気の日が増えてきましたね。実は、春は姿勢改善にオススメな季節だということをご存知ですか？...",
        "category": "body"
    },
    {
        "title": "坐骨神経痛は手術の前に！お尻の筋肉を緩めればしびれは変わる",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096116081.html?pn=20",
        "date": "2025-06-30 09:12:42.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/63/46/I130506346/I130506346.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「太ももの裏からふくらはぎにかけて、電気が走るような痛みがある」「長時間座っていると、足先がしびれてくる...",
        "category": "general"
    },
    {
        "title": "首や指をポキポキ鳴らす癖、実は危険？関節音の正体と身体への影響",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096043448.html?pn=20",
        "date": "2025-06-28 16:38:43.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/91/71/I130409171/I130409171.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。首を回したり、指を曲げたりした時に「ポキッ」と音が鳴ると、なんとなくスッキリした気分になりませんか？無意...",
        "category": "general"
    },
    {
        "title": "足を組む癖が直らない？骨盤が歪む「日常のNG行動」と改善策",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA096043381.html?pn=20",
        "date": "2025-06-28 16:37:36.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/91/02/I130409102/I130409102.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「気づくと足を組んでいる」「カバンをいつも同じ肩にかけている」無意識にやっているその癖、実は身体のバラン...",
        "category": "body"
    },
    {
        "title": "腕が上がらない！その肩の痛み、五十肩？それとも巻き肩？",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA095953817.html?pn=20",
        "date": "2025-06-27 09:37:18.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/05/55/I130290555/I130290555.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「洗濯物を干す時に肩が痛い」「電車のつり革を持つのが辛い」ある日突然感じる、肩の痛み。「もしかして四十肩...",
        "category": "general"
    },
    {
        "title": "腰痛持ちさん必見！寝る前に3分でできる「腸腰筋」ストレッチ",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA095953740.html?pn=20",
        "date": "2025-06-27 09:36:33.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/02/68/I130290268/I130290268.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「朝起きると腰が痛い」「長時間座った後、腰が伸びない」そんな腰痛にお悩みの方。今日はご自宅でできる腰痛改...",
        "category": "waist"
    },
    {
        "title": "息苦しさや疲れやすさは「筋肉の硬さ」が原因？呼吸が浅くなるメカニズム",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA095891214.html?pn=20",
        "date": "2025-06-26 09:14:03.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/74/12/I130207412/I130207412.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「深呼吸をしようとしても空気が入ってこない」「気づくと呼吸が止まっている」ストレス社会と言われる現代、呼...",
        "category": "general"
    },
    {
        "title": "腸内からデトックス！「発酵食品」と整体で叶える美肌とくびれ",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA095891135.html?pn=20",
        "date": "2025-06-26 09:13:11.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/67/81/I130206781/I130206781.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「肌が荒れやすい」「便秘がちでお腹が張る」そんな時は、腸内環境が乱れているサインです。美しさは内臓の健康...",
        "category": "food"
    },
    {
        "title": "枕難民を卒業しよう！熟睡のカギは「枕選び」の前に「首のカーブ」",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA095776461.html?pn=20",
        "date": "2025-06-24 09:53:47.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/46/72/I130054672/I130054672.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「どの枕を使っても首が痛い」「オーダーメイド枕を作ったのに合わない気がする」そんな「枕難民」になっていま...",
        "category": "general"
    },
    {
        "title": "「豆」は女性の味方！筋肉と美容に欠かせない植物性タンパク質の力",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA095776336.html?pn=20",
        "date": "2025-06-24 09:52:36.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/45/66/I130054566/I130054566.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「整体なのに食事の話？」と思われるかもしれませんが、私たちの身体を作っているのは、日々の食事です。いくら...",
        "category": "general"
    },
    {
        "title": "首のシワ・短さが気になる…姿勢改善で叶える「憧れの白鳥ネック」",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA095723993.html?pn=20",
        "date": "2025-06-23 10:22:09.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/44/95/I129984495/I129984495.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「首が太く短く見える」「年齢とともに首のシワが目立ってきた」お顔のケアは念入りにしていても、首元のケアは...",
        "category": "general"
    },
    {
        "title": "朝起きるのが辛い方へ。体内時計をリセットし「スッキリ目覚める」朝習慣",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA095723937.html?pn=21",
        "date": "2025-06-23 10:21:22.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/44/03/I129984403/I129984403.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「目覚ましが鳴っても布団から出られない」「午前中は頭が働かない」それは、身体のリズムである「体内時計」が...",
        "category": "general"
    },
    {
        "title": "仕事中の眠気に勝つ！脳をシャキッとさせる「酸欠解消」メソッド",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA095567318.html?pn=21",
        "date": "2025-06-22 17:31:50.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/61/64/I129776164/I129776164.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「ランチの後に強烈な眠気が襲ってくる」「会議中に頭がボーッとして集中できない」そんな経験は誰にでもありま...",
        "category": "health"
    },
    {
        "title": "眠れないのは首こりのせい？不眠と自律神経の深い関係",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA095567258.html?pn=21",
        "date": "2025-06-22 17:31:40.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/60/51/I129776051/I129776051.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「布団に入ってもなかなか寝付けない」「夜中に何度も目が覚める」「朝起きても疲れが取れていない」そんな不眠...",
        "category": "health"
    },
    {
        "title": "立ち仕事・デスクワーク必見！その日のうちにリセットする「足のむくみ解消法」",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA095567139.html?pn=21",
        "date": "2025-06-22 17:31:27.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/58/94/I129775894/I129775894.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。夕方になると足が重だるい、靴下の跡が消えない…。女性の天敵である「むくみ（浮腫）」ですが、放置するとその...",
        "category": "face"
    },
    {
        "title": "お尻から足にかけてのしびれ…その「坐骨神経痛」の原因、筋肉かも？",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA095567049.html?pn=21",
        "date": "2025-06-22 17:31:13.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/56/67/I129775667/I129775667.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「長時間座っていると、お尻から太ももの裏が痛くなる」「足先にピリピリとしたしびれを感じる」それは坐骨神経...",
        "category": "waist"
    },
    {
        "title": "整体の「ボキボキ」音、実は骨の音じゃない？痛くない施術で安心の矯正を",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA095566836.html?pn=21",
        "date": "2025-06-20 09:30:32.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/55/13/I129775513/I129775513.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。整体やカイロプラクティックというと、首や腰をひねって「ボキボキッ！」と鳴らすイメージがありませんか？「あ...",
        "category": "general"
    },
    {
        "title": "動けない激痛！ぎっくり腰になった時の正しい応急処置と回復後のケア",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA095566770.html?pn=21",
        "date": "2025-06-20 09:29:36.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/54/05/I129775405/I129775405.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「重いものを持ち上げた瞬間、腰に電撃が走った」「朝、顔を洗おうとしたら動けなくなった」魔女の一撃とも呼ば...",
        "category": "waist"
    },
    {
        "title": "腹筋しても凹まない！？ぽっこりお腹の原因は「反り腰」にあり",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA095510186.html?pn=21",
        "date": "2025-06-19 09:53:52.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/95/18/I129699518/I129699518.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「手足は細いのに、お腹だけ出ている（幼児体型）」「腹筋を毎日しているのに効果がない」もしそうなら、その原...",
        "category": "general"
    },
    {
        "title": "食事制限だけでは限界？整体師が教える「ダイエットへの近道」",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA095510078.html?pn=21",
        "date": "2025-06-19 09:52:55.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/93/48/I129699348/I129699348.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「若い頃は少し食事を抜けば痩せたのに、今は何をしても痩せない」「体重は減ったのに、お腹周りの浮き輪肉がな...",
        "category": "body"
    },
    {
        "title": "冷え性は万病の元！オフィスでもできる「体が温まる簡単ストレッチ」",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA095402176.html?pn=21",
        "date": "2025-06-17 10:50:32.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/45/17/I129554517/I129554517.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「手足が冷えて眠れない」「暖房をつけても身体の芯が寒い」冬場だけでなく、夏の冷房でも起こる「冷え」にお悩...",
        "category": "general"
    },
    {
        "title": "産後ママ必読！骨盤矯正はいつから？体型戻しのベストタイミング",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA095402079.html?pn=22",
        "date": "2025-06-17 10:49:33.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/43/48/I129554348/I129554348.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。出産という大仕事を終えたママさん、本当にお疲れ様です。「産前のズボンが入らない」「抱っこ紐で腰が痛い」「...",
        "category": "body"
    },
    {
        "title": "SNSで話題の「肩甲骨はがし」危険なセルフケアとプロの施術の違い",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA095353638.html?pn=22",
        "date": "2025-06-16 11:51:41.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/04/39/I129490439/I129490439.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。InstagramやTikTokでよく見かける「肩甲骨はがし」。バキバキと音を鳴らしたり、肩甲骨に指を深...",
        "category": "general"
    },
    {
        "title": "姿勢キープの鍵！インナーマッスルが弱いと「骨格矯正」も無駄になる？",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA095353548.html?pn=22",
        "date": "2025-06-16 11:50:32.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/03/01/I129490301/I129490301.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「良い姿勢をしようと思っても、すぐに疲れてしまう」「整体で整えても、またすぐに歪んでしまう」そんな方に知...",
        "category": "news"
    },
    {
        "title": "便秘薬に頼りたくない方へ。骨盤の歪みを整えて「出す力」を取り戻す",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA095293789.html?pn=22",
        "date": "2025-06-15 09:11:59.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/10/66/I129411066/I129411066.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。女性に多いお悩みの一つ、「便秘」。水分不足や食物繊維不足ももちろん関係しますが、なぜ便秘になるのか、その...",
        "category": "cold_bowel"
    },
    {
        "title": "首こりで頭が重い…原因は「首」ではなく「鎖骨の詰まり」にあり！",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA095293452.html?pn=22",
        "date": "2025-06-15 09:07:15.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/06/27/I129410627/I129410627.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「寝ても覚めても首が重だるい」「首の後ろに何かが乗っているような感覚がある」そんな慢性的な首の重だるさを...",
        "category": "general"
    },
    {
        "title": "二重顎は太ったからじゃない？スマホ首が招く「顔のたるみ」の真実",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA095247288.html?pn=22",
        "date": "2025-06-14 09:55:00.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/94/39/I129349439/I129349439.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。体重は増えていないのに、「最近あご周りがもたつく」「写真で見ると二重顎が目立つ」…そんな二重顎にお悩みの...",
        "category": "general"
    },
    {
        "title": "整体だけでは足りない？効果を持続させるために「ストレッチ」が大事な理由",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA095247087.html?pn=22",
        "date": "2025-06-14 09:53:43.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/93/16/I129349316/I129349316.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「整体に行った直後は調子が良いのに、数日で戻ってしまう」そんな経験はありませんか？実は、施術の効果を長持...",
        "category": "general"
    },
    {
        "title": "原因不明の不調は「自律神経」のせい？背骨を整えて心と体をリセットしよう",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA095190481.html?pn=22",
        "date": "2025-06-13 10:41:37.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/42/09/I129274209/I129274209.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「検査をしても異常はないのに、動悸や息切れがする」「夜眠れない」「急に汗が出る」こうした不定愁訴（ふてい...",
        "category": "health"
    },
    {
        "title": "腰痛の正体は腰じゃない？「お尻の硬さ」が引き起こす痛みのメカニズム",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA095190231.html?pn=22",
        "date": "2025-06-13 10:38:55.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/38/86/I129273886/I129273886.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「朝起きるときに腰が痛い」「長時間座っていると腰が固まる」慢性的な腰痛に悩まされている方の多くが、痛い場...",
        "category": "waist"
    },
    {
        "title": "腸内環境と姿勢の意外な関係！猫背が招く「隠れ便秘」と肌荒れのリスク",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA095129623.html?pn=22",
        "date": "2025-06-12 10:31:42.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/26/19/I129192619/I129192619.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「ヨーグルトや食物繊維を摂っているのに便秘が治らない」「お腹がいつも張っている気がする」その不調、実は腸...",
        "category": "cold_bowel"
    },
    {
        "title": "「食べてないのに太る」はなぜ？痩せにくい体質を変える骨格アプローチ",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA095005032.html?pn=23",
        "date": "2025-06-12 09:22:17.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/60/40/I129026040/I129026040.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「昔と同じ食事量なのに太るようになった」「ダイエットをしても体重が落ちない」年齢とともに感じるこの変化、...",
        "category": "general"
    },
    {
        "title": "足首が硬いと太くなる？ふくらはぎのむくみを撃退する「足首柔軟」の重要性",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA095004914.html?pn=23",
        "date": "2025-06-10 10:03:07.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/59/32/I129025932/I129025932.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「夕方になると足が象のようにパンパンになる」「靴下の跡がくっきり残って消えない」そんなしつこいふくらはぎ...",
        "category": "face"
    },
    {
        "title": "スマホ・PCによる眼精疲労…目のホットタオルだけでは治らない理由",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA094784371.html?pn=23",
        "date": "2025-06-09 09:59:57.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/14/40/I128731440/I128731440.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。現代人の悩みでトップクラスに多いのが「眼精疲労」。「目が重い」「ピントが合わない」「目の奥が痛い」と感じ...",
        "category": "head"
    },
    {
        "title": "猫背を治したい！意識すべきは「背筋を伸ばす」ことよりも「〇〇」",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA094783949.html?pn=23",
        "date": "2025-06-07 08:46:17.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/10/35/I128731035/I128731035.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「姿勢が悪いと言われる」「写真に写る自分の姿が丸まっている」そんなコンプレックスをお持ちの方は多いはず。...",
        "category": "body"
    },
    {
        "title": "そのめまいや頭痛、ストレートネックが原因かも？首のカーブを取り戻す重要性",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA094783532.html?pn=23",
        "date": "2025-06-06 09:55:48.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/11/18/I128731118/I128731118.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「病院に行くほどではないけれど、なんとなく不調が続く」「ふとした瞬間にめまいや立ちくらみがする」そんなお...",
        "category": "shoulder"
    },
    {
        "title": "夏バテの原因は「自律神経」？骨格を整えて暑さに負けない体づくり",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA094598370.html?pn=23",
        "date": "2025-06-05 09:44:26.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/20/01/I128482001/I128482001.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「体がだるくてやる気が出ない」「食欲がない」「寝ても疲れが取れない」夏になると、こうした不調を感じること...",
        "category": "general"
    },
    {
        "title": "夕方のパンパン足にさよなら！ふくらはぎのむくみを根本からスッキリさせる方法",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA094597651.html?pn=23",
        "date": "2025-06-03 09:55:00.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/13/17/I128481317/I128481317.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。夕方になると靴がきつい、足首が埋もれて見える…。多くの女性を悩ませる「ふくらはぎのむくみ」。マッサージや...",
        "category": "face"
    },
    {
        "title": "振袖お肉にさようなら！スッキリ二の腕を作る秘訣は「巻き肩」改善にあり",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA094544947.html?pn=23",
        "date": "2025-06-02 10:24:22.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/08/76/I128410876/I128410876.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。薄着の季節になると気になるのが「二の腕」。「ダイエットをしても二の腕だけ細くならない」「手を振るとお肉が...",
        "category": "general"
    },
    {
        "title": "肩こりさん必見！ガチガチの背中が「全身ゆるゆる」に変わる深層ケア",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA094370393.html?pn=23",
        "date": "2025-05-30 09:48:27.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/51/61/I128175161/I128175161.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「肩が凝りすぎて、どこが痛いのかもわからない」「マッサージ店で『硬すぎますね』と驚かれるのが日常茶飯事」...",
        "category": "shoulder"
    },
    {
        "title": "スマホ首を放置しないで！ストレートネックが引き起こす不調と改善への近道",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA094139660.html?pn=23",
        "date": "2025-05-26 11:26:07.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/59/43/I127865943/I127865943.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。ふと鏡を見たとき、顔が体より前に出ていませんか？あるいは、上を向こうとすると首の後ろに詰まりや痛みを感じ...",
        "category": "shoulder"
    },
    {
        "title": "その頭痛、薬に頼る前に！原因は「首」ではなく「腕のねじれ」かもしれません",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA092550630.html?pn=24",
        "date": "2025-05-23 19:04:35.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/42/25/I125724225/I125724225.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「夕方になると頭が締め付けられるように痛い」「マッサージに行っても、翌日にはまた頭痛がする」そんな頑固な...",
        "category": "head"
    },
    {
        "title": "姿勢改善で痩せ体質へ！骨盤の歪みが引き起こす「下半身太り」の真実とは",
        "link": "https://beauty.hotpepper.jp/kr/slnH000757569/blog/bidA092550494.html?pn=24",
        "date": "2025-05-19 22:31:32.0",
        "image_url": "https://imgbp.hotp.jp/CSP/IMG_BLOG_ORG_K/38/43/I125723843/I125723843.jpg?impolicy=HPB_policy_default&w=349&h=349",
        "excerpt": "こんにちは、美容整体ReLUMI（リルミ）天王寺院です。「最近、体重は変わらないのに体型が崩れてきた」「下半身だけどうしても痩せない」そんなお悩みをお持ちではあ...",
        "category": "body"
    }
];
