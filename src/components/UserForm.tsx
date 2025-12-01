import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Modal,
  ScrollView,
  Platform,
  KeyboardAvoidingView,
} from 'react-native';
import { User } from '../database/database';
import { validateUserForm } from '../utils/validation';
import { SafeAreaView } from 'react-native-safe-area-context';

interface UserFormProps {
  visible: boolean;
  user?: User | null;
  onClose: () => void;
  onSubmit: (data: { name: string; email?: string; role: string }) => void;
}

const UserForm: React.FC<UserFormProps> = ({
  visible,
  user,
  onClose,
  onSubmit,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('ADMIN');
  const [nameError, setNameError] = useState<string | undefined>();
  const [emailError, setEmailError] = useState<string | undefined>();

  useEffect(() => {
    if (user) {
      setName(user.name);
      setEmail(user.email || '');
      setRole(user.role);
    } else {
      setName('');
      setEmail('');
      setRole('ADMIN');
    }
    setNameError(undefined);
    setEmailError(undefined);
  }, [user, visible]);

  const handleSubmit = () => {
    const validation = validateUserForm(name.trim(), email.trim() || undefined);
    if (!validation.isValid) {
      if (validation.error?.includes('Name')) {
        setNameError(validation.error);
      } else {
        setEmailError(validation.error);
      }
      return;
    }

    onSubmit({
      name: name.trim(),
      email: email.trim() || undefined,
      role,
    });
    onClose();
  };

  const handleNameChange = (text: string) => {
    setName(text);
    if (nameError) {
      setNameError(undefined);
    }
  };

  const handleEmailChange = (text: string) => {
    setEmail(text);
    if (emailError) {
      setEmailError(undefined);
    }
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <SafeAreaView
          style={{ flex: 1, justifyContent: 'flex-end' }}
          edges={['top']}
        >
          <KeyboardAvoidingView
            style={{ flex: 1, justifyContent: 'flex-end' }}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          >
            <View style={styles.modalContent}>
              <Text style={styles.title}>
                {user ? 'Edit User' : 'Add New User'}
              </Text>

              <ScrollView style={styles.form}>
                <View style={styles.field}>
                  <Text style={styles.label}>Name *</Text>
                  <TextInput
                    style={[styles.input, nameError && styles.inputError]}
                    value={name}
                    onChangeText={handleNameChange}
                    placeholder="Enter name"
                    maxLength={50}
                  />
                  {nameError && (
                    <Text style={styles.errorText}>{nameError}</Text>
                  )}
                </View>

                <View style={styles.field}>
                  <Text style={styles.label}>Email (Optional)</Text>
                  <TextInput
                    style={[styles.input, emailError && styles.inputError]}
                    value={email}
                    onChangeText={handleEmailChange}
                    placeholder="Enter email"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoCorrect={false}
                  />
                  {emailError && (
                    <Text style={styles.errorText}>{emailError}</Text>
                  )}
                </View>

                <View style={styles.field}>
                  <Text style={styles.label}>Role *</Text>
                  <View style={styles.roleContainer}>
                    <TouchableOpacity
                      style={[
                        styles.roleButton,
                        role === 'ADMIN' && styles.roleButtonActive,
                      ]}
                      onPress={() => setRole('ADMIN')}
                    >
                      <Text
                        style={[
                          styles.roleButtonText,
                          role === 'ADMIN' && styles.roleButtonTextActive,
                        ]}
                      >
                        Admin
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={[
                        styles.roleButton,
                        role === 'MANAGER' && styles.roleButtonActive,
                      ]}
                      onPress={() => setRole('MANAGER')}
                    >
                      <Text
                        style={[
                          styles.roleButtonText,
                          role === 'MANAGER' && styles.roleButtonTextActive,
                        ]}
                      >
                        Manager
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </ScrollView>

              <View style={styles.actions}>
                <TouchableOpacity
                  style={[styles.button, styles.cancelButton]}
                  onPress={onClose}
                >
                  <Text style={styles.cancelButtonText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.button, styles.submitButton]}
                  onPress={handleSubmit}
                >
                  <Text style={styles.submitButtonText}>
                    {user ? 'Update' : 'Add'}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </KeyboardAvoidingView>
        </SafeAreaView>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '90%',
    paddingTop: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  form: {
    paddingHorizontal: 24,
  },
  field: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 16,
    color: '#111827',
    backgroundColor: '#ffffff',
  },
  inputError: {
    borderColor: '#dc2626',
  },
  errorText: {
    color: '#dc2626',
    fontSize: 12,
    marginTop: 4,
  },
  roleContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  roleButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#d1d5db',
    backgroundColor: '#ffffff',
    alignItems: 'center',
  },
  roleButtonActive: {
    borderColor: '#6366f1',
    backgroundColor: '#eef2ff',
  },
  roleButtonText: {
    fontSize: 16,
    color: '#6b7280',
    fontWeight: '500',
  },
  roleButtonTextActive: {
    color: '#6366f1',
    fontWeight: '600',
  },
  actions: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    gap: 12,
  },
  button: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#f3f4f6',
  },
  cancelButtonText: {
    color: '#374151',
    fontSize: 16,
    fontWeight: '600',
  },
  submitButton: {
    backgroundColor: '#6366f1',
  },
  submitButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default UserForm;

