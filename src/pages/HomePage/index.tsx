import { useAuthWatcher } from "@/hooks/useAuthWatch";
import { Main } from "@/src/components/TabView/Main";
import { PasswordsList } from "@/src/components/TabView/PasswordsList";
import { Colors } from "@/src/constants/theme";
import React from "react";
import { useWindowDimensions } from "react-native";
import { SceneMap, TabBar, TabView } from "react-native-tab-view";

export function HomePage() {
  useAuthWatcher();
  const layout = useWindowDimensions();
  const [index, setIndex] = React.useState(0);

  const renderScene = SceneMap({
    main: Main,
    passwords: () => <PasswordsList index={index} />,
    //  trash: () => <PasswordsDeleted index={index} />,
  });
  const routes = [
    { key: "main", title: "Principal" },
    { key: "passwords", title: "Senhas Salvas" },
    //{ key: "trash", title: "Lixeira", teste: 32 },
  ];

  const renderTabBar = (props: any) => {
    return (
      <TabBar
        {...props}
        indicatorStyle={{
          backgroundColor: "#ffbf00",
        }}
        style={{ backgroundColor: Colors.background }}
        activeColor={Colors.tabIconSelected}
        inactiveColor={Colors.tabIconDefault}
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
      style={{ backgroundColor: "#ddd" }}
      commonOptions={{
        labelStyle: {
          fontFamily: "QuickSand-Bold",
        },
      }}
    />
  );
}
