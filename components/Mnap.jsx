import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  Button,
  Alert,
  ScrollView,
  Image,
  StatusBar,
} from "react-native";
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";

const Mnap = () => {
  const [titleText] = useState("Márton nap eredete");
  const [bodyText] = useState(
    "Szent Márton püspök eredetileg a Római Birodalom Pannónia nevű tartományában született a mostani Szombathely városában, egy római elöljáró fiaként 316-ban vagy 317-ben. A franciaországi Amiens városában a római császár katonájaként szolgált és egy hideg téli estén odaadta egy koldusnak a köpenyének a felét. Éjszaka álmában megjelent Jézus a koldus alakjában. Ennek hatására megkeresztelkedett, és ezután Istent szolgálta a hadsereg helyett. Misszionáriusként nagyon sok jót tett, még életében legendák keringtek róla püspökké akarták szentelni. A monda szerint mikor ezt megtudta, az érte jövő küldöttek elől a ludak óljába bújt, de azok elárulták a rejtekhelyét a gágogásukkal, túl szerény volt elfogadni a püspökséget. Mártont 371-ben püspökké szentelték. 398-ban halt meg, egészen haláláig segítette a rászorulókat."
  );
  const [buttonTitle] = useState("Character Count");

  const onPressCount = () => {
    alert(`A szöveg hossza: ${bodyText.length} karakter`);
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.root}>
        <StatusBar barStyle="dark-content" />
        <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.titleText}>{titleText}</Text>
        <View style={styles.logo}>
            <Image
            style={styles.tinyLogo}
            source={{uri:'https://artincontext.org/wp-content/uploads/2021/07/goose-drawing-13.jpg'}}
            accessibilityLabel="Imagine Dragons"
            />
        </View>
        <Text style={styles.bodyText}>{bodyText}</Text>
        <Button title={buttonTitle} color="#ef7722" onPress={onPressCount}/>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  container: {
    padding: 10,
  },
  titleText: {
    fontSize: 40,
    fontWeight: "bold",
    paddingBottom: 10,
    textAlign: "center",
    color: "#EF7722",
  },
  bodyText: {
    fontSize: 20,
    paddingTop: 10,
    textAlign: "justify",
    paddingBottom: 14,
  },
  tinyLogo: {
    width: 440,
    height: 440,
    resizeMode: "cover",
  },
  logo: {
    justifyContent: "center",
    alignItems: "center",
  },
});
export default Mnap;
