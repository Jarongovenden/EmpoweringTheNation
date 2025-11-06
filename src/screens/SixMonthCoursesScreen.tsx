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
import { RootStackParamList, sixMonthCourses } from '../../App';
import { NavigationHeader, NavigationBar, PageHeader } from '../components/AppHeader';
// Define navigation prop type
type SixMonthCoursesScreenNavigationProp = StackNavigationProp<RootStackParamList, 'SixMonthCourses'>;
// Define Props type
type Props = {
  navigation: SixMonthCoursesScreenNavigationProp;
};
// SixMonthCoursesScreen Component
const SixMonthCoursesScreen: React.FC<Props> = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <NavigationHeader />
        <NavigationBar navigation={navigation} />
        <View style={styles.divider} />
        
        <View style={styles.content}>
          <PageHeader title="Six-Month Training Programs" />
          
          {sixMonthCourses.map((course) => (
            <View key={course.id} style={styles.courseCard}>
              <View style={styles.courseHeader}>
                <Text style={styles.courseTitle}>{course.title}</Text>
              </View>
              <View style={styles.courseContent}>
                <Text style={styles.courseDescription}>{course.purpose}</Text>
                <Text style={styles.courseFee}>{course.fee}</Text>
                <TouchableOpacity 
                  style={styles.detailsButton}
                  onPress={() => navigation.navigate('CourseDetails', { courseId: course.id })}
                  activeOpacity={0.7}
                >
                  <Text style={styles.detailsButtonText}>View Details</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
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
  scrollView: {},
  divider: {
    height: 2,
    backgroundColor: '#bdc3c7',
    marginVertical: 15,
  },
  content: {
    padding: 25,
  },
  courseCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 30,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  courseHeader: {
    backgroundColor: '#27ae60',
    padding: 75,
  },
  courseTitle: {
    color: 'white',
    fontSize: 45,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  courseContent: {
    padding: 30,
  },
  courseDescription: {
    fontSize: 50,
    color: '#555',
    marginBottom: 20,
    lineHeight: 28,
    textAlign: 'center',
  },
  courseFee: {
    fontSize: 60,
    fontWeight: 'bold',
    color: '#e74c3c',
    textAlign: 'center',
    marginBottom: 25,
  },
  detailsButton: {
    backgroundColor: '#3498db',
    paddingVertical: 30,
    paddingHorizontal: 55,
    borderRadius: 30,
    alignSelf: 'center',
    minWidth: 200,
  },
  detailsButtonText: {
    color: '#fff',
    fontSize: 35,
    fontWeight: '600',
    textAlign: 'center',
  },
});

export default SixMonthCoursesScreen;