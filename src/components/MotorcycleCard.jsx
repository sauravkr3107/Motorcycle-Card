import React from 'react'

function MotorcycleCard({modelName, engineCapacity, isAppConnected}) {
    return (
        <div
            style={{
                border: "2px solid black",
                padding: "15px",
                margin: "15px",
                borderRadius: "10px",
                width: "300px",
            }}
        >
            <h2>Model Name: {modelName}</h2>

            <h3>Engine Capacity: {engineCapacity}</h3>

            <h3>Status:{" "} {isAppConnected ? "Connected to Mobile App" : "Offline"}

            </h3>
        </div>
    )
}

export default MotorcycleCard