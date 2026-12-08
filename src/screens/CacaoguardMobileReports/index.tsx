import React from "react";
import { RefreshControl } from "react-native";
import ScanHistory from "../../components/ScanHistory";
import { useScanList } from "../../hooks/useScans";
import { Header, Screen } from "../../ui";
import { colors } from "../../theme";
import HeaderActions from "../../components/HeaderActions";

export default function CacaoguardMobileReports({ navigation }: any) {
	const { data: scans, error, loading, refreshing, refresh } = useScanList();
	return (
		<Screen refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} tintColor={colors.primary} />}>
			<Header title="Reports" subtitle="Disease detection history & logs" right={<HeaderActions />} />
			<ScanHistory
				scans={scans}
				loading={loading}
				error={error}
				onOpen={(scan) => navigation.navigate("ScanDetail", { id: scan.id })}
			/>
		</Screen>
	);
}
