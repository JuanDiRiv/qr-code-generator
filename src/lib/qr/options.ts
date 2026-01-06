import type { QrEditorState } from "@/types/qr";
import { buildQrData } from "./payload";
import type { QRCodeStylingOptions } from "qr-code-styling";

export function toQrStylingOptions(
  state: Pick<QrEditorState, "payload" | "style">
) {
  const data = buildQrData(state.payload);
  const { style } = state;

  const backgroundColor = style.transparentBackground
    ? "transparent"
    : style.background;

  const dotsGradient =
    style.gradient.type === "none"
      ? undefined
      : {
          type: style.gradient.type,
          rotation: (style.gradient.rotation * Math.PI) / 180,
          colorStops: [
            { offset: 0, color: style.gradient.start },
            { offset: 1, color: style.gradient.end },
          ],
        };

  const out: QRCodeStylingOptions = {
    width: style.size,
    height: style.size,
    type: "canvas",
    data,
    margin: style.margin,
    qrOptions: {
      errorCorrectionLevel: style.ecc,
    },
    dotsOptions: {
      type: style.dotsStyle,
      color: style.foreground,
      ...(dotsGradient ? { gradient: dotsGradient } : null),
    },
    backgroundOptions: {
      color: backgroundColor,
    },
    cornersSquareOptions: style.cornersStyle.square
      ? { type: style.cornersStyle.square }
      : undefined,
    cornersDotOptions: style.cornersStyle.dot
      ? { type: style.cornersStyle.dot }
      : undefined,
    image: style.logo.enabled ? style.logo.dataUrl : undefined,
    imageOptions: {
      imageSize: style.logo.sizePct / 100,
      margin: style.logo.margin,
    },
  };

  return out;
}
