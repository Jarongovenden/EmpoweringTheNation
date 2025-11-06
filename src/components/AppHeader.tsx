import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export const NavigationHeader = () => (
  <View style={styles.header}>
    <Text style={styles.mainTitle}>EMPOWERING</Text>
    <Text style={styles.subTitle}>THE NATION</Text>
  </View>
);
// NavigationBar Component
export const NavigationBar = ({ navigation }: any) => (
  <View style={styles.navContainer}>
    <TouchableOpacity 
      onPress={() => navigation.navigate('Home')}
      activeOpacity={0.7}
      style={styles.navButton}
    >
      <Text style={styles.navText}>Home</Text>
    </TouchableOpacity>
    <TouchableOpacity 
      onPress={() => navigation.navigate('SixMonthCourses')}
      activeOpacity={0.7}
      style={styles.navButton}
    >
      <Text style={styles.navText}>Six-Month Courses</Text>
    </TouchableOpacity>
    <TouchableOpacity 
      onPress={() => navigation.navigate('SixWeekCourses')}
      activeOpacity={0.7}
      style={styles.navButton}
    >
      <Text style={styles.navText}>Six-Week Courses</Text>
    </TouchableOpacity>
    <TouchableOpacity 
      onPress={() => navigation.navigate('CalculateFees')}
      activeOpacity={0.7}
      style={styles.navButton}
    >
      <Text style={styles.navText}>Calculate Fees</Text>
    </TouchableOpacity>
    <TouchableOpacity 
      onPress={() => navigation.navigate('Contact')}
      activeOpacity={0.7}
      style={styles.navButton}
    >
      <Text style={styles.navText}>Contact</Text>
    </TouchableOpacity>
  </View>
);
// PageHeader Component
export const PageHeader = ({ title }: { title: string }) => (
  <View style={styles.pageHeader}>
    <Text style={styles.pageTitle}>{title}</Text>
  </View>
);
// styles
const styles = StyleSheet.create({
  header: { 
    alignItems: 'center', 
    paddingVertical: 25, 
    backgroundColor: '#2c3e50' 
  },
  mainTitle: { 
    fontSize: 70, 
    fontWeight: 'bold', 
    color: 'white', 
    letterSpacing: 3 
  },
  subTitle: { 
    fontSize: 40, 
    fontWeight: '600', 
    color: 'white', 
    letterSpacing: 4, 
    marginTop: 8 
  },
  navContainer: { 
    flexDirection: 'row', 
    justifyContent: 'space-around', 
    padding: 15, 
    backgroundColor: '#34495e' 
  },
  navButton: {
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  navText: { 
    color: '#fff', 
    fontSize: 55, 
    fontWeight: '600', 
  },
  pageHeader: {
    backgroundColor: '#667eea',
    borderRadius: 20,
    padding: 35,
    marginBottom: 35,
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  pageTitle: {
    fontSize: 50,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
  },
});