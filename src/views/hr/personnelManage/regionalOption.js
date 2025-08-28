export default {
	recordOption: {
		title: {
			text: '区域经济修正系数与GDP数值比较',
			left: 'center',
			top: '3%'
		},
		tooltip: {
			trigger: 'axis'
		},
		grid: {
			left: '3%',
			right: '4%',
			bottom: '17%',
			containLabel: true
		},
		legend: {
			show: true,
			bottom: '0'
		},
		xAxis: {
			type: 'category',
			// boundaryGap: false,
			data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
			axisLabel: {
				rotate: 45
			},
			offset: 0
		},
		yAxis: [
			{
				type: 'value'
			},
			{
				type: 'value'
			}
		],
		dataZoom: [
			{
				type: 'inside',
				start: 0,
				end: 100,
				xAxisIndex: [0]
			}
		],
		series: [
			{
				name: '分公司上一年度所在市GDP（万亿元）',
				type: 'line',
				yAxisIndex: 0, // 使用第一个 y 轴
				data: [120, 132, 101, 134, 90, 230, 210]
			},
			{
				name: '区域经济修正系数',
				type: 'line',
				yAxisIndex: 1, // 使用第二个 y 轴
				data: [1, 0.95, 0.9, 0.65, 0.5, 0.4, 0.3]
			}
		]
	}
}
