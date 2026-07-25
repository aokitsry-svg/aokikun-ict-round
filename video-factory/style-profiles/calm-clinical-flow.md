# Style profile: Calm Clinical Flow

- Profile ID: `calm-clinical-flow`
- Status: Approved for reuse

## Reference scope

- Source URL: https://www.youtube.com/watch?v=NRUiD94aBwI
- Analyzed segment: 0:00–1:30（指定された先頭90秒）
- Intended use: 医療・衛生領域の説明動画、院内教育、ラウンド案内、10秒のStyleTest
- Observed source: 1280×720 / 24fps / 音声あり
- Do not reproduce: 元動画固有の文章、ロゴ、人物、キャラクター、線画、図解、画像、音楽、効果音、書体の癖、濃紺地に手描き線を組み合わせた固有意匠

## One-sentence character

大きな概念を一つ提示し、線や小要素を語りの順に増やしながら、連続した視線で次の概念へ運ぶ説明型モーション。

## Approved reuse contract

- Formal style name: **Calm Clinical Flow**
- Canonical profile: `style-profiles/calm-clinical-flow.md`
- Canonical code: `src/styles/calm-clinical-flow/`
- Horizontal composition: `CalmClinicalFlowHorizontal`（1920×1080）
- Vertical composition: `CalmClinicalFlowVertical`（1080×1920）
- Standard sequence: 濃紺の導入 → 順次見出し → 円形ワイプ → 2〜3枚の段階カード → 円形ワイプ → 濃紺の締め
- Format conversion: `format` を `horizontal` / `vertical` へ切り替えるだけで、カードが横並び / 縦並びへ自動変換される。
- Copy replacement: `copy` で導入・工程・締めの文章を差し替える。`steps` で番号、見出し、本文、アクセント色を差し替える。
- Content limit: 1画面の主見出しは1つ、段階カードは2〜3枚、カード本文は1行を基本とする。
- Medical safety: 制作原稿にない医学的主張、効果、比較、推奨、数値を追加しない。

## Scene timeline

場面転換検出（しきい値0.22）では 4.833秒、45.042秒、56.250秒、77.000秒、79.375秒に大きな画面変化があった。内部では0.5〜4秒単位の小さな説明ビートが連続する。

| Time | Abstracted scene role | Observed timing principle |
|---|---|---|
| 0.0–4.8s | タイトルを線・文字・補助情報の順に組み立てる | 約1.8秒で構築し、約2.5秒静止 |
| 4.8–14.5s | 中心語へ寄り、文字の分解・再配置で概念を開く | 0.6〜1.2秒のズーム、2〜4秒の緩い成長 |
| 14.5–22.7s | 中心語を固定し、周囲に補助線と操作要素を加える | 主役を先に見せ、0.25〜0.7秒ずつ追記 |
| 22.7–36.5s | 一本の連続線で変化を説明する | 線はほぼ等速、要点で0.5〜1.0秒減速 |
| 36.5–45.0s | 線の終点から具体例へ意味を保ったまま寄る | 0.8〜1.4秒の意味的ズーム |
| 45.0–56.25s | 多数要素の全体像と注目箇所を往復する | 全景→焦点リング→全景、各1〜2秒 |
| 56.25–77.0s | 明るい面へ切り替え、図を左から順に構築する | 軸→線→比較線、0.4〜1.2秒ずつ |
| 77.0–79.38s | 短い章タイトルで次の内容を予告する | 約2秒の明確な静止 |
| 79.38–90.0s | 最小限の要素を順番に配置し、関係を見せる | 入場0.5〜1.0秒、関係提示後は約4秒保持 |

## Scene grammar

- Typical scene length: 大きな場面は約11〜40秒。内部の説明ビートは0.5〜4秒。
- Information order: 結論となる大きな語 → 補助線 → 小要素 → 関係性 → 次の大きな語。
- Opening pattern: 暗い余白の中央に、細い補助線から主見出しを組み立てる。
- Closing pattern: 主役を中央に固定し、関係を示す最小要素を残して静止する。
- Pause / breathing space: 主見出し後2〜3秒、章タイトル後約2秒、関係図完成後3〜4秒。
- Tempo: 一定の拍よりも説明の文節を優先。小要素は0.25〜0.7秒間隔で追加し、2〜4個ごとに短い間を置く。

## Layout

- Primary alignment: 章タイトルは中央揃え、説明図は中心軸または左から右への流れを基準にする。
- Safe margins: 元映像では主情報を画面幅の中央約70〜80%へ置く。医療向けでは横型の左右120px・上下78px以上、縦型の左右72px・上112px・下116px以上を安全余白とする。
- Information density: 通常場面は画面の60〜85%を空ける。全体像を示す場面だけ意図的に密度を上げ、直後に焦点を一つへ戻す。
- Image-to-text balance: 同時に読ませる主見出しは1つ、補助情報は最大3つ。図と文字を同じ強さにしない。
- Mobile legibility notes: 縦型では3項目を横並びにせず縦積みとする。細線は3px以上、本編のカード本文は36px以上、補足文は40px以上とする。

## Typography

- Heading hierarchy: 主見出しは画面高の約9〜13%、章見出しは約6〜8%、補助ラベルは約2.5〜4%。
- Body hierarchy: 主見出し1つ、補助文1つ、短いラベル最大3つまで。
- Weight and emphasis: 主見出し700〜800、本文500〜600、番号や短いラベル700。
- Line length and line spacing: 日本語見出しは横型14〜20字、縦型10〜14字／行。行間1.12〜1.25。
- Text entrance / exit: 位置移動24〜72px＋透明度、またはクリップによる0.45〜0.75秒の出現。退場は0.35〜0.6秒。
- Minimum hold: 主見出し1.8秒以上、短いラベル1.4秒以上、2行本文2.4秒以上。

### Production minimum type sizes

本編では、下表を「推奨値」ではなく下限として扱う。画面へ収まらない場合は文字を縮小せず、文章を短くするか場面を分ける。

| Role | Horizontal 1920×1080 | Vertical 1080×1920 |
|---|---:|---:|
| 導入・締めの主見出し | 96px以上 | 88px以上 |
| 工程場面の見出し | 64px以上 | 64px以上 |
| 導入・工程・締めの補足文 | 30px以上 | **40px以上** |
| カード見出し | 44px以上 | 48px以上 |
| カード内本文 | 28px以上 | **36px以上** |
| 内容を持つ短いラベル | 28px以上 | 36px以上 |
| 管理用メタ情報 | 22px以上 | 26px以上 |

- 縦型の本文は、カード内であっても36px未満へ縮小しない。
- 縦型の補足文は40px未満へ縮小しない。
- 文字数が多い場合は、1行の縮小ではなく2行化または場面分割を優先する。
- 縦型の左右安全余白72px、上112px、下116pxを本文・カードともに守る。
- カード内側は左右38px以上を確保し、番号と本文の間を34px以上空ける。
- スマートフォン確認では100%表示だけでなく、縮小プレビューでも主見出し・カード本文・番号の順が判別できることを確認する。

## Color and surface

- Observed contrast principle: 暗い面と明るい面を章単位で切り替え、線と文字は高コントラストに保つ。
- Medical adaptation palette:
  - Deep ink: `#173B4A`
  - Warm white: `#F7F8F4`
  - Coral: `#F26B5B`
  - Soft blue: `#8EC5D6`
  - Mint: `#A8DCC8`
  - Secondary text: `#55717A`
- Background behavior: 1場面1色を基本とし、弱い放射グラデーションは視線の中心だけに使う。
- Accent usage: コーラルは進行・注目箇所のみに限定し、画面面積の10%未満とする。
- Contrast: 通常文字はWCAGの可読性を損なわない濃淡差を確保する。淡色同士で本文を組まない。
- Cards, borders, shadows: 角丸24〜32px、境界線2〜3px、影は低コントラスト。装飾よりグルーピングを目的に使う。

## 視線誘導

- 最初に最大の見出しを一つだけ見せる。
- 線は左→右、または上→下へ一方向に伸ばし、次に現れる項目の位置を先に予告する。
- 小要素は連続方向へ24〜72px移動して現れ、視線を逆戻りさせない。
- 密集場面では全要素を同時に強調せず、直径120〜220px相当の焦点リングを1つだけ使う。
- 場面転換前は主役を拡大または画面端へ運び、次画面の入口にする。

## Motion rules

| Element | Direction | Distance | Duration | Easing | Delay pattern |
|---|---|---:|---:|---|---|
| Main title | 下→定位置、またはクリップ展開 | 36–72px | 0.55–0.75s | `cubic-bezier(0.22, 1, 0.36, 1)` | 補助線の0.15–0.3s後 |
| Supporting text | 下→定位置 | 24–48px | 0.45–0.65s | ease-out | 主見出しの0.2–0.35s後 |
| Diagram item | 進行方向へ | 32–80px | 0.45–0.7s | ease-out、オーバーシュートなし | 0.6–1.0s間隔 |
| Connecting line | 左→右／上→下 | 経路全体 | 0.8–1.6s | linear〜弱いease-in-out | 項目より0.1–0.2s先行 |
| Focus ring | 中心から外へ | 8–16%拡大 | 0.45–0.7s | ease-out | 対象完成の0.15s後 |
| Semantic zoom | 主役方向 | 画面の8–18% | 0.7–1.2s | ease-in-out cubic | 場面末尾 |
| Surface transition | 画面端から円形／面で覆う | 画面全体 | 0.6–0.85s | ease-in-out cubic | 3〜5秒に最大1回 |

### Observed vs. adapted motion

- 参照映像には画面幅の20〜50%に及ぶ大きな文字移動・ズームがある。
- 医療向けStyleTestでは酔いと視認負荷を避け、通常要素の移動を24〜72px、ズームを8〜12%へ抑える。
- 参照映像の線描画はほぼ等速。情報カードの入場は減速して止まり、跳ね返りは使わない。
- 強い切り替えの後は最低1.4秒、主メッセージ完成後は最低1.8秒の静止を置く。

## Audio relationship

- Audio structure: 波形は連続したナレーションの文節が中心で、一定のビートへ機械的に合わせる構成ではない。
- Beat synchronization: 主要画面変化は語句・文節の境界に合わせる。検出された大きな画面変化の直前後には音量の山または短い間がある箇所が多い。
- Sound effects: 元音源の効果音は複製しない。必要な場合は、線の終点や焦点リングに小さな独自音を1回だけ置く。
- Silence / pause: 0.2〜0.7秒程度の短い無音区間が複数ある。無音直前に動きを止め、次の文節開始で次要素を出す。
- StyleTest policy: 今回のStyleTestは無音。読み上げや音楽がなくても情報順序が分かるかを先に検証する。

## Reusable Remotion components

- `CalmClinicalIntro`: 濃紺の導入面と安全余白、装飾リングを提供する。
- `CalmClinicalSequentialHeader`: 見出し、補足文、アクセントラインを順次表示する。
- `CalmClinicalCircleWipe`: 画面端の円形展開による章切り替え。
- `CalmClinicalStepFlow`: 段階カードを横型では横並び、縦型では縦並びへ自動変換する。
- `CalmClinicalStepCard`: 番号・主語・補助文を一つの情報単位として表示する。
- `CalmClinicalOutro`: 濃紺の締め面と結論の保持時間を提供する。
- `calmClinicalLayout`: 横・縦の文字サイズ、安全余白、カード間隔を一元管理する。
- `calmClinicalMinimumType`: 本編用の最低文字サイズをコード上で参照できる。
- Adjustable props: `format`、`copy`、`steps`、`start`、`duration`、`direction`、`distance`、`accent`、`label`、`detail`。

## Medical / hygiene adaptation

- Trust and cleanliness adjustments: 手描きの揺れや激しい回転を使わず、幾何形状・整列・穏やかな減速で清潔感を作る。
- Claims that must not be added: 有効性、改善率、感染減少、推奨度、診断・治療・予防効果など、提供原稿にない医学的主張。
- Minimum reading time: 短い見出し1.8秒、2行本文2.4秒、3項目の完成状態1.6秒以上。
- Accessibility considerations: 情報を色だけで区別しない。番号と文字を併用し、縦型のカード本文36px以上・補足文40px以上を維持する。

## 10-second style test acceptance criteria

- [x] The source is not visually copied.
- [x] The intended atmosphere is recognizable.
- [x] Text is readable on a smartphone.
- [x] Timing and easing are deliberate.
- [x] The test works without narration.
- [x] No unsupported medical claim is present.
- [x] 横型1920×1080と縦型1080×1920で同じ情報順序を保つ。
- [x] 開始・中間・終了の各静止画で安全余白と文字表示を確認する。
- [x] StyleTest承認後、Calm Clinical Flowとして正式な再利用部品へ整理した。
