import { useState } from "react";
import { Modal, View, Text, TextInput, Pressable, KeyboardAvoidingView, Platform } from "react-native";
//KeyboardAvoidingView allows the contents to go up so that the content is not hidden under the keyboard when it is open
type AddItemProps = {
    visible: boolean;  // if visible is true  the modal opens and closes when visible is false
    onClose: () => void;
    onSubmit: (name: string, quantity: number) => void;

}

export default function AddItemModal({ visible, onClose, onSubmit }: AddItemProps) {
    const [name, setName] = useState('');
    const [quantity, setQuantity] = useState('1');



    //Clears the information in the field so that the next time we open a modal we dont find information we entered previously
    const resetForm = () => {
        setName('');
        setQuantity('1');
    }

    //Closes the modal and resets the form  
    const handleClose = () => {
        resetForm();
        onClose();
    }


    const handleSubmit = () => {
        const validItemName = name.trim(); // checks if the name is empty or not, if it is empty it will not submit the form
        if (!validItemName) return;
        const qty = parseInt(quantity, 10); //parseInt converts the string to a number, if it is not a number it will return NaN
        onSubmit(validItemName, Number.isNaN(qty) || qty < 1 ? 1 : qty);
        resetForm();
        onClose();
    };

    return (

        <Modal
            visible={visible}
            onRequestClose={handleClose}
        >

            <KeyboardAvoidingView

                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            >
                <Pressable onPress={handleClose} />

                <View >
                    <Text >Add Item</Text>

                    <Text >Name</Text>
                    <TextInput

                        placeholder="e.g. Milk"
                        placeholderTextColor="#888"
                        value={name}
                        onChangeText={setName}
                        autoFocus
                        returnKeyType="next"
                    />

                    <Text >Quantity</Text>
                    <TextInput

                        placeholder="1"
                        placeholderTextColor="#888"
                        value={quantity}
                        onChangeText={setQuantity}
                        keyboardType="number-pad"
                        onSubmitEditing={handleSubmit}
                    />

                    <View >
                        <Pressable

                            onPress={handleClose}
                        >
                            <Text >Cancel</Text>
                        </Pressable>

                        <Pressable

                            onPress={handleSubmit}
                            disabled={!name.trim()}
                        >
                            <Text >Add</Text>
                        </Pressable>
                    </View>
                </View>




            </KeyboardAvoidingView>




        </Modal>
    )
}