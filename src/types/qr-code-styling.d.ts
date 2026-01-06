declare module "qr-code-styling" {
  export type ErrorCorrectionLevel = "L" | "M" | "Q" | "H";
  export type GradientType = "linear" | "radial";
  export type DotsType = "square" | "rounded" | "dots";

  export type Gradient = {
    type: GradientType;
    rotation?: number;
    colorStops: Array<{ offset: number; color: string }>;
  };

  export type QRCodeStylingOptions = {
    width?: number;
    height?: number;
    type?: "canvas" | "svg";
    data?: string;
    margin?: number;

    qrOptions?: {
      errorCorrectionLevel?: ErrorCorrectionLevel;
    };

    dotsOptions?: {
      type?: DotsType;
      color?: string;
      gradient?: Gradient;
    };

    backgroundOptions?: {
      color?: string;
    };

    cornersSquareOptions?: {
      type?: DotsType;
    };

    cornersDotOptions?: {
      type?: DotsType;
    };

    image?: string;

    imageOptions?: {
      imageSize?: number; // 0..1
      margin?: number;
    };
  };

  export default class QRCodeStyling {
    constructor(options?: QRCodeStylingOptions);
    append(container: HTMLElement): void;
    update(options?: QRCodeStylingOptions): void;
    getRawData(format: "png" | "jpeg" | "webp" | "svg"): Promise<Blob>;
  }
}
