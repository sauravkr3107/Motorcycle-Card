import MotorcycleCard from "./components/MotorcycleCard"
import './App.css'

function App() {

  return (
    <>
      <div>
        <h1>🏍️ Motorcycle Garage</h1>

        <MotorcycleCard 
          modelName="Royal Enfield Classic 350"
          engineCapacity="350cc"
          isAppConnected={true}
        />

        <MotorcycleCard 
          modelName="KTM Duke 390"
          engineCapacity="390cc"
          isAppConnected={false}
        />
      </div>
    </>
  )
}

export default App
