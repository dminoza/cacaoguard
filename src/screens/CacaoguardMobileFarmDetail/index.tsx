import React from "react";
import { View, ScrollView, Text, Image, TouchableOpacity, StyleSheet, } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
export default (props) => {
	return (
		<SafeAreaView style={styles.container}>
			<ScrollView  style={styles.scrollView}>
				<View >
					<View style={styles.row}>
						<Text style={styles.text}>
							{"9:41"}
						</Text>
						<Image
							source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/5h7ahizw_expires_30_days.png"}} 
							resizeMode = {"stretch"}
							style={styles.image}
						/>
					</View>
					<View style={styles.row2}>
						<View style={styles.row3}>
							<Image
								source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/jbh2cz10_expires_30_days.png"}} 
								resizeMode = {"stretch"}
								style={styles.image2}
							/>
							<Text style={styles.text2}>
								{"Initao, Misamis Oriental"}
							</Text>
						</View>
						<TouchableOpacity style={styles.button} onPress={()=>alert('Pressed!')}>
							<Text style={styles.text3}>
								{"Edit"}
							</Text>
						</TouchableOpacity>
					</View>
					<View style={styles.column}>
						<View style={styles.row4}>
							<View style={styles.column2}>
								<Text style={styles.text4}>
									{"Initao Cacao Farm"}
								</Text>
								<Text style={styles.text5}>
									{"Owner: Juan Dela Cruz"}
								</Text>
							</View>
							<View style={styles.view}>
								<Text style={styles.text6}>
									{"Low Risk"}
								</Text>
							</View>
						</View>
						<View style={styles.row3}>
							<Text style={styles.text7}>
								{"Size: 12.5 hectares"}
							</Text>
							<Text style={styles.text8}>
								{"•"}
							</Text>
							<Text style={styles.text9}>
								{"Health Index: 82%"}
							</Text>
						</View>
					</View>
					<View style={styles.column3}>
						<Text style={styles.text10}>
							{"Waypoint Health Map"}
						</Text>
						<View style={styles.column4}>
							<View style={styles.row5}>
								<View style={styles.column5}>
									<View style={styles.row6}>
										<Text style={styles.text2}>
											{"Waypoint 1"}
										</Text>
										<Text style={styles.text6}>
											{"98%"}
										</Text>
									</View>
									<View style={styles.column6}>
										<View style={styles.box}>
										</View>
										<View style={styles.box2}>
										</View>
									</View>
									<Text style={styles.text11}>
										{"Healthy • Scanned Today"}
									</Text>
								</View>
								<View style={styles.column7}>
									<View style={styles.row6}>
										<Text style={styles.text2}>
											{"Waypoint 2"}
										</Text>
										<Text style={styles.text6}>
											{"91%"}
										</Text>
									</View>
									<View style={styles.view2}>
										<View style={styles.box2}>
										</View>
									</View>
									<Text style={styles.text11}>
										{"Healthy • Scanned Today"}
									</Text>
								</View>
							</View>
							<View style={styles.row5}>
								<View style={styles.column5}>
									<View style={styles.row6}>
										<Text style={styles.text2}>
											{"Waypoint 3"}
										</Text>
										<Text style={styles.text6}>
											{"85%"}
										</Text>
									</View>
									<View style={styles.view2}>
										<View style={styles.box3}>
										</View>
									</View>
									<Text style={styles.text11}>
										{"Healthy • Scanned Today"}
									</Text>
								</View>
								<View style={styles.column7}>
									<View style={styles.row6}>
										<Text style={styles.text2}>
											{"Waypoint 5"}
										</Text>
										<Text style={styles.text6}>
											{"79%"}
										</Text>
									</View>
									<View style={styles.view2}>
										<View style={styles.box4}>
										</View>
									</View>
									<Text style={styles.text11}>
										{"Healthy • Scanned Today"}
									</Text>
								</View>
							</View>
							<View style={styles.row3}>
								<View style={styles.column5}>
									<View style={styles.row6}>
										<Text style={styles.text2}>
											{"Waypoint 6"}
										</Text>
										<Text style={styles.text12}>
											{"54%"}
										</Text>
									</View>
									<View style={styles.view2}>
										<View style={styles.box5}>
										</View>
									</View>
									<Text style={styles.text11}>
										{"Defective • Scanned Today"}
									</Text>
								</View>
								<View style={styles.column7}>
									<View style={styles.row6}>
										<Text style={styles.text2}>
											{"Waypoint 7"}
										</Text>
										<Text style={styles.text12}>
											{"38%"}
										</Text>
									</View>
									<View style={styles.view2}>
										<View style={styles.box6}>
										</View>
									</View>
									<Text style={styles.text11}>
										{"Defective • Scanned Today"}
									</Text>
								</View>
							</View>
						</View>
					</View>
					<View style={styles.column8}>
						<View style={styles.column9}>
							<Text style={styles.text13}>
								{"Health Trend Analysis"}
							</Text>
							<Text style={styles.text14}>
								{"Defective pod trend over last 6 months"}
							</Text>
						</View>
						<View style={styles.column10}>
							<TouchableOpacity style={styles.button2} onPress={()=>alert('Pressed!')}>
								<Text style={styles.text15}>
									{"Trend Line: Stabilizing (Defective: 14%)"}
								</Text>
							</TouchableOpacity>
							<View style={styles.row3}>
								<Text style={styles.text16}>
									{"May"}
								</Text>
								<Text style={styles.text17}>
									{"Jun"}
								</Text>
								<Text style={styles.text16}>
									{"Jul"}
								</Text>
								<Text style={styles.text16}>
									{"Aug"}
								</Text>
								<Text style={styles.text16}>
									{"Sep"}
								</Text>
								<Text style={styles.text18}>
									{"Oct"}
								</Text>
							</View>
						</View>
					</View>
					<View style={styles.column11}>
						<Text style={styles.text10}>
							{"Recent Farm Alerts"}
						</Text>
						<View style={styles.column4}>
							<View style={styles.column12}>
								<Text style={styles.text19}>
									{"DEFECTIVE PODS"}
								</Text>
								<Text style={styles.text20}>
									{"Waypoint 3 • Defective pod alert"}
								</Text>
							</View>
							<View style={styles.column13}>
								<Text style={styles.text21}>
									{"HEALTHY"}
								</Text>
								<Text style={styles.text20}>
									{"Waypoint 2 • Healthy scan"}
								</Text>
							</View>
						</View>
					</View>
				</View>
				<View style={styles.row7}>
					<View style={styles.view3}>
						<View style={styles.column14}>
							<Image
								source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/ob27ex0z_expires_30_days.png"}} 
								resizeMode = {"stretch"}
								style={styles.image3}
							/>
							<Text style={styles.text22}>
								{"Dashboard"}
							</Text>
						</View>
					</View>
					<View style={styles.view3}>
						<View style={styles.column14}>
							<Image
								source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/517cktua_expires_30_days.png"}} 
								resizeMode = {"stretch"}
								style={styles.image3}
							/>
							<Text style={styles.text22}>
								{"Monitor"}
							</Text>
						</View>
					</View>
					<View style={styles.view3}>
						<View style={styles.column14}>
							<Image
								source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/0im3ed2t_expires_30_days.png"}} 
								resizeMode = {"stretch"}
								style={styles.image3}
							/>
							<Text style={styles.text23}>
								{"Farm"}
							</Text>
						</View>
					</View>
					<View style={styles.view3}>
						<View style={styles.column14}>
							<Image
								source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/hv930r9c_expires_30_days.png"}} 
								resizeMode = {"stretch"}
								style={styles.image3}
							/>
							<Text style={styles.text22}>
								{"Reports"}
							</Text>
						</View>
					</View>
					<View style={styles.view3}>
						<View style={styles.column14}>
							<Image
								source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/bdtqfi2h_expires_30_days.png"}} 
								resizeMode = {"stretch"}
								style={styles.image3}
							/>
							<Text style={styles.text22}>
								{"Settings"}
							</Text>
						</View>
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
		height: 4,
		backgroundColor: "#F4F6F1",
		borderRadius: 999,
	},
	box2: {
		height: 4,
		backgroundColor: "#5F806B",
	},
	box3: {
		width: 128,
		height: 4,
		backgroundColor: "#5F806B",
	},
	box4: {
		width: 119,
		height: 4,
		backgroundColor: "#5F806B",
	},
	box5: {
		width: 81,
		height: 4,
		backgroundColor: "#B46A3C",
	},
	box6: {
		width: 57,
		height: 4,
		backgroundColor: "#B46A3C",
	},
	button: {
		borderColor: "#315846",
		borderRadius: 999,
		borderWidth: 1,
		paddingVertical: 6,
		paddingHorizontal: 12,
	},
	button2: {
		alignItems: "center",
		backgroundColor: "#F7F6F0",
		borderRadius: 6,
		paddingVertical: 32,
		marginBottom: 12,
	},
	column: {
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
	column2: {
		flex: 1,
	},
	column3: {
		paddingRight: 20,
	},
	column4: {
		marginLeft: 20,
	},
	column5: {
		flex: 1,
		backgroundColor: "#FFFDF8",
		borderColor: "#DCE5DD",
		borderRadius: 16,
		borderWidth: 1,
		paddingVertical: 12,
		paddingRight: 12,
		marginRight: 8,
	},
	column6: {
		marginBottom: 8,
		marginLeft: 12,
	},
	column7: {
		flex: 1,
		backgroundColor: "#FFFDF8",
		borderColor: "#DCE5DD",
		borderRadius: 16,
		borderWidth: 1,
		paddingVertical: 12,
		paddingRight: 12,
	},
	column8: {
		paddingTop: 20,
		paddingHorizontal: 20,
	},
	column9: {
		marginBottom: 12,
	},
	column10: {
		backgroundColor: "#FFFDF8",
		borderColor: "#DCE5DD",
		borderRadius: 20,
		borderWidth: 1,
		padding: 16,
	},
	column11: {
		paddingVertical: 20,
		paddingRight: 20,
	},
	column12: {
		backgroundColor: "#F3F6F2",
		borderColor: "#B46A3C",
		borderRadius: 16,
		borderWidth: 1,
		paddingVertical: 12,
		marginBottom: 8,
	},
	column13: {
		backgroundColor: "#FFFDF8",
		borderColor: "#DCE5DD",
		borderRadius: 16,
		borderWidth: 1,
		paddingVertical: 12,
	},
	column14: {
		alignItems: "center",
	},
	image: {
		width: 71,
		height: 17,
	},
	image2: {
		width: 14,
		height: 14,
		marginRight: 8,
	},
	image3: {
		width: 20,
		height: 20,
		marginBottom: 4,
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
		alignItems: "center",
	},
	row4: {
		flexDirection: "row",
		marginBottom: 12,
	},
	row5: {
		flexDirection: "row",
		alignItems: "center",
		marginBottom: 8,
	},
	row6: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		marginBottom: 8,
		marginLeft: 12,
	},
	row7: {
		flexDirection: "row",
		alignItems: "center",
		backgroundColor: "#315846",
		borderRadius: 32,
		paddingVertical: 13,
		marginBottom: 8,
		marginLeft: 16,
		marginRight: 5,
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
		color: "#315846",
		fontSize: 11,
		fontWeight: "bold",
	},
	text4: {
		color: "#173D2C",
		fontSize: 20,
		fontWeight: "bold",
		marginBottom: 2,
	},
	text5: {
		color: "#617169",
		fontSize: 12,
	},
	text6: {
		color: "#5F806B",
		fontSize: 11,
		fontWeight: "bold",
	},
	text7: {
		color: "#7A6A5B",
		fontSize: 12,
		marginRight: 18,
	},
	text8: {
		color: "#617169",
		fontSize: 12,
		marginRight: 20,
	},
	text9: {
		color: "#7A6A5B",
		fontSize: 12,
	},
	text10: {
		color: "#173D2C",
		fontSize: 16,
		fontWeight: "bold",
		marginBottom: 12,
		marginLeft: 20,
	},
	text11: {
		color: "#617169",
		fontSize: 10,
		marginLeft: 12,
	},
	text12: {
		color: "#B46A3C",
		fontSize: 11,
		fontWeight: "bold",
	},
	text13: {
		color: "#173D2C",
		fontSize: 16,
		fontWeight: "bold",
		marginBottom: 4,
	},
	text14: {
		color: "#617169",
		fontSize: 11,
	},
	text15: {
		color: "#617169",
		fontSize: 12,
		fontWeight: "bold",
	},
	text16: {
		color: "#617169",
		fontSize: 10,
		marginRight: 44,
		flex: 1,
	},
	text17: {
		color: "#617169",
		fontSize: 10,
		marginRight: 45,
		flex: 1,
	},
	text18: {
		color: "#617169",
		fontSize: 10,
		flex: 1,
	},
	text19: {
		color: "#B46A3C",
		fontSize: 10,
		fontWeight: "bold",
		marginBottom: 4,
		marginLeft: 12,
	},
	text20: {
		color: "#173D2C",
		fontSize: 13,
		fontWeight: "bold",
		marginLeft: 12,
	},
	text21: {
		color: "#5F806B",
		fontSize: 10,
		fontWeight: "bold",
		marginBottom: 4,
		marginLeft: 12,
	},
	text22: {
		color: "#D5E0D7",
		fontSize: 11,
		fontWeight: "bold",
	},
	text23: {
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
		borderRadius: 999,
		marginBottom: 8,
		marginLeft: 12,
	},
	view3: {
		flex: 1,
		justifyContent: "center",
		alignItems: "center",
	},
});