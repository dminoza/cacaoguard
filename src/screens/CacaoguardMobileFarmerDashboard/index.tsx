import React from "react";
import { View, ScrollView, Text, Image, StyleSheet, } from "react-native";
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
							source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/v4f7qhn9_expires_30_days.png"}} 
							resizeMode = {"stretch"}
							style={styles.image}
						/>
					</View>
					<View style={styles.row2}>
						<View style={styles.row3}>
							<Image
								source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/01g9esqc_expires_30_days.png"}} 
								resizeMode = {"stretch"}
								style={styles.image2}
							/>
							<Text style={styles.text2}>
								{"Initao, Misamis Oriental"}
							</Text>
						</View>
						<Image
							source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/5xtwx13j_expires_30_days.png"}} 
							resizeMode = {"stretch"}
							style={styles.image3}
						/>
					</View>
					<View style={styles.column}>
						<Text style={styles.text3}>
							{"Welcome, Juan"}
						</Text>
						<Text style={styles.text4}>
							{"Here is an overview of your farm health parameters"}
						</Text>
					</View>
					<View style={styles.row4}>
						<View style={styles.column2}>
							<Text style={styles.text5}>
								{"My Target Farm"}
							</Text>
							<Text style={styles.text6}>
								{"1"}
							</Text>
							<Text style={styles.text7}>
								{"Initao Cacao Farm"}
							</Text>
						</View>
						<View style={styles.column3}>
							<View style={styles.row5}>
								<Text style={styles.text8}>
									{"Active Alerts"}
								</Text>
								<Image
									source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/d490ybrv_expires_30_days.png"}} 
									resizeMode = {"stretch"}
									style={styles.image4}
								/>
							</View>
							<Text style={styles.text9}>
								{"1"}
							</Text>
							<Text style={styles.text7}>
								{"1 Warning reported"}
							</Text>
						</View>
					</View>
					<View style={styles.column4}>
						<Text style={styles.text10}>
							{"Latest Alerts"}
						</Text>
						<View style={styles.column5}>
							<View style={styles.row6}>
								<View style={styles.row3}>
									<Image
										source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/ly8jcxq1_expires_30_days.png"}} 
										resizeMode = {"stretch"}
										style={styles.image5}
									/>
									<Text style={styles.text11}>
										{"Warning"}
									</Text>
								</View>
								<Text style={styles.text12}>
									{"1h ago"}
								</Text>
							</View>
							<Text style={styles.text13}>
								{"Outbreak in Waypoint 3, Initao Cacao Farm"}
							</Text>
						</View>
					</View>
					<View style={styles.column4}>
						<Text style={styles.text10}>
							{"My Farm Health"}
						</Text>
						<View style={styles.column6}>
							<View style={styles.column7}>
								<View style={styles.row7}>
									<Text style={styles.text}>
										{"Initao Cacao Farm - Waypoint 1"}
									</Text>
									<View style={styles.view}>
										<Text style={styles.text14}>
											{"Low Risk"}
										</Text>
									</View>
								</View>
								<View >
									<View style={styles.row8}>
										<Text style={styles.text12}>
											{"Health Score"}
										</Text>
										<Text style={styles.text15}>
											{"82%"}
										</Text>
									</View>
									<View style={styles.view2}>
										<View style={styles.box}>
										</View>
									</View>
								</View>
							</View>
							<View style={styles.column8}>
								<View style={styles.row9}>
									<Text style={styles.text16}>
										{"Initao Cacao Farm - Waypoint 5"}
									</Text>
									<View style={styles.view3}>
										<Text style={styles.text11}>
											{"Moderate Risk"}
										</Text>
									</View>
								</View>
								<View >
									<View style={styles.row8}>
										<Text style={styles.text12}>
											{"Health Score"}
										</Text>
										<Text style={styles.text8}>
											{"56%"}
										</Text>
									</View>
									<View style={styles.view4}>
										<View style={styles.box2}>
										</View>
									</View>
								</View>
							</View>
						</View>
					</View>
					<View style={styles.column9}>
						<Text style={styles.text10}>
							{"Recent Scan Results"}
						</Text>
						<View style={styles.column10}>
							<View style={styles.row10}>
								<Text style={styles.text17}>
									{"Farm / Waypoint"}
								</Text>
								<Text style={styles.text18}>
									{"Severity"}
								</Text>
								<View style={styles.box3}>
								</View>
								<Text style={styles.text18}>
									{"AI Conf."}
								</Text>
							</View>
							<View style={styles.row11}>
								<View >
									<Text style={styles.text19}>
										{"Initao Cacao Farm"}
									</Text>
									<Text style={styles.text20}>
										{"Waypoint 3 • Today"}
									</Text>
								</View>
								<View style={styles.view5}>
									<Text style={styles.text21}>
										{"Defective"}
									</Text>
								</View>
								<View style={styles.box3}>
								</View>
								<Text style={styles.text22}>
									{"98% AI"}
								</Text>
							</View>
							<View style={styles.row11}>
								<View >
									<Text style={styles.text19}>
										{"Initao Cacao Farm"}
									</Text>
									<Text style={styles.text20}>
										{"Waypoint 2 • Today"}
									</Text>
								</View>
								<View style={styles.view6}>
									<Text style={styles.text14}>
										{"Healthy"}
									</Text>
								</View>
								<View style={styles.box3}>
								</View>
								<Text style={styles.text22}>
									{"94% AI"}
								</Text>
							</View>
							<View style={styles.row11}>
								<View >
									<Text style={styles.text19}>
										{"Initao Cacao Farm"}
									</Text>
									<Text style={styles.text23}>
										{"Waypoint 1 • Yesterday"}
									</Text>
								</View>
								<View style={styles.view7}>
									<Text style={styles.text21}>
										{"Defective"}
									</Text>
								</View>
								<View style={styles.box3}>
								</View>
								<Text style={styles.text22}>
									{"99% AI"}
								</Text>
							</View>
						</View>
					</View>
				</View>
				<View style={styles.row12}>
					<View style={styles.column11}>
						<Image
							source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/94vxldbo_expires_30_days.png"}} 
							resizeMode = {"stretch"}
							style={styles.image6}
						/>
						<Text style={styles.text24}>
							{"Dashboard"}
						</Text>
					</View>
					<View style={styles.column11}>
						<Image
							source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/br8s2cfe_expires_30_days.png"}} 
							resizeMode = {"stretch"}
							style={styles.image6}
						/>
						<Text style={styles.text24}>
							{"My Farm"}
						</Text>
					</View>
					<View style={styles.column11}>
						<Image
							source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/jn6te3ip_expires_30_days.png"}} 
							resizeMode = {"stretch"}
							style={styles.image6}
						/>
						<Text style={styles.text24}>
							{"History"}
						</Text>
					</View>
					<View style={styles.column11}>
						<Image
							source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/ij482hql_expires_30_days.png"}} 
							resizeMode = {"stretch"}
							style={styles.image6}
						/>
						<Text style={styles.text24}>
							{"Alerts"}
						</Text>
					</View>
					<View style={styles.column11}>
						<Image
							source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/djlqcs3l_expires_30_days.png"}} 
							resizeMode = {"stretch"}
							style={styles.image6}
						/>
						<Text style={styles.text24}>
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
		height: 6,
		backgroundColor: "#4F875E",
	},
	box2: {
		width: 190,
		height: 6,
		backgroundColor: "#B46A3C",
	},
	box3: {
		flex: 1,
		alignSelf: "stretch",
	},
	column: {
		paddingVertical: 6,
	},
	column2: {
		flex: 1,
		backgroundColor: "#FFFDF8",
		borderColor: "#E7D8C6",
		borderRadius: 20,
		borderWidth: 1,
		paddingVertical: 14,
		marginRight: 12,
	},
	column3: {
		flex: 1,
		backgroundColor: "#FFFDF8",
		borderColor: "#E7D8C6",
		borderRadius: 20,
		borderWidth: 1,
		paddingVertical: 14,
		paddingRight: 14,
	},
	column4: {
		paddingTop: 20,
		paddingRight: 20,
	},
	column5: {
		backgroundColor: "#FFFDF8",
		borderColor: "#E7D8C6",
		borderRadius: 16,
		borderWidth: 1,
		paddingVertical: 12,
		paddingRight: 12,
		marginLeft: 20,
	},
	column6: {
		marginLeft: 20,
	},
	column7: {
		backgroundColor: "#FFFDF8",
		borderColor: "#E7D8C6",
		borderRadius: 20,
		borderWidth: 1,
		padding: 14,
		marginBottom: 10,
	},
	column8: {
		backgroundColor: "#FFFDF8",
		borderColor: "#E7D8C6",
		borderRadius: 20,
		borderWidth: 1,
		padding: 14,
	},
	column9: {
		paddingVertical: 22,
		paddingRight: 20,
	},
	column10: {
		backgroundColor: "#FFFDF8",
		borderColor: "#E7D8C6",
		borderRadius: 20,
		borderWidth: 1,
		marginLeft: 20,
	},
	column11: {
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
		width: 6,
		height: 6,
	},
	image5: {
		width: 6,
		height: 6,
		marginRight: 6,
	},
	image6: {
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
		paddingHorizontal: 20,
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
		justifyContent: "space-between",
		alignItems: "center",
		marginBottom: 6,
		marginLeft: 12,
	},
	row7: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		marginBottom: 10,
	},
	row8: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		marginBottom: 6,
	},
	row9: {
		flexDirection: "row",
		alignItems: "center",
		marginBottom: 10,
	},
	row10: {
		flexDirection: "row",
		alignItems: "center",
		backgroundColor: "#F4F6F1",
		paddingVertical: 8,
		paddingHorizontal: 12,
	},
	row11: {
		flexDirection: "row",
		alignItems: "center",
		paddingVertical: 10,
		paddingHorizontal: 12,
	},
	row12: {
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
		color: "#617169",
		fontSize: 11,
		fontWeight: "bold",
		marginBottom: 8,
		marginLeft: 14,
	},
	text6: {
		color: "#1D3027",
		fontSize: 28,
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
		color: "#B46A3C",
		fontSize: 11,
		fontWeight: "bold",
	},
	text9: {
		color: "#B46A3C",
		fontSize: 28,
		fontWeight: "bold",
		marginBottom: 8,
		marginLeft: 14,
	},
	text10: {
		color: "#1D3027",
		fontSize: 16,
		fontWeight: "bold",
		marginBottom: 10,
		marginLeft: 20,
	},
	text11: {
		color: "#B46A3C",
		fontSize: 10,
		fontWeight: "bold",
	},
	text12: {
		color: "#617169",
		fontSize: 11,
	},
	text13: {
		color: "#1D3027",
		fontSize: 13,
		fontWeight: "bold",
		marginLeft: 12,
	},
	text14: {
		color: "#4F875E",
		fontSize: 10,
		fontWeight: "bold",
	},
	text15: {
		color: "#4F875E",
		fontSize: 11,
		fontWeight: "bold",
	},
	text16: {
		color: "#1D3027",
		fontSize: 14,
		fontWeight: "bold",
		marginRight: 23,
		flex: 1,
	},
	text17: {
		color: "#617169",
		fontSize: 10,
		fontWeight: "bold",
		marginRight: 30,
	},
	text18: {
		color: "#617169",
		fontSize: 10,
		fontWeight: "bold",
	},
	text19: {
		color: "#1D3027",
		fontSize: 13,
		fontWeight: "bold",
		marginBottom: 2,
	},
	text20: {
		color: "#617169",
		fontSize: 11,
		marginRight: 19,
	},
	text21: {
		color: "#D96B4A",
		fontSize: 10,
		fontWeight: "bold",
	},
	text22: {
		color: "#4F875E",
		fontSize: 13,
		fontWeight: "bold",
	},
	text23: {
		color: "#617169",
		fontSize: 11,
		marginRight: 56,
		width: 64,
	},
	text24: {
		color: "#D9E4DB",
		fontSize: 10,
		fontWeight: "bold",
	},
	view: {
		backgroundColor: "#E8F1E0",
		borderRadius: 999,
		paddingVertical: 1,
		paddingHorizontal: 8,
	},
	view2: {
		backgroundColor: "#F4F6F1",
		borderRadius: 999,
		paddingRight: 42,
	},
	view3: {
		backgroundColor: "#F4E1D6",
		borderRadius: 999,
		paddingVertical: 1,
		paddingHorizontal: 8,
	},
	view4: {
		backgroundColor: "#F4F6F1",
		borderRadius: 999,
	},
	view5: {
		backgroundColor: "#FCECEC",
		borderRadius: 999,
		paddingVertical: 1,
		paddingHorizontal: 6,
		marginRight: 50,
	},
	view6: {
		backgroundColor: "#E8F1E0",
		borderRadius: 999,
		paddingVertical: 1,
		paddingHorizontal: 6,
		marginRight: 60,
	},
	view7: {
		backgroundColor: "#FCECEC",
		borderRadius: 999,
		paddingVertical: 2,
		paddingHorizontal: 6,
		marginRight: 50,
	},
});