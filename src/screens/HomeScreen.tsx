import React, { useState, useCallback, useMemo } from 'react';
import {
	View,
	Text,
	StyleSheet,
	TouchableOpacity,
	Image,
	FlatList,
	TextInput
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Planner, useAppContext } from '../context/AppContext';
import PlannerCard from '../components/PlannerCard';
import ModalPlanner from '../components/ModalPlanner';
import colors from '../utils/colors';
import LinearGradient from 'react-native-linear-gradient';
import { NavigationProp, ParamListBase } from '@react-navigation/native';
import { format } from 'date-fns';

interface Props {
	navigation: NavigationProp<ParamListBase>;
}

const EmptyComponent = () => (
	<View style={styles.emptyWrap}>
		<Image source={require('../../assets/icons/empty.png')} style={styles.emptyImg} />
		<Text style={styles.emptyTitle}>No planner yet</Text>
		<Text style={styles.emptyText}>Tap “Add Case” to create your first one.</Text>
	</View>
);

const HomeScreen = ({ navigation }: Props) => {
	const { planners, deletePlanner, updatePlanner } = useAppContext();
	const [modalVisible, setModalVisible] = useState<boolean>(false);
	const [modalPlanner, setModalPlanner] = useState<Planner | null>(null);
	const [modalName, setModalName] = useState<string>('');
	const [modalText, setModalText] = useState<string>('');
	const [searchPlanner, setSearchPlanner] = useState<string>('');
	const [selectStatus, setSelectStatus] = useState<string>('All');

	const searchValue = useMemo(() =>
		planners.filter(item =>
			item.name.toLowerCase().includes(searchPlanner.toLowerCase())
		),
		[planners, searchPlanner]
	);

	const displayedData = useMemo(() =>
		selectStatus === 'finish'
			? searchValue.filter(item => item.status === true)
			: searchValue,
		[searchValue, selectStatus]
	);

	const newDate = format(new Date(), 'yyyy.MM.dd');

	const handleStatus = (item: string) => {
		setSelectStatus(item)
	};

	// console.log(selectStatus)

	const openModal = useCallback((item: Planner) => {
		setModalVisible(true);
		setModalPlanner(item);
		setModalName(item.name);
		setModalText(item.description)
	}, [])

	const handleUpdate = useCallback(() => {
		if (!modalPlanner) return;
		const nextName = modalName.trim();
		if (!nextName) return;

		updatePlanner({ name: nextName, description: modalText }, modalPlanner.id);
		setModalVisible(false);
		setModalPlanner(null);
		setModalName('');
		setModalText('')
	}, [modalName, modalPlanner, updatePlanner, modalText]);

	return (
		<LinearGradient colors={[colors.bg, colors.bg2]} style={styles.container}>
			<View style={styles.blobTop} />
			<View style={styles.blobBottom} />
			<SafeAreaView style={styles.container}>
				<View style={styles.header}>
					<View style={styles.wrapperDate}>
						<Text style={styles.textDate}>{newDate}</Text>
					</View>
					<TouchableOpacity
						onPress={() => navigation.navigate('AddPlanner')}
						style={styles.addBtn}>
						<Text style={styles.addBtnText}>Add case</Text>
					</TouchableOpacity>
				</View>
				<TextInput
					style={styles.input}
					value={searchPlanner}
					onChangeText={setSearchPlanner}
					placeholder="Search name"
					placeholderTextColor={colors.textMuted}
					autoFocus
				/>
				<View style={styles.wrapperButton}>
					<TouchableOpacity
						onPress={() => handleStatus('finish')}
						style={[styles.actionBtn, selectStatus === 'finish' && styles.actionBtnActive]}>
						<Text style={[styles.actionBtnText, selectStatus === 'finish' && styles.actionBtnTextActive]}>Finish</Text>
					</TouchableOpacity>
					<TouchableOpacity
						onPress={() => handleStatus('all')}
						style={[styles.actionBtn, selectStatus === 'all' && styles.actionBtnActive]}>
						<Text style={[styles.actionBtnText, selectStatus === 'all' && styles.actionBtnTextActive]}>All</Text>
					</TouchableOpacity>
				</View>
				{displayedData &&
					<FlatList
						data={displayedData}
						keyExtractor={item => item.id}
						renderItem={({ item }) => <PlannerCard planner={item} navigation={navigation} openModal={() => openModal(item)} />}
						contentContainerStyle={styles.gamesList}
						ListEmptyComponent={<EmptyComponent />}
					/>
				}
				{modalPlanner &&
					<ModalPlanner
						visible={modalVisible}
						onClose={() => {
							setModalVisible(false);
							setModalPlanner(null);
							setModalName('');
							setModalText('')
						}}
						planner={modalPlanner}
						value={modalName}
						description={modalText}
						onSave={handleUpdate}
						onChangeName={setModalName}
						onChangeText={setModalText}
						handleDeletePlanner={() => {
							deletePlanner(modalPlanner.id);
							setModalVisible(false);
							setModalPlanner(null);
							setModalName('');
							setModalText('')
						}}
					/>
				}
			</SafeAreaView>
		</LinearGradient>
	);
};

const styles = StyleSheet.create({
	container: {
		flex: 1,
	},
	safe: {
		flex: 1,
	},
	header: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
		padding: 20,
	},
	input: {
		backgroundColor: colors.surfaceAlt,
		borderRadius: 12,
		padding: 12,
		color: colors.text,
		fontSize: 16,
		marginBottom: 20,
	},
	wrapperButton: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between',
		paddingVertical: 10,
		paddingHorizontal: 20,
		backgroundColor: '#4c4c4c',
		marginBottom: 10
	},
	actionBtn: {
		backgroundColor: colors.black,
		width: 180,
		alignItems: 'center',
		justifyContent: 'center',
		borderRadius: 40,
		padding: 10
	},
	actionBtnText: {
		color: colors.text,
		fontSize: 18,
	},
	actionBtnActive: {
		backgroundColor: colors.primary,
		width: 180,
		alignItems: 'center',
		justifyContent: 'center',
		borderRadius: 40,
		padding: 10
	},
	actionBtnTextActive: {
		color: colors.textDark,
		fontSize: 18,
		fontWeight: 700
	},
	wrapperDate: {
		backgroundColor: colors.bg2,
		paddingVertical: 8,
		paddingHorizontal: 16,
		borderRadius: 20,
		borderColor: colors.white,
		borderWidth: 1,
	},
	textDate: {
		fontSize: 16,
		color: colors.white,
	},
	title: {
		fontSize: 24,
		fontWeight: 'bold',
		color: colors.text,
	},
	addBtn: {
		backgroundColor: colors.primary,
		paddingVertical: 8,
		paddingHorizontal: 16,
		borderRadius: 20,
		borderColor: colors.black,
		borderWidth: 1,
	},
	addBtnText: {
		color: colors.textDark,
		fontWeight: '600',
		fontSize: 18
	},
	subHeader: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
		padding: 20,
	},
	subtitle: {
		fontSize: 20,
		fontWeight: '600',
		color: colors.text,
		width: 140,
	},
	gamesList: {
		paddingHorizontal: 16,
		paddingBottom: 80,
	},
	emptyWrap: {
		alignItems: 'center',
		paddingVertical: 30,
	},
	emptyImg: {
		width: 120,
		height: 120,
		resizeMode: 'contain',
		marginBottom: 12,
		tintColor: colors.white
	},
	emptyTitle: {
		fontSize: 18,
		fontWeight: '800',
		color: '#fff',
	},
	emptyText: {
		marginTop: 6,
		fontSize: 13,
		fontWeight: '600',
		color: '#FFFFFFAA',
		textAlign: 'center',
	},
	blobTop: {
		position: "absolute",
		top: -100,
		right: -40,
		width: 220,
		height: 220,
		borderRadius: 110,
		backgroundColor: "#B0B32533",
	},
	blobBottom: {
		position: "absolute",
		bottom: -130,
		left: -50,
		width: 260,
		height: 260,
		borderRadius: 130,
		backgroundColor: "#3A8F5A22",
	},
});

export default HomeScreen;
