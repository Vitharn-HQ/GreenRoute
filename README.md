> **Labs audit status: demonstration only.** Sample route optimization only; no live traffic, GPS or verified emissions savings. Backend-dependent prototype: frontend requests local FastAPI endpoints; no external system integrations. See [audit and run instructions](docs/LABS_AUDIT.md) for tested capabilities and limitations. Historical feature descriptions below are design ambitions, not validated product claims.

# 🚚 GreenRoute

![Python](https://img.shields.io/badge/Python-3.9+-blue.svg)
![FastAPI](https://img.shields.io/badge/FastAPI-0.109-green.svg)
![React](https://img.shields.io/badge/React-18.2-cyan.svg)
![Logistics](https://img.shields.io/badge/Green-Logistics-green.svg)
![License](https://img.shields.io/badge/License-MIT-emerald.svg)

**Carbon-Efficient Delivery Route Optimizer** - AI-powered sustainable logistics routing

## 🎯 Features

- **Carbon-Aware Routing**: Minimize CO2 emissions
- **Real-Time Traffic**: Live traffic integration
- **Fleet Management**: Multi-vehicle optimization
- **Emission Tracking**: Carbon footprint monitoring
- **Cost Optimization**: Balance cost and sustainability
- **Sustainability Reports**: Environmental impact analytics

## 🏗️ Architecture

```mermaid
graph TB
    A[Traffic Data] --> B[Route Optimizer]
    B --> C[Carbon Calculator]
    C --> D[Dispatch System]
    D --> E[Fleet Manager]
    C --> F[Emission Reports]
```

## 🚀 Installation

### Prerequisites
- Python 3.9+
- Node.js 18+
- Git
- Traffic data API access

### Backend Setup

```bash
cd backend
pip install -r requirements.txt
python main.py
```

Backend runs on `http://localhost:8012`

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:3012`

## 📊 Tech Stack

### Frontend
- **React 18.2** - UI Framework
- **Framer Motion** - Animations
- **Lucide React** - Icons
- **Recharts** - Data Visualization
- **Axios** - HTTP Client

### Backend
- **FastAPI** - Web Framework
- **NetworkX** - Graph Algorithms
- **NumPy** - Numerical Computing
- **Uvicorn** - ASGI Server
- **Pydantic** - Data Validation

### Optimization
- **Dijkstra's Algorithm** - Shortest path
- **Carbon Models** - Emission calculation
- **Traffic Data** - Real-time integration
- **Multi-Objective** - Balanced optimization
- **Fleet Management** - Vehicle tracking

## 📡 API Endpoints

### `GET /routes`
Get all delivery routes

**Response:**
```json
[
  {
    "id": 1,
    "origin": "Warehouse A",
    "destination": "Distribution Center 1",
    "stops": 8,
    "vehicles": 3,
    "distance": 45,
    "co2": 120,
    "optimized": false
  }
]
```

### `POST /optimize`
Optimize a specific route

**Request:**
```json
{
  "route_id": 1
}
```

**Response:**
```json
{
  "success": true,
  "route_id": 1,
  "optimization": {
    "original_co2": 120,
    "optimized_co2": 95,
    "co2_savings": 25,
    "distance_savings": 8
  }
}
```

### `GET /carbon`
Get carbon emission statistics

**Response:**
```json
{
  "co2_saved": 2450,
  "distance_saved": 890,
  "fuel_saved": 320,
  "routes_optimized": 156,
  "trees_equivalent": 112
}
```

### `GET /network`
Get road network status

**Response:**
```json
{
  "total_nodes": 8,
  "total_edges": 8,
  "traffic_congestion": 0.45,
  "road_closures": 1,
  "weather_impact": "Light"
}
```

## 🚗 Supported Vehicles

- **Diesel Trucks**: Standard emission model
- **Electric Vehicles**: Zero-emission routing
- **Hybrid Vehicles**: Reduced emission model
- **Natural Gas**: Alternative fuel routing
- **Autonomous**: Self-driving optimization

## 📈 Performance Metrics

- **Carbon Reduction**: 15-30%
- **Distance Savings**: 10-20%
- **Fuel Efficiency**: 12-25%
- **Optimization Time**: <5 seconds
- **Route Accuracy**: 95%
- **Fleet Coverage**: 1000+ vehicles

## 🌱 Environmental Impact

- **CO2 Reduction**: 2,450 kg/month
- **Fuel Savings**: 320 L/month
- **Tree Equivalent**: 112 trees
- **Noise Pollution**: Reduced
- **Air Quality**: Improved
- **Net-Zero**: Support for targets

## 💰 Economic Benefits

- **Cost Savings**: 15-25% fuel
- **Efficiency**: 10-20% faster
- **Maintenance**: Extended life
- **Regulatory**: Compliance
- **Brand Value**: Sustainability

## 🔮 Future Roadmap

- [ ] AI traffic prediction
- [ ] Electric fleet
- [ ] Autonomous vehicles
- [ ] Carbon credits
- [ ] Smart cities
- [ ] Drone delivery

## 📜 Standards Compliance

- **ISO 14001**: Environmental management
- **GHG Protocol**: Carbon accounting
- **EPA**: Emission compliance
- **EU Green Deal**: Sustainability
- **Local**: Regional compliance

## 🤝 Contributing

This is an academic project for final-year engineering students. For production deployment, integrate with actual traffic data providers and implement full carbon emission models.

## 📄 License

MIT License - See LICENSE file for details

## 👥 Team

Vitarn-HQ Project Factory - Elite Batch (71-80)

---

**Built with 🚚 for sustainable logistics**
