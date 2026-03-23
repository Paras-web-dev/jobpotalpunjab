"use client";

import { useEffect } from "react";
import "@slicemypage/motionflow/dist/motionflow.min.css";

type CountrollerProps = {
  to: number;
  from?: number;
  duration?: number;
  suffix?: string;
};

let rollerInitialized = false;

declare global {
  interface Window {
    MotionFlow?: Awaited<typeof import("@slicemypage/motionflow")>["default"];
  }
}

export default function Countroller({
  to,
  from = 0,
  duration = 1800,
  suffix = "",
}: CountrollerProps) {
  useEffect(() => {
    let mounted = true;

    const setupRoller = async () => {
      const { default: MotionFlow } = await import("@slicemypage/motionflow");
      if (!mounted) return;

      window.MotionFlow = MotionFlow;

      if (!rollerInitialized) {
        MotionFlow.init({
          roller: {
            from: 0,
            duration: 1200,
            once: false,
            repeat: "both",
            trigger: "top 120%",
          },
        });

        rollerInitialized = true;
      }

      // Refresh so dynamically rendered rollers get detected.
      setTimeout(() => {
        MotionFlow.roller.refresh();
        window.dispatchEvent(new Event("scroll"));
      }, 500);
    };

    setupRoller();

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <span className="inline-flex items-baseline leading-none">
      <span
        className="inline-block align-baseline leading-none [font-variant-numeric:tabular-nums]"
        data-mf-roller-from={from}
        data-mf-roller-to={to}
        data-mf-roller-duration={duration}
      >
        0
      </span>
      {suffix}
      <style jsx global>{`
        [data-mf-roller-to] .mf-roller,
        [data-mf-roller-to] .mf-roller-digit,
        [data-mf-roller-to] .mf-roller-digit-inner {
          line-height: 1 !important;
        }

        [data-mf-roller-to] .mf-roller-digit {
          overflow: hidden !important;
          vertical-align: top;
        }

        [data-mf-roller-to] .mf-roller-digit-inner span {
          line-height: 1em !important;
          height: 1em !important;
          display: block;
        }

        [data-mf-roller-to] ul,
        [data-mf-roller-to] ol {
          list-style: none !important;
          margin: 0;
          padding: 0;
        }
      `}</style>
    </span>
  );
}
