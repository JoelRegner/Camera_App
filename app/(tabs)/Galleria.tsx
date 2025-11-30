import { Directory, File, Paths } from "expo-file-system";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { Alert, Button, FlatList, Image, Modal, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function GalleryScreen() {
  const [images, setImages] = useState<string[]>([]);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const router = useRouter();

  const imagesFolder = new Directory(Paths.document, "images");

  const loadImages = useCallback(() => {
    if (!imagesFolder.exists) {
      setImages([]);
      return;
    }

    const files = imagesFolder.list();
    setImages(files.map((file) => file.uri));
  }, [imagesFolder]);

  useFocusEffect(
    useCallback(() => {
      loadImages();
    }, [loadImages])
  );

  function deleteImage() {
    if (!selectedImage) return;

    Alert.alert(
      "Poista kuva?",
      "Haluatko varmasti poistaa tämän kuvan?",
      [
        { text: "Peruuta", style: "cancel" },
        {
          text: "Poista",
          style: "destructive",
          onPress: () => {
            const file = new File(selectedImage);
            file.delete();
            setSelectedImage(null);
            loadImages();
          }
        }
      ]
    );
  }

  return (
    <View style={{ flex: 1, paddingTop: 40 }}>
      <Text style={{ fontSize: 22, textAlign: "center", marginBottom: 10 }}>
        Tallennetut kuvat
      </Text>

      <FlatList
        data={images}
        keyExtractor={(item) => item}
        numColumns={2}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => setSelectedImage(item)}>
            <Image source={{ uri: item }} style={styles.image} />
          </TouchableOpacity>
        )}
      />

      <Button title="Takaisin kameraan" onPress={() => router.push('/Kamera')} />

      <Modal
        visible={selectedImage !== null}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setSelectedImage(null)}
      >
        <View style={styles.modalContainer}>
          {selectedImage && (
            <>
              <Image source={{ uri: selectedImage }} style={styles.fullImage} />
              <View style={styles.modalButtons}>
                <Button title="Takaisin" onPress={() => setSelectedImage(null)} />
                <Button title="Poista" onPress={deleteImage} color="red" />
              </View>
            </>
          )}
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  image: {
    width: "95%",
    height: 150,
    margin: "20%",
    borderRadius: 10,
    backgroundColor: "#ddd",
    borderWidth: 2,
    borderColor: "#fff",
  },
  modalContainer: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.95)",
    justifyContent: "center",
    alignItems: "center",
  },
  fullImage: {
    width: "100%",
    height: "80%",
    resizeMode: "contain",
  },
  modalButtons: {
    position: "absolute",
    bottom: 40,
    flexDirection: "row",
    gap: 20,
  },
});
