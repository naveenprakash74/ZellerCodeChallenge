import React, { useState, useEffect, useRef, useCallback } from 'react';
import { View, StyleSheet, TouchableOpacity, Text } from 'react-native';
import PagerView from 'react-native-pager-view';
import { SafeAreaView } from 'react-native-safe-area-context';
import { User } from '../database/database';
import { userService } from '../services/userService';
import FilterTabs, { FilterType } from '../components/FilterTabs';
import SearchBar from '../components/SearchBar';
import UserList from '../components/UserList';
import UserForm from '../components/UserForm';

const UsersScreen: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [activeFilter, setActiveFilter] = useState<FilterType>('ALL');
  const [searchText, setSearchText] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [formVisible, setFormVisible] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const pagerRef = useRef<PagerView>(null);

  const loadUsers = useCallback(async () => {
    try {
      const allUsers = await userService.getAllUsers();
      setUsers(allUsers);
    } catch (error) {
      console.error('Error loading users:', error);
    }
  }, []);

  useEffect(() => {
    // Initialize database and load users
    const init = async () => {
      try {
        await userService.syncUsers();
        await loadUsers();
      } catch (error) {
        console.error('Error initializing:', error);
        // Still try to load from local DB
        await loadUsers();
      }
    };
    init();
  }, [loadUsers]);

  const handleFilterChange = useCallback((filter: FilterType) => {
    setActiveFilter(filter);
    let pageIndex = 0;
    if (filter === 'ADMIN') {
      pageIndex = 1;
    } else if (filter === 'MANAGER') {
      pageIndex = 2;
    }
    pagerRef.current?.setPage(pageIndex);
  }, []);

  const handlePageChange = useCallback((event: any) => {
    const { position } = event.nativeEvent;
    let filter: FilterType = 'ALL';
    if (position === 1) {
      filter = 'ADMIN';
    } else if (position === 2) {
      filter = 'MANAGER';
    }
    setActiveFilter(filter);
  }, []);

  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      await userService.syncUsers();
      await loadUsers();
    } catch (error) {
      console.error('Error refreshing users:', error);
    } finally {
      setRefreshing(false);
    }
  }, [loadUsers]);

  const handleAddUser = useCallback(() => {
    setEditingUser(null);
    setFormVisible(true);
  }, []);

  const handleEditUser = useCallback((user: User) => {
    setEditingUser(user);
    setFormVisible(true);
  }, []);

  const handleDeleteUser = useCallback(
    async (userId: string) => {
      try {
        await userService.deleteUser(userId);
        await loadUsers();
      } catch (error) {
        console.error('Error deleting user:', error);
      }
    },
    [loadUsers],
  );

  const handleFormSubmit = useCallback(
    async (data: { name: string; email?: string; role: string }) => {
      try {
        if (editingUser) {
          await userService.updateUser(editingUser.id, data);
        } else {
          await userService.createUser(data);
        }
        setFormVisible(false);
        setEditingUser(null);
        await loadUsers();
      } catch (error) {
        console.error('Error saving user:', error);
      }
    },
    [editingUser, loadUsers],
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Users</Text>
        <TouchableOpacity style={styles.addButton} onPress={handleAddUser}>
          <Text style={styles.addButtonText}>+ Add</Text>
        </TouchableOpacity>
      </View>

      <FilterTabs
        activeFilter={activeFilter}
        onFilterChange={handleFilterChange}
      />

      <SearchBar value={searchText} onChangeText={setSearchText} />

      <PagerView
        ref={pagerRef}
        style={styles.pager}
        initialPage={0}
        onPageSelected={handlePageChange}
      >
        <View key="all" style={styles.page}>
          <UserList
            users={users}
            searchText={searchText}
            onRefresh={handleRefresh}
            refreshing={refreshing}
            onEdit={handleEditUser}
            onDelete={handleDeleteUser}
          />
        </View>
        <View key="admin" style={styles.page}>
          <UserList
            users={users}
            searchText={searchText}
            role="ADMIN"
            onRefresh={handleRefresh}
            refreshing={refreshing}
            onEdit={handleEditUser}
            onDelete={handleDeleteUser}
          />
        </View>
        <View key="manager" style={styles.page}>
          <UserList
            users={users}
            searchText={searchText}
            role="MANAGER"
            onRefresh={handleRefresh}
            refreshing={refreshing}
            onEdit={handleEditUser}
            onDelete={handleDeleteUser}
          />
        </View>
      </PagerView>

      <UserForm
        visible={formVisible}
        user={editingUser}
        onClose={() => {
          setFormVisible(false);
          setEditingUser(null);
        }}
        onSubmit={handleFormSubmit}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
  },
  addButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#6366f1',
    borderRadius: 8,
  },
  addButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  pager: {
    flex: 1,
  },
  page: {
    flex: 1,
  },
});

export default UsersScreen;
