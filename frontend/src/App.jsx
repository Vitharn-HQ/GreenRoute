import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Truck, Leaf, MapPin, Clock, TrendingDown, Route, Zap, AlertCircle } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar } from 'recharts'
import axios from 'axios'

const API_URL = (import.meta.env.VITE_API_URL || 'http://127.0.0.1:8012').replace(/\/$/, '')

function App() {
  const [apiError, setApiError] = useState(false)
  const [routes, setRoutes] = useState([])
  const [carbonData, setCarbonData] = useState(null)
  const [optimizing, setOptimizing] = useState(false)

  useEffect(() => {
    fetchRoutes()
    fetchCarbonData()
  }, [])

  const fetchRoutes = async () => {
    try {
      const response = await axios.get(`${API_URL}/routes`)
      setRoutes(response.data)
    } catch (error) {
      setApiError(true)
      console.error('Failed to fetch routes:', error)
    }
  }

  const fetchCarbonData = async () => {
    try {
      const response = await axios.get(`${API_URL}/carbon`)
      setCarbonData(response.data)
    } catch (error) {
      setApiError(true)
      console.error('Failed to fetch carbon data:', error)
    }
  }

  const optimizeRoute = async (routeId) => {
    setOptimizing(true)
    try {
      await axios.post(`${API_URL}/optimize`, { route_id: routeId })
      fetchRoutes()
      fetchCarbonData()
    } catch (error) {
      setApiError(true)
      console.error('Optimization failed:', error)
    } finally {
      setOptimizing(false)
    }
  }

  const carbonSavingsData = [
    { month: 'Jan', baseline: 120, optimized: 95 },
    { month: 'Feb', baseline: 115, optimized: 88 },
    { month: 'Mar', baseline: 130, optimized: 92 },
    { month: 'Apr', baseline: 125, optimized: 85 },
    { month: 'May', baseline: 140, optimized: 90 },
    { month: 'Jun', baseline: 135, optimized: 82 }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0f] via-[#0d1117] to-[#0a0a0f]">
      <div className="demo-notice" role="status" aria-live="polite"><strong>Local demo · synthetic data.</strong> Sample route optimization only; no live traffic, GPS or verified emissions savings.</div>
      {apiError && <div className="demo-notice" role="alert">Local API unavailable or request failed. Start the documented backend and retry. <button type="button" onClick={() => window.location.reload()}>Retry</button></div>}
      {/* Header */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="border-b border-green-500/20 bg-[#0a0a0f]/80 backdrop-blur-xl"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Truck className="w-8 h-8 text-green-400" />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
              GreenRoute
            </h1>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <Leaf className="w-4 h-4 text-green-400" />
            <span>Carbon-Efficient Logistics</span>
          </div>
        </div>
      </motion.header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12"
        >
          <div className="bg-gradient-to-br from-green-500/10 to-green-500/5 border border-green-500/20 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Leaf className="w-5 h-5 text-green-400" />
              <span className="text-gray-400 text-sm">CO2 Saved</span>
            </div>
            <p className="text-3xl font-bold text-green-400">{carbonData?.co2_saved || 0} kg</p>
          </div>
          <div className="bg-gradient-to-br from-emerald-500/10 to-emerald-500/5 border border-emerald-500/20 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <TrendingDown className="w-5 h-5 text-emerald-400" />
              <span className="text-gray-400 text-sm">Distance Saved</span>
            </div>
            <p className="text-3xl font-bold text-emerald-400">{carbonData?.distance_saved || 0} km</p>
          </div>
          <div className="bg-gradient-to-br from-lime-500/10 to-lime-500/5 border border-lime-500/20 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Zap className="w-5 h-5 text-lime-400" />
              <span className="text-gray-400 text-sm">Fuel Saved</span>
            </div>
            <p className="text-3xl font-bold text-lime-400">{carbonData?.fuel_saved || 0} L</p>
          </div>
          <div className="bg-gradient-to-br from-teal-500/10 to-teal-500/5 border border-teal-500/20 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Route className="w-5 h-5 text-teal-400" />
              <span className="text-gray-400 text-sm">Routes Optimized</span>
            </div>
            <p className="text-3xl font-bold text-teal-400">{carbonData?.routes_optimized || 0}</p>
          </div>
        </motion.div>

        {/* Active Routes */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-[#0d1117] to-[#0a0a0f] border border-green-500/20 rounded-2xl p-8 mb-8"
        >
          <h2 className="text-xl font-semibold mb-6 text-green-400">Active Delivery Routes</h2>
          <div className="space-y-4">
            {routes.map((route) => (
              <motion.div
                key={route.id}
                whileHover={{ scale: 1.01 }}
                className="bg-[#0a0a0f]/50 border border-green-500/20 rounded-xl p-6"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <MapPin className="w-5 h-5 text-green-400" />
                      <span className="font-semibold">{route.origin} → {route.destination}</span>
                      <span className={`px-2 py-1 text-xs rounded-full ${route.optimized ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                        {route.optimized ? 'Optimized' : 'Standard'}
                      </span>
                    </div>
                    <p className="text-gray-400 text-sm">{route.stops} stops • {route.vehicles} vehicles</p>
                  </div>
                  <div className="text-right ml-4">
                    <p className="text-sm text-gray-400">CO2 Emission</p>
                    <p className="text-2xl font-bold text-green-400">{route.co2} kg</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex-1 bg-gray-800 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full transition-all"
                      style={{ width: `${route.progress}%` }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-400">{route.progress}%</span>
                  <button
                    onClick={() => optimizeRoute(route.id)}
                    disabled={optimizing}
                    className="px-4 py-2 bg-green-500/20 border border-green-500/40 rounded-lg text-green-400 text-sm hover:bg-green-500/30 transition-colors disabled:opacity-50"
                  >
                    Optimize
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Carbon Savings Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-[#0d1117] to-[#0a0a0f] border border-green-500/20 rounded-2xl p-8"
        >
          <h2 className="text-xl font-semibold mb-6 text-green-400">Carbon Savings Trend</h2>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={carbonSavingsData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1a1a2e" />
              <XAxis dataKey="month" stroke="#4a5568" />
              <YAxis stroke="#4a5568" />
              <Tooltip contentStyle={{ backgroundColor: '#0a0a0f', border: '1px solid #10b981' }} />
              <Area type="monotone" dataKey="baseline" stroke="#64748b" fill="#64748b" fillOpacity={0.3} name="Baseline (kg)" />
              <Area type="monotone" dataKey="optimized" stroke="#10b981" fill="#10b981" fillOpacity={0.3} name="Optimized (kg)" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>
      </main>
    </div>
  )
}

export default App
