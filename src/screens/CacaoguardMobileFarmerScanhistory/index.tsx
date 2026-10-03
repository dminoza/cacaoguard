import React, {useState} from "react";
import { View, ScrollView, Text, Image, TextInput, StyleSheet, } from "react-native";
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
							source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/wm3o0be5_expires_30_days.png"}} 
							resizeMode = {"stretch"}
							style={styles.image}
						/>
					</View>
					<View style={styles.row2}>
						<View style={styles.row3}>
							<Image
								source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/68gdx0wn_expires_30_days.png"}} 
								resizeMode = {"stretch"}
								style={styles.image2}
							/>
							<Text style={styles.text2}>
								{"Initao, Misamis Oriental"}
							</Text>
						</View>
						<Image
							source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/eu86565j_expires_30_days.png"}} 
							resizeMode = {"stretch"}
							style={styles.image3}
						/>
					</View>
					<View style={styles.column}>
						<Text style={styles.text3}>
							{"Scan History"}
						</Text>
						<Text style={styles.text4}>
							{"Search, filter, and review historical diagnostic datasets captured by UAV flights"}
						</Text>
					</View>
					<View style={styles.row4}>
						<Image
							source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/zkwj4z2k_expires_30_days.png"}} 
							resizeMode = {"stretch"}
							style={styles.image4}
						/>
						<TextInput
							placeholder={"Search diagnostic runs..."}
							value={textInput1}
							onChangeText={onChangeTextInput1}
							style={styles.input}
						/>
					</View>
					<View style={styles.row5}>
						<View style={styles.column2}>
							<Text style={styles.text5}>
								{"HEALTHY"}
							</Text>
							<Text style={styles.text6}>
								{"1"}
							</Text>
						</View>
						<View style={styles.column3}>
							<Text style={styles.text5}>
								{"DEFECTIVE"}
							</Text>
							<Text style={styles.text7}>
								{"0"}
							</Text>
						</View>
					</View>
					<View style={styles.column4}>
						<Text style={styles.text8}>
							{"Completed UAV Runs"}
						</Text>
						<View style={styles.column5}>
							<View style={styles.column6}>
								<View style={styles.row6}>
									<Text style={styles.text9}>
										{"Oct 24, 09:12 AM"}
									</Text>
									<View style={styles.view}>
										<Text style={styles.text10}>
											{"Defective"}
										</Text>
									</View>
								</View>
								<View style={styles.row7}>
									<View >
										<Text style={styles.text11}>
											{"Initao Cacao Farm"}
										</Text>
										<Text style={styles.text9}>
											{"Waypoint 3 • Affected Area: 1.1 ha"}
										</Text>
									</View>
									<View style={styles.row3}>
										<View style={styles.view2}>
											<View style={styles.box}>
											</View>
										</View>
										<Text style={styles.text12}>
											{"91%"}
										</Text>
									</View>
								</View>
							</View>
							<View style={styles.column6}>
								<View style={styles.row6}>
									<Text style={styles.text9}>
										{"Oct 24, 08:44 AM"}
									</Text>
									<View style={styles.view3}>
										<Text style={styles.text13}>
											{"Healthy"}
										</Text>
									</View>
								</View>
								<View style={styles.row7}>
									<View >
										<Text style={styles.text14}>
											{"Initao Cacao Farm"}
										</Text>
										<Text style={styles.text9}>
											{"Waypoint 1 • Affected Area: 0.0 ha"}
										</Text>
									</View>
									<View style={styles.row3}>
										<View style={styles.view2}>
											<View style={styles.box2}>
											</View>
										</View>
										<Text style={styles.text12}>
											{"98%"}
										</Text>
									</View>
								</View>
							</View>
							<View style={styles.column6}>
								<View style={styles.row6}>
									<Text style={styles.text9}>
										{"Oct 23, 14:05 PM"}
									</Text>
									<View style={styles.view3}>
										<Text style={styles.text13}>
											{"Healthy"}
										</Text>
									</View>
								</View>
								<View style={styles.row7}>
									<View >
										<Text style={styles.text15}>
											{"Initao Cacao Farm"}
										</Text>
										<Text style={styles.text9}>
											{"Waypoint 2 • Affected Area: 0.2 ha"}
										</Text>
									</View>
									<View style={styles.row3}>
										<View style={styles.view2}>
											<View style={styles.box3}>
											</View>
										</View>
										<Text style={styles.text12}>
											{"94%"}
										</Text>
									</View>
								</View>
							</View>
							<View style={styles.column6}>
								<View style={styles.row6}>
									<Text style={styles.text9}>
										{"Oct 22, 11:44 AM"}
									</Text>
									<View style={styles.view}>
										<Text style={styles.text10}>
											{"Defective"}
										</Text>
									</View>
								</View>
								<View style={styles.row7}>
									<View >
										<Text style={styles.text15}>
											{"Initao Cacao Farm"}
										</Text>
										<Text style={styles.text9}>
											{"Waypoint 5 • Affected Area: 0.8 ha"}
										</Text>
									</View>
									<View style={styles.row3}>
										<View style={styles.view2}>
											<View style={styles.box4}>
											</View>
										</View>
										<Text style={styles.text12}>
											{"88%"}
										</Text>
									</View>
								</View>
							</View>
							<View style={styles.column7}>
								<View style={styles.row6}>
									<Text style={styles.text9}>
										{"Oct 20, 08:30 AM"}
									</Text>
									<View style={styles.view3}>
										<Text style={styles.text13}>
											{"Healthy"}
										</Text>
									</View>
								</View>
								<View style={styles.row7}>
									<View >
										<Text style={styles.text14}>
											{"Initao Cacao Farm"}
										</Text>
										<Text style={styles.text9}>
											{"Waypoint 1 • Affected Area: 0.0 ha"}
										</Text>
									</View>
									<View style={styles.row3}>
										<View style={styles.view4}>
											<View style={styles.column8}>
												<View style={styles.box5}>
												</View>
												<View style={styles.box6}>
												</View>
											</View>
										</View>
										<Text style={styles.text12}>
											{"99%"}
										</Text>
									</View>
								</View>
							</View>
						</View>
					</View>
				</View>
				<View style={styles.row8}>
					<View style={styles.column9}>
						<Image
							source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/sje3po79_expires_30_days.png"}} 
							resizeMode = {"stretch"}
							style={styles.image5}
						/>
						<Text style={styles.text16}>
							{"Dashboard"}
						</Text>
					</View>
					<View style={styles.column9}>
						<Image
							source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/lsqp8dt1_expires_30_days.png"}} 
							resizeMode = {"stretch"}
							style={styles.image5}
						/>
						<Text style={styles.text16}>
							{"My Farm"}
						</Text>
					</View>
					<View style={styles.column9}>
						<Image
							source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/3e0x2s1c_expires_30_days.png"}} 
							resizeMode = {"stretch"}
							style={styles.image5}
						/>
						<Text style={styles.text16}>
							{"History"}
						</Text>
					</View>
					<View style={styles.column9}>
						<Image
							source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/q5ey0a0j_expires_30_days.png"}} 
							resizeMode = {"stretch"}
							style={styles.image5}
						/>
						<Text style={styles.text16}>
							{"Alerts"}
						</Text>
					</View>
					<View style={styles.column9}>
						<Image
							source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/5pN02KiAxF/5p47st4y_expires_30_days.png"}} 
							resizeMode = {"stretch"}
							style={styles.image5}
						/>
						<Text style={styles.text16}>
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
		width: 36,
		height: 4,
		backgroundColor: "#4F875E",
	},
	box2: {
		width: 39,
		height: 4,
		backgroundColor: "#4F875E",
	},
	box3: {
		width: 38,
		height: 4,
		backgroundColor: "#4F875E",
	},
	box4: {
		width: 35,
		height: 4,
		backgroundColor: "#4F875E",
	},
	box5: {
		width: 40,
		height: 4,
		backgroundColor: "#F4F6F1",
		borderRadius: 999,
	},
	box6: {
		width: 40,
		height: 4,
		backgroundColor: "#4F875E",
	},
	column: {
		paddingVertical: 6,
	},
	column2: {
		backgroundColor: "#FFFDF8",
		borderColor: "#E7D8C6",
		borderRadius: 16,
		borderWidth: 1,
		paddingVertical: 10,
		paddingLeft: 10,
		paddingRight: 25,
		marginLeft: 20,
		marginRight: 8,
	},
	column3: {
		backgroundColor: "#FFFDF8",
		borderColor: "#E7D8C6",
		borderRadius: 16,
		borderWidth: 1,
		padding: 10,
	},
	column4: {
		paddingVertical: 20,
		paddingRight: 20,
	},
	column5: {
		marginLeft: 20,
	},
	column6: {
		backgroundColor: "#FFFDF8",
		borderColor: "#E7D8C6",
		borderRadius: 20,
		borderWidth: 1,
		padding: 12,
		marginBottom: 10,
	},
	column7: {
		backgroundColor: "#FFFDF8",
		borderColor: "#E7D8C6",
		borderRadius: 20,
		borderWidth: 1,
		padding: 12,
	},
	column8: {
		alignItems: "center",
	},
	column9: {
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
		marginRight: 8,
	},
	image5: {
		width: 20,
		height: 20,
		marginBottom: 4,
	},
	input: {
		color: "#617169",
		fontSize: 13,
		marginRight: 4,
		flex: 1,
		paddingVertical: 12,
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
		alignItems: "center",
		backgroundColor: "#FFFDF8",
		borderColor: "#E7D8C6",
		borderRadius: 20,
		borderWidth: 1,
		paddingHorizontal: 12,
		marginRight: 40,
	},
	row5: {
		flexDirection: "row",
		paddingTop: 16,
	},
	row6: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		marginBottom: 10,
	},
	row7: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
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
		color: "#617169",
		fontSize: 9,
		fontWeight: "bold",
		marginBottom: 4,
	},
	text6: {
		color: "#4F875E",
		fontSize: 18,
		fontWeight: "bold",
	},
	text7: {
		color: "#D96B4A",
		fontSize: 18,
		fontWeight: "bold",
	},
	text8: {
		color: "#1D3027",
		fontSize: 16,
		fontWeight: "bold",
		marginBottom: 10,
		marginLeft: 20,
	},
	text9: {
		color: "#617169",
		fontSize: 11,
	},
	text10: {
		color: "#617169",
		fontSize: 10,
		fontWeight: "bold",
	},
	text11: {
		color: "#1D3027",
		fontSize: 13,
		fontWeight: "bold",
		marginBottom: 2,
		marginRight: 65,
	},
	text12: {
		color: "#4F875E",
		fontSize: 12,
		fontWeight: "bold",
	},
	text13: {
		color: "#4F875E",
		fontSize: 10,
		fontWeight: "bold",
	},
	text14: {
		color: "#1D3027",
		fontSize: 13,
		fontWeight: "bold",
		marginBottom: 2,
		marginRight: 67,
	},
	text15: {
		color: "#1D3027",
		fontSize: 13,
		fontWeight: "bold",
		marginBottom: 2,
		marginRight: 69,
	},
	text16: {
		color: "#D9E4DB",
		fontSize: 10,
		fontWeight: "bold",
	},
	view: {
		backgroundColor: "#FFFDF8",
		borderColor: "#E7D8C6",
		borderRadius: 999,
		borderWidth: 1,
		paddingVertical: 2,
		paddingHorizontal: 6,
	},
	view2: {
		alignItems: "center",
		backgroundColor: "#F4F6F1",
		borderRadius: 999,
		marginRight: 4,
	},
	view3: {
		backgroundColor: "#E8F1E0",
		borderRadius: 999,
		paddingVertical: 2,
		paddingHorizontal: 6,
	},
	view4: {
		alignItems: "center",
		marginRight: 4,
	},
});