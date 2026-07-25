import type {CSSProperties, ReactNode} from "react";
import {Easing, interpolate} from "remotion";
import {
  calmClinicalPalette,
  getCalmClinicalLayout,
  type CalmClinicalFormat,
} from "./tokens";

export const calmClinicalEaseOut = Easing.bezier(0.22, 1, 0.36, 1);
export const calmClinicalEaseInOut = Easing.bezier(0.65, 0, 0.35, 1);

export const timedProgress = (
  frame: number,
  start: number,
  duration: number,
  easing: (value: number) => number = calmClinicalEaseOut,
) =>
  interpolate(frame, [start, start + duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
  });

type RevealProps = {
  children: ReactNode;
  frame: number;
  start: number;
  duration?: number;
  distance?: number;
  direction?: "up" | "down" | "left" | "right";
  style?: CSSProperties;
};

export const Reveal = ({
  children,
  frame,
  start,
  duration = 18,
  distance = 42,
  direction = "up",
  style,
}: RevealProps) => {
  const progress = timedProgress(frame, start, duration);
  const remaining = 1 - progress;
  const translate = {
    up: `translateY(${distance * remaining}px)`,
    down: `translateY(${-distance * remaining}px)`,
    left: `translateX(${distance * remaining}px)`,
    right: `translateX(${-distance * remaining}px)`,
  }[direction];

  return (
    <div
      style={{
        opacity: progress,
        transform: translate,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

type AnimatedRuleProps = {
  frame: number;
  start: number;
  duration: number;
  color: string;
  orientation?: "horizontal" | "vertical";
  thickness?: number;
  style?: CSSProperties;
};

export const AnimatedRule = ({
  frame,
  start,
  duration,
  color,
  orientation = "horizontal",
  thickness = 4,
  style,
}: AnimatedRuleProps) => {
  const progress = timedProgress(frame, start, duration, Easing.linear);
  const horizontal = orientation === "horizontal";

  return (
    <div
      style={{
        width: horizontal ? "100%" : thickness,
        height: horizontal ? thickness : "100%",
        borderRadius: 999,
        backgroundColor: color,
        transform: horizontal ? `scaleX(${progress})` : `scaleY(${progress})`,
        transformOrigin: horizontal ? "left center" : "center top",
        ...style,
      }}
    />
  );
};

type CircleWipeProps = {
  children: ReactNode;
  frame: number;
  start: number;
  duration: number;
  origin: string;
  background: string;
  style?: CSSProperties;
};

export const CircleWipe = ({
  children,
  frame,
  start,
  duration,
  origin,
  background,
  style,
}: CircleWipeProps) => {
  const progress = timedProgress(
    frame,
    start,
    duration,
    calmClinicalEaseInOut,
  );
  const radius = interpolate(progress, [0, 1], [0, 165]);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        background,
        clipPath: `circle(${radius}% at ${origin})`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

type StepCardProps = {
  frame: number;
  start: number;
  number: string;
  label: string;
  detail: string;
  accent: string;
  format: CalmClinicalFormat;
};

export const StepCard = ({
  frame,
  start,
  number,
  label,
  detail,
  accent,
  format,
}: StepCardProps) => {
  const vertical = format === "vertical";
  const layout = getCalmClinicalLayout(format);
  const progress = timedProgress(frame, start, 18);
  const focusProgress = timedProgress(
    frame,
    start + 20,
    18,
    calmClinicalEaseInOut,
  );

  return (
    <div
      style={{
        position: "relative",
        zIndex: 2,
        flex: 1,
        minWidth: 0,
        minHeight: vertical ? 238 : 248,
        display: "flex",
        alignItems: "center",
        gap: vertical ? 34 : 28,
        padding: vertical ? "34px 38px" : "38px 36px",
        borderRadius: vertical ? 32 : 30,
        border: `3px solid ${accent}38`,
        background: calmClinicalPalette.white,
        boxShadow: "0 24px 70px rgba(23, 59, 74, 0.09)",
        opacity: progress,
        transform: vertical
          ? `translateX(${46 * (1 - progress)}px)`
          : `translateY(${46 * (1 - progress)}px)`,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: vertical ? 14 : 16,
          borderRadius: vertical ? 24 : 22,
          border: `2px solid ${accent}`,
          opacity: 0.12 + focusProgress * 0.24,
          transform: `scale(${0.97 + focusProgress * 0.03})`,
        }}
      />
      <div
        style={{
          position: "relative",
          flex: "0 0 auto",
          width: vertical ? 88 : 82,
          height: vertical ? 88 : 82,
          borderRadius: 999,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: accent,
          color: calmClinicalPalette.white,
          fontSize: vertical ? 36 : 31,
          fontWeight: 800,
          letterSpacing: "0.04em",
        }}
      >
        {number}
      </div>
      <div style={{position: "relative", minWidth: 0}}>
        <div
          style={{
            color: calmClinicalPalette.ink,
            fontSize: layout.cardTitle,
            fontWeight: 800,
            lineHeight: 1.16,
            letterSpacing: "-0.025em",
          }}
        >
          {label}
        </div>
        <div
          style={{
            marginTop: vertical ? 13 : 12,
            color: calmClinicalPalette.quiet,
            fontSize: layout.cardBody,
            fontWeight: 600,
            lineHeight: 1.4,
          }}
        >
          {detail}
        </div>
      </div>
    </div>
  );
};
