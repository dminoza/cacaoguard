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
							source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/te516m84_expires_30_days.png"}} 
							resizeMode = {"stretch"}
							style={styles.image}
						/>
					</View>
					<View style={styles.column}>
						<View style={styles.row2}>
							<View style={styles.row3}>
								<Image
									source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/3ojhnxnq_expires_30_days.png"}} 
									resizeMode = {"stretch"}
									style={styles.image2}
								/>
								<Text style={styles.text2}>
									{"Initao, Misamis Oriental"}
								</Text>
							</View>
							<Image
								source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/gmcfozj9_expires_30_days.png"}} 
								resizeMode = {"stretch"}
								style={styles.image3}
							/>
						</View>
						<View >
							<Text style={styles.text3}>
								{"Active Alerts"}
							</Text>
							<Text style={styles.text4}>
								{"4 active alerts requiring attention"}
							</Text>
						</View>
					</View>
					<View style={styles.row4}>
						<TouchableOpacity style={styles.button} onPress={()=>alert('Pressed!')}>
							<Text style={styles.text5}>
								{"All"}
							</Text>
						</TouchableOpacity>
						<TouchableOpacity style={styles.button2} onPress={()=>alert('Pressed!')}>
							<Text style={styles.text6}>
								{"Defective"}
							</Text>
						</TouchableOpacity>
						<TouchableOpacity style={styles.button2} onPress={()=>alert('Pressed!')}>
							<Text style={styles.text6}>
								{"Defective"}
							</Text>
						</TouchableOpacity>
						<TouchableOpacity style={styles.button3} onPress={()=>alert('Pressed!')}>
							<Text style={styles.text6}>
								{"Acknowledged"}
							</Text>
						</TouchableOpacity>
					</View>
					<View style={styles.column2}>
						<View style={styles.column3}>
							<View style={styles.row5}>
								<View style={styles.column4}>
									<Text style={styles.text7}>
										{"Initao Cacao Farm"}
									</Text>
									<View style={styles.row3}>
										<View style={styles.view}>
											<Text style={styles.text8}>
												{"NEW"}
											</Text>
										</View>
										<Text style={styles.text9}>
											{"2 hours ago"}
										</Text>
									</View>
								</View>
								<Image
									source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/pelpn920_expires_30_days.png"}} 
									resizeMode = {"stretch"}
									style={styles.image4}
								/>
							</View>
							<Text style={styles.text10}>
								{"Severe Black Pod detected in Waypoint 2 - 45% pod area affected. Immediate fungicide application recommended."}
							</Text>
							<View style={styles.box}>
							</View>
							<View style={styles.row6}>
								<View style={styles.view2}>
									<Text style={styles.text11}>
										{"Defective"}
									</Text>
								</View>
								<TouchableOpacity style={styles.button4} onPress={()=>alert('Pressed!')}>
									<Text style={styles.text5}>
										{"Resolve"}
									</Text>
								</TouchableOpacity>
							</View>
						</View>
						<View style={styles.column5}>
							<View style={styles.row5}>
								<View style={styles.column4}>
									<Text style={styles.text7}>
										{"Initao Cacao Farm"}
									</Text>
									<View style={styles.row3}>
										<View style={styles.view}>
											<Text style={styles.text8}>
												{"NEW"}
											</Text>
										</View>
										<Text style={styles.text9}>
											{"5 hours ago"}
										</Text>
									</View>
								</View>
								<Image
									source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/qwe5r04y_expires_30_days.png"}} 
									resizeMode = {"stretch"}
									style={styles.image4}
								/>
							</View>
							<Text style={styles.text10}>
								{"Moderate infection spreading in Waypoint 1. Schedule immediate field diagnostic run and verify spread."}
							</Text>
							<View style={styles.box}>
							</View>
							<View style={styles.row6}>
								<View style={styles.view2}>
									<Text style={styles.text11}>
										{"Defective"}
									</Text>
								</View>
								<TouchableOpacity style={styles.button4} onPress={()=>alert('Pressed!')}>
									<Text style={styles.text5}>
										{"Resolve"}
									</Text>
								</TouchableOpacity>
							</View>
						</View>
						<View style={styles.column6}>
							<View style={styles.row5}>
								<View style={styles.column4}>
									<Text style={styles.text7}>
										{"Initao Cacao Farm"}
									</Text>
									<View style={styles.row3}>
										<View style={styles.view3}>
											<Text style={styles.text12}>
												{"ACKNOWLEDGED"}
											</Text>
										</View>
										<Text style={styles.text9}>
											{"1 day ago"}
										</Text>
									</View>
								</View>
								<Image
									source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/rvfcl84v_expires_30_days.png"}} 
									resizeMode = {"stretch"}
									style={styles.image4}
								/>
							</View>
							<Text style={styles.text10}>
								{"Mild symptoms detected in Waypoint 1. Monitored continuously over next 48 hours. Spread currently contained."}
							</Text>
							<View style={styles.box}>
							</View>
							<View style={styles.row6}>
								<View style={styles.view2}>
									<Text style={styles.text11}>
										{"Defective"}
									</Text>
								</View>
								<TouchableOpacity style={styles.button4} onPress={()=>alert('Pressed!')}>
									<Text style={styles.text5}>
										{"Resolve"}
									</Text>
								</TouchableOpacity>
							</View>
						</View>
						<View style={styles.column7}>
							<View style={styles.row5}>
								<View style={styles.column4}>
									<Text style={styles.text7}>
										{"Initao Cacao Farm"}
									</Text>
									<View style={styles.row3}>
										<View style={styles.view3}>
											<Text style={styles.text12}>
												{"ACKNOWLEDGED"}
											</Text>
										</View>
										<Text style={styles.text9}>
											{"1 day ago"}
										</Text>
									</View>
								</View>
								<Image
									source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/v5fhq1xe_expires_30_days.png"}} 
									resizeMode = {"stretch"}
									style={styles.image4}
								/>
							</View>
							<Text style={styles.text10}>
								{"Rising regional humidity levels may increase disease risk. Preventive canopy airing recommended."}
							</Text>
							<View style={styles.box}>
							</View>
							<View style={styles.row6}>
								<View style={styles.view4}>
									<Text style={styles.text13}>
										{"Info"}
									</Text>
								</View>
								<TouchableOpacity style={styles.button4} onPress={()=>alert('Pressed!')}>
									<Text style={styles.text5}>
										{"Resolve"}
									</Text>
								</TouchableOpacity>
							</View>
						</View>
					</View>
				</View>
				<View style={styles.row7}>
					<View style={styles.view5}>
						<View style={styles.column8}>
							<Image
								source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/vdhc4qh3_expires_30_days.png"}} 
								resizeMode = {"stretch"}
								style={styles.image5}
							/>
							<Text style={styles.text14}>
								{"Dashboard"}
							</Text>
						</View>
					</View>
					<View style={styles.view5}>
						<View style={styles.column8}>
							<Image
								source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/1tdxoahx_expires_30_days.png"}} 
								resizeMode = {"stretch"}
								style={styles.image5}
							/>
							<Text style={styles.text15}>
								{"Monitor"}
							</Text>
						</View>
					</View>
					<View style={styles.view5}>
						<View style={styles.column8}>
							<Image
								source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/b5sjj4ye_expires_30_days.png"}} 
								resizeMode = {"stretch"}
								style={styles.image5}
							/>
							<Text style={styles.text14}>
								{"Farm"}
							</Text>
						</View>
					</View>
					<View style={styles.view5}>
						<View style={styles.column8}>
							<Image
								source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/dq2gscnk_expires_30_days.png"}} 
								resizeMode = {"stretch"}
								style={styles.image5}
							/>
							<Text style={styles.text14}>
								{"Reports"}
							</Text>
						</View>
					</View>
					<View style={styles.view5}>
						<View style={styles.column9}>
							<Image
								source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/ogaf4iyh_expires_30_days.png"}} 
								resizeMode = {"stretch"}
								style={styles.image5}
							/>
							<Text style={styles.text14}>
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
		height: 1,
		backgroundColor: "#DCE5DD",
		marginBottom: 11,
	},
	button: {
		backgroundColor: "#173D2C",
		borderRadius: 100,
		paddingVertical: 8,
		paddingHorizontal: 16,
		marginLeft: 20,
		marginRight: 8,
	},
	button2: {
		backgroundColor: "#FFFDF8",
		borderColor: "#DCE5DD",
		borderRadius: 100,
		borderWidth: 1,
		paddingVertical: 8,
		paddingHorizontal: 16,
		marginRight: 8,
	},
	button3: {
		backgroundColor: "#FFFDF8",
		borderColor: "#DCE5DD",
		borderRadius: 100,
		borderWidth: 1,
		paddingVertical: 8,
		paddingHorizontal: 16,
		marginRight: 4,
	},
	button4: {
		backgroundColor: "#2D7B74",
		borderRadius: 999,
		paddingVertical: 8,
		paddingHorizontal: 16,
	},
	column: {
		paddingTop: 12,
		paddingHorizontal: 20,
	},
	column2: {
		paddingVertical: 16,
		paddingHorizontal: 20,
	},
	column3: {
		backgroundColor: "#FFFDF8",
		borderColor: "#D97706",
		borderRadius: 20,
		borderWidth: 1,
		padding: 16,
		marginBottom: 12,
		shadowColor: "#2C35300D",
		shadowOpacity: 0.1,
		shadowOffset: {
		    width: 0,
		    height: 2
		},
		shadowRadius: 8,
		elevation: 8,
	},
	column4: {
		flex: 1,
	},
	column5: {
		backgroundColor: "#FFFDF8",
		borderColor: "#B9B96A",
		borderRadius: 20,
		borderWidth: 1,
		padding: 16,
		marginBottom: 12,
		shadowColor: "#2C35300D",
		shadowOpacity: 0.1,
		shadowOffset: {
		    width: 0,
		    height: 2
		},
		shadowRadius: 8,
		elevation: 8,
	},
	column6: {
		backgroundColor: "#FFFDF8",
		borderColor: "#DCE5DD",
		borderRadius: 20,
		borderWidth: 1,
		padding: 16,
		marginBottom: 12,
		shadowColor: "#2C35300D",
		shadowOpacity: 0.1,
		shadowOffset: {
		    width: 0,
		    height: 2
		},
		shadowRadius: 8,
		elevation: 8,
	},
	column7: {
		backgroundColor: "#FFFDF8",
		borderColor: "#DCE5DD",
		borderRadius: 20,
		borderWidth: 1,
		padding: 16,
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
		alignItems: "center",
	},
	column9: {
		alignItems: "center",
		paddingBottom: 1,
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
		borderRadius: 999,
		width: 36,
		height: 36,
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
		marginBottom: 12,
	},
	row3: {
		flexDirection: "row",
		alignItems: "center",
	},
	row4: {
		alignSelf: "flex-start",
		flexDirection: "row",
		alignItems: "center",
		paddingVertical: 16,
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
	},
	row7: {
		flexDirection: "row",
		alignItems: "center",
		backgroundColor: "#173D2C",
		borderRadius: 32,
		paddingVertical: 13,
		marginBottom: 8,
		marginHorizontal: 16,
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
		fontSize: 13,
		fontWeight: "bold",
	},
	text3: {
		color: "#1D3027",
		fontSize: 28,
		fontWeight: "bold",
		marginBottom: 2,
	},
	text4: {
		color: "#617169",
		fontSize: 13,
	},
	text5: {
		color: "#FFFDF8",
		fontSize: 12,
		fontWeight: "bold",
	},
	text6: {
		color: "#617169",
		fontSize: 12,
		fontWeight: "bold",
	},
	text7: {
		color: "#1D3027",
		fontSize: 15,
		fontWeight: "bold",
		marginBottom: 1,
	},
	text8: {
		color: "#FFFDF8",
		fontSize: 9,
		fontWeight: "bold",
	},
	text9: {
		color: "#617169",
		fontSize: 11,
	},
	text10: {
		color: "#617169",
		fontSize: 13,
		marginBottom: 12,
	},
	text11: {
		color: "#617169",
		fontSize: 11,
		fontWeight: "bold",
	},
	text12: {
		color: "#617169",
		fontSize: 9,
		fontWeight: "bold",
	},
	text13: {
		color: "#5A7A3F",
		fontSize: 11,
		fontWeight: "bold",
	},
	text14: {
		color: "#DCE5DD",
		fontSize: 11,
		fontWeight: "bold",
	},
	text15: {
		color: "#B9B96A",
		fontSize: 11,
		fontWeight: "bold",
	},
	view: {
		backgroundColor: "#D97706",
		borderRadius: 999,
		paddingVertical: 1,
		paddingHorizontal: 6,
		marginRight: 6,
	},
	view2: {
		backgroundColor: "#FFFDF8",
		borderColor: "#DCE5DD",
		borderRadius: 100,
		borderWidth: 1,
		paddingVertical: 4,
		paddingHorizontal: 10,
	},
	view3: {
		backgroundColor: "#DCE5DD",
		borderRadius: 999,
		paddingVertical: 1,
		paddingHorizontal: 6,
		marginRight: 6,
	},
	view4: {
		backgroundColor: "#E7F0D8",
		borderRadius: 100,
		paddingVertical: 4,
		paddingHorizontal: 10,
	},
	view5: {
		flex: 1,
		justifyContent: "center",
		alignItems: "center",
	},
});