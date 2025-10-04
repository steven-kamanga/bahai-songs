import { useState } from "react";
import { TouchableOpacity } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { Box } from "@/components/ui/box";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { HStack } from "@/components/ui/hstack";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { CloseIcon } from "@/components/ui/icon";
import {
  Slider,
  SliderTrack,
  SliderFilledTrack,
  SliderThumb,
} from "@/components/ui/slider";
import { RootState, AppDispatch } from "@/redux/store";
import {
  setPaperType,
  setFontSize,
  saveSettings,
  PaperType,
  FontSize,
} from "@/redux/settingsSlice";

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SettingsModal({ isOpen, onClose }: SettingsModalProps) {
  const dispatch = useDispatch<AppDispatch>();
  const { paperType, fontSize } = useSelector(
    (state: RootState) => state.settings
  );

  const fontSizeMap = {
    0: "small" as FontSize,
    1: "medium" as FontSize,
    2: "large" as FontSize,
    3: "extra-large" as FontSize,
  };

  const fontSizeLabels = ["Small", "Medium", "Large", "Extra Large"];

  const [localPaperType, setLocalPaperType] = useState<PaperType>(
    paperType || "yellowish"
  );
  const [localFontSize, setLocalFontSize] = useState<FontSize>(
    fontSize || "medium"
  );
  const [sliderValue, setSliderValue] = useState<number>(() => {
    const currentFontSize = fontSize || "medium";
    const fontSizeValues = Object.values(fontSizeMap);
    const index = fontSizeValues.indexOf(currentFontSize);
    return index >= 0 ? index : 1; // Default to medium (index 1) if not found
  });

  const handleSliderChange = (value: number) => {
    setSliderValue(value);
    setLocalFontSize(fontSizeMap[value as keyof typeof fontSizeMap]);
  };

  const paperTypeOptions = [
    { label: "Yellowish", value: "yellowish" as PaperType },
    { label: "Black/White", value: "blackOnWhite" as PaperType },
    { label: "White/Black", value: "whiteOnBlack" as PaperType },
  ];

  const getCurrentFontSizeIndex = () => {
    return Object.values(fontSizeMap).indexOf(localFontSize);
  };

  const handleSave = async () => {
    dispatch(setPaperType(localPaperType));
    dispatch(setFontSize(localFontSize));
    await dispatch(
      saveSettings({ paperType: localPaperType, fontSize: localFontSize })
    );
    onClose();
  };

  const handleCancel = () => {
    const safePaperType = paperType || "yellowish";
    const safeFontSize = fontSize || "medium";
    setLocalPaperType(safePaperType);
    setLocalFontSize(safeFontSize);
    const fontSizeValues = Object.values(fontSizeMap);
    const index = fontSizeValues.indexOf(safeFontSize);
    setSliderValue(index >= 0 ? index : 1);
    onClose();
  };

  const getPaperStyles = (paperType: PaperType) => {
    switch (paperType) {
      case "yellowish":
        return "bg-yellow-50 border-yellow-200";
      case "blackOnWhite":
        return "bg-white border-gray-800";
      case "whiteOnBlack":
        return "bg-gray-900 border-gray-100";
      default:
        return "bg-yellow-50 border-yellow-200";
    }
  };

  const getTextColor = (paperType: PaperType) => {
    switch (paperType) {
      case "whiteOnBlack":
        return "color-white";
      default:
        return "color-gray-900";
    }
  };

  if (!isOpen) return null;

  return (
    <Box className="absolute inset-0 z-50" pointerEvents="auto">
      <TouchableOpacity
        className="absolute inset-0 bg-black/60"
        onPress={handleCancel}
        activeOpacity={1}
      />

      {/* Action Sheet from bottom */}
      <VStack
        className="absolute bottom-0 left-0 right-0 justify-end"
        pointerEvents="box-none"
      >
        <Box
          className="bg-white rounded-t-3xl w-full px-6 pt-6 pb-8 shadow-2xl"
          pointerEvents="auto"
        >
          {/* Header */}
          <HStack className="justify-between items-center mb-6">
            <Heading size="lg" className="color-gray-900 font-medium">
              Reading Settings
            </Heading>
            <TouchableOpacity onPress={handleCancel}>
              <Icon as={CloseIcon} className="color-gray-500" size="sm" />
            </TouchableOpacity>
          </HStack>

          <VStack className="gap-6">
            {/* Paper Type Selection - Horizontal */}
            <VStack className="gap-3">
              <Text className="font-medium color-gray-700 text-sm">
                Paper Type
              </Text>
              <HStack className="gap-2 flex-wrap">
                {paperTypeOptions.map((option) => (
                  <TouchableOpacity
                    key={option.value}
                    onPress={() => setLocalPaperType(option.value)}
                    className="flex-1 min-w-0"
                  >
                    <Box
                      className={`p-3 rounded-2xl border items-center ${
                        localPaperType === option.value
                          ? "border-primary-600 bg-primary-50"
                          : "border-gray-300 bg-gray-50"
                      } ${getPaperStyles(option.value)}`}
                    >
                      <Box
                        className={`w-4 h-4 rounded-full mb-2 ${
                          localPaperType === option.value
                            ? "bg-primary-600"
                            : "bg-gray-400"
                        }`}
                      />
                      <Text
                        className={`text-xs text-center ${
                          localPaperType === option.value
                            ? "color-primary-700 font-medium"
                            : "color-gray-600"
                        } ${getTextColor(option.value)}`}
                      >
                        {option.label}
                      </Text>
                    </Box>
                  </TouchableOpacity>
                ))}
              </HStack>
            </VStack>

            {/* Font Size Selection - Slider */}
            <VStack className="gap-3">
              <Text className="font-medium color-gray-700 text-sm">
                Font Size
              </Text>
              <VStack className="gap-4">
                <HStack className="justify-between items-center">
                  <Text className="text-xs color-gray-500">Small</Text>
                  <Text className="text-xs color-gray-500">Extra Large</Text>
                </HStack>
                <Slider
                  value={sliderValue}
                  onChange={handleSliderChange}
                  minValue={0}
                  maxValue={3}
                  step={1}
                  size="md"
                  className="w-full"
                >
                  <SliderTrack>
                    <SliderFilledTrack />
                  </SliderTrack>
                  <SliderThumb />
                </Slider>
                <Text className="text-center text-sm color-primary-700 font-medium">
                  {fontSizeLabels[sliderValue]}
                </Text>
              </VStack>
            </VStack>
          </VStack>

          {/* Action Buttons */}
          <HStack className="justify-end gap-3 mt-8">
            <Button
              variant="outline"
              action="secondary"
              size="md"
              onPress={handleCancel}
              className="rounded-3xl px-6"
            >
              <Text className="color-gray-600">Cancel</Text>
            </Button>
            <Button
              variant="solid"
              action="primary"
              size="md"
              onPress={handleSave}
              className="rounded-3xl px-6"
            >
              <Text className="color-white">Save</Text>
            </Button>
          </HStack>
        </Box>
      </VStack>
    </Box>
  );
}
