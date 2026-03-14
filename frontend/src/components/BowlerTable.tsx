import { useEffect, useState } from "react"
import type { Bowler } from "../types/bowler";

export default function BowlerTable() {
    const [bowlers, setBowlers] = useState<Bowler[]>([]);

    const fetchBowlers = async () => {
        try {
            const response = await fetch('https://localhost:5000/Bowlers');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data: Bowler[] = await response.json();
            setBowlers(data);
        } catch (error) {
            console.error('Error fetching bowlers:', error);
        }
    }

    useEffect(() => {
        fetchBowlers();
    }, []); // Empty dependency array means this effect runs once on mount

    return (
        <div className="bowler-table">
            <h2>Bowler Table</h2>
            <table className="table-default">
                <thead>
                    <tr>
                        <th>First Name</th>
                        <th>Middle Initial</th>
                        <th>Last Name</th>
                        <th>Team</th>
                        <th>Address</th>
                        <th>City</th>
                        <th>State</th>
                        <th>Zip</th>
                        <th>Phone Number</th>
                    </tr>
                </thead>
                <tbody>
                    {bowlers.map((bowler) => (
                        <tr key={bowler.bowlerId}>
                            <td>{bowler.bowlerFirstName}</td>
                            <td>{bowler.bowlerMiddleInit}</td>
                            <td>{bowler.bowlerLastName}</td>
                            <td>{bowler.bowlerTeam}</td>
                            <td>{bowler.bowlerAddress}</td>
                            <td>{bowler.bowlerCity}</td>
                            <td>{bowler.bowlerState}</td>
                            <td>{bowler.bowlerZip}</td>
                            <td>{bowler.bowlerPhoneNumber}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}