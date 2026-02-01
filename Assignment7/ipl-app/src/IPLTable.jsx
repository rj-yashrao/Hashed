import React, { useEffect, useState } from 'react';
import './IPLTable.css';

const IPLTable = () => {
  const [teams, setTeams] = useState([]);

  useEffect(() => {
    // 1. Fetch data from the API
    const fetchData = async () => {
      try {
        const response = await fetch('https://my-json-server.typicode.com/FreSauce/json-ipl/data');
        const data = await response.json();

        // 2. Sort data in ascending order based on NRR
        // (a.NRR - b.NRR) sorts from lowest to highest
        const sortedData = data.sort((a, b) => b.NRR - a.NRR);

        setTeams(sortedData);
      } catch (error) {
        console.error("Error fetching IPL data:", error);
      }
    };

    fetchData();
  }, []); // Empty dependency array ensures this runs once on mount

  return (
    <div className="table-container">
      <h1>IPL Season Points Table</h1>
      <table>
        <thead>
          <tr>
            <th>No</th>
            <th>Team</th>
            <th>Matches</th>
            <th>Won</th>
            <th>Lost</th>
            <th>Tied</th>
            <th>NRR</th>
            <th>Points</th>
          </tr>
        </thead>
        <tbody>
          {teams.map((team) => (
            <tr key={team.id || team.No}>
              <td>{team.No}</td>
              <td>{team.Team}</td>
              <td>{team.Matches}</td>
              <td>{team.Won}</td>
              <td>{team.Lost}</td>
              <td>{team.Tied}</td>
              <td>{team.NRR}</td>
              <td>{team.Points}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default IPLTable;