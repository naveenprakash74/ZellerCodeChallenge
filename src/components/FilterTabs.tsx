import React from 'react';
import { StyleSheet, ViewStyle } from 'react-native';
import ReactNativeSegmentedControlTab from 'react-native-segmented-control-tab';

export type FilterType = 'ALL' | 'ADMIN' | 'MANAGER';

interface FilterTabsProps {
  activeFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
}

interface TopTabsProps {
  tabs: string[];
  selectedIndex: number;
  onTabPress: (index: number) => void;
  isLoading?: boolean;
  activeTabStyle?: ViewStyle;
  showRoundTag?: boolean;
}

const TopTabs = ({
  tabs,
  onTabPress,
  selectedIndex,
  activeTabStyle,
}: TopTabsProps) => {
  return (
    <ReactNativeSegmentedControlTab
      values={tabs}
      selectedIndex={selectedIndex}
      onTabPress={onTabPress}
      tabsContainerStyle={styles.tabsContainerStyle}
      tabStyle={styles.tabStyle}
      tabTextStyle={styles.tabTextStyle}
      activeTabStyle={[styles.activeTabStyle, activeTabStyle]}
      activeTabTextStyle={styles.activeTabTextStyle}
      firstTabStyle={styles.firstTabStyle}
      lastTabStyle={styles.lastTabStyle}
    />
  );
};

const FilterTabs: React.FC<FilterTabsProps> = ({
  activeFilter,
  onFilterChange,
}) => {
  const tabs: { label: string; value: FilterType }[] = [
    { label: 'All', value: 'ALL' },
    { label: 'Admin', value: 'ADMIN' },
    { label: 'Manager', value: 'MANAGER' },
  ];

  console.log('@@@@activeFilter', activeFilter);
  return (
    <TopTabs
      tabs={tabs.map(tab => tab.label)}
      selectedIndex={tabs.findIndex(tab => tab.value === activeFilter)}
      onTabPress={index => {
        onFilterChange(tabs[index].value);
      }}
    />
  );
};

const styles = StyleSheet.create({
  tabsContainerStyle: {
    backgroundColor: '#217C96',
    padding: 2,
    borderRadius: 50,
    marginHorizontal: 10,
  },
  tabStyle: {
    //custom styles
    backgroundColor: '#217C96',
    borderWidth: 0,
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  firstTabStyle: {
    borderRadius: 50,
    borderTopLeftRadius: 50,
    borderBottomLeftRadius: 50,
  },
  lastTabStyle: {
    borderTopRightRadius: 50,
    borderBottomRightRadius: 50,
  },
  activeTabStyle: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 50,
  },
  tabTextStyle: { color: '#FFFFFF', fontSize: 14 },
  activeTabTextStyle: { color: '#00060A' },
});

export default FilterTabs;
