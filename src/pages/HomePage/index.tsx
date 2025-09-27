import { Main } from "@/src/components/TabView/Main";
import { PasswordsDeleted } from "@/src/components/TabView/PasswordsDeleted";
import { PasswordsList } from "@/src/components/TabView/PasswordsList";
import { Colors } from "@/src/constants/theme";
import React from "react";
import { useColorScheme, useWindowDimensions } from "react-native";
import { SceneMap, TabBar, TabView } from "react-native-tab-view";

const renderScene = SceneMap({
  main: Main,
  passwords: PasswordsList,
  trash: PasswordsDeleted,
});
const routes = [
  { key: "main", title: "Principal" },
  { key: "passwords", title: "Senhas Salvas" },
  { key: "trash", title: "Lixeira" },
];

export function HomePage() {
  const colorScheme = useColorScheme();
  const isDarkMode = colorScheme === "dark" ? true : false;
  const layout = useWindowDimensions();
  const [index, setIndex] = React.useState(0);

  const renderTabBar = (props: any) => {
    return (
      <TabBar
        {...props}
        indicatorStyle={{
          backgroundColor: "#ffbf00",
        }}
        style={{ backgroundColor: Colors(isDarkMode).background }}
        activeColor={Colors(isDarkMode).tabIconSelected}
        inactiveColor={Colors(isDarkMode).tabIconDefault}
      />
    );
  };

  return (
    <TabView
      renderTabBar={renderTabBar}
      navigationState={{ index, routes }}
      renderScene={renderScene}
      onIndexChange={setIndex}
      initialLayout={{ width: layout.width }}
    />
  );
}
