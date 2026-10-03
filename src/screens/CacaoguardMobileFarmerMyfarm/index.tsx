import React, {useState} from "react";
import { View, ScrollView, Text, Image, ImageBackground, TouchableOpacity, TextInput, StyleSheet, } from "react-native";
import {LinearGradient} from 'expo-linear-gradient';
import { SafeAreaView } from "react-native-safe-area-context";
export default (props) => {
	const [textInput1, onChangeTextInput1] = useState('');
	return (
		<SafeAreaView style={styles.container}>
			<ScrollView  style={styles.scrollView}>
				<View style={styles.column}>
					<View style={styles.row}>
						<Text style={styles.text}>
							{"9:41"}
						</Text>
						<Image
							source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/jrq1xo9i_expires_30_days.png"}} 
							resizeMode = {"stretch"}
							style={styles.image}
						/>
					</View>
					<View style={styles.row2}>
						<View style={styles.row3}>
							<Image
								source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/k72q2buy_expires_30_days.png"}} 
								resizeMode = {"stretch"}
								style={styles.image2}
							/>
							<Text style={styles.text2}>
								{"Initao, Misamis Oriental"}
							</Text>
						</View>
						<Image
							source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/sug458bz_expires_30_days.png"}} 
							resizeMode = {"stretch"}
							style={styles.image3}
						/>
					</View>
					<View style={styles.column2}>
						<Text style={styles.text3}>
							{"My Farm Overview"}
						</Text>
						<Text style={styles.text4}>
							{"Manage your agricultural blocks, crop parameters, and treatment reports"}
						</Text>
					</View>
					<View style={styles.column3}>
						<Image
							source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/t0ohcvwl_expires_30_days.png"}} 
							resizeMode = {"stretch"}
							style={styles.image4}
						/>
						<View style={styles.column4}>
							<View style={styles.row4}>
								<Text style={styles.text5}>
									{"Initao Cacao Farm"}
								</Text>
								<View style={styles.view}>
									<Text style={styles.text6}>
										{"Moderate Risk"}
									</Text>
								</View>
							</View>
							<View style={styles.column5}>
								<Text style={styles.text7}>
									{"Owner: Juan Dela Cruz"}
								</Text>
								<Text style={styles.text8}>
									{"Location: Initao, Misamis Oriental"}
								</Text>
								<Text style={styles.text9}>
									{"Size: 8.3 Hectares"}
								</Text>
							</View>
						</View>
						<View style={styles.box}>
						</View>
						<View style={styles.row3}>
							<ImageBackground 
								source={{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/uooonhi9_expires_30_days.png"}} 
								resizeMode = {'stretch'}
								style={styles.view2}
								>
								<Text style={styles.text10}>
									{"65%"}
								</Text>
							</ImageBackground>
							<View style={styles.column6}>
								<Text style={styles.text11}>
									{"Farm Health Score"}
								</Text>
								<Text style={styles.text12}>
									{"Based on real-time pathogen load of drone diagnostic scans"}
								</Text>
							</View>
						</View>
					</View>
					<View style={styles.column7}>
						<Text style={styles.text13}>
							{"Farm Waypoints"}
						</Text>
						<View style={styles.column8}>
							<View style={styles.row4}>
								<Text style={styles.text}>
									{"Waypoint 5 (Severe Risk)"}
								</Text>
								<View style={styles.view3}>
									<Text style={styles.text14}>
										{"25% Health"}
									</Text>
								</View>
							</View>
							<View style={styles.view4}>
								<View style={styles.box2}>
								</View>
							</View>
							<View style={styles.row5}>
								<Text style={styles.text12}>
									{"Last Scanned: 1d ago"}
								</Text>
								<Text style={styles.text15}>
									{"Affected: 2.4 ha"}
								</Text>
							</View>
						</View>
					</View>
					<View style={styles.column9}>
						<Text style={styles.text16}>
							{"Quick Actions"}
						</Text>
						<TouchableOpacity style={styles.button} onPress={()=>alert('Pressed!')}>
							<LinearGradient 
								start={{x:0, y:0}}
								end={{x:0, y:1}}
								colors={["#315846", "#5F9275"]}
								style={styles.button}>
								<View style={styles.row3}>
									<Image
										source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/u3ksbmqg_expires_30_days.png"}} 
										resizeMode = {"stretch"}
										style={styles.image5}
									/>
									<Text style={styles.text17}>
										{"Request UAV Scan"}
									</Text>
								</View>
							</LinearGradient>
						</TouchableOpacity>
						<View style={styles.row3}>
							<TouchableOpacity style={styles.button2} onPress={()=>alert('Pressed!')}>
								<Text style={styles.text18}>
									{"View Scan History"}
								</Text>
							</TouchableOpacity>
							<TouchableOpacity style={styles.button3} onPress={()=>alert('Pressed!')}>
								<Text style={styles.text19}>
									{"Report Urgent Issue"}
								</Text>
							</TouchableOpacity>
						</View>
					</View>
					<View style={styles.column10}>
						<Text style={styles.text20}>
							{"Farmer Ground Feedback Report"}
						</Text>
						<View style={styles.column11}>
							<Text style={styles.text21}>
								{"Farm Name"}
							</Text>
							<View style={styles.row6}>
								<Text style={styles.text22}>
									{"Initao Cacao Farm"}
								</Text>
								<Image
									source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/675ol3el_expires_30_days.png"}} 
									resizeMode = {"stretch"}
									style={styles.image6}
								/>
							</View>
						</View>
						<View style={styles.column11}>
							<Text style={styles.text21}>
								{"Infection Confirmation"}
							</Text>
							<View style={styles.row6}>
								<Text style={styles.text22}>
									{"Confirmed Severe (Black Pod)"}
								</Text>
								<Image
									source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/s60074zg_expires_30_days.png"}} 
									resizeMode = {"stretch"}
									style={styles.image6}
								/>
							</View>
						</View>
						<View style={styles.column11}>
							<Text style={styles.text21}>
								{"Treatment Status"}
							</Text>
							<View style={styles.row6}>
								<Text style={styles.text22}>
									{"Fungicide Applied"}
								</Text>
								<Image
									source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/1wy76zii_expires_30_days.png"}} 
									resizeMode = {"stretch"}
									style={styles.image6}
								/>
							</View>
						</View>
						<View style={styles.column11}>
							<Text style={styles.text21}>
								{"Notes & Observations"}
							</Text>
							<TextInput
								placeholder={"Fungicide applied to Waypoint 5 this morning. Will monitor closely over the next 48h."}
								value={textInput1}
								onChangeText={onChangeTextInput1}
								style={styles.input}
							/>
						</View>
						<TouchableOpacity style={styles.button4} onPress={()=>alert('Pressed!')}>
							<Text style={styles.text17}>
								{"Submit Feedback"}
							</Text>
						</TouchableOpacity>
					</View>
				</View>
				<View style={styles.row7}>
					<View style={styles.column12}>
						<Image
							source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/wagrmnag_expires_30_days.png"}} 
							resizeMode = {"stretch"}
							style={styles.image7}
						/>
						<Text style={styles.text23}>
							{"Dashboard"}
						</Text>
					</View>
					<View style={styles.column12}>
						<Image
							source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/o7iz8nu1_expires_30_days.png"}} 
							resizeMode = {"stretch"}
							style={styles.image7}
						/>
						<Text style={styles.text23}>
							{"My Farm"}
						</Text>
					</View>
					<View style={styles.column12}>
						<Image
							source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/534gazme_expires_30_days.png"}} 
							resizeMode = {"stretch"}
							style={styles.image7}
						/>
						<Text style={styles.text23}>
							{"History"}
						</Text>
					</View>
					<View style={styles.column12}>
						<Image
							source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/jelmmjrg_expires_30_days.png"}} 
							resizeMode = {"stretch"}
							style={styles.image7}
						/>
						<Text style={styles.text23}>
							{"Alerts"}
						</Text>
					</View>
					<View style={styles.column12}>
						<Image
							source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/jzyz0d55_expires_30_days.png"}} 
							resizeMode = {"stretch"}
							style={styles.image7}
						/>
						<Text style={styles.text23}>
							{"Profile"}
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
		height: 1,
		backgroundColor: "#E7D8C6",
		marginBottom: 15,
	},
	box2: {
		width: 80,
		height: 6,
		backgroundColor: "#D96B4A",
	},
	button: {
		alignItems: "center",
		borderRadius: 16,
		paddingVertical: 12,
		marginBottom: 10,
	},
	button2: {
		flex: 1,
		alignItems: "center",
		borderColor: "#315846",
		borderRadius: 999,
		borderWidth: 1,
		paddingVertical: 10,
		marginRight: 10,
	},
	button3: {
		flex: 1,
		alignItems: "center",
		borderColor: "#D96B4A",
		borderRadius: 999,
		borderWidth: 1,
		paddingVertical: 10,
	},
	button4: {
		alignItems: "center",
		backgroundColor: "#4F875E",
		borderRadius: 16,
		paddingVertical: 12,
		marginLeft: 16,
	},
	column: {
		paddingVertical: 13,
	},
	column2: {
		marginBottom: 12,
		marginLeft: 13,
		marginRight: 44,
	},
	column3: {
		backgroundColor: "#FFFDF8",
		borderColor: "#E7D8C6",
		borderRadius: 16,
		borderWidth: 1,
		padding: 16,
		marginBottom: 20,
		marginHorizontal: 18,
	},
	column4: {
		marginBottom: 16,
	},
	column5: {
		alignSelf: "flex-start",
	},
	column6: {
		flex: 1,
	},
	column7: {
		marginBottom: 24,
		marginHorizontal: 18,
	},
	column8: {
		backgroundColor: "#FFFDF8",
		borderColor: "#E7D8C6",
		borderRadius: 20,
		borderWidth: 1,
		padding: 14,
	},
	column9: {
		marginBottom: 22,
		marginHorizontal: 18,
	},
	column10: {
		backgroundColor: "#FFFDF8",
		borderColor: "#E7D8C6",
		borderRadius: 20,
		borderWidth: 1,
		paddingVertical: 20,
		paddingRight: 16,
		marginHorizontal: 13,
	},
	column11: {
		marginBottom: 14,
		marginLeft: 16,
	},
	column12: {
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
		borderRadius: 12,
		height: 130,
		marginBottom: 16,
	},
	image5: {
		width: 16,
		height: 16,
		marginRight: 8,
	},
	image6: {
		borderRadius: 16,
		width: 12,
		height: 12,
	},
	image7: {
		width: 20,
		height: 20,
		marginBottom: 4,
	},
	input: {
		color: "#1D3027",
		fontSize: 12,
		backgroundColor: "#F4F6F1",
		borderColor: "#E7D8C6",
		borderRadius: 16,
		borderWidth: 1,
		paddingVertical: 15,
		paddingHorizontal: 10,
	},
	row: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		marginBottom: 26,
		marginLeft: 17,
		marginRight: 31,
	},
	row2: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		marginBottom: 4,
		marginLeft: 13,
		marginRight: 27,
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
	},
	row6: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		backgroundColor: "#F4F6F1",
		borderColor: "#E7D8C6",
		borderRadius: 16,
		borderWidth: 1,
		padding: 10,
	},
	row7: {
		flexDirection: "row",
		alignItems: "center",
		backgroundColor: "#1D3027",
		borderRadius: 32,
		paddingVertical: 14,
		paddingHorizontal: 12,
		marginHorizontal: 16,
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
		paddingBottom: 8,
	},
	text: {
		color: "#1D3027",
		fontSize: 14,
		fontWeight: "bold",
	},
	text2: {
		color: "#1D3027",
		fontSize: 13,
		fontWeight: "bold",
	},
	text3: {
		color: "#1D3027",
		fontSize: 26,
		fontWeight: "bold",
		marginBottom: 2,
	},
	text4: {
		color: "#617169",
		fontSize: 13,
	},
	text5: {
		color: "#1D3027",
		fontSize: 20,
		fontWeight: "bold",
	},
	text6: {
		color: "#B46A3C",
		fontSize: 11,
		fontWeight: "bold",
	},
	text7: {
		color: "#617169",
		fontSize: 12,
		marginBottom: 6,
		marginRight: 61,
	},
	text8: {
		color: "#7A6258",
		fontSize: 12,
		marginBottom: 6,
	},
	text9: {
		color: "#7A6258",
		fontSize: 12,
		marginRight: 86,
	},
	text10: {
		color: "#1D3027",
		fontSize: 16,
		fontWeight: "bold",
	},
	text11: {
		color: "#1D3027",
		fontSize: 13,
		fontWeight: "bold",
		marginBottom: 2,
	},
	text12: {
		color: "#617169",
		fontSize: 11,
	},
	text13: {
		color: "#1D3027",
		fontSize: 16,
		fontWeight: "bold",
		marginBottom: 12,
	},
	text14: {
		color: "#D96B4A",
		fontSize: 10,
		fontWeight: "bold",
	},
	text15: {
		color: "#7A6258",
		fontSize: 11,
	},
	text16: {
		color: "#1D3027",
		fontSize: 16,
		fontWeight: "bold",
		marginBottom: 10,
	},
	text17: {
		color: "#FFFFFF",
		fontSize: 14,
		fontWeight: "bold",
	},
	text18: {
		color: "#315846",
		fontSize: 12,
		fontWeight: "bold",
	},
	text19: {
		color: "#D96B4A",
		fontSize: 12,
		fontWeight: "bold",
	},
	text20: {
		color: "#1D3027",
		fontSize: 15,
		fontWeight: "bold",
		marginBottom: 14,
		marginLeft: 16,
	},
	text21: {
		color: "#617169",
		fontSize: 10,
		fontWeight: "bold",
		marginBottom: 6,
	},
	text22: {
		color: "#1D3027",
		fontSize: 13,
	},
	text23: {
		color: "#D9E4DB",
		fontSize: 10,
		fontWeight: "bold",
	},
	view: {
		backgroundColor: "#F4E1D6",
		borderRadius: 999,
		paddingVertical: 3,
		paddingHorizontal: 8,
	},
	view2: {
		paddingVertical: 20,
		paddingHorizontal: 12,
		marginRight: 12,
	},
	view3: {
		backgroundColor: "#FCECEC",
		borderRadius: 999,
		paddingVertical: 1,
		paddingHorizontal: 8,
	},
	view4: {
		backgroundColor: "#F4F6F1",
		borderRadius: 999,
		marginBottom: 12,
	},
});