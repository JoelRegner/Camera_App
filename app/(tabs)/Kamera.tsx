import { CameraView, useCameraPermissions } from "expo-camera";
import { Directory, File, Paths } from "expo-file-system";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Button, Image, StyleSheet, View } from "react-native";

export default function CameraScreen() {
  const [hasPermission, requestPermission] = useCameraPermissions();
  const [cameraRef, setCameraRef] = useState<CameraView | null>(null);
  const [previewPhoto, setPreviewPhoto] = useState<string | null>(null);
  const router = useRouter();

  const imagesFolder = new Directory(Paths.document, "images");

  if (!hasPermission) {
    return (
      <View style={styles.centered}>
        <Button title="Pyydetään lupaa..." onPress={requestPermission} />
      </View>
    );
  }

  if (!hasPermission.granted) {
    return (
      <View style={styles.centered}>
        <Button title="Anna kameran lupa" onPress={requestPermission} />
      </View>
    );
  }

  async function takePicture() {
    if (!cameraRef) return;

    const photo = await cameraRef.takePictureAsync();
    setPreviewPhoto(photo.uri);
  }

  async function savePhoto() {
    if (!previewPhoto) return;

    // Luo kuvakansio jos ei ole
    if (!imagesFolder.exists) {
      imagesFolder.create();
    }

    const newFile = new File(imagesFolder, `img_${Date.now()}.jpg`);
    const response = await fetch(previewPhoto);
    const arrayBuffer = await response.arrayBuffer();
    await newFile.write(new Uint8Array(arrayBuffer));
    
    setPreviewPhoto(null);
    Alert.alert("Tallennettu!", "Kuva on tallennettu galleriaan.");
  }

  function cancelPreview() {
    setPreviewPhoto(null);
  }

  if (previewPhoto) {
    return (
      <View style={styles.previewContainer}>
        <Image source={{ uri: previewPhoto }} style={styles.previewImage} />
        <View style={styles.previewButtons}>
          <Button title="Peruuta" onPress={cancelPreview} />
          <Button title="Tallenna" onPress={savePhoto} />
        </View>
      </View>
    );
  }

  return (
    <CameraView
      style={{ flex: 1 }}
      facing="back"
      ref={(ref) => setCameraRef(ref)}
    >
      <View style={styles.buttonBottom}>
        <Button title="Ota kuva" onPress={takePicture} />
      </View>

      <View style={styles.buttonTop}>
        <Button title="Avaa galleria" onPress={() => router.push('/Galleria')} />
      </View>
    </CameraView>
  );
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  buttonBottom: {
    position: "absolute",
    bottom: 40,
    alignSelf: "center",
  },
  buttonTop: {
    position: "absolute",
    top: 40,
    right: 10,
  },
  previewContainer: {
    flex: 1,
    backgroundColor: "black",
  },
  previewImage: {
    flex: 1,
    resizeMode: "contain",
  },
  previewButtons: {
    position: "absolute",
    bottom: 40,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-around",
    paddingHorizontal: 20,
  },
});
