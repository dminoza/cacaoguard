import React, {useState} from "react";
import { View, ScrollView, Text, Image, TextInput, TouchableOpacity, StyleSheet, } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
export default (props) => {
	const [textInput1, onChangeTextInput1] = useState('');
	const [textInput2, onChangeTextInput2] = useState('');
	const [textInput3, onChangeTextInput3] = useState('');
	return (
		<SafeAreaView style={styles.container}>
			<ScrollView  style={styles.scrollView}>
				<View style={styles.column}>
					<View style={styles.row}>
						<Text style={styles.text}>
							{"9:41"}
						</Text>
						<Image
							source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/is2399i6_expires_30_days.png"}} 
							resizeMode = {"stretch"}
							style={styles.image}
						/>
					</View>
					<View style={styles.column2}>
						<View style={styles.row2}>
							<View style={styles.row3}>
								<Image
									source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/vn31iqui_expires_30_days.png"}} 
									resizeMode = {"stretch"}
									style={styles.image2}
								/>
								<Text style={styles.text2}>
									{"Initao, Misamis Oriental"}
								</Text>
							</View>
							<Image
								source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/fhr9qyzk_expires_30_days.png"}} 
								resizeMode = {"stretch"}
								style={styles.image3}
							/>
						</View>
						<View style={styles.column3}>
							<Text style={styles.text3}>
								{"Farm"}
							</Text>
							<Text style={styles.text4}>
								{"1 target cacao diagnostic property"}
							</Text>
						</View>
					</View>
					<View style={styles.column4}>
						<View style={styles.row4}>
							<View style={styles.column5}>
								<Text style={styles.text5}>
									{"Initao Cacao Farm"}
								</Text>
								<Text style={styles.text4}>
									{"Owner: Juan Dela Cruz"}
								</Text>
							</View>
							<View style={styles.view}>
								<Text style={styles.text6}>
									{"Low Risk"}
								</Text>
							</View>
						</View>
						<View style={styles.row5}>
							<Image
								source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/2pkqo6ml_expires_30_days.png"}} 
								resizeMode = {"stretch"}
								style={styles.image4}
							/>
							<Text style={styles.text4}>
								{"12.4 ha monitored area"}
							</Text>
						</View>
						<View >
							<View style={styles.row6}>
								<Text style={styles.text7}>
									{"Crop Health Score"}
								</Text>
								<Text style={styles.text6}>
									{"82%"}
								</Text>
							</View>
							<View style={styles.view2}>
								<View style={styles.box}>
								</View>
							</View>
						</View>
					</View>
					<View style={styles.column6}>
						<View style={styles.box2}>
						</View>
						<View style={styles.column7}>
							<View style={styles.row7}>
								<Image
									source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/p51b6q69_expires_30_days.png"}} 
									resizeMode = {"stretch"}
									style={styles.image5}
								/>
								<Text style={styles.text8}>
									{"Target Farm Details"}
								</Text>
							</View>
							<Text style={styles.text9}>
								{"Add farm waypoints to Misamis Oriental's integrated grid"}
							</Text>
						</View>
						<View style={styles.column8}>
							<View style={styles.column9}>
								<Text style={styles.text10}>
									{"Farm Name"}
								</Text>
								<TextInput
									placeholder={"Initao Cacao Farm"}
									value={textInput1}
									onChangeText={onChangeTextInput1}
									style={styles.input}
								/>
							</View>
							<View style={styles.column9}>
								<Text style={styles.text10}>
									{"Owner Name"}
								</Text>
								<TextInput
									placeholder={"Juan Dela Cruz"}
									value={textInput2}
									onChangeText={onChangeTextInput2}
									style={styles.input}
								/>
							</View>
							<View style={styles.row8}>
								<View style={styles.column10}>
									<Text style={styles.text10}>
										{"Location (Pre-filled)"}
									</Text>
									<View style={styles.row9}>
										<Text style={styles.text11}>
											{"Initao"}
										</Text>
										<Image
											source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/5s35ew0r_expires_30_days.png"}} 
											resizeMode = {"stretch"}
											style={styles.image6}
										/>
									</View>
								</View>
								<View style={styles.column11}>
									<Text style={styles.text10}>
										{"Area Size (ha)"}
									</Text>
									<TextInput
										placeholder={"12.4"}
										value={textInput3}
										onChangeText={onChangeTextInput3}
										style={styles.input}
									/>
								</View>
							</View>
							<TouchableOpacity style={styles.button} onPress={()=>alert('Pressed!')}>
								<View style={styles.row3}>
									<Image
										source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/t4bqocoy_expires_30_days.png"}} 
										resizeMode = {"stretch"}
										style={styles.image7}
									/>
									<Text style={styles.text12}>
										{"View Farm"}
									</Text>
								</View>
							</TouchableOpacity>
						</View>
					</View>
				</View>
				<View style={styles.row10}>
					<View style={styles.column12}>
						<Image
							source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/nt8sk5sh_expires_30_days.png"}} 
							resizeMode = {"stretch"}
							style={styles.image8}
						/>
						<Text style={styles.text13}>
							{"Dashboard"}
						</Text>
					</View>
					<View style={styles.column12}>
						<Image
							source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/o3sb23sb_expires_30_days.png"}} 
							resizeMode = {"stretch"}
							style={styles.image8}
						/>
						<Text style={styles.text13}>
							{"Monitor"}
						</Text>
					</View>
					<View style={styles.column13}>
						<Image
							source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/t4iic6jq_expires_30_days.png"}} 
							resizeMode = {"stretch"}
							style={styles.image8}
						/>
						<Text style={styles.text14}>
							{"Farm"}
						</Text>
					</View>
					<View style={styles.column14}>
						<Image
							source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/d55kkhb3_expires_30_days.png"}} 
							resizeMode = {"stretch"}
							style={styles.image8}
						/>
						<Text style={styles.text13}>
							{"Settings"}
						</Text>
					</View>
				</View>
			</ScrollView>
		</SafeAreaView>
	)
}
const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: "#FFFFFF",
	},
	box: {
		width: 254,
		height: 6,
		backgroundColor: "#5F806B",
	},
	box2: {
		width: 40,
		height: 4,
		backgroundColor: "#FFFFFF40",
		borderRadius: 2,
		marginBottom: 16,
		marginLeft: 20,
	},
	button: {
		alignItems: "center",
		backgroundColor: "#72B84A",
		borderRadius: 16,
		paddingVertical: 12,
	},
	column: {
		marginBottom: 10,
	},
	column2: {
		paddingTop: 12,
		paddingRight: 20,
	},
	column3: {
		alignSelf: "flex-start",
		marginLeft: 20,
	},
	column4: {
		backgroundColor: "#FFFDF8",
		borderColor: "#DCE5DD",
		borderRadius: 20,
		borderWidth: 1,
		padding: 16,
		margin: 20,
		shadowColor: "#2C1F150D",
		shadowOpacity: 0.1,
		shadowOffset: {
		    width: 0,
		    height: 2
		},
		shadowRadius: 8,
		elevation: 8,
	},
	column5: {
		alignItems: "center",
	},
	column6: {
		backgroundColor: "#315846",
		borderTopLeftRadius: 24,
		borderTopRightRadius: 24,
		paddingTop: 20,
		paddingRight: 20,
	},
	column7: {
		paddingBottom: 18,
		marginBottom: 16,
		marginLeft: 20,
	},
	column8: {
		paddingBottom: 26,
		marginLeft: 20,
	},
	column9: {
		marginBottom: 36,
	},
	column10: {
		flex: 1,
		marginRight: 12,
	},
	column11: {
		flex: 1,
	},
	column12: {
		flex: 1,
		alignItems: "center",
		marginRight: 23,
	},
	column13: {
		flex: 1,
		alignItems: "center",
		marginRight: 24,
	},
	column14: {
		flex: 1,
		alignItems: "center",
	},
	image: {
		width: 71,
		height: 17,
	},
	image2: {
		width: 16,
		height: 16,
		marginRight: 6,
	},
	image3: {
		borderRadius: 18,
		width: 36,
		height: 36,
	},
	image4: {
		width: 14,
		height: 14,
		marginRight: 6,
	},
	image5: {
		width: 18,
		height: 18,
		marginRight: 8,
	},
	image6: {
		borderRadius: 16,
		width: 12,
		height: 12,
	},
	image7: {
		width: 16,
		height: 16,
		marginRight: 8,
	},
	image8: {
		width: 20,
		height: 20,
		marginBottom: 4,
	},
	input: {
		color: "#FFFFFF",
		fontSize: 13,
		backgroundColor: "#FFFFFF1A",
		borderColor: "#FFFFFF33",
		borderRadius: 16,
		borderWidth: 1,
		paddingVertical: 8,
		paddingHorizontal: 12,
	},
	row: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		paddingVertical: 13,
		paddingHorizontal: 24,
	},
	row2: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		marginBottom: 12,
		marginLeft: 20,
	},
	row3: {
		flexDirection: "row",
		alignItems: "center",
	},
	row4: {
		flexDirection: "row",
		justifyContent: "space-between",
		marginBottom: 12,
	},
	row5: {
		flexDirection: "row",
		alignItems: "center",
		marginBottom: 12,
	},
	row6: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		marginBottom: 4,
	},
	row7: {
		alignSelf: "flex-start",
		flexDirection: "row",
		alignItems: "center",
		marginBottom: 4,
	},
	row8: {
		flexDirection: "row",
		alignItems: "center",
		marginBottom: 36,
	},
	row9: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		backgroundColor: "#FFFFFF0D",
		borderColor: "#FFFFFF1F",
		borderRadius: 16,
		borderWidth: 1,
		paddingVertical: 8,
		paddingHorizontal: 12,
	},
	row10: {
		flexDirection: "row",
		alignItems: "center",
		backgroundColor: "#315846",
		borderRadius: 32,
		paddingVertical: 9,
		paddingHorizontal: 16,
		marginBottom: 8,
		shadowColor: "#00000024",
		shadowOpacity: 0.1,
		shadowOffset: {
		    width: 0,
		    height: 10
		},
		shadowRadius: 24,
		elevation: 24,
	},
	scrollView: {
		flex: 1,
		backgroundColor: "#F4F6F1",
		borderRadius: 44,
	},
	text: {
		color: "#173D2C",
		fontSize: 14,
		fontWeight: "bold",
	},
	text2: {
		color: "#173D2C",
		fontSize: 13,
		fontWeight: "bold",
	},
	text3: {
		color: "#173D2C",
		fontSize: 28,
		fontWeight: "bold",
		marginBottom: 2,
		marginRight: 128,
	},
	text4: {
		color: "#617169",
		fontSize: 12,
	},
	text5: {
		color: "#173D2C",
		fontSize: 15,
		fontWeight: "bold",
		marginBottom: 2,
	},
	text6: {
		color: "#5F806B",
		fontSize: 11,
		fontWeight: "bold",
	},
	text7: {
		color: "#617169",
		fontSize: 11,
	},
	text8: {
		color: "#FFFFFF",
		fontSize: 18,
		fontWeight: "bold",
	},
	text9: {
		color: "#D5E0D7",
		fontSize: 12,
	},
	text10: {
		color: "#D5E0D7",
		fontSize: 11,
		fontWeight: "bold",
		marginBottom: 4,
	},
	text11: {
		color: "#D5E0D7",
		fontSize: 13,
	},
	text12: {
		color: "#163322",
		fontSize: 13,
		fontWeight: "bold",
	},
	text13: {
		color: "#D5E0D7",
		fontSize: 11,
		fontWeight: "bold",
	},
	text14: {
		color: "#FFFDF8",
		fontSize: 11,
		fontWeight: "bold",
	},
	view: {
		backgroundColor: "#F1F8E9",
		borderRadius: 999,
		paddingVertical: 4,
		paddingHorizontal: 8,
	},
	view2: {
		backgroundColor: "#F4F6F1",
		borderRadius: 3,
	},
});