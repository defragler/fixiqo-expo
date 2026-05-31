import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import RepairsScreen from "../screens/RepairsScreen";
import AddRepairScreen from "../screens/AddRepairScreen";
import SettingsScreen from "../screens/SettingsScreen";
import PostsScreen from "../screens/PostsScreen";

const Tab = createBottomTabNavigator();

export default function MainTabs({ repairs, addRepair, deleteRepair, openRepairModal }: any) {
    return (
        <Tab.Navigator>
            <Tab.Screen name="Repairs" component={RepairsScreen} />

            <Tab.Screen name="Posts" component={PostsScreen} />

            <Tab.Screen name="Add">
                {() => <AddRepairScreen onAdd={addRepair} />}
            </Tab.Screen>

            <Tab.Screen name="Settings" component={SettingsScreen}/>
        </Tab.Navigator>
    );
}