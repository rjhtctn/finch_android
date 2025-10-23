import { useState } from 'react';
import {
  View, Text, StyleSheet, TextInput, ActivityIndicator,
  TouchableOpacity, KeyboardAvoidingView, Platform
} from 'react-native';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../hooks/useTheme'; 

const LoginSchema = Yup.object().shape({
  identifier: Yup.string().required('Kullanıcı adı veya E-posta zorunludur'),
  password: Yup.string().min(8, 'Şifre en az 8 karakter olmalıdır').required('Şifre zorunludur'),
});

const LoginScreen = ({ navigation }) => {
  const colors = useTheme(); 
  const styles = getStyles(colors);

  const { login } = useAuth();
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLogin = async (values) => {
    setIsSubmitting(true);
    setError(null); 
    try {
      await login(values.identifier, values.password);
    } catch (apiError) {
      setError(apiError.message || 'Giriş başarısız. Bilgilerinizi kontrol edin.');
      setIsSubmitting(false);
    }
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <Text style={styles.title}>Finch'e Giriş Yap</Text>

      <Formik
        initialValues={{ identifier: '', password: '' }}
        validationSchema={LoginSchema}
        onSubmit={handleLogin}
      >
        {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => (
          <View style={styles.form}>
            <TextInput
              style={[styles.input, touched.identifier && errors.identifier ? styles.inputError : null]}
              placeholder="Kullanıcı adı veya E-posta"
              placeholderTextColor={colors.placeholder}
              onChangeText={handleChange('identifier')}
              onBlur={handleBlur('identifier')}
              value={values.identifier}
              autoCapitalize="none"
              keyboardType="email-address"
            />
            {touched.identifier && errors.identifier && (
              <Text style={styles.errorText}>{errors.identifier}</Text>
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
                <Text style={styles.buttonText}>Giriş Yap</Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity onPress={() => navigation.navigate('Register')} style={styles.registerButton}>
              <Text style={styles.registerText}>
                Hesabın yok mu? Kayıt Ol
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </Formik>
    </KeyboardAvoidingView>
  );
};

const getStyles = (colors) => StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: colors.background, 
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
  registerButton: {
    marginTop: 20,
  },
  registerText: {
    textAlign: 'center',
    color: colors.text, 
    fontSize: 16,
  },
});

export default LoginScreen;