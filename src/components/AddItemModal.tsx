import { useState } from "react";
import {Modal, View,Text, TextInput,Pressable, KeyboardAvoidingView, Platform} from "react-native";
//KeyboardAvoidingView allows the contents to go up so that the content is not hidden under the keyboard when it is open
type AddItemProps= {
    visible: boolean;  // if visible is true  the modal opens and closes when visible is false
    onclose:()=> void;
    onSubmit :(name: string, quantity: number) => void;

}

