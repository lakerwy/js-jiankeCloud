import moment from 'moment'
import { export_json_to_excel } from '@/utils/export2Excel'
/**
 * @author zgj
 * @description 表格操作方法封装
 * @param {Function} [api] - 获取表格数据的API方法
 * @param {Object} [initParam={}] - 数据获取的初始化参数
 * @param {Function} [handlePageData] - 处理后台返回数据的回调函数
 * @param {Function} [handleError] - 处理请求错误的回调函数
 */
const useTable = (api, initParam = {}, handlePageData, handleError) => {
	/**
	 * @typedef {Object} 表格状态
	 * @property {Array} tableData - 表格数据
	 * @property {Object} pageParams - 分页信息
	 * @property {number} pageParams.current - 当前页码
	 * @property {number} pageParams.size - 每页显示条数
	 * @property {number} pageParams.total - 总条数
	 * @property {Object} searchParam - 搜索参数
	 * @property {Object} totalParam - 搜索与分页组合参数-控制页数与搜索
	 */
	const state = reactive({
		tableData: [],
		pageParams: {
			current: 1,
			size: 10,
			total: 0
		},
		searchParam: {
			searchKey: ''
		},
		get totalParam() {
			return {
				...state.pageParams,
				...state.searchParam
			}
		}
	})
	const getTableList = async (noCachePageParam) => {
		if (!api) return
		try {
			const params = Object.assign({}, state.totalParam, initParam, noCachePageParam)
			const response = await api(params)
			if (response.code === 200) {
				const data = handlePageData ? handlePageData(response.data) : response.data
				if (noCachePageParam) return data.records
				state.tableData = data.records
				const { current, size, total } = data
				updatePageable({ current, size, total })
			} else {
				if (handleError) handleError(response)
			}
		} catch (error) {
			if (handleError) handleError(error)
		}
	}
	const updatePageable = (pageParams) => {
		Object.assign(state.pageParams, pageParams)
	}
	/**
	 * @description 执行搜索
	 */
	const search = (searchKey) => {
		state.pageParams.current = 1
		state.searchParam.searchKey = searchKey
		getTableList()
	}
	/**
	 * @description 重置搜索
	 */
	const reset = (initSearchParams) => {
		state.pageParams.current = 1
		// 如果需要传递初始搜索条件, 在这里进行修改
		if (initSearchParams) {
			state.searchParam = { ...initSearchParams }
		} else {
			state.searchParam = {}
		}
		getTableList()
	}

	/**
	 * @description 处理每页显示条数改变
	 * @param {number} val - 新的每页显示条数
	 */
	const handleSizeChange = (val) => {
		state.pageParams.current = 1
		state.pageParams.size = val
		return getTableList()
	}

	/**
	 * @description 处理当前页改变
	 * @param {number} val - 新的当前页码
	 */
	const handleCurrentChange = (val) => {
		state.pageParams.current = val
		return getTableList()
	}
	/**
	 * @param {Array} columns 表格的列
	 * @param {Function} handleData 数据处理
	 */
	const toExcel = async (columns = [], handleData) => {
		const tableData = await getTableList({ size: 1000, current: 1 })
		let excellData = handleData ? handleData(tableData, state.tableData) : tableData
		const props = []
		const label = []
		columns.forEach((item) => {
			if (!item.notExport) {
				props.push(item.prop)
				label.push(item.label)
			}
		})
		const dictMap = {}
		const data = excellData.map((v) => props.map((j) => (dictMap[j] ? dictMap[j](v, j, v[j]) : v[j])))
		export_json_to_excel({
			header: label,
			data,
			filename: `Excel-${moment().format('YYYYMMDD')}`
		})
	}
	return {
		state,
		getTableList,
		handleSizeChange,
		handleCurrentChange,
		toExcel,
		search,
		reset
	}
}

export default useTable
