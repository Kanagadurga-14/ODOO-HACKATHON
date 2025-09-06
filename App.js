// App.js
import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  ImageBackground,
  Alert,
} from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { Picker } from "@react-native-picker/picker";

const Stack = createStackNavigator();

export default function App() {
  const [user, setUser] = useState(null);
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [purchased, setPurchased] = useState([]);

  // -------------------- LOGIN --------------------
  const LoginScreen = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    return (
      <ImageBackground
        source={{
          uri: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=800&q=60",
        }}
        style={styles.loginBackground}
      >
        <View style={styles.overlay}>
          <Text style={styles.loginTitle}>EcoFinds Login</Text>
          <TextInput
            placeholder="Email"
            placeholderTextColor="#fff"
            value={email}
            onChangeText={setEmail}
            style={styles.loginInput}
          />
          <TextInput
            placeholder="Password"
            placeholderTextColor="#fff"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
            style={styles.loginInput}
          />
          <TouchableOpacity
            style={styles.buttonGreen}
            onPress={() => setUser({ email })}
          >
            <Text style={styles.buttonText}>Login</Text>
          </TouchableOpacity>
        </View>
      </ImageBackground>
    );
  };

  // -------------------- DASHBOARD --------------------
  const Dashboard = ({ navigation }) => {
    return (
      <ScrollView style={styles.container}>
        <Text style={styles.header}>Welcome to EcoFinds!</Text>
        <Image
          source={{
            uri: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=800&q=60",
          }}
          style={styles.dashboardImage}
        />
        <TouchableOpacity
          style={styles.buttonBlue}
          onPress={() => navigation.navigate("ProductFeed")}
        >
          <Text style={styles.buttonText}>Marketplace</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.buttonBlue}
          onPress={() => navigation.navigate("Cart")}
        >
          <Text style={styles.buttonText}>My Cart ({cart.length})</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.buttonBlue}
          onPress={() => navigation.navigate("Purchased")}
        >
          <Text style={styles.buttonText}>Previously Purchased</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.buttonGreen}
          onPress={() => navigation.navigate("AddProduct")}
        >
          <Text style={styles.buttonText}>Add New Product</Text>
        </TouchableOpacity>
      </ScrollView>
    );
  };

  // -------------------- PRODUCT FEED --------------------
  const ProductFeed = ({ navigation }) => {
    const [search, setSearch] = useState("");

    const filteredProducts = products.filter((item) =>
      item.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
      <View style={styles.container}>
        <Text style={styles.header}>EcoFinds Marketplace</Text>

        <TextInput
          placeholder="🔍 Search products..."
          value={search}
          onChangeText={setSearch}
          style={styles.searchBar}
        />

        {filteredProducts.length === 0 ? (
          <Text style={styles.noProductText}>No products found</Text>
        ) : (
          <FlatList
            data={filteredProducts}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item, index }) => (
              <View style={styles.card}>
                {item.image && (
                  <Image
                    source={{ uri: item.image }}
                    style={styles.productImage}
                  />
                )}
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardPrice}>₹{item.price}</Text>
                <Text style={styles.categoryText}>Category: {item.category}</Text>

                <View
                  style={{ flexDirection: "row", justifyContent: "space-between" }}
                >
                  <TouchableOpacity
                    style={styles.buttonBlue}
                    onPress={() =>
                      navigation.navigate("ProductDetail", { item })
                    }
                  >
                    <Text style={styles.buttonText}>View</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.buttonBlue}
                    onPress={() =>
                      navigation.navigate("AddProduct", {
                        item,
                        update: true,
                        index,
                      })
                    }
                  >
                    <Text style={styles.buttonText}>Update</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.removeButton}
                    onPress={() => {
                      Alert.alert(
                        "Remove Product",
                        "Are you sure you want to remove this product?",
                        [
                          { text: "Cancel", style: "cancel" },
                          {
                            text: "Yes",
                            onPress: () =>
                              setProducts(products.filter((_, i) => i !== index)),
                          },
                        ]
                      );
                    }}
                  >
                    <Text style={styles.removeText}>Remove</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          />
        )}

        <TouchableOpacity
          style={styles.buttonBlue}
          onPress={() => navigation.navigate("Cart")}
        >
          <Text style={styles.buttonText}>🛒 View Cart ({cart.length})</Text>
        </TouchableOpacity>
      </View>
    );
  };

  // -------------------- ADD PRODUCT --------------------
  const AddProduct = ({ navigation, route }) => {
    const [title, setTitle] = useState("");
    const [price, setPrice] = useState("");
    const [category, setCategory] = useState("books");
    const [image, setImage] = useState("");

    useEffect(() => {
      if (route.params?.update) {
        const { item, index } = route.params;
        setTitle(item.title);
        setPrice(item.price);
        setCategory(item.category);
        setImage(item.image);
        route.params.index = index;
      }
    }, []);

    const isValidUrl = (url) => /^https?:\/\/.+/.test(url);

    return (
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.header}>
          {route.params?.update ? "Update Product" : "Add New Product"}
        </Text>

        <TextInput
          placeholder="Product Title"
          value={title}
          onChangeText={setTitle}
          style={styles.input}
        />

        <TextInput
          placeholder="Price"
          value={price}
          onChangeText={setPrice}
          keyboardType="numeric"
          style={styles.input}
        />

        <TextInput
          placeholder="Image URL (https://...)"
          value={image}
          onChangeText={setImage}
          style={styles.input}
        />

        {image ? (
          <Image
            source={{ uri: image }}
            style={{ width: "100%", height: 200, borderRadius: 8, marginBottom: 15 }}
          />
        ) : null}

        <Text style={styles.label}>Select Category</Text>
        <Picker
          selectedValue={category}
          onValueChange={(itemValue) => setCategory(itemValue)}
          style={styles.input}
        >
          <Picker.Item label="Books" value="books" />
          <Picker.Item label="Musical Instrument" value="musical instrument" />
          <Picker.Item label="Furniture" value="furniture" />
          <Picker.Item label="Jewellery" value="jewellery" />
        </Picker>

        <TouchableOpacity
          style={styles.buttonGreen}
          onPress={() => {
            if (!title || !price || !image) {
              Alert.alert("Error", "Please fill all fields");
              return;
            }

            if (!isValidUrl(image)) {
              Alert.alert(
                "Error",
                "Please enter a valid image URL starting with https://"
              );
              return;
            }

            if (route.params?.update) {
              const updatedProducts = [...products];
              updatedProducts[route.params.index] = { title, price, category, image };
              setProducts(updatedProducts);
              Alert.alert("Success", "Product updated!");
            } else {
              setProducts([...products, { title, price, category, image }]);
              Alert.alert("Success", "Product added to marketplace.");
            }
            navigation.goBack();
          }}
        >
          <Text style={styles.buttonText}>
            {route.params?.update ? "Update Product" : "Submit Listing"}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    );
  };

  // -------------------- PRODUCT DETAIL --------------------
  const ProductDetail = ({ route }) => {
    const { item } = route.params;

    return (
      <View style={styles.container}>
        <View style={styles.card}>
          {item.image && (
            <Image source={{ uri: item.image }} style={styles.detailImage} />
          )}
          <Text style={styles.cardTitle}>{item.title}</Text>
          <Text style={styles.cardPrice}>₹{item.price}</Text>
          <Text style={styles.categoryText}>Category: {item.category}</Text>
          <Text style={styles.description}>
            A wonderful sustainable find on EcoFinds!
          </Text>
        </View>
        <TouchableOpacity
          style={styles.buttonBlue}
          onPress={() => {
            setCart([...cart, item]);
            Alert.alert("Added to Cart", "Product has been added to your cart.");
          }}
        >
          <Text style={styles.buttonText}>Add to Cart</Text>
        </TouchableOpacity>
      </View>
    );
  };

  // -------------------- CART --------------------
  const CartScreen = () => {
    const total = cart.reduce((sum, item) => sum + parseFloat(item.price), 0);

    return (
      <View style={styles.container}>
        <Text style={styles.header}>Your Cart</Text>
        {cart.length === 0 ? (
          <Text style={styles.noProductText}>Your cart is empty</Text>
        ) : (
          <>
            <FlatList
              data={cart}
              keyExtractor={(item, index) => index.toString()}
              renderItem={({ item, index }) => (
                <View style={styles.card}>
                  {item.image && (
                    <Image source={{ uri: item.image }} style={styles.cartImage} />
                  )}
                  <Text style={styles.cardTitle}>{item.title}</Text>
                  <Text style={styles.cardPrice}>₹{item.price}</Text>
                  <Text style={styles.categoryText}>Category: {item.category}</Text>

                  <TouchableOpacity
                    style={styles.removeButton}
                    onPress={() => {
                      setCart(cart.filter((_, i) => i !== index));
                      Alert.alert("Removed", "Product removed from cart.");
                    }}
                  >
                    <Text style={styles.removeText}>Remove</Text>
                  </TouchableOpacity>
                </View>
              )}
            />
            <Text style={styles.totalText}>Total: ₹{total.toFixed(2)}</Text>
            <TouchableOpacity
              style={styles.buttonGreen}
              onPress={() => {
                setPurchased([...purchased, ...cart]);
                setCart([]);
                Alert.alert("Checkout", "Order placed successfully!");
              }}
            >
              <Text style={styles.buttonText}>Checkout</Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    );
  };

  // -------------------- PREVIOUSLY PURCHASED --------------------
  const PurchasedScreen = () => {
    return (
      <View style={styles.container}>
        <Text style={styles.header}>Previously Purchased</Text>
        {purchased.length === 0 ? (
          <Text style={styles.noProductText}>
            You haven’t purchased anything yet.
          </Text>
        ) : (
          <FlatList
            data={purchased}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item }) => (
              <View style={styles.card}>
                {item.image && (
                  <Image source={{ uri: item.image }} style={styles.cartImage} />
                )}
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardPrice}>₹{item.price}</Text>
                <Text style={styles.categoryText}>Category: {item.category}</Text>
              </View>
            )}
          />
        )}
      </View>
    );
  };

  return (
    <NavigationContainer>
      <Stack.Navigator>
        {!user ? (
          <Stack.Screen
            name="Login"
            component={LoginScreen}
            options={{ headerShown: false }}
          />
        ) : (
          <>
            <Stack.Screen
              name="Dashboard"
              component={Dashboard}
              options={{ headerShown: false }}
            />
            <Stack.Screen name="ProductFeed" component={ProductFeed} />
            <Stack.Screen name="AddProduct" component={AddProduct} />
            <Stack.Screen name="ProductDetail" component={ProductDetail} />
            <Stack.Screen name="Cart" component={CartScreen} />
            <Stack.Screen name="Purchased" component={PurchasedScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// -------------------- STYLES --------------------
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    paddingTop: 50,
    backgroundColor: "#f8f9fa",
  },
  containerCenter: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#f8f9fa",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#2c3e50",
    textAlign: "center",
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 15,
    color: "#2c3e50",
    textAlign: "center",
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
    color: "#34495e",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
    fontSize: 16,
  },
  searchBar: {
    borderWidth: 1,
    borderColor: "#ccc",
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 10,
    marginBottom: 15,
    fontSize: 16,
  },
  buttonGreen: {
    backgroundColor: "#27ae60",
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
    alignItems: "center",
  },
  buttonBlue: {
    backgroundColor: "#2980b9",
    padding: 12,
    borderRadius: 10,
    marginTop: 10,
    alignItems: "center",
  },
  removeButton: {
    backgroundColor: "#e74c3c",
    padding: 6,
    borderRadius: 8,
    marginTop: 8,
    alignItems: "center",
  },
  removeText: {
    color: "#fff",
    fontSize: 14,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#34495e",
  },
  cardPrice: {
    fontSize: 16,
    color: "#27ae60",
    marginTop: 5,
  },
  categoryText: {
    fontSize: 14,
    color: "#8e44ad",
    marginTop: 5,
    fontStyle: "italic",
  },
  description: {
    fontSize: 14,
    color: "#7f8c8d",
    marginTop: 8,
  },
  noProductText: {
    textAlign: "center",
    marginTop: 20,
    color: "#7f8c8d",
    fontSize: 16,
  },
  totalText: {
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "right",
    marginTop: 10,
    color: "#2c3e50",
  },
  productImage: {
    width: "100%",
    height: 120,
    borderRadius: 8,
    marginBottom: 10,
  },
  detailImage: {
    width: "100%",
    height: 200,
    borderRadius: 8,
    marginBottom: 10,
  },
  cartImage: {
    width: "100%",
    height: 100,
    borderRadius: 8,
    marginBottom: 10,
  },
  loginBackground: {
    flex: 1,
    justifyContent: "center",
    resizeMode: "cover",
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    padding: 20,
  },
  loginTitle: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 20,
    textAlign: "center",
  },
  loginInput: {
    borderWidth: 1,
    borderColor: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
    color: "#fff",
  },
  dashboardImage: {
    width: "100%",
    height: 180,
    borderRadius: 12,
    marginBottom: 15,
  },
});