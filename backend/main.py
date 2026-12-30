from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import time
import random
import numpy as np
import networkx as nx

app = FastAPI(title="GreenRoute API", version="1.0.0")

@app.middleware("http")
async def mark_demo(request, call_next):
    response = await call_next(request)
    response.headers["X-Vitharn-Demo"] = "synthetic"
    return response


app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://127.0.0.1:5173", "http://localhost:5173", "http://127.0.0.1:4173", "http://localhost:4173"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Simulated route optimization system
class RouteOptimizer:
    def __init__(self):
        self.routes = []
        self.graph = nx.Graph()
        self.initialize_system()
    
    def initialize_system(self):
        """Initialize route optimization system"""
        self.routes = [
            {
                "id": 1,
                "origin": "Warehouse A",
                "destination": "Distribution Center 1",
                "stops": 8,
                "vehicles": 3,
                "distance": 45,
                "co2": 120,
                "optimized": False,
                "progress": 65
            },
            {
                "id": 2,
                "origin": "Warehouse B",
                "destination": "Distribution Center 2",
                "stops": 12,
                "vehicles": 5,
                "distance": 78,
                "co2": 185,
                "optimized": True,
                "progress": 42
            },
            {
                "id": 3,
                "origin": "Warehouse C",
                "destination": "Distribution Center 3",
                "stops": 6,
                "vehicles": 2,
                "distance": 32,
                "co2": 95,
                "optimized": False,
                "progress": 78
            },
            {
                "id": 4,
                "origin": "Warehouse A",
                "destination": "Distribution Center 4",
                "stops": 15,
                "vehicles": 6,
                "distance": 92,
                "co2": 210,
                "optimized": True,
                "progress": 23
            }
        ]
        
        # Build road network graph
        self.build_network_graph()
    
    def build_network_graph(self):
        """
        Build road network graph for routing.
        In production, this would:
        - Import real road network data
        - Include traffic patterns
        - Add road type classifications
        - Model vehicle constraints
        """
        # Simulated road network
        nodes = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']
        self.graph.add_nodes_from(nodes)
        
        edges = [
            ('A', 'B', {'distance': 10, 'traffic': 0.3}),
            ('A', 'C', {'distance': 15, 'traffic': 0.5}),
            ('B', 'D', {'distance': 12, 'traffic': 0.4}),
            ('C', 'E', {'distance': 8, 'traffic': 0.2}),
            ('D', 'F', {'distance': 20, 'traffic': 0.6}),
            ('E', 'F', {'distance': 18, 'traffic': 0.3}),
            ('F', 'G', {'distance': 14, 'traffic': 0.4}),
            ('G', 'H', {'distance': 10, 'traffic': 0.2})
        ]
        
        self.graph.add_edges_from(edges)
    
    def calculate_carbon_emission(self, distance, vehicle_type, traffic_factor):
        """
        Calculate carbon emission for route.
        In production, this would:
        - Use vehicle-specific emission factors
        - Include road type impact
        - Account for load weight
        - Consider weather conditions
        """
        base_emission = 2.5  # kg CO2 per km for diesel truck
        traffic_multiplier = 1 + traffic_factor
        vehicle_multiplier = {'diesel': 1.0, 'electric': 0.3, 'hybrid': 0.6}
        
        emission = distance * base_emission * traffic_multiplier * vehicle_multiplier.get(vehicle_type, 1.0)
        return round(emission, 2)
    
    def optimize_route(self, route_id):
        """
        Optimize route for carbon efficiency.
        In production, this would:
        - Run Dijkstra's algorithm with carbon weights
        - Consider traffic patterns
        - Optimize delivery sequence
        - Balance load across vehicles
        """
        route = next((r for r in self.routes if r["id"] == route_id), None)
        if not route:
            return None
        
        # Simulate optimization
        original_co2 = route['co2']
        optimized_co2 = round(original_co2 * random.uniform(0.7, 0.85), 2)
        original_distance = route['distance']
        optimized_distance = round(original_distance * random.uniform(0.8, 0.9), 2)
        
        route['co2'] = optimized_co2
        route['distance'] = optimized_distance
        route['optimized'] = True
        
        return {
            'original_co2': original_co2,
            'optimized_co2': optimized_co2,
            'co2_savings': round(original_co2 - optimized_co2, 2),
            'original_distance': original_distance,
            'optimized_distance': optimized_distance,
            'distance_savings': round(original_distance - optimized_distance, 2)
        }

optimizer = RouteOptimizer()

class OptimizeRequest(BaseModel):
    route_id: int

@app.get("/")
async def root():
    return {"message": "GreenRoute API - Carbon-Efficient Delivery Route Optimizer (synthetic demo)"}

@app.get("/routes")
async def get_routes():
    """
    Get all delivery routes.
    In production, this would:
    - Query route database
    - Include real-time traffic
    - Show vehicle locations
    - Provide ETA calculations
    """
    return optimizer.routes

@app.get("/carbon")
async def get_carbon_data():
    """
    Get carbon emission statistics.
    In production, this would:
    - Aggregate emission data
    - Calculate savings metrics
    - Provide sustainability reports
    - Include regulatory compliance
    """
    return {
        "co2_saved": 2450,
        "distance_saved": 890,
        "fuel_saved": 320,
        "routes_optimized": 156,
        "cost_savings": 12500,
        "trees_equivalent": 112
    }

@app.post("/optimize")
async def optimize_route(request: OptimizeRequest):
    """
    Optimize a specific route.
    In production, this would:
    - Run carbon-aware routing algorithm
    - Consider multiple constraints
    - Provide alternative routes
    - Calculate exact savings
    """
    result = optimizer.optimize_route(request.route_id)
    if not result:
        raise HTTPException(status_code=404, detail="Route not found")
    
    return {
        "success": True,
        "route_id": request.route_id,
        "optimization": result,
        "timestamp": time.time()
    }

@app.get("/network")
async def get_network_status():
    """
    Get road network status.
    In production, this would:
    - Show traffic conditions
    - Identify bottlenecks
    - Provide road closures
    - Include weather impact
    """
    return {
        "total_nodes": optimizer.graph.number_of_nodes(),
        "total_edges": optimizer.graph.number_of_edges(),
        "traffic_congestion": random.uniform(0.2, 0.7),
        "road_closures": random.randint(0, 3),
        "weather_impact": random.choice(["None", "Light", "Moderate", "Severe"])
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8012)
