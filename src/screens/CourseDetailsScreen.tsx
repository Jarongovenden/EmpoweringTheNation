import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Alert,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList, courses } from '../../App';
import { NavigationHeader, NavigationBar, PageHeader } from '../components/AppHeader';
// Define navigation and route prop types
type CourseDetailsScreenNavigationProp = StackNavigationProp<RootStackParamList, 'CourseDetails'>;
type CourseDetailsScreenRouteProp = RouteProp<RootStackParamList, 'CourseDetails'>;
// Define Props type
type Props = {
  navigation: CourseDetailsScreenNavigationProp;
  route: CourseDetailsScreenRouteProp;
};
// CourseDetailsScreen Component
const CourseDetailsScreen: React.FC<Props> = ({ navigation, route }) => {
  const { courseId } = route.params;
  const course = courses[courseId as keyof typeof courses];
  const isSixMonth = course.duration.includes('Six-Month');
// Handle Add to Quote action
  const handleAddToQuote = () => {
    navigation.navigate('CalculateFees', { courseId: course.id });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <NavigationHeader />
        <NavigationBar navigation={navigation} />
        <View style={styles.divider} />
        
        <View style={styles.content}>
          <PageHeader title={`${course.title} Course Details`} />

          <View style={styles.courseDetails}>
            <View style={styles.courseDetailsHeader}>
              <Text style={styles.courseTitleLarge}>{course.title}</Text>
              <View style={[
                styles.courseDuration,
                isSixMonth ? styles.sixMonthDuration : styles.sixWeekDuration
              ]}>
                <Text style={styles.courseDurationText}>{course.duration}</Text>
              </View>
            </View>

            <View style={styles.courseDescriptionSection}>
              <Text style={styles.sectionTitle}>Purpose</Text>
              <Text style={styles.descriptionText}>{course.purpose}</Text>
            </View>

            <View style={styles.courseContentList}>
              <Text style={styles.sectionTitle}>Course Content</Text>
              {course.content.map((item, index) => (
                <View key={index} style={styles.contentItem}>
                  <Text style={styles.bullet}>•</Text>
                  <Text style={styles.contentText}>{item}</Text>
                </View>
              ))}
            </View>

            <View style={styles.courseFeeContainer}>
              <Text style={styles.courseFeeLarge}>Course Fee: {course.fee}</Text>
            </View>

            <View style={styles.actionButtons}>
              <TouchableOpacity style={styles.primaryButton} onPress={handleAddToQuote}
                activeOpacity={0.7}>
                <Text style={styles.buttonText}>Add to Quote</Text>
              </TouchableOpacity> 
              <TouchableOpacity style={styles.secondaryButton} onPress={() => navigation.navigate('CalculateFees', { courseId: undefined })}
                activeOpacity={0.7}>
                <Text style={styles.secondaryButtonText}>Calculate All Fees</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.secondaryButton} onPress={() => navigation.navigate(isSixMonth ? 'SixMonthCourses' : 'SixWeekCourses')}
                activeOpacity={0.7}>
                <Text style={styles.secondaryButtonText}>Back to Courses</Text>
              </TouchableOpacity>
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
  scrollView: {},
  divider: {
    height: 2,
    backgroundColor: '#bdc3c7',
    marginVertical: 15,
  },
  content: {
    padding: 25,
  },
  courseDetails: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 30,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  courseDetailsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
    paddingBottom: 20,
    borderBottomWidth: 3,
    borderBottomColor: '#ecf0f1',
  },
  courseTitleLarge: {
    fontSize: 54,
    fontWeight: 'bold',
    color: '#2c3e50',
    flex: 1,
  },
  courseDuration: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 25,
  },
  sixMonthDuration: {
    backgroundColor: '#27ae60',
  },
  sixWeekDuration: {
    backgroundColor: '#3498db',
  },
  courseDurationText: {
    color: 'white',
    fontSize: 44,
    fontWeight: '600',
  },
  courseDescriptionSection: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 58,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 20,
    borderLeftWidth: 6,
    borderLeftColor: '#3498db',
    paddingLeft: 20,
  },
  descriptionText: {
    fontSize: 50,
    lineHeight: 30,
    color: '#555',
  },
  courseContentList: {
    marginBottom: 30,
  },
  contentItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 15,
    paddingLeft: 15,
  },
  bullet: {
    color: '#2ecc71',
    fontSize: 50,
    fontWeight: 'bold',
    marginRight: 15,
  },
  contentText: {
    fontSize: 50,
    color: '#555',
    lineHeight: 28,
    flex: 1,
  },
  courseFeeContainer: {
    backgroundColor: '#f8f9fa',
    padding: 25,
    borderRadius: 12,
    marginBottom: 30,
    borderLeftWidth: 6,
    borderLeftColor: '#e74c3c',
  },
  courseFeeLarge: {
    fontSize: 54,
    fontWeight: 'bold',
    color: '#e74c3c',
    textAlign: 'center',
  },
  actionButtons: {
    gap: 20,
  },
  primaryButton: {
    backgroundColor: '#3498db',
    paddingVertical: 20,
    paddingHorizontal: 35,
    borderRadius: 30,
    alignItems: 'center',
  },
  secondaryButton: {
    backgroundColor: '#95a5a6',
    paddingVertical: 20,
    paddingHorizontal: 35,
    borderRadius: 30,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 60,
    fontWeight: '600',
  },
  secondaryButtonText: {
    color: '#fff',
    fontSize: 60,
    fontWeight: '600',
  },
});

export default CourseDetailsScreen;