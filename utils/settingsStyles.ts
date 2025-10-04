import { PaperType, FontSize } from "@/redux/settingsSlice";

export const getPaperStyles = (paperType: PaperType) => {
  switch (paperType) {
    case "yellowish":
      return {
        background: "#fefce8", // yellow-50
        border: "border-yellow-200",
        text: "color-amber-900",
        card: "bg-yellow-100/50",
      };
    case "blackOnWhite":
      return {
        background: "#ffffff", // white
        border: "border-gray-300",
        text: "color-black",
        card: "bg-gray-50",
      };
    case "whiteOnBlack":
      return {
        background: "#111827", // gray-900
        border: "border-gray-700",
        text: "color-white",
        card: "bg-gray-800",
      };
    default: // yellowish as fallback
      return {
        background: "#fefce8", // yellow-50
        border: "border-yellow-200",
        text: "color-amber-900",
        card: "bg-yellow-100/50",
      };
  }
};

export const getFontSizeStyles = (fontSize: FontSize) => {
  switch (fontSize) {
    case "small":
      return {
        title: "text-lg",
        lyrics: "text-sm",
        preview: "text-xs",
        lineHeight: 20,
      };
    case "large":
      return {
        title: "text-2xl",
        lyrics: "text-xl",
        preview: "text-lg",
        lineHeight: 36,
      };
    case "extra-large":
      return {
        title: "text-3xl",
        lyrics: "text-2xl",
        preview: "text-xl",
        lineHeight: 40,
      };
    default: // medium
      return {
        title: "text-xl",
        lyrics: "text-lg",
        preview: "text-base",
        lineHeight: 32,
      };
  }
};
