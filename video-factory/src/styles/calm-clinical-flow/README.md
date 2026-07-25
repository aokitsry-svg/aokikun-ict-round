# Calm Clinical Flow

医療・衛生領域向けの、落ち着いた説明モーション部品です。

正式な制作ルールと参照分析は
[`style-profiles/calm-clinical-flow.md`](../../../style-profiles/calm-clinical-flow.md)
を正本とします。

## Main exports

- `CalmClinicalFlow`: 導入・段階カード・締めをまとめた10秒の基準構成
- `CalmClinicalIntro`: 濃紺の導入画面
- `CalmClinicalSequentialHeader`: 見出し→アクセントライン→補足文の順次表示
- `CalmClinicalCircleWipe`: 円形ワイプ
- `CalmClinicalStepFlow`: 横並び / 縦並びへ自動変換する段階カード
- `CalmClinicalOutro`: 濃紺の締め画面
- `calmClinicalLayout`: 横型・縦型の寸法
- `calmClinicalMinimumType`: 本編用の最低文字サイズ

## Usage

```tsx
import {CalmClinicalFlow} from "./styles/calm-clinical-flow";

<CalmClinicalFlow
  format="vertical"
  copy={{
    introTitleLines: ["確認の流れを、", "ひと目で。"],
    flowHeading: "視線を、ひとつの流れに。",
  }}
  steps={[
    {number: "01", label: "見る", detail: "現状を確認", accent: "#8EC5D6"},
    {number: "02", label: "気づく", detail: "要点を整理", accent: "#F26B5B"},
    {number: "03", label: "つなぐ", detail: "次の行動へ", accent: "#67B893"},
  ]}
/>;
```

`format="horizontal"` では段階カードが横並びになり、
`format="vertical"` では同じ情報が縦並びになります。

## Production guardrails

- 縦型の補足文は40px未満へ縮小しない。
- 縦型のカード本文は36px未満へ縮小しない。
- 縦型の安全余白は左右72px、上112px、下116px以上。
- 文字が収まらない場合は縮小せず、文章を短くするか場面を分ける。
- 同時に強調する主見出しは1つ、段階カードは2〜3枚を基本とする。
- 提供原稿にない医学的主張、効果、比較、推奨、数値を追加しない。
