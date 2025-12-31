import React, { useState } from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { TrendingUp, TrendingDown, DollarSign, Package, Users, Globe, Factory, AlertTriangle, Target, Award } from 'lucide-react';

const ATADDashboard = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('Q4 2024');
  const [selectedView, setSelectedView] = useState('overview');

  const financialData = [
    { month: 'Jul', revenue: 18.2, profit: 2.1, margin: 11.5 },
    { month: 'Aug', revenue: 21.5, profit: 2.8, margin: 13.0 },
    { month: 'Sep', revenue: 19.8, profit: 2.4, margin: 12.1 },
    { month: 'Oct', revenue: 23.4, profit: 3.2, margin: 13.7 },
    { month: 'Nov', revenue: 25.1, profit: 3.5, margin: 13.9 },
    { month: 'Dec', revenue: 27.3, profit: 4.0, margin: 14.6 }
  ];

  const marketSegmentData = [
    { segment: 'Domestic', value: 52, revenue: 142.5 },
    { segment: 'Export - ASEAN', value: 28, revenue: 76.8 },
    { segment: 'Export - Other Asia', value: 12, revenue: 32.9 },
    { segment: 'Export - Global', value: 8, revenue: 21.9 }
  ];

  const productMixData = [
    { name: 'PEB', value: 35, revenue: 96.0 },
    { name: 'Heavy Steel', value: 30, revenue: 82.3 },
    { name: 'Advanced Steel', value: 25, revenue: 68.6 },
    { name: 'Light Steel', value: 10, revenue: 27.4 }
  ];

  const capacityData = [
    { factory: 'Long An', capacity: 60000, utilized: 54200, utilization: 90.3 },
    { factory: 'Dong Nai P1&2', capacity: 100000, utilized: 88500, utilization: 88.5 },
    { factory: 'Dong Nai P3', capacity: 56000, utilized: 42800, utilization: 76.4 }
  ];

  const projectPipelineData = [
    { stage: 'Bidding', count: 23, value: 385.2 },
    { stage: 'Awarded', count: 12, value: 428.7 },
    { stage: 'In Progress', count: 34, value: 892.5 },
    { stage: 'Near Completion', count: 18, value: 356.8 }
  ];

  const marketTrendData = [
    { quarter: 'Q1 23', domestic: 145, export: 98, total: 243 },
    { quarter: 'Q2 23', domestic: 158, export: 112, total: 270 },
    { quarter: 'Q3 23', domestic: 162, export: 125, total: 287 },
    { quarter: 'Q4 23', domestic: 171, export: 138, total: 309 },
    { quarter: 'Q1 24', domestic: 168, export: 145, total: 313 },
    { quarter: 'Q2 24', domestic: 182, export: 158, total: 340 },
    { quarter: 'Q3 24', domestic: 189, export: 172, total: 361 },
    { quarter: 'Q4 24', domestic: 196, export: 189, total: 385 }
  ];

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

  const kpiData = [
    { 
      title: 'Total Revenue', 
      value: '385.2M USD', 
      change: '+18.3%', 
      trend: 'up',
      icon: DollarSign,
      target: '400M USD'
    },
    { 
      title: 'Net Profit Margin', 
      value: '13.7%', 
      change: '+1.2pp', 
      trend: 'up',
      icon: TrendingUp,
      target: '14.5%'
    },
    { 
      title: 'Total Tonnage', 
      value: '185,500 MT', 
      change: '+12.8%', 
      trend: 'up',
      icon: Package,
      target: '200,000 MT'
    },
    { 
      title: 'Active Projects', 
      value: '87', 
      change: '+5', 
      trend: 'up',
      icon: Factory,
      target: '90'
    },
    { 
      title: 'Export Share', 
      value: '48%', 
      change: '+3pp', 
      trend: 'up',
      icon: Globe,
      target: '50%'
    },
    { 
      title: 'Workforce', 
      value: '2,847', 
      change: '+147', 
      trend: 'up',
      icon: Users,
      target: '3,000'
    }
  ];

  const strategicInitiatives = [
    { initiative: 'Kanematsu Partnership Synergies', progress: 78, status: 'on-track', impact: 'High' },
    { initiative: 'Long Thanh Airport Project', progress: 62, status: 'on-track', impact: 'Critical' },
    { initiative: 'Advanced Steel Capability Build', progress: 85, status: 'ahead', impact: 'High' },
    { initiative: 'ASEAN Market Expansion', progress: 71, status: 'on-track', impact: 'High' },
    { initiative: 'ESG & LEED Certification', progress: 92, status: 'ahead', impact: 'Medium' },
    { initiative: 'Digital Transformation', progress: 58, status: 'at-risk', impact: 'High' }
  ];

  const riskMetrics = [
    { risk: 'Steel Price Volatility', level: 'High', trend: 'increasing', mitigation: 'Active' },
    { risk: 'Competition from China', level: 'Medium', trend: 'stable', mitigation: 'Active' },
    { risk: 'FX Exposure (USD/VND)', level: 'Medium', trend: 'increasing', mitigation: 'Hedged' },
    { risk: 'Supply Chain Disruption', level: 'Low', trend: 'decreasing', mitigation: 'Monitored' }
  ];

  const MetricCard = ({ item }) => {
    const Icon = item.icon;
    return (
      <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
        <div className="flex justify-between items-start mb-3">
          <div className="flex items-center gap-3">
            <div className="bg-blue-50 p-3 rounded-lg">
              <Icon className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600 font-medium">{item.title}</p>
              <p className="text-2xl font-bold text-gray-900">{item.value}</p>
            </div>
          </div>
          <div className={`flex items-center gap-1 px-2 py-1 rounded ${
            item.trend === 'up' ? 'bg-green-50' : 'bg-red-50'
          }`}>
            {item.trend === 'up' ? (
              <TrendingUp className="w-4 h-4 text-green-600" />
            ) : (
              <TrendingDown className="w-4 h-4 text-red-600" />
            )}
            <span className={`text-sm font-semibold ${
              item.trend === 'up' ? 'text-green-600' : 'text-red-600'
            }`}>
              {item.change}
            </span>
          </div>
        </div>
        <div className="mt-3 pt-3 border-t border-gray-100">
          <p className="text-xs text-gray-500">Target: <span className="font-semibold text-gray-700">{item.target}</span></p>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mb-8">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">ATAD Executive Dashboard</h1>
            <p className="text-gray-600 mt-1">Real-time Strategic Intelligence & Performance Analytics</p>
          </div>
          <div className="flex gap-3">
            <select 
              className="px-4 py-2 border border-gray-300 rounded-lg bg-white"
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
            >
              <option>Q4 2024</option>
              <option>Q3 2024</option>
              <option>FY 2024</option>
            </select>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
              Export Report
            </button>
          </div>
        </div>
        
        <div className="flex gap-2 mt-6">
          {['overview', 'financial', 'operations', 'strategy', 'risk'].map(view => (
            <button
              key={view}
              onClick={() => setSelectedView(view)}
              className={`px-6 py-2 rounded-lg font-medium capitalize transition-colors ${
                selectedView === view
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              {view}
            </button>
          ))}
        </div>
      </div>

      {selectedView === 'overview' && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {kpiData.map((item, idx) => (
              <MetricCard key={idx} item={item} />
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Revenue & Profit Trend (Million USD)</h3>
              <ResponsiveContainer width="100%" height={280}>
                <AreaChart data={financialData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Area type="monotone" dataKey="revenue" stackId="1" stroke="#0088FE" fill="#0088FE" fillOpacity={0.6} name="Revenue" />
                  <Area type="monotone" dataKey="profit" stackId="2" stroke="#00C49F" fill="#00C49F" fillOpacity={0.6} name="Net Profit" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Revenue by Market Segment</h3>
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie
                    data={marketSegmentData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ segment, value }) => `${segment}: ${value}%`}
                    outerRadius={90}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {marketSegmentData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Product Mix Revenue (Million USD)</h3>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={productMixData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="revenue" fill="#00C49F" name="Revenue" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Project Pipeline by Stage</h3>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={projectPipelineData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="stage" type="category" width={100} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="value" fill="#FFBB28" name="Value (M USD)" />
                  <Bar dataKey="count" fill="#0088FE" name="Count" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </>
      )}

      {selectedView === 'financial' && (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h4 className="font-semibold text-gray-700 mb-2">Q4 2024 Revenue</h4>
              <p className="text-3xl font-bold text-blue-600">135.3M USD</p>
              <p className="text-sm text-green-600 mt-1">+22.1% YoY</p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <h4 className="font-semibold text-gray-700 mb-2">Q4 2024 EBITDA</h4>
              <p className="text-3xl font-bold text-green-600">21.8M USD</p>
              <p className="text-sm text-gray-600 mt-1">16.1% margin</p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <h4 className="font-semibold text-gray-700 mb-2">Cash Position</h4>
              <p className="text-3xl font-bold text-purple-600">45.2M USD</p>
              <p className="text-sm text-green-600 mt-1">+8.3M vs Q3</p>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Multi-Year Revenue & Market Growth</h3>
            <ResponsiveContainer width="100%" height={350}>
              <LineChart data={marketTrendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="quarter" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="domestic" stroke="#0088FE" strokeWidth={2} name="Domestic (M USD)" />
                <Line type="monotone" dataKey="export" stroke="#00C49F" strokeWidth={2} name="Export (M USD)" />
                <Line type="monotone" dataKey="total" stroke="#FF8042" strokeWidth={3} name="Total (M USD)" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </>
      )}

      {selectedView === 'operations' && (
        <>
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Factory Capacity Utilization</h3>
            <div className="space-y-4">
              {capacityData.map((factory, idx) => (
                <div key={idx}>
                  <div className="flex justify-between mb-2">
                    <span className="font-semibold text-gray-700">{factory.factory}</span>
                    <span className="text-sm text-gray-600">
                      {factory.utilized.toLocaleString()} / {factory.capacity.toLocaleString()} MT ({factory.utilization}%)
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-4">
                    <div
                      className={`h-4 rounded-full ${
                        factory.utilization >= 85 ? 'bg-green-500' : 
                        factory.utilization >= 70 ? 'bg-yellow-500' : 'bg-orange-500'
                      }`}
                      style={{ width: `${factory.utilization}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <Award className="w-8 h-8 text-green-600 mb-3" />
              <h4 className="font-semibold text-gray-700 mb-2">Quality Score</h4>
              <p className="text-2xl font-bold text-green-600">98.7%</p>
              <p className="text-xs text-gray-600 mt-1">Target: 98.0%</p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <AlertTriangle className="w-8 h-8 text-blue-600 mb-3" />
              <h4 className="font-semibold text-gray-700 mb-2">Safety Record</h4>
              <p className="text-2xl font-bold text-blue-600">0</p>
              <p className="text-xs text-gray-600 mt-1">Lost Time Incidents</p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <Target className="w-8 h-8 text-purple-600 mb-3" />
              <h4 className="font-semibold text-gray-700 mb-2">On-Time Delivery</h4>
              <p className="text-2xl font-bold text-purple-600">94.2%</p>
              <p className="text-xs text-gray-600 mt-1">Target: 95.0%</p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <Package className="w-8 h-8 text-orange-600 mb-3" />
              <h4 className="font-semibold text-gray-700 mb-2">Order Backlog</h4>
              <p className="text-2xl font-bold text-orange-600">8.2 mo</p>
              <p className="text-xs text-gray-600 mt-1">Healthy pipeline</p>
            </div>
          </div>
        </>
      )}

      {selectedView === 'strategy' && (
        <>
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <h3 className="text-lg font-bold text-gray-900 mb-6">Strategic Initiatives Progress</h3>
            <div className="space-y-6">
              {strategicInitiatives.map((item, idx) => (
                <div key={idx} className="border-b border-gray-200 pb-4 last:border-0">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h4 className="font-semibold text-gray-800">{item.initiative}</h4>
                      <div className="flex gap-3 mt-1">
                        <span className={`text-xs px-2 py-1 rounded ${
                          item.status === 'ahead' ? 'bg-green-100 text-green-700' :
                          item.status === 'on-track' ? 'bg-blue-100 text-blue-700' :
                          'bg-red-100 text-red-700'
                        }`}>
                          {item.status.toUpperCase()}
                        </span>
                        <span className={`text-xs px-2 py-1 rounded ${
                          item.impact === 'Critical' ? 'bg-red-50 text-red-700' :
                          item.impact === 'High' ? 'bg-orange-50 text-orange-700' :
                          'bg-gray-100 text-gray-700'
                        }`}>
                          {item.impact} Impact
                        </span>
                      </div>
                    </div>
                    <span className="text-2xl font-bold text-gray-800">{item.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className={`h-3 rounded-full ${
                        item.status === 'ahead' ? 'bg-green-500' :
                        item.status === 'on-track' ? 'bg-blue-500' :
                        'bg-red-500'
                      }`}
                      style={{ width: `${item.progress}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg shadow-md p-6">
              <h3 className="text-lg font-bold text-blue-900 mb-4">2025 Strategic Goals</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2" />
                  <span className="text-gray-800">Achieve 400M USD revenue (+15% growth)</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2" />
                  <span className="text-gray-800">Reach 50/50 domestic-export balance</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2" />
                  <span className="text-gray-800">Complete Long Thanh Airport Phase 1</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2" />
                  <span className="text-gray-800">Launch 3 new ASEAN market offices</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2" />
                  <span className="text-gray-800">Increase advanced steel mix to 35%</span>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg shadow-md p-6">
              <h3 className="text-lg font-bold text-green-900 mb-4">Kanematsu Partnership Benefits</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-green-600 rounded-full mt-2" />
                  <span className="text-gray-800">Raw material cost reduction: 8-12%</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-green-600 rounded-full mt-2" />
                  <span className="text-gray-800">Access to Japanese quality standards</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-green-600 rounded-full mt-2" />
                  <span className="text-gray-800">New project pipeline: 180M USD potential</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-green-600 rounded-full mt-2" />
                  <span className="text-gray-800">Enhanced governance & risk management</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-green-600 rounded-full mt-2" />
                  <span className="text-gray-800">Technology transfer & automation</span>
                </li>
              </ul>
            </div>
          </div>
        </>
      )}

      {selectedView === 'risk' && (
        <>
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <h3 className="text-lg font-bold text-gray-900 mb-6">Enterprise Risk Dashboard</h3>
            <div className="space-y-4">
              {riskMetrics.map((risk, idx) => (
                <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-800">{risk.risk}</h4>
                    <p className="text-sm text-gray-600 mt-1">Mitigation Status: {risk.mitigation}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className={`px-3 py-1 rounded font-medium ${
                      risk.level === 'High' ? 'bg-red-100 text-red-700' :
                      risk.level === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-green-100 text-green-700'
                    }`}>
                      {risk.level}
                    </span>
                    <span className={`text-sm ${
                      risk.trend === 'increasing' ? 'text-red-600' :
                      risk.trend === 'decreasing' ? 'text-green-600' :
                      'text-gray-600'
                    }`}>
                      {risk.trend === 'increasing' ? '↑' : risk.trend === 'decreasing' ? '↓' : '→'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center gap-3 mb-4">
                <AlertTriangle className="w-6 h-6 text-yellow-600" />
                <h3 className="text-lg font-bold text-gray-900">Action Required</h3>
              </div>
              <ul className="space-y-3">
                <li className="flex items-start gap-3 p-3 bg-yellow-50 rounded">
                  <span className="text-yellow-600 font-bold">!</span>
                  <span className="text-sm text-gray-700">Digital transformation behind schedule - resource reallocation needed</span>
                </li>
                <li className="flex items-start gap-3 p-3 bg-orange-50 rounded">
                  <span className="text-orange-600 font-bold">!</span>
                  <span className="text-sm text-gray-700">Steel prices up 12% - review pricing strategy for Q1 2025 bids</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center gap-3 mb-4">
                <Target className="w-6 h-6 text-blue-600" />
                <h3 className="text-lg font-bold text-gray-900">Key Opportunities</h3>
              </div>
              <ul className="space-y-3">
                <li className="flex items-start gap-3 p-3 bg-blue-50 rounded">
                  <span className="text-blue-600 font-bold">+</span>
                  <span className="text-sm text-gray-700">Vietnam infrastructure boom - 15B USD pipeline through 2027</span>
                </li>
                <li className="flex items-start gap-3 p-3 bg-green-50 rounded">
                  <span className="text-green-600 font-bold">+</span>
                  <span className="text-sm text-gray-700">Renewable energy projects - 3 major wind farm opportunities identified</span>
                </li>
              </ul>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default ATADDashboard;