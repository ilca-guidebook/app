import React from "react";
import { toJS } from "mobx";
import { View, Text } from "react-native";

import Icon from "../../../../shared/Icon";

import * as styles from "./styles";
import { ROUTE_TYPE_ICONS_MAP } from "../../../../shared/lib/routeTypes";

export default function route({ routeData, index }) {
  const icon = ROUTE_TYPE_ICONS_MAP[routeData.routeType];

  return (
    <styles.RouteContainer>
      <styles.RouteName>{`${index}. ${routeData.name}`}</styles.RouteName>
      <styles.Stars>{Array.from(Array(routeData.metaData.stars)).map(_ => "★")}</styles.Stars>
      <styles.Height>
        {routeData.metaData.height ? routeData.metaData.height + "m" : ""}
      </styles.Height>
      <styles.Grade>{routeData.metaData.grade}</styles.Grade>
      <styles.Icon>
        {icon && <Icon style={{ width: "50px" }} name={icon} size={26} color="#315260" />}
      </styles.Icon>
    </styles.RouteContainer>
  );
}
