import { ElMessage, ElMessageBox } from 'element-plus'
import { WarningFilled } from '@element-plus/icons-vue'
import { Swall } from '@/utils/common'
import processApi from '@/api/flw/processApi'

export function errorListAlert(errorList) {
	ElMessageBox({
		confirmButtonText: '确定',
		customStyle: {
			'--el-messagebox-width': '550px'
		},
		message: () => {
			return (
				<>
					<div class="flex items-center mt-3 mb-2">
						<el-icon style="font-size: 28px;color: #e6a23c; margin-right: 12px">
							<WarningFilled />
						</el-icon>
						<div class="text-[16px] font-[600] text-[#000]">
							以下导入数据无法在系统中查询到，导入失败请核实后，
							<br />
							请检查以下人员或资质是否在系统中存档！并尝试重新导入。
						</div>
					</div>
					<el-table data={errorList} border style="width: 100%" height="150">
						<el-table-column type="index" width="60" align="center" label="序号" />
						<el-table-column prop="name" label="人员姓名" />
						<el-table-column prop="idNumber" label="身份证号" />
						<el-table-column prop="errMsg" label="错误提示" />
					</el-table>
				</>
			)
		}
	})
}

export function useQuaColumns({ del, isCreate = false }) {
	const startColumn = ref([
		{
			label: 'id',
			prop: 'id',
			hidden: true
		},
		{
			label: '资质用途',
			prop: 'useName',
			fixed: 'left'
		},
		{
			label: '人员姓名',
			prop: 'name',
			fixed: 'left'
		},
		{
			label: '身份证号码',
			prop: 'idNumber',
			fixed: 'left'
		},
		{
			label: '使用资质名称',
			prop: 'certType',
			fixed: 'left'
		}
	])
	const endColumn = ref([
		{
			label: '在职状态',
			prop: 'userStatus',
			render: (h, scope) => {
				return <el-tag type={scope.row.userStatus == '在职' ? 'primary' : 'danger'}>{scope.row.userStatus}</el-tag>
			}
		},
		{
			label: '审批状态',
			prop: 'applyStatus',
			hidden: isCreate,
			notExport: isCreate,
			width: 90,
			render: (h, scope) => {
				return (
					<el-tag type={scope.row.applyStatus == '1' ? 'success' : 'danger'}>
						{scope.row.applyStatus == '1' ? '已完结' : '审核中'}
					</el-tag>
				)
			}
		},
		{
			label: '工资发放状态',
			prop: 'gzStatus',
			render: (h, scope) => {
				return <el-tag type={scope.row.gzStatus == '正常' ? 'success' : 'danger'}>{scope.row.gzStatus}</el-tag>
			}
		},
		{
			label: '社保缴纳状态',
			prop: 'insStatus',
			width: 100,
			render: (h, scope) => {
				return <el-tag type={scope.row.insStatus == '正常缴纳' ? 'success' : 'danger'}>{scope.row.insStatus}</el-tag>
			}
		},
		{
			label: '公积金缴纳状态',
			prop: 'gjjStatus',
			width: 100,
			render: (h, scope) => {
				return <el-tag type={scope.row.gjjStatus == '正常缴纳' ? 'success' : 'danger'}>{scope.row.gjjStatus}</el-tag>
			}
		},
		{
			label: '工资发放单位',
			prop: 'gzFfUnit'
		},
		{
			label: '社保发放单位',
			prop: 'insFfUnit'
		},
		{
			label: '公积金发放单位',
			prop: 'gjjFfUnit',
			width: 90
		},
		{
			label: '预警状态',
			prop: 'warnStatus',
			fixed: 'right',
			width: 110,
			render: (h, scope) => {
				return (
					<el-tag type={scope.row.warnStatus == '非正常预警' ? 'danger' : 'success'}>{scope.row.warnStatus}</el-tag>
				)
			}
		},
		{
			label: '使用状态',
			prop: 'useStatus',
			fixed: 'right',
			hidden: isCreate,
			notExport: !isCreate,
			width: 100,
			render: (h, scope) => {
				return (
					<el-tag type={scope.row.useStatus == '已完结' ? 'success' : 'danger'}>
						{scope.row.useStatus || '进行中'}
					</el-tag>
				)
			}
		},
		{
			label: '操作',
			prop: 'controls',
			width: 100,
			fixed: 'right',
			notExport: true,
			render: (h, scope) => {
				if (isCreate || hasPerm('PERSONUSE_DEL')) {
					return (
						<ElButton size="small" type="danger" onClick={() => del(scope.row.id)}>
							删除
						</ElButton>
					)
				}
			}
		}
	])
	const ColumnA = ref([
		...startColumn.value,
		{
			label: '级别',
			prop: 'level',
			notExport: !isCreate
		},
		{
			label: '专业',
			prop: 'major',
			notExport: !isCreate,
			width: 110
		},
		{
			label: '证书编号',
			prop: 'certNo',
			notExport: !isCreate
		},
		{
			label: '有效期',
			prop: 'validity',
			notExport: !isCreate
		},
		{
			label: '注册单位',
			prop: 'unit',
			notExport: !isCreate,
			width: 110
		},
		{
			label: '所在单位名称',
			prop: 'empDeptName',
			notExport: !isCreate
		},
		...endColumn.value
	])
	const ColumnB = ref([
		...startColumn.value,
		{
			label: '专业名称',
			prop: 'major',
			notExport: !isCreate
		},
		{
			label: '证书编号',
			prop: 'certNo',
			notExport: !isCreate
		},
		{
			label: '授予（批准）时间',
			prop: 'certSealNo',
			notExport: !isCreate
		},
		{
			label: '发证单位',
			prop: 'unit',
			notExport: !isCreate
		},
		{
			label: '所在单位名称',
			prop: 'empDeptName',
			notExport: !isCreate
		},
		{
			label: '发证日期',
			prop: 'issueDate',
			notExport: !isCreate
		},
		...endColumn.value
	])
	const ColumnC = ref([
		...startColumn.value,
		{
			label: '类别/工种',
			prop: 'level',
			notExport: !isCreate
		},
		{
			label: '证书编号',
			prop: 'certNo',
			notExport: !isCreate
		},
		{
			label: '有效期',
			prop: 'validity',
			notExport: !isCreate
		},
		{
			label: '发证单位',
			prop: 'unit',
			notExport: !isCreate
		},
		{
			label: '证书所在单位',
			prop: 'certUnit',
			notExport: !isCreate
		},
		{
			label: '所在单位名称',
			prop: 'empDeptName',
			notExport: !isCreate
		},
		...endColumn.value
	])
	return {
		ColumnA,
		ColumnB,
		ColumnC
	}
}
