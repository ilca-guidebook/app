import React, { useState } from "react";
import Collapsible from "react-native-collapsible";

import { FlatList, Image, View } from "react-native";
import Sectors from "./sectors";

import { imageUris } from "./Images";

import { Container } from "../styles/styles";
import {
  styles,
  ImageContaineBefore,
  ImageContainer,
  PhotosContainer,
  DetailsItem,
  Title,
  DetailsSection,
  SubTitle,
  HowtoGetThereHeader,
  HowtoGetThereHeaderTxt,
  PhotosSection,
  PhotosTxt
} from "./styles";

export default function crag({ navigation, route }) {
  const { crag } = route.params;
  const { name } = crag;

  const [isDetailsViewHidden, setIsDetailsViewHidden] = useState(false);
  console.log(crag.sectors);

  // render gradesTable three times, one per type of grade

  const toggleDetailsVisibility = () => {
    setIsDetailsViewHidden(!isDetailsViewHidden);
  };

  return (
    <Container>
      <Title>{crag.name}</Title>
      <div>image</div>
      <div>------------</div>
      <div>sport</div>
      <div>Trad</div>
      <div>Boulder</div>
      <div>------------</div>
      <HowtoGetThereHeader onClick={toggleDetailsVisibility}>
        <HowtoGetThereHeaderTxt>How to get there</HowtoGetThereHeaderTxt>
      </HowtoGetThereHeader>
      <Collapsible collapsed={isDetailsViewHidden} easing={"easeInCubic"}>
        <DetailsSection>
          <div style={{ marginBottom: "10px" }}>
            <b>Rock: </b>Lorem ipsum dolor sit amet, consectetur adipiscing elit
          </div>
          <div style={{ marginBottom: "10px" }}>
            <b>Season: </b>
            sed do eiusmod tempor incididunt ut labore et dolore magna aliqua
          </div>
          <div>
            <b>Recommended Gear: </b>
            Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
            commodo consequat
          </div>
        </DetailsSection>
      </Collapsible>
      <PhotosSection>
        <PhotosTxt>Photos</PhotosTxt>
        <PhotosContainer>
          {imageUris.map((imageUri, i) => (
            <>
              <ImageContaineBefore />
              <ImageContainer key={i} source={{ uri: imageUri }} />
            </>
          ))}
        </PhotosContainer>
      </PhotosSection>
      {/* <FlatList
        data={crag.subCrags}
        renderItem={({ item }) => (
          <>
            <SubTitle>{item.name}</SubTitle>
            <Sectors navigation={navigation} sectors={item.sectors} />
          </>
        )}
        keyExtractor={item => item.name}
      /> */}
      {}
    </Container>
  );
}
