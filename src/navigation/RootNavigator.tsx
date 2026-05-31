import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import LoginScreen from "../screens/LoginScreen";
import MainTabs from "./MainTabs";
import PostDetailsScreen from "../screens/PostDetailsScreen";
import {useStore} from "../store/useStore";

const Stack = createNativeStackNavigator();

export default function RootNavigator(props: any) {
    const user = useStore(state => state.user);

    return (
        <NavigationContainer>
            <Stack.Navigator screenOptions={{ headerShown: false }}>
                {!user ? (
                    <Stack.Screen name="Login" component={LoginScreen} />
                ) : (
                    <>
                        <Stack.Screen name="Main">
                            {() => <MainTabs {...props} />}
                        </Stack.Screen>

                        <Stack.Screen name="PostDetails" component={PostDetailsScreen} />
                    </>
                )}
            </Stack.Navigator>
        </NavigationContainer>
    );
}