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
							source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/veknnjxm_expires_30_days.png"}} 
							resizeMode = {"stretch"}
							style={styles.image}
						/>
					</View>
					<View style={styles.row2}>
						<View style={styles.row3}>
							<Image
								source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/bbhgdd91_expires_30_days.png"}} 
								resizeMode = {"stretch"}
								style={styles.image2}
							/>
							<Text style={styles.text2}>
								{"Initao, Misamis Oriental"}
							</Text>
						</View>
						<Image
							source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/r7j4vnda_expires_30_days.png"}} 
							resizeMode = {"stretch"}
							style={styles.image3}
						/>
					</View>
					<View style={styles.column}>
						<Text style={styles.text3}>
							{"Farm Pathology Alerts"}
						</Text>
						<Text style={styles.text4}>
							{"Stay ahead of pathogens. Alarms driven by crop scans and telemetry diagnostics."}
						</Text>
					</View>
					<View style={styles.row4}>
						<TouchableOpacity style={styles.button} onPress={()=>alert('Pressed!')}>
							<Text style={styles.text5}>
								{"All Alerts"}
							</Text>
						</TouchableOpacity>
						<TouchableOpacity style={styles.button2} onPress={()=>alert('Pressed!')}>
							<Text style={styles.text6}>
								{"Active (2)"}
							</Text>
						</TouchableOpacity>
						<TouchableOpacity style={styles.button3} onPress={()=>alert('Pressed!')}>
							<Text style={styles.text6}>
								{"Resolved"}
							</Text>
						</TouchableOpacity>
					</View>
					<View style={styles.column2}>
						<View style={styles.column3}>
							<View style={styles.row5}>
								<View style={styles.row3}>
									<View style={styles.view}>
										<Text style={styles.text7}>
											{"Critical"}
										</Text>
									</View>
									<Text style={styles.text8}>
										{"Initao Cacao Farm"}
									</Text>
								</View>
								<Text style={styles.text9}>
									{"15 min ago"}
								</Text>
							</View>
							<View style={styles.column4}>
								<Text style={styles.text10}>
									{"Pathogen Spreading Outbreak - Waypoint 5"}
								</Text>
								<Text style={styles.text11}>
									{"Severe infection parameters of Black Pod Disease detected during autonomous drone analysis. Risk of contamination is high."}
								</Text>
							</View>
							<View >
								<TouchableOpacity style={styles.button4} onPress={()=>alert('Pressed!')}>
									<Text style={styles.text5}>
										{"Resolve Alert"}
									</Text>
								</TouchableOpacity>
							</View>
						</View>
						<View style={styles.column3}>
							<View style={styles.row5}>
								<View style={styles.row3}>
									<View style={styles.view2}>
										<Text style={styles.text12}>
											{"Warning"}
										</Text>
									</View>
									<Text style={styles.text8}>
										{"Initao Cacao Farm"}
									</Text>
								</View>
								<Text style={styles.text9}>
									{"2h ago"}
								</Text>
							</View>
							<View style={styles.column4}>
								<Text style={styles.text13}>
									{"Moisture Levels Elevated"}
								</Text>
								<Text style={styles.text11}>
									{"Telemetry reports 92% relative humidity in Waypoint 3. High risk of pathogen propagation in humid conditions."}
								</Text>
							</View>
							<View >
								<TouchableOpacity style={styles.button4} onPress={()=>alert('Pressed!')}>
									<Text style={styles.text5}>
										{"Resolve Alert"}
									</Text>
								</TouchableOpacity>
							</View>
						</View>
						<View style={styles.column5}>
							<View style={styles.row6}>
								<View style={styles.row3}>
									<View style={styles.view3}>
										<Text style={styles.text14}>
											{"Notification"}
										</Text>
									</View>
									<Text style={styles.text8}>
										{"Initao Cacao Farm"}
									</Text>
								</View>
								<Text style={styles.text9}>
									{"1 day ago"}
								</Text>
							</View>
							<View style={styles.column6}>
								<Text style={styles.text13}>
									{"Scheduled Diagnostic Run Completed"}
								</Text>
								<Text style={styles.text11}>
									{"UAV autopilot routine successfully audited farm waypoints. No pathogenic signs were found in Waypoint 1."}
								</Text>
							</View>
							<View style={styles.row7}>
								<Image
									source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/k8vvdzn1_expires_30_days.png"}} 
									resizeMode = {"stretch"}
									style={styles.image4}
								/>
								<Text style={styles.text15}>
									{"Resolved"}
								</Text>
							</View>
						</View>
					</View>
					<View style={styles.view4}>
						<Text style={styles.text16}>
							{"Older alerts are archived automatically after 30 days."}
						</Text>
					</View>
				</View>
				<View style={styles.row8}>
					<View style={styles.column7}>
						<Image
							source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/3tj7ylwm_expires_30_days.png"}} 
							resizeMode = {"stretch"}
							style={styles.image5}
						/>
						<Text style={styles.text17}>
							{"Dashboard"}
						</Text>
					</View>
					<View style={styles.column7}>
						<Image
							source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/yu5b7ljh_expires_30_days.png"}} 
							resizeMode = {"stretch"}
							style={styles.image5}
						/>
						<Text style={styles.text17}>
							{"My Farm"}
						</Text>
					</View>
					<View style={styles.column7}>
						<Image
							source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/2t7u9b7m_expires_30_days.png"}} 
							resizeMode = {"stretch"}
							style={styles.image5}
						/>
						<Text style={styles.text17}>
							{"History"}
						</Text>
					</View>
					<View style={styles.column7}>
						<Image
							source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/umqb6qla_expires_30_days.png"}} 
							resizeMode = {"stretch"}
							style={styles.image5}
						/>
						<Text style={styles.text17}>
							{"Alerts"}
						</Text>
					</View>
					<View style={styles.column7}>
						<Image
							source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/6w27lxqu_expires_30_days.png"}} 
							resizeMode = {"stretch"}
							style={styles.image5}
						/>
						<Text style={styles.text17}>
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
	button: {
		backgroundColor: "#1D3027",
		borderRadius: 20,
		paddingVertical: 6,
		paddingHorizontal: 12,
		marginLeft: 20,
		marginRight: 8,
	},
	button2: {
		backgroundColor: "#FFFDF8",
		borderColor: "#E7D8C6",
		borderRadius: 20,
		borderWidth: 1,
		paddingVertical: 6,
		paddingHorizontal: 12,
		marginRight: 8,
	},
	button3: {
		backgroundColor: "#FFFDF8",
		borderColor: "#E7D8C6",
		borderRadius: 20,
		borderWidth: 1,
		paddingVertical: 6,
		paddingHorizontal: 12,
	},
	button4: {
		alignSelf: "flex-start",
		backgroundColor: "#4F875E",
		borderRadius: 999,
		paddingVertical: 8,
		paddingHorizontal: 16,
	},
	column: {
		paddingVertical: 6,
	},
	column2: {
		paddingVertical: 16,
		paddingHorizontal: 20,
	},
	column3: {
		backgroundColor: "#FFFDF8",
		borderColor: "#E7D8C6",
		borderRadius: 20,
		borderWidth: 1,
		padding: 14,
		marginBottom: 12,
	},
	column4: {
		marginBottom: 12,
	},
	column5: {
		backgroundColor: "#FFFDF8",
		borderColor: "#E7D8C6",
		borderRadius: 20,
		borderWidth: 1,
		paddingVertical: 14,
		paddingRight: 14,
	},
	column6: {
		marginBottom: 12,
		marginLeft: 14,
	},
	column7: {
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
		width: 12,
		height: 12,
		marginRight: 6,
	},
	image5: {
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
		paddingTop: 12,
	},
	row5: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		marginBottom: 12,
	},
	row6: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		marginBottom: 12,
		marginLeft: 14,
	},
	row7: {
		alignSelf: "flex-start",
		flexDirection: "row",
		alignItems: "center",
		marginLeft: 14,
	},
	row8: {
		flexDirection: "row",
		alignItems: "center",
		backgroundColor: "#1D3027",
		borderRadius: 32,
		paddingVertical: 14,
		paddingHorizontal: 12,
		marginBottom: 8,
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
		marginLeft: 20,
	},
	text4: {
		color: "#617169",
		fontSize: 13,
		marginLeft: 20,
	},
	text5: {
		color: "#FFFFFF",
		fontSize: 12,
		fontWeight: "bold",
	},
	text6: {
		color: "#617169",
		fontSize: 12,
		fontWeight: "bold",
	},
	text7: {
		color: "#D96B4A",
		fontSize: 10,
		fontWeight: "bold",
	},
	text8: {
		color: "#617169",
		fontSize: 11,
		fontWeight: "bold",
	},
	text9: {
		color: "#617169",
		fontSize: 11,
	},
	text10: {
		color: "#1D3027",
		fontSize: 14,
		fontWeight: "bold",
		marginBottom: 4,
		marginRight: 27,
	},
	text11: {
		color: "#617169",
		fontSize: 12,
	},
	text12: {
		color: "#B46A3C",
		fontSize: 10,
		fontWeight: "bold",
	},
	text13: {
		color: "#1D3027",
		fontSize: 14,
		fontWeight: "bold",
		marginBottom: 4,
	},
	text14: {
		color: "#4F875E",
		fontSize: 10,
		fontWeight: "bold",
	},
	text15: {
		color: "#4F875E",
		fontSize: 12,
		fontWeight: "bold",
	},
	text16: {
		color: "#617169",
		fontSize: 12,
		marginBottom: 24,
	},
	text17: {
		color: "#D9E4DB",
		fontSize: 10,
		fontWeight: "bold",
	},
	view: {
		backgroundColor: "#FCECEC",
		borderRadius: 999,
		paddingVertical: 2,
		paddingHorizontal: 6,
		marginRight: 6,
	},
	view2: {
		backgroundColor: "#F4E1D6",
		borderRadius: 999,
		paddingVertical: 2,
		paddingHorizontal: 6,
		marginRight: 6,
	},
	view3: {
		backgroundColor: "#E8F1E0",
		borderRadius: 999,
		paddingVertical: 2,
		paddingHorizontal: 6,
		marginRight: 6,
	},
	view4: {
		alignItems: "center",
		paddingTop: 12,
	},
});