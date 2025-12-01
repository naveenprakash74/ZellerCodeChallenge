import React, { useEffect, useState, useMemo } from 'react';
import {
  View,
  SectionList,
  RefreshControl,
  Text,
  StyleSheet,
  SectionListData,
} from 'react-native';
import { User } from '../database/database';
import UserItem from './UserItem';

interface UserListProps {
  users: User[];
  searchText: string;
  role?: string;
  onRefresh?: () => void;
  refreshing?: boolean;
  onEdit: (user: User) => void;
  onDelete: (userId: string) => void;
}

interface SectionData {
  title: string;
  data: User[];
}

const UserList: React.FC<UserListProps> = ({
  users,
  searchText,
  role,
  onRefresh,
  refreshing = false,
  onEdit,
  onDelete,
}) => {
  const sections = useMemo(() => {
    let filtered = users;

    // Filter by search text
    if (searchText.trim()) {
      const searchLower = searchText.toLowerCase().trim();
      filtered = filtered.filter((user) =>
        user.name.toLowerCase().includes(searchLower)
      );
    }

    // Filter by role (if not already filtered)
    if (role) {
      filtered = filtered.filter((user) => user.role === role);
    }

    // Group by first letter of name
    const grouped = filtered.reduce((acc, user) => {
      const firstLetter = user.name.charAt(0).toUpperCase();
      if (!acc[firstLetter]) {
        acc[firstLetter] = [];
      }
      acc[firstLetter].push(user);
      return acc;
    }, {} as Record<string, User[]>);

    // Convert to sections array and sort
    const sectionsArray: SectionData[] = Object.keys(grouped)
      .sort()
      .map((letter) => ({
        title: letter,
        data: grouped[letter].sort((a, b) =>
          a.name.localeCompare(b.name)
        ),
      }));

    return sectionsArray;
  }, [users, searchText, role]);

  if (sections.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>
          {searchText ? 'No users found' : 'No users available'}
        </Text>
      </View>
    );
  }

  return (
    <SectionList
      sections={sections}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <UserItem user={item} onEdit={onEdit} onDelete={onDelete} />
      )}
      renderSectionHeader={({ section }) => (
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionHeaderText}>{section.title}</Text>
        </View>
      )}
      refreshControl={
        onRefresh ? (
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        ) : undefined
      }
      contentContainerStyle={styles.listContent}
      stickySectionHeadersEnabled={false}
    />
  );
};

const styles = StyleSheet.create({
  listContent: {
    paddingVertical: 8,
  },
  sectionHeader: {
    backgroundColor: '#f9fafb',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  sectionHeaderText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6b7280',
    textTransform: 'uppercase',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 100,
  },
  emptyText: {
    fontSize: 16,
    color: '#6b7280',
  },
});

export default UserList;

