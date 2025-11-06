import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Linking,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../App';
import { NavigationHeader, NavigationBar, PageHeader } from '../components/AppHeader';
// Define navigation prop type
type ContactScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Contact'>;
// Define Props type
type Props = {
  navigation: ContactScreenNavigationProp;
};
// ContactScreen Component
const ContactScreen: React.FC<Props> = ({ navigation }) => {
  const venues = [
    {
      id: '1',
      name: 'Venue 1',
      address: '45 Training Central, Johannesburg, 2001',
    },
    {
      id: '2',
      name: 'Venue 2',
      address: '88 Empowerment Ave, Sandton, 2196',
    },
    {
      id: '3',
      name: 'Venue 3',
      address: '32 Skills Bypass, Soweto, 1804',
    },
  ];
// Handle email and call actions
  const handleEmailPress = () => {
    Linking.openURL('mailto:info@empoweringthenation.co.za');
  };
// Handle call action
  const handleCallPress = () => {
    Linking.openURL('tel:+27115551284');
  };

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
          <PageHeader title="Contact Us" />

          <View style={styles.contactInfo}>
            <View style={styles.contactCard}>
              <Text style={styles.contactCardTitle}>Get in Touch</Text>
              <View style={styles.contactItem}>
                <Text style={styles.contactLabel}>Phone:</Text>
                <Text style={styles.contactValue}>+27 11 555 1284</Text>
              </View>
              <View style={styles.contactItem}>
                <Text style={styles.contactLabel}>Email:</Text>
                <Text style={styles.contactValue}>info@empoweringthenation.co.za</Text>
              </View>
              <View style={styles.contactItem}>
                <Text style={styles.contactLabel}>Operating Hours:</Text>
                <Text style={styles.contactValue}>Monday - Friday, 8:00 AM - 5:00 PM</Text>
              </View>
            </View>

            <View style={styles.contactCard}>
              <Text style={styles.contactCardTitle}>Our Venues</Text>
              {venues.map((venue) => (
                <View key={venue.id} style={styles.venue}>
                  <Text style={styles.venueName}>{venue.name}</Text>
                  <Text style={styles.venueAddress}>{venue.address}</Text>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.actionButtons}>
            <TouchableOpacity style={styles.actionButton} onPress={handleCallPress}
              activeOpacity={0.7}>
              <Text style={styles.actionButtonText}>Call Us</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton} onPress={handleEmailPress}
              activeOpacity={0.7}>
              <Text style={styles.actionButtonText}>Send Email</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.infoSection}>
            <Text style={styles.infoTitle}>Request More Information</Text>
            <Text style={styles.infoText}>
              If you have any questions about our courses or would like to speak with a consultant, 
              please don't hesitate to contact us using the information above. Our team is ready to 
              help you choose the right courses for your needs.
            </Text>
          </View>

          <View style={styles.footer}>
            <View style={styles.footerLogo}>
              <Text style={styles.footerLogoLine1}>EMPOWERING</Text>
              <Text style={styles.footerLogoLine2}>THE NATION</Text>
            </View>
            <View style={styles.socialLinks}>
              <Text style={styles.socialLink}>Facebook</Text>
              <Text style={styles.socialLink}>Twitter</Text>
              <Text style={styles.socialLink}>Instagram</Text>
            </View>
            <Text style={styles.copyright}>
              © 2025 Empowering the Nation. All rights reserved.
            </Text>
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
  scrollContent: {
    flexGrow: 1,
  },
  divider: {
    height: 2,
    backgroundColor: '#bdc3c7',
    marginVertical: 15,
  },
  content: {
    padding: 25,
    minHeight: '100%',
  },
  contactInfo: {
    gap: 30,
    marginBottom: 35,
  },
  contactCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 30,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    borderTopWidth: 6,
    borderTopColor: '#3498db',
  },
  contactCardTitle: {
    fontSize: 75,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 25,
    paddingBottom: 20,
    borderBottomWidth: 3,
    borderBottomColor: '#ecf0f1',
  },
  contactItem: {
    marginBottom: 20,
  },
  contactLabel: {
    fontSize: 45,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 8,
  },
  contactValue: {
    fontSize: 45,
    color: '#555',
  },
  venue: {
    marginBottom: 25,
    padding: 20,
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    borderLeftWidth: 6,
    borderLeftColor: '#3498db',
  },
  venueName: {
    fontSize: 45,
    fontWeight: 'bold',
    color: '#3498db',
    marginBottom: 8,
  },
  venueAddress: {
    fontSize: 32,
    color: '#666',
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 35,
    gap: 20,
  },
  actionButton: {
    backgroundColor: '#3498db',
    paddingVertical: 20,
    paddingHorizontal: 35,
    borderRadius: 30,
    flex: 1,
    alignItems: 'center',
    minHeight: 70,
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 40,
    fontWeight: '600',
  },
  infoSection: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 30,
    marginBottom: 35,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  infoTitle: {
    fontSize: 55,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 20,
    textAlign: 'center',
  },
  infoText: {
    fontSize: 40,
    lineHeight: 30,
    color: '#555',
    textAlign: 'center',
  },
  footer: {
    backgroundColor: '#2c3e50',
    borderRadius: 16,
    padding: 30,
    alignItems: 'center',
    marginBottom: 25,
  },
  footerLogo: {
    alignItems: 'center',
    marginBottom: 25,
  },
  footerLogoLine1: {
    fontSize: 46,
    fontWeight: 'bold',
    color: 'white',
    letterSpacing: 2,
  },
  footerLogoLine2: {
    fontSize: 43,
    fontWeight: '600',
    color: '#ecf0f1',
    letterSpacing: 3,
    marginTop: 8,
  },
  socialLinks: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 25,
    gap: 25,
  },
  socialLink: {
    color: 'white',
    fontSize: 32,
  },
  copyright: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 32,
    textAlign: 'center',
  },
});

export default ContactScreen;