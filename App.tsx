import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from './src/screens/HomeScreen';
import SixMonthCoursesScreen from './src/screens/SixMonthCoursesScreen';
import SixWeekCoursesScreen from './src/screens/SixWeekCoursesScreen';
import CalculateFeesScreen from './src/screens/CalculateFeesScreen';
import ContactScreen from './src/screens/ContactScreen';
import CourseDetailsScreen from './src/screens/CourseDetailsScreen';

// Course data
export const courses = {
  'first-aid': {
    id: 'first-aid',
    title: 'First Aid',
    duration: 'Six-Month Programme (12 Weeks)',
    fee: 'R1500',
    purpose: 'To provide first aid awareness and basic life support',
    content: [
      'Wounds and bleeding',
      'Burns and fractures',
      'Emergency scene management',
      'Cardio-Pulmonary Resuscitation (CPR)',
      'Respiratory distress e.g., Choking, blocked airway'
    ],
    price: 1500
  },
  'sewing': {
    id: 'sewing',
    title: 'Sewing',
    duration: 'Six-Month Programme (12 Weeks)',
    fee: 'R1500',
    purpose: 'To provide alterations and new garment tailoring services',
    content: [
      'Types of stitches',
      'Threading a sewing machine',
      'Sewing buttons, zips, hems and seams',
      'Alterations',
      'Designing and sewing new garments'
    ],
    price: 1500
  },
  'landscaping': {
    id: 'landscaping',
    title: 'Landscaping',
    duration: 'Six-Month Programme (12 Weeks)',
    fee: 'R1500',
    purpose: 'To provide landscaping services for new and established gardens',
    content: [
      'Indigenous and exotic plants and trees',
      'Fixed structures (fountains, statues, benches, tables, built-in braai)',
      'Balancing of plants and trees in a garden',
      'Aesthetics of plant shapes and colours',
      'Garden layout'
    ],
    price: 1500
  },
  'life-skills': {
    id: 'life-skills',
    title: 'Life Skills',
    duration: 'Six-Month Programme (12 Weeks)',
    fee: 'R1500',
    purpose: 'To provide skills to navigate basic life necessities',
    content: [
      'Opening a bank account',
      'Basic labour law (know your rights)',
      'Basic reading and writing literacy',
      'Basic numeric literacy'
    ],
    price: 1500
  },
  'child-minding': {
    id: 'child-minding',
    title: 'Child Minding',
    duration: 'Six-Week Short Course',
    fee: 'R750',
    purpose: 'To provide basic child and baby care',
    content: [
      'Birth to six-month old baby needs',
      'Seven-month to one year old needs',
      'Toddler needs',
      'Educational toys'
    ],
    price: 750
  },
  'cooking': {
    id: 'cooking',
    title: 'Cooking',
    duration: 'Six-Week Short Course',
    fee: 'R750',
    purpose: 'To prepare and cook nutritious family meals',
    content: [
      'Nutritional requirements for a healthy body',
      'Types of protein, carbohydrates and vegetables',
      'Planning meals',
      'Tasty and nutritious recipes',
      'Preparation and cooking of meals'
    ],
    price: 750
  },
  'garden-maintenance': {
    id: 'garden-maintenance',
    title: 'Garden Maintenance',
    duration: 'Six-Week Short Course',
    fee: 'R750',
    purpose: 'To provide basic knowledge of watering, pruning and planting in a domestic garden',
    content: [
      'Water restrictions and the watering requirements of indigenous and exotic plants',
      'Pruning and propagation of plants',
      'Planting techniques for different plant types'
    ],
    price: 750
  }
};
// Six-Month and Six-Week course arrays
export const sixMonthCourses = [
  courses['first-aid'],
  courses['sewing'],
  courses['landscaping'],
  courses['life-skills']
];
// Six-Week course array
export const sixWeekCourses = [
  courses['child-minding'],
  courses['cooking'],
  courses['garden-maintenance']
];
// Define RootStackParamList
export type RootStackParamList = {
  Home: undefined;
  SixMonthCourses: undefined;
  SixWeekCourses: undefined;
  CalculateFees: { courseId?: string };
  Contact: undefined;
  CourseDetails: { courseId: string };
};
// Create Stack Navigator
const Stack = createStackNavigator<RootStackParamList>();
// App Component
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Home"
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="SixMonthCourses" component={SixMonthCoursesScreen} />
        <Stack.Screen name="SixWeekCourses" component={SixWeekCoursesScreen} />
        <Stack.Screen name="CalculateFees" component={CalculateFeesScreen} />
        <Stack.Screen name="Contact" component={ContactScreen} />
        <Stack.Screen name="CourseDetails" component={CourseDetailsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}