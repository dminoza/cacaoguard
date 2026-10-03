import React from "react";
import { View, ScrollView, Text, Image, StyleSheet, } from "react-native";
import {LinearGradient} from 'expo-linear-gradient';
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
							source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/7uw3s2qu_expires_30_days.png"}} 
							resizeMode = {"stretch"}
							style={styles.image}
						/>
					</View>
					<View style={styles.column}>
						<View style={styles.row2}>
							<View style={styles.row3}>
								<Image
									source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/7dftu3lt_expires_30_days.png"}} 
									resizeMode = {"stretch"}
									style={styles.image2}
								/>
								<Text style={styles.text2}>
									{"Initao, Misamis Oriental"}
								</Text>
							</View>
							<Image
								source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/13wvoxfv_expires_30_days.png"}} 
								resizeMode = {"stretch"}
								style={styles.image3}
							/>
						</View>
						<View style={styles.column2}>
							<Text style={styles.text3}>
								{"Dashboard"}
							</Text>
							<Text style={styles.text4}>
								{"Cacao plantation health overview"}
							</Text>
						</View>
					</View>
					<View style={styles.column3}>
						<View style={styles.row4}>
							<View style={styles.column4}>
								<View style={styles.row5}>
									<Text style={styles.text5}>
										{"Target Farm"}
									</Text>
									<Image
										source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/9vyacwch_expires_30_days.png"}} 
										resizeMode = {"stretch"}
										style={styles.image4}
									/>
								</View>
								<Text style={styles.text6}>
									{"1"}
								</Text>
								<Text style={styles.text7}>
									{"3 active sectors"}
								</Text>
							</View>
							<View style={styles.column5}>
								<View style={styles.row5}>
									<Text style={styles.text5}>
										{"UAV Scans"}
									</Text>
									<Image
										source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/tmikwdep_expires_30_days.png"}} 
										resizeMode = {"stretch"}
										style={styles.image4}
									/>
								</View>
								<Text style={styles.text6}>
									{"156"}
								</Text>
								<Text style={styles.text8}>
									{"+12 today"}
								</Text>
							</View>
						</View>
						<View style={styles.row3}>
							<View style={styles.column4}>
								<View style={styles.row5}>
									<Text style={styles.text9}>
										{"Defective Pods"}
									</Text>
									<Image
										source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/z6fahd2b_expires_30_days.png"}} 
										resizeMode = {"stretch"}
										style={styles.image4}
									/>
								</View>
								<Text style={styles.text10}>
									{"42"}
								</Text>
								<Text style={styles.text7}>
									{"18 high severity"}
								</Text>
							</View>
							<LinearGradient 
								start={{x:0, y:0}}
								end={{x:0, y:1}}
								colors={["#315846", "#4F8275"]}
								style={styles.column6}>
								<View style={styles.row5}>
									<Text style={styles.text11}>
										{"Farm Health"}
									</Text>
									<Image
										source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/m65pej9b_expires_30_days.png"}} 
										resizeMode = {"stretch"}
										style={styles.image4}
									/>
								</View>
								<Text style={styles.text12}>
									{"74%"}
								</Text>
								<Text style={styles.text13}>
									{"Target is >80%"}
								</Text>
							</LinearGradient>
						</View>
					</View>
					<View style={styles.row6}>
						<View style={styles.row7}>
							<Image
								source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/u7etfy1z_expires_30_days.png"}} 
								resizeMode = {"stretch"}
								style={styles.image5}
							/>
							<Text style={styles.text14}>
								{"Alert Level: Medium"}
							</Text>
						</View>
						<View style={styles.row8}>
							<Image
								source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/ij4zifyg_expires_30_days.png"}} 
								resizeMode = {"stretch"}
								style={styles.image6}
							/>
							<Text style={styles.text14}>
								{"UAV-04: Standby"}
							</Text>
						</View>
					</View>
					<View style={styles.column7}>
						<Text style={styles.text15}>
							{"Active Alerts"}
						</Text>
						<View style={styles.column8}>
							<View style={styles.column9}>
								<View style={styles.row9}>
									<View style={styles.row3}>
										<Image
											source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/boh1xdt6_expires_30_days.png"}} 
											resizeMode = {"stretch"}
											style={styles.image7}
										/>
										<Text style={styles.text16}>
											{"DEFECTIVE PODS"}
										</Text>
									</View>
									<Text style={styles.text17}>
										{"12m ago"}
									</Text>
								</View>
								<Text style={styles.text18}>
									{"Waypoint 3, Initao Cacao Farm"}
								</Text>
							</View>
							<View style={styles.column10}>
								<View style={styles.row9}>
									<View style={styles.row3}>
										<Image
											source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/jfdwsik8_expires_30_days.png"}} 
											resizeMode = {"stretch"}
											style={styles.image7}
										/>
										<Text style={styles.text19}>
											{"HEALTHY"}
										</Text>
									</View>
									<Text style={styles.text17}>
										{"1h ago"}
									</Text>
								</View>
								<Text style={styles.text18}>
									{"Waypoint 3, Initao Cacao Farm"}
								</Text>
							</View>
						</View>
					</View>
					<View style={styles.column11}>
						<Text style={styles.text20}>
							{"Waypoint Risk Severity"}
						</Text>
						<View style={styles.column12}>
							<View style={styles.column13}>
								<View style={styles.row10}>
									<Text style={styles.text14}>
										{"Sector Alpha (Acre 1-12)"}
									</Text>
									<Text style={styles.text21}>
										{"82%"}
									</Text>
								</View>
								<View style={styles.view}>
									<View style={styles.box}>
									</View>
								</View>
							</View>
							<View >
								<View style={styles.row10}>
									<Text style={styles.text14}>
										{"Sector Bravo (Acre 13-24)"}
									</Text>
									<Text style={styles.text21}>
										{"54%"}
									</Text>
								</View>
								<View style={styles.view}>
									<View style={styles.box2}>
									</View>
								</View>
							</View>
						</View>
					</View>
				</View>
				<View style={styles.column14}>
					<View style={styles.row11}>
						<View style={styles.column15}>
							<Image
								source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/ta22dxck_expires_30_days.png"}} 
								resizeMode = {"stretch"}
								style={styles.image8}
							/>
							<Text style={styles.text11}>
								{"Dashboard"}
							</Text>
						</View>
						<View style={styles.column15}>
							<Image
								source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/rygdvz6y_expires_30_days.png"}} 
								resizeMode = {"stretch"}
								style={styles.image8}
							/>
							<Text style={styles.text22}>
								{"Monitor"}
							</Text>
						</View>
						<View style={styles.column16}>
							<Image
								source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/k2jxauf0_expires_30_days.png"}} 
								resizeMode = {"stretch"}
								style={styles.image8}
							/>
							<Text style={styles.text22}>
								{"Farm"}
							</Text>
						</View>
						<View style={styles.column17}>
							<Image
								source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/dm9qjenl_expires_30_days.png"}} 
								resizeMode = {"stretch"}
								style={styles.image8}
							/>
							<Text style={styles.text22}>
								{"Settings"}
							</Text>
						</View>
					</View>
					<View style={styles.box3}>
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
		width: 260,
		height: 6,
		backgroundColor: "#B46A3C",
	},
	box2: {
		width: 180,
		height: 6,
		backgroundColor: "#B46A3C",
	},
	box3: {
		height: 34,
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
		paddingTop: 16,
		paddingHorizontal: 20,
	},
	column4: {
		flex: 1,
		backgroundColor: "#FFFDF8",
		borderColor: "#DCE5DD",
		borderRadius: 20,
		borderWidth: 1,
		paddingVertical: 14,
		paddingRight: 14,
		marginRight: 12,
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
		flex: 1,
		backgroundColor: "#FFFDF8",
		borderColor: "#DCE5DD",
		borderRadius: 20,
		borderWidth: 1,
		paddingVertical: 14,
		paddingRight: 14,
		shadowColor: "#2C1F150D",
		shadowOpacity: 0.1,
		shadowOffset: {
		    width: 0,
		    height: 2
		},
		shadowRadius: 8,
		elevation: 8,
	},
	column6: {
		flex: 1,
		borderRadius: 20,
		paddingVertical: 14,
		paddingRight: 14,
	},
	column7: {
		paddingTop: 20,
		paddingRight: 20,
	},
	column8: {
		marginLeft: 20,
	},
	column9: {
		backgroundColor: "#F3F6F2",
		borderColor: "#B46A3C",
		borderRadius: 16,
		borderWidth: 1,
		paddingVertical: 12,
		paddingRight: 12,
		marginBottom: 8,
	},
	column10: {
		backgroundColor: "#FFFDF8",
		borderColor: "#DCE5DD",
		borderRadius: 16,
		borderWidth: 1,
		paddingVertical: 12,
		paddingRight: 12,
	},
	column11: {
		paddingVertical: 22,
		paddingRight: 20,
	},
	column12: {
		backgroundColor: "#FFFDF8",
		borderColor: "#DCE5DD",
		borderRadius: 20,
		borderWidth: 1,
		padding: 16,
		marginLeft: 20,
	},
	column13: {
		marginBottom: 12,
	},
	column14: {
		paddingBottom: 8,
		paddingHorizontal: 16,
	},
	column15: {
		flex: 1,
		alignItems: "center",
		marginRight: 15,
	},
	column16: {
		flex: 1,
		alignItems: "center",
		marginRight: 16,
	},
	column17: {
		flex: 1,
		alignItems: "center",
	},
	image: {
		borderRadius: 16,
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
		width: 16,
		height: 16,
	},
	image5: {
		borderRadius: 999,
		width: 8,
		height: 8,
		marginLeft: 12,
		marginRight: 6,
	},
	image6: {
		borderRadius: 999,
		width: 14,
		height: 14,
		marginLeft: 12,
		marginRight: 6,
	},
	image7: {
		width: 6,
		height: 6,
		marginRight: 4,
	},
	image8: {
		width: 20,
		height: 20,
		marginBottom: 4,
	},
	row: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		backgroundColor: "#F4F6F1",
		borderRadius: 16,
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
		alignItems: "center",
		marginBottom: 12,
	},
	row5: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		marginBottom: 8,
		marginLeft: 14,
	},
	row6: {
		flexDirection: "row",
		paddingTop: 12,
		paddingHorizontal: 20,
	},
	row7: {
		flex: 1,
		flexDirection: "row",
		alignItems: "center",
		backgroundColor: "#FFFDF8",
		borderColor: "#DCE5DD",
		borderRadius: 999,
		borderWidth: 1,
		paddingVertical: 8,
		marginRight: 8,
	},
	row8: {
		flex: 1,
		flexDirection: "row",
		alignItems: "center",
		backgroundColor: "#FFFDF8",
		borderColor: "#DCE5DD",
		borderRadius: 999,
		borderWidth: 1,
		paddingVertical: 8,
	},
	row9: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		marginBottom: 4,
		marginLeft: 12,
	},
	row10: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		marginBottom: 4,
	},
	row11: {
		flexDirection: "row",
		alignItems: "center",
		backgroundColor: "#315846",
		borderRadius: 32,
		paddingVertical: 13,
		paddingHorizontal: 12,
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
		marginRight: 42,
	},
	text4: {
		color: "#617169",
		fontSize: 12,
	},
	text5: {
		color: "#617169",
		fontSize: 11,
		fontWeight: "bold",
	},
	text6: {
		color: "#173D2C",
		fontSize: 24,
		fontWeight: "bold",
		marginBottom: 8,
		marginLeft: 14,
	},
	text7: {
		color: "#617169",
		fontSize: 11,
		marginLeft: 14,
	},
	text8: {
		color: "#5F806B",
		fontSize: 11,
		marginLeft: 14,
	},
	text9: {
		color: "#B46A3C",
		fontSize: 11,
		fontWeight: "bold",
	},
	text10: {
		color: "#B46A3C",
		fontSize: 24,
		fontWeight: "bold",
		marginBottom: 8,
		marginLeft: 14,
	},
	text11: {
		color: "#FFFDF8",
		fontSize: 11,
		fontWeight: "bold",
	},
	text12: {
		color: "#FFFFFF",
		fontSize: 24,
		fontWeight: "bold",
		marginBottom: 8,
		marginLeft: 14,
	},
	text13: {
		color: "#FFFDF8",
		fontSize: 11,
		marginLeft: 14,
	},
	text14: {
		color: "#173D2C",
		fontSize: 12,
		fontWeight: "bold",
	},
	text15: {
		color: "#173D2C",
		fontSize: 18,
		fontWeight: "bold",
		marginBottom: 10,
		marginLeft: 20,
	},
	text16: {
		color: "#B46A3C",
		fontSize: 10,
		fontWeight: "bold",
	},
	text17: {
		color: "#617169",
		fontSize: 11,
	},
	text18: {
		color: "#173D2C",
		fontSize: 13,
		fontWeight: "bold",
		marginLeft: 12,
	},
	text19: {
		color: "#5F806B",
		fontSize: 10,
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
		color: "#B46A3C",
		fontSize: 12,
		fontWeight: "bold",
	},
	text22: {
		color: "#D5E0D7",
		fontSize: 11,
		fontWeight: "bold",
	},
	view: {
		backgroundColor: "#F4F6F1",
		borderRadius: 999,
	},
});