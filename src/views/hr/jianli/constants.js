export const academicOptions = [
	{ value: '本科', label: '本科' },
	{ value: '硕士', label: '硕士' },
	{ value: '博士', label: '博士' }
]

// 简历初筛状态字典
export const optionsChushai = ref([
	{ value: '4', label: '待面试' },
	{ value: '5', label: '已通知面试' },
	{ value: '6', label: '未到面' },
	{ value: '8', label: '待发Offer' },
	{ value: '9', label: '已接收Offer' },
	{ value: '10', label: '已拒绝Offer' }
])

// 简历部门状态字典
export const optionsDept = ref([
	{ value: '1', label: '投递成功' },
	{ value: '2', label: '不合格' },
	{ value: '3', label: '已推送部门' },
	{ value: '4', label: '待面试' },
	{ value: '5', label: '已通知面试' },
	{ value: '6', label: '未到面' },
	{ value: '7', label: '中止' },
	{ value: '8', label: '待发Offer' },
	{ value: '9', label: '已接收Offer' },
	{ value: '10', label: '已拒绝Offer' }
])

export const jobCateOptions = ref([
	{ value: '科研领域', label: '科研领域' },
	{ value: '数字信息领域', label: '数字信息领域' },
	{ value: '水利水电领域', label: '水利水电领域' },
	{ value: '新能源领域', label: '新能源领域' },
	{ value: '测绘地理信息领域', label: '测绘地理信息领域' },
	{ value: '工程总承包领域', label: '工程总承包领域' },
	{ value: '建筑市政领域', label: '建筑市政领域' },
	{ value: '职能管理类', label: '职能管理类' }
])

export const optionsJianli = ref([
	{ value: '1', label: '投递成功' },
	{ value: '2', label: '不合格' },
	{ value: '3', label: '已推送部门' },
	{ value: '7', label: '中止' }
])

export const sexOptions = ref([
	{ value: '男', label: '男' },
	{ value: '女', label: '女' }
])

export const sourceOptions = [
	{ value: '校园宣讲会', label: '校园宣讲会' },
	{ value: '校园招聘专场', label: '校园招聘专场' },
	{ value: 'BOSS直聘', label: 'BOSS直聘' },
	{ value: '前程无忧', label: '前程无忧' },
	{ value: '智联招聘', label: '智联招聘' },
	{ value: '拉钩', label: '拉钩' },
	{ value: '猎聘', label: '猎聘' },
	{ value: '内推', label: '内推' },
	{ value: '其他', label: '其他' }
]

// 导入校招简历 Excel
export const resumeColumns = [
	{
		label: '姓名',
		prop: 'name'
	},
	{
		label: '电话',
		prop: 'phone'
	},
	{
		label: '岗位类别',
		prop: 'postType'
	},
	{
		label: '应聘岗位',
		prop: 'applyPost'
	},
	{
		label: '学校',
		prop: 'school'
	},
	{
		label: '学历',
		prop: 'education'
	},
	{
		label: '专业',
		prop: 'major'
	},
	{
		label: '应聘信息来源',
		prop: 'infoResource'
	}
]

export const resumeObj = {
	姓名: 'name',
	电话: 'phone',
	岗位类别: 'postType',
	应聘岗位: 'applyPost',
	学校: 'school',
	学历: 'education',
	专业: 'major',
	应聘信息来源: 'infoResource'
}
