import React from "react";
import { useWindowDimensions } from "react-native";
import { SceneMap, TabView } from "react-native-tab-view";
import { Main } from "./Main";
import { PasswordsDeleted } from "./PasswordsDeleted";
import { PasswordsList } from "./PasswordsList";

export function TabViewComponent() {
  const layout = useWindowDimensions();
  const [index, setIndex] = React.useState(0);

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
  return (
    <TabView
      navigationState={{ index, routes }}
      renderScene={renderScene}
      onIndexChange={setIndex}
      initialLayout={{ width: layout.width }}
    />
  );
}
