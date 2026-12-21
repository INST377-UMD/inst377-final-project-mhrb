
fetch('/snapshots')
    .then((res) => res.json())
    .then((snapshots) => {
        console.log(snapshots)
    
//I used exactly what I did in assignment 2 here :D
        const labels = [];
        const number_of_planes = [];
        snapshots.forEach((snapshot) => {
            labels.push(new Date(snapshot.created_at).toLocaleTimeString());
            number_of_planes.push(snapshot.aircraft_count);
    });
        my_chart = new Chart(document.getElementById("plane_chart"), {
            type:"bar",
            data: {
                labels: labels,
                datasets: [{
                        label: `Planes overhead`,
                        data: number_of_planes,
                        backgroundColor: "#BB8a89",
                        borderWidth: 1,
                }]
        }
    }
        )})