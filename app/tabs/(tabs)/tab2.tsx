import { FlatList, TouchableOpacity } from "react-native";
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Box } from "@/components/ui/box";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { HStack } from "@/components/ui/hstack";
import { DrawerHeader, DrawerBody } from "@/components/ui/drawer";
import { songsEnglish } from "@/constants/songs-english";
import { Button } from "@/components/ui/button";
import {
  ArrowLeftIcon,
  FavouriteIcon,
  Icon,
  SettingsIcon,
  ShareIcon,
} from "@/components/ui/icon";
import { Song } from "@/constants/songs-chichewa";
import SettingsModal from "@/components/SettingsModal";
import { RootState, AppDispatch } from "@/redux/store";
import { loadSettings } from "@/redux/settingsSlice";
import { getPaperStyles, getFontSizeStyles } from "@/utils/settingsStyles";

export default function Tab2() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedSong, setSelectedSong] = useState<Song | null>(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const dispatch = useDispatch<AppDispatch>();
  const { paperType, fontSize, isLoaded } = useSelector(
    (state: RootState) => state.settings
  );

  const paperStyles = getPaperStyles(paperType);
  const fontStyles = getFontSizeStyles(fontSize);

  useEffect(() => {
    if (!isLoaded) {
      dispatch(loadSettings());
    }
  }, [dispatch, isLoaded]);

  const handleSongPress = (song: Song) => {
    setSelectedSong(song);
    setIsDrawerOpen(true);
  };

  const handleCloseDrawer = () => {
    setIsDrawerOpen(false);
    setSelectedSong(null);
  };

  const handleSettingsPress = () => {
    setIsDrawerOpen(false);
    setSelectedSong(null);
    setIsSettingsOpen(true);
  };

  const renderSongItem = ({ item }: { item: Song }) => {
    const lyricsPreview = item.lyrics
      .split("\n")
      .filter((line) => line.trim() !== "")
      .slice(0, 2)
      .join("\n")
      .trim();

    return (
      <TouchableOpacity onPress={() => handleSongPress(item)}>
        <Box className="mx-2 my-1 p-3 px-4 bg-secondary-0 rounded-3xl shadow-xs border border-secondary-200">
          <HStack className="justify-between items-center mb-2">
            <Text className="font-semibold text-base color-primary-700 tracking-wide">
              {item.number}
            </Text>
            <Box className="w-6 h-6 bg-secondary-300 rounded-full items-center justify-center">
              <Text className="color-primary-600 text-xs font-bold">♪</Text>
            </Box>
          </HStack>
          <Text
            className="color-primary-700 text-base leading-relaxed font-light"
            numberOfLines={3}
            style={{ lineHeight: 24 }}
          >
            {lyricsPreview}
          </Text>
        </Box>
      </TouchableOpacity>
    );
  };

  return (
    <Box className="flex-1">
      <VStack className="flex-1">
        <Box className="px-6 py-6 rounded-b-3xl bg-secondary-0 border-secondary-200 border-b">
          <Heading
            size="xl"
            className="color-primary-800 font-medium tracking-wide mt-safe"
          >
            Baháʼí Songs
          </Heading>
          <Text className="color-primary-100 text-sm mt-1 font-light">
            Collection of Baháʼí songs in English
          </Text>
        </Box>
        <FlatList
          data={songsEnglish}
          renderItem={renderSongItem}
          keyExtractor={(item) => item.number}
          showsVerticalScrollIndicator={false}
          className="flex-1"
          contentContainerStyle={{ paddingVertical: 4 }}
        />
      </VStack>

      {isDrawerOpen && (
        <Box className="absolute inset-0 z-50" pointerEvents="box-none">
          <TouchableOpacity
            className="absolute inset-0 bg-black/60"
            onPress={handleCloseDrawer}
            activeOpacity={1}
          />

          <VStack
            className="absolute inset-0 justify-end mt-safe"
            pointerEvents="box-none"
          >
            <Box
              className="px-4 pb-3 pt-2 flex flex-row justify-between"
              pointerEvents="auto"
            >
              <Button
                action={"secondary"}
                className="rounded-full bg-secondary-0 shadow-lg"
                variant={"solid"}
                size={"sm"}
                onPress={handleCloseDrawer}
              >
                <Icon as={ArrowLeftIcon} className="color-primary-800" />
              </Button>
              <HStack className="flex flex-row gap-1">
                <Button
                  action={"secondary"}
                  className="rounded-full bg-secondary-0 shadow-lg"
                  variant={"solid"}
                  size={"sm"}
                >
                  <Icon as={ShareIcon} className="color-primary-800" />
                </Button>
                <Button
                  action={"secondary"}
                  className="rounded-full bg-secondary-0 shadow-lg"
                  variant={"solid"}
                  size={"sm"}
                >
                  <Icon as={FavouriteIcon} className="color-primary-800" />
                </Button>

                <Button
                  action={"secondary"}
                  className="rounded-full bg-secondary-0 shadow-lg"
                  variant={"solid"}
                  size={"sm"}
                  onPress={handleSettingsPress}
                >
                  <Icon as={SettingsIcon} className="color-primary-800" />
                </Button>
              </HStack>
            </Box>

            <Box
              className="rounded-t-3xl w-full flex-1 px-6 pt-6 shadow-2xl"
              pointerEvents="auto"
              style={{ backgroundColor: paperStyles.background }}
            >
              <DrawerHeader>
                <HStack className="justify-between items-center w-full">
                  <VStack className="flex-1">
                    <Heading
                      size="2xl"
                      className={`${paperStyles.text} font-light tracking-wide`}
                    >
                      {selectedSong?.number}
                    </Heading>
                    <Text
                      className={`${paperStyles.text} opacity-70 text-sm font-light mt-1`}
                    >
                      English Song
                    </Text>
                  </VStack>
                </HStack>
                <Box className="w-12 h-1 bg-primary-200 rounded-full mx-auto mt-4" />
              </DrawerHeader>

              <DrawerBody className="flex-1">
                {selectedSong && (
                  <Box className="py-2 flex-1">
                    <Text
                      className={`${fontStyles.lyrics} leading-relaxed ${paperStyles.text} font-light`}
                      style={{
                        lineHeight: fontStyles.lineHeight,
                        letterSpacing: 0.3,
                        textAlign: "left",
                      }}
                    >
                      {selectedSong.lyrics.trim()}
                    </Text>
                  </Box>
                )}
              </DrawerBody>
            </Box>
          </VStack>
        </Box>
      )}

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
      />
    </Box>
  );
}
