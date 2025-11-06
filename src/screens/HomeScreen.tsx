import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../App';
import { NavigationHeader, NavigationBar, PageHeader } from '../components/AppHeader';
// Define navigation prop type
type HomeScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Home'>;
// Define Props type
type Props = {
  navigation: HomeScreenNavigationProp;
};
// HomeScreen Component
const HomeScreen: React.FC<Props> = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <NavigationHeader />
      <NavigationBar navigation={navigation} />
      <View style={styles.divider} />
      
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={true}
      >
        <View style={styles.content}>
          <PageHeader title="Welcome to Empowering the Nation" />

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>About Us</Text>
            <Text style={styles.paragraph}>
              Empowering the Nation was established in 2022 and offers courses in Johannesburg. 
              Hundreds of domestic workers and gardeners have been trained on both the six-month 
              long Learnerships and six-week Short Skills Training Programmes to empower themselves 
              and can provide more marketable skills.
            </Text>
            <Text style={styles.paragraph}>
              Our mission is to provide skills training for domestic workers and gardeners, 
              making them more marketable when seeking employment and enabling them to be paid 
              at a higher rate because of these additional skills.
            </Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Our Programs</Text>
            
            <View style={styles.programCard}>
              <View style={[styles.programHeader, styles.sixMonthHeader]}>
                <Text style={styles.programHeaderText}>Six-Month Programs</Text>
              </View>
              <View style={styles.programContent}>
                <Text style={styles.programDescription}>
                  Comprehensive 12-week training programs designed to provide in-depth skills and knowledge.
                </Text>
                <TouchableOpacity 
                  style={styles.viewButton}
                  onPress={() => navigation.navigate('SixMonthCourses')}
                  activeOpacity={0.7}
                >
                  <Text style={styles.viewButtonText}>View Courses</Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.programCard}>
              <View style={[styles.programHeader, styles.sixWeekHeader]}>
                <Text style={styles.programHeaderText}>Six-Week Programs</Text>
              </View>
              <View style={styles.programContent}>
                <Text style={styles.programDescription}>
                  Short skills training programs focused on specific practical skills for immediate application.
                </Text>
                <TouchableOpacity 
                  style={styles.viewButton}
                  onPress={() => navigation.navigate('SixWeekCourses')}
                  activeOpacity={0.7}
                >
                  <Text style={styles.viewButtonText}>View Courses</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scrollView: {
    width: '100%',
  },
  scrollContent: {
    flex: 1,
    paddingBottom: 60,
  },
  divider: {
    height: 1,
    backgroundColor: '#bdc3c7',
    marginVertical: 10,
  },
  content: {
    padding: 20,
    marginBottom: 30,
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 15,
    textAlign: 'center',
  },
  paragraph: {
    fontSize: 45,
    lineHeight: 24,
    color: '#555',
    marginBottom: 15,
    textAlign: 'center',
  },
  programCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 20,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  programHeader: {
    padding: 60,
  },
  sixMonthHeader: {
    backgroundColor: '#27ae60',
  },
  sixWeekHeader: {
    backgroundColor: '#e67e22',
  },
  programHeaderText: {
    color: 'white',
    fontSize: 35,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  programContent: {
    padding: 20,
  },
  programDescription: {
    fontSize: 45,
    color: '#555',
    marginBottom: 20,
    lineHeight: 22,
    textAlign: 'center',
  },
  viewButton: {
    backgroundColor: '#3498db',
    paddingVertical: 68,
    paddingHorizontal: 44,
    borderRadius: 25,
    alignSelf: 'center',
  },
  viewButtonText: {
    color: '#fff',
    fontSize: 45,
    fontWeight: '600',
  },
});

export default HomeScreen;