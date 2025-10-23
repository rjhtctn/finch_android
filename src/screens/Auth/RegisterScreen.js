import { useState } from 'react';
import {
  View, Text, StyleSheet, TextInput, ActivityIndicator,
  TouchableOpacity, KeyboardAvoidingView, Platform, Alert, ScrollView
} from 'react-native';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../hooks/useTheme'; 

const RegisterSchema = Yup.object().shape({
  username: Yup.string()
    .min(3, 'Kullanıcı adı en az 3 karakter olmalıdır')
    .max(30, 'Kullanıcı adı en fazla 30 karakter olmalıdır')
    .required('Kullanıcı adı zorunludur'),
  email: Yup.string()
    .email('Geçerli bir e-posta adresi girin')
    .required('E-posta zorunludur'),
  password: Yup.string()
    .min(8, 'Şifre en az 8 karakter olmalıdır')
    .required('Şifre zorunludur'),
  firstName: Yup.string()
    .max(50, 'İsim en fazla 50 karakter olmalıdır'),
  lastName: Yup.string()
    .max(50, 'Soyisim en fazla 50 karakter olmalıdır'),
});

const RegisterScreen = ({ navigation }) => {
  const colors = useTheme();
  const styles = getStyles(colors);

  const { register } = useAuth();
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleRegister = async (values) => {
    setIsSubmitting(true);
    setError(null);
    try {
      await register(values);

      Alert.alert(
        'Kayıt Başarılı!',
        'Hesabınız oluşturuldu. Lütfen giriş yapın.', 
        [{ text: 'Tamam', onPress: () => navigation.navigate('Login') }]
      );
    } catch (apiError) {
      console.error('RegisterScreen Hata:', apiError);
      setError(apiError.message || 'Kayıt başarısız. Bilgileri kontrol edin.');
      setIsSubmitting(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Text style={styles.title}>Hesap Oluştur</Text>

        <Formik
          initialValues={{
            username: '',
            email: '',
            password: '',
            firstName: '',
            lastName: '',
          }}
          validationSchema={RegisterSchema}
          onSubmit={handleRegister}
        >
          {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => (
            <View style={styles.form}>
              <TextInput
                style={[styles.input, touched.username && errors.username ? styles.inputError : null]}
                placeholder="Kullanıcı adı"
                placeholderTextColor={colors.placeholder}
                onChangeText={handleChange('username')}
                onBlur={handleBlur('username')}
                value={values.username}
                autoCapitalize="none"
              />
              {touched.username && errors.username && (
                <Text style={styles.errorText}>{errors.username}</Text>
              )}

              <TextInput
                style={[styles.input, touched.email && errors.email ? styles.inputError : null]}
                placeholder="E-posta"
                placeholderTextColor={colors.placeholder}
                onChangeText={handleChange('email')}
                onBlur={handleBlur('email')}
                value={values.email}
                keyboardType="email-address"
                autoCapitalize="none"
              />
              {touched.email && errors.email && (
                <Text style={styles.errorText}>{errors.email}</Text>
              )}

              <TextInput
                style={[styles.input, touched.password && errors.password ? styles.inputError : null]}
                placeholder="Şifre"
                placeholderTextColor={colors.placeholder}
                onChangeText={handleChange('password')}
                onBlur={handleBlur('password')}
                value={values.password}
                secureTextEntry
              />
              {touched.password && errors.password && (
                <Text style={styles.errorText}>{errors.password}</Text>
              )}
              
              <TextInput
                style={styles.input}
                placeholder="İsim (Opsiyonel)"
                placeholderTextColor={colors.placeholder}
                onChangeText={handleChange('firstName')}
                onBlur={handleBlur('firstName')}
                value={values.firstName}
              />

              <TextInput
                style={styles.input}
                placeholder="Soyisim (Opsiyonel)"
                placeholderTextColor={colors.placeholder}
                onChangeText={handleChange('lastName')}
                onBlur={handleBlur('lastName')}
                value={values.lastName}
              />

              {error && (
                <Text style={styles.errorText}>{error}</Text>
              )}

              <TouchableOpacity
                style={styles.buttonContainer}
                onPress={handleSubmit}
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <ActivityIndicator size="small" color={colors.primaryText} />
                ) : (
                  <Text style={styles.buttonText}>Kayıt Ol</Text>
                )}
              </TouchableOpacity>

              <TouchableOpacity onPress={() => navigation.navigate('Login')} style={styles.loginButton}>
                <Text style={styles.loginText}>
                  Zaten bir hesabın var mı? Giriş Yap
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </Formik>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const getStyles = (colors) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 30,
    color: colors.text,
  },
  form: {
    width: '100%',
  },
  input: {
    width: '100%',
    height: 50,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 10,
    backgroundColor: colors.background,
    fontSize: 16,
    color: colors.text,
  },
  inputError: {
    borderColor: colors.error,
  },
  errorText: {
    color: colors.error,
    marginBottom: 10,
    marginLeft: 5,
  },
  buttonContainer: {
    width: '100%',
    height: 50,
    backgroundColor: colors.primary,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: colors.primaryText,
    fontSize: 18,
    fontWeight: 'bold',
  },
  loginButton: {
    marginTop: 20,
  },
  loginText: {
    textAlign: 'center',
    color: colors.text,
    fontSize: 16,
  },
});

export default RegisterScreen;