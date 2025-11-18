import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import * as SystemUI from "expo-system-ui";
import { useEffect } from "react";

export default function Layout() {
  useEffect(() => {
    SystemUI.setBackgroundColorAsync("#e0abffff"); // purple
  }, []);

  return (
    <>
      <StatusBar style="light" backgroundColor="#e0abffff" />
      <Stack screenOptions={{ headerShown: false }} />
    </>
  );
}