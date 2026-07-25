import type {CSSProperties} from "react";
import {AbsoluteFill, Easing, useCurrentFrame} from "remotion";
import {
  AnimatedRule,
  CircleWipe,
  Reveal,
  StepCard,
  timedProgress,
} from "./primitives";
import {
  calmClinicalFontFamily,
  calmClinicalPalette,
  getCalmClinicalLayout,
  type CalmClinicalFormat,
} from "./tokens";

export type CalmClinicalStep = {
  number: string;
  label: string;
  detail: string;
  accent: string;
};

export type CalmClinicalFlowCopy = {
  introEyebrow: string;
  introTitleLines: string[];
  introSupportingText: string;
  flowHeading: string;
  flowSupportingText: string;
  outroEyebrow: string;
  outroTitleLines: string[];
  outroSupportingText: string;
};

export type CalmClinicalFlowProps = {
  format: CalmClinicalFormat;
  copy?: Partial<CalmClinicalFlowCopy>;
  steps?: CalmClinicalStep[];
};

type SceneProps = {
  frame: number;
  format: CalmClinicalFormat;
};

const defaultCopy: CalmClinicalFlowCopy = {
  introEyebrow: "STYLE TEST / CLINICAL ROUND",
  introTitleLines: ["確認の流れを、", "ひと目で。"],
  introSupportingText: "情報は絞り、動きは穏やかに。",
  flowHeading: "視線を、ひとつの流れに。",
  flowSupportingText: "主役は一つ。補助情報は、順番に。",
  outroEyebrow: "CALM CLINICAL FLOW",
  outroTitleLines: ["ひとつずつ、", "確かめる。"],
  outroSupportingText: "院内感染ラウンドのための、モーション試作。",
};

const defaultSteps: CalmClinicalStep[] = [
  {
    number: "01",
    label: "見る",
    detail: "現状を確認",
    accent: calmClinicalPalette.blue,
  },
  {
    number: "02",
    label: "気づく",
    detail: "要点を整理",
    accent: calmClinicalPalette.coral,
  },
  {
    number: "03",
    label: "つなぐ",
    detail: "次の行動へ",
    accent: calmClinicalPalette.green,
  },
];

type CalmClinicalSequentialHeaderProps = {
  frame: number;
  format: CalmClinicalFormat;
  eyebrow: string;
  titleLines: string[];
  supportingText: string;
  start?: number;
  dark?: boolean;
  style?: CSSProperties;
};

export const CalmClinicalSequentialHeader = ({
  frame,
  format,
  eyebrow,
  titleLines,
  supportingText,
  start = 7,
  dark = true,
  style,
}: CalmClinicalSequentialHeaderProps) => {
  const vertical = format === "vertical";
  const layout = getCalmClinicalLayout(format);
  const foreground = dark
    ? calmClinicalPalette.white
    : calmClinicalPalette.ink;
  const supportingColor = dark
    ? calmClinicalPalette.lightText
    : calmClinicalPalette.quiet;

  return (
    <div style={style}>
      <Reveal frame={frame} start={start} duration={16} distance={28}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 18,
            color: dark
              ? calmClinicalPalette.mint
              : calmClinicalPalette.quiet,
            fontSize: vertical ? 29 : 26,
            fontWeight: 800,
            letterSpacing: "0.12em",
          }}
        >
          <span
            style={{
              width: 14,
              height: 14,
              borderRadius: 999,
              background: calmClinicalPalette.coral,
            }}
          />
          {eyebrow}
        </div>
      </Reveal>

      <Reveal
        frame={frame}
        start={start + 7}
        duration={20}
        distance={vertical ? 62 : 54}
        style={{marginTop: vertical ? 56 : 42}}
      >
        <div
          style={{
            maxWidth: vertical ? 850 : 1290,
            color: foreground,
            fontSize: layout.introTitle,
            fontWeight: 800,
            lineHeight: vertical ? 1.16 : 1.12,
            letterSpacing: "-0.055em",
          }}
        >
          {titleLines.map((line, index) => (
            <div key={`${line}-${index}`}>{line}</div>
          ))}
        </div>
      </Reveal>

      <div
        style={{
          width: vertical ? 670 : 920,
          maxWidth: "88%",
          marginTop: vertical ? 60 : 44,
        }}
      >
        <AnimatedRule
          frame={frame}
          start={start + 17}
          duration={24}
          color={calmClinicalPalette.coral}
          thickness={vertical ? 7 : 6}
        />
      </div>

      <Reveal
        frame={frame}
        start={start + 27}
        duration={17}
        distance={30}
        style={{marginTop: vertical ? 44 : 30}}
      >
        <div
          style={{
            maxWidth: vertical ? 790 : 1040,
            color: supportingColor,
            fontSize: layout.introSupporting,
            fontWeight: 600,
            lineHeight: 1.55,
            letterSpacing: "0.015em",
          }}
        >
          {supportingText}
        </div>
      </Reveal>
    </div>
  );
};

type CalmClinicalIntroProps = SceneProps & {
  eyebrow: string;
  titleLines: string[];
  supportingText: string;
};

export const CalmClinicalIntro = ({
  frame,
  format,
  eyebrow,
  titleLines,
  supportingText,
}: CalmClinicalIntroProps) => {
  const vertical = format === "vertical";
  const layout = getCalmClinicalLayout(format);
  const markerProgress = timedProgress(frame, 4, 24, Easing.linear);

  return (
    <AbsoluteFill
      style={{
        overflow: "hidden",
        background:
          "radial-gradient(circle at 82% 18%, rgba(142,197,214,0.20), transparent 30%), linear-gradient(145deg, #173B4A 0%, #102E3A 100%)",
        color: calmClinicalPalette.white,
        fontFamily: calmClinicalFontFamily,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: vertical ? layout.safeX : 52,
          border: "2px solid rgba(168,220,200,0.20)",
          borderRadius: vertical ? 38 : 34,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: vertical ? 154 : 108,
          right: vertical ? layout.safeX + 10 : 126,
          width: vertical ? 158 : 210,
          height: vertical ? 158 : 210,
          borderRadius: 999,
          border: "3px solid rgba(142,197,214,0.28)",
          transform: `scale(${0.82 + markerProgress * 0.18})`,
          opacity: 0.45 + markerProgress * 0.35,
        }}
      >
        <div
          style={{
            position: "absolute",
            width: vertical ? 28 : 34,
            height: vertical ? 28 : 34,
            right: vertical ? 9 : 16,
            bottom: vertical ? 20 : 26,
            borderRadius: 999,
            background: calmClinicalPalette.coral,
          }}
        />
      </div>

      <div
        style={{
          height: "100%",
          padding: vertical
            ? `${layout.safeTop + 38}px ${layout.safeX + 12}px ${layout.safeBottom + 16}px`
            : `${layout.safeTop + 28}px ${layout.safeX + 12}px ${layout.safeBottom + 14}px`,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <CalmClinicalSequentialHeader
          frame={frame}
          format={format}
          eyebrow={eyebrow}
          titleLines={titleLines}
          supportingText={supportingText}
        />

        <div
          style={{
            position: "absolute",
            left: vertical ? layout.safeX + 12 : layout.safeX + 12,
            right: vertical ? layout.safeX + 12 : layout.safeX + 12,
            bottom: vertical ? layout.safeBottom + 4 : layout.safeBottom,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            color: "rgba(255,255,255,0.62)",
            fontSize: vertical ? 27 : 24,
            fontWeight: 700,
            letterSpacing: "0.08em",
          }}
        >
          <span>01 — 10 SEC</span>
          <span>AOKIKUN MOTION STUDY</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

type CalmClinicalStepFlowProps = SceneProps & {
  heading: string;
  supportingText: string;
  steps: CalmClinicalStep[];
  start?: number;
};

export const CalmClinicalStepFlow = ({
  frame,
  format,
  heading,
  supportingText,
  steps,
  start = 82,
}: CalmClinicalStepFlowProps) => {
  const vertical = format === "vertical";
  const layout = getCalmClinicalLayout(format);

  return (
    <CircleWipe
      frame={frame}
      start={start}
      duration={22}
      origin="88% 86%"
      background={calmClinicalPalette.warmWhite}
    >
      <AbsoluteFill
        style={{
          overflow: "hidden",
          color: calmClinicalPalette.ink,
          fontFamily: calmClinicalFontFamily,
          background:
            "radial-gradient(circle at 88% 14%, rgba(168,220,200,0.32), transparent 28%), #F7F8F4",
          padding: vertical
            ? `${layout.safeTop + 20}px ${layout.safeX}px ${layout.safeBottom}px`
            : `${layout.safeTop + 8}px ${layout.safeX}px ${layout.safeBottom}px`,
        }}
      >
        <div
          style={{
            position: "absolute",
            top: vertical ? 88 : 54,
            right: vertical ? layout.safeX - 8 : layout.safeX - 22,
            color: "rgba(23,59,74,0.42)",
            fontSize: layout.metadata,
            fontWeight: 800,
            letterSpacing: "0.11em",
          }}
        >
          FLOW / 01—03
        </div>

        <Reveal frame={frame} start={start + 16} duration={18} distance={34}>
          <div
            style={{
              fontSize: layout.sectionTitle,
              fontWeight: 800,
              lineHeight: 1.16,
              letterSpacing: "-0.045em",
            }}
          >
            {heading}
          </div>
        </Reveal>
        <Reveal
          frame={frame}
          start={start + 24}
          duration={16}
          distance={24}
          style={{marginTop: vertical ? 22 : 16}}
        >
          <div
            style={{
              color: calmClinicalPalette.quiet,
              fontSize: layout.sectionSupporting,
              lineHeight: 1.5,
              fontWeight: 600,
            }}
          >
            {supportingText}
          </div>
        </Reveal>

        <div
          style={{
            position: "relative",
            flex: 1,
            minHeight: 0,
            marginTop: vertical ? 76 : 58,
            display: "flex",
            flexDirection: vertical ? "column" : "row",
            justifyContent: "center",
            gap: layout.cardGap,
          }}
        >
          <div
            style={
              vertical
                ? {
                    position: "absolute",
                    zIndex: 0,
                    top: 52,
                    bottom: 52,
                    left: 80,
                    width: 6,
                  }
                : {
                    position: "absolute",
                    zIndex: 0,
                    left: 80,
                    right: 80,
                    top: "50%",
                    height: 6,
                  }
            }
          >
            <AnimatedRule
              frame={frame}
              start={start + 28}
              duration={88}
              color={calmClinicalPalette.coral}
              thickness={6}
              orientation={vertical ? "vertical" : "horizontal"}
            />
          </div>

          {steps.map((step, index) => (
            <StepCard
              key={step.number}
              frame={frame}
              start={start + 30 + index * 29}
              format={format}
              {...step}
            />
          ))}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginTop: vertical ? 66 : 38,
            color: calmClinicalPalette.quiet,
            fontSize: layout.metadata,
            fontWeight: 700,
            letterSpacing: "0.07em",
          }}
        >
          <span>INFORMATION HIERARCHY</span>
          <span>CALM / CLEAR / GUIDED</span>
        </div>
      </AbsoluteFill>
    </CircleWipe>
  );
};

type CalmClinicalOutroProps = SceneProps & {
  eyebrow: string;
  titleLines: string[];
  supportingText: string;
  start?: number;
};

export const CalmClinicalOutro = ({
  frame,
  format,
  eyebrow,
  titleLines,
  supportingText,
  start = 218,
}: CalmClinicalOutroProps) => {
  const vertical = format === "vertical";
  const layout = getCalmClinicalLayout(format);
  const dotProgress = [
    timedProgress(frame, start + 32, 12),
    timedProgress(frame, start + 40, 12),
    timedProgress(frame, start + 48, 12),
  ];

  return (
    <CircleWipe
      frame={frame}
      start={start}
      duration={22}
      origin="10% 88%"
      background={calmClinicalPalette.ink}
    >
      <AbsoluteFill
        style={{
          overflow: "hidden",
          fontFamily: calmClinicalFontFamily,
          color: calmClinicalPalette.white,
          background:
            "radial-gradient(circle at 18% 84%, rgba(242,107,91,0.19), transparent 30%), linear-gradient(145deg, #173B4A 0%, #102E3A 100%)",
          padding: vertical
            ? `${layout.safeTop + 38}px ${layout.safeX + 12}px ${layout.safeBottom + 8}px`
            : `${layout.safeTop + 18}px ${layout.safeX + 12}px ${layout.safeBottom + 4}px`,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <Reveal frame={frame} start={start + 16} duration={18} distance={30}>
          <div
            style={{
              color: calmClinicalPalette.mint,
              fontSize: vertical ? 29 : 25,
              fontWeight: 800,
              letterSpacing: "0.12em",
            }}
          >
            {eyebrow}
          </div>
        </Reveal>

        <Reveal
          frame={frame}
          start={start + 22}
          duration={20}
          distance={vertical ? 58 : 48}
          style={{marginTop: vertical ? 48 : 34}}
        >
          <div
            style={{
              maxWidth: vertical ? 860 : 1390,
              fontSize: layout.outroTitle,
              fontWeight: 800,
              lineHeight: 1.16,
              letterSpacing: "-0.055em",
            }}
          >
            {titleLines.map((line, index) => (
              <div key={`${line}-${index}`}>{line}</div>
            ))}
          </div>
        </Reveal>

        <Reveal
          frame={frame}
          start={start + 34}
          duration={18}
          distance={28}
          style={{marginTop: vertical ? 46 : 34}}
        >
          <div
            style={{
              color: calmClinicalPalette.lightText,
              fontSize: layout.outroSupporting,
              fontWeight: 600,
              lineHeight: 1.55,
            }}
          >
            {supportingText}
          </div>
        </Reveal>

        <div
          style={{
            display: "flex",
            gap: vertical ? 24 : 20,
            marginTop: vertical ? 72 : 54,
          }}
        >
          {[
            calmClinicalPalette.blue,
            calmClinicalPalette.coral,
            calmClinicalPalette.mint,
          ].map((color, index) => (
            <div
              key={color}
              style={{
                width: vertical ? 46 : 40,
                height: vertical ? 46 : 40,
                borderRadius: 999,
                background: color,
                opacity: dotProgress[index],
                transform: `scale(${0.72 + dotProgress[index] * 0.28})`,
              }}
            />
          ))}
        </div>

        <div
          style={{
            position: "absolute",
            left: layout.safeX + 12,
            right: layout.safeX + 12,
            bottom: vertical ? layout.safeBottom : layout.safeBottom - 4,
            display: "flex",
            justifyContent: "space-between",
            color: "rgba(255,255,255,0.6)",
            fontSize: layout.metadata,
            fontWeight: 700,
            letterSpacing: "0.08em",
          }}
        >
          <span>AOKIKUN</span>
          <span>10.0 SEC / SILENT TEST</span>
        </div>
      </AbsoluteFill>
    </CircleWipe>
  );
};

export const CalmClinicalFlow = ({
  format,
  copy,
  steps = defaultSteps,
}: CalmClinicalFlowProps) => {
  const frame = useCurrentFrame();
  const resolvedCopy = {...defaultCopy, ...copy};

  return (
    <AbsoluteFill style={{background: calmClinicalPalette.ink}}>
      <CalmClinicalIntro
        frame={frame}
        format={format}
        eyebrow={resolvedCopy.introEyebrow}
        titleLines={resolvedCopy.introTitleLines}
        supportingText={resolvedCopy.introSupportingText}
      />
      <CalmClinicalStepFlow
        frame={frame}
        format={format}
        heading={resolvedCopy.flowHeading}
        supportingText={resolvedCopy.flowSupportingText}
        steps={steps}
      />
      <CalmClinicalOutro
        frame={frame}
        format={format}
        eyebrow={resolvedCopy.outroEyebrow}
        titleLines={resolvedCopy.outroTitleLines}
        supportingText={resolvedCopy.outroSupportingText}
      />
    </AbsoluteFill>
  );
};
