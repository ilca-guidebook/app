import { toJS } from "mobx";
import React, { useMemo, useRef, useState } from "react";
import { Dimensions, SafeAreaView, View } from "react-native";

import Carousel from "react-native-snap-carousel";

import Sector from "./components/Sector";

import * as styles from "./styles";

export default function sectors({ navigation, route }) {
  const sliderWidth = Dimensions.get("window").width;
  const activeSectorRef = useRef(0);
  const carouselRef = useRef(null);

  const { sectors } = route.params;

  const next = () => {
    if (activeSectorRef.current === sectors.length - 1) {
      activeSectorRef.current = 0;
    } else {
      activeSectorRef.current++;
    }

    carouselRef.current.snapToItem(activeSectorRef.current);
  };

  const prev = () => {
    if (activeSectorRef.current === 0) {
      activeSectorRef.current = sectors.length - 1;
    } else {
      activeSectorRef.current--;
    }

    carouselRef.current.snapToItem(activeSectorRef.current);
  };

  return (
    <SafeAreaView style={{ flex: 1, padding: 0, margin: 0 }}>
      <styles.Prev onClick={prev}>{"<"}</styles.Prev>
      <styles.Next onClick={next}>{">"}</styles.Next>

      <View style={{ flex: 1, flexDirection: "row", justifyContent: "center" }}>
        <Carousel
          scrollEnabled={false}
          layout={"tinder"}
          ref={carouselRef}
          data={sectors}
          renderItem={Sector}
          sliderWidth={sliderWidth}
          itemWidth={sliderWidth}
        />
      </View>
    </SafeAreaView>
  );
}
