import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  SafeAreaView,
  Alert,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList, sixMonthCourses, sixWeekCourses, courses } from '../../App';
import { NavigationHeader, NavigationBar, PageHeader } from '../components/AppHeader';
// Navigation prop types
type CalculateFeesScreenNavigationProp = StackNavigationProp<RootStackParamList, 'CalculateFees'>;
type CalculateFeesScreenRouteProp = RouteProp<RootStackParamList, 'CalculateFees'>;
// Component props type
type Props = {
  navigation: CalculateFeesScreenNavigationProp;
  route: CalculateFeesScreenRouteProp;
};
// Main component
const CalculateFeesScreen: React.FC<Props> = ({ navigation, route }) => {
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [email, setEmail] = useState('');
  const [selectedCourses, setSelectedCourses] = useState<string[]>([]);
  const [showResult, setShowResult] = useState(false);
// Pre-select course if navigated from course details
  useEffect(() => {
    if (route.params?.courseId) {
      setSelectedCourses([route.params.courseId]);
    }
  }, [route.params?.courseId]);
// Toggle course selection
  const toggleCourse = (courseId: string) => {
    setSelectedCourses(prev => {
      const isSelected = prev.includes(courseId);
      if (isSelected) {
        return prev.filter(id => id !== courseId);
      } else {
        return [...prev, courseId];
      }
    });
  };
// Check if course is selected
  const isCourseSelected = (courseId: string) => {
    return selectedCourses.includes(courseId);
  };
// Calculate fees based on selected courses
  const calculateFees = () => {
    let subtotal = selectedCourses.reduce((total, courseId) => {
      const course = courses[courseId as keyof typeof courses];
      return total + (course?.price || 0);
    }, 0);
    // Determine discount rate
    let discountRate = 0;
    if (selectedCourses.length === 2) {
      discountRate = 0.05;
    } else if (selectedCourses.length === 3) {
      discountRate = 0.10;
    } else if (selectedCourses.length > 3) {
      discountRate = 0.15;
    }
    const discountAmount = subtotal * discountRate;
    const afterDiscount = subtotal - discountAmount;
    const vat = afterDiscount * 0.15;
    const total = afterDiscount + vat;
    // Return detailed fee breakdown
    return {
      subtotal,
      discountRate,
      discountAmount,
      afterDiscount,
      vat,
      total
    };
  };
// Handle calculate button press
  const handleCalculate = () => {
    if (!fullName || !fullName.trim()) {
      Alert.alert('Error', 'Please enter your full name');
      return;
    }
    if (!phoneNumber || !phoneNumber.trim()) {
      Alert.alert('Error', 'Please enter your phone number');
      return;
    }
    if (!email || !email.trim()) {
      Alert.alert('Error', 'Please enter your email address');
      return;
    }
    if (selectedCourses.length === 0) {
      Alert.alert('Error', 'Please select at least one course');
      return;
    }

    const fees = calculateFees();
    setShowResult(true);
    
    Alert.alert(
      'Fee Calculation Complete',
      `Total fees: R${fees.total.toFixed(2)}\n\nWe will contact you at ${email} to discuss your course selection.`
    );
  };
// Handle reset button press
  const handleReset = () => {
    setFullName('');
    setPhoneNumber('');
    setEmail('');
    setSelectedCourses([]);
    setShowResult(false);
  };

  const fees = showResult ? calculateFees() : {
    subtotal: 0,
    discountRate: 0,
    discountAmount: 0,
    afterDiscount: 0,
    vat: 0,
    total: 0
  };
// Render component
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
          <PageHeader title="Calculate Your Course Fees" />

          <View style={styles.feeCalculator}>
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Personal Information</Text>
              
              <View style={styles.formGroup}>
                <Text style={styles.label}>Full Name</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter your full name"
                  value={fullName}
                  onChangeText={setFullName}
                  editable={true}
                  selectTextOnFocus={true}
                />
              </View>
              
              <View style={styles.formGroup}>
                <Text style={styles.label}>Phone Number</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter your phone number"
                  value={phoneNumber}
                  onChangeText={setPhoneNumber}
                  keyboardType="phone-pad"
                  editable={true}
                  selectTextOnFocus={true}
                />
              </View>
              
              <View style={styles.formGroup}>
                <Text style={styles.label}>Email Address</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter your email address"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  editable={true}
                  selectTextOnFocus={true}
                />
              </View>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Course Selection</Text>
              <Text style={styles.sectionSubtitle}>Select the courses you're interested in:</Text>

              <View style={styles.courseSelection}>
                <Text style={styles.courseCategoryTitle}>Six-Month Programs (R1500 each)</Text>
                {sixMonthCourses.map((course) => (
                  <TouchableOpacity
                    key={course.id}
                    style={[
                      styles.courseOption,
                      isCourseSelected(course.id) && styles.courseOptionSelected
                    ]}
                    onPress={() => toggleCourse(course.id)}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.courseOptionText}>{course.title}</Text>
                    <Text style={styles.coursePrice}>R{course.price}</Text>
                  </TouchableOpacity>
                ))}

                <Text style={styles.courseCategoryTitle}>Six-Week Programs (R750 each)</Text>
                {sixWeekCourses.map((course) => (
                  <TouchableOpacity
                    key={course.id}
                    style={[
                      styles.courseOption,
                      isCourseSelected(course.id) && styles.courseOptionSelected
                    ]}
                    onPress={() => toggleCourse(course.id)}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.courseOptionText}>{course.title}</Text>
                    <Text style={styles.coursePrice}>R{course.price}</Text>
                  </TouchableOpacity>
                ))}
              </View>

              <View style={styles.actionButtons}>
                <TouchableOpacity 
                  style={styles.primaryButton} 
                  onPress={handleCalculate}
                  activeOpacity={0.7}
                >
                  <Text style={styles.buttonText}>Calculate Total</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={styles.secondaryButton} 
                  onPress={handleReset}
                  activeOpacity={0.7}
                >
                  <Text style={styles.secondaryButtonText}>Reset Form</Text>
                </TouchableOpacity>
              </View>

              {showResult && (
                <View style={styles.calculationResult}>
                  <Text style={styles.resultTitle}>Fee Calculation</Text>
                  
                  <View style={styles.resultLine}>
                    <Text style={styles.resultLabel}>Subtotal:</Text>
                    <Text style={styles.resultValue}>R{fees.subtotal.toFixed(2)}</Text>
                  </View>
                  
                  <View style={styles.resultLine}>
                    <Text style={styles.resultLabel}>Discount:</Text>
                    <Text style={styles.resultValue}>
                      R{fees.discountAmount.toFixed(2)} ({(fees.discountRate * 100).toFixed(0)}%)
                    </Text>
                  </View>
                  
                  <View style={styles.resultLine}>
                    <Text style={styles.resultLabel}>Amount after discount:</Text>
                    <Text style={styles.resultValue}>R{fees.afterDiscount.toFixed(2)}</Text>
                  </View>
                  
                  <View style={styles.resultLine}>
                    <Text style={styles.resultLabel}>VAT (15%):</Text>
                    <Text style={styles.resultValue}>R{fees.vat.toFixed(2)}</Text>
                  </View>
                  
                  <View style={styles.totalLine}>
                    <Text style={styles.totalLabel}>Total Fee:</Text>
                    <Text style={styles.totalValue}>R{fees.total.toFixed(2)}</Text>
                  </View>
                  
                  <Text style={styles.note}>
                    Note: This is a quoted fee and not a formal invoice.
                  </Text>
                </View>
              )}
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scrollView: {
    width: '100%',
  },
  scrollContent: {
    flexGrow: 1,
    minHeight: '100%',
    paddingBottom: 60,
  },
  divider: {
    height: 2,
    backgroundColor: '#bdc3c7',
    marginVertical: 15,
  },
  content: {
    padding: 25,
    minHeight: 800,
  },
  feeCalculator: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 30,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    marginBottom: 20,
  },
  section: {
    marginBottom: 35,
  },
  sectionTitle: {
    fontSize: 59,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 25,
    borderLeftWidth: 6,
    borderLeftColor: '#2ecc71',
    paddingLeft: 20,
  },
  sectionSubtitle: {
    fontSize: 45,
    color: '#666',
    marginBottom: 25,
    textAlign: 'center',
  },
  formGroup: {
    marginBottom: 25,
  },
  label: {
    fontSize: 20,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 12,
  },
  input: {
    borderWidth: 2,
    borderColor: '#e9ecef',
    borderRadius: 12,
    padding: 20,
    fontSize: 30,
    backgroundColor: '#f8f9fa',
    minHeight: 60,
  },
  courseSelection: {
    marginVertical: 25,
  },
  courseCategoryTitle: {
    fontSize: 29,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginTop: 25,
    marginBottom: 20,
    paddingBottom: 15,
    borderBottomWidth: 3,
    borderBottomColor: '#dee2e6',
  },
  courseOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderWidth: 2,
    borderColor: '#dee2e6',
    borderRadius: 12,
    marginBottom: 15,
    backgroundColor: '#f8f9fa',
    minHeight: 45,
  },
  courseOptionSelected: {
    backgroundColor: '#e3f2fd',
    borderColor: '#3498db',
    borderWidth: 3,
  },
  courseOptionText: {
    fontSize: 28,
    color: '#333',
    fontWeight: '500',
    flex: 1,
  },
  coursePrice: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#e74c3c',
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 35,
    gap: 20,
  },
  primaryButton: {
    backgroundColor: '#3498db',
    paddingVertical: 50,
    paddingHorizontal: 35,
    borderRadius: 30,
    flex: 1,
    alignItems: 'center',
    minHeight: 65,
  },
  secondaryButton: {
    backgroundColor: '#95a5a6',
    paddingVertical: 50,
    paddingHorizontal: 35,
    borderRadius: 30,
    flex: 1,
    alignItems: 'center',
    minHeight: 65,
  },
  buttonText: {
    color: '#fff',
    fontSize: 29,
    fontWeight: '600',
  },
  secondaryButtonText: {
    color: '#fff',
    fontSize: 29,
    fontWeight: '600',
  },
  calculationResult: {
    backgroundColor: '#f8f9fa',
    padding: 25,
    borderRadius: 12,
    marginTop: 35,
    borderLeftWidth: 6,
    borderLeftColor: '#2ecc71',
  },
  resultTitle: {
    fontSize: 29,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 25,
    textAlign: 'center',
  },
  resultLine: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
    paddingVertical: 12,
    borderBottomWidth: 2,
    borderBottomColor: '#dee2e6',
  },
  resultLabel: {
    fontSize: 29,
    color: '#555',
  },
  resultValue: {
    fontSize: 29,
    fontWeight: '600',
    color: '#2c3e50',
  },
  totalLine: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    paddingTop: 20,
    borderTopWidth: 4,
    borderTopColor: '#2c3e50',
  },
  totalLabel: {
    fontSize: 29,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  totalValue: {
    fontSize: 29,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  note: {
    marginTop: 20,
    fontStyle: 'italic',
    color: '#666',
    textAlign: 'center',
    fontSize: 27,
  },
});

export default CalculateFeesScreen;