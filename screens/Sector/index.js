import React from "react";
import { FlatList } from "react-native";

import { Container } from "../styles/styles";
import { Title, RowName } from "./styles";
import { TouchableWithoutFeedback } from "react-native-gesture-handler";

export default function sector({ navigation, route }) {
  const { sectors } = route.params;
  console.log("sectors are", sectors);
  return (
    <Container>
      {/* <Title>{sector.name}</Title> */}
      <FlatList
        data={sectors[0].routes}
        renderItem={({ item }) => (
          // <RowName>{item.name}</RowName>
          <TouchableWithoutFeedback
            onPress={() => navigation.navigate("Route", { climbingRoute: item })}
          >
            {/* <Container isLast={isLast}> */}
            <Title>{item.name}</Title>
            {/* <GradesTable gradesCount={gradesCount} />
              {!isLast && (
                <LinearGradient
                  colors={["transparent", "rgba(0, 0, 0, 0.05)"]}
                  style={styles.linearBorder}
                />
              )}
              {routesTypesIcons.length > 0 && (
                <IconsContainer>
                  {routesTypesIcons.map(icon => (
                    <Icon style={{ marginVertical: 2 }} name={icon} size={20} color="#315260" />
                  ))}
                </IconsContainer> */}
            {/* </Container> */}
            {/* )} */}
          </TouchableWithoutFeedback>
        )}
        keyExtractor={item => item.name}
      />
    </Container>
  );
}
