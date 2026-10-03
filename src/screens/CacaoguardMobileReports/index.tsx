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
							source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/0cq94izx_expires_30_days.png"}} 
							resizeMode = {"stretch"}
							style={styles.image}
						/>
					</View>
					<View style={styles.column}>
						<View style={styles.row2}>
							<View style={styles.row3}>
								<Image
									source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/07ufe0w5_expires_30_days.png"}} 
									resizeMode = {"stretch"}
									style={styles.image2}
								/>
								<Text style={styles.text2}>
									{"Initao, Misamis Oriental"}
								</Text>
							</View>
							<Image
								source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/6ym2xgxc_expires_30_days.png"}} 
								resizeMode = {"stretch"}
								style={styles.image3}
							/>
						</View>
						<View >
							<Text style={styles.text3}>
								{"Reports"}
							</Text>
							<Text style={styles.text4}>
								{"Disease detection history & logs"}
							</Text>
						</View>
					</View>
					<View style={styles.row4}>
						<TouchableOpacity style={styles.buttonRow} onPress={()=>alert('Pressed!')}>
							<Text style={styles.text5}>
								{"Severity:"}
							</Text>
							<Text style={styles.text6}>
								{"All"}
							</Text>
							<Image
								source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/fso0ssp3_expires_30_days.png"}} 
								resizeMode = {"stretch"}
								style={styles.image4}
							/>
						</TouchableOpacity>
						<TouchableOpacity style={styles.buttonRow2} onPress={()=>alert('Pressed!')}>
							<Text style={styles.text5}>
								{"Date Range:"}
							</Text>
							<Text style={styles.text6}>
								{"30 Days"}
							</Text>
							<Image
								source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/3v9xu1l7_expires_30_days.png"}} 
								resizeMode = {"stretch"}
								style={styles.image4}
							/>
						</TouchableOpacity>
					</View>
					<View style={styles.column2}>
						<View style={styles.row5}>
							<View style={styles.column3}>
								<View style={styles.view}>
									<View style={styles.view2}>
										<Text style={styles.text7}>
											{"Healthy"}
										</Text>
									</View>
								</View>
								<Text style={styles.text8}>
									{"3"}
								</Text>
								<Text style={styles.text9}>
									{"Total diagnostics"}
								</Text>
							</View>
							<View style={styles.column4}>
								<View style={styles.view}>
									<View style={styles.view3}>
										<Text style={styles.text10}>
											{"Defective"}
										</Text>
									</View>
								</View>
								<Text style={styles.text8}>
									{"4"}
								</Text>
								<Text style={styles.text9}>
									{"Total diagnostics"}
								</Text>
							</View>
						</View>
						<View style={styles.row3}>
							<View style={styles.column3}>
								<View style={styles.view}>
									<View style={styles.view3}>
										<Text style={styles.text10}>
											{"Defective"}
										</Text>
									</View>
								</View>
								<Text style={styles.text8}>
									{"2"}
								</Text>
								<Text style={styles.text9}>
									{"Total diagnostics"}
								</Text>
							</View>
							<View style={styles.column4}>
								<View style={styles.view}>
									<View style={styles.view2}>
										<Text style={styles.text7}>
											{"Healthy"}
										</Text>
									</View>
								</View>
								<Text style={styles.text8}>
									{"1"}
								</Text>
								<Text style={styles.text9}>
									{"Total diagnostics"}
								</Text>
							</View>
						</View>
					</View>
					<View style={styles.column5}>
						<Text style={styles.text11}>
							{"Recent Diagnostic Runs"}
						</Text>
						<View style={styles.column6}>
							<View style={styles.column7}>
								<View style={styles.row5}>
									<View style={styles.column8}>
										<Text style={styles.text12}>
											{"Initao Cacao Farm"}
										</Text>
										<Text style={styles.text13}>
											{"Area 1 / Zone A • 2026-02-13"}
										</Text>
									</View>
									<View style={styles.view4}>
										<Text style={styles.text10}>
											{"Defective"}
										</Text>
									</View>
								</View>
								<View style={styles.column9}>
									<View style={styles.row6}>
										<Text style={styles.text14}>
											{"Confidence"}
										</Text>
										<Text style={styles.text15}>
											{"87.5%"}
										</Text>
									</View>
									<View style={styles.view5}>
										<View style={styles.box}>
										</View>
									</View>
								</View>
								<View style={styles.row7}>
									<Text style={styles.text14}>
										{"Affected Area"}
									</Text>
									<Text style={styles.text16}>
										{"12%"}
									</Text>
								</View>
							</View>
							<View style={styles.column7}>
								<View style={styles.row5}>
									<View style={styles.column8}>
										<Text style={styles.text12}>
											{"Initao Cacao Farm"}
										</Text>
										<Text style={styles.text13}>
											{"Area 1 / Zone B • 2026-02-12"}
										</Text>
									</View>
									<View style={styles.view4}>
										<Text style={styles.text10}>
											{"Defective"}
										</Text>
									</View>
								</View>
								<View style={styles.column9}>
									<View style={styles.row6}>
										<Text style={styles.text14}>
											{"Confidence"}
										</Text>
										<Text style={styles.text15}>
											{"94.2%"}
										</Text>
									</View>
									<View style={styles.view6}>
										<View style={styles.box}>
										</View>
									</View>
								</View>
								<View style={styles.row7}>
									<Text style={styles.text14}>
										{"Affected Area"}
									</Text>
									<Text style={styles.text16}>
										{"45%"}
									</Text>
								</View>
							</View>
							<View style={styles.column7}>
								<View style={styles.row5}>
									<View style={styles.column8}>
										<Text style={styles.text12}>
											{"Initao Cacao Farm"}
										</Text>
										<Text style={styles.text13}>
											{"Area 1 / Zone A • 2026-02-12"}
										</Text>
									</View>
									<View style={styles.view7}>
										<Text style={styles.text7}>
											{"Defective"}
										</Text>
									</View>
								</View>
								<View style={styles.column9}>
									<View style={styles.row6}>
										<Text style={styles.text14}>
											{"Confidence"}
										</Text>
										<Text style={styles.text15}>
											{"78.3%"}
										</Text>
									</View>
									<View style={styles.view8}>
										<View style={styles.box2}>
										</View>
									</View>
								</View>
								<View style={styles.row7}>
									<Text style={styles.text14}>
										{"Affected Area"}
									</Text>
									<Text style={styles.text16}>
										{"28%"}
									</Text>
								</View>
							</View>
							<View style={styles.column7}>
								<View style={styles.row5}>
									<View style={styles.column8}>
										<Text style={styles.text12}>
											{"Initao Cacao Farm"}
										</Text>
										<Text style={styles.text13}>
											{"Area 1 / Zone C • 2026-02-11"}
										</Text>
									</View>
									<View style={styles.view7}>
										<Text style={styles.text7}>
											{"Healthy"}
										</Text>
									</View>
								</View>
								<View style={styles.column9}>
									<View style={styles.row6}>
										<Text style={styles.text14}>
											{"Confidence"}
										</Text>
										<Text style={styles.text15}>
											{"96.1%"}
										</Text>
									</View>
									<View style={styles.view8}>
										<View style={styles.box}>
										</View>
									</View>
								</View>
								<View style={styles.row7}>
									<Text style={styles.text14}>
										{"Affected Area"}
									</Text>
									<Text style={styles.text17}>
										{"0%"}
									</Text>
								</View>
							</View>
							<View style={styles.column10}>
								<View style={styles.row5}>
									<View style={styles.column8}>
										<Text style={styles.text12}>
											{"Initao Cacao Farm"}
										</Text>
										<Text style={styles.text13}>
											{"Area 1 / Zone A • 2026-02-11"}
										</Text>
									</View>
									<View style={styles.view4}>
										<Text style={styles.text10}>
											{"Defective"}
										</Text>
									</View>
								</View>
								<View style={styles.column9}>
									<View style={styles.row6}>
										<Text style={styles.text14}>
											{"Confidence"}
										</Text>
										<Text style={styles.text15}>
											{"82%"}
										</Text>
									</View>
									<View style={styles.view8}>
										<View style={styles.box3}>
										</View>
									</View>
								</View>
								<View style={styles.row7}>
									<Text style={styles.text14}>
										{"Affected Area"}
									</Text>
									<Text style={styles.text17}>
										{"8%"}
									</Text>
								</View>
							</View>
						</View>
					</View>
				</View>
				<View style={styles.row8}>
					<View style={styles.view9}>
						<View style={styles.column11}>
							<Image
								source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/3j2y8q40_expires_30_days.png"}} 
								resizeMode = {"stretch"}
								style={styles.image5}
							/>
							<Text style={styles.text18}>
								{"Dashboard"}
							</Text>
						</View>
					</View>
					<View style={styles.view9}>
						<View style={styles.column11}>
							<Image
								source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/evv1b2ae_expires_30_days.png"}} 
								resizeMode = {"stretch"}
								style={styles.image5}
							/>
							<Text style={styles.text18}>
								{"Monitor"}
							</Text>
						</View>
					</View>
					<View style={styles.view9}>
						<View style={styles.column11}>
							<Image
								source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/z4j6ky7i_expires_30_days.png"}} 
								resizeMode = {"stretch"}
								style={styles.image5}
							/>
							<Text style={styles.text18}>
								{"Farm"}
							</Text>
						</View>
					</View>
					<View style={styles.view9}>
						<View style={styles.column11}>
							<Image
								source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/46ptvfcv_expires_30_days.png"}} 
								resizeMode = {"stretch"}
								style={styles.image5}
							/>
							<Text style={styles.text19}>
								{"Reports"}
							</Text>
						</View>
					</View>
					<View style={styles.view9}>
						<View style={styles.column11}>
							<Image
								source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/8lw5dbsd_expires_30_days.png"}} 
								resizeMode = {"stretch"}
								style={styles.image5}
							/>
							<Text style={styles.text18}>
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
		height: 6,
		backgroundColor: "#2D7B74",
	},
	box2: {
		width: 249,
		height: 6,
		backgroundColor: "#2D7B74",
	},
	box3: {
		width: 261,
		height: 6,
		backgroundColor: "#2D7B74",
	},
	buttonRow: {
		flexDirection: "row",
		alignItems: "center",
		backgroundColor: "#FFFDF8",
		borderColor: "#DCE5DD",
		borderRadius: 999,
		borderWidth: 1,
		paddingVertical: 10,
		paddingHorizontal: 16,
		marginLeft: 20,
		marginRight: 10,
	},
	buttonRow2: {
		flexDirection: "row",
		alignItems: "center",
		backgroundColor: "#FFFDF8",
		borderColor: "#DCE5DD",
		borderRadius: 999,
		borderWidth: 1,
		paddingVertical: 10,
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
		flex: 1,
		backgroundColor: "#FFFDF8",
		borderColor: "#DCE5DD",
		borderRadius: 20,
		borderWidth: 1,
		paddingVertical: 14,
		paddingRight: 14,
		marginRight: 12,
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
		backgroundColor: "#FFFDF8",
		borderColor: "#DCE5DD",
		borderRadius: 20,
		borderWidth: 1,
		paddingVertical: 14,
		paddingRight: 14,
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
		paddingRight: 20,
	},
	column6: {
		marginLeft: 20,
	},
	column7: {
		backgroundColor: "#FFFDF8",
		borderColor: "#DCE5DD",
		borderRadius: 20,
		borderWidth: 1,
		padding: 16,
		marginBottom: 10,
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
		flex: 1,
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
		shadowColor: "#2C35300D",
		shadowOpacity: 0.1,
		shadowOffset: {
		    width: 0,
		    height: 2
		},
		shadowRadius: 8,
		elevation: 8,
	},
	column11: {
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
		borderRadius: 999,
		width: 10,
		height: 10,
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
		flexDirection: "row",
		paddingTop: 16,
		paddingBottom: 4,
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
		marginTop: 8,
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
		paddingBottom: 11,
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
		color: "#617169",
		fontSize: 13,
		marginRight: 15,
	},
	text6: {
		color: "#1D3027",
		fontSize: 13,
		fontWeight: "bold",
		marginRight: 14,
	},
	text7: {
		color: "#5A7A3F",
		fontSize: 11,
		fontWeight: "bold",
	},
	text8: {
		color: "#1D3027",
		fontSize: 24,
		fontWeight: "bold",
		marginBottom: 8,
		marginLeft: 14,
	},
	text9: {
		color: "#617169",
		fontSize: 11,
		marginLeft: 14,
	},
	text10: {
		color: "#B46A3C",
		fontSize: 11,
		fontWeight: "bold",
	},
	text11: {
		color: "#1D3027",
		fontSize: 16,
		fontWeight: "bold",
		marginBottom: 12,
		marginLeft: 20,
	},
	text12: {
		color: "#1D3027",
		fontSize: 15,
		fontWeight: "bold",
		marginBottom: 2,
	},
	text13: {
		color: "#617169",
		fontSize: 12,
	},
	text14: {
		color: "#617169",
		fontSize: 11,
	},
	text15: {
		color: "#1D3027",
		fontSize: 11,
		fontWeight: "bold",
	},
	text16: {
		color: "#B46A3C",
		fontSize: 12,
		fontWeight: "bold",
	},
	text17: {
		color: "#1D3027",
		fontSize: 12,
		fontWeight: "bold",
	},
	text18: {
		color: "#DCE5DD",
		fontSize: 11,
		fontWeight: "bold",
	},
	text19: {
		color: "#B9B96A",
		fontSize: 11,
		fontWeight: "bold",
	},
	view: {
		marginBottom: 8,
		marginLeft: 14,
	},
	view2: {
		alignSelf: "flex-start",
		backgroundColor: "#E7F0D8",
		borderRadius: 100,
		paddingVertical: 4,
		paddingHorizontal: 10,
	},
	view3: {
		alignSelf: "flex-start",
		backgroundColor: "#F2E1D8",
		borderRadius: 100,
		paddingVertical: 4,
		paddingHorizontal: 10,
	},
	view4: {
		backgroundColor: "#F2E1D8",
		borderRadius: 100,
		paddingVertical: 4,
		paddingHorizontal: 10,
	},
	view5: {
		backgroundColor: "#EEF3ED",
		borderRadius: 999,
		paddingRight: 38,
	},
	view6: {
		backgroundColor: "#EEF3ED",
		borderRadius: 999,
		paddingRight: 16,
	},
	view7: {
		backgroundColor: "#E7F0D8",
		borderRadius: 100,
		paddingVertical: 4,
		paddingHorizontal: 10,
	},
	view8: {
		backgroundColor: "#EEF3ED",
		borderRadius: 999,
	},
	view9: {
		flex: 1,
		justifyContent: "center",
		alignItems: "center",
	},
});