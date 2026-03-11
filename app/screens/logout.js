import { View, Text, TouchableOpacity, Alert, Image, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../src/store/auth-slice";
import { Footer } from "../../src/components/footer/index";
import { styles } from "../../src/styles/logout/style";

export default function LogoutScreen() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);

  function handleLogout() {
    Alert.alert("Sair da Conta", "Tem certeza que deseja encerrar a sessão?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Sair",
        style: "destructive",
        onPress: () => {
          dispatch(logout());
          router.replace("/"); 
        },
      },
    ]);
  }

  return (
    <SafeAreaView style={styles.container}>
      
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        <View style={styles.profileSection}>
          <Image
            source={{ uri: "https://i.pravatar.cc/150?img=68" }} 
            style={styles.profileImage}
          />
          <Text style={styles.userName}>{user ? user.nome : "Usuário"}</Text>
          <Text style={styles.userEmail}>usuario@unifecaf.edu.br</Text>
        </View>

        <View style={styles.menuSection}>

          <View style={styles.menuItem}>
            <Text style={styles.menuText}>👤 Meus Dados</Text>
          </View>

          <View style={styles.menuItem}>
            <Text style={styles.menuText}>🔔 Notificações</Text>
          </View>

          <View style={styles.menuItem}>
            <Text style={styles.menuText}>📄 Termos de Uso</Text>
          </View>

        </View>
        
      </ScrollView>

      <View style={styles.logoutSection}>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutButtonText}>Sair da Conta</Text>
        </TouchableOpacity>
      </View>

      <Footer />

    </SafeAreaView>
  );
}