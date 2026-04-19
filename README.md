# 🚀 Route Optimizer

A smart logistics routing tool built with React and TypeScript that helps determine the most efficient path between multiple delivery locations.

---

## 🧠 Overview

This project simulates a real-world delivery routing system.

Users can:

* Add delivery points directly on a map
* Visualize routes between locations
* Optimize the route using a greedy algorithm (Nearest Neighbor)

The goal is to explore how routing systems work under the hood—combining UI, algorithms, and real-world problem solving.

---

## ✨ Features

* 📍 Interactive map (click to add delivery points)
* 📌 Dynamic markers for each stop
* 🔗 Route visualization using polylines
* ⚡ Route optimization (Nearest Neighbor algorithm)
* 🔄 Real-time UI updates based on state

---

## 🛠️ Tech Stack

* React (Vite)
* TypeScript
* Leaflet (via React Leaflet)
* OpenStreetMap tiles

---

## 🧱 Project Structure

```
src/
  components/
    MapView.tsx
  utils/
    routeOptimizer.ts
  types.ts
```

---

## 🧮 Algorithm

This project currently uses a **Greedy Nearest Neighbor approach**:

1. Start from the first point
2. Always visit the nearest unvisited point
3. Repeat until all points are covered

> Note: This does not guarantee the perfect route, but provides a fast and practical approximation.

---

## 🚀 Getting Started

### 1. Clone the repository

```
git clone https://github.com/YOUR_USERNAME/route-optimizer.git
cd route-optimizer
```

### 2. Install dependencies

```
npm install
```

### 3. Run the development server

```
npm run dev
```

---

## 📍 Usage

1. Click anywhere on the map to add delivery points
2. Watch the route connect in order of selection
3. Click **"Optimize Route"** to generate a smarter path

---

## 🧭 Roadmap

* [ ] Show total distance of route
* [ ] Add priority-based delivery stops
* [ ] Integrate real road routing (API)
* [ ] Route animation (simulate delivery movement)
* [ ] Save/load routes

---

## 📌 Notes

* Distance is currently calculated using straight-line (Euclidean) distance
* Future versions will use real road data for accuracy

---

## 🤝 Contributing

This is a personal learning project, but suggestions and improvements are welcome.

---

## 📄 License

MIT License
