import React, { useState, useEffect } from "react";
import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Image,
  StatusBar
} from "react-native";

const KartuProfil = ({ student }) => {
  return (
    <View style={styles.profileCard}>
      <View style={styles.avatarContainer}>
        <Image
          source={{ uri: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png' }}
          style={styles.avatar}
        />
      </View>
      <View style={styles.profileInfo}>
        <Text style={styles.profileName}>{student.nama}</Text>
        <Text style={styles.profileNim}>{student.nim}</Text>
        <Text style={styles.profileClass}>{student.kelas}</Text>
      </View>
    </View>
  );
};

export default function App() {
  const [jamRealtime, setJamRealtime] = useState("--:--:--");
  const [isHadir, setIsHadir] = useState(false);
  const [waktuAbsen, setWaktuAbsen] = useState("");
  const [kodeKelas, setKodeKelas] = useState("");
  const studentData = {
    nama: "Rafli Nova Ramadhan",
    nim: "0920240026",
    kelas: "TRPL - Politeknik Astra"
  };

  useEffect(() => {
    const intervalJam = setInterval(() => {
      const waktu = new Date().toLocaleTimeString('id-ID', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });
      setJamRealtime(waktu);
    }, 1000);

    return () => {
      clearInterval(intervalJam);
    };
  }, []); 

  useEffect(() => {
    if (isHadir === true) {
    }
  }, [isHadir, waktuAbsen]);

  const handleAbsen = () => {
    if (kodeKelas.trim() === '') {
      alert('Masukkan kode kelas terlebih dahulu!');
      return;
    }

    setIsHadir(true);
    setWaktuAbsen(jamRealtime);
  };

  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="#3498DB" />
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Sistem Presensi</Text>
          <Text style={styles.clockText}>{jamRealtime}</Text>
        </View>
        <KartuProfil student={studentData} />

   
        <View style={styles.actionSection}>
          {isHadir ? (
            <View style={styles.successCard}>
              <Image
                source={{ uri: 'https://cdn-icons-png.flaticon.com/512/190/190411.png' }}
                style={styles.successIcon}
              />
              <Text style={styles.successText}>Presensi Berhasil!</Text>
              <Text style={styles.timeText}>Tercatat pada: {waktuAbsen} WIB</Text>
              <Text style={styles.codeText}>Kode Terverifikasi: {kodeKelas}</Text>
            </View>
          ) : (
            <View style={styles.inputCard}>
              <Text style={styles.instructionText}>Masukkan Kode Kelas:</Text>
              <Text style={styles.noteText}>Simulasi dari hasil Scan QR Kamera</Text>

              <TextInput
                style={styles.input}
                placeholder="Contoh: TRPL-03"
                placeholderTextColor="#999"
                value={kodeKelas}
                onChangeText={setKodeKelas}
                autoCapitalize="characters"
              />

              <TouchableOpacity style={styles.buttonSubmit} onPress={handleAbsen}>
                <Text style={styles.buttonText}>Konfirmasi Kehadiran</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  header: {
    backgroundColor: '#3498DB', 
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
    alignItems: 'center',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  headerTitle: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  clockText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1f0746', 
    fontVariant: ['tabular-nums'],
  },
  profileCard: {
    backgroundColor: '#FFFFFF',
    margin: 20,
    padding: 16,
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  avatarContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#E8F4FD',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  avatar: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2C3E50',
  },
  profileNim: {
    fontSize: 14,
    color: '#7F8C8D',
    marginTop: 4,
  },
  profileClass: {
    fontSize: 14,
    color: '#3498DB',
    marginTop: 2,
    fontWeight: '500',
  },
  actionSection: {
    flex: 1,
    marginHorizontal: 20,
  },
  inputCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  successCard: {
    backgroundColor: '#D5F5E3',
    borderRadius: 15,
    padding: 25,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#27AE60',
  },
  successIcon: {
    width: 80,
    height: 80,
    marginBottom: 15,
  },
  successText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#27AE60',
    marginBottom: 10,
  },
  timeText: {
    fontSize: 16,
    color: '#2C3E50',
    marginBottom: 5,
  },
  codeText: {
    fontSize: 14,
    color: '#7F8C8D',
    marginTop: 5,
  },
  instructionText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2C3E50',
    marginBottom: 8,
  },
  noteText: {
    fontSize: 12,
    color: '#95A5A6',
    marginBottom: 15,
    fontStyle: 'italic',
  },
  input: {
    borderWidth: 1,
    borderColor: '#BDC3C7',
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#FFFFFF',
    marginBottom: 20,
  },
  buttonSubmit: {
    backgroundColor: '#3498DB',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});