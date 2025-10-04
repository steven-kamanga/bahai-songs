import { createSlice, PayloadAction, createAsyncThunk } from "@reduxjs/toolkit";
import AsyncStorage from "@react-native-async-storage/async-storage";

export type PaperType = "yellowish" | "blackOnWhite" | "whiteOnBlack";
export type FontSize = "small" | "medium" | "large" | "extra-large";

interface SettingsState {
  paperType: PaperType;
  fontSize: FontSize;
  isLoaded: boolean;
}

const initialState: SettingsState = {
  paperType: "yellowish",
  fontSize: "medium",
  isLoaded: false,
};

const SETTINGS_KEY = "bahai_songs_settings";

// Async thunks for loading and saving settings
export const loadSettings = createAsyncThunk(
  "settings/loadSettings",
  async () => {
    try {
      const savedSettings = await AsyncStorage.getItem(SETTINGS_KEY);
      if (savedSettings) {
        return JSON.parse(savedSettings);
      }
      return initialState;
    } catch (error) {
      console.error("Failed to load settings:", error);
      return initialState;
    }
  }
);

export const saveSettings = createAsyncThunk(
  "settings/saveSettings",
  async (settings: Omit<SettingsState, "isLoaded">) => {
    try {
      await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
      return settings;
    } catch (error) {
      console.error("Failed to save settings:", error);
      throw error;
    }
  }
);

const settingsSlice = createSlice({
  name: "settings",
  initialState,
  reducers: {
    setPaperType: (state, action: PayloadAction<PaperType>) => {
      state.paperType = action.payload;
    },
    setFontSize: (state, action: PayloadAction<FontSize>) => {
      state.fontSize = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadSettings.fulfilled, (state, action) => {
        state.paperType = action.payload.paperType || "yellowish";
        state.fontSize = action.payload.fontSize || "medium";
        state.isLoaded = true;
      })
      .addCase(saveSettings.fulfilled, (state, action) => {
        state.paperType = action.payload.paperType;
        state.fontSize = action.payload.fontSize;
      });
  },
});

export const { setPaperType, setFontSize } = settingsSlice.actions;
export default settingsSlice.reducer;
