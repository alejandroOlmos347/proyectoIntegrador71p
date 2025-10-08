/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

const tintColorLight = '#0a7ea4';
const tintColorDark = '#fff';

export const Colors = {
  light: {
    text: '#11181C',
    background: '#fff',
    tint: tintColorLight,
    input: '#fff',
    icon: '#687076',
    card: '#F2F2F2',
    tabIconDefault: '#687076',
    primary: '#572b4dff',
    tabIconSelected: tintColorLight,
  },
  dark: {
    text: '#ECEDEE',
    background: '#151718',
    tint: tintColorDark,
    icon: '#9BA1A6',
    input: '#222',
    tabIconDefault: '#9BA1A6',
    primary: '#572b4dff',
    card: '#1E1E1E',

    tabIconSelected: tintColorDark,
  },
};
