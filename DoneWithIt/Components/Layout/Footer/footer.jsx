import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { styles } from "./footer.styles";
import { Twitter, Instagram, Linkedin } from "lucide-react-native";

const Footer = () => {
  return (
    <View style={styles.footerContainer}>
      <View style={styles.footerLinks}>
        <TouchableOpacity>
          <Text style={styles.footerLink}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity>
          <Text style={styles.footerLink}>About</Text>
        </TouchableOpacity>
        <TouchableOpacity>
          <Text style={styles.footerLink}>Contact</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.socialIcons}>
        <TouchableOpacity>
          <Twitter size={20} color="#6B7280" />
        </TouchableOpacity>
        <TouchableOpacity>
          <Instagram size={20} color="#6B7280" />
        </TouchableOpacity>
        <TouchableOpacity>
          <Linkedin size={20} color="#6B7280" />
        </TouchableOpacity>
      </View>
      <Text style={styles.copyright}>
        © 2026 Abhi's App Inc. All rights reserved.
      </Text>
    </View>
  );
};

export default Footer;
