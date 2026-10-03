import React, {useState} from "react";
import { View, ScrollView, Text, Image, TextInput, TouchableOpacity, StyleSheet, } from "react-native";
import {LinearGradient} from 'expo-linear-gradient';
import { SafeAreaView } from "react-native-safe-area-context";
export default (props) => {
	const [textInput1, onChangeTextInput1] = useState('');
	return (
		<SafeAreaView style={styles.container}>
			<ScrollView  style={styles.scrollView}>
				<View >
					<View style={styles.row}>
						<Text style={styles.text}>
							{"9:41"}
						</Text>
						<Image
							source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/t5fyf528_expires_30_days.png"}} 
							resizeMode = {"stretch"}
							style={styles.image}
						/>
					</View>
					<View style={styles.column}>
						<View style={styles.row2}>
							<View style={styles.row3}>
								<Image
									source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/5cbxzn9e_expires_30_days.png"}} 
									resizeMode = {"stretch"}
									style={styles.image2}
								/>
								<Text style={styles.text2}>
									{"Initao, Misamis Oriental"}
								</Text>
							</View>
							<Image
								source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/x0y3kh35_expires_30_days.png"}} 
								resizeMode = {"stretch"}
								style={styles.image3}
							/>
						</View>
						<View style={styles.column2}>
							<Text style={styles.text3}>
								{"Monitoring"}
							</Text>
							<Text style={styles.text4}>
								{"Live UAV feed & farm diagnostics"}
							</Text>
						</View>
					</View>
					<View style={styles.column3}>
						<View style={styles.row4}>
							<View style={styles.row3}>
								<Image
									source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/57fps1rr_expires_30_days.png"}} 
									resizeMode = {"stretch"}
									style={styles.image4}
								/>
								<Text style={styles.text2}>
									{"UAV-04 SWEEP"}
								</Text>
							</View>
							<View style={styles.view}>
								<Text style={styles.text5}>
									{"LIVE"}
								</Text>
							</View>
						</View>
						<Image
							source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/o0ejx3q5_expires_30_days.png"}} 
							resizeMode = {"stretch"}
							style={styles.image5}
						/>
						<View style={styles.row5}>
							<Text style={styles.text4}>
								{"Speed: 12km/h • Pathogen Load Map"}
							</Text>
							<Text style={styles.text6}>
								{"UAV: Active"}
							</Text>
						</View>
					</View>
					<View style={styles.column4}>
						<View style={styles.column5}>
							<Text style={styles.text7}>
								{"Target Farm Overview"}
							</Text>
							<Text style={styles.text4}>
								{"Cacao farm located in Initao, Misamis Oriental, Philippines"}
							</Text>
						</View>
						<View style={styles.column6}>
							<View style={styles.row6}>
								<View >
									<Text style={styles.text8}>
										{"Initao Cacao Farm"}
									</Text>
									<Text style={styles.text9}>
										{"Initao, Misamis Oriental"}
									</Text>
								</View>
								<View style={styles.view2}>
									<Text style={styles.text10}>
										{"Active Target"}
									</Text>
								</View>
							</View>
							<View style={styles.row7}>
								<Image
									source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/vouyviml_expires_30_days.png"}} 
									resizeMode = {"stretch"}
									style={styles.image6}
								/>
								<Text style={styles.text11}>
									{"Waypoint 3 monitoring • Initao, Misamis Oriental, Philippines"}
								</Text>
							</View>
						</View>
						<View style={styles.row8}>
							<View style={styles.column7}>
								<Text style={styles.text12}>
									{"Acreage"}
								</Text>
								<Text style={styles.text13}>
									{"12.4 ha"}
								</Text>
							</View>
							<View style={styles.column8}>
								<Text style={styles.text14}>
									{"Defective Pods"}
								</Text>
								<Text style={styles.text15}>
									{"18%"}
								</Text>
							</View>
						</View>
						<View style={styles.column9}>
							<View style={styles.row9}>
								<Text style={styles.text16}>
									{"Owner"}
								</Text>
								<Text style={styles.text2}>
									{"Juan Dela Cruz"}
								</Text>
							</View>
							<View style={styles.row9}>
								<Text style={styles.text16}>
									{"Current Risk"}
								</Text>
								<Text style={styles.text17}>
									{"Low Risk"}
								</Text>
							</View>
							<View style={styles.row9}>
								<Text style={styles.text16}>
									{"Last UAV Scan"}
								</Text>
								<Text style={styles.text2}>
									{"Today, 10:14"}
								</Text>
							</View>
							<View style={styles.row9}>
								<Text style={styles.text16}>
									{"Waypoint"}
								</Text>
								<Text style={styles.text2}>
									{"Waypoint 3"}
								</Text>
							</View>
						</View>
						<View style={styles.column5}>
							<View style={styles.row10}>
								<Text style={styles.text18}>
									{"Defective Pods"}
								</Text>
								<Text style={styles.text19}>
									{"18%"}
								</Text>
							</View>
							<View style={styles.view3}>
								<View style={styles.box}>
								</View>
							</View>
						</View>
						<TextInput
							placeholder={"Stable readings across the current monitoring sweep."}
							value={textInput1}
							onChangeText={onChangeTextInput1}
							style={styles.input}
						/>
					</View>
					<View style={styles.column10}>
						<Text style={styles.text20}>
							{"Log Ground Truth Notes"}
						</Text>
						<View style={styles.column11}>
							<View style={styles.column12}>
								<Text style={styles.text21}>
									{"Diagnosis"}
								</Text>
								<View style={styles.row11}>
									<Text style={styles.text22}>
										{"Defective"}
									</Text>
									<Image
										source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/r4rnba0g_expires_30_days.png"}} 
										resizeMode = {"stretch"}
										style={styles.image7}
									/>
								</View>
							</View>
							<View style={styles.column12}>
								<Text style={styles.text21}>
									{"Field Notes"}
								</Text>
								<View style={styles.view4}>
									<Text style={styles.text22}>
										{"Visible black spots expanding rapidly on pods in row 12."}
									</Text>
								</View>
							</View>
							<TouchableOpacity style={styles.button} onPress={()=>alert('Pressed!')}>
								<LinearGradient 
									start={{x:0, y:0}}
									end={{x:0, y:1}}
									colors={["#315846", "#4F8275"]}
									style={styles.button}>
									<Text style={styles.text23}>
										{"Submit Feedback"}
									</Text>
								</LinearGradient>
							</TouchableOpacity>
						</View>
					</View>
					<View style={styles.row12}>
						<View style={styles.column13}>
							<Image
								source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/e8ocq591_expires_30_days.png"}} 
								resizeMode = {"stretch"}
								style={styles.image8}
							/>
							<Text style={styles.text24}>
								{"Dashboard"}
							</Text>
						</View>
						<View style={styles.column13}>
							<Image
								source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/w8f50i1k_expires_30_days.png"}} 
								resizeMode = {"stretch"}
								style={styles.image8}
							/>
							<Text style={styles.text25}>
								{"Monitor"}
							</Text>
						</View>
						<View style={styles.column13}>
							<Image
								source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/vj5t8kad_expires_30_days.png"}} 
								resizeMode = {"stretch"}
								style={styles.image8}
							/>
							<Text style={styles.text24}>
								{"Farm"}
							</Text>
						</View>
						<View style={styles.column14}>
							<Image
								source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/05n3yws1_expires_30_days.png"}} 
								resizeMode = {"stretch"}
								style={styles.image8}
							/>
							<Text style={styles.text24}>
								{"Settings"}
							</Text>
						</View>
					</View>
				</View>
				<View style={styles.box2}>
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
		width: 63,
		height: 8,
		backgroundColor: "#B46A3C",
		borderRadius: 999,
	},
	box2: {
		width: 166,
		height: 21,
	},
	button: {
		alignItems: "center",
		borderRadius: 16,
		paddingVertical: 12,
	},
	column: {
		paddingTop: 12,
		paddingRight: 20,
	},
	column2: {
		alignSelf: "flex-start",
		marginLeft: 20,
	},
	column3: {
		backgroundColor: "#FFFDF8",
		borderColor: "#DCE5DD",
		borderRadius: 20,
		borderWidth: 1,
		padding: 14,
		marginTop: 16,
		marginHorizontal: 20,
		shadowColor: "#2C1F150D",
		shadowOpacity: 0.1,
		shadowOffset: {
		    width: 0,
		    height: 2
		},
		shadowRadius: 8,
		elevation: 8,
	},
	column4: {
		padding: 20,
	},
	column5: {
		marginBottom: 16,
	},
	column6: {
		backgroundColor: "#FFFDF8",
		borderColor: "#DCE5DD",
		borderRadius: 16,
		borderWidth: 1,
		padding: 14,
		marginBottom: 16,
	},
	column7: {
		flex: 1,
		backgroundColor: "#FFFDF8",
		borderColor: "#DCE5DD",
		borderRadius: 12,
		borderWidth: 1,
		paddingVertical: 14,
		paddingLeft: 14,
		marginRight: 12,
	},
	column8: {
		flex: 1,
		backgroundColor: "#FFFDF8",
		borderColor: "#DCE5DD",
		borderRadius: 12,
		borderWidth: 1,
		paddingVertical: 14,
	},
	column9: {
		backgroundColor: "#FFFDF8",
		borderColor: "#DCE5DD",
		borderRadius: 16,
		borderWidth: 1,
		marginBottom: 16,
	},
	column10: {
		paddingVertical: 20,
		paddingRight: 20,
	},
	column11: {
		backgroundColor: "#FFFDF8",
		borderColor: "#DCE5DD",
		borderRadius: 20,
		borderWidth: 1,
		padding: 16,
		marginLeft: 20,
	},
	column12: {
		marginBottom: 12,
	},
	column13: {
		flex: 1,
		alignItems: "center",
		marginRight: 22,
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
		width: 8,
		height: 8,
		marginRight: 6,
	},
	image5: {
		borderRadius: 16,
		height: 200,
		marginBottom: 12,
	},
	image6: {
		width: 14,
		height: 14,
		marginRight: 6,
	},
	image7: {
		borderRadius: 16,
		width: 14,
		height: 14,
	},
	image8: {
		width: 20,
		height: 20,
		marginBottom: 4,
	},
	input: {
		color: "#4A7C59",
		fontSize: 12,
		backgroundColor: "#F1F8E9",
		borderRadius: 10,
		paddingVertical: 10,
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
		alignItems: "center",
		marginBottom: 12,
	},
	row5: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		paddingVertical: 4,
	},
	row6: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		marginBottom: 10,
	},
	row7: {
		flexDirection: "row",
	},
	row8: {
		flexDirection: "row",
		alignItems: "center",
		marginBottom: 16,
	},
	row9: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		paddingVertical: 12,
		paddingHorizontal: 14,
	},
	row10: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		marginBottom: 8,
	},
	row11: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		backgroundColor: "#F4F6F1",
		borderColor: "#DCE5DD",
		borderRadius: 16,
		borderWidth: 1,
		paddingVertical: 10,
		paddingHorizontal: 14,
	},
	row12: {
		flexDirection: "row",
		alignItems: "center",
		backgroundColor: "#315846",
		borderRadius: 32,
		paddingVertical: 7,
		paddingHorizontal: 13,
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
		marginRight: 40,
	},
	text4: {
		color: "#617169",
		fontSize: 12,
	},
	text5: {
		color: "#B46A3C",
		fontSize: 10,
		fontWeight: "bold",
	},
	text6: {
		color: "#315846",
		fontSize: 12,
		fontWeight: "bold",
	},
	text7: {
		color: "#173D2C",
		fontSize: 18,
		fontWeight: "bold",
		marginBottom: 4,
	},
	text8: {
		color: "#173D2C",
		fontSize: 16,
		fontWeight: "bold",
		marginBottom: 2,
	},
	text9: {
		color: "#617169",
		fontSize: 12,
		marginRight: 12,
	},
	text10: {
		color: "#5F806B",
		fontSize: 11,
		fontWeight: "bold",
	},
	text11: {
		color: "#617169",
		fontSize: 12,
		flex: 1,
	},
	text12: {
		color: "#617169",
		fontSize: 11,
		marginBottom: 4,
	},
	text13: {
		color: "#173D2C",
		fontSize: 20,
		fontWeight: "bold",
	},
	text14: {
		color: "#617169",
		fontSize: 11,
		marginBottom: 4,
		marginLeft: 14,
	},
	text15: {
		color: "#173D2C",
		fontSize: 20,
		fontWeight: "bold",
		marginLeft: 14,
	},
	text16: {
		color: "#617169",
		fontSize: 13,
	},
	text17: {
		color: "#5F806B",
		fontSize: 13,
		fontWeight: "bold",
	},
	text18: {
		color: "#173D2C",
		fontSize: 12,
		fontWeight: "bold",
	},
	text19: {
		color: "#B46A3C",
		fontSize: 12,
		fontWeight: "bold",
	},
	text20: {
		color: "#173D2C",
		fontSize: 18,
		fontWeight: "bold",
		marginBottom: 12,
		marginLeft: 20,
	},
	text21: {
		color: "#617169",
		fontSize: 11,
		fontWeight: "bold",
		marginBottom: 6,
	},
	text22: {
		color: "#173D2C",
		fontSize: 13,
	},
	text23: {
		color: "#FFFFFF",
		fontSize: 13,
		fontWeight: "bold",
	},
	text24: {
		color: "#D5E0D7",
		fontSize: 11,
		fontWeight: "bold",
	},
	text25: {
		color: "#FFFDF8",
		fontSize: 11,
		fontWeight: "bold",
	},
	view: {
		backgroundColor: "#F3F6F2",
		borderRadius: 999,
		paddingVertical: 4,
		paddingHorizontal: 8,
	},
	view2: {
		backgroundColor: "#F1F8E9",
		borderRadius: 999,
		paddingVertical: 3,
		paddingHorizontal: 10,
	},
	view3: {
		backgroundColor: "#DCE5DD",
		borderRadius: 999,
	},
	view4: {
		backgroundColor: "#F4F6F1",
		borderColor: "#DCE5DD",
		borderRadius: 16,
		borderWidth: 1,
		padding: 14,
	},
});