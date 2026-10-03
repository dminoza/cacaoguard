import React, {useState} from "react";
import { View, ScrollView, Text, Image, TouchableOpacity, TextInput, StyleSheet, } from "react-native";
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
							source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/fnqo2jpx_expires_30_days.png"}} 
							resizeMode = {"stretch"}
							style={styles.image}
						/>
					</View>
					<View style={styles.row2}>
						<View >
							<Text style={styles.text2}>
								{"Settings"}
							</Text>
							<Text style={styles.text3}>
								{"UAV diagnostics parameters"}
							</Text>
						</View>
						<TouchableOpacity style={styles.buttonRow} onPress={()=>alert('Pressed!')}>
							<LinearGradient 
								start={{x:0, y:0}}
								end={{x:0, y:1}}
								colors={["#173D2C", "#2D7B74"]}
								style={styles.buttonRow}>
								<Image
									source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/w811bp6h_expires_30_days.png"}} 
									resizeMode = {"stretch"}
									style={styles.image2}
								/>
								<Text style={styles.text4}>
									{"Save All"}
								</Text>
							</LinearGradient>
						</TouchableOpacity>
					</View>
					<View style={styles.column}>
						<View style={styles.column2}>
							<View style={styles.column3}>
								<Text style={styles.text5}>
									{"Disease Thresholds"}
								</Text>
								<Text style={styles.text3}>
									{"Control parameters for warning signals"}
								</Text>
							</View>
							<View style={styles.column3}>
								<View style={styles.row3}>
									<Text style={styles.text6}>
										{"Affected Area Limit"}
									</Text>
									<Text style={styles.text7}>
										{"30%"}
									</Text>
								</View>
								<Image
									source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/auvis0yf_expires_30_days.png"}} 
									resizeMode = {"stretch"}
									style={styles.image3}
								/>
							</View>
							<View >
								<View style={styles.row3}>
									<Text style={styles.text6}>
										{"AI Confidence Level"}
									</Text>
									<Text style={styles.text7}>
										{"75%"}
									</Text>
								</View>
								<Image
									source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/riwf9r5j_expires_30_days.png"}} 
									resizeMode = {"stretch"}
									style={styles.image3}
								/>
							</View>
						</View>
						<View style={styles.column4}>
							<Text style={styles.text8}>
								{"UAV Scan Settings"}
							</Text>
							<View style={styles.row4}>
								<View style={styles.column5}>
									<Text style={styles.text9}>
										{"Auto-Scan Routine"}
									</Text>
									<Text style={styles.text10}>
										{"Triggers scans automatically at set intervals"}
									</Text>
								</View>
								<Image
									source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/kymwsuj2_expires_30_days.png"}} 
									resizeMode = {"stretch"}
									style={styles.image4}
								/>
							</View>
							<View style={styles.column6}>
								<Text style={styles.text11}>
									{"Default Interval"}
								</Text>
								<TextInput
									placeholder={"30 minutes"}
									value={textInput1}
									onChangeText={onChangeTextInput1}
									style={styles.input}
								/>
							</View>
						</View>
						<View style={styles.column7}>
							<Text style={styles.text8}>
								{"Alert Configuration"}
							</Text>
							<View style={styles.column8}>
								<Text style={styles.text11}>
									{"Sensitivity Level"}
								</Text>
								<View style={styles.row5}>
									<Text style={styles.text12}>
										{"Medium (Standard)"}
									</Text>
									<Image
										source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/hdfx1qom_expires_30_days.png"}} 
										resizeMode = {"stretch"}
										style={styles.image5}
									/>
								</View>
							</View>
							<View style={styles.column6}>
								<View style={styles.row6}>
									<Text style={styles.text6}>
										{"Email Notifications"}
									</Text>
									<Image
										source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/n8nwc6z6_expires_30_days.png"}} 
										resizeMode = {"stretch"}
										style={styles.image4}
									/>
								</View>
								<View style={styles.row6}>
									<Text style={styles.text6}>
										{"Push Notifications"}
									</Text>
									<Image
										source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/4i405mp9_expires_30_days.png"}} 
										resizeMode = {"stretch"}
										style={styles.image4}
									/>
								</View>
								<View style={styles.row7}>
									<Text style={styles.text6}>
										{"Critical Alerts Only"}
									</Text>
									<Image
										source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/74onrhca_expires_30_days.png"}} 
										resizeMode = {"stretch"}
										style={styles.image4}
									/>
								</View>
							</View>
						</View>
					</View>
				</View>
				<View style={styles.column9}>
					<View style={styles.row8}>
						<View style={styles.column10}>
							<Image
								source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/k76cq5o5_expires_30_days.png"}} 
								resizeMode = {"stretch"}
								style={styles.image6}
							/>
							<Text style={styles.text13}>
								{"Dashboard"}
							</Text>
						</View>
						<View style={styles.column11}>
							<Image
								source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/pxf9kuta_expires_30_days.png"}} 
								resizeMode = {"stretch"}
								style={styles.image6}
							/>
							<Text style={styles.text13}>
								{"Monitor"}
							</Text>
						</View>
						<View style={styles.column12}>
							<Image
								source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/xr50gx0y_expires_30_days.png"}} 
								resizeMode = {"stretch"}
								style={styles.image6}
							/>
							<Text style={styles.text13}>
								{"Farm"}
							</Text>
						</View>
						<View style={styles.column11}>
							<Image
								source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/giog7w1c_expires_30_days.png"}} 
								resizeMode = {"stretch"}
								style={styles.image6}
							/>
							<Text style={styles.text13}>
								{"Reports"}
							</Text>
						</View>
					</View>
					<View style={styles.absoluteColumn}>
						<Image
							source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/86coy8fu_expires_30_days.png"}} 
							resizeMode = {"stretch"}
							style={styles.image6}
						/>
						<Text style={styles.text14}>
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
	absoluteColumn: {
		position: "absolute",
		top: 13,
		right: 2,
		alignItems: "center",
		paddingHorizontal: 13,
	},
	buttonRow: {
		flexDirection: "row",
		alignItems: "center",
		borderRadius: 999,
		paddingVertical: 10,
		paddingHorizontal: 16,
	},
	column: {
		padding: 20,
	},
	column2: {
		backgroundColor: "#FFFDF8",
		borderColor: "#DCE5DD",
		borderRadius: 20,
		borderWidth: 1,
		padding: 20,
		marginBottom: 16,
		shadowColor: "#2C35300D",
		shadowOpacity: 0.1,
		shadowOffset: {
		    width: 0,
		    height: 2
		},
		shadowRadius: 8,
		elevation: 8,
	},
	column3: {
		marginBottom: 16,
	},
	column4: {
		backgroundColor: "#FFFDF8",
		borderColor: "#DCE5DD",
		borderRadius: 20,
		borderWidth: 1,
		paddingVertical: 20,
		paddingRight: 20,
		marginBottom: 16,
		shadowColor: "#2C35300D",
		shadowOpacity: 0.1,
		shadowOffset: {
		    width: 0,
		    height: 2
		},
		shadowRadius: 8,
		elevation: 8,
	},
	column5: {
		flex: 1,
	},
	column6: {
		marginLeft: 20,
	},
	column7: {
		backgroundColor: "#FFFDF8",
		borderColor: "#DCE5DD",
		borderRadius: 20,
		borderWidth: 1,
		paddingVertical: 20,
		paddingRight: 20,
		shadowColor: "#2C35300D",
		shadowOpacity: 0.1,
		shadowOffset: {
		    width: 0,
		    height: 2
		},
		shadowRadius: 8,
		elevation: 8,
	},
	column8: {
		marginBottom: 16,
		marginLeft: 20,
	},
	column9: {
		paddingBottom: 8,
		paddingHorizontal: 16,
	},
	column10: {
		alignItems: "center",
		paddingHorizontal: 6,
		marginLeft: 12,
	},
	column11: {
		alignItems: "center",
		paddingHorizontal: 15,
	},
	column12: {
		alignItems: "center",
		paddingHorizontal: 22,
	},
	image: {
		width: 71,
		height: 17,
	},
	image2: {
		borderRadius: 999,
		width: 14,
		height: 14,
		marginRight: 6,
	},
	image3: {
		height: 24,
	},
	image4: {
		borderRadius: 11,
		width: 40,
		height: 22,
	},
	image5: {
		borderRadius: 16,
		width: 10,
		height: 10,
	},
	image6: {
		width: 20,
		height: 20,
		marginBottom: 4,
	},
	input: {
		color: "#1D3027",
		fontSize: 13,
		backgroundColor: "#F4F6F1",
		borderColor: "#DCE5DD",
		borderRadius: 16,
		borderWidth: 1,
		padding: 12,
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
		paddingVertical: 12,
		paddingHorizontal: 20,
	},
	row3: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		marginBottom: 6,
	},
	row4: {
		flexDirection: "row",
		alignItems: "center",
		marginBottom: 16,
		marginLeft: 20,
	},
	row5: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		backgroundColor: "#F4F6F1",
		borderColor: "#DCE5DD",
		borderRadius: 16,
		borderWidth: 1,
		paddingVertical: 12,
		paddingHorizontal: 14,
	},
	row6: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		marginBottom: 12,
	},
	row7: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
	},
	row8: {
		flexDirection: "row",
		alignItems: "center",
		backgroundColor: "#173D2C",
		borderRadius: 32,
		paddingVertical: 13,
		shadowColor: "#00000026",
		shadowOpacity: 0.2,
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
		color: "#1D3027",
		fontSize: 14,
		fontWeight: "bold",
	},
	text2: {
		color: "#1D3027",
		fontSize: 28,
		fontWeight: "bold",
		marginBottom: 2,
		marginRight: 46,
	},
	text3: {
		color: "#617169",
		fontSize: 12,
	},
	text4: {
		color: "#FFFDF8",
		fontSize: 12,
		fontWeight: "bold",
	},
	text5: {
		color: "#1D3027",
		fontSize: 16,
		fontWeight: "bold",
		marginBottom: 4,
	},
	text6: {
		color: "#1D3027",
		fontSize: 13,
		fontWeight: "bold",
	},
	text7: {
		color: "#5A7A3F",
		fontSize: 13,
		fontWeight: "bold",
	},
	text8: {
		color: "#1D3027",
		fontSize: 16,
		fontWeight: "bold",
		marginBottom: 16,
		marginLeft: 20,
	},
	text9: {
		color: "#1D3027",
		fontSize: 13,
		fontWeight: "bold",
		marginBottom: 2,
	},
	text10: {
		color: "#617169",
		fontSize: 11,
	},
	text11: {
		color: "#1D3027",
		fontSize: 11,
		fontWeight: "bold",
		marginBottom: 6,
	},
	text12: {
		color: "#1D3027",
		fontSize: 13,
	},
	text13: {
		color: "#DCE5DD",
		fontSize: 11,
		fontWeight: "bold",
	},
	text14: {
		color: "#B9B96A",
		fontSize: 11,
		fontWeight: "bold",
	},
});