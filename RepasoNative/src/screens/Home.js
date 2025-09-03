import React, { useContext, useEffect, useState } from 'react';
import { View, Text, StyleSheet, StatusBar, TouchableOpacity, ScrollView } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { AuthContext } from "../context/AuthContext"; 

export default function Home({ navigation }) {
  const { user, logout } = useContext(AuthContext);
  
  const irShowUsers = () => {
    navigation.navigate('ShowUser');
  };

  console.log(user)

  

  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="#0F172A" />
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header Section */}
        <View style={styles.headerSection}>
          <View style={styles.welcomeCard}>
            <View style={styles.avatarContainer}>
              <Text style={styles.avatarText}>
                {user ? user.charAt(0).toUpperCase() : '👤'}
              </Text>
            </View>
            <Text style={styles.welcomeTitle}>
              ¡Hola{user ? `, ${user}` : ''}! 👋
            </Text>
            <Text style={styles.welcomeSubtitle}>
              Bienvenido de nuevo
            </Text>
          </View>
        </View>

        {/* Description Card */}
        <View style={styles.descriptionCard}>
          <Text style={styles.descriptionTitle}>
            📱 Aplicación de Navegación
          </Text>
          <Text style={styles.descriptionText}>
            Esta aplicación nos servirá para comprender cómo utilizar la navegación y un tab menu en React Native de manera eficiente.
          </Text>
        </View>

        {/* Actions Section */}
        <View style={styles.actionsSection}>
          <Text style={styles.sectionTitle}>Acciones Disponibles</Text>
          
          <TouchableOpacity 
            style={styles.primaryButton} 
            onPress={irShowUsers}
            activeOpacity={0.8}
          >
            <View style={styles.buttonContent}>
              <Text style={styles.buttonIcon}>👥</Text>
              <View style={styles.buttonTextContainer}>
                <Text style={styles.buttonTitle}>Ver Usuarios</Text>
                <Text style={styles.buttonSubtitle}>Explorar lista completa</Text>
              </View>
              <Text style={styles.buttonArrow}>→</Text>
            </View>
          </TouchableOpacity>

         
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Desarrollado con React Native ⚡
          </Text>
        </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  headerSection: {
    paddingTop: 60,
    paddingHorizontal: 24,
    paddingBottom: 35,
  },
  welcomeCard: {
    backgroundColor: '#1E293B',
    borderRadius: 28,
    padding: 30,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#334155',
    shadowColor: '#00D4FF',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 12,
  },
  avatarContainer: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#8B5CF6',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 18,
    shadowColor: '#8B5CF6',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 15,
    elevation: 10,
    borderWidth: 3,
    borderColor: '#A78BFA',
  },
  avatarText: {
    fontSize: 36,
    fontWeight: '900',
    color: 'white',
  },
  welcomeTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: '#F8FAFC',
    textAlign: 'center',
    marginBottom: 6,
    letterSpacing: -0.5,
  },
  welcomeSubtitle: {
    fontSize: 18,
    color: '#94A3B8',
    textAlign: 'center',
    fontWeight: '500',
  },
  descriptionCard: {
    marginHorizontal: 24,
    backgroundColor: '#1E293B',
    borderRadius: 20,
    padding: 24,
    marginBottom: 35,
    borderWidth: 1,
    borderColor: '#334155',
    shadowColor: '#00D4FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 6,
  },
  descriptionTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#F1F5F9',
    marginBottom: 12,
    letterSpacing: -0.3,
  },
  descriptionText: {
    fontSize: 16,
    color: '#CBD5E1',
    lineHeight: 24,
    fontWeight: '400',
  },
  actionsSection: {
    paddingHorizontal: 24,
    marginBottom: 35,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#F8FAFC',
    marginBottom: 24,
    letterSpacing: -0.4,
  },
  primaryButton: {
    backgroundColor: '#00D4FF',
    borderRadius: 18,
    marginBottom: 18,
    shadowColor: '#00D4FF',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 10,
    borderWidth: 2,
    borderColor: '#38BDF8',
  },
  secondaryButton: {
    backgroundColor: '#1E293B',
    borderRadius: 18,
    borderWidth: 2,
    borderColor: '#475569',
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 24,
  },
  buttonIcon: {
    fontSize: 28,
    marginRight: 18,
  },
  buttonTextContainer: {
    flex: 1,
  },
  buttonTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 3,
    letterSpacing: -0.2,
  },
  buttonSubtitle: {
    fontSize: 14,
    color: '#374151',
    fontWeight: '500',
  },
  secondaryButtonTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#F1F5F9',
    marginBottom: 3,
    letterSpacing: -0.2,
  },
  secondaryButtonSubtitle: {
    fontSize: 14,
    color: '#94A3B8',
    fontWeight: '500',
  },
  buttonArrow: {
    fontSize: 22,
    color: '#0F172A',
    fontWeight: '900',
  },
  secondaryButtonArrow: {
    fontSize: 22,
    color: '#94A3B8',
    fontWeight: '900',
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 35,
    paddingBottom: 55,
  },
  footerText: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '500',
  },
});